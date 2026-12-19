import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { tl } from "@/lib/contenu-leads";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { formulaires } from "@content/formulaires";
import { Formulaire } from "@/components/formulaires/Formulaire";
import { Icon } from "@/components/landing/Icon";
import { Section } from "@/components/landing/Section";
import { SiteAnime } from "@/components/landing/animations/SiteAnime";
import { TriAnime } from "@/components/landing/animations/TriAnime";
import { LeadsEntete } from "@/components/leads/LeadsEntete";
import { LeadsPied } from "@/components/leads/LeadsPied";

// Page cachée : accessible seulement par son lien direct. Ni indexée, ni dans le sitemap, ni liée depuis la landing.
export const metadata: Metadata = {
  title: tl.meta.title,
  description: tl.meta.description,
  robots: { index: false, follow: false },
  alternates: { canonical: null },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    title: tl.meta.title,
    description: tl.meta.description,
    url: "/leads",
    images: [{ url: "/og-beabop.png", width: 1200, height: 630, alt: tl.hero.titre }],
  },
};

const h = tl.hero;

function Numero({ n, sombre = false }: { n: number; sombre?: boolean }) {
  return (
    <span
      aria-hidden
      className={
        sombre
          ? "flex size-9 shrink-0 items-center justify-center rounded-full border border-night-line text-label text-white tabular"
          : "flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-label text-white tabular"
      }
    >
      {n}
    </span>
  );
}

export default function Page() {
  return (
    <>
      <LeadsEntete />
      <main id="contenu" tabIndex={-1} className="outline-none">
        {/* Héros */}
        <section id="accueil" aria-labelledby="accueil-titre" className="sur-couleur overflow-hidden bg-brand px-page py-section text-white">
          <div className="grille items-center gap-y-10">
            <div className="col-span-4 md:col-span-8 xl:col-span-5">
              <h1 id="accueil-titre" className="max-w-[16ch] text-display text-white md:text-[3rem]">
                {h.titre}
              </h1>
              <p className="mt-4 max-w-[48ch] text-lead text-on-brand-2">{h.sousTitre}</p>
              <div className="mt-8 flex flex-col gap-3 md:flex-row">
                <Button asChild size="lg" variant="inverse">
                  <a href="#rappel">
                    {h.bouton}
                    <ArrowRight aria-hidden />
                  </a>
                </Button>
                <Button asChild size="lg" variant="contour-clair">
                  <a href="#site">{h.secondaire}</a>
                </Button>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 xl:col-span-7">
              <SiteAnime />
            </div>
          </div>
        </section>

        {/* Proposition 1 : le site */}
        <Section id="site" fond="B">
          <p className="text-label text-brand-text">{tl.site.surtitre}</p>
          <h2 id="site-titre" className="mt-2 max-w-[22ch] text-h2 text-ink">
            {tl.site.titre}
          </h2>
          <p className="mt-4 max-w-[56ch] text-lead text-ink-2">{tl.site.lead}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {tl.site.points.map((p) => (
              <li key={p.titre} className="rounded-feature border border-line bg-bg p-5">
                <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-brand text-white">
                  <Icon name={p.icone} className="size-5" />
                </span>
                <h3 className="mt-4 text-label text-ink">{p.titre}</h3>
                <p className="mt-1 text-meta text-ink-2">{p.texte}</p>
              </li>
            ))}
          </ul>
        </Section>

        {/* Proposition 2 : le tri, bande nuit */}
        <section id="tri" aria-labelledby="tri-titre" className="sur-couleur fond-grille bg-[#161b2b] px-page py-section text-white">
          <div className="grille gap-y-10">
            <div className="col-span-4 md:col-span-8 xl:col-span-4">
              <p className="text-label text-[#8fb0ff]">{tl.tri.surtitre}</p>
              <h2 id="tri-titre" className="mt-2 max-w-[18ch] text-h2 text-white">
                {tl.tri.titre}
              </h2>
              <p className="mt-4 text-lead text-on-night-2">{tl.tri.lead}</p>
              <ol className="mt-8 flex flex-col gap-5">
                {tl.tri.etapes.map((e, i) => (
                  <li key={e.titre} className="flex gap-4">
                    <Numero n={i + 1} sombre />
                    <div className="pt-1">
                      <h3 className="text-label text-white">{e.titre}</h3>
                      <p className="mt-1 text-meta text-on-night-2">{e.texte}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="col-span-4 md:col-span-8 xl:col-span-8 xl:pt-10">
              <TriAnime />
              <p className="mt-6 flex items-start gap-3 rounded-card border border-night-line bg-[#232a3e] p-4 text-meta text-white">
                <Icon name="users" className="mt-0.5 size-4 shrink-0" />
                {tl.tri.equipe}
              </p>
            </div>
          </div>
        </section>

        {/* Comment on travaille */}
        <Section id="methode" fond="C">
          <h2 id="methode-titre" className="text-h2 text-ink">
            {tl.methode.titre}
          </h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {tl.methode.etapes.map((e, i) => (
              <li key={e.titre} className="flex gap-4 xl:flex-col">
                <Numero n={i + 1} />
                <div className="pt-1 xl:pt-0">
                  <h3 className="text-label text-ink">{e.titre}</h3>
                  <p className="mt-1 text-meta text-ink-2">{e.texte}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        {/* Questions fréquentes */}
        <Section id="faq" fond="B">
          <div className="grille gap-y-8">
            <h2 id="faq-titre" className="col-span-4 max-w-[20ch] text-h2 text-ink md:col-span-8 xl:col-span-4">
              {tl.faq.titre}
            </h2>
            <div className="col-span-4 md:col-span-8 xl:col-span-8">
              <Accordion type="multiple" className="overflow-hidden rounded-feature border border-line bg-surface shadow-card">
                {tl.faq.questions.map((q, i) => (
                  <AccordionItem key={q.question} value={`q${i}`}>
                    <AccordionTrigger>{q.question}</AccordionTrigger>
                    <AccordionContent>{q.reponse}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </Section>

        {/* Être rappelé */}
        <Section id="rappel" fond="H">
          <div className="grille items-center gap-y-10">
            <div className="col-span-4 md:col-span-8 xl:col-span-6">
              <h2 id="rappel-titre" className="max-w-[14ch] text-display text-white">
                {tl.rappel.titre}
              </h2>
              <p className="mt-4 max-w-[48ch] text-lead text-on-brand-2">{tl.rappel.lead}</p>
              <ul className="mt-8 flex flex-col gap-3">
                {tl.site.points.slice(2).map((p) => (
                  <li key={p.titre} className="flex items-start gap-3 text-meta text-white">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0" />
                    {p.titre}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-4 md:col-span-8 xl:col-span-5 xl:col-start-8">
              <div className="max-w-[28rem] xl:ml-auto">
                <Formulaire def={formulaires.leads} />
              </div>
            </div>
          </div>
        </Section>
      </main>
      <LeadsPied />
    </>
  );
}
