import Link from "next/link";
import { t } from "@/lib/contenu";
import { tl } from "@/lib/contenu-leads";
import { Logo } from "@/components/landing/Logo";

const lien = "inline-flex min-h-11 items-center text-meta font-semibold text-ink-2 hover:underline hover:underline-offset-[3px]";

/** Pied de page minimal de /leads. */
export function LeadsPied() {
  const annee = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg px-page pt-10 pb-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#accueil" className="-ml-1 inline-flex h-11 items-center gap-2 rounded-control px-1">
            <Logo />
            <span className="text-[1.375rem] leading-none font-bold tracking-[-0.02em] text-ink">{tl.marque}</span>
          </a>
          <p className="mt-2 max-w-[44ch] text-meta text-ink-2">{tl.footer.phrase}</p>
        </div>
        <ul className="flex flex-wrap gap-x-6">
          <li><Link href="/" className={lien}>{tl.retour}</Link></li>
          {t.footer.legal.liens.map((l) => (
            <li key={l.href}><a href={l.href} className={lien}>{l.label}</a></li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-col gap-2 border-t border-line pt-6 text-meta text-ink-2 md:flex-row md:justify-between">
        <p className="tabular">{t.footer.copyright(annee)}</p>
        <p>{tl.footer.marques}</p>
      </div>
    </footer>
  );
}
