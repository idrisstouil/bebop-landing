import fs from "node:fs";
import path from "node:path";

// Captures attendues (§ 4.6, § 9.2) : vérifiées à la construction (composants serveur, export statique).
// Présente : la capture s'affiche. Absente : la section montre son remplaçant, et la construction le signale.
// Quand le fichier arrive dans public/assets/captures/, une nouvelle construction l'affiche sans changer le code.

const signalees = new Set<string>();

export function captureExiste(src: string): boolean {
  const ok = fs.existsSync(path.join(process.cwd(), "public", src));
  if (!ok && !signalees.has(src)) {
    signalees.add(src);
    console.warn(`Capture absente : ${path.basename(src)}, remplaçant affiché`);
  }
  return ok;
}
