import type { Metadata } from "next";
import { domaines, organisation, publications } from "@/data/contenu";
import { AppelAction, EnTetePage } from "@/components/Ui";
import { IconeMail } from "@/components/Icones";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Notes de position, études, guides techniques et rapports produits par les groupes de travail de la CIAD.",
  alternates: { canonical: "/publications" },
};

export default function Publications() {
  return (
    <>
      <EnTetePage
        surtitre="Publications"
        titre="Notes, études et guides techniques"
        chapeau="Les groupes de travail de la CIAD produisent des documents destinés aux décideurs publics, aux maîtres d'ouvrage et aux ingénieurs en exercice."
        filDAriane={[{ libelle: "Publications" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur">
          <div className="rounded-xl border border-or-200 bg-or-50 p-5 text-sm text-ciad-900">
            <p>
              <strong>Publications en préparation.</strong> Les premiers documents des groupes de
              travail paraîtront prochainement. Écrivez-nous à{" "}
              <a
                href={`mailto:${organisation.email}`}
                className="font-semibold text-or-700 underline underline-offset-2"
              >
                {organisation.email}
              </a>{" "}
              pour être informé de leur parution.
            </p>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {publications.map((p) => (
              <li key={p.titre}>
                <article className="flex h-full flex-col rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm transition hover:border-or-300 hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="rounded-full bg-ciad-50 px-3 py-1 text-xs font-bold tracking-wide text-ciad-700 uppercase">
                      {p.categorie}
                    </span>
                    <span className="text-xs text-encre-doux">{p.date}</span>
                  </div>
                  <h2 className="mt-4 font-titre text-lg leading-snug text-ciad-900">{p.titre}</h2>
                  <p className="mt-3 grow text-sm leading-relaxed text-encre-doux">{p.resume}</p>
                  <span className="mt-5 text-xs font-semibold tracking-wide text-encre-doux uppercase">
                    Disponible prochainement
                  </span>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ivoire-200 bg-ivoire-100 py-16">
        <div className="conteneur grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h2 className="text-2xl text-ciad-900 sm:text-3xl">Contribuer à nos publications</h2>
            <span className="filet-or mt-5" />
            <p className="mt-5 leading-relaxed text-encre-doux">
              Les membres de la CIAD peuvent proposer une contribution, rejoindre le comité de
              relecture d&apos;un domaine ou soumettre un travail de recherche appliquée. Chaque
              publication est validée par les pairs du groupe de travail concerné.
            </p>
            <a
              href={`mailto:${organisation.email}?subject=${encodeURIComponent("Proposition de contribution — publications CIAD")}`}
              className="mt-7 inline-flex items-center gap-2.5 rounded-lg bg-or-500 px-6 py-3.5 text-sm font-bold tracking-wide text-ciad-950 uppercase transition hover:bg-or-400"
            >
              <IconeMail className="h-4 w-4" />
              Proposer une contribution
            </a>
          </div>

          <div className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
            <h3 className="font-titre text-sm font-bold tracking-[0.14em] text-or-700 uppercase">
              Comités de relecture par domaine
            </h3>
            <span className="filet-or mt-3" />
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
              {domaines.map((d) => (
                <li
                  key={d.slug}
                  className="rounded-lg bg-ivoire-100 px-4 py-2.5 text-sm font-semibold text-ciad-900"
                >
                  {d.nom}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <AppelAction />
    </>
  );
}
