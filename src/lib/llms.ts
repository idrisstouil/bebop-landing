import { config } from "@content/config";
import { fr } from "@content/fr";
import { services } from "@content/services";
import { urlAbsolue } from "./seo";

// Fichiers pour les moteurs d'IA, au format llmstxt.org : un titre, une phrase en citation, puis des listes de liens.

const phrase = `${config.nom} est le logiciel des artisans du bâtiment (menuiserie, fermetures, pompes à chaleur, rénovation) : demandes, devis, relances, prix fournisseurs, chantiers, SAV et avis Google, sur téléphone et PC. L'IA propose, l'artisan valide : rien n'est envoyé à un client sans lui.`;

export function llmsTxt() {
  const lignes = [
    `# ${config.nom}`,
    "",
    `> ${phrase}`,
    "",
    "Les exemples chiffrés du site sont fictifs et marqués comme tels. Aucun prix n'est publié pour l'instant.",
    "",
    "## Accueil",
    "",
    `- [${config.nom}](${urlAbsolue("/")}): ${fr.meta.description}`,
    "",
    "## Fonctionnalités",
    "",
    ...services.filter((s) => !s.fournisseur).map((s) => `- [${s.nomCourt}](${urlAbsolue(`/${s.slug}`)}): ${s.description}`),
    "",
    "## Fournisseurs",
    "",
    ...services.filter((s) => s.fournisseur).map((s) => `- [${s.nomCourt}](${urlAbsolue(`/${s.slug}`)}): ${s.description}`),
    "",
    "## Optional",
    "",
    `- [Texte complet des pages de services](${urlAbsolue("/llms-full.txt")}): toutes les pages de services en texte brut.`,
    `- [Mentions légales](${urlAbsolue("/mentions-legales")}): éditeur et hébergeur du site.`,
    "",
  ];
  return lignes.join("\n");
}

export function llmsFullTxt() {
  const blocs = services.map((s) => {
    const l: string[] = [
      `## ${s.h1}`,
      "",
      `Adresse : ${urlAbsolue(`/${s.slug}`)}`,
      "",
      s.chapeau,
      "",
      `### ${s.probleme.titre}`,
      "",
      s.probleme.texte,
      "",
      ...s.probleme.points.map((p) => `- ${p}`),
      "",
      `### ${s.solution.titre}`,
      "",
      ...s.solution.etapes.map((e, i) => `${i + 1}. ${e.titre} ${e.texte}`),
      "",
      "### Cas d'usage",
      "",
      ...s.cas.map((c) => `- ${c.metier} : ${c.titre} ${c.texte}`),
      "",
    ];
    if (s.exemple) l.push(`### ${s.exemple.titre}`, "", ...s.exemple.lignes.map((x) => `- ${x}`), ...(s.exemple.note ? ["", s.exemple.note] : []), "");
    l.push("### Questions fréquentes", "", ...s.faq.flatMap((q) => [`**${q.question}**`, "", q.reponse, ""]));
    return l.join("\n");
  });
  return [`# ${config.nom} : pages de services`, "", `> ${phrase}`, "", ...blocs].join("\n");
}
