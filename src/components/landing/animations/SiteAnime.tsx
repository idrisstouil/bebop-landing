"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MousePointer2, Star } from "lucide-react";
import { tl } from "@/lib/contenu-leads";
import { cn } from "@/lib/utils";
import { BoutonLecture } from "./BoutonLecture";
import { useLecture } from "./useLecture";

/*
 * Animation 3 (/leads) : le site de l'artisan se construit bloc par bloc, un curseur remplit le formulaire
 * et clique sur « Envoyer », puis une carte « Nouvelle demande » s'envole et se pose dans la première
 * colonne d'un mini tableau Beabop. En boucle. Seuls transform et opacity sont animés.
 */

const s = tl.animations.site;

// Étapes : 1 en-tête, 2 photo, 3 avis, 4 bouton, 5 formulaire, 6-11 curseur et champs, 12 curseur sur Envoyer,
// 13 clic, 14 carte posée sur le formulaire, 15 carte en vol, 16 carte arrivée, 17 fondu avant de recommencer.
const FIN = 16;
const DELAIS = [500, 380, 380, 380, 380, 420, 650, 450, 420, 450, 420, 450, 550, 380, 260, 120, 820, 2600, 520];

type Pos = { x: number; y: number; l?: number };

function relatif(el: Element | null, base: Element | null, fx = 0.5, fy = 0.5): Pos | null {
  if (!el || !base) return null;
  const a = el.getBoundingClientRect();
  const b = base.getBoundingClientRect();
  return { x: a.left - b.left + a.width * fx, y: a.top - b.top + a.height * fy, l: a.width };
}

