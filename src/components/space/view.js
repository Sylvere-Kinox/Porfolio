// État partagé de la « caméra », lu à chaque image par le ciel (WebGL) et par la carte.
// Un simple objet modifié en place : aucun re-rendu React pendant l'animation.
export const view = {
  x: 0, y: 0,        // position de la caméra dans le monde
  z: 1,              // zoom
  mx: 0, my: 0,      // pointeur, de -1 à 1, pour la parallaxe
  warp: 0,           // 1 pendant l'arrivée en vitesse lumière, puis 0
  dim: 0,            // 0 sur l'accueil, jusqu'à 1 plus bas dans la page
  heroVisible: true,
  dirty: true,       // une image à redessiner (utile en mouvement réduit)
};
