/**
 * PHOTOS DU SITE — photos réelles des chantiers (dossier public/images/realisations/).
 * Pour ajouter ou remplacer une photo : déposez le fichier JPG dans ce dossier
 * et inscrivez son chemin ci-dessous, ex. "/images/realisations/ma-photo.jpg".
 * Les métadonnées (dont la position GPS) ont été retirées des fichiers.
 */
const r = (name: string) => `/images/realisations/${name}.jpg`;

export const img = {
  hero: r("hero-escalier"),
  escalier: r("escalier-planchers"),
  cuisineShaker: r("cuisine-shaker"),
  cuisineArmoires: r("cuisine-armoires"),
  plancher: r("plancher-bois-franc"),
  baignoire: r("baignoire-autoportante"),
  commercialCloisons: r("local-commercial-cloisons"),
  commercialDemolition: r("local-commercial-demolition"),
  sdbFinition: r("sdb-finition"),
  sdbMembrane: r("sdb-membrane-plancher"),
  sdbCeramique: r("sdb-ceramique"),
  sdbMiseANu: r("sdb-mise-a-nu"),
  sdbDemolition: r("sdb-demolition"),
  sdbEtancheite: r("sdb-etancheite"),
} as const;
