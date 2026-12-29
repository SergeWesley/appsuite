export interface Subscription {
  id: string;
  user_id: string;
  name: string;
  amount: number;
  billing_date: number; // 1-31
  category: string;
  app_link?: string;
  color?: string; // Hex color or pre-defined tailwind base string
  active?: boolean;
  created_at: string;
}

export interface SubscriptionFormData {
  name: string;
  amount: number;
  billing_date: number;
  category: string;
  app_link?: string;
  color?: string;
}

export const SUBSCRIPTION_CATEGORIES = [
  "Divertissement",   // Entertainment (Netflix, Spotify)
  "Utilitaires",      // Utilities (Internet, Phone)
  "Logiciels",        // Software (Adobe, Notion)
  "Santé/Sport",      // Health/Fitness (Gym)
  "Transport",        // Transport (Uber, train, métro)
  "Alimentation",     // Food (restaurants, supermarché)
  "Éducation",        // Education (cours, livres)
  "Assurance",        // Insurance (auto, habitation)
  "Logement",         // Housing (loyer, charges)
  "Voiture",          // Car (essence, assurance auto, entretien)
  "Autre",            // Other
];

// Couleur par défaut pour chaque catégorie, utilisée si aucune couleur n'est définie
export const SUBSCRIPTION_CATEGORY_COLORS: Record<string, string> = {
  "Divertissement": "#8b5cf6",   // Violet
  "Utilitaires": "#3b82f6",      // Bleu
  "Logiciels": "#10b981",        // Vert
  "Santé/Sport": "#ef4444",      // Rouge
  "Transport": "#f59e0b",        // Orange
  "Alimentation": "#a855f7",     // Mauve
  "Éducation": "#22c55e",        // Vert émeraude
  "Assurance": "#6366f1",        // Indigo
  "Logement": "#ec4899",         // Rose
  "Voiture": "#f97316",          // Orange rouge
  "Autre": "#6b7280",            // Gris
};

export const getCategoryColor = (category?: string): string => {
  if (!category) return "#ef4444"; // Red-500 fallback
  return SUBSCRIPTION_CATEGORY_COLORS[category] ?? "#ef4444";
};

export interface SubscriptionTemplate {
  id: string;
  name: string;
  category: string;
  app_link: string;
  color: string;
}

export const SUBSCRIPTION_TEMPLATES: SubscriptionTemplate[] = [
  {
    id: "netflix",
    name: "Netflix",
    category: "Divertissement",
    app_link: "https://www.netflix.com",
    color: "#E50914"
  },
  {
    id: "spotify",
    name: "Spotify",
    category: "Divertissement",
    app_link: "https://open.spotify.com",
    color: "#1DB954"
  },
  {
    id: "prime",
    name: "Amazon Prime",
    category: "Divertissement",
    app_link: "https://www.primevideo.com",
    color: "#00A8E1"
  },
  {
    id: "gym",
    name: "Basic-Fit",
    category: "Santé/Sport",
    app_link: "https://www.basic-fit.com",
    color: "#FF6600"
  },
  {
    id: "chatgpt",
    name: "ChatGPT Plus",
    category: "Utilitaires",
    app_link: "https://chat.openai.com",
    color: "#10A37F"
  },
  {
    id: "uber",
    name: "Uber One",
    category: "Transport",
    app_link: "https://www.uber.com",
    color: "#000000"
  },
  {
    id: "myfactory",
    name: "MyFactory",
    category: "Alimentation",
    app_link: "https://www.myfactory.fr",
    color: "#F97316"
  },
  {
    id: "coursera",
    name: "Coursera Plus",
    category: "Éducation",
    app_link: "https://www.coursera.org",
    color: "#0056D2"
  },
  {
    id: "maaf",
    name: "MAAF Assurance",
    category: "Assurance",
    app_link: "https://www.maaf.fr",
    color: "#F39200"
  },
  {
    id: "airbnb",
    name: "Airbnb Logement",
    category: "Logement",
    app_link: "https://www.airbnb.fr",
    color: "#FF3A21"
  },
  {
    id: "totalenergies",
    name: "TotalEnergies Carte",
    category: "Voiture",
    app_link: "https://www.totalenergies.fr",
    color: "#C40227"
  },
];