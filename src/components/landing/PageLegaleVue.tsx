import type { PageLegale } from "@content/legal";
import { typo } from "@/lib/typo";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** Gabarit des pages légales : même barre, même pied. */
export function PageLegaleVue({ page }: { page: PageLegale }) {
  return (
    <>
      <Nav accueil={false} />
      <main id="contenu" tabIndex={-1} className="bg-surface px-page py-section outline-none">
        <article className="max-w-[62ch]">
          <h1 className="text-h2 text-ink">{typo(page.titre)}</h1>
          <Alert variant="neutre" role="note" className="mt-6">
            <AlertTitle className="col-start-1 col-end-3">{typo(page.alerte)}</AlertTitle>
          </Alert>
          {page.blocs.map((b) => (
            <section key={b.titre} className="mt-10">
              <h2 className="text-h3 text-ink">{typo(b.titre)}</h2>
              {b.paragraphes.map((p) => (
                <p key={p} className="mt-3 text-body text-ink-2">{typo(p)}</p>
              ))}
              {b.liste ? (
                <ul className="mt-3 list-disc pl-5 text-body text-ink-2 marker:text-ink-2">
                  {b.liste.map((x) => (
                    <li key={x} className="mt-1">{typo(x)}</li>
                  ))}
                </ul>
              ) : null}
              {b.lien ? (
                <p className="mt-3">
                  <a href={b.lien.href} className="inline-flex min-h-11 items-center font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
                    {typo(b.lien.label)}
                  </a>
                </p>
              ) : null}
            </section>
          ))}
        </article>
      </main>
      <Footer accueil={false} />
    </>
  );
}
