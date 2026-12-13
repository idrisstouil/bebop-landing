import { config } from "./config";

// Mentions légales et confidentialité. Texte provisoire, en cours de relecture.
// Les champs inconnus s'affichent « [À compléter : …] » depuis config.editeur.

const aCompleter = (v: string | null, quoi: string) => v ?? `[À compléter : ${quoi}]`;
const e = config.editeur;
const nom = config.nom;
const editeur = aCompleter(e.raisonSociale, "raison sociale");
const contact = config.emailContact
  ? `en écrivant à ${config.emailContact}`
  : "en écrivant à l'adresse [À compléter : e-mail de contact]";

export type BlocLegal = { titre: string; paragraphes: string[]; liste?: string[] };
export type PageLegale = { titre: string; description: string; alerte: string; blocs: BlocLegal[] };

export const mentionsLegales: PageLegale = {
  titre: "Mentions légales",
  description: `Mentions légales du site de ${nom}.`,
  alerte: "Texte provisoire, en cours de relecture.",
  blocs: [
    {
      titre: "Éditeur du site",
      paragraphes: [
        `Ce site présente ${nom}, le logiciel des artisans du bâtiment.`,
      ],
      liste: [
        `Raison sociale : ${editeur}`,
        `Adresse : ${aCompleter(e.adresse, "adresse")}`,
        `SIREN : ${aCompleter(e.siren, "SIREN")}`,
        `Directeur de la publication : ${aCompleter(e.directeurPublication, "directeur de la publication")}`,
        `Contact : ${config.emailContact ?? "[À compléter : e-mail de contact]"}`,
      ],
    },
    {
      titre: "Hébergeur du site",
      paragraphes: [aCompleter(e.hebergeur, "nom, adresse et téléphone de l'hébergeur")],
    },
    {
      titre: "Contenu du site",
      paragraphes: [
        `Les captures de l'application montrées sur ce site utilisent des données fictives : entreprise, clients, adresses, numéros et montants sont inventés.`,
        `Les visuels du Showroom IA sont indicatifs, générés par IA et non contractuels.`,
        `Les fonctions marquées « Bientôt » sont en préparation : elles ne sont pas encore disponibles.`,
      ],
    },
    {
      titre: "Propriété intellectuelle",
      paragraphes: [
        `Les textes, captures et éléments graphiques de ce site appartiennent à ${editeur}, sauf mention contraire. La police Plus Jakarta Sans est utilisée sous licence SIL Open Font License 1.1.`,
      ],
    },
    {
      titre: "Cookies et mesure d'audience",
      paragraphes: [
        "Ce site ne dépose aucun cookie et n'utilise aucune mesure d'audience ni aucun script tiers.",
      ],
    },
  ],
};

export const confidentialite: PageLegale = {
  titre: "Confidentialité",
  description: `Comment ${nom} utilise les informations laissées dans les formulaires du site.`,
  alerte: "Texte provisoire, en cours de relecture.",
  blocs: [
    {
      titre: "Qui est responsable",
      paragraphes: [`Le responsable du traitement est ${editeur}, ${aCompleter(e.adresse, "adresse")}.`],
    },
    {
      titre: "Quelles données",
      paragraphes: ["Seulement ce que vous écrivez dans les formulaires du site :"],
      liste: [
        "le formulaire « Demander une démo » : votre nom, votre téléphone, et si vous les indiquez, votre entreprise, votre e-mail et votre métier ;",
        "le formulaire « Être prévenu des prix » : votre e-mail.",
      ],
    },
    {
      titre: "Pourquoi",
      paragraphes: [
        "Pour vous rappeler au sujet de la démo que vous avez demandée, et pour vous prévenir de la publication des prix. Rien d'autre : pas de démarchage, pas de lettre d'information, pas de revente.",
      ],
    },
    {
      titre: "Combien de temps",
      liste: [
        "Demande de démo : 3 ans au plus après notre dernier échange.",
        "E-mail pour les prix : jusqu'à la publication des prix.",
      ],
      paragraphes: [],
    },
    {
      titre: "Vos droits",
      paragraphes: [
        `Vous pouvez consulter, corriger ou faire effacer vos informations, vous opposer à leur utilisation ou en demander la limitation, ${contact}. Vous pouvez aussi adresser une réclamation à la CNIL (cnil.fr).`,
      ],
    },
    {
      titre: "Cookies et mesure d'audience",
      paragraphes: [
        "Ce site ne dépose aucun cookie, n'utilise aucune mesure d'audience et ne charge aucun script tiers. Il n'y a donc pas de bandeau de cookies.",
      ],
    },
  ],
};
