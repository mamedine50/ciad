import type { SVGProps } from "react";

/**
 * Jeu d'icônes de la CIAD, dessinées en trait pour rester lisibles à toutes les tailles.
 * Elles reprennent les pictogrammes des supports officiels (domaines d'intervention,
 * vision / mission / valeurs, bénéfices de l'adhésion).
 */

type Props = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

/* ---------- Domaines d'intervention ---------- */

export function IconeInfrastructures(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 3v14" />
      <path d="M2 17c3.5 0 7-4.5 10-14 3 9.5 6.5 14 10 14" />
      <path d="M2 17h20" />
      <path d="M7 17v-3.2M17 17v-3.2M9.6 17v-6.1M14.4 17v-6.1" />
      <path d="M4 21h16" />
    </Base>
  );
}

export function IconeEnergie(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 12v9" />
      <path d="M9 21h6" />
      <path d="M12 12 6.5 8.5" />
      <path d="M12 12 17 7" />
      <path d="M12 12v-6" />
      <circle cx="12" cy="12" r="1.4" />
      <path d="M3 21l1.8-5h4.4" />
      <path d="M4.2 18.5h4" />
    </Base>
  );
}

export function IconeMines(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 13h13l1.4 5H5.6z" />
      <path d="M6.5 13c.6-1.7 2-2.6 3.8-2.6 1 0 1.6.3 2.2.3.7 0 1.1-.6 2-.6 1 0 1.6.7 1.9 2.9" />
      <circle cx="8.2" cy="20" r="1.4" />
      <circle cx="15.5" cy="20" r="1.4" />
      <path d="M16 8.5 20.5 4" />
      <path d="M18.5 3.2 21.5 6" />
    </Base>
  );
}

export function IconeAgro(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 21V8" />
      <path d="M12 12c0-2.6-1.7-4.4-4.2-4.8C7.9 9.9 9.6 12 12 12z" />
      <path d="M12 12c0-2.6 1.7-4.4 4.2-4.8C16.1 9.9 14.4 12 12 12z" />
      <path d="M12 8c0-2.6-1.2-4.4-3-5.4C8.8 5.3 10 7.3 12 8z" />
      <path d="M12 8c0-2.6 1.2-4.4 3-5.4C15.2 5.3 14 7.3 12 8z" />
      <path d="M4 21h16" />
    </Base>
  );
}

export function IconeNumerique(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="5" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <circle cx="12" cy="12" r="1.6" />
      <path d="M12 7v3.4M10.7 13.2 6.3 16.5M13.3 13.2l4.4 3.3" />
      <path d="M7 18h10" />
    </Base>
  );
}

export function IconeTransport(props: Props) {
  return (
    <Base {...props}>
      <rect x="5" y="3" width="14" height="13" rx="3" />
      <path d="M5 10h14" />
      <path d="M9 13.5h.01M15 13.5h.01" />
      <path d="M7.5 16 5 21M16.5 16 19 21" />
      <path d="M4 21h16" />
    </Base>
  );
}

/* ---------- Vision / Mission / Valeurs ---------- */

export function IconeVision(props: Props) {
  return (
    <Base {...props}>
      <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z" />
      <circle cx="12" cy="12" r="2.6" />
    </Base>
  );
}

export function IconeMission(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.3" />
      <path d="M12 3V1M12 23v-2M3 12H1M23 12h-2" />
    </Base>
  );
}

export function IconeValeurs(props: Props) {
  return (
    <Base {...props}>
      <path d="M6 3h12l4 6-10 12L2 9z" />
      <path d="M2 9h20" />
      <path d="M9.5 9 12 3l2.5 6-2.5 12z" />
    </Base>
  );
}

/* ---------- Bénéfices de l'adhésion ---------- */

