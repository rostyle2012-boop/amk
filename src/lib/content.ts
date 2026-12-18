import { img } from "./images";

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  short: string;
  description: string;
  points: string[];
  image: string;
  /** Position de cadrage de la photo (CSS object-position), ex. "50% 40%". */
  focus?: string;
  icon: "house" | "renovation" | "commercial" | "management" | "tools" | "extension";
};

export const services: Service[] = [
  {
    slug: "construction-neuve",
    navLabel: "Construction",
    title: "Construction neuve",
    short: "Maisons unifamiliales, multilogements et bâtiments sur mesure, des fondations à la remise des clés.",
    description:
      "Nous réalisons votre projet de construction neuve de A à Z : coordination avec l'architecte ou le technologue, demande de permis, excavation, fondations, structure, enveloppe du bâtiment et finition intérieure.",
    points: ["Résidences unifamiliales et multilogements", "Coordination des plans et permis", "Structure, enveloppe et finition", "Suivi rigoureux de l'échéancier"],
    image: img.cuisineIlot,
    focus: "50% 40%",
    icon: "house",
  },
  {
    slug: "renovation-residentielle",
    navLabel: "Résidentiel",
    title: "Rénovation résidentielle",
    short: "Cuisines, salles de bain, sous-sols et rénovations complètes réalisées avec soin et précision.",
    description:
      "Qu'il s'agisse d'une pièce ou de la maison entière, nous transformons vos espaces de vie avec des matériaux de qualité et une exécution soignée, en respectant votre quotidien pendant les travaux.",
    points: ["Cuisines et salles de bain", "Finition de sous-sol", "Rénovation majeure et mise aux normes", "Réparation après sinistre"],
    image: img.plancherBrique,
    focus: "50% 30%",
    icon: "renovation",
  },
  {
    slug: "renovation-commerciale",
    navLabel: "Commercial",
    title: "Rénovation commerciale",
    short: "Aménagement de bureaux, commerces et locaux professionnels avec un minimum d'interruption.",
    description:
      "Nous planifions les travaux commerciaux pour limiter l'impact sur vos opérations : aménagement de locaux, réfection de bureaux, conformité au Code de construction et travaux en horaire adapté.",
    points: ["Aménagement de bureaux et commerces", "Travaux planifiés selon vos opérations", "Conformité et mise aux normes", "Coordination des corps de métier"],
    image: img.commercial,
    icon: "commercial",
  },
  {
    slug: "gestion-de-projets",
    navLabel: "Gestion de projets",
    title: "Gestion de projets",
    short: "Un chargé de projet dédié qui coordonne budget, échéancier et sous-traitants.",
    description:
      "Notre équipe prend en charge la planification, l'estimation, l'approvisionnement et la coordination de tous les intervenants. Vous avez un seul interlocuteur et une vision claire de l'avancement.",
    points: ["Estimation détaillée et transparente", "Planification et échéancier", "Coordination des sous-traitants", "Suivi de chantier et reddition de comptes"],
    image: img.salleAManger,
    focus: "50% 40%",
    icon: "management",
  },
  {
    slug: "travaux-interieurs-exterieurs",
    navLabel: "Intérieur et extérieur",
    title: "Travaux intérieurs et extérieurs",
    short: "Finition intérieure, revêtements, toitures, portes, fenêtres et aménagements extérieurs.",
    description:
      "Des finitions intérieures haut de gamme aux travaux d'enveloppe extérieure, nous assurons des réalisations durables, adaptées au climat québécois.",
    points: ["Finition intérieure et menuiserie", "Revêtement extérieur et toiture", "Portes, fenêtres et isolation", "Terrasses et aménagements extérieurs"],
    image: img.cuisineTerrasse,
    focus: "50% 40%",
    icon: "tools",
  },
  {
    slug: "agrandissement-transformation",
    navLabel: "Agrandissement",
    title: "Agrandissement et transformation",
    short: "Ajout d'étage, rallonge, garage ou réaménagement complet pour gagner de l'espace.",
    description:
      "Agrandir plutôt que déménager : nous concevons et réalisons des agrandissements qui s'intègrent parfaitement à l'architecture existante, de l'analyse structurale à la finition.",
    points: ["Ajout d'étage et rallonge", "Garage et annexe", "Ouverture de murs porteurs", "Intégration architecturale"],
    image: img.sousSol,
    icon: "extension",
  },
];

