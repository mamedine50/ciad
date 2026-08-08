import type { MetadataRoute } from "next";
import { domaines } from "@/data/contenu";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.ciad-africa.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { url: "/", priority: 1 },
    { url: "/a-propos", priority: 0.9 },
    { url: "/domaines", priority: 0.9 },
    { url: "/activites", priority: 0.8 },
    { url: "/publications", priority: 0.7 },
    { url: "/adherer", priority: 0.9 },
    { url: "/contact", priority: 0.7 },
    { url: "/mentions-legales", priority: 0.3 },
  ];

  return [
    ...pages.map((p) => ({
      url: `${base}${p.url}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: p.priority,
    })),
    ...domaines.map((d) => ({
      url: `${base}/domaines/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
