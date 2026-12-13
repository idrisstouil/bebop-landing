import { config } from "@content/config";
import { t } from "@/lib/contenu";
import { Logo } from "./Logo";

const f = t.footer;
const lien = "inline-flex min-h-11 min-w-11 items-center text-meta font-semibold text-ink-2 hover:underline hover:underline-offset-[3px]";

/** S16 : pied de page. */
export function Footer({ accueil = true }: { accueil?: boolean }) {
  const ancre = (h: string) => (accueil ? h.replace(/^\//, "") : h);
  const annee = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg px-page pt-12 pb-8 md:pt-16">
      <div className="grille gap-y-10">
        <div className="col-span-4 md:col-span-8 xl:col-span-4">
          <a href={ancre("/#accueil")} className="-ml-1 inline-flex h-11 items-center rounded-control px-1">
            <Logo />
          </a>
          <p className="mt-3 max-w-[36ch] text-meta text-ink-2">{f.phrase}</p>
        </div>
        <div className="col-span-4 grid gap-8 md:col-span-8 md:grid-cols-3 xl:col-span-8">
          <nav aria-labelledby="pied-produit">
            <p id="pied-produit" className="text-meta font-semibold text-ink">{f.produit.titre}</p>
            <ul className="mt-2 flex flex-col gap-y-2">
              {f.produit.liens.map((l) => (
                <li key={l.href}>
                  <a href={ancre(l.href)} className={lien}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="pied-entreprise">
            <p id="pied-entreprise" className="text-meta font-semibold text-ink">{f.entreprise.titre}</p>
            <ul className="mt-2 flex flex-col gap-y-2">
              <li><a href={ancre("/#demo")} className={lien}>{f.entreprise.demo}</a></li>
              {config.urlAppli ? <li><a href={config.urlAppli} className={lien}>{f.entreprise.seConnecter}</a></li> : null}
              {config.urlAgence ? <li><a href={config.urlAgence} className={lien}>{f.entreprise.agence}</a></li> : null}
            </ul>
          </nav>
          <nav aria-labelledby="pied-legal">
            <p id="pied-legal" className="text-meta font-semibold text-ink">{f.legal.titre}</p>
            <ul className="mt-2 flex flex-col gap-y-2">
              {f.legal.liens.map((l) => (
                <li key={l.href}><a href={l.href} className={lien}>{l.label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-meta text-ink-2 md:flex-row md:justify-between">
        <p className="tabular">{f.copyright(annee)}</p>
        <div className="md:text-right">
          <p>{f.captures}</p>
          {f.marques.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
      </div>
    </footer>
  );
}
