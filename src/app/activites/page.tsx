import type { Metadata } from "next";
import { activites } from "@/data/contenu";
import { ancre } from "@/lib/texte";
import { AppelAction, EnTetePage, TitreSection } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Nos activités",
  description:
    "Conseil technique, formation, recherche appliquée, colloques, mentorat et plaidoyer : les activités par lesquelles la CIAD met l'expertise africaine en mouvement.",
  alternates: { canonical: "/activites" },
};

export default function Activites() {
  return (
    <>
      <EnTetePage
        surtitre="Nos activités"
        titre="Ce que fait concrètement la coalition"
        chapeau="La CIAD agit sur six registres complémentaires, du conseil technique auprès des États jusqu'à l'accompagnement des jeunes ingénieurs."
        filDAriane={[{ libelle: "Nos activités" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur space-y-6">
          {activites.map((a, i) => (
            <article
              key={a.titre}
              id={ancre(a.titre)}
              className="scroll-mt-28 grid gap-6 rounded-2xl border border-ivoire-200 bg-white p-8 shadow-sm transition hover:border-or-300 hover:shadow-md sm:grid-cols-[auto_1fr] sm:gap-8"
            >
              <span className="font-titre text-4xl font-extrabold text-or-200 sm:text-5xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h2 className="font-titre text-xl text-ciad-900 sm:text-2xl">{a.titre}</h2>
                <span className="filet-or mt-4" />
                <p className="mt-4 leading-relaxed text-encre-doux">{a.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-ivoire-200 bg-ivoire-100 py-16 sm:py-20">
        <div className="conteneur">
          <TitreSection
            surtitre="Comment travailler avec nous"
            titre="Trois façons de solliciter la CIAD"
            centre
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                titre: "Institutions publiques",
                detail:
                  "Sollicitez un avis technique indépendant, une contre-expertise ou un appui à la définition d'un programme d'investissement.",
              },
              {
                titre: "Entreprises et bureaux d'études",
                detail:
                  "Nouez un partenariat sur un projet, mobilisez une expertise ponctuelle ou co-construisez un programme de formation.",
              },
              {
                titre: "Universités et centres de recherche",
                detail:
                  "Montez un projet de recherche appliquée, accueillez un séminaire ou intégrez le programme de mentorat.",
              },
            ].map((c) => (
              <article
                key={c.titre}
                className="rounded-xl border border-ivoire-200 bg-white p-7 shadow-sm"
              >
                <h3 className="font-titre text-lg text-ciad-900">{c.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-encre-doux">{c.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <AppelAction
        titre="Un projet à faire expertiser ?"
        texte="Décrivez-nous votre besoin : nous identifions dans le réseau les ingénieurs dont l'expertise correspond."
      />
    </>
  );
}
