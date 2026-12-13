"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "@/lib/contenu";
import { montant } from "@/lib/format";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { BoutonLecture } from "./BoutonLecture";
import { useLecture } from "./useLecture";

/*
 * Animation 1 : le tableau des affaires qui avance seul, en HTML et CSS (pas une image).
 * Toutes les 2,5 s, une carte se soulève, glisse vers la colonne suivante et se pose ; les compteurs
 * se mettent à jour. De temps en temps, une nouvelle demande arrive ; la plus ancienne carte signée
 * s'efface. La boucle n'a pas de fin ni de retour brusque à l'état de départ.
 * Seuls transform et opacity sont animés.
 */

const a = t.animations.tableau;
const NB_COL = a.colonnes.length;
const H_CARTE = 76; // px
const ECART = 8; // px
const LIGNES = 3;
const MAX_SIGNE = 3;
const PAS = 2500; // ms entre deux mouvements
const LEVER = 220;
const GLISSER = 700;

type Carte = { id: number; p: number; col: number; ordre: number; etat: "pose" | "leve" | "entre" | "sort" };

// État de départ : deux cartes par colonne.
function depart(): Carte[] {
  const cartes: Carte[] = [];
  let id = 0;
  for (let col = 0; col < NB_COL; col++) {
    for (let i = 0; i < 2; i++) {
      cartes.push({ id, p: id % a.cartes.length, col, ordre: id, etat: "pose" });
      id++;
    }
  }
  return cartes;
}

function resume(cartes: Carte[]) {
  return a.colonnes.map((_, col) => {
    const dans = cartes.filter((c) => c.col === col && c.etat !== "sort");
    return { nb: dans.length, total: dans.reduce((s, c) => s + a.cartes[c.p].montant, 0) };
  });
}

