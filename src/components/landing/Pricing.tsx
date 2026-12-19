import { config } from "@content/config";
import type { Segment, Teinte } from "@content/types";
import { t } from "@/lib/contenu";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Bientot } from "./Bientot";
import { formulaires } from "@content/formulaires";
import { Formulaire } from "@/components/formulaires/Formulaire";
import { Section } from "./Section";

const p = t.tarifs;

function Segments({ segments }: { segments: Segment[] }) {
  return (
    <>
      {segments.map((s, i) => (
        <span key={i}>
          {i > 0 ? " " : null}
          {s.texte}
          <Bientot etat={s.etat} />
        </span>
      ))}
    </>
  );
}

/** Point de 10 px de la teinte du module ; le nom reste écrit à côté. */
function Point({ teinte }: { teinte?: Teinte }) {
  if (!teinte) return null;
  return <span aria-hidden className={cn("mr-2.5 inline-block size-2.5 shrink-0 rounded-full align-middle", teintes[teinte].plein)} />;
}

function PrixAVenir({ prix }: { prix: string | null }) {
  if (prix) return <span className="tabular">{prix}</span>;
  return (
    <span className="inline-flex h-7 items-center rounded-full border border-line bg-surface-2 px-3 text-meta font-semibold whitespace-nowrap text-ink">
      {p.prixAVenir}
    </span>
  );
}

/** S13 : tarifs, sans aucun prix. */
export function Pricing() {
  const lignes = p.lignes;
  const agence = config.urlAgence ? p.agence : null;
  return (
    <Section id="tarifs" fond="B">
      <div className="xl:mx-auto xl:w-[calc((100%-11*32px)/12*10+9*32px)]">
        <h2 id="tarifs-titre" className="max-w-[20ch] text-h2 text-ink">
          {p.titre}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{p.lead}</p>

        {/* ≥ 768 : tableau */}
        <Card className="mt-8 hidden overflow-hidden p-0 md:block md:p-0">
          <Table>
            <TableCaption className="sr-only">{p.legendeTableau}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead scope="col" className="w-[25%]">{p.colonnes.module}</TableHead>
                <TableHead scope="col">{p.colonnes.contenu}</TableHead>
                <TableHead scope="col" className="w-[16%]">{p.colonnes.comment}</TableHead>
                <TableHead scope="col" className="w-[14%]">{p.colonnes.prix}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lignes.map((l) => (
                <TableRow key={l.module[0].texte} className={cn(l.socle && "bg-accent")}>
                  <TableHead scope="row" className="h-16 bg-transparent align-middle text-base font-bold text-ink">
                    <Point teinte={l.teinte} />
                    <Segments segments={l.module} />
                  </TableHead>
                  <TableCell className="text-meta text-ink-2">
                    <Segments segments={l.contenu} />
                  </TableCell>
                  <TableCell className="text-meta text-ink">{l.comment}</TableCell>
                  <TableCell className="text-meta text-ink">
                    <PrixAVenir prix={l.prix} />
                  </TableCell>
                </TableRow>
              ))}
              {agence ? (
                <TableRow>
                  <TableHead scope="row" className="h-16 align-middle text-base font-bold text-ink">{agence.module}</TableHead>
                  <TableCell className="text-meta text-ink-2">{agence.contenu}</TableCell>
                  <TableCell colSpan={2}>
                    <a href={config.urlAgence!} className="inline-flex min-h-11 items-center text-meta font-semibold text-brand-text underline underline-offset-[3px] hover:decoration-2">
                      {agence.lien}
                    </a>
                  </TableCell>
                </TableRow>
              ) : null}
            </TableBody>
          </Table>
        </Card>

        {/* < 768 : une carte par module */}
        <ul className="mt-8 flex flex-col gap-4 md:hidden">
          {lignes.map((l) => (
            <li key={l.module[0].texte}>
              <Card className={cn("p-5", l.socle && "bg-accent")}>
                <h3 className="text-label text-ink">
                  <Point teinte={l.teinte} />
                  <Segments segments={l.module} />
                </h3>
                <p className="mt-1 text-meta text-ink-2">
                  <Segments segments={l.contenu} />
                </p>
                <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-line pt-3 text-meta">
                  <div>
                    <dt className="text-ink-2">{p.colonnes.comment}</dt>
                    <dd className="font-semibold text-ink">{l.comment}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-2">{p.colonnes.prix}</dt>
                    <dd className="mt-1 font-semibold text-ink">
                      <PrixAVenir prix={l.prix} />
                    </dd>
                  </div>
                </dl>
              </Card>
            </li>
          ))}
          {agence ? (
            <li>
              <Card className="p-5">
                <h3 className="text-label text-ink">{agence.module}</h3>
                <p className="mt-1 text-meta text-ink-2">{agence.contenu}</p>
                <a href={config.urlAgence!} className="mt-2 inline-flex min-h-11 items-center text-meta font-semibold text-brand-text underline underline-offset-[3px]">
                  {agence.lien}
                </a>
              </Card>
            </li>
          ) : null}
        </ul>

        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <Formulaire def={formulaires.prix} className="w-full max-w-[28rem] shadow-card" />
          <Button asChild size="lg" variant="outline" className="md:shrink-0">
            <a href="#demo">{p.boutonDemo}</a>
          </Button>
        </div>
      </div>
    </Section>
  );
}
