import { t } from "@/lib/contenu";
import { Bientot } from "./Bientot";
import { Icon } from "./Icon";
import { Section } from "./Section";

const c = t.confiance;

/** S11 : confiance, bande bleu nuit. Des faits vrais, sans label. */
export function Confiance() {
  return (
    <Section id="confiance" fond="N">
      <h2 id="confiance-titre" className="max-w-[20ch] text-h2 text-white">
        {c.titre}
      </h2>
      <ul className="mt-12 grid border-t border-shell-border md:grid-cols-2 md:gap-x-6 xl:grid-cols-3 xl:gap-x-8">
        {c.points.map((p) => (
          <li key={p.titre} className="border-b border-shell-border py-6">
            <Icon name={p.icone} className="size-5 text-white" />
            <h3 className="mt-3 text-label text-white">{p.titre}</h3>
            <p className="mt-1 max-w-[52ch] text-meta text-shell-muted [text-wrap:pretty]">{p.texte}</p>
            {p.suite ? (
              <p className="mt-2 text-meta text-shell-muted">
                {p.suite.texte}
                <Bientot etat={p.suite.etat} surNuit />
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
