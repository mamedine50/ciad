import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Le logo officiel de la CIAD n'est pas versionné dans le dépôt.
 * Dès qu'un fichier `logo-ciad.(svg|png|webp)` est déposé dans `public/`,
 * il remplace automatiquement le monogramme dessiné en SVG (voir components/Logo.tsx).
 */
const CANDIDATS = ["logo-ciad.svg", "logo-ciad.png", "logo-ciad.webp"];

export function logoOfficiel(): string | null {
  const racine = join(process.cwd(), "public");
  for (const fichier of CANDIDATS) {
    if (existsSync(join(racine, fichier))) return `/${fichier}`;
  }
  return null;
}
