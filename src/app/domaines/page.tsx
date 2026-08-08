import type { Metadata } from "next";
import Link from "next/link";
import { domaines } from "@/data/contenu";
import { IconeFleche, iconesDomaines } from "@/components/Icones";
import { AppelAction, EnTetePage } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Nos domaines d'intervention",
  description:
    "Infrastructures, énergie, mines, agro-industrie, numérique et transport : les six secteurs où la CIAD mobilise l'expertise des ingénieurs africains.",
  alternates: { canonical: "/domaines" },
};

export default function Domaines() {
  return (
    <>
      <EnTetePage
        surtitre="Nos domaines"
        titre="Six domaines d'intervention"
        chapeau="La CIAD concentre son action sur les secteurs qui déterminent la capacité de l'Afrique à construire et faire fonctionner ses propres systèmes techniques."
        filDAriane={[{ libelle: "Nos domaines" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur grid gap-6 md:grid-cols-2">
          {domaines.map((d) => {
            const Icone = iconesDomaines[d.slug];
            return (
              <article
                key={d.slug}
                className="group flex flex-col rounded-2xl border border-ivoire-200 bg-white p-8 shadow-sm transition hover:border-or-300 hover:shadow-lg"
              >
                <div className="flex items-start gap-5">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-ciad-50 text-ciad-700 transition group-hover:bg-or-500 group-hover:text-white">
                    <Icone className="h-7 w-7" />
                  </span>
                  <div>
                    <h2 className="font-titre text-xl text-ciad-900">{d.nom}</h2>
                    <p className="mt-1.5 text-sm text-encre-doux">{d.resume}</p>
                  </div>
                </div>

                <p className="mt-6 grow leading-relaxed text-encre-doux">{d.description}</p>

                <div className="mt-6 rounded-xl bg-ivoire-100 p-5">
                  <h3 className="font-titre text-xs font-bold tracking-[0.14em] text-or-700 uppercase">
                    Ce que fait la CIAD
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-encre-doux">
                    {d.actions.slice(0, 3).map((a) => (
                      <li key={a} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-or-500" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/domaines/${d.slug}`}
                  className="mt-6 inline-flex min-h-6 items-center gap-2 py-1 text-sm font-bold tracking-wide text-or-700 uppercase"
                >
                  Voir le détail
                  <IconeFleche className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <AppelAction
        titre="Votre expertise correspond à l'un de ces domaines ?"
        texte="Rejoignez le groupe de travail concerné et contribuez aux projets et aux prises de position de la coalition."
      />
    </>
  );
}
