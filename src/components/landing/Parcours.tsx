import { t } from "@/lib/contenu";
import { Parcours360 } from "./Parcours360";
import { Section } from "./Section";
import { StatusPill } from "./StatusPill";

const p = t.parcours;

/** S3 : le 360, bande nuit. */
export function Parcours() {
  return (
    <Section id="parcours" fond="N">
      <h2 id="parcours-titre" className="max-w-[20ch] text-h2 text-white">
        {p.titre}
      </h2>
      <p className="mt-4 max-w-[52ch] text-lead text-on-night-2">{p.lead}</p>
      <div className="mt-10">
        <Parcours360 />
      </div>
      <div className="mt-10 flex flex-col gap-4 border-t border-night-line pt-6 text-meta xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <StatusPill variant="ok" label={p.legendeFait} />
          <StatusPill variant="validate" label={p.legendeValider} />
        </div>
        <p className="text-on-night-2">{p.final}</p>
      </div>
    </Section>
  );
}
