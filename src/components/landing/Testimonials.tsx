import ExportedImage from "next-image-export-optimizer";
import { temoignagesPublies } from "@content/temoignages";
import { t } from "@/lib/contenu";
import { typo } from "@/lib/typo";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Section } from "./Section";

/** S12 : rendue seulement avec au moins un témoignage réel, signé, daté. Sinon : rien. */
export function Testimonials() {
  const liste = temoignagesPublies;
  if (liste.length === 0) return null;
  return (
    <Section id="temoignages" fond="C">
      <h2 id="temoignages-titre" className="max-w-[20ch] text-h2 text-ink">
        {t.temoignages.titre}
      </h2>
      <ul className={cn("mt-8 grid gap-4 xl:gap-6", liste.length > 1 && "md:grid-cols-2", liste.length > 2 && "xl:grid-cols-3")}>
        {liste.map((x) => (
          <li key={x.nom}>
            <Card className="flex h-full flex-col p-6 xl:p-8">
              <blockquote className="line-clamp-4 text-h3 font-normal text-ink">«{" "}{typo(x.citation)}{" "}»</blockquote>
              <div className="mt-auto flex items-center gap-4 border-t border-line pt-4">
                <ExportedImage placeholder="empty" src={x.photo} alt="" width={48} height={48} className="size-12 rounded-[2px] object-cover" />
                <div>
                  <p className="font-bold text-ink">{typo(x.nom)}</p>
                  <p className="text-meta text-ink-2">
                    {typo(x.metier)}, {typo(x.commune)}
                  </p>
                </div>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </Section>
  );
}
