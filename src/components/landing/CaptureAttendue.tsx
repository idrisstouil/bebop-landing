import { Check } from "lucide-react";
import type { PanneauModule } from "@content/fr";
import type { Capture } from "@content/types";
import { captureExiste } from "@/lib/captures";
import { teintes } from "@/lib/teintes";
import { cn } from "@/lib/utils";
import { Appareils, BrowserFrame, PhoneFrame } from "./DeviceFrame";
import { Icon } from "./Icon";

/**
 * Remplaçant « panneau du module » (§ 4.6) : carte blanche au ratio du cadre remplacé, icône du module,
 * son nom et trois lignes. Jamais de fausse interface, jamais de mention « capture à venir ».
 */
export function Panneau({ panneau, format, className }: { panneau: PanneauModule; format: "navigateur" | "telephone"; className?: string }) {
  const c = teintes[panneau.teinte];
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-feature border border-line bg-surface p-6 text-center shadow-device",
        format === "navigateur" ? "aspect-[16/10]" : "aspect-[390/844]",
        className,
      )}
    >
      <span aria-hidden className={cn("flex size-[72px] items-center justify-center rounded-2xl", c.pastel)}>
        <Icon name={panneau.icone} className={cn("size-9", c.texte)} />
      </span>
      <p className="mt-5 text-h3 text-ink">{panneau.titre}</p>
      <ul className="mt-4 flex flex-col gap-2 text-left">
        {panneau.lignes.map((l) => (
          <li key={l} className="flex items-start gap-2 text-meta text-ink-2">
            <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-done-text" />
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Composition « navigateur + téléphone » dont les captures ne sont peut-être pas encore livrées (§ 4.6).
 * Les deux présentes : les captures. Sinon : le remplaçant prévu au § 9.2 (`remplacant`, déjà rendu),
 * et la construction l'écrit en avertissement.
 */
export function CaptureAttendue({
  navigateur,
  telephone,
  navigateurSizes,
  remplacant,
}: {
  navigateur: Capture;
  telephone: Capture;
  navigateurSizes: string;
  remplacant: React.ReactNode;
}) {
  // Les deux vérifications ont lieu (chaque fichier manquant est signalé).
  const nav = captureExiste(navigateur.src);
  const tel = captureExiste(telephone.src);
  if (nav && tel) return <Appareils navigateur={navigateur} telephone={telephone} navigateurSizes={navigateurSizes} />;
  return <>{remplacant}</>;
}

/** Une seule capture (PC ou téléphone selon son nom), ou le panneau du module tant qu'elle n'est pas livrée. */
export function CaptureSeule({ capture, panneau, sizes }: { capture: Capture; panneau: PanneauModule; sizes?: string }) {
  const mobile = capture.src.includes("-mobile");
  if (captureExiste(capture.src)) {
    return mobile ? (
      <PhoneFrame capture={capture} sizes="260px" className="mx-auto w-[260px]" />
    ) : (
      <BrowserFrame capture={capture} sizes={sizes ?? "(min-width: 1280px) 620px, (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)"} />
    );
  }
  return <Panneau panneau={panneau} format={mobile ? "telephone" : "navigateur"} className={mobile ? "mx-auto w-[260px]" : undefined} />;
}
