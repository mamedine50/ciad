import type { Metadata } from "next";
import { mobilisation, typesAdhesion } from "@/data/contenu";
import { IconeCheck, iconesBenefices } from "@/components/Icones";
import { EnTetePage, TitreSection } from "@/components/Ui";
import Formulaire from "@/components/Formulaire";

export const metadata: Metadata = {
  title: "Devenez membre",
  description:
    "Ingénieur, étudiant ou institution : rejoignez la Coalition des Ingénieurs Africains pour le Développement et contribuez aux projets qui transforment le continent.",
  alternates: { canonical: "/adherer" },
};

export default function Adherer() {
  return (
    <>
      <EnTetePage
        surtitre="Devenez membre"
        titre="Rejoignez la CIAD"
        chapeau={mobilisation.appel}
        filDAriane={[{ libelle: "Devenez membre" }]}
      />

      {/* Bénéfices */}
      <section className="border-b border-ivoire-200 bg-white py-14">
        <div className="conteneur">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {mobilisation.benefices.map((b, i) => {
              const Icone = iconesBenefices[i];
              return (
                <li key={b.titre}>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-ciad-50 text-ciad-700">
                    <Icone className="h-6 w-6" />
                  </span>
                  <h2 className="mt-4 font-titre text-base text-ciad-900">{b.titre}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-encre-doux">{b.detail}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Types d'adhésion */}
      <section className="py-16 sm:py-20">
        <div className="conteneur">
          <TitreSection
            surtitre="Trois profils de membres"
            titre="Quelle adhésion vous correspond ?"
            centre
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {typesAdhesion.map((t) => (
              <article
                key={t.cle}
                className="flex flex-col rounded-2xl border border-ivoire-200 bg-white p-8 shadow-sm transition hover:border-or-300 hover:shadow-md"
              >
                <h3 className="font-titre text-xl text-ciad-900">{t.titre}</h3>
                <span className="filet-or mt-4" />
                <p className="mt-4 text-sm leading-relaxed text-encre-doux">{t.profil}</p>
                <ul className="mt-6 space-y-3 border-t border-ivoire-200 pt-6">
                  {t.avantages.map((a) => (
                    <li key={a} className="flex items-start gap-2.5 text-sm">
                      <IconeCheck className="mt-0.5 h-4 w-4 shrink-0 text-or-600" />
                      <span className="text-encre">{a}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire */}
      <section className="border-t border-ivoire-200 bg-ivoire-100 py-16 sm:py-20">
        <div className="conteneur grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <TitreSection surtitre="Formulaire" titre="Demande d'adhésion" />
            <p className="mt-6 leading-relaxed text-encre-doux">
              Remplissez ce formulaire : le secrétariat vous recontacte pour finaliser votre
              inscription et vous orienter vers le groupe de travail correspondant à votre expertise.
            </p>
            <ol className="mt-8 space-y-5">
              {[
                "Vous transmettez votre demande.",
                "Le secrétariat vérifie votre profil et vous répond.",
                "Vous rejoignez le groupe de travail de votre domaine.",
              ].map((etape, i) => (
                <li key={etape} className="flex items-start gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ciad-800 font-titre text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm text-encre">{etape}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm sm:p-9">
            <Formulaire type="adhesion" />
          </div>
        </div>
      </section>
    </>
  );
}
