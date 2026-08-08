import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import EnTete from "@/components/EnTete";
import PiedDePage from "@/components/PiedDePage";
import { logoOfficiel } from "@/lib/logo";
import { organisation } from "@/data/contenu";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ciad-africa.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${organisation.sigle} — ${organisation.nom}`,
    template: `%s | ${organisation.sigle}`,
  },
  description: organisation.chapeau,
  keywords: [
    "CIAD",
    "ingénieurs africains",
    "développement Afrique",
    "infrastructures",
    "énergie",
    "mines",
    "agro-industrie",
    "numérique",
    "transport",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: organisation.sigle,
    title: `${organisation.sigle} — ${organisation.nom}`,
    description: organisation.chapeau,
  },
  twitter: {
    card: "summary_large_image",
    title: `${organisation.sigle} — ${organisation.nom}`,
    description: organisation.chapeau,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#0f5a30",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const logoSrc = logoOfficiel();

  return (
    <html lang="fr" className={`${montserrat.variable} ${inter.variable}`}>
      <body>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-or-500 focus:px-4 focus:py-2 focus:font-semibold focus:text-ciad-950"
        >
          Aller au contenu principal
        </a>
        <EnTete logoSrc={logoSrc} />
        <main id="contenu">{children}</main>
        <PiedDePage logoSrc={logoSrc} />
      </body>
    </html>
  );
}
