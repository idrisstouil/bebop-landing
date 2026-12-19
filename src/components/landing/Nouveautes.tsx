import Link from "next/link";
import { Mail } from "lucide-react";
import { capturesAttendues } from "@content/fr";
import { t } from "@/lib/contenu";
import { Button } from "@/components/ui/button";
import { CaptureSeule } from "./CaptureAttendue";
import { FaitItem } from "./Faits";
import { FeatureRow } from "./FeatureRow";
import { LienService } from "./LienService";
import { Scene } from "./Scene";
import { Section } from "./Section";

const A = capturesAttendues;
const SIZES = "(min-width: 1280px) 560px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)";

/** Catalogues fournisseurs (côté artisan). */
export function Catalogues() {
  const c = t.catalogues;
  return (
    <FeatureRow
      id="fournisseurs"
      fond="P"
      teinte="menthe"
      titre={c.titre}
      lead={c.lead}
      faits={c.faits}
      apres={<LienService href="/catalogue-fournisseur-prix" className="mt-6">{c.lien}</LienService>}
      visuel={
        <CaptureSeule
          capture={A.fournisseursRecherchePc}
          sizes={SIZES}
          panneau={{ icone: "tags", teinte: "menthe", titre: "Catalogues fournisseurs", lignes: ["Le produit configuré, cotes et options", "Prix d'achat et prix de vente calculés", "Ajouté au devis en un geste"] }}
        />
      }
    />
  );
}

/** E-mails reçus, et le point du matin. */
export function Emails() {
  const e = t.emails;
  return (
    <FeatureRow
      id="emails"
      fond="B"
      teinte="ciel"
      reverse
      titre={e.titre}
      lead={e.lead}
      faits={e.faits}
      apres={
        <>
          <LienService href="/emails-clients-artisan" className="mt-6">{e.lien}</LienService>
          <Scene texte={e.scene} className="mt-6" />
        </>
      }
      visuel={
        <div className="flex flex-col gap-8">
          <CaptureSeule
            capture={A.emailsRecusPropositionPc}
            sizes={SIZES}
            panneau={{ icone: "inbox", teinte: "ciel", titre: "E-mails reçus", lignes: ["Classés par l'IA", "Une action proposée pour chacun", "Rien ne part sans votre validation"] }}
          />
          <div className="flex gap-4 rounded-feature bg-ciel-soft p-5">
            <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-control bg-surface">
              <Mail className="size-5 text-ciel-text" />
            </span>
            <div>
              <p className="text-label text-ink">{e.pointMatin.titre}</p>
              <p className="mt-1 text-meta text-ink-2">{e.pointMatin.texte}</p>
            </div>
          </div>
        </div>
      }
    />
  );
}

/** « Vous êtes fabricant ou distributeur ? » : fond nuit, différent du reste de la page. */
export function Fabricant() {
  const f = t.fabricant;
  return (
    <Section id="fabricant" fond="N">
      <div className="grille items-start gap-y-10">
        <div className="col-span-4 md:col-span-8 xl:col-span-5">
          <h2 id="fabricant-titre" className="max-w-[20ch] text-h2 text-white">
            {f.titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-white/85">{f.lead}</p>
          <div className="mt-8 flex flex-col items-start gap-3">
            <Button asChild size="lg" variant="inverse">
              <Link href="/espace-fournisseur#devenir-fournisseur">{f.bouton}</Link>
            </Button>
            <LienService href="/espace-fournisseur" surCouleur>{f.lien}</LienService>
          </div>
        </div>
        <ul className="col-span-4 flex flex-col gap-4 md:col-span-8 xl:col-span-6 xl:col-start-7">
          {f.faits.map((x) => (
            <FaitItem key={x.titre} fait={x} teinte="menthe" surPastel={false} className="rounded-feature bg-surface p-5" />
          ))}
        </ul>
      </div>
    </Section>
  );
}
