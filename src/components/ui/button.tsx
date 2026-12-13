import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Boutons (§ 4.6) : pilules, texte 700, 44 à 56 px, appui décalé de 1 px vers le bas.
const buttonVariants = cva(
  "group/bouton inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full text-base font-bold whitespace-nowrap transition-colors duration-150 select-none active:translate-y-px aria-disabled:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        outline: "border border-line-strong bg-surface text-ink hover:border-ink hover:bg-surface-2",
        // Sur H et N : bouton blanc, texte bleu.
        inverse: "bg-white text-brand-text hover:bg-accent",
        // Sur H et N : contour blanc 2 px, voile blanc à 12 % au survol.
        "contour-clair": "border-2 border-white bg-transparent text-white hover:bg-white/12",
        ghost: "text-ink hover:bg-surface-2",
        link: "min-h-11 rounded-none px-0 font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2",
      },
      size: {
        default: "h-12 px-5",
        sm: "h-11 px-4 text-sm",
        lg: "h-14 px-7",
        icon: "size-11",
        none: "",
      },
    },
    compoundVariants: [
      { variant: "ghost", size: "default", className: "h-11 px-4" },
      { variant: "link", size: "default", className: "h-auto px-0" },
    ],
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
