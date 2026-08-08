import type { Metadata } from "next";
import { organisation } from "@/data/contenu";
import { EnTetePage } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales et politique de confidentialité du site de la CIAD.",
  alternates: { canonical: "/mentions-legales" },
};

const sections = [
  {
    titre: "Éditeur du site",
    contenu: [
      `Le présent site est édité par la ${organisation.nom} (${organisation.sigle}), dont le siège est situé à ${organisation.siege}.`,
      `Contact : ${organisation.email}`,
    ],
  },
  {
    titre: "Hébergement",
    contenu: [
      "Les informations relatives à l'hébergeur (raison sociale, adresse et téléphone) sont à compléter avant la mise en ligne, conformément aux obligations légales applicables.",
    ],
  },
  {
    titre: "Propriété intellectuelle",
    contenu: [
      `L'ensemble des contenus du site — textes, logo, emblème, identité visuelle, illustrations et documents téléchargeables — est la propriété de la ${organisation.sigle}, sauf mention contraire.`,
      "Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite préalable est interdite.",
    ],
  },
  {
    titre: "Données personnelles",
    contenu: [
      "Les données transmises via les formulaires d'adhésion et de contact (nom, email, téléphone, pays, organisation, message) servent exclusivement à traiter la demande de l'utilisateur.",
      "Elles ne sont ni vendues, ni cédées, ni transmises à des tiers à des fins commerciales.",
      `Chaque personne dispose d'un droit d'accès, de rectification et de suppression de ses données, exerçable par simple demande à ${organisation.email}.`,
    ],
  },
  {
    titre: "Cookies",
    contenu: [
      "Ce site ne dépose aucun cookie publicitaire ni traceur tiers. Seuls des cookies strictement nécessaires au fonctionnement du site peuvent être utilisés.",
    ],
  },
  {
    titre: "Responsabilité",
    contenu: [
      `La ${organisation.sigle} s'efforce d'assurer l'exactitude des informations publiées, sans pouvoir garantir qu'elles soient exemptes d'erreur ou d'omission.`,
      "Les liens vers des sites externes n'engagent pas la responsabilité de l'organisation quant à leur contenu.",
    ],
  },
];

export default function MentionsLegales() {
  return (
    <>
      <EnTetePage
        surtitre="Informations légales"
        titre="Mentions légales"
        filDAriane={[{ libelle: "Mentions légales" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur max-w-3xl space-y-10">
          {sections.map((s) => (
            <article key={s.titre}>
              <h2 className="font-titre text-xl text-ciad-900">{s.titre}</h2>
              <span className="filet-or mt-4" />
              <div className="mt-4 space-y-3 leading-relaxed text-encre-doux">
                {s.contenu.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
