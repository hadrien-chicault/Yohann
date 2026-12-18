// Données d'exemple de la maquette. Ce fichier disparaît quand le vrai serveur arrive.
const DEMO = (() => {
  const appareil = `
    <rect x="62" y="108" width="276" height="176" rx="22" fill="#26241f" opacity=".28" transform="translate(4 12)"/>
    <rect x="128" y="92" width="112" height="30" rx="8" fill="#c9c8c3"/>
    <rect x="84" y="98" width="34" height="14" rx="4" fill="#a9a8a2"/><rect x="262" y="96" width="46" height="16" rx="5" fill="#a9a8a2"/>
    <rect x="60" y="106" width="280" height="174" rx="22" fill="url(#m)"/>
    <rect x="60" y="158" width="280" height="90" fill="#24231f"/><rect x="60" y="158" width="280" height="90" fill="url(#g)"/>
    <rect x="228" y="116" width="64" height="32" rx="5" fill="#1b1d1f"/><rect x="236" y="121" width="48" height="22" rx="3" fill="#47606b"/><path d="m240 141 14-18h10l-14 18z" fill="#a9c3cb" opacity=".6"/>
    <text x="78" y="140" font-family="Arial" font-weight="700" font-size="17" fill="#23221f">OLYMPUS</text>
    <text x="78" y="269" font-family="Arial" font-size="13" fill="#23221f">TRIP 35</text>
    <circle cx="190" cy="206" r="70" fill="#16160f" opacity=".35"/><circle cx="190" cy="202" r="70" fill="#bdbcb6"/><circle cx="190" cy="202" r="65" fill="#201f1c"/>
    <circle cx="190" cy="202" r="54" fill="#d8d5c8"/><circle cx="190" cy="202" r="49" fill="none" stroke="#f4f1e2" stroke-width="8" stroke-dasharray="3 2"/>
    <circle cx="190" cy="202" r="40" fill="#131416"/>
    <path id="t" d="M160 202a30 30 0 1 1 60 0" fill="none"/><text font-family="Arial" font-size="7" fill="#e9e7df"><textPath href="#t" startOffset="4">D.ZUIKO 1:2.8 f=40mm</textPath></text>
    <circle cx="190" cy="202" r="25" fill="url(#l)"/><ellipse cx="181" cy="192" rx="8" ry="5" fill="#e3ecff" opacity=".65" transform="rotate(-35 181 192)"/>`;
  const dessous = `
    <rect x="50" y="142" width="300" height="116" rx="26" fill="#2624" transform="translate(4 12)"/>
    <rect x="48" y="138" width="304" height="116" rx="26" fill="url(#m)"/><circle cx="96" cy="196" r="17" fill="#77766f"/><circle cx="96" cy="196" r="11" fill="#33322e"/>
    <circle cx="306" cy="196" r="11" fill="#8d8c86"/><path d="M299 196h14" stroke="#33322e" stroke-width="3"/>
    <text x="200" y="192" text-anchor="middle" font-family="Arial" font-weight="700" font-size="15" fill="#2b2a26">OLYMPUS OPTICAL CO.</text>
    <text x="200" y="214" text-anchor="middle" font-family="Arial" font-size="13" fill="#2b2a26">MADE IN JAPAN</text><path d="m236 232 34-6m-18 12 26-5" stroke="#77766f" stroke-width="1.500"/>`;
  const image = (vue, dessin, fond = ["#b9794f", "#8d5534"]) => "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="${vue}"><defs>
    <linearGradient id="m" x2="0" y2="1"><stop stop-color="#e9e8e4"/><stop offset=".5" stop-color="#bfbeb8"/><stop offset="1" stop-color="#d7d6d1"/></linearGradient>
    <pattern id="g" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#45423b"/></pattern>
    <radialGradient id="l" cx=".4" cy=".35"><stop stop-color="#8a7fc0"/><stop offset=".45" stop-color="#2c3558"/><stop offset="1" stop-color="#0b0d14"/></radialGradient>
    <linearGradient id="f" x2="0" y2="1"><stop stop-color="${fond[0]}"/><stop offset="1" stop-color="${fond[1]}"/></linearGradient></defs>
    <rect width="400" height="400" fill="url(#f)"/><path d="M0 84h400M0 190h400M0 306h400" stroke="#5e351d" stroke-width="2" opacity=".35"/>${dessin}</svg>`);

  const face = image("0 0 400 400", appareil);
  const annonce = {
    objet: "Olympus Trip 35",
    titre: "Olympus Trip 35 appareil photo argentique 35 mm objectif Zuiko 40 mm f/2.8",
    prix: "75",
    description: `Appareil photo compact argentique Olympus Trip 35, pour pellicule 35 mm.

Objectif D.Zuiko 40 mm f/2.8, cellule au sélénium autour de l'objectif : il fonctionne sans pile.

État : boîtier propre, fines rayures sous la semelle visibles en photo. Vitres claires, revêtement en place.

Fonctionnement non testé avec une pellicule.

Les photos font partie de la description. Envoi soigné et protégé.`,
    etat: "Occasion",
    categorie: "Appareils photo argentiques",
    specs: { "Marque": "Olympus", "Modèle": "Trip 35", "Type": "Compact", "Format de film": "35 mm", "Couleur": "Argent et noir" },
  };
  return {
    photos: [face, image("105 117 170 170", appareil), image("0 0 400 400", dessous), image("55 85 150 150", appareil)],
    annonce,
    variantes: {
      titre: "Appareil photo argentique Olympus Trip 35 compact 35 mm Zuiko 40 mm vintage",
      description: `Olympus Trip 35, compact argentique fabriqué au Japon.

• Pellicule 35 mm
• Objectif D.Zuiko 40 mm f/2.8
• Cellule au sélénium, sans pile

Bon état visuel : fines rayures sous la semelle, revêtement en place, vitres claires.

Il n'a pas été essayé avec une pellicule.`,
    },
    semblables: [
      [image("0 0 400 400", appareil, ["#a8aba6", "#7d827d"]), "Olympus Trip 35, vue de face"],
      [image("40 70 320 240", appareil, ["#b8b2a4", "#968e7c"]), "Compact argentique Olympus"],
      [image("0 0 400 400", dessous, ["#a8aba6", "#7d827d"]), "Semelle du Trip 35"],
    ],
    sources: [["Petite annonce, boîtier seul", "60 €"], ["Boutique photo, révisé", "95 €"], ["Petite annonce, avec étui", "75 €"]],
    etapes: ["Trois images semblables trouvées", "Olympus Trip 35 reconnu", "Entre 55 et 95 €"],
    etats: ["Neuf", "Occasion", "Pour pièces ou à réparer"],
    categories: ["Appareils photo argentiques", "Objectifs", "Photographie ancienne"],
  };
})();
