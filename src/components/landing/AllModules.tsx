import { Check, Clock } from "lucide-react";
import { config } from "@content/config";
import { etatModule, fonctionsTriees, groupes, modules } from "@content/modules";
import type { Fonction, Module } from "@content/types";
import { t } from "@/lib/contenu";
import { typo } from "@/lib/typo";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Bientot } from "./Bientot";
import { Icon } from "./Icon";
import { Repliable } from "./Repliable";
import { Section } from "./Section";

const m = t.modules;
const VISIBLES = 3;

function LigneFonction({ f }: { f: Fonction }) {
  const dispo = f.etat === "v1";
  return (
    <li className="flex gap-2 text-meta text-ink">
      {dispo ? (
        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-done-text" />
      ) : (
        <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-2" />
      )}
      <span className="min-w-0 [text-wrap:pretty]">
        <span className="sr-only">{dispo ? m.disponible : m.aVenir} </span>
        {typo(f.texte)}
        <Bientot etat={f.etat} />
      </span>
    </li>
  );
}

function CarteModule({ module }: { module: Module }) {
  const fonctions = fonctionsTriees(module);
  const premieres = fonctions.slice(0, VISIBLES);
  const suite = fonctions.slice(VISIBLES);
  return (
    <Card className="flex flex-col p-5 md:p-6">
      <div className="flex items-start gap-4">
        <span aria-hidden className={cn("flex size-11 shrink-0 items-center justify-center rounded-card", teintes[module.teinte].pastel)}>
          <Icon name={module.icone} className={cn("size-6", teintes[module.teinte].texte)} />
        </span>
        <h4 className="pt-2 text-h3 text-ink">
          {typo(module.nom)}
          <Bientot etat={etatModule(module)} />
        </h4>
      </div>
      <p className="mt-3 text-meta text-ink-2 [text-wrap:pretty]">{typo(module.benefice)}</p>
      <ul className="mt-4 flex flex-col gap-2 border-t border-line pt-4">
        {premieres.map((f) => (
          <LigneFonction key={f.texte} f={f} />
        ))}
      </ul>
      {suite.length > 0 ? (
        <Repliable voir={m.voirAutres(suite.length)} masquer={m.masquer}>
          <ul className="flex flex-col gap-2 pt-2">
            {suite.map((f) => (
              <LigneFonction key={f.texte} f={f} />
            ))}
          </ul>
        </Repliable>
      ) : null}
    </Card>
  );
}

/** S9 : les 15 modules en 5 groupes. */
export function AllModules() {
  return (
    <Section id="modules" fond="C">
      <h2 id="modules-titre" className="max-w-[20ch] text-h2 text-ink">
        {m.titre}
      </h2>
      <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{m.lead}</p>
      <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-meta text-ink">
        <li className="flex items-center gap-2">
          <Check aria-hidden className="size-4 text-done-text" />
          {m.legendeDisponible}
        </li>
        {config.afficherBientot ? (
          <li className="flex items-center">
            <Bientot etat="bientot" className="ml-0" />
            <span className="ml-2">{m.legendeBientot}</span>
          </li>
        ) : null}
      </ul>
      {groupes.map((g) => {
        const liste = modules.filter((x) => x.groupe === g);
        if (liste.length === 0) return null;
        return (
          <div key={g} className="mt-12">
            <h3 className={cn("text-h3 text-ink")}>{typo(g)}</h3>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
              {liste.map((x) => (
                <CarteModule key={x.id} module={x} />
              ))}
            </div>
          </div>
        );
      })}
    </Section>
  );
}
