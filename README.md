# Portfolio de Sylvère Kinox Kouffossi

React 19 + Vite. Une seule dépendance en plus de React : `react-icons` pour les icônes des outils.
Aucune bibliothèque d'animation : tout est en CSS et en hooks maison.

## Lancer

```bash
npm install
npm run dev
```

## Où modifier quoi

| Besoin | Fichier |
| --- | --- |
| Textes en français | `src/i18n/fr.js` |
| Textes en anglais (même structure) | `src/i18n/en.js` |
| Certifications (ajout, lien, image) | `src/data/certs.js` |
| Outils autour du portrait (icônes) | `INNER` et `OUTER` dans `src/components/Hero.jsx` |
| Couleurs d'accent, fond clair | bloc `:root` et `[data-accent]` / `[data-mode]` en tête de `src/styles.css` |

Un texte écrit `[entre crochets]` est à compléter : il s'affiche surligné et la barre
« Brouillon » en bas à droite les compte. Elle disparaît quand il n'en reste aucun.

## Langue et couleurs

Le visiteur choisit la langue (bouton EN / FR) et les couleurs (bouton « Couleurs » :
5 accents, fond sombre ou clair) dans la barre du haut. Ses choix sont gardés dans son
navigateur. Par défaut : français, sauf si le navigateur est réglé en anglais.

## Ajouter un certificat

1. Scan : déposer l'image dans `public/certs/`, renseigner `image: '/certs/nom.jpg'`
   et retirer `placeholder: true`. La carte s'ouvre en plein écran.
2. Sans image ni lien, la carte s'affiche simplement, sans action.
3. Lien officiel (DataCamp, Udemy) : coller l'adresse dans `verifyUrl`. La carte devient un lien.
4. Programme non terminé : `status: 'en-cours'`.

## Composants

Aucune bibliothèque d'animation ni de 3D : le ciel, la carte, le défilement fluide et
les révélations sont écrits à la main.

- `space/SkyCanvas.jsx` : le ciel en WebGL, fixé derrière tout le site. Nébuleuse en bruit
  fractal, voie lactée, quatre couches d'étoiles à des profondeurs différentes (parallaxe).
  Sans WebGL, un dégradé CSS prend le relais.
- `space/Universe.jsx` : l'accueil. Arrivée en vitesse lumière, constellations (projets,
  outils, étapes, communautés), survol qui allume les liens, clic qui fait voler la caméra
  jusqu'à l'étoile et ouvre sa fiche, visite guidée, glisser pour se déplacer, zoom
  (boutons, pincement ou Ctrl + molette), clavier (Tab, Entrée, Échap).
- `space/view.js` : la caméra partagée entre le ciel et la carte.
- `data/universe.js` : les étoiles, leurs textes en français et en anglais, leurs liens.
  Pour ajouter une étoile : une entrée dans `NODES` (x, y, constellation, texte, section).
- Le reste de la page : `About` (+ `Expertise`), `Projects` (+ démos), `SearchLab`, `Timeline`,
  `Certifications`, `Sections` (journal, communauté, recommandation, contact).

Couleurs : `--accent` et les blocs `[data-accent]` / `[data-mode]` en tête de `src/styles.css`.
En mode clair, le contenu passe sur fond clair ; l'accueil reste de nuit.
Les animations respectent le réglage « réduire les animations » du système.
