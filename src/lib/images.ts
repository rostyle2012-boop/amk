/**
 * PHOTOS DU SITE — photos réelles des projets (dossier public/images/realisations/).
 * Pour ajouter ou remplacer une photo : déposez le fichier JPG dans ce dossier
 * et inscrivez son chemin ci-dessous, ex. "/images/realisations/ma-photo.jpg".
 * Les photos ont été recadrées et retouchées (lumière, couleurs, lignes verticales)
 * et leurs métadonnées (dont la position GPS) ont été retirées.
 */
const r = (name: string) => `/images/realisations/${name}.jpg`;

export const img = {
  hero: r("hero-aire-ouverte"),
  cuisineIlot: r("cuisine-ilot"),
  cuisineComptoir: r("cuisine-comptoir"),
  cuisineTerrasse: r("cuisine-terrasse"),
  salleAManger: r("salle-a-manger"),
  sdbDouche: r("salle-de-bain-douche"),
  sdbPrincipale: r("salle-de-bain-principale"),
  escalier: r("escalier-planchers"),
  escalierBois: r("escalier-bois"),
  hallEntree: r("hall-entree"),
  plancherBrique: r("plancher-brique"),
  sousSol: r("sous-sol-amenage"),
  commercial: r("local-commercial-cloisons"),
} as const;
