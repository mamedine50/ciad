import Link from "next/link";
import { IconeFleche } from "@/components/Icones";

export default function Introuvable() {
  return (
    <section className="relative overflow-hidden bg-ciad-900">
      <div className="trame-reseau absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="conteneur relative flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
        <p className="font-titre text-6xl font-extrabold text-or-500 sm:text-7xl">404</p>
        <h1 className="mt-5 text-3xl text-white sm:text-4xl">Cette page n&apos;existe pas</h1>
        <span className="filet-or mt-6" />
        <p className="mt-6 max-w-md text-ivoire-200/80">
          Le lien est peut-être obsolète ou mal saisi. Revenez à l&apos;accueil pour reprendre votre
          navigation.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-or-500 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-ciad-950 transition hover:bg-or-400"
          >
            Retour à l&apos;accueil
            <IconeFleche className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-white/40 px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white transition hover:border-or-400 hover:text-or-300"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  );
}
