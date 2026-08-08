import Image from "next/image";
import { organisation } from "@/data/contenu";

type Props = {
  /** Chemin du logo officiel s'il a été déposé dans `public/` (voir lib/logo.ts). */
  src?: string | null;
  /** `complet` affiche le sigle et la raison sociale, `marque` uniquement l'emblème. */
  variante?: "complet" | "marque";
  /** `clair` pour les fonds verts foncés, `sombre` pour les fonds ivoire. */
  ton?: "sombre" | "clair";
  className?: string;
};

/**
 * Emblème CIAD : anneau bicolore vert / or enserrant le continent africain,
 * repris du logo officiel. Sert de repli tant que le fichier officiel n'est pas déposé.
 */
function Embleme({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" role="img" aria-label="Emblème CIAD" className={className}>
      <defs>
        <linearGradient id="ciad-anneau" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-ciad-700)" />
          <stop offset="52%" stopColor="var(--color-ciad-600)" />
          <stop offset="53%" stopColor="var(--color-or-500)" />
          <stop offset="100%" stopColor="var(--color-or-400)" />
        </linearGradient>
      </defs>

      {/* Anneau */}
      <circle cx="50" cy="50" r="44" fill="none" stroke="url(#ciad-anneau)" strokeWidth="5.5" />

      {/* Continent africain : moitié nord en or, masse principale en vert */}
      <g transform="translate(50 48) scale(0.62) translate(-50 -50)">
        <path
          d="M26 10c8-4 26-5 40-1 8 2 12 7 10 13-2 6-8 8-12 12-4 4-6 10-4 16 2 6 0 12-5 18-4 5-6 12-9 20-2 5-7 6-9 1-3-7-4-15-8-23-4-8-10-16-12-26-2-10 1-24 9-30z"
          fill="var(--color-ciad-700)"
        />
        <path
          d="M26 10c8-4 26-5 40-1 8 2 12 7 10 13-1 3-3 5-5 6-13 3-30 3-45-1-1-7 2-14 0-17z"
          fill="var(--color-or-500)"
        />
        <ellipse cx="76" cy="66" rx="4" ry="8" transform="rotate(18 76 66)" fill="var(--color-ciad-700)" />
      </g>

      {/* Feuille : engagement pour un développement durable */}
      <path
        d="M74 68c6-1 10 1 12 4-4 4-9 5-13 3-3-1-4-4-3-6z"
        fill="var(--color-feuille)"
      />
    </svg>
  );
}

/** Sigle CIAD, le « A » étant remplacé par un triangle or comme sur le logo officiel. */
function Sigle({ ton }: { ton: "sombre" | "clair" }) {
  const vert = ton === "clair" ? "#ffffff" : "var(--color-ciad-800)";
  return (
    <svg viewBox="0 0 200 62" role="img" aria-label="CIAD" className="h-full w-auto">
      <text
        x="0"
        y="48"
        fill={vert}
        fontFamily="var(--font-titre)"
        fontSize="54"
        fontWeight="800"
        letterSpacing="-1"
      >
        C
      </text>
      <rect x="44" y="8" width="11" height="40" fill="var(--color-or-500)" />
      <path d="M63 48 84 8l21 40h-13l-8-16-8 16z" fill="var(--color-ciad-800)" fillOpacity={ton === "clair" ? 0 : 1} />
      <path
        d="M63 48 84 8l21 40h-13l-8-16-8 16z"
        fill="#ffffff"
        fillOpacity={ton === "clair" ? 1 : 0}
      />
      <circle cx="84" cy="34" r="4.5" fill="var(--color-or-500)" />
      <text
        x="110"
        y="48"
        fill={vert}
        fontFamily="var(--font-titre)"
        fontSize="54"
        fontWeight="800"
        letterSpacing="-1"
      >
        D
      </text>
    </svg>
  );
}

export default function Logo({ src, variante = "complet", ton = "sombre", className = "" }: Props) {
  const couleurTitre = ton === "clair" ? "text-white" : "text-ciad-800";
  const couleurSous = ton === "clair" ? "text-or-300" : "text-or-700";

  if (src) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <Image
          src={src}
          alt={`${organisation.sigle} — ${organisation.nom}`}
          width={320}
          height={320}
          priority
          className={variante === "marque" ? "h-11 w-auto" : "h-14 w-auto"}
        />
      </span>
    );
  }

  if (variante === "marque") {
    return <Embleme className={`h-11 w-11 ${className}`} />;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Embleme className="h-12 w-12 shrink-0" />
      <span className="flex flex-col justify-center">
        <span className="h-6.5">
          <Sigle ton={ton} />
        </span>
        <span
          className={`mt-0.5 hidden text-[8.5px] leading-[1.35] font-semibold tracking-[0.09em] uppercase sm:block ${couleurTitre}`}
        >
          Coalition des{" "}
          <span className={couleurSous}>ingénieurs africains</span>
          <br />
          pour le développement
        </span>
      </span>
    </span>
  );
}
