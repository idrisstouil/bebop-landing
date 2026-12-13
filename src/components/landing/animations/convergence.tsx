"use client";

import { useCallback, useEffect } from "react";

/*
 * Briques communes aux animations « tout converge vers Beabop » (animation 2 de la landing, animation 4 de /leads).
 * Les points lumineux suivent les traits en SMIL (animateMotion) : rien n'est calculé en JS à chaque image,
 * et svg.pauseAnimations() les fige sur place quand l'animation est en pause.
 */

export const DUREE_POINT = 1300; // ms

/** Courbe douce de (x1, y1) à (x2, y2), horizontale ou verticale. */
export function courbe(x1: number, y1: number, x2: number, y2: number, sens: "h" | "v" = "h") {
  if (sens === "h") {
    const m = (x2 - x1) * 0.5;
    return `M${x1} ${y1} C${x1 + m} ${y1} ${x2 - m} ${y2} ${x2} ${y2}`;
  }
  const m = (y2 - y1) * 0.5;
  return `M${x1} ${y1} C${x1} ${y1 + m} ${x2} ${y2 - m} ${x2} ${y2}`;
}

/** Les traits en pointillés et, sur chacun, un point lumineux prêt à partir. */
export function Trajets({ chemins, couleur = "#8fb0ff" }: { chemins: string[]; couleur?: string }) {
  return (
    <g>
      {chemins.map((d, i) => (
        <path key={`t${i}`} d={d} fill="none" stroke="#4a5570" strokeWidth={1.5} strokeDasharray="4 6" strokeLinecap="round" />
      ))}
      {chemins.map((d, i) => (
        <g key={`p${i}`} data-point={i} opacity={0}>
          <circle r={9} fill={couleur} opacity={0.25} />
          <circle r={4} fill="#ffffff" />
          <animateMotion begin="indefinite" dur={`${DUREE_POINT}ms`} path={d} fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.45 0 0.25 1" />
          <animate attributeName="opacity" begin="indefinite" dur={`${DUREE_POINT}ms`} values="0;1;1;0" keyTimes="0;0.12;0.85;1" fill="freeze" />
        </g>
      ))}
    </g>
  );
}

type Anim = SVGAnimationElement & { beginElement: () => void };

/** Lance le point n° i dans tous les dessins du conteneur (PC et mobile) ; fige ou relance le SMIL. */
export function usePoints(ref: React.RefObject<HTMLElement | null>, joue: boolean) {
  useEffect(() => {
    ref.current?.querySelectorAll("svg").forEach((s) => (joue ? s.unpauseAnimations() : s.pauseAnimations()));
  }, [ref, joue]);
  return useCallback(
    (i: number) => {
      ref.current
        ?.querySelectorAll<Anim>(`[data-point="${i}"] > animateMotion, [data-point="${i}"] > animate`)
        .forEach((a) => a.beginElement());
    },
    [ref],
  );
}

/** Heure « 08h42 » à partir d'un nombre de minutes depuis minuit. */
export function heure(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}h${String(m).padStart(2, "0")}`;
}