export function IconeReseau(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="7" r="2.8" />
      <path d="M6.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <circle cx="4.5" cy="9.5" r="2" />
      <circle cx="19.5" cy="9.5" r="2" />
      <path d="M1.5 18c0-2.2 1.3-3.6 3-3.6M22.5 18c0-2.2-1.3-3.6-3-3.6" />
    </Base>
  );
}

export function IconeImpact(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <path d="m12 12 5.5-5.5" />
      <path d="M17 3.5V7h3.5" />
    </Base>
  );
}

export function IconeInstitution(props: Props) {
  return (
    <Base {...props}>
      <path d="m12 3 9 4.5H3z" />
      <path d="M5.5 11v6M10 11v6M14 11v6M18.5 11v6" />
      <path d="M3 20.5h18" />
    </Base>
  );
}

export function IconeHeritage(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 21c0-8 5-13 16-14-1 9-6 13-13 13" />
      <path d="M4 21c1.5-5 4-8 8-10" />
    </Base>
  );
}

/* ---------- Interface ---------- */

export function IconeCheck(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.2 12.2 2.6 2.6 5-5.4" />
    </Base>
  );
}

export function IconeFleche(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Base>
  );
}

export function IconeChevron(props: Props) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function IconeMail(props: Props) {
  return (
    <Base {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="m3 7 9 6 9-6" />
    </Base>
  );
}

export function IconeLieu(props: Props) {
  return (
    <Base {...props}>
      <path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </Base>
  );
}

export function IconeGlobe(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z" />
    </Base>
  );
}

export function IconeUtilisateur(props: Props) {
  return (
    <Base {...props}>
      <circle cx="12" cy="8" r="3.4" />
      <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
    </Base>
  );
}

export function IconeMenu(props: Props) {
  return (
    <Base {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Base>
  );
}

export function IconeFermer(props: Props) {
  return (
    <Base {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Base>
  );
}

/* ---------- Réseaux sociaux (aplats) ---------- */

export function IconeLinkedIn(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9.5 9h3.8v1.7h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.5 4.78 5.76V21h-4v-5.6c0-1.34-.03-3.06-1.9-3.06-1.9 0-2.2 1.45-2.2 2.96V21h-4z" />
    </svg>
  );
}

export function IconeFacebook(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.29-.04-1.27-.13-2.42-.13-2.4 0-4.03 1.46-4.03 4.15V9.9H7.5V13h2.75v8z" />
    </svg>
  );
}

export function IconeX(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.2l-4.9-6.4L5.1 21H2l7.3-8.3L2.4 3h6.4l4.4 5.8zm-1.1 16.1h1.7L7.7 4.8H5.9z" />
    </svg>
  );
}

export function IconeYouTube(props: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M22.5 8.2a2.8 2.8 0 0 0-1.95-1.98C18.8 5.75 12 5.75 12 5.75s-6.8 0-8.55.47A2.8 2.8 0 0 0 1.5 8.2C1.03 9.95 1.03 12 1.03 12s0 2.05.47 3.8a2.8 2.8 0 0 0 1.95 1.98c1.75.47 8.55.47 8.55.47s6.8 0 8.55-.47a2.8 2.8 0 0 0 1.95-1.98c.47-1.75.47-3.8.47-3.8s0-2.05-.47-3.8zM9.9 15.3V8.7l5.7 3.3z" />
    </svg>
  );
}

export const iconesReseaux: Record<string, (p: Props) => React.JSX.Element> = {
  LinkedIn: IconeLinkedIn,
  Facebook: IconeFacebook,
  X: IconeX,
  YouTube: IconeYouTube,
};

export const iconesDomaines: Record<string, (p: Props) => React.JSX.Element> = {
  infrastructures: IconeInfrastructures,
  energie: IconeEnergie,
  mines: IconeMines,
  "agro-industrie": IconeAgro,
  numerique: IconeNumerique,
  transport: IconeTransport,
};

export const iconesBenefices = [IconeReseau, IconeImpact, IconeInstitution, IconeHeritage];