export function SiteAnime() {
  const { ref, joue, reduit, pause, basculer, evenements } = useLecture<HTMLDivElement>();
  const [etape, setEtape] = useState(FIN);
  const champs = useRef<(HTMLSpanElement | null)[]>([]);
  const envoyer = useRef<HTMLSpanElement>(null);
  const place = useRef<HTMLDivElement>(null);
  const [curseur, setCurseur] = useState<Pos | null>(null);
  const [vol, setVol] = useState<{ de: Pos; a: Pos } | null>(null);

  // Déroulé : chaque étape attend son délai. Au départ (et sans mouvement), l'état final est affiché.
  useEffect(() => {
    if (!joue) return;
    const m = window.setTimeout(() => setEtape((e) => (e >= 17 ? 0 : e + 1)), DELAIS[Math.min(etape + 1, DELAIS.length - 1)]);
    return () => window.clearTimeout(m);
  }, [joue, etape]);

  // Positions du curseur et de la carte, mesurées seulement quand l'étape change.
  useLayoutEffect(() => {
    const base = ref.current;
    if (etape >= 6 && etape <= 11) setCurseur(relatif(champs.current[Math.floor((etape - 6) / 2)], base, 0.75, 0.6));
    else if (etape === 12 || etape === 13) setCurseur(relatif(envoyer.current, base, 0.6, 0.6));
    else setCurseur(null);
    if (etape === 14) {
      const de = relatif(envoyer.current, base, 0, 0);
      const a = relatif(place.current, base, 0, 0);
      if (de && a) setVol({ de: { x: de.x - (a.l ?? 0) / 2, y: de.y - 58 }, a });
    }
    if (etape < 14 || etape > 15) setVol(null);
  }, [etape, ref]);

  const vu = (n: number) => etape >= n && etape < 17;
  const rempli = (i: number) => etape >= 7 + i * 2 && etape < 17;
  const arrivee = etape >= 16 && etape < 17;
  const bloc = (n: number) => cn("transition-[opacity,transform] duration-500 ease-out", vu(n) ? "opacity-100" : "translate-y-2 opacity-0");

  return (
    <div ref={ref} {...evenements} className="relative">
      <p className="sr-only">{s.equivalent}</p>
      <div aria-hidden className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center">
        {/* Le site, dans un cadre de navigateur. */}
        <div className="overflow-hidden rounded-frame border border-line bg-surface text-ink shadow-device-h">
          <div className="flex h-9 items-center gap-1.5 border-b border-line bg-bg px-3">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="mx-auto rounded-full bg-surface px-3 py-0.5 text-[0.6875rem] text-ink-2">{s.adresse}</span>
          </div>
          <div className="flex flex-col gap-3 p-3.5 md:p-4">
            <div className={cn("flex items-center gap-2", bloc(1))}>
              <span className="flex size-7 items-center justify-center rounded-control bg-sapin text-[0.6875rem] font-extrabold text-white">MD</span>
              <span className="text-[0.8125rem] font-extrabold">{s.artisan}</span>
              <span className="ml-auto rounded-full border border-line px-2.5 py-1 text-[0.6875rem] font-semibold tabular">04 00 00 00 00</span>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] gap-3">
              <div className="flex flex-col gap-2.5">
                <p className={cn("text-[0.9375rem] leading-tight font-extrabold", bloc(1))}>{s.accroche}</p>
                <div className={cn("rounded-control bg-bg px-2.5 py-2", bloc(3))}>
                  <span className="flex gap-0.5 text-soleil">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-3 fill-current" />
                    ))}
                  </span>
                  <span className="mt-1 block text-[0.6875rem] leading-snug text-ink-2">{s.avis}</span>
                </div>
                <span className={cn("self-start rounded-full bg-sapin px-3 py-1.5 text-[0.75rem] font-bold text-white", bloc(4))}>{s.bouton}</span>
              </div>
              {/* Photo de réalisation, dessinée : façade et fenêtres neuves. */}
              <div className={cn("flex flex-col gap-1", bloc(2))}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-control bg-[linear-gradient(180deg,#cfe6fb,#eaf3fb)]">
                  <div className="absolute inset-x-[10%] top-[28%] bottom-0 rounded-t-[4px] bg-[#efe3cf]">
                    <div className="absolute inset-x-0 -top-[14%] h-[16%] bg-[#b4553a] [clip-path:polygon(4%_100%,50%_0,96%_100%)]" />
                    <div className="absolute top-[18%] left-[12%] grid h-[34%] w-[30%] grid-cols-2 gap-[3px] rounded-[2px] border-[3px] border-white bg-white">
                      <span className="bg-[#9cc7ec]" />
                      <span className="bg-[#9cc7ec]" />
                    </div>
                    <div className="absolute top-[18%] right-[12%] grid h-[34%] w-[30%] grid-cols-2 gap-[3px] rounded-[2px] border-[3px] border-white bg-white">
                      <span className="bg-[#9cc7ec]" />
                      <span className="bg-[#9cc7ec]" />
                    </div>
                    <div className="absolute bottom-0 left-1/2 h-[36%] w-[20%] -translate-x-1/2 rounded-t-[2px] bg-[#5b6b82]" />
                  </div>
                </div>
                <span className="text-[0.625rem] text-ink-2">{s.realisation}</span>
              </div>
            </div>
            <div className={cn("grid gap-2 rounded-card border border-line p-2.5 sm:grid-cols-[repeat(3,minmax(0,1fr))_auto] sm:items-end", bloc(5))}>
              {s.champs.map((c, i) => (
                <span key={c.label} className="flex flex-col gap-0.5">
                  <span className="text-[0.625rem] font-semibold text-ink-2">{c.label}</span>
                  <span
                    ref={(el) => {
                      champs.current[i] = el;
                    }}
                    className="flex h-7 items-center overflow-hidden rounded-[6px] border border-line-strong px-2 text-[0.6875rem] whitespace-nowrap"
                  >
                    <span className={cn("transition-opacity duration-300", rempli(i) ? "opacity-100" : "opacity-0")}>{c.valeur}</span>
                  </span>
                </span>
              ))}
              <span
                ref={envoyer}
                className={cn(
                  "flex h-7 items-center justify-center rounded-full bg-sapin px-3 text-[0.6875rem] font-bold text-white transition-transform duration-150",
                  etape === 13 && "scale-90",
                )}
              >
                {s.envoyer}
              </span>
            </div>
          </div>
        </div>

        {/* Le mini tableau Beabop. */}
        <div className="overflow-hidden rounded-frame border border-line bg-surface text-ink shadow-device-h">
          <div className="flex h-9 items-center gap-2 border-b border-line px-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/brand/beabop-symbole.svg" alt="" width={15} height={16} className="h-4 w-auto" />
            <span className="text-[0.75rem] font-bold">{tl.animations.tri.arrivee}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 bg-bg p-2.5">
            {[s.colonne, ...s.colonnesSuivantes].map((nomCol, i) => (
              <div key={nomCol} className="min-w-0">
                <p className="flex items-center gap-1 text-[0.625rem] leading-tight font-bold">
                  <span className={cn("size-2 shrink-0 rounded-full", ["bg-ciel", "bg-bleuet", "bg-violet"][i])} />
                  <span className="truncate">{nomCol}</span>
                  <span className="ml-auto tabular">{i === 0 ? 1 + (arrivee ? 1 : 0) : 1}</span>
                </p>
                <div className="mt-1.5 flex flex-col gap-1.5">
                  {i === 0 ? (
                    <div ref={place} className={cn("transition-opacity duration-200", arrivee ? "opacity-100" : "opacity-0")}>
                      <MiniCarte client={s.carte.client} travaux={s.carte.travaux} nouvelle />
                    </div>
                  ) : null}
                  <MiniCarte {...(i === 0 ? s.existantes[0] : i === 1 ? { client: "Mme Roux", travaux: "PAC air-eau" } : { client: "M. Blanc", travaux: "4 fenêtres alu" })} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* La carte « Nouvelle demande » en vol, du formulaire vers la première colonne. */}
      {vol ? (
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-10"
          style={{
            width: vol.a.l,
            transform: etape >= 15 ? `translate(${vol.a.x}px, ${vol.a.y}px)` : `translate(${vol.de.x}px, ${vol.de.y}px) scale(1.05)`,
            transition: etape >= 15 ? "transform 780ms cubic-bezier(0.22, 1, 0.36, 1)" : "none",
          }}
        >
          <div className="rotate-2 rounded-card shadow-overlay">
            <MiniCarte client={s.carte.client} travaux={s.carte.travaux} nouvelle />
          </div>
        </div>
      ) : null}

      {curseur ? (
        <MousePointer2
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 z-20 size-5 fill-ink text-white drop-shadow"
          style={{ transform: `translate(${curseur.x}px, ${curseur.y}px)`, transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)" }}
        />
      ) : null}

      {!reduit ? (
        <div className="mt-4 flex justify-end">
          <BoutonLecture pause={pause} basculer={basculer} />
        </div>
      ) : null}
    </div>
  );
}

function MiniCarte({ client, travaux, nouvelle = false }: { client: string; travaux: string; nouvelle?: boolean }) {
  return (
    <div className={cn("rounded-[8px] border bg-surface px-1.5 py-1.5", nouvelle ? "border-ciel" : "border-line")}>
      <p className="truncate text-[0.625rem] leading-tight font-bold">{client}</p>
      <p className="truncate text-[0.5625rem] leading-tight text-ink-2">{travaux}</p>
    </div>
  );
}
