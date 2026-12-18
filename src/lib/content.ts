import { img } from "./images";

export type Service = {
  slug: string;
  title: string;
  navLabel: string;
  short: string;
  description: string;
  points: string[];
  image: string;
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
    image: img.escalier,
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
    image: img.cuisineShaker,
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
    image: img.commercialCloisons,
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
    image: img.commercialDemolition,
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
    image: img.plancher,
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
    image: img.sdbMiseANu,
    icon: "extension",
  },
];

export type Project = {
  title: string;
  category: "Résidentiel" | "Multilogement" | "Commercial";
  type: string;
  image: string;
};

/** Photos réelles de chantiers. Ajoutez la ville au titre pour le référencement (ex. « Cuisine — Blainville »). */
export const projects: Project[] = [
  { title: "Escalier et planchers", category: "Résidentiel", type: "Finition intérieure", image: img.escalier },
  { title: "Cuisine shaker blanche", category: "Résidentiel", type: "Cuisine", image: img.cuisineShaker },
  { title: "Salle de bain — céramique et barre d'appui", category: "Multilogement", type: "Salle de bain", image: img.sdbFinition },
  { title: "Aménagement d'un local commercial", category: "Commercial", type: "Cloisons et gypse", image: img.commercialCloisons },
  { title: "Installation d'armoires de cuisine", category: "Résidentiel", type: "Cuisine", image: img.cuisineArmoires },
  { title: "Plancher de bois franc", category: "Résidentiel", type: "Planchers", image: img.plancher },
  { title: "Membrane d'étanchéité et céramique de plancher", category: "Multilogement", type: "Salle de bain", image: img.sdbMembrane },
  { title: "Démolition et réaménagement commercial", category: "Commercial", type: "Démolition", image: img.commercialDemolition },
  { title: "Baignoire autoportante", category: "Résidentiel", type: "Salle de bain", image: img.baignoire },
  { title: "Pose de céramique murale", category: "Multilogement", type: "Salle de bain", image: img.sdbCeramique },
  { title: "Ouverture des murs et mise aux normes", category: "Multilogement", type: "Démolition", image: img.sdbMiseANu },
  { title: "Démolition d'une salle de bain", category: "Multilogement", type: "Avant travaux", image: img.sdbDemolition },
];

/** Étapes réelles d'une rénovation de salles de bain dans un immeuble multilogement. */
export const projectSteps = [
  { label: "Avant", title: "Démolition complète", text: "Retrait de la céramique, du gypse et de l'ancienne baignoire jusqu'à la structure.", image: img.sdbDemolition },
  { label: "Étape 2", title: "Étanchéité", text: "Nouvelle baignoire et membrane d'étanchéité Schluter-Kerdi sur tous les murs.", image: img.sdbEtancheite },
  { label: "Étape 3", title: "Pose de céramique", text: "Céramique murale de type métro, posée avec système de nivellement.", image: img.sdbCeramique },
  { label: "Après", title: "Finition", text: "Joints, barre d'appui et accessoires : une salle de bain durable et facile d'entretien.", image: img.sdbFinition },
];

/**
 * Comparateurs avant/après à curseur — à utiliser avec deux photos prises du MÊME angle.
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
