import type { MetadataRoute } from "next";
import { config } from "@content/config";
import { services } from "@content/services";

export const dynamic = "force-static";

// Accueil, pages de services (espace fournisseur compris) et mentions légales.
// Jamais /leads ni /merci (noindex). Domaine inconnu : sitemap vide.
export default function sitemap(): MetadataRoute.Sitemap {
  if (!config.siteUrl) return [];
  const base = config.siteUrl.replace(/\/$/, "");
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...services.map((s) => ({ url: `${base}/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${base}/mentions-legales`, changeFrequency: "yearly", priority: 0.2 },
  ];
}
