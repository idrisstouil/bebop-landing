import { config } from "@content/config";
import { fr } from "@content/fr";

/** Données structurées : SoftwareApplication, Organization et FAQPage (sans offre, note ni avis). */
export function JsonLd() {
  const url = config.siteUrl ?? undefined;
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: config.nom,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, iOS, Android",
        description: fr.meta.description,
        inLanguage: "fr",
        ...(url ? { url } : {}),
      },
      {
        "@type": "Organization",
        name: config.editeur.raisonSociale ?? config.nom,
        ...(url ? { url } : {}),
        ...(config.emailContact ? { email: config.emailContact } : {}),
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
