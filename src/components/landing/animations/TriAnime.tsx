"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X } from "lucide-react";
import { tl } from "@/lib/contenu-leads";
import { cn } from "@/lib/utils";
import { Icon } from "../Icon";
import { BoutonLecture } from "./BoutonLecture";
import { courbe, DUREE_POINT, Trajets, usePoints } from "./convergence";
import { useLecture } from "./useLecture";

/*
 * Animation 4 (/leads) : variante de l'animation 2. Deux sources, une étape « Tri par notre équipe » dont les
 * 3 critères s'allument un à un ; la demande retenue arrive dans Beabop, celle hors zone est écartée et
 * s'efface en gris. Le tri est fait par l'équipe : ni score, ni SMS automatique.
 */

const a = tl.animations.tri;
const MAX = 3;
const PAS = 4600;

// Dessin PC, viewBox 760 × 380.
const V = { l: 760, h: 380 };
const T = { x: 284, y: 80, l: 220, h: 196 }; // boîte « Tri »
const ySource = (i: number) => 132 + i * 90;
const chemins = [
  courbe(214, ySource(0), T.x, T.y + T.h / 2 - 10),
  courbe(214, ySource(1), T.x, T.y + T.h / 2 + 10),
  courbe(T.x + T.l, T.y + T.h / 2, 548, 74),
  courbe(T.x + T.l / 2, T.y + T.h - 18, T.x + T.l / 2, 318, "v"),
];
// Mobile : traits verticaux simples (viewBox 200 × 56).
const cheminsMobile = [courbe(50, 0, 96, 56, "v"), courbe(150, 0, 104, 56, "v")];

type Carte = { id: number; k: number; etat: "entre" | "pose" | "sort" };
type Critere = "eteint" | "ok" | "non";

const depart: Carte[] = [0, 1, 2].map((k) => ({ id: k, k, etat: "pose" }));

