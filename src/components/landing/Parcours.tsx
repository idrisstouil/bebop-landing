import { t } from "@/lib/contenu";
import { Parcours360 } from "./Parcours360";
import { Section } from "./Section";
import { StatusSquare } from "./StatusSquare";

const p = t.parcours;

/** S3 : le 360, bande bleu nuit. */
export function Parcours() {
  return (
    <Section id="parcours" fond="N">
      <h2 id="parcours-titre" className="max-w-[20ch] text-h2 text-white">
        {p.titre}
      </h2>
      <p className="mt-4 max-w-[52ch] text-lead text-shell-muted">{p.lead}</p>
      <div className="mt-10">
        <Parcours360 />
      </div>
      <div className="mt-10 flex flex-col gap-4 border-t border-shell-border pt-6 text-meta xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <StatusSquare variant="ok" label={p.legendeFait} surNuit />
          <StatusSquare variant="validate" label={p.legendeValider} surNuit />
        </div>
        <p className="text-shell-muted">{p.final}</p>
      </div>
    </Section>
  );
}
