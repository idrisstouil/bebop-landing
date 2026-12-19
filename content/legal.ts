import { appLiens, config } from "./config";

// Mentions légales du site. Texte provisoire, en cours de relecture.
// Les champs inconnus s'affichent « [À COMPLÉTER PAR IDRISS : …] » depuis config.editeur.
// La politique de confidentialité et les conditions d'utilisation sont sur l'application (appLiens).

const aCompleter = (v: string | null, quoi: string) => v ?? `[À COMPLÉTER PAR IDRISS : ${quoi}]`;
const e = config.editeur;
const nom = config.nom;
const editeur = aCompleter(e.raisonSociale, "raison sociale");

export type BlocLegal = { titre: string; paragraphes: string[]; liste?: string[]; lien?: { label: string; href: string } };
export type PageLegale = { titre: string; description: string; alerte: string; blocs: BlocLegal[] };

export const mentionsLegales: PageLegale = {
  titre: "Mentions légales",
  description: `Mentions légales du site ${nom} : éditeur, hébergeur, contenu, formulaires et cookies.`,
  alerte: "Texte provisoire, en cours de relecture.",
  blocs: [
    {
      titre: "Éditeur du site",
      paragraphes: [`Ce site présente ${nom}, le logiciel des artisans du bâtiment.`],
      liste: [
        `Raison sociale : ${editeur}`,
        `SIRET : ${aCompleter(e.siret, "SIRET")}`,
        `Adresse : ${aCompleter(e.adresse, "adresse")}`,
        `Directeur de la publication : ${aCompleter(e.directeurPublication, "directeur de la publication")}`,
        `Contact : ${config.emailContact ?? "[À COMPLÉTER PAR IDRISS : e-mail de contact]"}`,
      ],
    },
    {
      titre: "Hébergeur du site",
      paragraphes: [aCompleter(e.hebergeur, "hébergeur : nom, adresse et téléphone")],
    },
    {
      titre: "Contenu du site",
      paragraphes: [
        "Les captures de l'application montrées sur ce site utilisent des données fictives : entreprise, clients, adresses, numéros et montants sont inventés. Les exemples chiffrés sont fictifs.",
        "Les visuels du Showroom IA sont indicatifs, générés par IA et non contractuels.",
        "Les fonctions marquées « Bientôt » sont en préparation : elles ne sont pas encore disponibles.",
      ],
    },
    {
      titre: "Formulaires",
      paragraphes: [
        `Les formulaires du site (contact, démo, fournisseur partenaire) sont envoyés par FormSubmit, un service d'envoi de formulaires, à la boîte e-mail de ${nom}. Vos informations servent uniquement à vous répondre.`,
      ],
      lien: { label: "Politique de confidentialité", href: appLiens.confidentialite },
    },
    {
      titre: "Propriété intellectuelle",
      paragraphes: [
        `Les textes, captures et éléments graphiques de ce site appartiennent à ${editeur}, sauf mention contraire. La police Plus Jakarta Sans est utilisée sous licence SIL Open Font License 1.1.`,
      ],
    },
    {
      titre: "Cookies et mesure d'audience",
      paragraphes: ["Ce site ne dépose aucun cookie et n'utilise aucune mesure d'audience ni aucun script tiers."],
    },
  ],
};
