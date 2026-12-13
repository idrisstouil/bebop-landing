import { t } from "@/lib/contenu";
import { tl } from "@/lib/contenu-leads";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/landing/Logo";

/** En-tête de /leads : logo suivi du mot « Leads », et le bouton de rappel. */
export function LeadsEntete() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface px-page">
      <a
        href="#contenu"
        className="sr-only rounded-control bg-surface px-4 py-3 text-label text-ink shadow-overlay focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30"
      >
        {t.nav.evitement}
      </a>
      <div className="flex h-14 items-center justify-between gap-4 md:h-16">
        <a href="#accueil" className="-ml-1 flex h-11 min-w-11 items-center gap-2 rounded-control px-1">
          <Logo />
          <span className="text-[1.375rem] leading-none font-bold tracking-[-0.02em] text-ink">{tl.marque}</span>
        </a>
        <Button asChild size="sm">
          <a href="#rappel">{tl.boutonEntete}</a>
        </Button>
      </div>
    </header>
  );
}
