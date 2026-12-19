import { Check } from "lucide-react";
import { t } from "@/lib/contenu";
import { appLiens, config } from "@content/config";
import { formulaires } from "@content/formulaires";
import { Formulaire } from "@/components/formulaires/Formulaire";
import { Button } from "@/components/ui/button";
import { Section } from "./Section";

const d = t.demo;

/** S15 : appel final et formulaire, bande bleu outremer pleine largeur ; seule la carte est arrondie. */
export function DemoSection() {
  return (
    <Section id="demo" fond="H">
      <div className="grille items-start gap-y-10">
        <div className="col-span-4 md:col-span-8 xl:col-span-4">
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
          {config.urlAppli ? (
            <div className="mt-10 border-t border-white/25 pt-8">
              <p className="text-label text-white">{d.compte.titre}</p>
              <Button asChild size="lg" variant="inverse" className="mt-4">
                <a href={appLiens.creerCompte}>{t.nav.creerCompte}</a>
              </Button>
              <p className="mt-3 text-meta text-on-brand-2">{t.nav.creerCompteAppui}</p>
              <p className="mt-2 text-meta text-on-brand-2">
                {d.compte.deja}{" "}
                <a href={appLiens.connexion} className="inline-flex min-h-11 items-center font-semibold text-white underline underline-offset-[3px]">
                  {t.nav.seConnecter}
                </a>
              </p>
            </div>
          ) : null}
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-7 xl:col-start-6">
          <Formulaire def={formulaires.demo} colonnes={2} />
        </div>
      </div>
    </Section>
  );
}
