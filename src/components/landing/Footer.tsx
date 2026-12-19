import Link from "next/link";
import { appLiens, config } from "@content/config";
import { formulaires } from "@content/formulaires";
import { services } from "@content/services";
import { Formulaire } from "@/components/formulaires/Formulaire";
import { t } from "@/lib/contenu";
import { typo } from "@/lib/typo";
import { Logo } from "./Logo";

const f = t.footer;
const lien = "inline-flex min-h-11 min-w-11 items-center text-meta font-semibold text-ink-2 hover:underline hover:underline-offset-[3px]";

function Colonne({ id, titre, liens }: { id: string; titre: string; liens: { label: string; href: string }[] }) {
  return (
    <nav aria-labelledby={id}>
      <p id={id} className="text-meta font-semibold text-ink">{titre}</p>
      <ul className="mt-1 flex flex-col">
        {liens.map((l) => (
          <li key={l.href}>
            {l.href.startsWith("/") && !l.href.includes("#") ? (
              <Link href={l.href} prefetch={false} className={lien}>{typo(l.label)}</Link>
            ) : (
              <a href={l.href} className={lien}>{typo(l.label)}</a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** S16 : pied de page, avec le formulaire de contact et les liens vers chaque page de services. */
export function Footer({ accueil = true }: { accueil?: boolean }) {
  const ancre = (h: string) => (accueil ? h.replace(/^\//, "") : h);
  const annee = new Date().getFullYear();
  const fonctionnalites = services.filter((s) => !s.fournisseur).map((s) => ({ label: s.nomCourt, href: `/${s.slug}` }));
  const entreprise = [
    { label: f.entreprise.demo, href: ancre("/#demo") },
    { label: f.entreprise.tarifs, href: ancre("/#tarifs") },
    { label: f.entreprise.faq, href: ancre("/#faq") },
    { label: f.entreprise.seConnecter, href: appLiens.connexion },
    { label: f.entreprise.creerCompte, href: appLiens.creerCompte },
    ...(config.urlAgence ? [{ label: f.entreprise.agence, href: config.urlAgence }] : []),
  ];
  return (
    <footer id="contact" className="border-t border-line bg-bg px-page pt-12 pb-8 md:pt-16">
      <div className="grille gap-y-10">
        <div className="col-span-4 md:col-span-8 xl:col-span-5">
          <a href={ancre("/#accueil")} className="-ml-1 inline-flex h-11 items-center rounded-control px-1">
            <Logo />
          </a>
          <p className="mt-3 max-w-[36ch] text-meta text-ink-2">{f.phrase}</p>
          <Formulaire def={formulaires.contact} className="mt-6 max-w-[30rem] shadow-card" />
        </div>
        <div className="col-span-4 grid grid-cols-1 content-start gap-8 sm:grid-cols-2 md:col-span-8 xl:col-span-6 xl:col-start-7">
          <Colonne id="pied-fonctionnalites" titre={f.fonctionnalites} liens={fonctionnalites} />
          <div className="flex flex-col gap-8">
            <Colonne id="pied-fournisseurs" titre={f.fournisseurs.titre} liens={f.fournisseurs.liens} />
            <Colonne id="pied-entreprise" titre={f.entreprise.titre} liens={entreprise} />
            <Colonne id="pied-legal" titre={f.legal.titre} liens={f.legal.liens} />
          </div>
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
