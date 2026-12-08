import { ArrowDown, ArrowDownRight } from "lucide-react";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";
import { Bientot } from "./Bientot";
import { Icon } from "./Icon";

const v = t.vedettes;

/** Bande des modules vedettes (S2), rattachée au héros par un filet haut. */
export function ModuleBand() {
  return (
    <section id="modules-vedettes" aria-labelledby="modules-vedettes-titre" className="border-t border-line bg-paper py-section">
      <div className="px-page">
        <h2 id="modules-vedettes-titre" className="max-w-[20ch] text-h2 text-ink">
          {v.titre}
        </h2>
      </div>
      <div className="mt-8 md:px-page">
        <ul className="fondu-bord flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-1 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 md:[mask-image:none] xl:gap-6">
          {v.pastilles.map((p) => (
            <li key={p.href} className="w-[240px] shrink-0 snap-start md:w-auto">
              <a
                href={p.href}
                className={cn(
                  "group relative flex h-full min-h-[168px] flex-col rounded-[2px] border p-5 transition-colors duration-150 hover:border-ink",
                  p.accent ? "border-brand bg-accent" : "border-line bg-paper",
                )}
              >
                <span
                  aria-hidden
                  className={cn("flex size-10 items-center justify-center rounded-[2px]", p.accent ? "bg-brand" : "bg-accent")}
                >
                  <Icon name={p.icone} className={cn("size-6", p.accent ? "text-white" : "text-brand-text")} />
                </span>
                <h3 className="mt-4 text-h3 text-ink">
                  {p.nom}
                  <Bientot etat={p.etat} />
                </h3>
                <p className="mt-2 pr-8 text-meta text-ink-2">{p.texte}</p>
                <ArrowDownRight
                  aria-hidden
                  className="absolute right-4 bottom-4 size-5 text-ink-2 transition-colors duration-150 group-hover:text-brand-text"
                />
              </a>
            </li>
          ))}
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
