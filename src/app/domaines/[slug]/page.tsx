import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { domaines } from "@/data/contenu";
import { IconeCheck, IconeFleche, iconesDomaines } from "@/components/Icones";
import { AppelAction, EnTetePage } from "@/components/Ui";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return domaines.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const domaine = domaines.find((d) => d.slug === slug);
  if (!domaine) return {};
  return {
    title: domaine.nom,
    description: domaine.description,
    alternates: { canonical: `/domaines/${domaine.slug}` },
  };
}

export default async function PageDomaine({ params }: Params) {
  const { slug } = await params;
  const domaine = domaines.find((d) => d.slug === slug);
  if (!domaine) notFound();

  const Icone = iconesDomaines[domaine.slug];
  const index = domaines.findIndex((d) => d.slug === domaine.slug);
  const suivant = domaines[(index + 1) % domaines.length];
  const precedent = domaines[(index - 1 + domaines.length) % domaines.length];

  return (
    <>
      <EnTetePage
        surtitre="Domaine d'intervention"
        titre={domaine.nom}
        chapeau={domaine.resume}
        filDAriane={[{ libelle: "Nos domaines", href: "/domaines" }, { libelle: domaine.nom }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <div>
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-ciad-50 text-ciad-700">
              <Icone className="h-8 w-8" />
            </span>
            <h2 className="mt-7 text-2xl text-ciad-900 sm:text-3xl">Le contexte</h2>
            <span className="filet-or mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-encre-doux">{domaine.description}</p>

            <h2 className="mt-12 text-2xl text-ciad-900 sm:text-3xl">Notre action</h2>
            <span className="filet-or mt-5" />
            <ul className="mt-7 space-y-4">
              {domaine.actions.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-3.5 rounded-xl border border-ivoire-200 bg-white p-5 shadow-sm"
                >
                  <IconeCheck className="mt-0.5 h-5 w-5 shrink-0 text-ciad-600" />
                  <span className="text-encre">{a}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="h-fit space-y-6 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-ciad-900 p-7 text-ivoire-100">
              <h2 className="font-titre text-sm font-bold tracking-[0.14em] text-or-400 uppercase">
                Les enjeux
              </h2>
              <span className="filet-or mt-3" />
              <ul className="mt-5 space-y-3.5 text-sm">
                {domaine.enjeux.map((e) => (
                  <li key={e} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-or-500" />
                    <span className="leading-relaxed text-ivoire-200/85">{e}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
              <h2 className="font-titre text-base text-ciad-900">
                Vous êtes ingénieur dans ce domaine ?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-encre-doux">
                Rejoignez le groupe de travail « {domaine.nom} » et participez aux études, avis
                techniques et publications de la coalition.
              </p>
              <Link
                href="/adherer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-or-500 px-5 py-3 text-sm font-bold tracking-wide text-ciad-950 uppercase transition hover:bg-or-400"
              >
                Devenir membre
                <IconeFleche className="h-4 w-4" />
              </Link>
            </div>

            <nav aria-label="Autres domaines" className="grid grid-cols-2 gap-3">
              <Link
                href={`/domaines/${precedent.slug}`}
                className="rounded-xl border border-ivoire-200 bg-white p-4 text-sm transition hover:border-or-300"
              >
                <span className="block text-xs text-encre-doux">Précédent</span>
                <span className="mt-0.5 block font-semibold text-ciad-900">{precedent.nom}</span>
              </Link>
              <Link
                href={`/domaines/${suivant.slug}`}
                className="rounded-xl border border-ivoire-200 bg-white p-4 text-right text-sm transition hover:border-or-300"
              >
                <span className="block text-xs text-encre-doux">Suivant</span>
                <span className="mt-0.5 block font-semibold text-ciad-900">{suivant.nom}</span>
              </Link>
            </nav>
          </aside>
        </div>
      </section>

      <AppelAction />
    </>
  );
}