export function TableauAnime({ surH = false, className }: { surH?: boolean; className?: string }) {
  const { ref, joue, reduit, pause, basculer, evenements } = useLecture<HTMLDivElement>();
  const [cartes, setCartes] = useState<Carte[]>(depart);
  const [compteurs, setCompteurs] = useState(() => resume(depart()));
  const suivant = useRef({ id: 2 * NB_COL, ordre: 2 * NB_COL, colonne: NB_COL - 2 });
  const etat = useRef(cartes);
  useEffect(() => {
    etat.current = cartes;
  }, [cartes]);

  useEffect(() => {
    if (!joue) return;
    const minuteurs: number[] = [];
    const plus = (ms: number, f: () => void) => minuteurs.push(window.setTimeout(f, ms));

    function tour() {
      const s = suivant.current;
      // On avance les colonnes de droite à gauche : Devis envoyé, Visite, Contacté, Nouvelle demande.
      let col = s.colonne;
      let essais = 0;
      while (!etat.current.some((c) => c.col === col && c.etat === "pose") && essais < NB_COL) {
        col = col === 0 ? NB_COL - 2 : col - 1;
        essais++;
      }
      const carte = etat.current
        .filter((c) => c.col === col && c.etat === "pose")
        .sort((x, y) => x.ordre - y.ordre)[0];
      s.colonne = col === 0 ? NB_COL - 2 : col - 1;
      if (!carte) return;

      // 1. elle se soulève ; 2. elle glisse ; 3. elle se pose et les compteurs changent.
      setCartes((cs) => cs.map((c) => (c.id === carte.id ? { ...c, etat: "leve" } : c)));
      plus(LEVER, () => {
        const ordre = ++s.ordre;
        setCartes((cs) => cs.map((c) => (c.id === carte.id ? { ...c, col: col + 1, ordre } : c)));
      });
      plus(LEVER + GLISSER, () => {
        setCartes((cs) => {
          let suite = cs.map((c) => (c.id === carte.id ? { ...c, etat: "pose" as const } : c));
          // Trop de cartes signées : la plus ancienne s'efface.
          const signees = suite.filter((c) => c.col === NB_COL - 1 && c.etat === "pose").sort((x, y) => x.ordre - y.ordre);
          if (signees.length > MAX_SIGNE) {
            const vieille = signees[0].id;
            suite = suite.map((c) => (c.id === vieille ? { ...c, etat: "sort" as const } : c));
          }
          setCompteurs(resume(suite));
          return suite;
        });
      });
      plus(LEVER + GLISSER + 500, () => {
        setCartes((cs) => cs.filter((c) => c.etat !== "sort"));
      });
      // Après la « Nouvelle demande », une nouvelle carte arrive en fondu.
      if (col === 0) {
        plus(LEVER + GLISSER + 600, () => {
          const id = ++s.id;
          const ordre = ++s.ordre;
          const nouvelle: Carte = { id, p: id % a.cartes.length, col: 0, ordre, etat: "entre" };
          setCartes((cs) => {
            const suite = [...cs, nouvelle];
            setCompteurs(resume(suite));
            return suite;
          });
          plus(40, () => setCartes((cs) => cs.map((c) => (c.id === id ? { ...c, etat: "pose" } : c))));
        });
      }
    }

    const boucle = window.setInterval(tour, PAS);
    plus(600, tour);
    return () => {
      window.clearInterval(boucle);
      minuteurs.forEach((m) => window.clearTimeout(m));
    };
  }, [joue]);

  // Rang de chaque carte dans sa colonne (les cartes qui sortent gardent leur place le temps du fondu).
  const rangs = new Map<number, number>();
  for (let col = 0; col < NB_COL; col++) {
    cartes
      .filter((c) => c.col === col)
      .sort((x, y) => x.ordre - y.ordre)
      .forEach((c, i) => rangs.set(c.id, i));
  }

  return (
    <figure
      ref={ref}
      {...evenements}
      className={cn(
        "relative overflow-hidden rounded-frame border border-line bg-surface text-ink",
        surH ? "shadow-device-h" : "shadow-device",
        className,
      )}
    >
      <figcaption className="sr-only">{a.equivalent}</figcaption>
      <div aria-hidden>
        {/* En-tête de la fenêtre d'appli */}
        <div className="flex h-12 items-center gap-2.5 border-b border-line bg-surface px-3 pr-14 md:px-4 md:pr-16">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/brand/beabop-symbole.svg" alt="" width={19} height={20} className="h-5 w-auto shrink-0" />
          <span className="truncate text-meta font-bold">{a.titre}</span>
          <span className="hidden shrink-0 text-[0.75rem] text-ink-2 sm:inline">{a.illustratif}</span>
          <span className="ml-auto hidden shrink-0 items-center gap-1 rounded-full bg-surface-2 p-0.5 text-[0.75rem] font-semibold md:flex">
            {a.onglets.map((o, i) => (
              <span key={o} className={cn("rounded-full px-2.5 py-1", i === 0 ? "bg-surface text-ink shadow-card" : "text-ink-2")}>
                {o}
              </span>
            ))}
          </span>
        </div>

        {/* Colonnes : 3 visibles avec un léger débordement sous 768 px, 5 au-delà. */}
        <div className="fondu-bord sans-barre overflow-x-auto bg-bg md:overflow-hidden md:[mask-image:none]">
          <div className="w-[160%] p-3 sm:w-[130%] md:w-full md:p-4">
            <div className="grid grid-cols-5 gap-2">
              {a.colonnes.map((c, i) => (
                <div key={c.nom} className="min-w-0">
                  <div className="flex min-h-[2.1rem] items-start gap-1.5">
                    <span className={cn("mt-1 size-2.5 shrink-0 rounded-full", teintes[c.teinte].plein)} />
                    <span className="line-clamp-2 text-[0.75rem] leading-tight font-bold">{c.nom}</span>
                    <span className="ml-auto shrink-0 rounded-full bg-surface px-1.5 text-[0.6875rem] font-bold tabular">
                      {compteurs[i].nb}
                    </span>
                  </div>
                  <p className="text-[0.6875rem] text-ink-2 tabular">{montant(compteurs[i].total, 0)}</p>
                </div>
              ))}
            </div>
            <div className="relative mt-2.5" style={{ height: LIGNES * H_CARTE + (LIGNES - 1) * ECART }}>
              {cartes.map((c) => {
                const d = a.cartes[c.p];
                const rang = rangs.get(c.id) ?? 0;
                const leve = c.etat === "leve";
                return (
                  <div
                    key={c.id}
                    className="absolute top-0 left-0"
                    style={{
                      width: `calc((100% - ${(NB_COL - 1) * ECART}px) / ${NB_COL})`,
                      height: H_CARTE,
                      transform: `translate(calc(${c.col} * (100% + ${ECART}px)), ${rang * (H_CARTE + ECART)}px)`,
                      transition: reduit ? "none" : `transform ${GLISSER}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                      zIndex: leve ? 2 : 1,
                    }}
                  >
                    <div
                      className="carte-tableau relative h-full rounded-card border border-line bg-surface px-2 py-1.5 shadow-card"
                      style={{
                        transform: leve ? "rotate(2deg) scale(1.04)" : "none",
                        opacity: c.etat === "entre" || c.etat === "sort" ? 0 : 1,
                        transition: reduit ? "none" : "transform 220ms ease-out, opacity 400ms ease-out",
                      }}
                      data-leve={leve || undefined}
                    >
                      <p className="truncate text-[0.75rem] leading-tight font-bold">{d.client}</p>
                      <p className="mt-0.5 truncate text-[0.6875rem] leading-tight text-ink-2">{d.travaux}</p>
                      <p className="mt-1.5 text-[0.75rem] leading-tight font-semibold tabular">{montant(d.montant, 0)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      {!reduit ? (
        <BoutonLecture pause={pause} basculer={basculer} className="absolute top-0.5 right-1 md:right-1.5" />
      ) : null}
    </figure>
  );
}
