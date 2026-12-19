import { config, FORM_ENDPOINT } from "@content/config";
import type { ChampFormulaire, Formulaire as Def } from "@content/formulaires";
import { textesFormulaires as tf } from "@content/formulaires";
import { typo } from "@/lib/typo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

/*
 * Formulaire HTML envoyé directement à FormSubmit (aucun JS, aucun serveur) : il marche aussi sans JavaScript.
 * Champs cachés : _subject, _next (page /merci), _template = table ; le captcha de FormSubmit reste actif ;
 * _honey est le champ piège contre les robots. Les champs obligatoires sont vérifiés par le navigateur.
 */

const lienClasse = "font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2";
const libelle = "text-label text-ink";

function Libelle({ htmlFor, champ }: { htmlFor: string; champ: ChampFormulaire }) {
  return (
    <label htmlFor={htmlFor} className={cn(libelle, "flex flex-wrap items-baseline gap-x-1.5")}>
      {typo(champ.label)}
      {!champ.requis ? <span className="text-meta font-normal text-ink-2">({tf.facultatif})</span> : null}
    </label>
  );
}

function Champ({ champ, id }: { champ: ChampFormulaire; id: string }) {
  const requis = champ.requis || undefined;
  if (champ.type === "cases" || champ.type === "radios") {
    const radio = champ.type === "radios";
    return (
      <fieldset className={cn("flex flex-col gap-2", champ.large && "md:col-span-2")}>
        <legend className={cn(libelle, "mb-2 flex flex-wrap items-baseline gap-x-1.5")}>
          {typo(champ.label)}
          {!champ.requis ? <span className="text-meta font-normal text-ink-2">({tf.facultatif})</span> : null}
        </legend>
        <div className="flex flex-wrap gap-2">
          {champ.options!.map((o, i) => (
            <label
              key={o}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-surface px-3.5 text-meta font-semibold text-ink hover:border-ink has-[:checked]:border-brand has-[:checked]:bg-bleuet-soft"
            >
              <input
                type={radio ? "radio" : "checkbox"}
                // Cases : un champ par option (« À améliorer : Devis » = Oui), lisible tel quel dans l'e-mail reçu.
                name={radio ? champ.nom : `${champ.nom} : ${o}`}
                value={radio ? o : "Oui"}
                required={radio && i === 0 ? requis : undefined}
                className="size-4 accent-[var(--brand)]"
              />
              {typo(o)}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }
  return (
    <div className={cn("flex flex-col gap-2", champ.large && "md:col-span-2")}>
      <Libelle htmlFor={id} champ={champ} />
      {champ.type === "textarea" ? (
        <textarea
          id={id}
          name={champ.nom}
          rows={3}
          required={requis}
          className="min-h-24 w-full min-w-0 rounded-control border border-line-strong bg-surface px-3 py-2.5 text-base text-ink transition-colors duration-150 outline-none hover:border-ink focus-visible:border-ink"
        />
      ) : champ.type === "select" ? (
        <NativeSelect id={id} name={champ.nom} required={requis} defaultValue="">
          <NativeSelectOption value="" disabled={!!champ.requis}>
            {tf.choisir}
          </NativeSelectOption>
          {champ.options!.map((o) => (
            <NativeSelectOption key={o} value={o}>
              {o}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      ) : (
        <Input
          id={id}
          name={champ.nom}
          type={champ.type === "nombre" ? "number" : champ.type}
          inputMode={champ.type === "tel" ? "tel" : undefined}
          autoComplete={champ.autocomplete}
          placeholder={champ.placeholder}
          required={requis}
          className={champ.type === "tel" ? "tabular" : undefined}
        />
      )}
    </div>
  );
}

export function Formulaire({
  def,
  colonnes = 1,
  titreNiveau = "h3",
  className,
}: {
  def: Def;
  /** 2 : champs courts sur deux colonnes à partir de 768 px. */
  colonnes?: 1 | 2;
  titreNiveau?: "h2" | "h3";
  className?: string;
}) {
  const p = def.id;
  const Titre = titreNiveau;
  const base = (config.siteUrl ?? "").replace(/\/$/, "");
  return (
    <div className={cn("rounded-feature bg-surface p-6 text-ink shadow-device-h md:p-8", className)}>
      <form action={FORM_ENDPOINT} method="POST" aria-labelledby={`${p}-form-titre`} className="flex flex-col gap-5">
        <Titre id={`${p}-form-titre`} className="text-[1.375rem] leading-[1.25] font-extrabold tracking-[-0.01em]">
          {typo(def.titre)}
        </Titre>
        {def.intro ? <p className="-mt-2 text-meta text-ink-2">{typo(def.intro)}</p> : null}
        <input type="hidden" name="_subject" value={def.sujet} />
        <input type="hidden" name="_next" value={`${base}/merci`} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="Formulaire" value={def.titre} />
        {/* Champ piège : invisible pour les humains et les lecteurs d'écran. */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${p}-honey`}>{tf.piege}</label>
          <input id={`${p}-honey`} type="text" name="_honey" tabIndex={-1} autoComplete="off" />
        </div>
        <div className={cn("grid gap-5", colonnes === 2 && "md:grid-cols-2")}>
          {def.champs.map((c) => (
            <Champ key={c.nom} champ={c} id={`${p}-${c.nom.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-")}`} />
          ))}
        </div>
        <label className="flex min-h-11 cursor-pointer items-start gap-3 text-meta text-ink">
          <input type="checkbox" name="Accord" value="Oui" required className="mt-0.5 size-5 shrink-0 accent-[var(--brand)]" />
          <span>{typo(tf.consentement)}</span>
        </label>
        <Button type="submit" className="w-full md:w-fit">
          {typo(def.bouton)}
        </Button>
        <p className="text-meta text-ink-2">
          {typo(tf.mentionAvant)}{" "}
          <a href={tf.mentionLienHref} className={lienClasse}>
            {typo(tf.mentionLien)}
          </a>
          .
        </p>
        <p className="text-meta text-ink-2">
          {typo(tf.secours)}{" "}
          <a href={`mailto:${tf.email}?subject=${encodeURIComponent(def.sujet)}`} className={lienClasse}>
            {tf.email}
          </a>
          .
        </p>
      </form>
    </div>
  );
}
