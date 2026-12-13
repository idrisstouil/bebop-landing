import { CircleDot } from "lucide-react";
import type { Teinte } from "@content/types";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";

const base = "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-3 text-meta font-bold whitespace-nowrap";

/** Pastille d'état (§ 4.6) : pilule de 28 px, toujours avec son mot. */
export function StatusPill({ variant, label, className }: { variant: "ok" | "validate"; label: string; className?: string }) {
  return (
    <span className={cn(base, variant === "ok" ? "bg-done text-ink" : "bg-brand text-white", className)}>
      {variant === "validate" ? <CircleDot aria-hidden className="size-4" /> : null}
      {label}
    </span>
  );
}

/** Pastille d'étape (§ 4.6) : fond plein de la teinte, texte posé, toujours avec le nom de l'étape. */
export function StagePill({ teinte, label, className }: { teinte: Teinte; label: string; className?: string }) {
  const c = teintes[teinte];
  return <span className={cn(base, c.plein, c.surPlein, className)}>{label}</span>;
}
