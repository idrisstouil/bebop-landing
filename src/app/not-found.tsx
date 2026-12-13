import Link from "next/link";
import { t } from "@/lib/contenu";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";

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
      </main>
      <Footer accueil={false} />
    </>
  );
}
