# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Un seul utilisateur : un vendeur **professionnel** sur eBay.fr, qui vend des objets d'occasion variés. Presque chaque objet est unique et doit être identifié. Il utilise un Mac, un iPad et un iPhone.

L'app est développée pour lui par un tiers, qui n'a ni Mac ni iPhone. Le vendeur doit donc pouvoir installer, connecter et comprendre l'app sans aide technique.

## Product Purpose

À partir des photos d'un objet, l'app prépare une annonce eBay complète que le vendeur relit, corrige et publie.

**Réussite :** publier plus vite. Le temps et le nombre de gestes entre les photos et l'annonce en ligne passent avant le reste.

## Positioning

Les photos d'un seul objet suffisent pour obtenir une annonce complète et modifiable (objet, titre, prix, description, caractéristiques), vérifiée par eBay avant publication.

## Operating Context

- Les photos viennent de la galerie de l'appareil ; sur Mac, elles peuvent aussi être déposées depuis Photos ou le Finder.
- Parcours : photos, analyse, annonce modifiable, vérification par eBay, publication.
- Les réglages (Gemini, recherche par image, eBay, valeurs de vente par défaut) se font surtout une fois, avant la première annonce.
- Google Lens sert de vérification manuelle en dehors de l'app.

## Capabilities and Constraints

**Confirmé**
- App web unique, ouverte dans le navigateur. Pas d'app native.
- Un seul vendeur, un seul compte eBay, accès par mot de passe. Pas de comptes multiples.
- Interface en français, pour eBay.fr.
- Vendeur professionnel : les règles de vente de son compte eBay (livraison, paiement, retours), la rétractation de 14 jours, les mentions professionnelles et la TVA sont à prendre en compte.

**Prévu par la maquette, pas encore construit**
- Reconnaissance de l'objet, avec niveau de confiance et autres modèles possibles en cas de doute.
- Régénération de toute l'annonce, du titre ou de la description, avec annulation.
- Fourchette de prix avec sources. Ce sont des prix demandés, pas des ventes conclues.
- Reprise à la main si l'analyse échoue, sans perdre les photos.
- Titre limité à 80 caractères.

**Non décidé**
- Nom du produit. « Étiquette » est le nom provisoire de la maquette.
- Technique et services. La maquette est en HTML/CSS/JS sans framework et suppose Cloudflare Workers, Gemini et Cloud Vision.
- Validation du design : la maquette convient « pour un premier tour », sans plus.

**Écart connu**
- La maquette propose « Retours : Non acceptés » par défaut, ce qui ne tient pas compte de la rétractation de 14 jours d'un vendeur professionnel.

## Evidence on Hand

- Maquette cliquable : `maquette.html` (appareils, thèmes, situations) et `public/`.
- Toutes les données de `public/demo.js` sont fictives : appareil photo dessiné, prix, sources, images semblables. Le compte `vendeur_exemple` et l'adresse `etiquette.exemple.workers.dev` de `public/index.html` le sont aussi.
- Aucune vraie photo d'objet, aucun témoignage, aucune mesure de temps gagné. Ne pas en inventer.

## Product Principles

1. **La vitesse d'abord.** Chaque étape ou question ajoutée entre les photos et la publication doit se justifier.
2. **Le vendeur garde la main.** Tout est modifiable, et rien n'est publié sans son accord explicite.
3. **Dire le doute.** Une identification incertaine ou une information manquante est signalée, jamais devinée en silence.
4. **Ne rien perdre.** Photos et modifications survivent à une panne, à un retour en arrière ou à une régénération.
5. **Autonomie du vendeur.** Réglages et erreurs se comprennent sans développeur.
