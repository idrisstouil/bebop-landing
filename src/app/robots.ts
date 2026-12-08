import type { MetadataRoute } from "next";
import { config } from "@content/config";

export const dynamic = "force-static";

// Domaine inconnu : rien n'est indexé.
export default function robots(): MetadataRoute.Robots {
  if (!config.siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${config.siteUrl.replace(/\/$/, "")}/sitemap.xml` };
}
