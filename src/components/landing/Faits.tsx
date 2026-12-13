import type { Fait, Teinte } from "@content/types";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Bientot } from "./Bientot";
import { Icon } from "./Icon";

/**
 * Carré d'icône d'un fait (§ 4.6) : 40 px à coins 8 px ; fond blanc sur une bande pastel,
 * fond pastel de la teinte sur une bande blanche ; icône dans le ton « texte » de la teinte.
 */
export function CarreFait({ icone, teinte, surPastel }: { icone: Fait["icone"]; teinte: Teinte; surPastel: boolean }) {
  const c = teintes[teinte];
  return (
    <span aria-hidden className={cn("flex size-10 shrink-0 items-center justify-center rounded-control", surPastel ? "bg-surface" : c.pastel)}>
      <Icon name={icone} className={cn("size-5", c.texte)} />
    </span>
  );
}

/** Un fait : carré d'icône, titre label, une ligne meta. */
export function FaitItem({
  fait,
  teinte,
  surPastel,
  className,
  as: Tag = "li",
}: {
  fait: Fait;
  teinte: Teinte;
  surPastel: boolean;
  className?: string;
  as?: "li" | "div";
}) {
  return (
    <Tag className={cn("flex gap-4", className)}>
      <CarreFait icone={fait.icone} teinte={teinte} surPastel={surPastel} />
      <div className="min-w-0 pt-1">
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
export function ListeFaits({
  faits,
  teinte,
  surPastel,
  className,
}: {
  faits: Fait[];
  teinte: Teinte;
  surPastel: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-col gap-6", className)}>
      {faits.map((f, i) => (
        <FaitItem
          key={f.titre}
          fait={f}
          teinte={teinte}
          surPastel={surPastel}
          className={cn(i > 0 && "border-t border-line pt-6 md:border-t-0 md:pt-0")}
        />
      ))}
    </ul>
  );
}
