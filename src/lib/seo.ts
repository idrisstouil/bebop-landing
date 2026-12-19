import type { Metadata } from "next";
import { config } from "@content/config";
import { typo } from "./typo";

const base = (config.siteUrl ?? "").replace(/\/$/, "");
export const urlAbsolue = (chemin: string) => `${base}${chemin}`;

/**
 * Métadonnées d'une page : titre (60 caractères au plus) et description (155 au plus) uniques,
 * lien canonique vers https://beabop.fr/…, Open Graph et Twitter Card avec l'image de partage.
 */
export function metaPage({
  titre,
  description,
  chemin,
  indexer = true,
}: {
  titre: string;
  description: string;
  chemin: string;
  indexer?: boolean;
}): Metadata {
  const t = typo(titre);
  const d = typo(description);
  {
    if (titre.length > 60) console.warn(`[seo] Titre de ${chemin} trop long (${titre.length}) : ${titre}`);
    if (description.length > 155) console.warn(`[seo] Description de ${chemin} trop longue (${description.length})`);
  }
  const url = urlAbsolue(chemin);
  return {
    title: { absolute: t },
    description: d,
    robots: indexer ? { index: true, follow: true } : { index: false, follow: false },
    alternates: indexer ? { canonical: url } : { canonical: null },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: config.nom,
      title: t,
      description: d,
      url,
      images: [{ url: "/og-beabop.png", width: 1200, height: 630, alt: config.nom }],
    },
    twitter: { card: "summary_large_image", title: t, description: d, images: ["/og-beabop.png"] },
  };
}
