import { domaines } from "./contenu";

export type LienNav = {
  libelle: string;
  href: string;
  sousLiens?: readonly { libelle: string; href: string; detail?: string }[];
};

export const navigation: readonly LienNav[] = [
  { libelle: "Accueil", href: "/" },
  {
    libelle: "À propos",
    href: "/a-propos",
    sousLiens: [
      { libelle: "Qui sommes-nous", href: "/a-propos", detail: "L'origine et la raison d'être de la coalition" },
      { libelle: "Vision et mission", href: "/a-propos#vision", detail: "Ce que nous voulons, ce que nous faisons" },
      { libelle: "Nos valeurs", href: "/a-propos#valeurs", detail: "Les principes qui engagent nos membres" },
    ],
  },
  {
    libelle: "Nos domaines",
    href: "/domaines",
    sousLiens: domaines.map((d) => ({
      libelle: d.nom,
      href: `/domaines/${d.slug}`,
      detail: d.resume,
    })),
  },
  {
    libelle: "Nos activités",
    href: "/activites",
    sousLiens: [
      { libelle: "Toutes nos activités", href: "/activites", detail: "Conseil, formation, recherche, plaidoyer" },
      { libelle: "Conseil et expertise", href: "/activites#conseil-et-expertise-technique" },
      { libelle: "Formation", href: "/activites#formation-et-renforcement-de-capacites" },
      { libelle: "Colloques et rencontres", href: "/activites#colloques-et-rencontres-professionnelles" },
    ],
  },
  { libelle: "Publications", href: "/publications" },
  { libelle: "Devenez membre", href: "/adherer" },
  { libelle: "Contact", href: "/contact" },
];
