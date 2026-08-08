import Link from "next/link";
import type { ReactNode } from "react";
import { IconeFleche } from "./Icones";

/** Titre de section avec surtitre et filet or, motif récurrent de la charte CIAD. */
export function TitreSection({
  surtitre,
  titre,
  chapeau,
  centre = false,
  ton = "sombre",
}: {
  surtitre?: string;
  titre: string;
  chapeau?: string;
  centre?: boolean;
  ton?: "sombre" | "clair";
}) {
  return (
    <div className={`${centre ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}`}>
      {surtitre && (
        <p
          className={`font-titre text-xs font-bold tracking-[0.18em] uppercase ${
            ton === "clair" ? "text-or-400" : "text-or-600"
          }`}
        >
          {surtitre}
        </p>
      )}
      <h2
        className={`mt-3 text-3xl sm:text-4xl ${ton === "clair" ? "text-white" : "text-ciad-900"}`}
      >
        {titre}
      </h2>
      <span className={`filet-or mt-5 ${centre ? "mx-auto" : ""}`} />
      {chapeau && (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            ton === "clair" ? "text-ivoire-200/80" : "text-encre-doux"
          }`}
        >
          {chapeau}
        </p>
      )}
    </div>
  );
}

/** Bouton principal (or plein) ou secondaire (contour). */
export function Bouton({
  href,
  children,
  variante = "principal",
  ton = "sombre",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variante?: "principal" | "secondaire";
  ton?: "sombre" | "clair";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-sm font-bold uppercase tracking-wide transition";
  const styles =
    variante === "principal"
      ? "bg-or-500 text-ciad-950 shadow-sm hover:bg-or-400"
      : ton === "clair"
        ? "border border-white/40 text-white hover:border-or-400 hover:text-or-300"
        : "border border-ciad-700/30 text-ciad-800 hover:border-or-500 hover:text-or-700";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

/** Bandeau d'appel à l'action repris en bas de la plupart des pages. */
export function AppelAction({
  titre = "Rejoignez la CIAD et ensemble, bâtissons l'Afrique de demain !",
  texte = "Ingénieur sur le continent ou dans la diaspora, étudiant, entreprise ou institution : votre expertise a une place dans la coalition.",
}: {
  titre?: string;
  texte?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ciad-800">
      <div className="trame-reseau absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="conteneur relative flex flex-col items-center gap-7 py-16 text-center sm:py-20">
        <h2 className="max-w-3xl text-3xl text-white sm:text-4xl">{titre}</h2>
        <p className="max-w-2xl text-base leading-relaxed text-ivoire-200/85 sm:text-lg">{texte}</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Bouton href="/adherer">
            Devenir membre
            <IconeFleche className="h-4 w-4" />
          </Bouton>
          <Bouton href="/contact" variante="secondaire" ton="clair">
            Nous contacter
          </Bouton>
        </div>
      </div>
    </section>
  );
}

/** En-tête de page intérieure : bandeau vert avec fil d'Ariane. */
export function EnTetePage({
  surtitre,
  titre,
  chapeau,
  filDAriane,
}: {
  surtitre?: string;
  titre: string;
  chapeau?: string;
  filDAriane?: readonly { libelle: string; href?: string }[];
}) {
  return (
    <section className="relative overflow-hidden bg-ciad-900">
      <div className="trame-reseau absolute inset-0 opacity-25" aria-hidden="true" />
      <div
        className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-or-500/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="conteneur relative py-14 sm:py-20">
        {filDAriane && (
          <nav aria-label="Fil d'Ariane" className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-2 text-xs text-ivoire-200/60">
              <li>
                <Link href="/" className="inline-block py-1.5 transition hover:text-or-300">
                  Accueil
                </Link>
              </li>
              {filDAriane.map((item) => (
                <li key={item.libelle} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  {item.href ? (
                    <Link href={item.href} className="inline-block py-1.5 transition hover:text-or-300">
                      {item.libelle}
                    </Link>
                  ) : (
                    <span className="text-or-300">{item.libelle}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {surtitre && (
          <p className="font-titre text-xs font-bold tracking-[0.18em] text-or-400 uppercase">
            {surtitre}
          </p>
        )}
        <h1 className="mt-3 max-w-4xl text-4xl text-white sm:text-5xl">{titre}</h1>
        <span className="filet-or mt-6" />
        {chapeau && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ivoire-200/80 sm:text-lg">
            {chapeau}
          </p>
        )}
      </div>
    </section>
  );
}

/** Carte blanche standard, bordure ivoire et survol or. */
export function Carte({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-xl border border-ivoire-200 bg-white p-6 shadow-sm transition hover:border-or-300 hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
}
