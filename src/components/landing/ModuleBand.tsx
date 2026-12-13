import { ArrowDown, ArrowDownRight } from "lucide-react";
import { t } from "@/lib/contenu";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

const v = t.vedettes;

/** Bande des modules vedettes (S2) : chaque module avec sa couleur, et son nom. */
export function ModuleBand() {
  return (
    <section id="modules-vedettes" aria-labelledby="modules-vedettes-titre" className="bg-surface py-section">
      <div className="px-page">
        <h2 id="modules-vedettes-titre" className="max-w-[20ch] text-h2 text-ink">
          {v.titre}
        </h2>
      </div>
      <div className="mt-8 md:px-page">
        <ul className="fondu-bord flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-1 pb-4 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pt-0 md:pb-0 md:[mask-image:none] xl:grid-cols-4 xl:gap-6">
          {v.pastilles.map((p) => {
            const marque = p.teinte === "marque";
            const c = marque ? null : teintes[p.teinte as Exclude<typeof p.teinte, "marque">];
            return (
              <li key={p.href} className="w-[240px] shrink-0 snap-start md:w-auto">
                <a
                  href={p.href}
                  className={cn(
                    "group relative flex h-full min-h-[168px] flex-col rounded-feature border p-5 shadow-card transition-[box-shadow,border-color] duration-150 hover:shadow-raised md:min-h-[140px] xl:min-h-[168px]",
                    marque ? "border-brand bg-brand hover:border-primary-hover" : "border-line bg-surface hover:border-line-strong",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn("flex size-11 items-center justify-center rounded-card", marque ? "bg-white" : c!.pastel)}
                  >
                    <Icon name={p.icone} className={cn("size-6", marque ? "text-brand-text" : c!.texte)} />
                  </span>
                  <h3 className={cn("mt-4 text-h3", marque ? "text-white" : "text-ink")}>{p.nom}</h3>
                  <p className={cn("mt-2 pr-8 text-meta", marque ? "text-on-brand-2" : "text-ink-2")}>{p.texte}</p>
                  <ArrowDownRight
                    aria-hidden
                    className={cn(
                      "absolute right-4 bottom-4 size-5 transition-colors duration-150",
                      marque ? "text-on-brand-2 group-hover:text-white" : "text-ink-2 group-hover:text-brand-text",
                    )}
                  />
                </a>
              </li>
            );
          })}
          <li aria-hidden className="w-px shrink-0 md:hidden" />
        </ul>
      </div>
      <p className="mt-6 px-page">
        <a
          href="#modules"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2"
        >
          {v.lienTous}
          <ArrowDown aria-hidden className="size-5" />
        </a>
      </p>
    </section>
  );
}
