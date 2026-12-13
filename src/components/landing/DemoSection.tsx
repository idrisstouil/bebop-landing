import { Check } from "lucide-react";
import { t } from "@/lib/contenu";
import { DemoForm } from "./DemoForm";
import { Section } from "./Section";

const d = t.demo;

/** S15 : appel final et formulaire, bande bleu outremer pleine largeur ; seule la carte est arrondie. */
export function DemoSection() {
  return (
    <Section id="demo" fond="H">
      <div className="grille items-center gap-y-10">
        <div className="col-span-4 md:col-span-8 xl:col-span-6">
          <h2 id="demo-titre" className="max-w-[14ch] text-display text-white">
            {d.titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-on-brand-2">{d.lead}</p>
          <ul className="mt-8 flex flex-col gap-3">
            {d.points.map((x) => (
              <li key={x} className="flex items-start gap-3 text-meta text-white">
                <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:col-start-8">
          <div className="max-w-[28rem] md:mx-0 xl:ml-auto">
            <DemoForm />
          </div>
        </div>
      </div>
    </Section>
  );
}
