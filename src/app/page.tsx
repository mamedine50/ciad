import Link from "next/link";
import {
  domaines,
  indicateurs,
  mission,
  mobilisation,
  organisation,
  valeurs,
  vision,
} from "@/data/contenu";
import {
  IconeCheck,
  IconeFleche,
  IconeMission,
  IconeValeurs,
  IconeVision,
  iconesBenefices,
  iconesDomaines,
} from "@/components/Icones";
import { AppelAction, Bouton, TitreSection } from "@/components/Ui";

export default function Accueil() {
  return (
    <>
      {/* ---------------- Bannière ---------------- */}
      <section className="relative overflow-hidden bg-ciad-900">
        <div className="trame-reseau absolute inset-0 opacity-30" aria-hidden="true" />
        <div
          className="absolute top-0 right-0 h-full w-1/2 bg-gradient-to-l from-ciad-700/40 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-or-500/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="conteneur relative py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <p className="font-titre text-xs font-bold tracking-[0.2em] text-or-400 uppercase">
              {organisation.nom}
            </p>
            <h1 className="mt-6 text-4xl leading-[1.08] text-white uppercase sm:text-5xl lg:text-6xl">
              {organisation.accroche.ligne1}
              <br />
              <span className="text-or-500">Transformer</span> l&apos;Afrique.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-relaxed text-ivoire-200/85 sm:text-lg">
              {organisation.chapeau}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Bouton href="/a-propos">
                Découvrir la CIAD
                <IconeFleche className="h-4 w-4" />
              </Bouton>
              <Bouton href="/adherer" variante="secondaire" ton="clair">
                Devenir membre
              </Bouton>
            </div>
            <p className="mt-10 border-l-2 border-or-500 pl-4 text-sm text-ivoire-200/70 italic">
              «&nbsp;{organisation.slogan}&nbsp;»
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- Domaines d'intervention ---------------- */}
      <section className="relative z-10 -mt-10 pb-4" aria-labelledby="titre-domaines">
        <div className="conteneur">
          <h2 id="titre-domaines" className="sr-only">
            Nos domaines d&apos;intervention
          </h2>
          <ul className="grid grid-cols-2 divide-ivoire-200 overflow-hidden rounded-2xl border border-ivoire-200 bg-white shadow-lg shadow-ciad-950/5 sm:grid-cols-3 lg:grid-cols-6 lg:divide-x">
            {domaines.map((d) => {
              const Icone = iconesDomaines[d.slug];
              return (
                <li key={d.slug} className="border-b border-ivoire-200 lg:border-b-0">
                  <Link
                    href={`/domaines/${d.slug}`}
                    className="group flex h-full flex-col items-center gap-2 px-4 py-7 text-center transition hover:bg-ciad-50"
                  >
                    <Icone className="h-9 w-9 text-ciad-700 transition group-hover:text-or-600" />
                    <span className="mt-1 font-titre text-[13px] font-bold tracking-wide text-ciad-900 uppercase">
                      {d.nom}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-encre-doux transition group-hover:text-or-600">
                      En savoir plus
                      <IconeFleche className="h-3 w-3" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------------- Vision / Mission / Valeurs ---------------- */}
      <section className="py-16 sm:py-20" aria-labelledby="titre-identite">
        <div className="conteneur">
          <h2 id="titre-identite" className="sr-only">
            Vision, mission et valeurs
          </h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Vision */}
            <article className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciad-50 text-ciad-700">
                  <IconeVision className="h-6 w-6" />
                </span>
                <h3 className="font-titre text-lg tracking-wide text-ciad-900 uppercase">
                  {vision.titre}
                </h3>
              </div>
              <span className="filet-or mt-5" />
              <p className="mt-5 leading-relaxed text-encre-doux">{vision.texte}</p>
            </article>

            {/* Mission */}
            <article className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-or-50 text-or-600">
                  <IconeMission className="h-6 w-6" />
                </span>
                <h3 className="font-titre text-lg tracking-wide text-or-700 uppercase">
                  {mission.titre}
                </h3>
              </div>
              <span className="filet-or mt-5" />
              <p className="mt-5 text-sm text-encre-doux">{mission.intro}</p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {mission.axes.map((axe) => (
                  <li key={axe.titre} className="flex items-start gap-2.5">
                    <IconeCheck className="mt-0.5 h-4 w-4 shrink-0 text-ciad-600" />
                    <span className="text-sm leading-snug text-encre">{axe.titre}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Valeurs */}
            <article className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ciad-50 text-ciad-700">
                  <IconeValeurs className="h-6 w-6" />
                </span>
                <h3 className="font-titre text-lg tracking-wide text-ciad-900 uppercase">
                  Nos valeurs
                </h3>
              </div>
              <span className="filet-or mt-5" />
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {valeurs.map((v) => (
                  <li key={v.titre} className="flex items-start gap-2.5">
                    <IconeCheck className="mt-0.5 h-4 w-4 shrink-0 text-or-600" />
                    <span className="text-sm leading-snug text-encre">{v.titre}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ---------------- Appel à la mobilisation ---------------- */}
      <section className="relative overflow-hidden bg-ciad-800" aria-labelledby="titre-mobilisation">
        <div className="trame-reseau absolute inset-0 opacity-25" aria-hidden="true" />
        <div className="conteneur relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <h2 id="titre-mobilisation" className="text-3xl text-white sm:text-4xl">
              {mobilisation.titre}
            </h2>
            <span className="filet-or mt-5" />
            <div className="mt-6 space-y-2 text-base leading-relaxed text-ivoire-200/85 sm:text-lg">
              {mobilisation.texte.map((ligne) => (
                <p key={ligne}>{ligne}</p>
              ))}
            </div>
            <p className="mt-7 font-titre text-lg font-extrabold tracking-wide text-or-500 uppercase sm:text-xl">
              {mobilisation.appel}
            </p>
            <div className="mt-8">
              <Bouton href="/adherer">
                Rejoindre la coalition
                <IconeFleche className="h-4 w-4" />
              </Bouton>
            </div>
          </div>

          <ul className="space-y-5 lg:border-l lg:border-white/10 lg:pl-14">
            {mobilisation.benefices.map((b, i) => {
              const Icone = iconesBenefices[i];
              return (
                <li key={b.titre} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-or-400">
                    <Icone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-titre text-base font-bold text-white">{b.titre}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ivoire-200/70">{b.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------------- Indicateurs ---------------- */}
      <section className="border-b border-ivoire-200 bg-white" aria-labelledby="titre-indicateurs">
        <div className="conteneur py-12">
          <h2 id="titre-indicateurs" className="sr-only">
            La CIAD en chiffres
          </h2>
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {indicateurs.map((ind) => (
              <div key={ind.libelle} className="text-center">
                <dt className="sr-only">{ind.libelle}</dt>
                <dd>
                  <span className="block font-titre text-3xl font-extrabold text-or-600 sm:text-4xl">
                    {ind.valeur}
                  </span>
                  <span className="mt-1 block text-sm text-encre-doux">{ind.libelle}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ---------------- Aperçu des domaines ---------------- */}
      <section className="py-16 sm:py-20">
        <div className="conteneur">
          <TitreSection
            surtitre="Nos domaines d'intervention"
            titre="Six terrains où l'ingénierie africaine doit reprendre la main"
            chapeau="La CIAD structure son action autour des secteurs qui conditionnent l'autonomie technique du continent."
            centre
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {domaines.map((d) => {
              const Icone = iconesDomaines[d.slug];
              return (
                <Link
                  key={d.slug}
                  href={`/domaines/${d.slug}`}
                  className="group flex flex-col rounded-xl border border-ivoire-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-or-300 hover:shadow-lg"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ciad-50 text-ciad-700 transition group-hover:bg-or-500 group-hover:text-white">
                    <Icone className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-titre text-lg text-ciad-900">{d.nom}</h3>
                  <p className="mt-2 grow text-sm leading-relaxed text-encre-doux">{d.resume}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-or-700">
                    En savoir plus
                    <IconeFleche className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <AppelAction />
    </>
  );
}
