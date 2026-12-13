import { ArrowRight, ShieldCheck } from "lucide-react";
import { t } from "@/lib/contenu";
import { Button } from "@/components/ui/button";
import { Appareils } from "./DeviceFrame";

const h = t.hero;
const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

/**
 * Héros (S1), bande pleine bleu outremer. L'entrée se fait une fois au chargement, en CSS : le HTML est
 * déjà dans l'état final, rien ne bouge avec prefers-reduced-motion, et le contenu reste visible sans JS.
 */
export function Hero() {
  return (
    <section
      id="accueil"
      aria-labelledby="accueil-titre"
      className="sur-couleur overflow-hidden bg-brand px-page pt-[var(--hero-top)] text-white md:pb-24 xl:flex xl:min-h-[max(640px,min(100svh-64px,900px))] xl:items-center xl:py-16"
    >
      <div className="grille w-full items-center gap-y-12 md:gap-y-16">
        <div className="col-span-4 md:col-span-8 xl:col-span-5">
          <h1 id="accueil-titre" className="entree-texte max-w-[14ch] text-display text-white md:text-[3rem] xl:text-[4rem]" style={i(0)}>
            {h.titre}
          </h1>
          <p className="entree-texte mt-4 max-w-[52ch] text-lead text-on-brand-2" style={i(1)}>
            {h.sousTitre}
          </p>
          <p className="entree-texte mt-6 flex items-start gap-3 text-label text-white" style={i(2)}>
            <ShieldCheck aria-hidden className="mt-px size-5 shrink-0 text-white" />
            <span>{h.fait}</span>
          </p>
          <div className="entree-texte mt-8 flex flex-col gap-3 md:flex-row" style={i(3)}>
            <Button asChild size="lg" variant="inverse">
              <a href="#demo">
                {h.boutonPrincipal}
                <ArrowRight aria-hidden className="transition-transform duration-150 group-hover/bouton:translate-x-0.5" />
              </a>
            </Button>
            <Button asChild size="lg" variant="contour-clair">
              <a href="#parcours">{h.boutonSecondaire}</a>
            </Button>
          </div>
          <p className="entree-texte mt-4 text-meta text-on-brand-2" style={i(4)}>
            {h.appui}
          </p>
        </div>
        <div className="col-span-4 -mb-px h-[400px] overflow-hidden md:col-span-8 md:h-auto md:overflow-visible xl:col-span-7">
          <Appareils
            animer
            surH
            navigateur={h.navigateur}
            telephone={h.telephone}
            telephoneMobile={240}
            priorite="les-deux"
            navigateurSizes="(min-width: 1280px) 680px, (min-width: 768px) 90vw, 1px"
          />
        </div>
      </div>
    </section>
  );
}
