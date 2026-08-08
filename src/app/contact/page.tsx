import type { Metadata } from "next";
import { organisation } from "@/data/contenu";
import { IconeGlobe, IconeLieu, IconeMail, iconesReseaux } from "@/components/Icones";
import { EnTetePage, TitreSection } from "@/components/Ui";
import Formulaire from "@/components/Formulaire";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez la Coalition des Ingénieurs Africains pour le Développement : demande d'expertise, partenariat, presse ou information générale.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <>
      <EnTetePage
        surtitre="Contact"
        titre="Écrivez-nous"
        chapeau="Demande d'expertise technique, proposition de partenariat, question sur l'adhésion ou sollicitation presse : nous vous répondons."
        filDAriane={[{ libelle: "Contact" }]}
      />

      <section className="py-16 sm:py-20">
        <div className="conteneur grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <div className="space-y-8">
            <div>
              <TitreSection surtitre="Coordonnées" titre="Nous joindre" />
            </div>

            <ul className="space-y-5">
              <li className="flex items-start gap-4 rounded-xl border border-ivoire-200 bg-white p-5 shadow-sm">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ciad-50 text-ciad-700">
                  <IconeMail className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-titre text-sm font-bold text-ciad-900">Email</h3>
                  <a
                    href={`mailto:${organisation.email}`}
                    className="mt-1 inline-block min-h-6 py-0.5 text-sm text-or-700 underline-offset-2 hover:underline"
                  >
                    {organisation.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4 rounded-xl border border-ivoire-200 bg-white p-5 shadow-sm">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ciad-50 text-ciad-700">
                  <IconeLieu className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-titre text-sm font-bold text-ciad-900">Siège</h3>
                  <p className="mt-1 text-sm text-encre-doux">{organisation.siege}</p>
                </div>
              </li>
              <li className="flex items-start gap-4 rounded-xl border border-ivoire-200 bg-white p-5 shadow-sm">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ciad-50 text-ciad-700">
                  <IconeGlobe className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-titre text-sm font-bold text-ciad-900">Site officiel</h3>
                  <p className="mt-1 text-sm text-encre-doux">{organisation.site}</p>
                </div>
              </li>
            </ul>

            <div className="rounded-xl bg-ciad-900 p-6 text-ivoire-100">
              <h3 className="font-titre text-sm font-bold tracking-[0.14em] text-or-400 uppercase">
                Suivez la CIAD
              </h3>
              <span className="filet-or mt-3" />
              <ul className="mt-5 space-y-3">
                {organisation.reseaux.map((r) => {
                  const Icone = iconesReseaux[r.nom];
                  return (
                    <li key={r.nom}>
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-8 items-center gap-3 py-1 text-sm text-ivoire-200/85 transition hover:text-or-300"
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                          <Icone className="h-4 w-4" />
                        </span>
                        {r.nom} — {r.pseudo}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-ivoire-200 bg-white p-7 shadow-sm sm:p-9">
            <h2 className="font-titre text-xl text-ciad-900">Formulaire de contact</h2>
            <span className="filet-or mt-4 mb-7" />
            <Formulaire type="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
