"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon";
import { BoutonLecture } from "./BoutonLecture";
import { courbe, DUREE_POINT, heure, Trajets, usePoints } from "./convergence";
import { useLecture } from "./useLecture";

/*
 * Animation 2 : toutes les sources de demandes convergent vers Beabop. Un point part d'une source,
 * suit son trait jusqu'au centre ; à l'arrivée, trois cartes apparaissent à droite (demande, accusé de
 * réception, rappel dans « À faire »), la plus ancienne s'efface. Ni SMS de l'IA, ni score, ni tri automatique.
 */

const f = t.animations.flux;
const PAS = 3200; // ms entre deux demandes
const MAX_CARTES = 4;

// Géométrie du dessin PC (viewBox 660 × 380) : tuiles à gauche, centre à droite.
const PC = { l: 660, h: 380, cx: 515, cy: 214, r: 50 };
const TUILE = { l: 246, h: 50, ecart: 14, haut: 44 };
const yTuile = (i: number) => TUILE.haut + i * (TUILE.h + TUILE.ecart) + TUILE.h / 2;
const cheminsPC = f.sources.map((_, i) => courbe(TUILE.l, yTuile(i), PC.cx - PC.r - 4, PC.cy - 24 + i * 12));

// Géométrie du dessin mobile (viewBox 360 × 230) : sources en haut, centre en bas.
const MO = { l: 360, h: 230, cx: 180, cy: 168, r: 44 };
const xSource = (i: number) => 36 + i * 72;
const cheminsMO = f.sources.map((_, i) => courbe(xSource(i), 18, MO.cx - 16 + i * 8, MO.cy - MO.r - 4, "v"));

type Carte = { id: number; type: "nouvelle" | "accuse" | "aFaire"; texte: string; source?: string; heure: string };

/** La carte n° j : chaque demande donne 3 cartes, toujours dans le même ordre (demande, accusé, rappel). */
function carte(j: number): Carte {
  const k = Math.floor(j / 3);
  const d = f.demandes[k % f.demandes.length];
  const minute = f.debut + k * 9;
  if (j % 3 === 0) return { id: j, type: "nouvelle", texte: `${f.nouvelle} · ${d.travaux}`, source: f.sources[d.source].libelle, heure: heure(minute) };
  if (j % 3 === 1) return { id: j, type: "accuse", texte: f.accuse, heure: heure(minute) };
  return { id: j, type: "aFaire", texte: f.aFaire, heure: heure(minute + 1) };
}

function Centre({ cx, cy, r, actif }: { cx: number; cy: number; r: number; actif: boolean }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r * 1.55} fill="#1f4fc8" className="halo-respire" />
      <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="#8fb0ff" strokeWidth={1.25} strokeDasharray="3 7" className="anneau-tourne" />
      <circle cx={cx} cy={cy} r={r} fill="#1f4fc8" className={cn("centre-accueil", actif && "centre-actif")} />
      <image href="/assets/brand/beabop-symbole-blanc.svg" x={cx - r * 0.42} y={cy - r * 0.45} width={r * 0.84} height={r * 0.9} />
    </g>
  );
}

function CarteFlux({ c, anime }: { c: Carte; anime: boolean }) {
  const icone = c.type === "nouvelle" ? "inbox" : c.type === "accuse" ? "send" : "list-checks";
  return (
    <li
      data-cle={c.id}
      className={cn("flex items-start gap-3 rounded-card border border-night-line bg-[#232a3e] px-3.5 py-3", anime && "flux-arrivee")}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full",
          c.type === "nouvelle" ? "bg-ciel text-ink" : c.type === "accuse" ? "bg-bleuet text-white" : "bg-soleil text-ink",
        )}
      >
        <Icon name={icone} className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-meta font-semibold text-white">{c.texte}</span>
        {c.source ? <span className="block text-[0.8125rem] text-on-night-2">{c.source}</span> : null}
      </span>
      <span className="shrink-0 pt-0.5 text-[0.8125rem] font-semibold text-on-night-2 tabular">{c.heure}</span>
    </li>
  );
}

