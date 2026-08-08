import Link from "next/link";
import Logo from "./Logo";
import { domaines, organisation } from "@/data/contenu";
import { IconeFleche, IconeGlobe, IconeLieu, IconeMail, iconesReseaux } from "./Icones";

const liensRapides = [
  { libelle: "Qui sommes-nous", href: "/a-propos" },
  { libelle: "Nos domaines d'intervention", href: "/domaines" },
  { libelle: "Nos activités", href: "/activites" },
  { libelle: "Publications", href: "/publications" },
  { libelle: "Devenir membre", href: "/adherer" },
  { libelle: "Nous contacter", href: "/contact" },
];

export default function PiedDePage({ logoSrc }: { logoSrc: string | null }) {
  const annee = new Date().getFullYear();

  return (
    <footer className="bg-ciad-950 text-ivoire-200">
      {/* Bandeau de signature */}
      <div className="bg-or-500">
        <div className="conteneur py-4 text-center">
          <p className="font-titre text-base font-extrabold tracking-[0.12em] text-ciad-950 uppercase sm:text-lg">
            {organisation.baseline}
          </p>
        </div>
      </div>

      <div className="conteneur grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Logo src={logoSrc} ton="clair" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivoire-200/75 italic">
            «&nbsp;{organisation.slogan}&nbsp;»
          </p>
          <div className="mt-6 flex gap-2.5">
            {organisation.reseaux.map((r) => {
              const Icone = iconesReseaux[r.nom];
              return (
                <a
                  key={r.nom}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${organisation.sigle} sur ${r.nom}`}
                  className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-or-500 hover:text-ciad-950"
                >
                  <Icone className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <nav aria-label="Liens rapides">
          <h2 className="font-titre text-sm font-bold tracking-[0.14em] text-or-400 uppercase">
            Navigation
          </h2>
          <span className="filet-or mt-3" />
          <ul className="mt-4 space-y-0.5 text-sm">
            {liensRapides.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="inline-flex min-h-6 items-center gap-2 py-1 text-ivoire-200/80 transition hover:text-or-300"
                >
                  <span className="h-px w-3 bg-or-500/60" />
                  {l.libelle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Domaines d'intervention">
          <h2 className="font-titre text-sm font-bold tracking-[0.14em] text-or-400 uppercase">
            Nos domaines
          </h2>
          <span className="filet-or mt-3" />
          <ul className="mt-4 space-y-0.5 text-sm">
            {domaines.map((d) => (
              <li key={d.slug}>
                <Link
                  href={`/domaines/${d.slug}`}
                  className="inline-flex min-h-6 items-center gap-2 py-1 text-ivoire-200/80 transition hover:text-or-300"
                >
                  <span className="h-px w-3 bg-or-500/60" />
                  {d.nom}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-titre text-sm font-bold tracking-[0.14em] text-or-400 uppercase">
            Contact
          </h2>
          <span className="filet-or mt-3" />
          <ul className="mt-5 space-y-3.5 text-sm">
            <li className="flex items-start gap-3">
              <IconeLieu className="mt-0.5 h-4 w-4 shrink-0 text-or-400" />
              <span className="text-ivoire-200/80">{organisation.siege}</span>
            </li>
            <li className="flex items-start gap-3">
              <IconeMail className="mt-0.5 h-4 w-4 shrink-0 text-or-400" />
              <a
                href={`mailto:${organisation.email}`}
                className="inline-block min-h-6 py-0.5 text-ivoire-200/80 transition hover:text-or-300"
              >
                {organisation.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <IconeGlobe className="mt-0.5 h-4 w-4 shrink-0 text-or-400" />
              <span className="text-ivoire-200/80">{organisation.site}</span>
            </li>
          </ul>

          <Link
            href="/adherer"
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-or-500 px-4 py-2.5 text-sm font-bold tracking-wide text-or-400 uppercase transition hover:bg-or-500 hover:text-ciad-950"
          >
            Devenez membre
            <IconeFleche className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="conteneur flex flex-col gap-2 py-5 text-xs text-ivoire-200/55 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {annee} {organisation.sigle} — {organisation.nom}. Tous droits réservés.
          </p>
          <div className="flex gap-5">
            <Link href="/mentions-legales" className="inline-block py-1 transition hover:text-or-300">
              Mentions légales
            </Link>
            <Link href="/contact" className="inline-block py-1 transition hover:text-or-300">
              Nous écrire
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
