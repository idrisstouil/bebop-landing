import type { MetadataRoute } from "next";
import { config } from "@content/config";

export const dynamic = "force-static";

// Tout est ouvert aux robots, moteurs d'IA compris (GPTBot, ClaudeBot, PerplexityBot, Google-Extended),
// sauf /leads (page envoyée en lien direct) et /merci (retour des formulaires), toutes deux en noindex.
// Domaine inconnu : rien n'est indexé.
export default function robots(): MetadataRoute.Robots {
  if (!config.siteUrl) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/leads", "/merci"] },
    sitemap: `${config.siteUrl.replace(/\/$/, "")}/sitemap.xml`,
  };
}
