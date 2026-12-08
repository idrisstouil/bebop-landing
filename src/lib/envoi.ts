import { config } from "@content/config";

export type ResultatEnvoi = "ok" | "mailto" | "non-branche" | "echec" | "hors-ligne";

/**
 * Envoi d'un formulaire : POST JSON vers config.formEndpoint ; sinon repli mailto: vers
 * config.emailContact ; sinon « pas encore branché ». Rien n'est renvoyé tout seul.
 */
export async function envoyer(
  donnees: Record<string, string>,
  mail: { objet: string; corps: string },
): Promise<ResultatEnvoi> {
  if (config.formEndpoint) {
    if (typeof navigator !== "undefined" && navigator.onLine === false) return "hors-ligne";
    try {
      const r = await fetch(config.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...donnees, page: location.href, date: new Date().toISOString() }),
      });
      return r.ok ? "ok" : "echec";
    } catch {
      return navigator.onLine === false ? "hors-ligne" : "echec";
    }
  }
  if (config.emailContact) {
    const href = `mailto:${config.emailContact}?subject=${encodeURIComponent(mail.objet)}&body=${encodeURIComponent(mail.corps)}`;
    window.location.href = href;
    return "mailto";
  }
  console.warn("[formulaire] Envoi non branché : renseignez NEXT_PUBLIC_FORM_ENDPOINT ou config.emailContact.");
  return "non-branche";
}

/** 10 chiffres commençant par 0, ou +33 suivi de 9 chiffres ; espaces et points ignorés. */
export function telephoneValide(v: string): boolean {
  const s = v.replace(/[\s. -]/g, "");
  return /^0\d{9}$/.test(s) || /^\+33\d{9}$/.test(s);
}

export function emailValide(v: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
}

/** Libellé inchangé, spinner après 300 ms seulement. */
export const DELAI_SPINNER = 300;
