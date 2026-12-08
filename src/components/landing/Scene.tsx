import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Encadré « Exemple » (§ 4.6) : fond de l'autre bande. */
export function Scene({ texte, fond, className }: { texte: string; fond: "B" | "C"; className?: string }) {
  return (
    <div
      className={cn(
        "max-w-[62ch] rounded-[2px] border border-line p-4 text-meta",
        fond === "B" ? "bg-paper-tint" : "bg-paper",
        className,
      )}
    >
      <p className="font-semibold text-ink">{t.commun.exemple}</p>
      <p className="mt-1 text-ink-2 [text-wrap:pretty]">{texte}</p>
    </div>
  );
}
