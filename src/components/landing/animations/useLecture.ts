"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Lecture d'une animation en boucle (WCAG 2.2.2) : elle tourne tant qu'elle est à l'écran, que le bouton
 * pause n'a pas été pressé et que l'utilisateur n'a pas demandé moins d'animations. La souris ne l'arrête pas.
 * Au rendu serveur et sans JS : rien ne tourne (état fixe et lisible).
 */
export function useLecture<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [pause, setPause] = useState(false);
  const [reduit, setReduit] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const maj = () => setReduit(mq.matches);
    maj();
    mq.addEventListener("change", maj);
    const el = ref.current;
    if (!el) return () => mq.removeEventListener("change", maj);
    const obs = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.1 });
    obs.observe(el);
    return () => {
      obs.disconnect();
      mq.removeEventListener("change", maj);
    };
  }, []);

  const joue = visible && !pause && !reduit;

  const evenements = {};

  return { ref, joue, reduit, pause, basculer: () => setPause((p) => !p), evenements };
}
