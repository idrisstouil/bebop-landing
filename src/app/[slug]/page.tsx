import { notFound } from "next/navigation";
import { config } from "@content/config";
import { services, servicesParSlug, textesServices } from "@content/services";
import { metaPage, urlAbsolue } from "@/lib/seo";
import { Footer } from "@/components/landing/Footer";
import { Nav } from "@/components/landing/Nav";
import { PageService } from "@/components/services/PageService";

// Une page statique par service, générée au build. Toute autre adresse donne la 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const s = servicesParSlug[(await params).slug];
  if (!s) return {};
  return metaPage({ titre: s.titreSeo, description: s.description, chemin: `/${s.slug}` });
}

/** Données structurées : Service, FAQPage et BreadcrumbList (sans prix, note ni avis). */
function JsonLdService({ slug }: { slug: string }) {
  const s = servicesParSlug[slug];
  const url = urlAbsolue(`/${s.slug}`);
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: s.nomCourt,
        serviceType: s.nomCourt,
        description: s.description,
        url,
        inLanguage: "fr",
        areaServed: { "@type": "Country", name: "France" },
        audience: { "@type": "BusinessAudience", audienceType: s.fournisseur ? "Fabricants et distributeurs du bâtiment" : "Artisans du bâtiment" },
        provider: { "@type": "Organization", name: config.nom, url: urlAbsolue("/") },
      },
      {
        "@type": "FAQPage",
        inLanguage: "fr",
        mainEntity: s.faq.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.reponse },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: textesServices.accueil, item: urlAbsolue("/") },
          { "@type": "ListItem", position: 2, name: s.nomCourt, item: url },
        ],
      },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }} />;
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = servicesParSlug[slug];
  if (!s) notFound();
  return (
    <>
      <Nav accueil={false} />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <PageService s={s} />
      </main>
      <Footer accueil={false} />
      <JsonLdService slug={slug} />
    </>
  );
}