export function FluxAnime() {
  const { ref, joue, reduit, pause, basculer, evenements } = useLecture<HTMLDivElement>();
  const lancer = usePoints(ref, joue);
  // Nombre de cartes déjà montrées : la liste affiche les 4 dernières. Une demande interrompue par une pause
  // est complétée d'un coup à la reprise, pour que ses 3 cartes restent ensemble.
  const [montrees, setMontrees] = useState(3);
  const [anime, setAnime] = useState(false);
  const [actif, setActif] = useState<number | null>(null);
  const compte = useRef(3);

  useEffect(() => {
    if (!joue) return;
    const minuteurs: number[] = [];
    const plus = (ms: number, fn: () => void) => minuteurs.push(window.setTimeout(fn, ms));
    const montrer = (n: number) => {
      compte.current = n;
      setMontrees(n);
    };

    function demande() {
      const base = Math.ceil(compte.current / 3) * 3;
      if (base !== compte.current) montrer(base);
      const d = f.demandes[(base / 3) % f.demandes.length];
      setAnime(true);
      setActif(d.source);
      lancer(d.source);
      [1, 2, 3].forEach((j) => plus(DUREE_POINT + (j - 1) * 380, () => montrer(base + j)));
      plus(DUREE_POINT + 200, () => setActif(null));
    }

    plus(400, demande);
    const boucle = window.setInterval(demande, PAS);
    return () => {
      window.clearInterval(boucle);
      minuteurs.forEach((m) => window.clearTimeout(m));
    };
  }, [joue, lancer]);

  // Défilement doux des cartes (FLIP) : chaque carte part de son ancienne place et glisse vers la nouvelle.
  const liste = useRef<HTMLOListElement>(null);
  const places = useRef(new Map<string, number>());
  useLayoutEffect(() => {
    const ol = liste.current;
    if (!ol) return;
    const avant = places.current;
    const apres = new Map<string, number>();
    ol.querySelectorAll<HTMLElement>("[data-cle]").forEach((el) => {
      const top = el.offsetTop;
      apres.set(el.dataset.cle!, top);
      const ancien = avant.get(el.dataset.cle!);
      if (anime && ancien !== undefined && ancien !== top) {
        el.animate([{ transform: `translateY(${ancien - top}px)` }, { transform: "translateY(0)" }], { duration: 400, easing: "cubic-bezier(0.16, 1, 0.3, 1)" });
      }
    });
    places.current = apres;
  }, [montrees, anime]);

  const visibles = Array.from({ length: Math.min(MAX_CARTES, montrees) }, (_, i) => carte(montrees - Math.min(MAX_CARTES, montrees) + i));

  return (
    <div ref={ref} {...evenements} className={cn("relative", !reduit && "flux-joue", !joue && "flux-pause")}>
      <p className="sr-only">{f.equivalent}</p>
      <div aria-hidden className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
        {/* PC : un seul dessin, tuiles comprises. */}
        <svg viewBox={`0 0 ${PC.l} ${PC.h}`} className="hidden h-auto w-full lg:block" role="presentation">
          <foreignObject x={PC.cx - 145} y={86} width={290} height={34}>
            <div className="flex h-full items-center justify-center">
              <span className="rounded-full border border-night-line bg-[#232a3e] px-3.5 py-1.5 text-[0.8125rem] font-semibold whitespace-nowrap text-white">
                {f.pastille}
              </span>
            </div>
          </foreignObject>
          <Trajets chemins={cheminsPC} />
          {f.sources.map((s, i) => (
            <g key={s.libelle} transform={`translate(0 ${yTuile(i) - TUILE.h / 2})`}>
              <rect
                width={TUILE.l}
                height={TUILE.h}
                rx={12}
                fill={actif === i ? "#2b3550" : "#232a3e"}
                stroke={actif === i ? "#8fb0ff" : "#3a4358"}
                className="transition-colors duration-300"
              />
              <rect x={10} y={9} width={32} height={32} rx={9} fill="#1b2133" />
              <Icon name={s.icone} x={18} y={17} width={16} height={16} color="#ffffff" />
              <text x={54} y={TUILE.h / 2 + 5} fill="#ffffff" fontSize={13.5} fontWeight={600}>
                {s.libelle}
              </text>
            </g>
          ))}
          <Centre cx={PC.cx} cy={PC.cy} r={PC.r} actif={actif !== null} />
        </svg>

        {/* Mobile : sources sur une ligne qui défile, Beabop au milieu, cartes en dessous. */}
        <div className="lg:hidden">
          <ul className="sans-barre -mx-[var(--page-pad)] flex gap-2 overflow-x-auto px-[var(--page-pad)] pb-1">
            {f.sources.map((s, i) => (
              <li
                key={s.libelle}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-3 py-2 text-[0.8125rem] font-semibold whitespace-nowrap text-white transition-colors duration-300",
                  actif === i ? "border-[#8fb0ff] bg-[#2b3550]" : "border-night-line bg-[#232a3e]",
                )}
              >
                <Icon name={s.icone} className="size-4" />
                {s.libelle}
              </li>
            ))}
          </ul>
          <svg viewBox={`0 0 ${MO.l} ${MO.h}`} className="mt-1 h-auto w-full" role="presentation">
            {f.sources.map((s, i) => (
              <circle key={s.libelle} cx={xSource(i)} cy={14} r={5} fill={actif === i ? "#8fb0ff" : "#4a5570"} />
            ))}
            <Trajets chemins={cheminsMO} />
            <Centre cx={MO.cx} cy={MO.cy} r={MO.r} actif={actif !== null} />
          </svg>
          <p className="mt-1 text-center">
            <span className="inline-block rounded-full border border-night-line bg-[#232a3e] px-3.5 py-1.5 text-[0.8125rem] font-semibold text-white">
              {f.pastille}
            </span>
          </p>
        </div>

        <ol ref={liste} className="flex min-h-[19rem] flex-col justify-end gap-2.5">
          {visibles.map((c) => (
            <CarteFlux key={c.id} c={c} anime={anime} />
          ))}
        </ol>
      </div>
      {!reduit ? (
        <div className="mt-4 flex justify-end lg:absolute lg:top-0 lg:right-0 lg:mt-0">
          <BoutonLecture pause={pause} basculer={basculer} surSombre />
        </div>
      ) : null}
    </div>
  );
}
