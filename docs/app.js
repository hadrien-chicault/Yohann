const $ = (s, racine = document) => racine.querySelector(s);
const $$ = (s, racine = document) => [...racine.querySelectorAll(s)];
const el = (nom, props = {}, ...enfants) => {
  const { attrs = {}, ...reste } = props;
  const n = Object.assign(document.createElement(nom), reste);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  n.append(...enfants);
  return n;
};
const icone = nom => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", "#i-" + nom);
  svg.append(use);
  return svg;
};
const pause = ms => new Promise(r => setTimeout(r, ms));
const nombre = v => Number(String(v).replace(/\s/g, "").replace(",", "."));
const euros = v => nombre(v).toLocaleString("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: nombre(v) % 1 ? 2 : 0 });

const VIDE = { objet: "", titre: "", prix: "", description: "", etat: "", categorie: DEMO.categories[0], specs: { "Marque": "", "Modèle": "", "Type": "" } };
const OBLIGATOIRES = ["Marque", "Type"];
const etat = {
  ecran: "photos", photos: [], choisie: 0, annonce: null, modifies: new Set(), scenario: "normal", analyse: 0,
  services: { gemini: true, vision: true, ebay: true, vente: true },
};

// ---------- Navigation ----------
function aller(ecran, cible) {
  if (ecran === "annonce" && !etat.annonce) return;
  if (ecran === "verification" && !etat.annonce) return;
  if (etat.ecran === "analyse" && ecran !== "annonce") etat.analyse++;
  const changer = () => {
    etat.ecran = ecran;
    $$("main > section").forEach(s => s.hidden = s.id !== ecran);
    rendus[ecran]?.();
    barre();
    scrollTo(0, 0);
  };
  const fin = () => {
    const c = cible && $(cible);
    if (!c) return $(`#${ecran} h1:not([hidden] *)`)?.focus({ preventScroll: true });
    c.scrollIntoView({ block: "center" });
    c.focus();
  };
  if (document.startViewTransition) {
    const t = document.startViewTransition(changer);
    t.ready.catch(() => {}); // interrompue par la suivante : sans conséquence
    t.updateCallbackDone.then(fin);
  }
  else { changer(); fin(); }
}
function barre() {
  $("#menu").hidden = $(".haut").hidden = etat.ecran === "acces";
  $("#menu").hidePopover();
  const etape = { analyse: "annonce", publiee: "verification" }[etat.ecran] ?? etat.ecran;
  for (const b of $$("[data-step]")) {
    b.toggleAttribute("aria-current", b.dataset.step === etape);
    if (b.dataset.step === etape) b.setAttribute("aria-current", etape === "reglages" ? "page" : "step");
    b.disabled = ["annonce", "verification"].includes(b.dataset.step) && !etat.annonce;
  }
}

// ---------- Photos ----------
function ajouter(fichiers) {
  for (const f of fichiers) {
    const src = URL.createObjectURL(f), essai = new Image();
    essai.onload = () => { etat.photos.push(src); rendrePhotos(); };
    essai.onerror = () => { URL.revokeObjectURL(src); toast("Ce navigateur ne lit pas cette photo. Ouvrez l'app dans Safari ou exportez-la en JPEG."); };
    essai.src = src;
  }
}
function rendrePhotos() {
  const n = etat.photos.length;
  etat.choisie = Math.max(0, Math.min(etat.choisie, n - 1));
  $("#photos-reglages").hidden = etat.services.gemini && etat.services.ebay;
  $("#photos-vide").hidden = n > 0;
  $("#photos-choix").hidden = n === 0;
  $("#photos-compte").textContent = `${n} photo${n > 1 ? "s" : ""}. La première sera la photo principale.`;
  $("#tiles").replaceChildren(
    ...etat.photos.map((src, i) => el("li", {}, el("button", {
      attrs: { "aria-pressed": i === etat.choisie, "aria-label": `Photo ${i + 1}${i ? "" : ", principale"}` },
      onclick: () => { etat.choisie = i; rendrePhotos(); $$("#tiles button")[i].focus(); },
    }, el("img", { src, alt: "" }), ...(i ? [] : [el("span", { className: "first", textContent: "Principale" })])))),
    el("li", {}, el("button", { className: "add", onclick: choisir }, icone("plus"), "Ajouter")),
  );
  const i = etat.choisie;
  const deplacer = vers => () => { etat.photos.splice(vers, 0, etat.photos.splice(i, 1)[0]); etat.choisie = vers; rendrePhotos(); };
  $("#outils").replaceChildren(
    el("button", { textContent: "Photo principale", disabled: i === 0, onclick: deplacer(0) }),
    el("button", { disabled: i === 0, onclick: deplacer(i - 1), attrs: { "aria-label": "Avancer la photo" } }, icone("left")),
    el("button", { disabled: i === n - 1, onclick: deplacer(i + 1), attrs: { "aria-label": "Reculer la photo" } }, icone("right")),
    el("button", {
      onclick: () => {
        const [retiree] = etat.photos.splice(i, 1);
        rendrePhotos();
        toast("Photo retirée de l'annonce", () => { etat.photos.splice(i, 0, retiree); etat.choisie = i; rendrePhotos(); });
      },
    }, icone("x"), "Retirer"),
  );
  $("#analyser").textContent = etat.annonce ? "Voir l'annonce" : "Créer l'annonce";
  $("#relancer").hidden = !etat.annonce || !n || memesPhotos();
}
const cle = () => [...etat.photos].sort().join();
const memesPhotos = () => etat.analysees === cle();
const choisir = () => $("#fichiers").click();

// ---------- Analyse ----------
async function analyser(scenario = etat.scenario) {
  if (etat.annonce && !await confirmerRemplacement([...etat.modifies])) return;
  const restaurer = etat.annonce && retour();
  aller("analyse");
  const tour = ++etat.analyse, lignes = $$("#progress li");
  $("#analyse-photo").src = etat.photos[0];
  lignes.forEach(l => { l.className = ""; $("p", l).textContent = ""; });
  for (const [i, l] of lignes.entries()) {
    l.className = "now";
    await pause(1300);
    if (tour !== etat.analyse) return;
    if (scenario === "panne" && i === 1) break;
    l.className = "ok";
    $("p", l).textContent = scenario === "doute" && i === 1 ? "Plusieurs modèles possibles" : DEMO.etapes[i];
  }
  await pause(500);
  if (tour !== etat.analyse) return;
  etat.scenario = scenario;
  remplir();
  aller("annonce");
  if (restaurer) toast("Annonce régénérée", restaurer);
}
function remplir() {
  etat.annonce = structuredClone(etat.scenario === "panne" ? VIDE : DEMO.annonce);
  if (etat.scenario === "doute") Object.assign(etat.annonce, {
    objet: "Olympus Trip, modèle à vérifier",
    titre: "Olympus Trip appareil photo argentique compact 35 mm",
    specs: { ...DEMO.annonce.specs, "Modèle": "" },
    description: DEMO.annonce.description.replaceAll("Olympus Trip 35", "Olympus Trip"),
  });
  etat.modifies.clear();
  etat.analysees = cle();
}

// ---------- Annonce ----------
function rendreAnnonce() {
  const a = etat.annonce, doute = etat.scenario === "doute" && !a.specs["Modèle"], panne = etat.scenario === "panne" && !a.objet;
  galerie(0);
  $("#panne").hidden = !panne;
  $("#ident").hidden = panne;
  $("#marche").hidden = panne;
  $("#objet").value = a.objet;
  $("#regen-objet").hidden = true;
  $("#confiance").textContent = doute ? "À vérifier" : "Confiance élevée";
  $("#confiance").classList.toggle("low", doute);
  $("#indices").textContent = doute
    ? "La marque est lisible, pas le modèle. Choisissez-le ou ajoutez une photo de la référence."
    : "Marque et modèle lus sur le boîtier, objectif lu sur la photo 2.";
  $("#possibles").replaceChildren(...(doute ? ["Olympus Trip 35", "Olympus Trip 500", "Olympus Trip AF"] : []).map(nom =>
    el("button", { textContent: nom, onclick: () => { $("#objet").value = nom; regenerer("tout"); } })));
  $("#ajout-preuve").hidden = !doute;
  $("#titre").value = a.titre;
  $("#prix").value = a.prix;
  $("#description").value = a.description;
  $("#etats").replaceChildren(...DEMO.etats.map(v => el("label", {},
    el("input", { type: "radio", name: "etat", value: v, checked: v === a.etat, onchange: () => noter("etat", v) }), el("span", { textContent: v }))));
  $("#categorie").replaceChildren(...DEMO.categories.map(v => el("option", { textContent: v, selected: v === a.categorie })));
  $("#specs").replaceChildren(...Object.entries(a.specs).map(([nom, valeur]) => {
    const manque = !valeur;
    return el("label", { className: "field" + (manque ? " check" : "") },
      el("span", { textContent: nom + (OBLIGATOIRES.includes(nom) ? " (obligatoire)" : "") }),
      el("input", { value: valeur, oninput: e => { a.specs[nom] = e.target.value; noter("specs", a.specs); } }),
      ...(manque ? [el("small", { textContent: "À vérifier" })] : []));
  }));
  compter();
  reperer();
}
function galerie(i) {
  $("#grande").src = etat.photos[i] ?? "";
  $("#grande").alt = `Photo ${i + 1} de l'objet`;
  $("#thumbs").replaceChildren(...etat.photos.map((src, j) => el("button", {
    attrs: { "aria-pressed": i === j, "aria-label": `Voir la photo ${j + 1}` }, onclick: () => { galerie(j); $$("#thumbs button")[j].focus(); },
  }, el("img", { src, alt: "" }))));
}
let minuteur;
function noter(champ, valeur) {
  etat.annonce[champ] = valeur;
  etat.modifies.add(champ);
  $("#brouillon").textContent = "Enregistrement…";
  clearTimeout(minuteur);
  minuteur = setTimeout(() => $("#brouillon").textContent = "Brouillon enregistré", 500);
}
const compter = () => $("#titre-compte").textContent = `${$("#titre").value.length} sur 80 caractères`;
function reperer() {
  const p = nombre($("#prix").value);
  const place = !(p > 0) ? "Indiquez un prix" : p < 55 ? "Sous les prix constatés" : p > 95 ? "Au-dessus des prix constatés" : "Dans la fourchette des prix constatés";
  $("#prix-conseil").textContent = place;
  $("#repere").style.transform = `translateX(${Math.max(0, Math.min(1, ((p || 55) - 55) / 40)) * 100}cqw)`;
}
async function regenerer(quoi) {
  const champs = quoi === "tout" ? Object.keys(DEMO.annonce) : [quoi];
  if (!await confirmerRemplacement(champs.filter(c => etat.modifies.has(c)))) return;
  const avant = structuredClone(etat.annonce), restaurer = retour();
  const objet = $("#objet").value.trim();
  if (quoi === "tout") {
    etat.scenario = "normal";
    remplir();
    if (objet) etat.annonce.objet = objet;
  } else {
    etat.annonce[quoi] = avant[quoi] === DEMO.variantes[quoi] ? DEMO.annonce[quoi] : DEMO.variantes[quoi];
    etat.modifies.delete(quoi);
  }
  rendreAnnonce();
  toast(quoi === "tout" ? "Annonce régénérée" : quoi === "titre" ? "Titre régénéré" : "Description régénérée", restaurer);
}
const confirmerRemplacement = async champs => !champs.some(c => c !== "objet")
  || demander("Remplacer vos modifications ?", "Le nouveau texte remplacera ce que vous avez modifié. Vous pourrez annuler.", "Remplacer");
function retour() {
  const annonce = structuredClone(etat.annonce), modifies = new Set(etat.modifies), { scenario, analysees } = etat;
  return () => { Object.assign(etat, { annonce, modifies, scenario, analysees }); rendus[etat.ecran]?.(); };
}

// ---------- Vérification ----------
function problemes() {
  const a = etat.annonce, p = [];
  if (!etat.photos.length) p.push(["Ajoutez au moins une photo", "photos"]);
  if (!a.titre.trim()) p.push(["Le titre est vide", "#titre"]);
  if (!(nombre(a.prix) > 0)) p.push(["Le prix n'est pas valide", "#prix"]);
  if (!a.description.trim()) p.push(["La description est vide", "#description"]);
  if (!a.etat) p.push(["Choisissez l'état de l'objet", "#etats input"]);
  for (const nom of OBLIGATOIRES) if (!a.specs[nom]?.trim()) p.push([`eBay demande la caractéristique « ${nom} »`, `#specs label:nth-child(${Object.keys(a.specs).indexOf(nom) + 1}) input`]);
  if ($("#envoi").value !== "Remise en main propre" && !(nombre($("#frais").value) >= 0)) p.push(["Les frais d'envoi ne sont pas valides", "#frais"]);
  if (etat.scenario === "refus" && $("#frais").value === $("#frais").defaultValue) p.push(["eBay refuse ces frais d'envoi pour cette catégorie", "#frais"]);
  return p;
}
async function rendreVerification() {
  const a = etat.annonce;
  $("#verif-photo").src = etat.photos[0] ?? "";
  $("#verif-titre").textContent = a.titre || "Sans titre";
  $("#verif-prix").textContent = nombre(a.prix) > 0 ? euros(a.prix) : "Prix à indiquer";
  $("#publier").disabled = true;
  $("#problemes").replaceChildren();
  $("#verif-liste").replaceChildren();
  $("#verif-etat").textContent = "eBay vérifie l'annonce. Rien n'est encore publié.";
  await pause(900);
  if (etat.ecran !== "verification" || etat.annonce !== a) return;
  const p = problemes();
  $("#verif-etat").textContent = p.length
    ? `${p.length} point${p.length > 1 ? "s" : ""} à corriger avant de publier`
    : "eBay accepte l'annonce. Rien n'est encore publié.";
  $("#problemes").replaceChildren(...p.map(([texte, cible]) => el("li", {}, icone("alert"), el("span", { textContent: texte }),
    el("button", { textContent: "Corriger", onclick: () => cible === "photos" ? aller("photos") : aller("annonce", cible) }))));
  const envoi = $("#envoi").value, frais = $("#frais").value;
  $("#verif-liste").replaceChildren(...[
    ["État", a.etat || "À choisir"], ["Catégorie", a.categorie], ["Photos", etat.photos.length],
    ["Envoi", envoi === "Remise en main propre" ? envoi : `${envoi}, ${nombre(frais) >= 0 ? euros(frais) : "frais à corriger"}`],
    ["Retours", $("#retours").value],
    ["Frais de mise en vente eBay", p.length ? "Connus après correction" : euros(0)],
  ].map(([k, v]) => el("div", {}, el("dt", { textContent: k }), el("dd", { textContent: v }))));
  $("#publier").disabled = p.length > 0;
}
async function publier() {
  const prix = euros(etat.annonce.prix);
  if (!await demander(`Publier à ${prix} ?`, "L'annonce sera visible par tous sur eBay.fr.", "Publier")) return;
  const b = $("#publier");
  b.disabled = true; b.textContent = "Publication…";
  await pause(1100);
  b.textContent = "Publier sur eBay";
  $("#fin-photo").src = etat.photos[0];
  $("#fin-prix").textContent = prix;
  $("#fin-titre").textContent = etat.annonce.titre;
  $("#toast").hidden = true;
  etat.annonce = null;
  etat.photos = [];
  aller("publiee");
}

// ---------- Réglages ----------
function rendreReglages() {
  const faits = Object.values(etat.services).filter(Boolean).length;
  $("#reglages-etat").textContent = faits === 4 ? "Tout est prêt" : `${faits} sur 4 terminés`;
  for (const p of $$(".panel")) {
    const ok = etat.services[p.dataset.service];
    p.classList.toggle("on", ok);
    $(".state", p).textContent = !ok ? "À faire" : p.dataset.service === "vente" ? "Réglé" : "Connecté";
  }
}

// ---------- Messages ----------
function demander(titre, texte, oui) {
  const d = $("#dialogue");
  $("#dialogue-titre").textContent = titre;
  $("#dialogue-texte").textContent = texte;
  $("#dialogue-oui").textContent = oui;
  d.returnValue = "non";
  d.showModal();
  return new Promise(r => d.addEventListener("close", () => r(d.returnValue === "oui"), { once: true }));
}
let fondu;
function toast(texte, annuler) {
  const t = $("#toast"), b = $("button", t);
  $("span", t).textContent = texte;
  b.textContent = annuler ? "Annuler" : "";
  b.onclick = () => { t.hidden = true; annuler?.(); };
  t.hidden = false;
  clearTimeout(fondu);
  fondu = setTimeout(() => t.hidden = true, 6000);
}

// ---------- Branchements ----------
const rendus = { photos: rendrePhotos, annonce: rendreAnnonce, verification: rendreVerification, reglages: rendreReglages };
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  const d = b.dataset;
  if (d.go) aller(d.go);
  if ("choisir" in d) choisir();
  if (d.regen) regenerer(d.regen);
  if ("demoLink" in d) toast("Ce lien sera actif dans la version finale");
  if (d.connect) {
    b.disabled = true;
    pause(900).then(() => { b.disabled = false; etat.services[d.connect] = true; rendreReglages(); toast("Connexion réussie"); });
  }
  if (d.disconnect) { etat.services[d.disconnect] = false; rendreReglages(); }
});
matchMedia("(max-width: 720px)").onchange = () => $("#menu").hidePopover(); // tiroir ouvert puis écran pivoté
$("#form-acces").onsubmit = e => { e.preventDefault(); aller("photos"); };
$("#fichiers").onchange = e => { ajouter(e.target.files); e.target.value = ""; };
$("#analyser").onclick = () => etat.annonce ? aller("annonce") : analyser();
$("#annuler-analyse").onclick = () => aller("photos");
$("#reessayer").onclick = () => analyser("normal");
$("#relancer").onclick = () => analyser("normal");
$("#ajout-preuve").onclick = () => aller("photos");
$("#objet").oninput = e => { noter("objet", e.target.value); $("#regen-objet").hidden = !e.target.value.trim(); };
$("#regen-objet").onclick = () => regenerer("tout");
$("#titre").oninput = e => { noter("titre", e.target.value); compter(); };
$("#prix").oninput = e => { noter("prix", e.target.value); reperer(); };
$("#description").oninput = e => noter("description", e.target.value);
$("#categorie").onchange = e => noter("categorie", e.target.value);
$("#publier").onclick = publier;
$("#nouvelle").onclick = () => { etat.photos = []; aller("photos"); };
$("#copier").onclick = () => navigator.clipboard.writeText($(".copy code").textContent).then(() => toast("Adresse copiée"), () => toast("Copie impossible, sélectionnez l'adresse"));
$("#semblables").append(...DEMO.semblables.map(([src, texte]) => el("li", {}, el("img", { src, alt: "" }), texte)));
$("#sources").append(...DEMO.sources.map(([texte, prix]) => el("li", {}, el("span", { textContent: texte }), el("span", { className: "num", textContent: prix }))));

