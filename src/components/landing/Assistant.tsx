import { Info, MessageSquare, Sparkles } from "lucide-react";
import { t } from "@/lib/contenu";
import { LienService } from "./LienService";
import { captureExiste } from "@/lib/captures";
import { cn } from "@/lib/utils";
import { Appareils } from "./DeviceFrame";
import { ListeFaits } from "./Faits";
import { Section } from "./Section";
import { StatusPill } from "./StatusPill";

const a = t.assistant;
const c = a.conversation;

function MessageVous({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto max-w-[80%]">
      <p className="mb-1 text-right text-meta font-semibold text-ink-2">{c.vous}</p>
      <div className="rounded-2xl rounded-tr-md bg-brand px-3.5 py-2.5 text-meta text-white">{children}</div>
    </div>
  );
}

function MessageAssistant({ children }: { children: React.ReactNode }) {
  return (
    <div className="mr-auto max-w-[92%]">
      <p className="mb-1 text-meta font-semibold text-ink-2">{c.assistant}</p>
      <div className="rounded-2xl rounded-tl-md border border-line bg-surface px-3.5 py-2.5 text-meta text-ink shadow-card">
        {children}
      </div>
    </div>
  );
}

/** Conversation en HTML : remplaçant tant que les captures de l'assistant manquent (§ 5, S4). */
function Conversation() {
  return (
    <figure>
      <div className="overflow-hidden rounded-feature border border-line bg-surface shadow-device">
        <div className="flex h-[52px] items-center gap-2 border-b border-line px-4 text-meta">
          <Sparkles aria-hidden className="size-4 shrink-0 text-violet-text" />
          <span className="font-bold text-ink">{c.enTete}</span>
          <span className="truncate text-ink-2">{c.relie}</span>
        </div>
        <div className="flex flex-col gap-4 p-4 tabular md:p-6">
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
            <div className="mt-3 rounded-card bg-surface p-3 ring-2 ring-brand ring-inset">
              <StatusPill variant="validate" label={c.carteEtat} />
              <p className="mt-2 font-semibold text-ink">{c.carteTitre}</p>
              <p className="mt-0.5 text-ink-2">{c.carteTexte}</p>
            </div>
            <p className="mt-3">{c.r2Fin}</p>
          </MessageAssistant>
        </div>
      </div>
      <figcaption className="mt-3 text-meta text-ink-2">{c.legende}</figcaption>
    </figure>
  );
}

/** S4 : l'assistant IA, dans l'appli et relié par MCP. Bande pastel violette, sans animation. */
export function Assistant() {
  // Les deux captures livrées : composition navigateur + téléphone. Sinon (ou une seule) : la conversation.
  const nav = captureExiste(a.navigateur.src);
  const tel = captureExiste(a.telephone.src);
  const visuel =
    nav && tel ? (
      <Appareils
        navigateur={a.navigateur}
        telephone={a.telephone}
        navigateurSizes="(min-width: 1280px) 512px, (min-width: 768px) calc(100vw - 48px), 1px"
      />
    ) : (
      <Conversation />
    );

  const exemples = (
    <div>
      <h3 className="text-label text-ink">{a.exemplesTitre}</h3>
      <ul className="mt-4 grid gap-2 md:grid-cols-2 xl:grid-cols-1">
        {a.exemples.map((x) => (
          <li
            key={x}
            className="flex items-start gap-2 rounded-[22px] border border-line bg-surface px-4 py-2.5 text-meta font-semibold text-ink"
          >
            <MessageSquare aria-hidden className="mt-0.5 size-4 shrink-0 text-violet-text" />
            {x}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Section id="assistant" fond="P" teinte="violet">
      <div className="grille gap-y-12 xl:grid-rows-[auto_1fr]">
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:row-start-1">
          <h2 id="assistant-titre" className="max-w-[20ch] text-h2 text-ink">
            {a.titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{a.lead}</p>
          <ListeFaits
            faits={a.faits}
            teinte="violet"
            surPastel
            className="mt-8 md:grid md:grid-cols-3 md:gap-x-6 xl:flex"
          />
          <p className="mt-6 flex items-start gap-2 text-meta text-ink-2">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            {a.ouTrouver}
          </p>
          <LienService href="/assistant-ia-artisan" className="mt-4">{t.liens.assistant}</LienService>
        </div>
        <div className={cn("col-span-4 md:col-span-8 xl:col-span-6 xl:col-start-7 xl:row-span-2 xl:row-start-1 xl:self-center")}>
          {visuel}
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:row-start-2">{exemples}</div>
      </div>
    </Section>
  );
}
