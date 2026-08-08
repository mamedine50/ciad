"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { navigation } from "@/data/navigation";
import { organisation } from "@/data/contenu";
import {
  IconeChevron,
  IconeFermer,
  IconeLieu,
  IconeMail,
  IconeMenu,
  IconeUtilisateur,
  iconesReseaux,
} from "./Icones";

export default function EnTete({ logoSrc }: { logoSrc: string | null }) {
  const chemin = usePathname();
  const [menuMobile, setMenuMobile] = useState(false);
  const [ouvert, setOuvert] = useState<string | null>(null);
  const [defile, setDefile] = useState(false);
  const barre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setDefile(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Toute navigation referme les menus.
  useEffect(() => {
    setMenuMobile(false);
    setOuvert(null);
  }, [chemin]);

  // Un clic à l'extérieur ou la touche Échap referme le sous-menu ouvert.
  useEffect(() => {
    const auClic = (e: MouseEvent) => {
      if (barre.current && !barre.current.contains(e.target as Node)) setOuvert(null);
    };
    const auClavier = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOuvert(null);
        setMenuMobile(false);
      }
    };
    document.addEventListener("mousedown", auClic);
    document.addEventListener("keydown", auClavier);
    return () => {
      document.removeEventListener("mousedown", auClic);
      document.removeEventListener("keydown", auClavier);
    };
  }, []);

  const estActif = (href: string) =>
    href === "/" ? chemin === "/" : chemin.startsWith(href.split("#")[0]);

  return (
    <header className="sticky top-0 z-50">
      {/* Bandeau de contact */}
      <div className="hidden bg-ciad-900 text-ivoire-100 lg:block">
        <div className="conteneur flex h-10 items-center justify-between text-[13px]">
          <div className="flex items-center gap-6">
            <a
              href={`mailto:${organisation.email}`}
              className="inline-flex min-h-6 items-center gap-2 transition hover:text-or-300"
            >
              <IconeMail className="h-4 w-4" />
              {organisation.email}
            </a>
            <span className="inline-flex items-center gap-2 text-ivoire-200/80">
              <IconeLieu className="h-4 w-4" />
              {organisation.siege}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-ivoire-200/70">Suivez-nous :</span>
            {organisation.reseaux.map((r) => {
              const Icone = iconesReseaux[r.nom];
              return (
                <a
                  key={r.nom}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${organisation.sigle} sur ${r.nom}`}
                  className="grid h-7 w-7 place-items-center rounded-full bg-white/10 transition hover:bg-or-500 hover:text-ciad-950"
                >
                  <Icone className="h-3.5 w-3.5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Barre principale */}
      <div
        ref={barre}
        className={`border-b border-ivoire-200 bg-ivoire-50/95 backdrop-blur transition-shadow ${
          defile ? "shadow-sm" : ""
        }`}
      >
        <div className="conteneur flex h-[72px] items-center justify-between gap-4">
          <Link href="/" aria-label="CIAD — Accueil" className="shrink-0">
            <Logo src={logoSrc} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 xl:flex">
            {navigation.map((lien) => {
              const actif = estActif(lien.href);
              if (!lien.sousLiens) {
                return (
                  <Link
                    key={lien.href}
                    href={lien.href}
                    aria-current={actif ? "page" : undefined}
                    className={`rounded-md px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap uppercase transition ${
                      actif ? "text-or-600" : "text-ciad-900 hover:text-or-600"
                    }`}
                  >
                    {lien.libelle}
                  </Link>
                );
              }
              const deroule = ouvert === lien.href;
              return (
                <div key={lien.href} className="relative">
                  <button
                    type="button"
                    aria-expanded={deroule}
                    aria-haspopup="true"
                    onClick={() => setOuvert(deroule ? null : lien.href)}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-2 text-[13px] font-semibold whitespace-nowrap uppercase transition ${
                      actif ? "text-or-600" : "text-ciad-900 hover:text-or-600"
                    }`}
                  >
                    {lien.libelle}
                    <IconeChevron
                      className={`h-3.5 w-3.5 transition-transform ${deroule ? "rotate-180" : ""}`}
                    />
                  </button>
                  {deroule && (
                    <div className="absolute left-0 top-full w-80 overflow-hidden rounded-xl border border-ivoire-200 bg-white shadow-xl shadow-ciad-950/10">
                      <ul className="p-1.5">
                        {lien.sousLiens.map((sous) => (
                          <li key={sous.href}>
                            <Link
                              href={sous.href}
                              className="block rounded-lg px-3 py-2.5 transition hover:bg-ciad-50"
                            >
                              <span className="block text-sm font-semibold text-ciad-900">
                                {sous.libelle}
                              </span>
                              {sous.detail && (
                                <span className="mt-0.5 block text-xs leading-snug text-encre-doux">
                                  {sous.detail}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/adherer"
              className="hidden items-center gap-2 rounded-lg bg-or-500 px-5 py-2.5 text-sm font-bold whitespace-nowrap text-ciad-950 uppercase shadow-sm transition hover:bg-or-400 sm:inline-flex"
            >
              <IconeUtilisateur className="h-4 w-4" />
              Adhérer
            </Link>
            <button
              type="button"
              onClick={() => setMenuMobile((v) => !v)}
              aria-expanded={menuMobile}
              aria-controls="menu-mobile"
              aria-label={menuMobile ? "Fermer le menu" : "Ouvrir le menu"}
              className="grid h-11 w-11 place-items-center rounded-lg border border-ivoire-300 text-ciad-900 xl:hidden"
            >
              {menuMobile ? <IconeFermer className="h-5 w-5" /> : <IconeMenu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {menuMobile && (
        <div
          id="menu-mobile"
          className="max-h-[calc(100vh-72px)] overflow-y-auto border-b border-ivoire-200 bg-white xl:hidden"
        >
          <nav aria-label="Navigation mobile" className="conteneur py-4">
            <ul className="space-y-1">
              {navigation.map((lien) => (
                <li key={lien.href} className="border-b border-ivoire-200 pb-1 last:border-0">
                  <Link
                    href={lien.href}
                    className={`block py-3 text-base font-semibold ${
                      estActif(lien.href) ? "text-or-600" : "text-ciad-900"
                    }`}
                  >
                    {lien.libelle}
                  </Link>
                  {lien.sousLiens && (
                    <ul className="mb-2 space-y-1 border-l-2 border-or-200 pl-4">
                      {lien.sousLiens.map((sous) => (
                        <li key={sous.href}>
                          <Link href={sous.href} className="block py-1.5 text-sm text-encre-doux">
                            {sous.libelle}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <Link
              href="/adherer"
              className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-or-500 px-5 py-3 text-sm font-bold tracking-wide text-ciad-950 uppercase"
            >
              <IconeUtilisateur className="h-4 w-4" />
              Devenir membre
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
