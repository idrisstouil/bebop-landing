import type { Teinte } from "@content/types";

// Classes Tailwind écrites en entier (Tailwind ne lit pas les noms construits à la volée).
// plein : fond plein ; surPlein : texte posé sur le plein ; texte : ton « texte » sur blanc ou pastel ;
// pastel : fond pastel ; bordure : contour du plein.
// Valeurs exactes (§ 4.1), pour les animations (Motion n'interpole pas les variables CSS).
export const teintesHex: Record<Teinte, { plein: string; surPlein: string }> = {
  ciel: { plein: "#38b2f0", surPlein: "#1b2133" },
  bleuet: { plein: "#4a63e0", surPlein: "#ffffff" },
  violet: { plein: "#8b45e6", surPlein: "#ffffff" },
  soleil: { plein: "#ffc933", surPlein: "#1b2133" },
  rose: { plein: "#cf2f7e", surPlein: "#ffffff" },
  menthe: { plein: "#14b8a6", surPlein: "#1b2133" },
  indigo: { plein: "#5a48d6", surPlein: "#ffffff" },
  prune: { plein: "#a7339e", surPlein: "#ffffff" },
  pomme: { plein: "#9ad14b", surPlein: "#1b2133" },
  sapin: { plein: "#1b6e47", surPlein: "#ffffff" },
  ardoise: { plein: "#5b6b82", surPlein: "#ffffff" },
};

export const teintes: Record<Teinte, { plein: string; surPlein: string; texte: string; pastel: string; bordure: string }> = {
  ciel: { plein: "bg-ciel", surPlein: "text-ink", texte: "text-ciel-text", pastel: "bg-ciel-soft", bordure: "border-ciel" },
  bleuet: { plein: "bg-bleuet", surPlein: "text-white", texte: "text-bleuet-text", pastel: "bg-bleuet-soft", bordure: "border-bleuet" },
  violet: { plein: "bg-violet", surPlein: "text-white", texte: "text-violet-text", pastel: "bg-violet-soft", bordure: "border-violet" },
  soleil: { plein: "bg-soleil", surPlein: "text-ink", texte: "text-soleil-text", pastel: "bg-soleil-soft", bordure: "border-soleil" },
  rose: { plein: "bg-rose", surPlein: "text-white", texte: "text-rose-text", pastel: "bg-rose-soft", bordure: "border-rose" },
  menthe: { plein: "bg-menthe", surPlein: "text-ink", texte: "text-menthe-text", pastel: "bg-menthe-soft", bordure: "border-menthe" },
  indigo: { plein: "bg-indigo", surPlein: "text-white", texte: "text-indigo-text", pastel: "bg-indigo-soft", bordure: "border-indigo" },
  prune: { plein: "bg-prune", surPlein: "text-white", texte: "text-prune-text", pastel: "bg-prune-soft", bordure: "border-prune" },
  pomme: { plein: "bg-pomme", surPlein: "text-ink", texte: "text-pomme-text", pastel: "bg-pomme-soft", bordure: "border-pomme" },
  sapin: { plein: "bg-sapin", surPlein: "text-white", texte: "text-sapin-text", pastel: "bg-sapin-soft", bordure: "border-sapin" },
  ardoise: { plein: "bg-ardoise", surPlein: "text-white", texte: "text-ardoise-text", pastel: "bg-ardoise-soft", bordure: "border-ardoise" },
};
