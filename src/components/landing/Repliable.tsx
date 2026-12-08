"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

/** Les fonctions au-delà des 3 premières, dans un Collapsible (S9). */
export function Repliable({ voir, masquer, children }: { voir: string; masquer: string; children: React.ReactNode }) {
  const [ouvert, setOuvert] = useState(false);
  return (
    <Collapsible open={ouvert} onOpenChange={setOuvert}>
      <CollapsibleContent>{children}</CollapsibleContent>
      <CollapsibleTrigger className="mt-2 inline-flex min-h-11 cursor-pointer items-center gap-2 text-meta font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
        {ouvert ? masquer : voir}
        <ChevronDown aria-hidden className={`size-4 transition-transform duration-150 ${ouvert ? "rotate-180" : ""}`} />
      </CollapsibleTrigger>
    </Collapsible>
  );
}
