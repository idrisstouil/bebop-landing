// Espaces insécables du français (§ 4.2). Les textes de content/ s'écrivent avec des espaces normales.
const NBSP = " ";

export function typo(texte: string): string {
  return (
    texte
      // Intl.NumberFormat("fr-FR") et copier-coller : espace fine U+202F, absente de Plus Jakarta Sans.
      .replace(/[  ]/g, NBSP)
      // Avant ? ! : ; (hors adresses du type https://)
      .replace(/ +([?!:;])(?!\/\/)/g, `${NBSP}$1`)
      // Guillemets français
      .replace(/« +/g, `«${NBSP}`)
      .replace(/ +»/g, `${NBSP}»`)
      // Groupes de milliers : 12 480,00 / 1 250
      .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
      // Nombre et unité
      .replace(/(\d) (?=(€|%|h\b|mm\b|jours?\b|minutes\b|ans\b|px\b))/g, `$1${NBSP}`)
      // Signe moins détaché : « − 305,50 € »
      .replace(/− (?=\d)/g, `−${NBSP}`)
      // Dimensions : 1 250 × 1 350
      .replace(/ × /g, `${NBSP}× `)
  );
}

type Typo<T> = T extends string
  ? T // les valeurs fixes ("bientot", noms d'icônes) n'ont pas d'espace : typo() les laisse telles quelles
  : T extends (...args: infer A) => infer R
    ? (...args: A) => Typo<R>
    : T extends readonly (infer U)[]
      ? Typo<U>[]
      : T extends object
        ? { [K in keyof T]: Typo<T[K]> }
        : T;

/** Applique typo() à tous les textes d'un objet de contenu (adresses et chemins inchangés). */
export function typoDeep<T>(valeur: T): Typo<T> {
  if (typeof valeur === "string") {
    return (/^(\/|#|https?:|mailto:)/.test(valeur) ? valeur : typo(valeur)) as Typo<T>;
  }
  if (typeof valeur === "function") {
    return ((...args: unknown[]) => typoDeep((valeur as (...a: unknown[]) => unknown)(...args))) as Typo<T>;
  }
  if (Array.isArray(valeur)) return valeur.map((v) => typoDeep(v)) as Typo<T>;
  if (valeur && typeof valeur === "object") {
    return Object.fromEntries(Object.entries(valeur).map(([k, v]) => [k, typoDeep(v)])) as Typo<T>;
  }
  return valeur as Typo<T>;
}
