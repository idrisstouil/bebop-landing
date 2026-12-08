import type { MetadataRoute } from "next";
import { config } from "@content/config";

export const dynamic = "force-static";

// Domaine inconnu : sitemap vide (et robots.txt en « Disallow: / »).
export default function sitemap(): MetadataRoute.Sitemap {
  if (!config.siteUrl) return [];
  const base = config.siteUrl.replace(/\/$/, "");
  return ["", "/mentions-legales", "/confidentialite"].map((p) => ({ url: `${base}${p}` }));
}
