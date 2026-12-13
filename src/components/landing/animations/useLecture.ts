"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lecture d'une animation en boucle (WCAG 2.2.2) : elle tourne seulement si elle est à l'écran,
 * ni survolée ni focalisée, pas mise en pause par le bouton, et si l'utilisateur n'a pas demandé
 * moins d'animations. Au rendu serveur et sans JS : rien ne tourne (état fixe et lisible).
 */
export function useLecture<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [focus, setFocus] = useState(false);
  const [pause, setPause] = useState(false);
  const [reduit, setReduit] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setReduit(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    const el = ref.current;
    if (!el) return () => mq.removeEventListener("change", maj);
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    obs.observe(el);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", maj);
    };
  }, []);

  const joue = visible && !survol && !focus && !pause && !reduit;

  const evenements = {
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === "mouse" && setSurvol(true),
    onPointerLeave: () => setSurvol(false),
    onFocus: () => setFocus(true),
    onBlur: (e: React.FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
    },
  };

  return { ref, joue, reduit, pause, basculer: () => setPause((p) => !p), evenements };
}
