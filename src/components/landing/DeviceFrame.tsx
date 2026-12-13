import ExportedImage from "next-image-export-optimizer";
import type { Capture } from "@content/types";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Cadre navigateur (§ 4.6) : capture PC 1 440 × 900, ratio 16:10, coins 16 px. */
export function BrowserFrame({
  capture,
  sizes,
  priority = false,
  surH = false,
  className,
}: {
  capture: Capture;
  sizes: string;
  priority?: boolean;
  /** Sur une bande H : ombre plus marquée. */
  surH?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-frame border border-line bg-surface", surH ? "shadow-device-h" : "shadow-device", className)}>
      <div aria-hidden className="relative flex h-[30px] items-center border-b border-line bg-surface-2 px-3 md:h-9">
        <span className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-galet" />
          <span className="size-2.5 rounded-full bg-galet" />
          <span className="size-2.5 rounded-full bg-galet" />
        </span>
        <span className="absolute top-1/2 left-1/2 flex h-5 w-2/5 -translate-x-1/2 -translate-y-1/2 items-center justify-center truncate rounded-full bg-surface px-2 text-[0.75rem] leading-none text-ink-2 md:h-6 md:text-meta md:leading-none">
          {t.meta.navigateurAdresse}
        </span>
      </div>
      <div className="relative aspect-[16/10] bg-surface">
        <ExportedImage
          placeholder="empty"
          src={capture.src}
          alt={capture.alt}
          width={1440}
          height={900}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="absolute inset-0 size-full object-cover object-top-left"
        />
      </div>
    </div>
  );
}

/** Cadre téléphone (§ 4.6) : coque encre de 10 px, rayon 40 px, écran 390:844. */
export function PhoneFrame({
  capture,
  sizes = "(min-width: 1280px) 280px, 260px",
  priority = false,
  surH = false,
  className,
}: {
  capture: Capture;
  sizes?: string;
  priority?: boolean;
  surH?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative shrink-0 rounded-[40px] bg-ink p-[10px]", surH ? "shadow-device-h" : "shadow-device", className)}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[30px] bg-surface">
        <ExportedImage
          placeholder="empty"
          src={capture.src}
          alt={capture.alt}
          width={780}
          height={1688}
          sizes={sizes}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          className="absolute inset-0 size-full object-cover object-top"
        />
        <span aria-hidden className="absolute top-0 left-1/2 h-[22px] w-[30%] -translate-x-1/2 rounded-b-full bg-ink" />
      </div>
    </div>
  );
}

/**
 * Composition « navigateur + téléphone » (§ 4.6).
 * < 768 : téléphone seul, centré. 768 à 1 279 : navigateur pleine largeur, téléphone en bas à droite
 * qui déborde de 48 px. ≥ 1 280 : téléphone devant le navigateur en bas à gauche, sans sortir du conteneur.
 * `navigateur` et `telephone` : une capture, ou un remplaçant déjà rendu (panneau du module).
 */
export function Appareils({
  navigateur,
  telephone,
  navigateurSizes,
  priorite,
  telephoneMobile = 260,
  surH = false,
  className,
  animer = false,
}: {
  navigateur: Capture | React.ReactNode;
  telephone: Capture | React.ReactNode;
  navigateurSizes: string;
  priorite?: "navigateur" | "telephone" | "les-deux";
  telephoneMobile?: 240 | 260;
  surH?: boolean;
  className?: string;
  animer?: boolean;
}) {
  const largeurTel = telephoneMobile === 240 ? "w-[240px]" : "w-[260px]";
  return (
    <div className={cn("relative md:pb-12 xl:pb-16 xl:pl-12", className)}>
      <div className={cn("hidden md:block", animer && "entree-visuel")} style={animer ? ({ "--i": 0 } as React.CSSProperties) : undefined}>
        {estCapture(navigateur) ? (
          <BrowserFrame
            capture={navigateur}
            sizes={navigateurSizes}
            surH={surH}
            priority={priorite === "navigateur" || priorite === "les-deux"}
          />
        ) : (
          navigateur
        )}
      </div>
      <div
        className={cn(
          "mx-auto md:absolute md:right-6 md:bottom-0 md:mx-0 xl:right-auto xl:left-0",
          largeurTel,
          "md:w-[260px] xl:w-[280px]",
          animer && "entree-visuel",
        )}
        style={animer ? ({ "--i": 1 } as React.CSSProperties) : undefined}
      >
        {estCapture(telephone) ? (
          <PhoneFrame
            capture={telephone}
            surH={surH}
            sizes={telephoneMobile === 240 ? "(min-width: 1280px) 280px, (min-width: 768px) 260px, 240px" : "(min-width: 1280px) 280px, 260px"}
            priority={priorite === "telephone" || priorite === "les-deux"}
          />
        ) : (
          telephone
        )}
      </div>
    </div>
  );
}

function estCapture(x: unknown): x is Capture {
  return !!x && typeof x === "object" && "src" in x && "alt" in x;
}
