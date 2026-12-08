import { cn } from "@/lib/utils";

const fonds = { B: "bg-paper", C: "bg-paper-tint", N: "sur-nuit bg-shell text-white" } as const;

/** Une bande pleine largeur : B = carton, C = carton teinté, N = bleu nuit. */
export function Section({
  id,
  fond,
  className,
  children,
}: {
  id: string;
  fond: keyof typeof fonds;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className={cn("px-page py-section", fonds[fond], className)}>
      {children}
    </section>
  );
}
