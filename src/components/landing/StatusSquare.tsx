import { cn } from "@/lib/utils";

/**
 * Carré d'état (§ 4.6) : 12 px, coins vifs, aplat, arête plus sombre, libellé écrit.
 * Sans libellé, le texte voisin dit l'état : le carré est alors décoratif.
 */
export function StatusSquare({
  variant,
  label,
  surNuit = false,
  className,
}: {
  variant: "ok" | "validate";
  label?: string;
  surNuit?: boolean;
  className?: string;
}) {
  const couleur = variant === "ok" ? "var(--success)" : "var(--brand)";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className="inline-block size-3 shrink-0"
        style={{
          backgroundColor: couleur,
          border: `1px solid ${surNuit ? "#ffffff" : `color-mix(in oklch, ${couleur}, var(--ink) 30%)`}`,
          boxShadow: variant === "validate" ? "inset 0 0 0 2px #ffffff" : undefined,
        }}
      />
      {label ? <span className={cn("font-semibold", surNuit ? "text-white" : "text-ink")}>{label}</span> : null}
    </span>
  );
}
