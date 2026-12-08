import type { Fait } from "@content/types";
import { cn } from "@/lib/utils";
import { FaitItem, ListeFaits } from "./Faits";
import { Scene } from "./Scene";
import { Section } from "./Section";

/**
 * Rangée « texte + capture » (§ 4.6). ≥ 1 280 px : texte colonnes 1 à 5, visuel 7 à 12 ;
 * reverse : visuel 1 à 6, texte 8 à 12. En dessous : texte d'abord, visuel ensuite.
 */
export function FeatureRow({
  id,
  fond,
  titre,
  lead,
  faits,
  aVenir,
  scene,
  sceneLarge = false,
  apres,
  visuel,
  reverse = false,
}: {
  id: string;
  fond: "B" | "C";
  titre: string;
  lead: string;
  faits: Fait[];
  aVenir?: Fait;
  scene?: string;
  /** Afficher la scène à ≥ 1 280 px (sinon omise à cette largeur pour tenir en un écran). */
  sceneLarge?: boolean;
  /** Bloc HTML posé après les faits (ex. la règle de Google en S8). */
  apres?: React.ReactNode;
  visuel: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <Section id={id} fond={fond}>
      <div className="grille items-center gap-y-12 md:gap-y-16">
        <div className={cn("col-span-4 md:col-span-8 xl:col-span-5", reverse ? "xl:col-start-8 xl:row-start-1" : "xl:col-start-1")}>
          <h2 id={`${id}-titre`} className="max-w-[20ch] text-h2 text-ink">
            {titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead">{lead}</p>
          <ListeFaits faits={faits} className="mt-8 md:grid md:grid-cols-2 md:gap-x-6 xl:flex" />
          {aVenir ? (
            <div className="mt-6 border-t border-line pt-6">
              <FaitItem as="div" fait={aVenir} />
            </div>
          ) : null}
          {apres}
          {scene ? <Scene texte={scene} fond={fond} className={cn("mt-8", !sceneLarge && "xl:hidden")} /> : null}
        </div>
        <div className={cn("col-span-4 md:col-span-8 xl:col-span-6", reverse ? "xl:col-start-1 xl:row-start-1" : "xl:col-start-7")}>
          {visuel}
        </div>
      </div>
    </Section>
  );
}
