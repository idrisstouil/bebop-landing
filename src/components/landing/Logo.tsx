import { config } from "@content/config";
import { cn } from "@/lib/utils";

// Logo horizontal fourni (D123) : 408 × 90,57, affiché à 28 px de haut. Version blanche sur fond bleu ou foncé.
const RATIO = 408.04 / 90.57;

/** Logo Beabop en image (jamais retapé), alt = config.nom. */
export function Logo({ blanc = false, hauteur = 28, className }: { blanc?: boolean; hauteur?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG vectoriel, aucune optimisation à faire
    <img
      src={blanc ? "/assets/brand/beabop-logo-horizontal-blanc.svg" : "/assets/brand/beabop-logo-horizontal.svg"}
      alt={config.nom}
      width={Math.round(hauteur * RATIO)}
      height={hauteur}
      className={cn("block h-auto", className)}
      style={{ height: hauteur, width: "auto" }}
    />
  );
}
