import { config } from "@content/config";
import { t } from "@/lib/contenu";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bientot } from "./Bientot";
import { Section } from "./Section";

const f = t.faq;

/** S14 : FAQ, accordéon à ouverture multiple. */
export function Faq() {
  return (
    <Section id="faq" fond="C">
      <div className="grille gap-y-8">
        <div className="col-span-4 md:col-span-8 xl:col-span-4">
          <h2 id="faq-titre" className="max-w-[20ch] text-h2 text-ink">
            {f.titre}
          </h2>
          <p className="mt-4 text-meta text-ink-2">
            {f.autre}{" "}
            <a href="#demo" className="inline-flex min-h-11 items-center font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
              {f.autreLien}
            </a>
          </p>
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-8">
          <Accordion type="multiple" className="overflow-hidden rounded-feature border border-line bg-surface shadow-card">
            {f.questions.map((q, i) => (
              <AccordionItem key={q.question} value={`q${i}`}>
                <AccordionTrigger>{q.question}</AccordionTrigger>
                <AccordionContent>
                  {q.reponse}
                  <Bientot etat={q.etat} />
                  {q.suite && config.afficherBientot ? (
                    <>
                      {" "}
                      {q.suite.texte}
                      <Bientot etat={q.suite.etat} />
                    </>
                  ) : null}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </Section>
  );
}
