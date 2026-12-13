"use client";

import { Pause, Play } from "lucide-react";
import { t } from "@/lib/contenu";
import { cn } from "@/lib/utils";

/** Bouton pause / lecture discret de 44 px (WCAG 2.2.2). */
export function BoutonLecture({
  pause,
  basculer,
  surSombre = false,
  className,
}: {
  pause: boolean;
  basculer: () => void;
  surSombre?: boolean;
  className?: string;
}) {
  const a = t.animations;
  return (
    <button
      type="button"
      onClick={basculer}
      aria-label={pause ? a.lecture : a.pause}
      className={cn(
        "flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-150",
        surSombre
          ? "border-night-line bg-night text-white hover:bg-[#262e44]"
          : "border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink",
        className,
      )}
    >
      {pause ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
    </button>
  );
}
