"use client";

import { useRef, useState } from "react";
import { t } from "@/lib/contenu";
import { DELAI_SPINNER, emailValide, envoyer, type ResultatEnvoi } from "@/lib/envoi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { AlerteEnvoi, Champ } from "./Champ";

const p = t.tarifs.formulaire;
const f = t.formulaires;

/** « Être prévenu des prix » (S13) : un e-mail, rien d'autre. */
export function PriceNotifyForm() {
  const [email, setEmail] = useState("");
  const [site, setSite] = useState("");
  const [erreur, setErreur] = useState<string | undefined>();
  const [resultat, setResultat] = useState<ResultatEnvoi | null>(null);
  const [enCours, setEnCours] = useState(false);
  const [spinner, setSpinner] = useState(false);
  const verrou = useRef(false);
  const champ = useRef<HTMLInputElement>(null);

  async function soumettre(e?: React.FormEvent) {
    e?.preventDefault();
    if (verrou.current) return;
    const err = !email.trim() ? f.erreurEmailRequis : !emailValide(email) ? f.erreurEmail : undefined;
    setErreur(err);
    if (err) {
      champ.current?.focus();
      return;
    }
    if (site) {
      setResultat("ok");
      return;
    }
    verrou.current = true;
    setEnCours(true);
    setResultat(null);
    const minuteur = window.setTimeout(() => setSpinner(true), DELAI_SPINNER);
    const r = await envoyer({ type: "prix", email: email.trim() }, { objet: p.titre, corps: `${p.email} : ${email.trim()}` });
    window.clearTimeout(minuteur);
    setSpinner(false);
    setEnCours(false);
    verrou.current = false;
    setResultat(r);
  }

  return (
    <div className="w-full max-w-[28rem]">
      <div aria-live="polite">
        {resultat === "ok" ? (
          <div>
            <p className="text-label text-ink">{p.succesTitre}</p>
            <p className="mt-1 text-meta text-ink-2">{p.succesTexte}</p>
          </div>
        ) : null}
      </div>
      {resultat !== "ok" ? (
        <form noValidate onSubmit={soumettre} aria-labelledby="prix-form-titre" className="flex flex-col gap-4">
          <h3 id="prix-form-titre" className="text-label text-ink">
            {p.titre}
          </h3>
          <Champ id="prix-email" label={p.email} erreur={erreur}>
            <Input
              ref={champ}
              id="prix-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErreur(undefined);
              }}
              {...(erreur ? { "aria-invalid": true, "aria-describedby": "prix-email-erreur" } : {})}
            />
          </Champ>
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="prix-site">{t.demo.formulaire.piege}</label>
            <input id="prix-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} />
          </div>
          <Button type="submit" className="w-full md:w-fit" aria-busy={enCours || undefined} aria-disabled={enCours || undefined}>
            {spinner ? <Spinner /> : null}
            {p.bouton}
            {spinner ? <span className="sr-only">{f.envoiEnCours}</span> : null}
          </Button>
          <p className="-mt-1 text-meta text-ink-2">{p.appui}</p>
          <AlerteEnvoi resultat={resultat} onReessayer={() => soumettre()} />
          <p className="text-meta text-ink-2">
            {p.mentionRgpd}{" "}
            <a href="/confidentialite" className="font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
              {t.demo.formulaire.lienConfidentialite}
            </a>
            .
          </p>
        </form>
      ) : null}
    </div>
  );
}
