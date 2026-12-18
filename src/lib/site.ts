/**
 * Configuration centrale du site — modifiez ici les coordonnées de l'entreprise.
 * Tous les composants et pages lisent ces valeurs.
 */
export const site = {
  name: "Groupe AMK",
  legalName: "Construction et rénovation AMK Inc.",
  tagline: "Bâtir avec vision. Rénover avec excellence.",
  description:
    "Groupe AMK, entrepreneur général licencié RBQ dans les Laurentides : construction neuve, rénovation résidentielle et commerciale, agrandissement et gestion de projets clé en main.",
  url: "https://groupeamk.ca",
  email: "groupeamk@hotmail.com",
  /**
   * Téléphone : laissez vide pour masquer les boutons d'appel.
   * Format d'affichage : "450 555-1234" — le lien tel: est généré automatiquement.
   */
  phone: "514 589-5594",
  rbq: "5855-3082-01",
  region: "Laurentides",
  serviceArea: "Laurentides et environs",
  cities: [
    "Saint-Jérôme",
    "Mirabel",
    "Blainville",
    "Sainte-Thérèse",
    "Boisbriand",
    "Rosemère",
    "Saint-Colomban",
    "Prévost",
    "Sainte-Sophie",
    "Saint-Sauveur",
    "Sainte-Adèle",
    "Val-David",
    "Lachute",
    "Mont-Tremblant",
  ],
  /** Carte Google Maps (sans clé d'API). Remplacez par l'adresse du bureau si désiré. */
  mapQuery: "Laurentides, Québec",
  social: {
    facebook: "",
    instagram: "",
  },
} as const;

export const telHref = (phone: string) => `tel:+1${phone.replace(/\D/g, "").replace(/^1/, "")}`;

export const nav = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;
