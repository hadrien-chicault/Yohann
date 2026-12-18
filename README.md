# Étiquette

Application web pour créer une annonce eBay.fr à partir de photos déjà présentes dans la galerie. Elle s'ouvre dans le navigateur d'un Mac, d'un iPhone ou d'un iPad. « Étiquette » est un nom provisoire.

Le parcours prévu :

1. Choisir les photos d'un objet.
2. L'application identifie l'objet et rédige le titre, la description et le prix.
3. Le vendeur modifie ce qu'il veut. Tous les champs restent modifiables.
4. Après vérification, l'annonce part sur eBay.

## Où en est le projet

**C'est une maquette : tout est simulé.** Quelles que soient les photos choisies, l'annonce affichée est le même exemple, un Olympus Trip 35. Rien n'est analysé, enregistré ni envoyé à eBay.

| Étape | État |
|---|---|
| 1. Maquette | Prête, **design à valider** |
| 2. Essai de précision sur de vraies photos | À faire |
| 3. Serveur et vraie analyse | À faire |
| 4. Connexion et publication eBay | À faire |
| 5. Mise en ligne et remise au vendeur | À faire |

## Prochaines actions

### Maintenant

- [ ] **Développeur** : activer la page de démo (voir plus bas) et envoyer le lien au vendeur.
- [ ] **Vendeur** : tester la maquette sur iPhone, iPad et Mac, puis noter ce qui gêne.
- [ ] **Développeur** : valider le design. Le développement attend cet accord.
- [ ] **Vendeur** : demander un compte développeur sur [developer.ebay.com](https://developer.ebay.com). eBay valide la demande dans un délai inconnu : c'est l'action à lancer en premier.

### À préparer pour l'essai de précision

- [ ] **Vendeur** : choisir environ 10 objets, dont des difficiles à reconnaître. Pour chacun : 2 ou 3 photos originales, le nom exact et le prix de vente.
- [ ] **Vendeur** : créer une clé Gemini dans [Google AI Studio](https://aistudio.google.com) et activer la facturation. Le dépôt minimum est de 5 $, non remboursable.
- [ ] **Vendeur** : activer l'API Cloud Vision dans [Google Cloud](https://console.cloud.google.com).

Les photos et les clés ne doivent jamais être ajoutées à ce dépôt, ni envoyées par messagerie.

### Questions au vendeur

- [ ] Utilise-t-il déjà des règles de vente eBay (paiement, envoi, retours) ?
- [ ] Vend-il aussi des objets neufs ?
- [ ] Quel est son régime de TVA ?
- [ ] Accepte-t-il les retours sous 14 ou 30 jours ?

### Ensuite

- [ ] **Développement** : essai sur les 10 objets, comparé à Google Lens. Le résultat décide de la suite : la précision est le critère principal.
- [ ] **Développement** : serveur, vraie analyse et brouillons enregistrés.
- [ ] **Développement** : connexion eBay, essais dans l'environnement de test d'eBay.
- [ ] **Développeur ou vendeur** : créer un compte [Cloudflare](https://dash.cloudflare.com/sign-up) gratuit.
- [ ] **Vendeur** : essai sur ses appareils, puis première vraie publication.

## Voir la maquette sur son ordinateur

Il faut Python. Depuis la racine du projet :

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

- <http://localhost:8765/maquette.html> : avec le choix de l'appareil, du thème et de la situation.
- <http://localhost:8765/docs/> : la maquette seule, comme le vendeur la verra.

## Activer la page de démo

1. Sur GitHub, ouvrir **Settings**, puis **Pages**.
2. Dans **Source**, choisir **Deploy from a branch**.
3. Choisir la branche **main** et le dossier **/docs**, puis **Save**.
4. Attendre une à deux minutes : l'adresse s'affiche en haut de la page.

Le dossier doit s'appeler `docs` : GitHub n'en accepte pas d'autre, à part la racine.

Ce dépôt est privé. GitHub n'y autorise Pages qu'avec une offre payante. Avec l'offre gratuite, il faut soit rendre ce dépôt public, soit copier `docs/` dans un dépôt public séparé. Dans tous les cas, **la page est visible par toute personne qui a le lien**.

## Comment l'application fonctionnera

| Rôle | Service | Coût |
|---|---|---|
| Héberger l'application et garder les clés | Cloudflare Workers | Offre gratuite |
| Chercher des images semblables sur le web | Google Cloud Vision | Gratuit jusqu'à 1 000 images par mois |
| Identifier l'objet et rédiger l'annonce | Gemini | Payant à l'usage |
| Publier l'annonce | API eBay | Frais de vente habituels d'eBay |

Estimation : 5 à 15 centimes par annonce, à mesurer pendant l'essai de précision.

**Google Lens** n'a pas d'API publique et Gemini ne l'utilise pas. Cloud Vision est le service Google le plus proche. L'application prévoit aussi un accès manuel à Lens pour comparer.

**Cloudflare** servira les pages et fera les appels à Google et à eBay. Les clés y resteront et n'atteindront jamais le navigateur.

Le guide d'installation pas à pas (Cloudflare, Google, eBay) sera écrit à l'étape 5, quand le serveur existera et que chaque commande aura été essayée.

## Fichiers

| Chemin | Contenu |
|---|---|
| `docs/` | La maquette, publiée par GitHub Pages |
| `docs/demo.js` | Les données fictives |
| `maquette.html` | Le visualiseur d'appareils, pour l'ordinateur |
| `PRODUCT.md` | Le produit et ses utilisateurs |
| `DESIGN.md` | Les règles visuelles |
