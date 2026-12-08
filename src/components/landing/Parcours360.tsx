"use client";

import { useEffect, useRef, useState } from "react";
import { LazyMotion, m, type Variants } from "motion/react";
import { ChevronDown, ChevronRight, Sparkles } from "lucide-react";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";
import { Bientot } from "./Bientot";
import { StatusSquare } from "./StatusSquare";

const p = t.parcours;
const PAS = 0.12; // 120 ms par étape
const VERT = "#008351"; // --success
const chargerFonctions = () => import("./motion-features").then((r) => r.default);
const VERT_VIDE = "rgba(0, 131, 81, 0)";

// Le rendu serveur et le rendu sans JS montrent l'état final : les 6 cases remplies.
const caseVariants: Variants = {
  vide: { backgroundColor: VERT_VIDE },
  plein: (i: number) => ({ backgroundColor: VERT, transition: { delay: i * 2 * PAS, duration: PAS, ease: "linear" } }),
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
            const derniere = i === p.etapes.length - 1;
            const finDeLigneMd = i % 3 === 2;
            return (
              <li key={e.titre} className="relative flex gap-4 pb-8 md:block md:pb-0">
                {/* Case et liaison */}
                <div className="relative flex flex-col items-center md:mb-4 md:flex-row">
                  <m.span
                    aria-hidden
                    custom={i}
                    variants={caseVariants}
                    className="relative z-10 block size-[18px] shrink-0 border-2 border-white"
                    style={{ backgroundColor: VERT }}
                  />
                  {!derniere ? (
                    <span
                      aria-hidden
                      className={cn(
                        "relative flex flex-1 items-center justify-center md:-mr-6 md:h-[18px] xl:mr-0",
                        "w-[18px] md:w-auto",
                        finDeLigneMd ? "md:hidden xl:flex" : "",
                      )}
                    >
                      <m.span
                        custom={i}
                        variants={traitVariants}
                        className="absolute top-0 bottom-0 left-1/2 w-0.5 -translate-x-1/2 origin-top bg-shell-border md:top-1/2 md:right-0 md:bottom-auto md:left-0 md:h-0.5 md:w-auto md:translate-x-0 md:-translate-y-1/2 md:origin-left"
                      />
                      <ChevronDown className="relative size-4 bg-shell text-shell-muted md:hidden" />
                      <ChevronRight className="relative hidden size-4 bg-shell text-shell-muted md:block" />
                    </span>
                  ) : null}
                </div>
                {/* Texte de l'étape */}
                <div className="min-w-0 flex-1 md:pr-2 xl:pr-6">
                  <p className="text-meta text-shell-muted">
                    {p.etapeLabel} {i + 1}
                  </p>
                  <h3 className="mt-1 text-lg leading-[1.3] font-semibold text-white">{e.titre}</h3>
                  <p className="mt-2 text-meta text-shell-muted">
                    <span className="font-semibold text-white">{p.prefixeVous}</span> {e.vous}
                  </p>
                  <p className="mt-2 text-meta text-shell-muted">
                    <span className="font-semibold text-white">{p.prefixeProduit}</span> {e.produit}
                  </p>
                  {e.ia ? (
                    <div className="mt-3 inline-flex flex-col gap-1.5 rounded-[2px] border border-shell-border px-2.5 py-1.5 text-meta">
                      <span className="flex flex-wrap items-center gap-x-2 font-semibold text-white">
                        <Sparkles aria-hidden className="size-4 shrink-0" />
                        {e.ia.prepare}
                        <Bientot etat={e.ia.etat} surNuit className="ml-0" />
                      </span>
                      <span className="flex items-center gap-2 text-shell-muted">
                        <StatusSquare variant="validate" surNuit />
                        {e.ia.valide}
                      </span>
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
