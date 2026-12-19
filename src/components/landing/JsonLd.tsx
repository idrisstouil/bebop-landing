import { config } from "@content/config";
import { fr } from "@content/fr";
import { urlAbsolue } from "@/lib/seo";

/**
 * Données structurées de l'accueil : Organization, WebSite, SoftwareApplication et FAQPage.
 * Sans offre chiffrée, sans note ni avis (aggregateRating) tant qu'il n'y a ni prix publiés ni vrais avis.
 */
export function JsonLd() {
  const url = urlAbsolue("/");
  const org = `${url.replace(/\/$/, "")}/#organisation`;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": org,
        name: config.nom,
        url,
        logo: urlAbsolue("/apple-icon.png"),
        ...(config.emailContact ? { email: config.emailContact } : {}),
        ...(config.editeur.raisonSociale ? { legalName: config.editeur.raisonSociale } : {}),
      },
      {
        "@type": "WebSite",
        name: config.nom,
        url,
        inLanguage: "fr",
        publisher: { "@id": org },
      },
      {
        "@type": "SoftwareApplication",
        name: config.nom,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: fr.meta.description,
        inLanguage: "fr",
        url,
        publisher: { "@id": org },
      },
      {
        "@type": "FAQPage",
        inLanguage: "fr",
        mainEntity: fr.faq.questions.map((q) => ({
          "@type": "Question",
          name: q.question,
          acceptedAnswer: { "@type": "Answer", text: q.reponse },
        })),
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees).replace(/</g, "\\u003c") }}
    />
  );
}
