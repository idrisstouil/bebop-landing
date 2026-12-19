import { appLiens, config, EMAIL_CONTACT } from "./config";

// Les formulaires du site, envoyés par FormSubmit (voir FORM_ENDPOINT dans config.ts).
// `nom` est le nom du champ transmis : il apparaît tel quel dans l'e-mail reçu.
// Le champ e-mail s'appelle « email » : FormSubmit s'en sert comme adresse de réponse.

const nom = config.nom;

export type ChampFormulaire = {
  nom: string;
  label: string;
  type: "text" | "email" | "tel" | "textarea" | "select" | "cases" | "radios" | "nombre";
  requis?: boolean;
  options?: string[];
  autocomplete?: string;
  placeholder?: string;
  /** Sur toute la largeur quand le formulaire a deux colonnes. */
  large?: boolean;
};

export type Formulaire = {
  id: string;
  sujet: string;
  titre: string;
  intro?: string;
  bouton: string;
  champs: ChampFormulaire[];
};

const metiers = ["Menuiserie", "Fermetures et volets", "Pompes à chaleur", "Rénovation énergétique", "Autre"];

export const textesFormulaires = {
  facultatif: "facultatif",
  choisir: "Choisir",
  consentement: "J'accepte que ces informations servent à me répondre.",
  mentionAvant: "Vos informations servent uniquement à vous répondre. Elles transitent par FormSubmit (service d'envoi de formulaires) et arrivent dans la boîte e-mail de " + nom + ". Voir la",
  mentionLien: "politique de confidentialité",
  mentionLienHref: appLiens.confidentialite,
  secours: "Le formulaire ne répond pas ? Écrivez-nous à",
  email: EMAIL_CONTACT,
  piege: "Ne pas remplir ce champ",
};

export const formulaires = {
  contact: {
    id: "contact",
    sujet: `${nom} – Contact`,
    titre: "Nous écrire",
    bouton: "Envoyer le message",
    champs: [
      { nom: "Nom", label: "Votre nom", type: "text", requis: true, autocomplete: "name" },
      { nom: "email", label: "E-mail", type: "email", requis: true, autocomplete: "email" },
      { nom: "Téléphone", label: "Téléphone", type: "tel", autocomplete: "tel" },
      { nom: "Message", label: "Votre message", type: "textarea", requis: true, large: true },
    ],
  },
  demo: {
    id: "demo",
    sujet: `${nom} – Demande de démo`,
    titre: "Demander une démo",
    bouton: "Demander une démo",
    champs: [
      { nom: "Prénom et nom", label: "Prénom et nom", type: "text", requis: true, autocomplete: "name" },
      { nom: "Entreprise", label: "Entreprise", type: "text", requis: true, autocomplete: "organization" },
      { nom: "Métier", label: "Métier", type: "select", requis: true, options: metiers },
      { nom: "Nombre de personnes", label: "Nombre de personnes dans l'entreprise", type: "select", requis: true, options: ["1", "2 à 5", "6 à 10", "11 à 20", "Plus de 20"] },
      { nom: "email", label: "E-mail", type: "email", requis: true, autocomplete: "email" },
      { nom: "Téléphone", label: "Téléphone", type: "tel", requis: true, autocomplete: "tel" },
      { nom: "À améliorer", label: "Ce que vous voulez améliorer", type: "cases", options: ["Devis", "Relances", "Chantiers", "SAV", "Avis Google", "E-mails clients", "Prix fournisseurs"], large: true },
      { nom: "Message", label: "Un message", type: "textarea", large: true },
    ],
  },
  fournisseur: {
    id: "fournisseur",
    sujet: `${nom} – Devenir fournisseur partenaire`,
    titre: "Devenir fournisseur partenaire",
    intro: "Fabricant ou distributeur : parlez-nous de votre tarif et de vos artisans clients.",
    bouton: "Envoyer ma demande",
    champs: [
      { nom: "Entreprise", label: "Entreprise", type: "text", requis: true, autocomplete: "organization" },
      { nom: "Nom", label: "Votre nom", type: "text", requis: true, autocomplete: "name" },
      { nom: "Fonction", label: "Fonction", type: "text", autocomplete: "organization-title" },
      { nom: "email", label: "E-mail", type: "email", requis: true, autocomplete: "email" },
      { nom: "Téléphone", label: "Téléphone", type: "tel", requis: true, autocomplete: "tel" },
      { nom: "Familles de produits", label: "Familles de produits", type: "cases", options: ["Menuiseries", "Volets", "Portes d'entrée", "Portails", "Portes de garage", "Pompes à chaleur", "Autre"], large: true },
      { nom: "Format du tarif", label: "Format de votre tarif", type: "radios", requis: true, options: ["PDF", "Excel", "Autre"] },
      { nom: "Artisans clients", label: "Nombre approximatif d'artisans clients", type: "select", options: ["Moins de 50", "50 à 200", "200 à 1 000", "Plus de 1 000"] },
      { nom: "Artisans à rattacher en premier", label: "Artisans à rattacher en premier", type: "textarea", large: true },
      { nom: "Message", label: "Un message", type: "textarea", large: true },
    ],
  },
  leads: {
    id: "leads",
    sujet: `${nom} – Leads : être rappelé`,
    titre: "Être rappelé",
    bouton: "Être rappelé",
    champs: [
      { nom: "Nom", label: "Votre nom", type: "text", requis: true, autocomplete: "name" },
      { nom: "Entreprise", label: "Votre entreprise", type: "text", autocomplete: "organization" },
      { nom: "Téléphone", label: "Téléphone", type: "tel", requis: true, autocomplete: "tel" },
      { nom: "Métier", label: "Votre métier", type: "select", options: metiers },
      { nom: "Zone", label: "Votre zone d'intervention", type: "text", placeholder: "Par exemple : Montpellier et 30 km autour", autocomplete: "address-level2" },
      { nom: "Message", label: "Un message", type: "textarea" },
    ],
  },
  prix: {
    id: "prix",
    sujet: `${nom} – Être prévenu des prix`,
    titre: "Être prévenu des prix",
    bouton: "Être prévenu des prix",
    champs: [{ nom: "email", label: "Votre e-mail", type: "email", requis: true, autocomplete: "email" }],
  },
} satisfies Record<string, Formulaire>;

/** Page /merci, vers laquelle FormSubmit renvoie après chaque envoi. */
export const merci = {
  titre: "Merci, votre message est bien parti.",
  texte: config.delaiReponse
    ? `Nous vous répondons ${config.delaiReponse}, par téléphone ou par e-mail.`
    : "Nous vous répondons par téléphone ou par e-mail.",
  accueil: "Retour à l'accueil",
  creerCompte: "Créer un compte",
  creerCompteAppui: "Nous activons votre accès, vous recevez un lien par e-mail.",
};
