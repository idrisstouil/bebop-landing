"use client";

import { CircleAlert, WifiOff } from "lucide-react";
import { t } from "@/lib/contenu";
import type { ResultatEnvoi } from "@/lib/envoi";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const f = t.formulaires;

/** Un champ : libellé au-dessus, erreur dessous reliée par aria-describedby. */
export function Champ({
  id,
  label,
  facultatif,
  erreur,
  children,
}: {
  id: string;
  label: string;
  facultatif?: string;
  erreur?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>
        {label}
        {facultatif ? <span className="font-normal text-ink-2">({facultatif})</span> : null}
      </Label>
      {children}
      {erreur ? (
        <p id={`${id}-erreur`} className="flex items-start gap-1.5 text-meta font-semibold text-destructive">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {erreur}
        </p>
      ) : null}
    </div>
  );
}

/** Alertes après un envoi qui n'a pas abouti. */
export function AlerteEnvoi({ resultat, onReessayer }: { resultat: ResultatEnvoi | null; onReessayer: () => void }) {
  if (resultat === "non-branche") {
    return (
      <Alert variant="neutre" role="status">
        <AlertTitle className="col-start-1 col-end-3">{f.nonBranche}</AlertTitle>
      </Alert>
    );
  }
  if (resultat === "mailto") {
    return (
      <Alert variant="neutre" role="status">
        <AlertTitle className="col-start-1 col-end-3 font-normal">{f.mailto}</AlertTitle>
      </Alert>
    );
  }
  if (resultat === "echec") {
    return (
      <Alert variant="destructive" role="alert">
        <CircleAlert aria-hidden />
        <AlertTitle>{f.echecTitre}</AlertTitle>
        <AlertDescription>
          <p>{f.echecTexte}</p>
          <Button type="button" variant="outline" className="h-11 w-fit" onClick={onReessayer}>
            {f.reessayer}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }
  if (resultat === "hors-ligne") {
    return (
      <Alert variant="info" role="alert">
        <WifiOff aria-hidden />
        <AlertTitle>{f.horsLigneTitre}</AlertTitle>
        <AlertDescription>
          <p>{f.horsLigneTexte}</p>
          <Button type="button" variant="outline" className="h-11 w-fit" onClick={onReessayer}>
            {f.reessayer}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }
  return null;
}
