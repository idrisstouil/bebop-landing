import { t } from "@/lib/contenu";
import { Icon } from "./Icon";
import { Section } from "./Section";

const c = t.confiance;

/** S11 : confiance, bande nuit. Des faits vrais, sans label. */
export function Confiance() {
  return (
    <Section id="confiance" fond="N">
      <h2 id="confiance-titre" className="max-w-[20ch] text-h2 text-white">
        {c.titre}
      </h2>
      <ul className="mt-12 grid border-t border-night-line md:grid-cols-2 md:gap-x-6 xl:grid-cols-3 xl:gap-x-8">
        {c.points.map((p) => (
          <li key={p.titre} className="flex gap-4 border-b border-night-line py-6">
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-full border border-night-line">
              <Icon name={p.icone} className="size-5 text-white" />
            </span>
            <div className="min-w-0 pt-1">
              <h3 className="text-label text-white">{p.titre}</h3>
              <p className="mt-1 max-w-[52ch] text-meta text-on-night-2 [text-wrap:pretty]">{p.texte}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
