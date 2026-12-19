import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { appLiens } from "@content/config";
import { formulaires } from "@content/formulaires";
import { servicesParSlug, textesServices, type Service } from "@content/services";
import type { Capture } from "@content/types";
import { teintes } from "@/lib/teintes";
import { typo } from "@/lib/typo";
import { cn } from "@/lib/utils";
import { Formulaire } from "@/components/formulaires/Formulaire";
import { CaptureSeule } from "@/components/landing/CaptureAttendue";
import { Icon } from "@/components/landing/Icon";
import { Section } from "@/components/landing/Section";
import { Button } from "@/components/ui/button";

const ts = textesServices;
const lienTexte = "font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2";

function Visuel({ capture, service }: { capture: Capture; service: Service }) {
  return <CaptureSeule capture={capture} panneau={service.panneau} />;
}

function Appels({ s, surCouleur = false }: { s: Service; surCouleur?: boolean }) {
  if (s.fournisseur) {
    return (
      <div className="flex flex-col gap-3 md:flex-row">
        <Button asChild size="lg" variant={surCouleur ? "inverse" : "default"}>
          <a href="#devenir-fournisseur">{typo(ts.ctaFournisseurTitre)}</a>
        </Button>
      </div>
    );
  }
  return (
    <div>
      <div className="flex flex-col gap-3 md:flex-row">
        <Button asChild size="lg" variant={surCouleur ? "inverse" : "default"}>
          <a href={appLiens.creerCompte}>Créer un compte</a>
        </Button>
        <Button asChild size="lg" variant={surCouleur ? "contour-clair" : "outline"}>
          <Link href="/#demo">Demander une démo</Link>
        </Button>
      </div>
      <p className={cn("mt-3 text-meta", surCouleur ? "text-white/85" : "text-ink-2")}>
        {typo("Nous activons votre accès, vous recevez un lien par e-mail.")}
      </p>
    </div>
  );
}

