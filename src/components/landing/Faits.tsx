import type { Fait } from "@content/types";
import { cn } from "@/lib/utils";
import { Bientot } from "./Bientot";
import { Icon } from "./Icon";

/** Un fait : carré de 36 px fond accent, icône 20 px, titre label, une ligne meta. */
export function FaitItem({ fait, className, as: Tag = "li" }: { fait: Fait; className?: string; as?: "li" | "div" }) {
  return (
    <Tag className={cn("flex gap-4", className)}>
      <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-[2px] bg-accent">
        <Icon name={fait.icone} className="size-5 text-brand-text" />
      </span>
      <div className="min-w-0 pt-0.5">
        <p className="text-label text-ink">
          {fait.titre}
          <Bientot etat={fait.etat} />
        </p>
        <p className="mt-1 text-meta text-ink-2 [text-wrap:pretty]">{fait.texte}</p>
      </div>
    </Tag>
  );
}

/** Liste de 3 ou 4 faits, écart 24 px, filet entre les faits sous 768 px seulement. */
export function ListeFaits({ faits, className }: { faits: Fait[]; className?: string }) {
  return (
    <ul className={cn("flex flex-col gap-6", className)}>
      {faits.map((f, i) => (
        <FaitItem key={f.titre} fait={f} className={cn(i > 0 && "border-t border-line pt-6 md:border-t-0 md:pt-0")} />
      ))}
    </ul>
  );
}
