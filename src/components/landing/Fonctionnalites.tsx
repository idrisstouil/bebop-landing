import { Info, ShieldCheck } from "lucide-react";
import { t } from "@/lib/contenu";
import { Bientot } from "./Bientot";
import { Appareils, PhoneFrame } from "./DeviceFrame";
import { FeatureRow } from "./FeatureRow";
import { LienService } from "./LienService";
import { Scene } from "./Scene";
import { Section } from "./Section";

// Navigateur sur 6 colonnes moins le décalage du téléphone (48 px) à ≥ 1 280 px.
const SIZES_RANGEE = "(min-width: 1280px) 512px, (min-width: 768px) calc(100vw - 48px), 1px";

/** S5 : suivi des affaires. */
export function Affaires() {
  const a = t.affaires;
  return (
    <FeatureRow
      id="affaires"
      fond="B"
      teinte="bleuet"
      titre={a.titre}
      lead={a.lead}
      faits={a.faits}
      scene={a.scene}
      apres={<LienService href="/crm-artisan" className="mt-6">{t.liens.crm}</LienService>}
      visuel={<Appareils navigateur={a.navigateur} telephone={a.telephone} navigateurSizes={SIZES_RANGEE} />}
    />
  );
}

/** S6 : devis à la voix. */
export function Devis() {
  const d = t.devis;
  return (
    <FeatureRow
      id="devis"
      fond="P"
      teinte="soleil"
      reverse
      titre={d.titre}
      lead={d.lead}
      faits={d.faits}
      aVenir={d.aVenir}
      scene={d.scene}
      apres={
        <div className="mt-6 flex flex-col">
          <LienService href="/logiciel-devis-artisan">{t.liens.devis}</LienService>
          <LienService href="/relance-devis">{t.liens.relance}</LienService>
        </div>
      }
      visuel={<Appareils navigateur={d.navigateur} telephone={d.telephone} navigateurSizes={SIZES_RANGEE} />}
    />
  );
}

/** S8 : avis Google. */
export function Avis() {
  const a = t.avis;
  return (
    <FeatureRow
      id="avis"
      fond="P"
      teinte="pomme"
      titre={a.titre}
      lead={a.lead}
      faits={a.faits}
      aVenir={a.aVenir}
      scene={a.scene}
      apres={
        <>
          <LienService href="/avis-google-artisan" className="mt-6">{t.liens.avis}</LienService>
          <div className="mt-8 xl:hidden">
            <Regle />
          </div>
        </>
      }
      visuel={
        <div className="flex flex-col gap-8">
          <Appareils navigateur={a.navigateur} telephone={a.telephone} navigateurSizes={SIZES_RANGEE} />
          <div className="hidden xl:ml-12 xl:block">
            <Regle />
          </div>
        </div>
      }
    />
  );
}

function Regle() {
  const r = t.avis.regle;
  return (
    <div className="flex gap-3 rounded-card bg-surface p-4 ring-2 ring-brand ring-inset">
      <ShieldCheck aria-hidden className="size-5 shrink-0 text-brand-text" />
      <div>
        <p className="font-semibold text-ink">{r.titre}</p>
        <p className="mt-1 text-meta text-ink-2">{r.texte}</p>
      </div>
    </div>
  );
}

/** S7 : Showroom IA, trois téléphones. */
export function Showroom() {
  const s = t.showroom;
  return (
    <Section id="showroom" fond="B" teinte="prune">
      <div className="max-w-[48rem]">
        <h2 id="showroom-titre" className="max-w-[20ch] text-h2 text-ink">
          {s.titre}
        </h2>
        <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{s.lead}</p>
      </div>
      <div
        role="region"
        aria-label={s.ariaDefilement}
        tabIndex={0}
        className="fondu-bord -mx-[var(--page-pad)] mt-12 overflow-x-auto md:mx-0 md:overflow-visible md:[mask-image:none]"
      >
        <ol className="flex snap-x snap-mandatory scroll-px-4 gap-6 px-4 pb-2 md:grid md:grid-cols-3 md:px-0 md:pb-0 xl:gap-8">
          {s.etapes.map((e, i) => (
            <li key={e.titre} className="w-[240px] shrink-0 snap-start md:w-auto">
              <PhoneFrame
                capture={e.capture}
                sizes="(min-width: 1280px) 260px, (min-width: 768px) 200px, 240px"
                className="w-[240px] md:w-[200px] xl:w-[260px]"
              />
              <div className="mt-6 flex items-start gap-4">
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full bg-prune-soft text-base font-extrabold text-prune-text tabular"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-label text-ink">{e.titre}</h3>
                  <p className="mt-1 text-meta text-ink-2 [text-wrap:pretty]">{e.texte}</p>
                </div>
              </div>
            </li>
          ))}
          <li aria-hidden className="w-px shrink-0 md:hidden" />
        </ol>
      </div>
      <div className="mt-10 grid gap-6 xl:grid-cols-2 xl:gap-8">
        <div className="flex flex-col gap-4">
          <p className="flex items-start gap-2 text-meta font-semibold text-ink">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            {s.mention}
          </p>
          <p className="text-meta text-ink-2">
            {s.simulateur.texte}
            <Bientot etat={s.simulateur.etat} />
          </p>
          <LienService href="/showroom-ia">{t.liens.showroom}</LienService>
        </div>
        <Scene texte={s.scene} />
      </div>
    </Section>
  );
}
