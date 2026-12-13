"use client";

import { useEffect, useRef, useState } from "react";
import { LazyMotion, m, type Variants } from "motion/react";
import { ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { t } from "@/lib/contenu";
import { teintesHex } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Bientot } from "./Bientot";

const p = t.parcours;
const PAS = 0.12; // 120 ms par étape
const NUIT_LIGNE = "#3a4358"; // --night-line
const SUR_NUIT_2 = "#c5cbd6"; // --on-night-2
const VIOLET_CLAIR = "#c9a8f5"; // icône IA sur N (7,93:1)
const chargerFonctions = () => import("./motion-features").then((r) => r.default);

type Couleurs = { plein: string; surPlein: string };

// Le rendu serveur et le rendu sans JS montrent l'état final : les 6 pastilles pleines.
const pastilleVariants: Variants = {
  vide: { backgroundColor: "rgba(0,0,0,0)", borderColor: NUIT_LIGNE, color: SUR_NUIT_2 },
  plein: ({ i, c }: { i: number; c: Couleurs }) => ({
    backgroundColor: c.plein,
    borderColor: c.plein,
    color: c.surPlein,
    transition: { delay: i * 2 * PAS, duration: PAS, ease: "linear" },
  }),
};
const traitVariants: Variants = {
  vide: { scaleX: 0, scaleY: 0 },
  plein: (i: number) => ({ scaleX: 1, scaleY: 1, transition: { delay: (i * 2 + 1) * PAS, duration: PAS, ease: "linear" } }),
};

/** Le 360 : le parcours en 6 étapes (S3), HTML et CSS. */
export function Parcours360() {
  const ref = useRef<HTMLDivElement>(null);
  // "final" : rendu serveur, mouvement réduit, ou déjà visible au chargement. "arme" : prêt à se remplir.
  const [phase, setPhase] = useState<"final" | "arme">("final");
  const [amount, setAmount] = useState(0.5);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const dejaVisible = r.top < window.innerHeight && r.bottom > 0;
    if (dejaVisible) return;
    // Une frise plus haute que l'écran (téléphone) ne peut jamais être visible à moitié.
    const a = Math.min(0.5, (window.innerHeight * 0.6) / r.height);
    setAmount(a);
    setPhase("arme");
  }, []);

  return (
    <LazyMotion features={chargerFonctions} strict>
      <div ref={ref}>
        <m.ol
          key={phase}
          initial={phase === "arme" ? "vide" : false}
          whileInView="plein"
          viewport={{ once: true, amount }}
          className="grid grid-cols-1 md:grid-cols-3 md:gap-x-6 md:gap-y-12 xl:grid-cols-6 xl:gap-x-0"
        >
          {p.etapes.map((e, i) => {
            const c = teintesHex[e.teinte];
            const derniere = i === p.etapes.length - 1;
            const finDeLigneMd = i % 3 === 2;
            return (
              <li key={e.titre} className="relative flex min-h-14 gap-4 pb-8 md:block md:pb-0">
                {/* Pastille et liaison */}
                <div className="relative flex flex-col items-center md:mb-4 md:flex-row">
                  <m.span
                    aria-hidden
                    custom={{ i, c }}
                    variants={pastilleVariants}
                    className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border-2 text-base font-extrabold tabular"
                    style={{ backgroundColor: c.plein, borderColor: c.plein, color: c.surPlein }}
                  >
                    {i + 1}
                  </m.span>
                  {!derniere ? (
                    <span
                      aria-hidden
                      className={cn(
                        "relative flex flex-1 items-center justify-center md:-mr-6 md:h-10 xl:mr-0",
                        "w-10 md:w-auto",
                        finDeLigneMd ? "md:hidden xl:flex" : "",
                      )}
                    >
                      <m.span
                        custom={i}
                        variants={traitVariants}
                        className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 origin-top bg-night-line md:top-1/2 md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto md:translate-x-0 md:-translate-y-1/2 md:origin-left"
                      />
                      <ChevronDown className="relative size-4 bg-night text-on-night-2 md:hidden" />
                      <ChevronRight className="relative hidden size-4 bg-night text-on-night-2 md:block" />
                    </span>
                  ) : null}
                </div>
                {/* Texte de l'étape */}
                <div className="min-w-0 flex-1 pt-2 md:pt-0 md:pr-2 xl:pr-6">
                  <h3 className="text-lg leading-[1.3] font-bold text-white">{e.titre}</h3>
                  <p className="mt-2 text-meta text-on-night-2">
                    <span className="font-semibold text-white">{p.prefixeVous}</span> {e.vous}
                  </p>
                  <p className="mt-2 text-meta text-on-night-2">
                    <span className="font-semibold text-white">{p.prefixeProduit}</span> {e.produit}
                  </p>
                  {e.ia ? (
                    <div className="mt-3 inline-flex flex-col gap-1 rounded-[22px] border border-night-line px-3 py-1.5 text-meta">
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-1 font-semibold text-white">
                        <Sparkles aria-hidden className="size-4 shrink-0" style={{ color: VIOLET_CLAIR }} />
                        {e.ia.prepare}
                        <Bientot etat={e.ia.etat} surCouleur className="ml-0" />
                      </span>
                      <span className="text-on-night-2">{e.ia.valide}</span>
                    </div>
                  ) : null}
                </div>
              </li>
            );
          })}
        </m.ol>
      </div>
    </LazyMotion>
  );
}

