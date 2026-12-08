import { MessageSquare, Sparkles } from "lucide-react";
import { t } from "@/lib/contenu";
import { Bientot } from "./Bientot";
import { ListeFaits } from "./Faits";
import { Section } from "./Section";
import { StatusSquare } from "./StatusSquare";

const a = t.assistant;
const c = a.conversation;

function MessageVous({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto max-w-[80%] rounded-[2px] bg-muted px-4 py-3 text-meta text-ink">
      <p className="font-semibold">{c.vous}</p>
      <p className="mt-1">{children}</p>
    </div>
  );
}

function MessageAssistant({ children }: { children: React.ReactNode }) {
  return (
    <div className="mr-auto max-w-[92%] rounded-[2px] border border-line bg-paper px-4 py-3 text-meta text-ink">
      <p className="font-semibold">{c.assistant}</p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** S4 : l'assistant IA relié par MCP. Conversation en HTML, sans animation. */
export function Assistant() {
  const conversation = (
    <figure>
      <div className="rounded-[2px] border border-ink bg-paper">
        <div className="flex h-12 items-center gap-2 border-b border-line px-4 text-meta">
          <Sparkles aria-hidden className="size-4 text-ink" />
          <span className="font-semibold text-ink">{c.enTete}</span>
          <span className="text-ink-2">{c.relie}</span>
        </div>
        <div className="flex flex-col gap-3 p-4 tabular md:p-6">
          <MessageVous>{c.q1}</MessageVous>
          <MessageAssistant>
            <p>{c.r1Poses}</p>
            <ul className="mt-1 list-disc pl-5 text-ink-2 marker:text-ink-2">
              {c.poses.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mt-3">{c.r1Devis}</p>
            <ul className="mt-1 list-disc pl-5 text-ink-2 marker:text-ink-2">
              {c.devis.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </MessageAssistant>
          <MessageVous>{c.q2}</MessageVous>
          <MessageAssistant>
            <p>{c.r2}</p>
            <div className="mt-3 rounded-[2px] border border-brand bg-accent px-3 py-2.5">
              <StatusSquare variant="validate" label={c.brouillonTitre} />
              <p className="mt-1 text-ink-2">{c.brouillonTexte}</p>
            </div>
          </MessageAssistant>
        </div>
      </div>
      <figcaption className="mt-3 text-meta text-ink-2">{c.legende}</figcaption>
    </figure>
  );

  const exemples = (
    <div>
      <h3 className="text-label text-ink">{a.exemplesTitre}</h3>
      <ul className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-1">
        {a.exemples.map((x) => (
          <li key={x} className="flex items-start gap-2 rounded-[2px] border border-line px-3 py-2.5 text-meta font-semibold text-ink">
            <MessageSquare aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-2" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Section id="assistant" fond="C">
      <div className="grille gap-y-12 xl:grid-rows-[auto_1fr]">
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:row-start-1">
          <h2 id="assistant-titre" className="max-w-[20ch] text-h2 text-ink">
            {a.titre}
            <Bientot etat={a.titreEtat} />
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead">{a.lead}</p>
          <ListeFaits faits={a.faits} className="mt-8 md:grid md:grid-cols-3 md:gap-x-6 xl:flex" />
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-6 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:self-center">
          {conversation}
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:row-start-2">{exemples}</div>
      </div>
    </Section>
  );
}
