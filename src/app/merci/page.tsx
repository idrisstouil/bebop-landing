import Link from "next/link";
import { appLiens, config } from "@content/config";
import { merci } from "@content/formulaires";
import { metaPage } from "@/lib/seo";
import { typo } from "@/lib/typo";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";

// Page de retour de FormSubmit : jamais indexée, absente du sitemap, bloquée dans robots.txt.
export const metadata = metaPage({
  titre: `Merci : ${config.nom}`,
  description: "Votre message est bien parti. Nous vous répondons rapidement.",
  chemin: "/merci",
  indexer: false,
});

export default function Merci() {
  return (
    <>
      <Nav accueil={false} />
      <main id="contenu" tabIndex={-1} className="bg-surface px-page py-section outline-none">
        <h1 className="max-w-[22ch] text-h2 text-ink">{typo(merci.titre)}</h1>
        <p className="mt-4 max-w-[52ch] text-lead text-ink-2">{typo(merci.texte)}</p>
        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <Button asChild size="lg">
            <Link href="/">{typo(merci.accueil)}</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={appLiens.creerCompte}>{typo(merci.creerCompte)}</a>
          </Button>
        </div>
        <p className="mt-3 text-meta text-ink-2">{typo(merci.creerCompteAppui)}</p>
      </main>
      <Footer accueil={false} />
    </>
  );
}
