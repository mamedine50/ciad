import type { Metadata } from "next";
import { mission, organisation, valeurs, vision } from "@/data/contenu";
import { IconeCheck, IconeMission, IconeValeurs, IconeVision } from "@/components/Icones";
import { AppelAction, EnTetePage, TitreSection } from "@/components/Ui";

export const metadata: Metadata = {
  title: "Qui sommes-nous",
  description:
    "La CIAD réunit les ingénieurs africains du continent et de la diaspora autour d'une vision commune : une Afrique capable de concevoir, construire et maintenir ses propres infrastructures.",
  alternates: { canonical: "/a-propos" },
};

export default function APropos() {
  return (
    <>
      <EnTetePage
        surtitre="À propos"
        titre="Une coalition d'ingénieurs au service du continent"
        chapeau={organisation.chapeau}
        filDAriane={[{ libelle: "À propos" }]}
      />

      {/* Présentation */}
      <section className="py-16 sm:py-20">
        <div className="conteneur grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <div>
            <TitreSection surtitre="Qui sommes-nous" titre="La CIAD en quelques mots" />
            <div className="mt-7 space-y-5 leading-relaxed text-encre-doux">
              <p>
                La <strong className="text-ciad-800">{organisation.nom}</strong> ({organisation.sigle})
                est une organisation qui fédère les ingénieurs africains, où qu&apos;ils exercent, autour
                d&apos;un objectif unique : mettre la compétence technique africaine au service du
                développement du continent.
              </p>
              <p>
                Le constat qui la fonde est simple. L&apos;Afrique dispose d&apos;ingénieurs de haut
                niveau, formés sur le continent comme à l&apos;étranger, et de ressources considérables.
                Ce qui lui manque, c&apos;est une plateforme capable d&apos;unir durablement ces
                compétences et de les rendre disponibles là où les décisions techniques se prennent.
              </p>
              <p>
                La CIAD organise cette mise en commun : elle rassemble les expertises par domaine, les
                met à disposition des décideurs publics et des maîtres d&apos;ouvrage, et travaille à ce
                que le savoir-faire produit reste et se transmette en Afrique.
              </p>
              <blockquote className="border-l-4 border-or-500 bg-ivoire-100 py-4 pr-4 pl-5 font-titre text-lg font-semibold text-ciad-800 italic">
                «&nbsp;{organisation.slogan}&nbsp;»
              </blockquote>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm">
            <h2 className="font-titre text-sm font-bold tracking-[0.14em] text-or-700 uppercase">
              Identité
            </h2>
            <span className="filet-or mt-3" />
            <dl className="mt-6 space-y-5 text-sm">
              <div>
                <dt className="font-semibold text-ciad-900">Dénomination</dt>
                <dd className="mt-1 text-encre-doux">{organisation.nom}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ciad-900">Sigle</dt>
                <dd className="mt-1 text-encre-doux">{organisation.sigle}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ciad-900">Siège</dt>
                <dd className="mt-1 text-encre-doux">{organisation.siege}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ciad-900">Champ d&apos;action</dt>
                <dd className="mt-1 text-encre-doux">
                  Continent africain et diaspora, six domaines d&apos;intervention.
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ciad-900">Contact</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${organisation.email}`}
                    className="inline-block min-h-6 py-0.5 text-or-700 underline-offset-2 hover:underline"
                  >
                    {organisation.email}
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="scroll-mt-24 bg-ciad-900 py-16 sm:py-20">
        <div className="conteneur grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="inline-grid h-14 w-14 place-items-center rounded-full bg-white/10 text-or-400">
              <IconeVision className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-3xl text-white sm:text-4xl">{vision.titre}</h2>
            <span className="filet-or mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ivoire-200/85">{vision.texte}</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur">
            <span className="inline-grid h-14 w-14 place-items-center rounded-full bg-or-500 text-ciad-950">
              <IconeMission className="h-7 w-7" />
            </span>
            <h2 className="mt-6 text-2xl text-white sm:text-3xl">{mission.titre}</h2>
            <p className="mt-4 text-ivoire-200/75">{mission.intro}</p>
            <ul className="mt-6 space-y-3">
              {mission.axes.map((axe) => (
                <li key={axe.titre} className="flex items-start gap-3">
                  <IconeCheck className="mt-0.5 h-5 w-5 shrink-0 text-or-400" />
                  <span className="text-ivoire-100">{axe.titre}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Détail de la mission */}
      <section className="py-16 sm:py-20">
        <div className="conteneur">
          <TitreSection
            surtitre="Notre mission en détail"
            titre="Six leviers d'action"
            chapeau="Chaque axe de la mission CIAD se traduit par des engagements concrets auprès des décideurs, des entreprises et des ingénieurs du continent."
            centre
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {mission.axes.map((axe, i) => (
              <article
                key={axe.titre}
                className="rounded-xl border border-ivoire-200 bg-white p-7 shadow-sm transition hover:border-or-300 hover:shadow-md"
              >
                <span className="font-titre text-3xl font-extrabold text-or-200">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-titre text-lg text-ciad-900">{axe.titre}</h3>
                <p className="mt-3 text-sm leading-relaxed text-encre-doux">{axe.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section id="valeurs" className="scroll-mt-24 border-t border-ivoire-200 bg-ivoire-100 py-16 sm:py-20">
        <div className="conteneur">
          <div className="flex flex-col items-center text-center">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-ciad-700 shadow-sm">
              <IconeValeurs className="h-7 w-7" />
            </span>
            <div className="mt-6">
              <TitreSection
                surtitre="Ce qui nous engage"
                titre="Nos valeurs"
                chapeau="Huit principes qui encadrent le travail de chaque membre de la coalition."
                centre
              />
            </div>
          </div>

          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {valeurs.map((v) => (
              <li
                key={v.titre}
                className="rounded-xl border border-ivoire-200 bg-white p-6 shadow-sm transition hover:border-or-300"
              >
                <div className="flex items-center gap-2.5">
                  <IconeCheck className="h-5 w-5 shrink-0 text-or-600" />
                  <h3 className="font-titre text-base text-ciad-900">{v.titre}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-encre-doux">{v.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AppelAction />
    </>
  );
}
