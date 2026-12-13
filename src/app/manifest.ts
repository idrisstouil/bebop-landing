import type { MetadataRoute } from "next";
import { config } from "@content/config";
import { t } from "@/lib/contenu";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: config.nom,
    short_name: config.nom,
    description: t.meta.description,
    lang: "fr",
    start_url: "/",
    display: "browser",
    background_color: "#eef2f7",
    theme_color: "#1f4fc8",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  };
}
