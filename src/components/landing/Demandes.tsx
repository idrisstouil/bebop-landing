import { t } from "@/lib/contenu";
import { FluxAnime } from "./animations/FluxAnime";

const f = t.animations.flux;

/** Toutes vos demandes au même endroit : bande nuit à fine grille, avec l'animation 2. */
export function Demandes() {
  return (
    <section
      id="demandes"
      aria-labelledby="demandes-titre"
      className="sur-couleur fond-grille overflow-hidden bg-[#161b2b] px-page py-section text-white"
    >
      <div className="max-w-[40rem]">
        <h2 id="demandes-titre" className="text-h2 text-white">
          {f.titre}
        </h2>
        <p className="mt-4 text-lead text-on-night-2">{f.lead}</p>
      </div>
      <div className="mt-10 md:mt-12">
        <FluxAnime />
      </div>
    </section>
  );
}
