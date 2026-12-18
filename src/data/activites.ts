// هاد النوع كيوصف النشاط باش نخدمو بـ TypeScript مزيان
export type Activite = {
  id: string;
  titre: string;
  categorie: "atelier" | "conference" | "visite" | "forum";
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

// هادي ليستة الأنشطة ديال الحرم الجامعي
export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    lieu: "Salle B12",
    description: "Découvrir Expo et créer une première application mobile.",
    capacite: 12,
    inscrits: 9,
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    lieu: "Labo Info 2",
    description: "Apprendre les bases de Git pour gérer un projet.",
    capacite: 18,
    inscrits: 18,
  },
  {
    id: "a3",
    titre: "Conférence IA",
    categorie: "conference",
    lieu: "Amphi A",
    description: "Comprendre les usages de l'intelligence artificielle.",
    capacite: 60,
    inscrits: 45,
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    lieu: "Laboratoire FSA",
    description: "Visiter le laboratoire et découvrir les équipements.",
    capacite: 15,
    inscrits: 12,
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    lieu: "Salle C3",
    description: "Apprendre les bases de l'ergonomie mobile.",
    capacite: 20,
    inscrits: 11,
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    lieu: "Hall principal",
    description: "Rencontrer des entreprises et découvrir des stages.",
    capacite: 80,
    inscrits: 70,
  },
];
