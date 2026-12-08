import { config } from "@content/config";
import type { Etat } from "@content/types";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Pastille « Bientôt » (§ 4.6) : seulement si l'état est "bientot" et config.afficherBientot. */
export function Bientot({ etat, surNuit = false, className }: { etat?: Etat; surNuit?: boolean; className?: string }) {
  if (etat !== "bientot" || !config.afficherBientot) return null;
  return (
    <span
      className={cn(
        "ml-2 inline-flex h-6 items-center rounded-[2px] border px-2 align-middle text-meta font-semibold whitespace-nowrap",
        surNuit ? "border-shell-border bg-transparent text-shell-muted" : "border-line-strong bg-muted text-ink",
        className,
      )}
    >
      {t.commun.bientot}
    </span>
  );
}