export function TriAnime() {
  const { ref, joue, reduit, pause, basculer, evenements } = useLecture<HTMLDivElement>();
  const lancer = usePoints(ref, joue);
  const [cartes, setCartes] = useState<Carte[]>(depart);
  const [criteres, setCriteres] = useState<Critere[]>(["ok", "ok", "ok"]);
  const [source, setSource] = useState<number | null>(null);
  const [ecartee, setEcartee] = useState<"cachee" | "entre" | "grise">("grise");
  const n = useRef(0);
  const id = useRef(3);
  const k = useRef(3);

  useEffect(() => {
    if (!joue) return;
    const minuteurs: number[] = [];
    const plus = (ms: number, fn: () => void) => minuteurs.push(window.setTimeout(fn, ms));

    function demande() {
      const i = n.current++;
      const horsZone = i % 3 === 2;
      const src = horsZone ? 1 : a.retenues[k.current % a.retenues.length].source;
      setCriteres(["eteint", "eteint", "eteint"]);
      setSource(src);
      lancer(src);
      if (horsZone) {
        plus(DUREE_POINT + 250, () => setCriteres(["non", "eteint", "eteint"]));
        plus(DUREE_POINT + 650, () => {
          setSource(null);
          setEcartee("cachee");
          lancer(3);
        });
        plus(DUREE_POINT * 2 + 650, () => setEcartee("entre"));
        plus(DUREE_POINT * 2 + 1500, () => setEcartee("grise"));
        return;
      }
      [0, 1, 2].forEach((c) => plus(DUREE_POINT + 250 + c * 380, () => setCriteres((x) => x.map((v, j) => (j === c ? "ok" : v)))));
      plus(DUREE_POINT + 1400, () => {
        setSource(null);
        lancer(2);
      });
      plus(DUREE_POINT * 2 + 1400, () => {
        const nouvelle: Carte = { id: id.current++, k: k.current++, etat: "entre" };
        setCartes((cs) => {
          let suite = [nouvelle, ...cs];
          const visibles = suite.filter((c) => c.etat !== "sort");
          if (visibles.length > MAX) {
            const vieille = visibles[visibles.length - 1].id;
            suite = suite.map((c) => (c.id === vieille ? { ...c, etat: "sort" } : c));
          }
          return suite;
        });
        plus(30, () => setCartes((cs) => cs.map((c) => (c.id === nouvelle.id ? { ...c, etat: "pose" } : c))));
        plus(450, () => setCartes((cs) => cs.filter((c) => c.etat !== "sort")));
      });
    }

    plus(600, demande);
    const boucle = window.setInterval(demande, PAS);
    return () => {
      window.clearInterval(boucle);
      minuteurs.forEach((m) => window.clearTimeout(m));
    };
  }, [joue, lancer]);

  const boiteTri = (
    <div className="rounded-feature border border-night-line bg-[#232a3e] p-3.5">
      <p className="flex items-center gap-2 text-meta font-bold text-white">
        <Icon name="filter" className="size-4" />
        {a.etape}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {a.criteres.map((c, i) => (
          <li
            key={c}
            className={cn(
              "flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8125rem] font-semibold transition-colors duration-300",
              criteres[i] === "ok" && "border-menthe bg-menthe text-ink",
              criteres[i] === "non" && "border-[#e2687e] bg-[#e2687e] text-ink",
              criteres[i] === "eteint" && "border-night-line text-on-night-2",
            )}
          >
            {criteres[i] === "non" ? <X className="size-3.5" /> : <Check className="size-3.5" />}
            {c}
          </li>
        ))}
      </ul>
    </div>
  );

  const listeBeabop = (
    <div className="rounded-feature bg-surface p-3 text-ink">
      <p className="flex items-center gap-2 text-[0.8125rem] font-bold">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/brand/beabop-symbole.svg" alt="" width={15} height={16} className="h-4 w-auto" />
        {a.arrivee}
      </p>
      <ol className="mt-2.5 flex min-h-[11.25rem] flex-col gap-2">
        {cartes.map((c) => {
          const d = a.retenues[c.k % a.retenues.length];
          return (
            <li key={c.id} className="flux-carte flex items-center gap-2.5 rounded-card border border-line bg-bg px-2.5 py-2" data-etat={c.etat}>
              <span className="size-2.5 shrink-0 rounded-full bg-ciel" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[0.8125rem] font-bold">{d.travaux}</span>
                <span className="block truncate text-[0.75rem] text-ink-2">
                  {d.commune} · {a.sources[d.source].libelle}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );

  const carteEcartee = (
    <div
      className={cn(
        "flex items-center gap-2.5 rounded-card border border-dashed border-night-line px-3 py-2 transition-[opacity,transform] duration-700",
        ecartee === "cachee" && "translate-y-2 opacity-0",
        ecartee === "entre" && "opacity-100",
        ecartee === "grise" && "opacity-45",
      )}
    >
      <X className="size-4 shrink-0 text-on-night-2" />
      <span className="min-w-0">
        <span className="block text-[0.8125rem] font-bold text-white">{a.ecartee}</span>
        <span className="block text-[0.75rem] text-on-night-2">{a.ecarteeDetail}</span>
      </span>
    </div>
  );

  return (
    <div ref={ref} {...evenements} className={cn("relative", !reduit && "flux-joue", !joue && "flux-pause")}>
      <p className="sr-only">{a.equivalent}</p>
      <div aria-hidden>
        {/* PC */}
        <svg viewBox={`0 0 ${V.l} ${V.h}`} className="hidden h-auto w-full lg:block" role="presentation">
          <Trajets chemins={chemins} />
          {a.sources.map((s, i) => (
            <g key={s.libelle} transform={`translate(0 ${ySource(i) - 25})`}>
              <rect width={214} height={50} rx={12} fill={source === i ? "#2b3550" : "#232a3e"} stroke={source === i ? "#8fb0ff" : "#3a4358"} className="transition-colors duration-300" />
              <rect x={10} y={9} width={32} height={32} rx={9} fill="#1b2133" />
              <Icon name={s.icone} x={18} y={17} width={16} height={16} color="#ffffff" />
              <text x={54} y={30} fill="#ffffff" fontSize={13.5} fontWeight={600}>
                {s.libelle}
              </text>
            </g>
          ))}
          <foreignObject x={T.x} y={T.y} width={T.l} height={T.h}>
            {boiteTri}
          </foreignObject>
          <foreignObject x={548} y={28} width={212} height={300}>
            {listeBeabop}
          </foreignObject>
          <foreignObject x={T.x} y={318} width={T.l} height={60}>
            {carteEcartee}
          </foreignObject>
        </svg>

        {/* Mobile : à la verticale. */}
        <div className="flex flex-col lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {a.sources.map((s, i) => (
              <li
                key={s.libelle}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-full border px-3 py-2 text-[0.8125rem] font-semibold text-white transition-colors duration-300",
                  source === i ? "border-[#8fb0ff] bg-[#2b3550]" : "border-night-line bg-[#232a3e]",
                )}
              >
                <Icon name={s.icone} className="size-4 shrink-0" />
                {s.libelle}
              </li>
            ))}
          </ul>
          <svg viewBox="0 0 200 56" className="mx-auto h-14 w-[50%]" role="presentation">
            <Trajets chemins={cheminsMobile} />
          </svg>
          {boiteTri}
          <div className="mx-auto h-6 w-px border-l border-dashed border-[#4a5570]" />
          {listeBeabop}
          <div className="mt-3">{carteEcartee}</div>
        </div>
      </div>
      {!reduit ? (
        <div className="mt-4 flex justify-end lg:absolute lg:top-0 lg:right-0 lg:mt-0">
          <BoutonLecture pause={pause} basculer={basculer} surSombre />
        </div>
      ) : null}
    </div>
  );
}
