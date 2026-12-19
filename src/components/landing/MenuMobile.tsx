"use client";

import { useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import { appLiens, config } from "@content/config";
import { t } from "@/lib/contenu";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";

const n = t.nav;

/** Menu mobile plein écran (S0) : focus piégé, Échap ferme et rend le focus au bouton Menu. */
export function MenuMobile({
  ouvert,
  setOuvert,
  prefixe,
  accueil,
  boutonMenu,
}: {
  ouvert: boolean;
  setOuvert: (v: boolean) => void;
  prefixe: string;
  accueil: boolean;
  boutonMenu: React.RefObject<HTMLButtonElement | null>;
}) {
  const cible = useRef<string | null>(null);

  // Fermer d'abord, puis aller à l'ancre (le défilement est bloqué tant que le menu est ouvert).
  function allerA(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    if (!accueil || !href.startsWith("#")) return;
    e.preventDefault();
    cible.current = href;
    setOuvert(false);
  }

  function apresFermeture(e: Event) {
    e.preventDefault();
    const href = cible.current;
    cible.current = null;
    const el = href ? document.getElementById(href.slice(1)) : null;
    if (!href || !el) {
      boutonMenu.current?.focus();
      return;
    }
    history.pushState(null, "", href);
    // Attendre que le verrou de défilement du menu soit levé.
    window.setTimeout(() => {
      el.scrollIntoView({ block: "start" });
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
    }, 50);
  }

  const lienDemo = `${prefixe}#demo`;
  return (
  <Sheet open={ouvert} onOpenChange={setOuvert}>
    <SheetContent
      side="top"
      id="menu-mobile"
      onCloseAutoFocus={apresFermeture}
      className="px-page pb-[max(16px,env(safe-area-inset-bottom))]"
    >
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-line md:h-16">
        <SheetTitle>
          <Logo />
        </SheetTitle>
        <SheetDescription className="sr-only">{n.titreMenu}</SheetDescription>
        <SheetClose asChild>
          <Button variant="ghost">
            <X aria-hidden />
            {n.fermerMenu}
          </Button>
        </SheetClose>
      </div>
      <nav aria-label={n.ariaNav} className="flex-1 overflow-y-auto py-4">
        <ul className="flex flex-col">
          {n.liens.map((l) => (
            <li key={l.href} className="border-b border-line">
              <a
                href={l.href.startsWith("#") ? `${prefixe}${l.href}` : l.href}
                onClick={l.href.startsWith("#") ? (e) => allerA(e, l.href) : undefined}
                className="flex h-14 items-center text-xl font-semibold text-ink hover:bg-surface-2"
              >
                {l.label}
              </a>
            </li>
          ))}
          {config.urlAppli ? (
            <li className="border-b border-line">
              <a href={appLiens.connexion} className="flex h-14 items-center text-xl font-semibold text-ink hover:bg-surface-2">
                {n.seConnecter}
              </a>
            </li>
          ) : null}
        </ul>
      </nav>
      {config.urlAppli ? (
        <div className="shrink-0 pb-3">
          <Button asChild variant="outline" className="w-full">
            <a href={appLiens.creerCompte}>{n.creerCompte}</a>
          </Button>
          <p className="mt-2 text-center text-meta text-ink-2">{n.creerCompteAppui}</p>
        </div>
      ) : null}
      <Button asChild className="w-full shrink-0">
        <a href={lienDemo} onClick={(e) => allerA(e, "#demo")}>
          {n.demo}
          <ArrowRight aria-hidden className="transition-transform duration-150 group-hover/bouton:translate-x-0.5" />
        </a>
      </Button>
    </SheetContent>
  </Sheet>
  );
}
