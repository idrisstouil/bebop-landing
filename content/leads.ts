import { config } from "./config";
import type { Faq, IconName } from "./types";

// Page cachée « Beabop Leads » (/leads) : l'offre de l'agence, d'après le document de passation
// « 02-Produit-1-Agence-Sites-Ads-Qualification ». Aucun prix, aucun chiffre de résultat (§ 11, règle 1),
// aucun score ni SMS automatique : le tri est fait par l'équipe, au formulaire et au téléphone.

const nom = config.nom;
const editeurNom = config.editeur.raisonSociale ?? nom;

const mentionRgpd = config.emailContact
  ? `${editeurNom} utilise ces informations seulement pour vous rappeler au sujet de l'offre ${nom} Leads. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en écrivant à ${config.emailContact}. En savoir plus :`
  : `${editeurNom} utilise ces informations seulement pour vous rappeler au sujet de l'offre ${nom} Leads. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en nous écrivant depuis la page Confidentialité. En savoir plus :`;

export const leads = {
  meta: {
    title: `${nom} Leads : un site et des demandes de chantier, reliés à ${nom}`,
    description: `On crée votre site, on lance vos publicités, on trie les demandes. Les bonnes arrivent dans ${nom}.`,
  },
  marque: "Leads",
  retour: `Découvrir ${nom}`,
  boutonEntete: "Être rappelé",

  hero: {
    titre: `Un site qui vous ramène des chantiers, relié à votre ${nom}.`,
    sousTitre: `On crée votre site, on lance vos publicités, on trie les demandes. Les bonnes arrivent dans ${nom}.`,
    bouton: "Être rappelé",
    secondaire: "Voir comment",
  },

  site: {
    surtitre: "1. Votre site",
    titre: `Un site simple, rapide, relié à ${nom}.`,
    lead: "Vos réalisations, vos avis, votre zone et un formulaire court. Le client demande son devis, vous recevez la demande.",
    points: [
      {
        icone: "zap",
        titre: config.dureeSiteJours ? `Prêt en ${config.dureeSiteJours} jours.` : "Prêt en quelques jours.",
        texte: "Nous partons de vos photos de chantier, de vos produits et de votre zone.",
      },
      { icone: "monitor", titre: "Rapide et lisible sur téléphone.", texte: "Téléphone cliquable, pages par produit et par ville." },
      { icone: "inbox", titre: `Chaque demande arrive dans ${nom}.`, texte: "L'affaire est créée et le rappel est noté dans « À faire »." },
      { icone: "user-check", titre: "Le site vous appartient.", texte: "Site et nom de domaine à votre nom, sans location qui vous bloque." },
    ] as { icone: IconName; titre: string; texte: string }[],
  },

  tri: {
    surtitre: "2. Vos demandes",
    titre: "Des demandes triées, pas des clics.",
    lead: "Des publicités autour de chez vous, un formulaire court, et un tri avant que la demande arrive chez vous.",
    etapes: [
      { titre: "Publicités ciblées.", texte: "Sur Facebook et Instagram, autour de votre zone d'intervention." },
      { titre: "Un formulaire court.", texte: "Une question par écran : type de travaux, quantité, délai, propriétaire, code postal." },
      { titre: "Le tri de la demande.", texte: "Dans votre zone, propriétaire, délai réaliste. Les autres sont écartées." },
      { titre: `Elle arrive dans ${nom}.`, texte: "Vous rappelez : le client et son projet sont déjà dans l'affaire." },
    ],
    equipe: "Ce tri est fait par notre équipe, au formulaire puis au téléphone. Ce n'est pas un logiciel qui décide à votre place.",
  },

  methode: {
    titre: "Comment on travaille.",
    etapes: [
      { titre: "Appel de découverte.", texte: "Vos produits, votre zone, vos chantiers du moment." },
      { titre: "Création du site.", texte: "Vos réalisations, vos avis, votre formulaire relié à " + nom + "." },
      { titre: "Lancement des publicités.", texte: "Sur Facebook et Instagram, autour de chez vous." },
      { titre: "Un point chaque mois.", texte: `Ce qui a été demandé, rappelé et signé, suivi dans ${nom}.` },
    ],
  },

  faq: {
    titre: "Questions fréquentes",
    questions: [
      { question: "Le site m'appartient-il ?", reponse: "Oui. Le site, le nom de domaine et les comptes publicitaires sont à votre nom. Pas de location qui vous bloque." },
      { question: `Dois-je utiliser ${nom} ?`, reponse: `Oui : c'est là qu'arrivent les demandes, avec le rappel dans « À faire ». C'est aussi là que se lit le point du mois : demandé, rappelé, signé.` },
      { question: "Qui paie la publicité ?", reponse: "Vous, directement à Facebook et Instagram. Le budget publicitaire ne passe pas par nous." },
      { question: "En combien de temps ?", reponse: config.dureeSiteJours ? `Le site est prêt en ${config.dureeSiteJours} jours. Pour les publicités, nous en parlons à l'appel.` : "Nous en parlons à l'appel." },
      { question: "Que se passe-t-il si j'arrête ?", reponse: "Le site, le nom de domaine et les comptes publicitaires restent à vous. Pour le reste, nous en parlons à l'appel." },
    ] as Faq[],
  },

  rappel: {
    titre: "On vous rappelle.",
    lead: "Un appel de découverte, sans engagement : vos produits, votre zone, ce que vous voulez comme chantiers.",
    formulaire: {
      titre: "Être rappelé",
      nom: "Votre nom",
      entreprise: "Votre entreprise",
      telephone: "Téléphone",
      metier: "Votre métier",
      zone: "Votre zone d'intervention",
      zoneExemple: "Par exemple : Montpellier et 30 km autour",
      message: "Un message",
      facultatif: "facultatif",
      metierVide: "Choisir un métier",
      piege: "Ne pas remplir ce champ",
      bouton: "Être rappelé",
      mentionRgpd,
      lienConfidentialite: "Confidentialité",
      succesTitre: "Merci, c'est noté.",
      succesTexte: "Nous vous rappelons pour l'appel de découverte.",
      objetMail: `Demande ${nom} Leads`,
    },
  },

  footer: {
    phrase: `${nom} Leads : votre site, vos publicités, vos demandes triées dans ${nom}.`,
    marques: "Facebook et Instagram sont des marques de Meta Platforms.",
  },

  animations: {
    site: {
      equivalent: `Exemple : le site de l'artisan se construit, un client remplit le formulaire et clique sur Envoyer ; la nouvelle demande arrive dans la première colonne du tableau ${nom}.`,
      adresse: "menuiseries-durand.fr",
      artisan: "Menuiseries Durand",
      accroche: "Fenêtres, portes et volets autour de Montpellier",
      realisation: "Réalisation : 6 fenêtres PVC, Castelnau",
      avis: "« Pose propre, équipe à l'heure. » Mme F.",
      bouton: "Demander un devis",
      champs: [
        { label: "Travaux", valeur: "6 fenêtres PVC" },
        { label: "Code postal", valeur: "34170" },
        { label: "Téléphone", valeur: "06 00 00 00 12" },
      ],
      envoyer: "Envoyer",
      colonne: "Nouvelle demande",
      carte: { client: "Mme Faure", travaux: "6 fenêtres PVC" },
      existantes: [
        { client: "M. Laurent", travaux: "Porte d'entrée alu" },
      ],
      colonnesSuivantes: ["Contacté", "Visite technique"],
    },
    tri: {
      equivalent: `Exemple : deux demandes arrivent des publicités et du site. Notre équipe vérifie la zone, le statut de propriétaire et le délai ; la demande retenue arrive dans ${nom}, celle hors zone est écartée.`,
      sources: [
        { icone: "megaphone", libelle: "Facebook · Instagram" },
        { icone: "globe", libelle: "Votre site" },
      ] as { icone: IconName; libelle: string }[],
      etape: "Tri par notre équipe",
      criteres: ["Dans votre zone", "Propriétaire", "Projet sous 3 mois"],
      arrivee: `Arrive dans ${nom}`,
      retenues: [
        { source: 0, travaux: "6 fenêtres PVC", commune: "Castelnau" },
        { source: 1, travaux: "PAC air-eau", commune: "Lattes" },
        { source: 0, travaux: "Porte d'entrée alu", commune: "Pérols" },
        { source: 1, travaux: "Volets roulants", commune: "Mauguio" },
      ],
      ecartee: "Écartée · hors zone",
      ecarteeDetail: "Demande à 140 km",
    },
  },
};
