"use client";

import { useRef, useState } from "react";
import { t } from "@/lib/contenu";
import { DELAI_SPINNER, emailValide, envoyer, telephoneValide, type ResultatEnvoi } from "@/lib/envoi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { AlerteEnvoi, Champ } from "./Champ";

const f = t.formulaires;
const metiers = t.demo.formulaire.metiers;

type Variante = "demo" | "leads";
type Valeurs = { nom: string; entreprise: string; telephone: string; email: string; metier: string; zone: string; message: string; site: string };
type Erreurs = Partial<Record<"nom" | "telephone" | "email", string>>;
const VIDE: Valeurs = { nom: "", entreprise: "", telephone: "", email: "", metier: "", zone: "", message: "", site: "" };

/** Textes du formulaire de rappel de /leads, passés par la page (ils ne vont pas dans le JS de la landing). */
export type TextesRappel = {
  titre: string; nom: string; entreprise: string; telephone: string; metier: string; zone: string; zoneExemple: string;
  message: string; facultatif: string; metierVide: string; piege: string; bouton: string; mentionRgpd: string;
  lienConfidentialite: string; succesTitre: string; succesTexte: string; objetMail: string;
};

function valider(v: Valeurs): Erreurs {
  const e: Erreurs = {};
  if (!v.nom.trim()) e.nom = f.erreurNom;
  if (!telephoneValide(v.telephone)) e.telephone = f.erreurTelephone;
  if (v.email.trim() && !emailValide(v.email)) e.email = f.erreurEmail;
  return e;
}

/**
 * Formulaire de demande de démo (S15). Le même composant sert au rappel de la page /leads
 * (variante « leads » : envoyé avec type « leads », champs nom, entreprise, téléphone, métier, zone, message).
 */
export function DemoForm({ variante = "demo", textes }: { variante?: Variante; textes?: TextesRappel }) {
  const demo = t.demo.formulaire;
  const d = variante === "leads" && textes ? { ...textes, email: demo.email } : { ...demo, zone: "", zoneExemple: "", message: "" };
  const p = variante; // préfixe des id
  const leads = variante === "leads";
  const [v, setV] = useState<Valeurs>(VIDE);
  const [erreurs, setErreurs] = useState<Erreurs>({});
  const [resultat, setResultat] = useState<ResultatEnvoi | null>(null);
  const [enCours, setEnCours] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const verrou = useRef(false);
  const form = useRef<HTMLFormElement>(null);

  const maj = (k: keyof Valeurs) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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
      form.current?.querySelector<HTMLElement>(`#${p}-${premier}`)?.focus();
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
    const donnees: Record<string, string> = leads
      ? { type: "leads", nom: v.nom.trim(), entreprise: v.entreprise.trim(), telephone: v.telephone.trim(), metier: v.metier, zone: v.zone.trim(), message: v.message.trim() }
      : { type: "demo", nom: v.nom.trim(), entreprise: v.entreprise.trim(), telephone: v.telephone.trim(), email: v.email.trim(), metier: v.metier };
    const libelles: Record<string, string> = { nom: d.nom, entreprise: d.entreprise, telephone: d.telephone, email: d.email, metier: d.metier, zone: d.zone, message: d.message };
    const corps = Object.entries(donnees)
      .filter(([k]) => k !== "type")
      .map(([k, x]) => `${libelles[k]} : ${x}`)
      .join("\n");
    const r = await envoyer(donnees, { objet: d.objetMail, corps });
    window.clearTimeout(minuteur);
    setSpinner(false);
    setEnCours(false);
    verrou.current = false;
    setResultat(r);
  }

  const aria = (k: keyof Erreurs) =>
    erreurs[k] ? { "aria-invalid": true as const, "aria-describedby": `${p}-${k}-erreur` } : {};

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
        <form ref={form} noValidate onSubmit={soumettre} aria-labelledby={`${p}-form-titre`} className="flex flex-col gap-4">
          <h3 id={`${p}-form-titre`} className="text-[1.375rem] leading-[1.25] font-extrabold tracking-[-0.01em]">
            {d.titre}
          </h3>
          <Champ id={`${p}-nom`} label={d.nom} erreur={erreurs.nom}>
            <Input id={`${p}-nom`} name="nom" autoComplete="name" required value={v.nom} onChange={maj("nom")} {...aria("nom")} />
          </Champ>
          <Champ id={`${p}-entreprise`} label={d.entreprise} facultatif={d.facultatif}>
            <Input id={`${p}-entreprise`} name="entreprise" autoComplete="organization" value={v.entreprise} onChange={maj("entreprise")} />
          </Champ>
          <Champ id={`${p}-telephone`} label={d.telephone} erreur={erreurs.telephone}>
            <Input
              id={`${p}-telephone`}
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
          {!leads ? (
            <Champ id={`${p}-email`} label={d.email} facultatif={d.facultatif} erreur={erreurs.email}>
              <Input id={`${p}-email`} name="email" type="email" autoComplete="email" value={v.email} onChange={maj("email")} {...aria("email")} />
            </Champ>
          ) : null}
          <Champ id={`${p}-metier`} label={d.metier} facultatif={d.facultatif}>
            <NativeSelect id={`${p}-metier`} name="metier" value={v.metier} onChange={maj("metier")}>
              <NativeSelectOption value="">{d.metierVide}</NativeSelectOption>
              {metiers.map((x) => (
                <NativeSelectOption key={x} value={x}>
                  {x}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </Champ>
          {leads ? (
            <>
              <Champ id={`${p}-zone`} label={d.zone} facultatif={d.facultatif}>
                <Input id={`${p}-zone`} name="zone" autoComplete="address-level2" placeholder={d.zoneExemple} value={v.zone} onChange={maj("zone")} />
              </Champ>
              <Champ id={`${p}-message`} label={d.message} facultatif={d.facultatif}>
                <textarea
                  id={`${p}-message`}
                  name="message"
                  rows={3}
                  value={v.message}
                  onChange={maj("message")}
                  className="min-h-24 w-full min-w-0 rounded-control border border-line-strong bg-surface px-3 py-2.5 text-base text-ink transition-colors duration-150 outline-none hover:border-ink focus-visible:border-ink"
                />
              </Champ>
            </>
          ) : null}
          {/* Champ piège : invisible pour les humains et les lecteurs d'écran. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={`${p}-site`}>{d.piege}</label>
            <input id={`${p}-site`} name="site" type="text" tabIndex={-1} autoComplete="off" value={v.site} onChange={maj("site")} />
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
