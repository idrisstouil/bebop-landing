import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Boutons (§ 4.6) : coins 2 px, sans ombre, texte 600, 44 à 56 px, appui décalé de 1 px.
const buttonVariants = cva(
  "group/bouton inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[2px] text-base font-semibold whitespace-nowrap transition-colors duration-150 select-none active:translate-y-px aria-disabled:cursor-progress [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary-hover",
        outline: "border border-line-strong bg-paper text-ink hover:border-ink hover:bg-muted",
        inverse: "bg-paper text-brand-text hover:bg-accent",
        secondary: "bg-secondary text-ink hover:bg-secondary-hover",
        ghost: "text-ink hover:bg-muted",
        link: "min-h-11 px-0 text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2",
      },
      size: {
        default: "h-12 px-4",
        sm: "h-11 px-3 text-sm",
        lg: "h-14 px-6",
        icon: "size-11",
        none: "",
      },
    },
    compoundVariants: [
      { variant: "ghost", size: "default", className: "h-11 px-3" },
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