/** Page de service (référencement) : problème, étapes, cas d'usage, exemple, FAQ, appel, liens. */
export function PageService({ s }: { s: Service }) {
  const c = teintes[s.teinte];
  const autres = s.liens.map((slug) => servicesParSlug[slug]).filter(Boolean);
  return (
    <>
      {/* En-tête de page */}
      <section aria-labelledby="service-titre" className={cn("px-page pt-10 pb-section md:pt-14", c.pastel)}>
        <nav aria-label="Fil d'Ariane">
          <ol className="flex flex-wrap items-center gap-1 text-meta text-ink-2">
            <li>
              <Link href="/" className="inline-flex min-h-11 items-center font-semibold hover:underline">
                {ts.accueil}
              </Link>
            </li>
            <li aria-hidden>
              <ChevronRight className="size-4" />
            </li>
            <li aria-current="page" className="font-semibold text-ink">
              {typo(s.nomCourt)}
            </li>
          </ol>
        </nav>
        <div className="mt-4 max-w-[52rem]">
          <span aria-hidden className={cn("flex size-14 items-center justify-center rounded-2xl", c.plein)}>
            <Icon name={s.icone} className={cn("size-7", c.surPlein)} />
          </span>
          <h1 id="service-titre" className="mt-6 text-display text-[2rem] text-ink md:text-[2.5rem] xl:text-[3rem]">
            {typo(s.h1)}
          </h1>
          <p className="mt-5 max-w-[56ch] text-lead text-ink-2">{typo(s.chapeau)}</p>
          <div className="mt-8">
            <Appels s={s} />
          </div>
        </div>
      </section>

      {/* Le problème */}
      <Section id="probleme" fond="B">
        <div className="grille gap-y-6">
          <div className="col-span-4 md:col-span-8 xl:col-span-5">
            <h2 id="probleme-titre" className="max-w-[22ch] text-h2 text-ink">
              {typo(s.probleme.titre)}
            </h2>
          </div>
          <div className="col-span-4 md:col-span-8 xl:col-span-6 xl:col-start-7">
            <p className="text-lead text-ink-2">{typo(s.probleme.texte)}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {s.probleme.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-body text-ink">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-ink-2" />
                  {typo(p)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Comment Beabop règle ça */}
      <Section id="etapes" fond="C">
        <h2 id="etapes-titre" className="max-w-[22ch] text-h2 text-ink">
          {typo(s.solution.titre)}
        </h2>
        <ol className="mt-10 flex flex-col gap-12 md:gap-16">
          {s.solution.etapes.map((e, i) => (
            <li key={e.titre} className="grille items-center gap-y-6">
              <div className={cn("col-span-4 md:col-span-8", e.capture ? "xl:col-span-5" : "xl:col-span-8", e.capture && i % 2 === 1 && "xl:col-start-8 xl:row-start-1")}>
                <span aria-hidden className={cn("flex size-10 items-center justify-center rounded-full text-base font-extrabold tabular", c.plein, c.surPlein)}>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-h3 text-ink">{typo(e.titre)}</h3>
                <p className="mt-2 max-w-[52ch] text-body text-ink-2">{typo(e.texte)}</p>
              </div>
              {e.capture ? (
                <div className={cn("col-span-4 md:col-span-8 xl:col-span-6", i % 2 === 1 ? "xl:col-start-1 xl:row-start-1" : "xl:col-start-7")}>
                  <Visuel capture={e.capture} service={s} />
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Section>

      {/* Cas d'usage */}
      <Section id="cas" fond="B">
        <h2 id="cas-titre" className="text-h2 text-ink">
          {ts.casTitre}
        </h2>
        <ul className={cn("mt-8 grid gap-6", s.cas.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
          {s.cas.map((k) => (
            <li key={k.titre} className="rounded-feature border border-line bg-surface p-6 shadow-card">
              <p className={cn("inline-flex rounded-full px-3 py-1 text-meta font-semibold", c.pastel, "text-ink")}>{typo(k.metier)}</p>
              <h3 className="mt-4 text-h3 text-ink">{typo(k.titre)}</h3>
              <p className="mt-2 text-body text-ink-2">{typo(k.texte)}</p>
            </li>
          ))}
        </ul>
        {s.exemple ? (
          <aside aria-labelledby="exemple-titre" className={cn("mt-10 rounded-feature p-6 md:p-8", c.pastel)}>
            <h3 id="exemple-titre" className="text-h3 text-ink">
              {typo(s.exemple.titre)}
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {s.exemple.lignes.map((l) => (
                <li key={l} className="tabular text-body text-ink">
                  {typo(l)}
                </li>
              ))}
            </ul>
            {s.exemple.note ? <p className="mt-4 text-meta text-ink-2">{typo(s.exemple.note)}</p> : null}
          </aside>
        ) : null}
      </Section>

      {/* FAQ : <details> natif, lisible sans JavaScript et par les moteurs. */}
      <Section id="faq" fond="C">
        <div className="grille gap-y-8">
          <div className="col-span-4 md:col-span-8 xl:col-span-4">
            <h2 id="faq-titre" className="text-h2 text-ink">
              {ts.faqTitre}
            </h2>
          </div>
          <div className="col-span-4 overflow-hidden rounded-feature border border-line bg-surface shadow-card md:col-span-8 xl:col-span-8">
            {s.faq.map((q) => (
              <details key={q.question} className="group border-b border-line last:border-b-0">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-bold text-ink [&::-webkit-details-marker]:hidden">
                  <h3 className="text-body font-bold">{typo(q.question)}</h3>
                  <ChevronRight aria-hidden className="size-5 shrink-0 transition-transform group-open:rotate-90 motion-reduce:transition-none" />
                </summary>
                <p className="px-5 pb-5 text-body text-ink-2">{typo(q.reponse)}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Appel à l'action */}
      {s.fournisseur ? (
        <Section id="devenir-fournisseur" fond="H" className="scroll-mt-20">
          <div className="grille items-start gap-y-10">
            <div className="col-span-4 md:col-span-8 xl:col-span-4">
              <h2 id="devenir-fournisseur-titre" className="text-h2 text-white">
                {typo(ts.ctaFournisseurSection)}
              </h2>
              <p className="mt-4 text-lead text-white/85">{typo(formulaires.fournisseur.intro ?? "")}</p>
            </div>
            <div className="col-span-4 md:col-span-8 xl:col-span-7 xl:col-start-6">
              <Formulaire def={formulaires.fournisseur} colonnes={2} />
            </div>
          </div>
        </Section>
      ) : (
        <Section id="essayer" fond="H">
          <h2 id="essayer-titre" className="max-w-[22ch] text-h2 text-white">
            {typo(ts.ctaTitre)}
          </h2>
          <p className="mt-4 max-w-[52ch] text-lead text-white/85">{typo(ts.ctaTexte)}</p>
          <div className="mt-8">
            <Appels s={s} surCouleur />
          </div>
        </Section>
      )}

      {/* À lire aussi */}
      <Section id="liens" fond="B">
        <h2 id="liens-titre" className="text-h2 text-ink">
          {ts.liensTitre}
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {autres.map((a) => (
            <li key={a.slug}>
              <Link href={`/${a.slug}`} prefetch={false} className="group flex h-full flex-col rounded-feature border border-line bg-surface p-6 shadow-card transition-shadow hover:shadow-device">
                <span aria-hidden className={cn("flex size-11 items-center justify-center rounded-xl", teintes[a.teinte].pastel)}>
                  <Icon name={a.icone} className={cn("size-6", teintes[a.teinte].texte)} />
                </span>
                <span className="mt-4 text-h3 text-ink group-hover:underline">{typo(a.nomCourt)}</span>
                <span className="mt-2 text-meta text-ink-2">{typo(a.description)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <Link href="/#modules" className={cn("inline-flex min-h-11 items-center gap-2", lienTexte)}>
            {ts.autresFonctions}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
        </p>
      </Section>
    </>
  );
}
