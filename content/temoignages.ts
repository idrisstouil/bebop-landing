import type { Temoignage } from "./types";

// Témoignages réels seulement : signés, avec la date de l'accord écrit (AAAA-MM-JJ).
// Liste vide : la section S12 n'est pas rendue. Aucun témoignage inventé, jamais.
export const temoignages: Temoignage[] = [];

/** Les témoignages publiables : un accord écrit daté est obligatoire. */
export const temoignagesPublies = temoignages.filter(
  (t) => t.nom.trim() && t.citation.trim() && t.photo.trim() && /^\d{4}-\d{2}-\d{2}$/.test(t.dateAccord),
);
