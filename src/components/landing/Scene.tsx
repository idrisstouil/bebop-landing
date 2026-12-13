import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Encadré « Exemple » (§ 4.6) : bloc blanc à coins 12 px, ombre de carte. */
export function Scene({ texte, className }: { texte: string; className?: string }) {
  return (
    <div className={cn("max-w-[62ch] rounded-card border border-line bg-surface p-4 text-meta shadow-card", className)}>
      <p className="font-bold text-ink">{t.commun.exemple}</p>
      <p className="mt-1 text-ink-2 [text-wrap:pretty]">{texte}</p>
    </div>
  );
}
