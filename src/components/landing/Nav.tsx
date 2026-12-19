"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { Menu } from "lucide-react";
import { appLiens, config } from "@content/config";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";

// Le menu (Dialog Radix) n'est chargé qu'au premier appui : rien sur la page tant qu'il n'est pas ouvert.
const MenuMobile = dynamic(() => import("./MenuMobile").then((m) => m.MenuMobile), { ssr: false });

const n = t.nav;

/** Barre de navigation (S0). `accueil` : sur la page d'accueil, les ancres sont locales. */
export function Nav({ accueil = true }: { accueil?: boolean }) {
  const [actif, setActif] = useState<string | null>(null);
  const [ouvert, setOuvert] = useState(false);
  const [charge, setCharge] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);
  const prefixe = accueil ? "" : "/";

  // Lien actif : la section visible sous la barre.
  useEffect(() => {
    if (!accueil) return;
    const ids = n.liens.filter((l) => l.href.startsWith("#")).map((l) => l.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter((s): s is HTMLElement => !!s);
    const visibles = new Map<string, boolean>();
    const obs = new IntersectionObserver(
      (entrees) => {
        for (const e of entrees) visibles.set(e.target.id, e.isIntersecting);
        setActif(ids.find((id) => visibles.get(id)) ?? null);
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: 0 },
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [accueil]);

  const lienDemo = `${prefixe}#demo`;

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-surface px-page">
      <a
        href="#contenu"
        className="sr-only rounded-control bg-surface px-4 py-3 text-label text-ink shadow-overlay focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30"
      >
        {n.evitement}
      </a>
      <div className="flex h-14 items-center justify-between gap-4 md:h-16">
        <a href={`${prefixe}#accueil`} className="-ml-1 flex h-11 min-w-11 items-center rounded-control px-1">
          <Logo />
        </a>

        <nav aria-label={n.ariaNav} className="hidden xl:block">
          <ul className="flex items-center gap-2">
            {n.liens.map((l) => {
              const estActif = accueil && actif === l.href.slice(1);
              return (
                <li key={l.href}>
                  <a
                    href={l.href.startsWith("#") ? `${prefixe}${l.href}` : l.href}
                    aria-current={estActif ? "true" : undefined}
                    className={cn(
                      "flex h-11 items-center px-3 text-base font-semibold whitespace-nowrap underline-offset-[6px] transition-colors duration-150 hover:underline",
                      estActif ? "font-bold text-brand-text underline decoration-2" : "text-ink decoration-1",
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {config.urlAppli ? (
            <>
              <Button asChild variant="ghost" className="hidden px-3 md:inline-flex">
                <a href={appLiens.connexion}>{n.seConnecter}</a>
              </Button>
              <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
                <a href={appLiens.creerCompte}>{n.creerCompte}</a>
              </Button>
            </>
          ) : null}
          <Button asChild size="sm">
            <a href={lienDemo}>
              <span className="md:hidden">{n.demoCourt}</span>
              <span className="hidden md:inline">{n.demo}</span>
            </a>
          </Button>

          <Button
            ref={boutonMenu}
            variant="ghost"
            size="icon"
            aria-label={n.ouvrirMenu}
            aria-expanded={ouvert}
            aria-controls="menu-mobile"
            aria-haspopup="dialog"
            className="xl:hidden"
            onClick={() => {
              setCharge(true);
              setOuvert(true);
            }}
          >
            <Menu aria-hidden />
          </Button>
          {charge ? (
            <MenuMobile
              ouvert={ouvert}
              setOuvert={setOuvert}
              prefixe={prefixe}
              accueil={accueil}
              boutonMenu={boutonMenu}
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
