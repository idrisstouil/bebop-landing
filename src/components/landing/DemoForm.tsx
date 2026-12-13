"use client";

import { useRef, useState } from "react";
import { t } from "@/lib/contenu";
import { DELAI_SPINNER, emailValide, envoyer, telephoneValide, type ResultatEnvoi } from "@/lib/envoi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { AlerteEnvoi, Champ } from "./Champ";

const d = t.demo.formulaire;
const f = t.formulaires;

type Valeurs = { nom: string; entreprise: string; telephone: string; email: string; metier: string; site: string };
type Erreurs = Partial<Record<"nom" | "telephone" | "email", string>>;
const VIDE: Valeurs = { nom: "", entreprise: "", telephone: "", email: "", metier: "", site: "" };

function valider(v: Valeurs): Erreurs {
  const e: Erreurs = {};
  if (!v.nom.trim()) e.nom = f.erreurNom;
  if (!telephoneValide(v.telephone)) e.telephone = f.erreurTelephone;
  if (v.email.trim() && !emailValide(v.email)) e.email = f.erreurEmail;
  return e;
}

/** Formulaire de demande de démo (S15). */
export function DemoForm() {
  const [v, setV] = useState<Valeurs>(VIDE);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [resultat, setResultat] = useState<ResultatEnvoi | null>(null);
  const [enCours, setEnCours] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const verrou = useRef(false);
  const form = useRef<HTMLFormElement>(null);

  const maj = (k: keyof Valeurs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const val = e.target.value;
    setV((x) => ({ ...x, [k]: val }));
    if (k in erreurs) setErreurs((x) => ({ ...x, [k]: undefined }));
  };

  async function soumettre(e?: React.FormEvent) {
    e?.preventDefault();
    if (verrou.current) return; // second appui ignoré
    const errs = valider(v);
    setErreurs(errs);
    const premier = (["nom", "telephone", "email"] as const).find((k) => errs[k]);
    if (premier) {
      form.current?.querySelector<HTMLElement>(`#demo-${premier}`)?.focus();
      return;
    }
    if (v.site) {
      // Champ piège rempli : un robot. On fait comme si tout allait bien.
      setResultat("ok");
      return;
    }
    verrou.current = true;
    setEnCours(true);
    setResultat(null);
    const minuteur = window.setTimeout(() => setSpinner(true), DELAI_SPINNER);
    const corps = [
      `${d.nom} : ${v.nom}`,
      `${d.entreprise} : ${v.entreprise}`,
      `${d.telephone} : ${v.telephone}`,
      `${d.email} : ${v.email}`,
      `${d.metier} : ${v.metier}`,
    ].join("\n");
    const r = await envoyer(
      { type: "demo", nom: v.nom.trim(), entreprise: v.entreprise.trim(), telephone: v.telephone.trim(), email: v.email.trim(), metier: v.metier },
      { objet: d.objetMail, corps },
    );
    window.clearTimeout(minuteur);
    setSpinner(false);
    setEnCours(false);
    verrou.current = false;
    setResultat(r);
  }

  const aria = (k: keyof Erreurs) =>
    erreurs[k] ? { "aria-invalid": true as const, "aria-describedby": `demo-${k}-erreur` } : {};

  return (
    <div className="rounded-feature bg-surface p-6 text-ink shadow-device-h md:p-8">
      <div aria-live="polite">
        {resultat === "ok" ? (
          <div className="py-8">
            <p className="text-xl font-bold">{d.succesTitre}</p>
            <p className="mt-2 text-body text-ink-2">{d.succesTexte}</p>
          </div>
        ) : null}
      </div>
      {resultat !== "ok" ? (
        <form ref={form} noValidate onSubmit={soumettre} aria-labelledby="demo-form-titre" className="flex flex-col gap-4">
          <h3 id="demo-form-titre" className="text-[1.375rem] leading-[1.25] font-extrabold tracking-[-0.01em]">
            {d.titre}
          </h3>
          <Champ id="demo-nom" label={d.nom} erreur={erreurs.nom}>
            <Input id="demo-nom" name="nom" autoComplete="name" required value={v.nom} onChange={maj("nom")} {...aria("nom")} />
          </Champ>
          <Champ id="demo-entreprise" label={d.entreprise} facultatif={d.facultatif}>
            <Input id="demo-entreprise" name="entreprise" autoComplete="organization" value={v.entreprise} onChange={maj("entreprise")} />
          </Champ>
          <Champ id="demo-telephone" label={d.telephone} erreur={erreurs.telephone}>
            <Input
              id="demo-telephone"
              name="telephone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required
              value={v.telephone}
              onChange={maj("telephone")}
              className="tabular"
              {...aria("telephone")}
            />
          </Champ>
          <Champ id="demo-email" label={d.email} facultatif={d.facultatif} erreur={erreurs.email}>
            <Input id="demo-email" name="email" type="email" autoComplete="email" value={v.email} onChange={maj("email")} {...aria("email")} />
          </Champ>
          <Champ id="demo-metier" label={d.metier} facultatif={d.facultatif}>
            <NativeSelect id="demo-metier" name="metier" value={v.metier} onChange={maj("metier")}>
              <NativeSelectOption value="">{d.metierVide}</NativeSelectOption>
              {d.metiers.map((x) => (
                <NativeSelectOption key={x} value={x}>
                  {x}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Champ>
          {/* Champ piège : invisible pour les humains et les lecteurs d'écran. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="demo-site">{d.piege}</label>
            <input id="demo-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={v.site} onChange={maj("site")} />
          </div>
          <Button type="submit" className="mt-2 w-full" aria-busy={enCours || undefined} aria-disabled={enCours || undefined}>
            {spinner ? <Spinner /> : null}
            {d.bouton}
            {spinner ? <span className="sr-only">{f.envoiEnCours}</span> : null}
          </Button>
          <AlerteEnvoi resultat={resultat} onReessayer={() => soumettre()} />
          <p className="text-meta text-ink-2">
            {d.mentionRgpd}{" "}
            <a href="/confidentialite" className="font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
              {d.lienConfidentialite}
            </a>
            .
          </p>
        </form>
      ) : null}
    </div>
  );
}
