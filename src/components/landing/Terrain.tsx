import ExportedImage from "next-image-export-optimizer";
import { config } from "@content/config";
import { t } from "@/lib/contenu";
import { Appareils, PhoneFrame } from "./DeviceFrame";
import { Icon } from "./Icon";
import { Scene } from "./Scene";
import { Section } from "./Section";

const s = t.terrain;

/** S10 : sur le chantier, au bureau. */
export function Terrain() {
  const visuel = config.photoTerrain ? (
    <div className="relative pr-12">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] border border-ink">
        <ExportedImage placeholder="empty" src={config.photoTerrain} alt={s.photoAlt} fill sizes="(min-width: 1280px) 460px, 100vw" className="object-cover" />
      </div>
      <PhoneFrame capture={s.telephone} className="absolute right-0 bottom-8 w-[240px] md:w-[260px] xl:w-[280px]" />
    </div>
  ) : (
    <Appareils
      navigateur={s.navigateur}
      telephone={s.telephone}
      navigateurSizes="(min-width: 1280px) 512px, (min-width: 768px) calc(100vw - 48px), 1px"
    />
  );

  return (
    <Section id="terrain" fond="C">
      <div className="grille items-center gap-y-12">
        <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:col-start-8 xl:row-start-1">
          <h2 id="terrain-titre" className="max-w-[20ch] text-h2 text-ink">
            {s.titre}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead">{s.lead}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-6 md:gap-y-8">
            {s.faits.map((f) => (
              <li key={f.titre}>
                <span aria-hidden className="flex size-9 items-center justify-center rounded-[2px] bg-accent">
                  <Icon name={f.icone} className="size-5 text-brand-text" />
                </span>
                <h3 className="mt-3 text-xl leading-[1.2] font-bold tracking-[-0.01em] text-ink [text-wrap:balance]">{f.titre}</h3>
                <p className="mt-1 text-meta text-ink-2 [text-wrap:pretty]">{f.texte}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-meta text-ink-2">{s.installable}</p>
          <Scene texte={s.scene} fond="C" className="mt-6 xl:hidden" />
        </div>
        <div className="col-span-4 md:col-span-8 xl:col-span-6 xl:col-start-1 xl:row-start-1">{visuel}</div>
      </div>
    </Section>
  );
}
