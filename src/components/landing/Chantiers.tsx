import ExportedImage from "next-image-export-optimizer";
import { Camera, Sun } from "lucide-react";
import { config } from "@content/config";
import { t } from "@/lib/contenu";
import { LienService } from "./LienService";
import { captureExiste } from "@/lib/captures";
import { Appareils, PhoneFrame } from "./DeviceFrame";
import { CarreFait } from "./Faits";
import { Scene } from "./Scene";
import { Section } from "./Section";

const s = t.chantiers;
const SIZES = "(min-width: 1280px) 512px, (min-width: 768px) calc(100vw - 48px), 1px";

/** S10 : chantiers et planning, bande pastel indigo. */
export function Chantiers() {
  // Captures attendues (§ 9.2) : planning et PV ; en attendant, la fiche d'affaire (journal et mobile).
  const nav = captureExiste(s.navigateur.src);
  const tel = captureExiste(s.telephone.src);
  const navigateur = nav && tel ? s.navigateur : s.remplacantNavigateur;
  const telephone = nav && tel ? s.telephone : s.remplacantTelephone;

  const visuel = config.photoTerrain ? (
    <div className="relative pr-12">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-feature border border-line">
        <ExportedImage placeholder="empty" src={config.photoTerrain} alt={s.photoAlt} fill sizes="(min-width: 1280px) 460px, 100vw" className="object-cover" />
      </div>
      <PhoneFrame capture={telephone} className="absolute right-0 bottom-8 w-[240px] md:w-[260px] xl:w-[280px]" />
    </div>
  ) : (
    <Appareils navigateur={navigateur} telephone={telephone} navigateurSizes={SIZES} />
  );

  return (
    <Section id="chantiers" fond="P" teinte="indigo">
      <div className="grille items-center gap-y-12">
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:col-start-8 xl:row-start-1">
          <h2 id="chantiers-titre" className="max-w-[20ch] text-h2 text-ink">
            {s.titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{s.lead}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
            {s.faits.map((f) => (
              <li key={f.titre}>
                <CarreFait icone={f.icone} teinte="indigo" surPastel />
                <h3 className="mt-3 text-xl leading-[1.2] font-bold tracking-[-0.01em] text-ink [text-wrap:balance]">{f.titre}</h3>
                <p className="mt-1 text-meta text-ink-2 [text-wrap:pretty]">{f.texte}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-start gap-2 text-meta text-ink-2">
            <Camera aria-hidden className="mt-0.5 size-4 shrink-0" />
            {s.aussi}
          </p>
          <p className="mt-3 flex items-start gap-2 text-meta text-ink-2">
            <Sun aria-hidden className="mt-0.5 size-4 shrink-0" />
            {s.terrain}
          </p>
          <LienService href="/suivi-chantier" className="mt-4">{t.liens.chantier}</LienService>
          <Scene texte={s.scene} className="mt-6 xl:hidden" />
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-6 xl:col-start-1 xl:row-start-1">{visuel}</div>
      </div>
    </Section>
  );
}
