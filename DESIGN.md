# Design : Étiquette

Outil de travail : la photo de l'objet porte la couleur, l'interface reste neutre. Source de vérité : `public/style.css` (variables en tête de fichier).

## Couleurs (clair / sombre)

| Variable | Valeurs | Usage |
|---|---|---|
| `--bg` | `#fff` / `#16161a` | fond, champs |
| `--sunken` | `#f3f3f6` / `#202026` | menu, panneaux |
| `--text`, `--soft`, `--muted` | `#17171c`, `#55555f`, `#656570` / `#f2f2f5`, `#b8b8c2`, `#a0a0ac` | texte |
| `--control` | `#82828d` / `#7f7f8b` | contour des champs |
| `--accent` | `#b0125b` / `#ff8ab6` | action principale, sélection, état réglé |
| `--accent-bg` | `#fae6ef` / `#43202f` | entrée active, choix coché |
| `--warn`, `--warn-bg` | `#8a4b0f`, `#fdf0dc` / `#f0b76f`, `#372a18` | à vérifier, à corriger |

L'accent framboise ne sert jamais de décoration, sauf l'illustration de l'accueil. Une seule action pleine par écran, ou par étape de réglage.

## Texte

Police du système (San Francisco sur les appareils Apple). h1 32 px / 700 (28 sur iPhone), h2 20 / 600, texte 16, notes 14. Prix en 32 / 700.

## Formes

Boutons en pilule, 44 px de haut au minimum, 48 pour l'action principale. Champs 12 px d'arrondi, photos 14 à 24, panneaux 20 à 24. Panneaux sans bordure ni ombre, jamais imbriqués.

## Navigation

Menu à gauche : Photos, Annonce, Publication, et Réglages en bas.

- dès 1024 px : menu complet, 240 px
- de 721 à 1023 px : icônes et libellés, 96 px
- jusqu'à 720 px : tiroir ouvert par le bouton en haut à gauche

L'action principale reste collée en bas de l'écran (`.dock`).

## Mouvement

220 ms pour le tiroir, 320 ms pour la photo entre deux étapes. Coupé si l'appareil demande moins d'animations.