addEventListener("dragover", e => { e.preventDefault(); if (etat.ecran === "photos") $("#photos").classList.add("over"); });
addEventListener("dragleave", e => { if (!e.relatedTarget) $("#photos").classList.remove("over"); });
addEventListener("drop", e => {
  e.preventDefault();
  $("#photos").classList.remove("over");
  if (etat.ecran === "photos") ajouter([...e.dataTransfer.files].filter(f => f.type.startsWith("image/") || /\.hei[cf]$/i.test(f.name)));
});

// Commandes de maquette.html : thème, écran et situation.
addEventListener("message", ({ data }) => {
  if (data?.theme) document.documentElement.dataset.theme = data.theme;
  if (!data?.ecran) return;
  etat.analyse++;
  etat.scenario = data.scenario ?? "normal";
  const relie = etat.scenario !== "premiere";
  etat.services = { gemini: relie, vision: relie, ebay: relie, vente: true };
  etat.annonce = null;
  etat.photos = data.ecran === "photos-vide" ? [] : [...DEMO.photos];
  const ecran = data.ecran === "photos-vide" ? "photos" : data.ecran;
  if (ecran === "analyse") return analyser();
  if (["annonce", "verification"].includes(ecran)) remplir();
  if (ecran === "publiee") {
    $("#fin-photo").src = DEMO.photos[0];
    $("#fin-prix").textContent = "75 €";
    $("#fin-titre").textContent = DEMO.annonce.titre;
  }
  aller(ecran);
});

rendrePhotos();
barre();
parent.postMessage("pret", "*");
