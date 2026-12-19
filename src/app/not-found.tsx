import Link from "next/link";
import { services } from "@content/services";
import { t } from "@/lib/contenu";
import { typo } from "@/lib/typo";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";

export const metadata = { title: { absolute: `${t.notFound.titre}` }, robots: { index: false, follow: true } };

/** 404 utile : retour à l'accueil et liens vers chaque page de services. */
export default function NotFound() {
  return (
    <>
      <Nav accueil={false} />
      <main id="contenu" tabIndex={-1} className="bg-surface px-page py-section outline-none">
        <h1 className="text-h2 text-ink">{t.notFound.titre}</h1>
        <p className="mt-4 text-lead text-ink-2">{t.notFound.texte}</p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/">{t.notFound.lien}</Link>
        </Button>
        <h2 className="mt-12 text-h3 text-ink">{t.notFound.services}</h2>
        <ul className="mt-4 grid gap-x-8 md:grid-cols-2 xl:grid-cols-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} prefetch={false} className="inline-flex min-h-11 items-center font-semibold text-brand-text underline decoration-1 underline-offset-[3px] hover:decoration-2">
                {typo(s.nomCourt)}
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer accueil={false} />
    </>
  );
}
