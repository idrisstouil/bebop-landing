import { config } from "@content/config";
import type { Etat } from "@content/types";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Pastille « Bientôt » (§ 4.6) : seulement si l'état est "bientot" et config.afficherBientot. */
export function Bientot({ etat, surCouleur = false, className }: { etat?: Etat; surCouleur?: boolean; className?: string }) {
  if (etat !== "bientot" || !config.afficherBientot) return null;
  return (
    <span
      className={cn(
        "ml-2 inline-flex h-6 items-center rounded-full border px-2.5 align-middle text-meta font-bold tracking-normal whitespace-nowrap",
        surCouleur ? "border-white bg-transparent text-white" : "border-line-strong bg-surface-2 text-ink",
        className,
      )}
    >
      {t.commun.bientot}
    </span>
  );
}
