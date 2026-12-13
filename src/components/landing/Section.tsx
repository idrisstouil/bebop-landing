import type { Teinte } from "@content/types";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";

/** Fonds des bandes (§ 5) : H = bleu outremer, B = blanc, C = gris ciel, P = pastel de la teinte, N = nuit. */
export type Fond = "H" | "B" | "C" | "P" | "N";

export function classeFond(fond: Fond, teinte?: Teinte) {
  switch (fond) {
    case "H":
      return "sur-couleur bg-brand text-white";
    case "N":
      return "sur-couleur bg-night text-white";
    case "B":
      return "bg-surface text-ink";
    case "C":
      return "bg-bg text-ink";
    case "P":
      return cn(teinte ? teintes[teinte].pastel : "bg-bg", "text-ink");
  }
}

/** Une bande pleine largeur ; son contenu suit le conteneur de 72 rem. */
export function Section({
  id,
  fond,
  teinte,
  className,
  children,
}: {
  id: string;
  fond: Fond;
  teinte?: Teinte;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={cn("px-page py-section", classeFond(fond, teinte), className)}>
      {children}
    </section>
  );
}