export type Project = {
  title: string;
  category: "Cuisines" | "Salles de bain" | "Espaces de vie" | "Escaliers et planchers";
  type: string;
  image: string;
};

/** Galerie — les 4 premiers projets apparaissent aussi sur la page d'accueil. */
export const projects: Project[] = [
  { title: "Aire ouverte lumineuse", category: "Espaces de vie", type: "Maison neuve", image: img.hero },
  { title: "Cuisine avec îlot central", category: "Cuisines", type: "Maison neuve", image: img.cuisineIlot },
  { title: "Douche vitrée et céramique effet marbre", category: "Salles de bain", type: "Maison neuve", image: img.sdbDouche },
  { title: "Salle à manger baignée de lumière", category: "Espaces de vie", type: "Maison neuve", image: img.salleAManger },
  { title: "Salle de bain principale", category: "Salles de bain", type: "Bain et douche", image: img.sdbPrincipale },
  { title: "Escalier et planchers", category: "Escaliers et planchers", type: "Maison neuve", image: img.escalier },
  { title: "Cuisine — comptoir et rangement", category: "Cuisines", type: "Maison neuve", image: img.cuisineComptoir },
  { title: "Sous-sol aménagé", category: "Espaces de vie", type: "Finition de sous-sol", image: img.sousSol },
  { title: "Escalier en bois", category: "Escaliers et planchers", type: "Finition intérieure", image: img.escalierBois },
  { title: "Plancher et mur de brique", category: "Escaliers et planchers", type: "Rénovation", image: img.plancherBrique },
  { title: "Cuisine ouverte sur la terrasse", category: "Cuisines", type: "Maison neuve", image: img.cuisineTerrasse },
  { title: "Hall d'entrée et escalier", category: "Escaliers et planchers", type: "Maison neuve", image: img.hallEntree },
];

/**
 * Comparatifs avant / après (curseur interactif) — affichés sur la page Réalisations
 * seulement s'il y en a au moins un. Prenez les deux photos du même angle.
 * Exemple : { title: "Cuisine — Blainville", before: "/images/realisations/cuisine-avant.jpg", after: "/images/realisations/cuisine-apres.jpg" }
 */
export const beforeAfter: { title: string; before: string; after: string }[] = [];

export const process = [
  { title: "Consultation", text: "Rencontre sur place pour comprendre vos besoins, vos contraintes et votre budget." },
  { title: "Soumission détaillée", text: "Une estimation claire, poste par poste, sans surprise." },
  { title: "Planification", text: "Plans, permis, échéancier et sélection des matériaux." },
  { title: "Réalisation", text: "Exécution par des équipes qualifiées, suivi de chantier rigoureux." },
  { title: "Livraison", text: "Inspection finale avec vous et remise d'un projet conforme à vos attentes." },
];

export const values = [
  { title: "Licence RBQ", text: "Entrepreneur général détenant la licence RBQ 5855-3082-01." },
  { title: "Un seul interlocuteur", text: "Un chargé de projet dédié du début à la fin de vos travaux." },
  { title: "Transparence", text: "Soumissions détaillées et communication claire à chaque étape." },
  { title: "Qualité d'exécution", text: "Matériaux choisis avec soin et finitions irréprochables." },
];

export const projectTypes = [
  "Construction neuve",
  "Rénovation résidentielle",
  "Rénovation commerciale",
  "Agrandissement / transformation",
  "Cuisine ou salle de bain",
  "Sous-sol",
  "Travaux extérieurs",
  "Gestion de projet",
  "Autre",
];
