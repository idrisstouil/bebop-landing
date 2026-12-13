// Montants et dates au format français (U+202F remplacée par U+00A0, absente de Plus Jakarta Sans).
const fix = (s: string) => s.replace(/[  ]/g, " ");

export function montant(valeur: number, decimales: 0 | 2 = 2): string {
  return fix(
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR", minimumFractionDigits: decimales, maximumFractionDigits: decimales }).format(valeur),
  );
}

/** « 15/12 » ou, avec le jour, « mardi 15/12 ». */
export function dateCourte(date: Date, avecJour = false): string {
  const jj = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const jour = new Intl.DateTimeFormat("fr-FR", { weekday: "long" }).format(date);
  return avecJour ? `${jour} ${jj}/${mm}` : `${jj}/${mm}`;
}
