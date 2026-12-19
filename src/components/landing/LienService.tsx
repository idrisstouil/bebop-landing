import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Lien d'une section de l'accueil vers sa page de service. */
export function LienService({ href, children, className, surCouleur = false }: { href: string; children: React.ReactNode; className?: string; surCouleur?: boolean }) {
  return (
    <Link
      href={href}
      prefetch={false}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-[3px] hover:decoration-2",
        surCouleur ? "text-white" : "text-brand-text",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 shrink-0" />
    </Link>
  );
}
