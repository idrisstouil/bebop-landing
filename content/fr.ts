import { appLiens, assistantsExternes, config } from "./config";
import { nombreModules } from "./modules";
import type { Capture, Fait, Faq, IconName, LigneTarif, Teinte } from "./types";

// Tous les textes de la page. Écrits avec des espaces normales : typo() pose les insécables au rendu.
// Chaque « Beabop » s'écrit avec ${config.nom}.

const nom = config.nom;
const C = "/assets/captures/";

export const captures = {
  pipelineTableauPc: { src: `${C}pipeline-tableau-pc.png`, alt: "Tableau des affaires en quatre colonnes : Nouvelle demande, Contacté, Visite technique, Devis envoyé, avec la prochaine action de chaque client." },
  pipelineAFaireMobile: { src: `${C}pipeline-a-faire-mobile.png`, alt: "Écran À faire sur téléphone : rappels en retard et appels à passer maintenant, avec de grands boutons Appeler." },
  ficheAffairePc: { src: `${C}fiche-affaire-pc.png`, alt: "Fiche d'une affaire : client et commune, étape Devis envoyé, boutons Appeler, SMS, Itinéraire et action du moment, Relancer." },
  nouvelleDemandeMobile: { src: `${C}nouvelle-demande-mobile.png`, alt: "Saisie rapide d'une nouvelle demande sur téléphone : téléphone, nom, commune, souhait du client." },
  devisEditeurPc: { src: `${C}devis-editeur-pc.png`, alt: "Éditeur de devis : lignes avec pièce, dimensions en millimètres, quantité, prix et TVA à 5,5, 10 ou 20 %, total TTC en bas." },
  devisVerifierMobile: { src: `${C}devis-verifier-mobile.png`, alt: "Écran Vérifier avant d'envoyer : adresse de la cliente, message et récapitulatif du devis. Rien ne part sans votre validation." },
  showroomCatalogueMobile: { src: `${C}showroom-catalogue-mobile.png`, alt: "Catalogue du Showroom sur téléphone : fenêtres, porte d'entrée et volets roulants avec leurs teintes." },
  vitrineProduitsMobile: { src: `${C}vitrine-produits-mobile.png`, alt: "Page du client : il choisit le produit et la teinte, ici gris anthracite, pour la photo de sa façade." },
  vitrineResultatMobile: { src: `${C}vitrine-resultat-mobile.png`, alt: "Visuel avant et après de la façade avec les nouvelles fenêtres, curseur de comparaison et bouton Je veux ce modèle. Visuel indicatif généré par IA, non contractuel." },
  avisFicheDemandePc: { src: `${C}avis-fiche-demande-pc.png`, alt: "Bloc Avis d'un chantier réceptionné : demande envoyée le 05/12, rappels prévus, bouton Montrer le QR." },
  avisQrMobile: { src: `${C}avis-qr-mobile.png`, alt: "QR code plein écran à montrer au client pour qu'il laisse son avis Google." },
  ficheAffaireJournalPc: { src: `${C}fiche-affaire-journal-pc.png`, alt: "Fiche d'une affaire sur ordinateur : action du moment, devis et projet à gauche, journal daté de tout ce qui s'est passé à droite." },
  ficheAffaireMobile: { src: `${C}fiche-affaire-mobile.png`, alt: "Fiche d'une affaire sur téléphone : gros boutons Appeler, SMS et Itinéraire, puis l'action du jour." },
  ficheAffaireJournalMobile: { src: `${C}fiche-affaire-journal-mobile.png`, alt: "Journal d'une affaire sur téléphone : demande reçue, client joint, visite faite, étape changée, note ajoutée." },
  pipelineAFairePc: { src: `${C}pipeline-a-faire-pc.png`, alt: "Écran À faire sur ordinateur : rappels en retard, rappels du moment, visites et devis à relancer de la journée, avec un bouton Appeler." },
  pipelineTableauMobile: { src: `${C}pipeline-tableau-mobile.png`, alt: "Tableau des affaires sur téléphone : colonne Nouvelle demande avec le montant estimé et la date de rappel de chaque client." },
  nouvelleDemandePc: { src: `${C}nouvelle-demande-pc.png`, alt: "Panneau Nouvelle demande sur ordinateur : coller le texte reçu, téléphone, nom, commune, e-mail et souhait du client, message d'accueil coché." },
  devisEditeurMobile: { src: `${C}devis-editeur-mobile.png`, alt: "Ligne d'un devis sur téléphone : pièce, désignation, largeur et hauteur en millimètres, quantité, prix unitaire HT." },
  devisTotauxPc: { src: `${C}devis-totaux-pc.png`, alt: "Totaux d'un devis : total HT, TVA à 5,5 % et à 10 % calculées ligne par ligne, total TTC, boutons Aperçu et Envoyer." },
  devisTotauxMobile: { src: `${C}devis-totaux-mobile.png`, alt: "Totaux d'un devis sur téléphone : TVA à 5,5 % et à 10 %, total TTC et bouton Envoyer." },
  avisActivationPc: { src: `${C}avis-activation-pc.png`, alt: "Écran Vos demandes d'avis : le message que reçoit le client avec le lien vers la fiche Google, et le bouton pour activer les demandes." },
  avisActivationMobile: { src: `${C}avis-activation-mobile.png`, alt: "Activation des demandes d'avis sur téléphone : le texte de l'e-mail envoyé au client après le chantier." },
  avisFicheRecuPc: { src: `${C}avis-fiche-recu-pc.png`, alt: "Fiche d'un chantier réceptionné : avis reçu le 07/12, les rappels sont arrêtés, l'appli ne montre pas la note." },
  avisFicheRecuMobile: { src: `${C}avis-fiche-recu-mobile.png`, alt: "Bloc Avis d'un chantier sur téléphone : avis reçu, rappels arrêtés, bouton Montrer le QR." },
  showroomCataloguePc: { src: `${C}showroom-catalogue-pc.png`, alt: "Catalogue du Showroom sur ordinateur : vos produits et leurs teintes, prêts à montrer sur la photo du client." },
  vitrineResultatPc: { src: `${C}vitrine-resultat-pc.png`, alt: "Visuel avant et après de la façade avec les nouvelles fenêtres, sur ordinateur. Visuel indicatif généré par IA, non contractuel." },
  chantierPlanningPc: { src: `${C}chantier-planning-pc.png`, alt: "Planning des poses de la semaine : chaque jour, les chantiers avec la commune, les travaux, le créneau et les poseurs, et l'état de la date prévenue au client." },
  chantierPvMobile: { src: `${C}chantier-pv-mobile.png`, alt: "PV de réception sur téléphone : le client écrit son nom et signe au doigt dans le cadre." },
  chantierPvReserveMobile: { src: `${C}chantier-pv-reserve-mobile.png`, alt: "Réception avec réserves sur téléphone : la réserve est décrite et sa photo est jointe." },
  savFichePc: { src: `${C}sav-fiche-pc.png`, alt: "Fiche d'un SAV : ce que le client a écrit, ses photos, le classement Réglage et Sous garantie choisi par l'artisan, les notes et le journal." },
  savFormulaireMobile: { src: `${C}sav-formulaire-mobile.png`, alt: "Formulaire SAV que le client ouvre en scannant le QR : il décrit son problème et ajoute ses photos." },
  assistantChatMobile: { src: `${C}assistant-chat-mobile.png`, alt: "Conversation avec l'assistant sur téléphone : il propose de créer une demande, « Proposition, pas encore enregistrée », avec les boutons Confirmer et Annuler." },
  assistantOutilsPc: { src: `${C}assistant-outils-pc.png`, alt: "Écran Ce que l'IA peut faire : le compte à utiliser, l'adresse du serveur MCP à copier, les IA reliées et les outils de l'assistant module par module." },
} satisfies Record<string, Capture>;

// Captures attendues (mise à jour v3) : pas encore livrées. Tant qu'un fichier manque, son emplacement montre
// le panneau du module (jamais une fausse interface), et la construction le signale.
export const capturesAttendues = {
  fournisseursRecherchePc: { src: `${C}fournisseurs-recherche-pc.png`, alt: "Page Fournisseurs : un produit configuré avec ses cotes et ses options, son prix d'achat et le prix de vente calculé avec le coefficient de l'artisan." },
  fournisseursDevisLignePc: { src: `${C}fournisseurs-devis-ligne-pc.png`, alt: "Devis avec une ligne ajoutée depuis le catalogue du fournisseur : le client ne verra que le prix de vente." },
  fournisseurImportPointsPc: { src: `${C}fournisseur-import-points-pc.png`, alt: "Espace fournisseur : les points à vérifier après la lecture du tarif par l'IA, avant publication." },
  emailsRecusListeMobile: { src: `${C}emails-recus-liste-mobile.png`, alt: "Liste des e-mails reçus sur téléphone, classés : nouvelle demande, client connu, devis fournisseur, réclamation." },
  emailsRecusPropositionPc: { src: `${C}emails-recus-proposition-pc.png`, alt: "Un e-mail reçu ouvert, avec la proposition « Créer l'affaire » à valider par l'artisan." },
  relanceAFaireMobile: { src: `${C}relance-a-faire-mobile.png`, alt: "Relance de devis préparée dans « À faire », prête à relire et à envoyer." },
  pointDuMatinEmailMobile: { src: `${C}point-du-matin-email-mobile.png`, alt: "E-mail « Votre journée » reçu à 7 h : rappels du jour, poses de la semaine, devis à relancer, SAV ouverts." },
} satisfies Record<string, Capture>;

/** Remplaçant « panneau du module » (§ 4.6) : jamais de fausse interface. */
export type PanneauModule = { icone: Fait["icone"]; teinte: Teinte; titre: string; lignes: string[] };


export const fr = {
  meta: {
    title: `${nom} : logiciel 360 pour les artisans du bâtiment`,
    description: "Le CRM des artisans du bâtiment : demandes, devis, relances, prix fournisseurs, chantiers, SAV et avis Google, sur téléphone et PC. Vous validez tout.",
    navigateurAdresse: nom,
  },

  nav: {
    nom,
    evitement: "Aller au contenu",
    liens: [
      { label: "Fonctionnalités", href: "#modules" },
      { label: "Assistant IA", href: "#assistant" },
      { label: "Fournisseurs", href: "/espace-fournisseur" },
      { label: "Tarifs", href: "#tarifs" },
    ],
    seConnecter: "Se connecter",
    creerCompte: "Créer un compte",
    creerCompteAppui: "Nous activons votre accès, vous recevez un lien par e-mail.",
    demo: "Demander une démo",
    demoCourt: "Démo",
    ouvrirMenu: "Ouvrir le menu",
    fermerMenu: "Fermer",
    titreMenu: "Menu",
    ariaNav: "Principale",
  },

  hero: {
    titre: "De l'appel du client à l'avis Google, tout s'enchaîne seul.",
    sousTitre: "Demandes, devis dictés à la voix, showroom sur la photo de la maison, chantiers et avis : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. L'IA prépare, vous validez.",
    fait: "Rien ne part chez vos clients sans votre validation.",
    appui: "Pensé pour la camionnette, utilisable au bureau.",
    boutonPrincipal: "Demander une démo",
    boutonSecondaire: "Créer un compte",
    appuiCompte: "Créer un compte : nous activons votre accès, vous recevez un lien par e-mail.",
  },

  vedettes: {
    titre: "Toute votre entreprise au même endroit.",
    pastilles: [
      { icone: "square-kanban", teinte: "bleuet", nom: "Suivi des affaires", texte: "Chaque matin, vous savez qui rappeler.", href: "#affaires" },
      { icone: "mic", teinte: "soleil", nom: "Devis à la voix", texte: "Vous dictez les cotes, le devis est prêt.", href: "#devis" },
      { icone: "scan-eye", teinte: "prune", nom: "Showroom IA", texte: "Vos fenêtres sur la photo de sa maison.", href: "#showroom" },
      { icone: "hard-hat", teinte: "indigo", nom: "Chantiers et planning", texte: "Vos poses planifiées, le PV signé sur le téléphone.", href: "#chantiers" },
      { icone: "star", teinte: "pomme", nom: "Avis Google", texte: "Chaque chantier fini rapporte un avis.", href: "#avis" },
      { icone: "wrench", teinte: "sapin", nom: "SAV", texte: "Un QR à scanner, le souci arrive sur le bon chantier.", href: "#sav" },
      { icone: "sparkles", teinte: "violet", nom: "Assistant IA", texte: "Pilotez votre entreprise en lui parlant.", href: "#assistant" },
      { icone: "route", teinte: "marque", nom: "Le 360 : tout s'enchaîne", texte: "Une seule fiche, du premier appel au SAV.", href: "#parcours" },
    ] as { icone: Fait["icone"] | "route"; teinte: Teinte | "marque"; nom: string; texte: string; href: string }[],
    lienTous: `Voir les ${nombreModules} modules`,
  },

  parcours: {
    titre: "Une action, la suite se fait seule.",
    lead: "Une seule fiche par affaire, du premier appel à l'avis Google. Rien n'est ressaisi. Exemple : 6 fenêtres chez Mme Martin.",
    prefixeVous: "Vous :",
    prefixeProduit: `${nom} :`,
    etapes: [
      {
        teinte: "ciel",
        titre: "La demande arrive.",
        vous: "Rien. Mme Martin remplit le formulaire de votre site à 21 h.",
        produit: "L'affaire est créée, vous recevez l'e-mail, elle reçoit « Je vous rappelle dans la journée ».",
      },
      {
        teinte: "violet",
        titre: "Vous rappelez, vous passez.",
        vous: "« Joint » après l'appel. À la visite, vous dictez le métrage.",
        produit: "L'étape avance. Le métrage et les photos de la visite sont rangés dans l'affaire.",
      },
      {
        teinte: "prune",
        titre: "Elle choisit chez elle.",
        vous: "Vous lui envoyez le lien du Showroom.",
        produit: "Elle photographie sa façade, compare blanc et gris anthracite, touche « Je veux ce modèle ». Le visuel arrive dans l'affaire.",
        ia: { prepare: "L'IA prépare le visuel", valide: "Vous envoyez le lien" },
      },
      {
        teinte: "soleil",
        titre: "Le devis part.",
        vous: "« Vérifier », puis « Envoyer ».",
        produit: "Les lignes du relevé sont déjà là, la TVA à 5,5 % est vérifiée. Sans réponse au bout de 7 jours, la relance est préparée.",
        ia: { prepare: "L'assistant prépare le brouillon", valide: "Vous vérifiez prix et TVA" },
      },
      {
        teinte: "indigo",
        titre: "Signé, planifié, posé.",
        vous: "« Marquer accepté », puis « Planifier » la pose.",
        produit: "L'affaire passe en Chantiers, la pose arrive dans « Mes poses » de votre poseur. À la fin, Mme Martin lit le PV et signe au doigt sur le téléphone : « Réceptionné ».",
      },
      {
        teinte: "pomme",
        titre: "L'avis arrive.",
        vous: "Rien de plus.",
        produit: "Le lendemain à 10 h, Mme Martin reçoit votre lien Google. Rappel à +3 jours. Son avis arrive, vous êtes prévenu, la demande s'arrête.",
        ia: { prepare: "L'IA propose la réponse", etat: "bientot", valide: "Vous validez avant publication" },
      },
    ] as { teinte: Teinte; titre: string; vous: string; produit: string; ia?: { prepare: string; valide: string; etat?: "bientot" } }[],
    etapeLabel: "Étape",
    legendeFait: "Fait",
    legendeValider: "À valider par vous",
    final: "Chaque étape faite prépare la suivante, sans rien ressaisir.",
  },

  assistant: {
    titre: "Pilotez votre entreprise en lui parlant.",
    lead: `Posez vos questions à l'assistant de l'appli, au clavier ou avec le micro du téléphone, ou depuis ${assistantsExternes}, relié à ${nom} grâce au protocole MCP. Il lit vos affaires, vos devis, votre planning, vos chantiers et vos SAV, répond avec vos chiffres et prépare des brouillons. Vous validez.`,
    faits: [
      { icone: "messages-square", titre: "Il répond.", texte: "Qui pose où cette semaine ? Quels devis attendent une réponse ? Quels SAV sont à traiter ? La réponse tient en dix lignes, avec vos chiffres." },
      { icone: "file-pen-line", titre: "Il prépare, vous confirmez.", texte: "Une demande, une note, un devis sans prix inventé ni TVA choisie à votre place, un SAV : chaque brouillon attend votre accord." },
      { icone: "shield-check", titre: "Il n'envoie rien seul.", texte: "Pour envoyer quoi que ce soit à un client, vous ouvrez l'appli et vous validez. Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris." },
    ] as Fait[],
    ouTrouver: "Sur le téléphone, l'entrée Assistant ; sur l'ordinateur, Ctrl+K. L'écran « Ce que l'IA peut faire » liste ses outils, module par module, et vous guide pour relier votre IA.",
    exemplesTitre: "Ce que vous pouvez lui demander",
    exemples: [
      "Quels devis n'ont pas de réponse depuis 7 jours ?",
      "Qui pose où cette semaine, et quels chantiers attendent une date ?",
      "Où en est le chantier Durand : il reste des réserves ?",
      "Quels SAV sont à traiter, et qu'est-ce qui revient le plus ?",
      "Mme Roux a appelé, son volet ne descend plus : note un SAV.",
      "Crée une demande : M. Leroy, porte d'entrée alu, il attend mon appel.",
      "Prépare un devis pour Mme Martin : 6 fenêtres PVC 1 250 par 1 350.",
    ],
    navigateur: captures.assistantOutilsPc,
    telephone: captures.assistantChatMobile,
    conversation: {
      legende: "Exemple de conversation, données fictives.",
      enTete: "Votre assistant IA",
      relie: `relié à ${nom}`,
      vous: "Vous",
      assistant: "Assistant",
      q1: "Qu'est-ce que je pose cette semaine, et quels devis attendent une réponse ?",
      r1Poses: "Cette semaine, 2 poses :",
      poses: [
        "mardi 15/12 et mercredi 16/12, Faure · Tournefeuille, Karim et Julien, date confirmée au client",
        "jeudi 17/12 matin, Blanc · Cugnaux, Karim, date pas encore confirmée",
      ],
      r1Devis: "3 devis attendent une réponse :",
      devis: [
        "Chevalier · Muret, 3 960 €, envoyé il y a 17 jours",
        "Mercier · Saint-Orens, 8 420,37 €, il y a 10 jours",
        "Girard · Castanet-Tolosan, 12 750 €, il y a 7 jours",
      ],
      q2: "Mme Roux a appelé : le volet roulant de la chambre ne descend plus. Note un SAV.",
      r2: "J'ai trouvé son chantier : Roux · L'Union, réceptionné le 02/11. Voici le SAV à créer :",
      carteEtat: "À confirmer par vous",
      carteTitre: "Nouveau SAV · Roux · L'Union",
      carteTexte: "Volet roulant de la chambre qui ne descend plus.",
      r2Fin: "Rien n'est envoyé à Mme Roux. Confirmez, et le SAV arrive dans vos SAV, en « Nouveau ».",
    },
  },

  // Animations (mise à jour Beabop) : textes et données fictives d'exemple.
  animations: {
    flux: {
      titre: "Toutes vos demandes arrivent au même endroit.",
      lead: `D'où qu'elle vienne, la demande devient une affaire dans ${nom} et le rappel est noté dans « À faire ». Votre site l'envoie tout seul ; un appel ou un message se colle en 3 tapotements.`,
      pastille: "Une demande · une affaire · un rappel",
      equivalent: "Exemple : une demande arrive de votre site, l'affaire est créée et le rappel est noté dans À faire.",
      sources: [
        { icone: "megaphone", libelle: "Facebook · Instagram" },
        { icone: "search", libelle: "Google" },
        { icone: "map-pin", libelle: "Fiche Google" },
        { icone: "globe", libelle: "Votre site" },
        { icone: "phone", libelle: "Appel ou bouche-à-oreille" },
      ] as { icone: IconName; libelle: string }[],
      // Ordre d'arrivée des demandes : source (index ci-dessus) et travaux. Exemples fictifs.
      demandes: [
        { source: 3, travaux: "6 fenêtres" },
        { source: 0, travaux: "Porte d'entrée alu" },
        { source: 4, travaux: "PAC air-eau" },
        { source: 1, travaux: "Volets roulants" },
        { source: 2, travaux: "Baie coulissante" },
      ],
      nouvelle: "Nouvelle demande",
      accuse: "Accusé de réception envoyé au client",
      aFaire: "À faire : rappeler maintenant",
      debut: 8 * 60 + 42,
    },
    pause: "Mettre l'animation en pause",
    lecture: "Relancer l'animation",
    tableau: {
      titre: "Affaires · Menuiseries Durand",
      illustratif: "exemple illustratif",
      onglets: ["Tableau", "Liste"],
      equivalent: "Exemple : les affaires avancent d'une étape à l'autre, de la nouvelle demande au devis signé, avec le nombre et le total de chaque colonne.",
      colonnes: [
        { nom: "Nouvelle demande", teinte: "ciel" },
        { nom: "Contacté", teinte: "bleuet" },
        { nom: "Visite technique", teinte: "violet" },
        { nom: "Devis envoyé", teinte: "soleil" },
        { nom: "Signé", teinte: "menthe" },
      ] as { nom: string; teinte: Teinte }[],
      // Clients et montants fictifs. Aucun score : l'appli n'en a pas.
      cartes: [
        { client: "Mme Faure", travaux: "6 fenêtres PVC", montant: 6110 },
        { client: "M. Laurent", travaux: "Porte d'entrée alu", montant: 3240 },
        { client: "Mme Roux", travaux: "PAC air-eau", montant: 11800 },
        { client: "M. Petit", travaux: "Volets roulants", montant: 2950 },
        { client: "Mme Garcia", travaux: "Baie coulissante alu", montant: 4380 },
        { client: "M. Blanc", travaux: "4 fenêtres alu", montant: 5620 },
        { client: "Mme Lefèvre", travaux: "Porte de garage", montant: 2780 },
        { client: "M. Mercier", travaux: "Fenêtres et volets", montant: 8420 },
        { client: "Mme Chevalier", travaux: "Isolation des combles", montant: 3960 },
        { client: "M. Girard", travaux: "Portail alu", montant: 4150 },
        { client: "Mme Bonnet", travaux: "3 fenêtres bois", montant: 4870 },
        { client: "M. Perrin", travaux: "PAC air-air", montant: 7300 },
        { client: "Mme Moulin", travaux: "Volets battants", montant: 2340 },
      ],
    },
  },

  affaires: {
    titre: "Chaque matin, vous savez qui rappeler.",
    lead: "Aucune demande oubliée : qui rappeler, qui relancer, où poser demain, tout est dans « À faire » à l'ouverture.",
    faits: [
      { icone: "inbox", titre: "Toutes vos demandes au même endroit.", texte: "Votre site, l'agence, les plateformes : « Coller une demande » crée l'affaire en 3 tapotements." },
      { icone: "list-checks", titre: "« À faire » dès l'ouverture.", texte: "Demandes à rappeler, visites du jour, devis à relancer, poses de demain. Et à 7 h, le point du matin par e-mail." },
      { icone: "phone", titre: "Un tapotement après l'appel.", texte: "« Joint », « Pas de réponse », « A rappelé » : l'étape avance et la prochaine action est prévue." },
      { icone: "folder-open", titre: "Tout le dossier sur la fiche.", texte: "Client, photos, documents, historique. Sur l'ordinateur, glissez l'affaire d'une étape à l'autre." },
    ] as Fait[],
    scene: "Un client vous appelle à 18 h pendant que vous êtes sur un toit. Le soir, « À faire » affiche « Rappeler, maintenant » avec son numéro. Un tapotement pour appeler, un pour noter « Joint ». Le lendemain, la visite est dans la liste du jour.",
    navigateur: captures.pipelineTableauPc,
    telephone: captures.pipelineAFaireMobile,
  },

  devis: {
    titre: "Vous dictez les cotes. Le devis est prêt.",
    lead: "Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir.",
    faits: [
      { icone: "mic", titre: "Dictée sur chaque champ.", texte: "« Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Quatre ouvertures en deux minutes." },
      { icone: "zap", titre: "Vos articles et vos fournisseurs.", texte: "« Mes articles » ou le catalogue de votre fournisseur : le produit arrive avec son prix de vente." },
      { icone: "percent", titre: "La TVA juste, ligne par ligne.", texte: "5,5 %, 10 % ou 20 %, totaux au centime, mentions obligatoires et formulaire de rétractation joints." },
      { icone: "send", titre: "Vérifier, puis envoyer.", texte: "PDF à votre logo et à votre couleur. Le client lit et accepte le devis sur sa page en ligne." },
      { icone: "clock", titre: "La relance est prête à 7 jours.", texte: "Sans réponse, Beabop prépare une relance personnalisée : vous la relisez, vous l'envoyez en deux gestes. Le client peut demander à ne plus être relancé." },
    ] as Fait[],
    aVenir: { icone: "sparkles", titre: "Ou demandez-le à l'assistant.", texte: "« Prépare un devis pour Mme Martin : 6 fenêtres PVC. » Le brouillon arrive avec vos articles et leurs prix ; vous vérifiez, vous choisissez la TVA, vous envoyez." } as Fait,
    scene: "Dans la camionnette, vous chiffrez avec « Mes articles », vous ajoutez une remise de 5 % (6 110,00 € HT, soit − 305,50 €). Vous touchez « Vérifier », puis « Envoyer à Mme Martin ». Le devis D-2026-014 est parti avant le chantier suivant.",
    navigateur: captures.devisEditeurPc,
    telephone: captures.devisVerifierMobile,
  },

  showroom: {
    titre: "Votre client voit vos fenêtres sur la photo de sa maison.",
    lead: "Il photographie sa façade, choisit le produit et la teinte, compare avant et après. Vous savez ce qu'il a choisi avant de rappeler.",
    etapes: [
      { titre: "Votre catalogue.", texte: "Fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos telles quelles et vos teintes : blanc, gris anthracite 7016, chêne doré.", capture: captures.showroomCatalogueMobile },
      { titre: "Un lien, il choisit.", texte: "Vous l'envoyez par e-mail, SMS ou WhatsApp. Pas de compte à créer : il prend sa façade en photo et choisit le produit et la teinte.", capture: captures.vitrineProduitsMobile },
      { titre: "Le visuel, et son choix.", texte: "Avant et après au curseur, à télécharger. « Je veux ce modèle » : le visuel arrive dans l'affaire et vous êtes prévenu par e-mail.", capture: captures.vitrineResultatMobile },
    ],
    mention: "Visuel indicatif généré par IA, non contractuel. La couleur est proche, pas exacte : vérifiez sur un échantillon.",
    simulateur: { texte: "Simulateur sur votre site : chaque essai devient une demande.", etat: "bientot" as const },
    scene: "Mme Leroy hésite entre du blanc et du gris anthracite pour ses 6 fenêtres. Vous lui envoyez le lien le soir. Elle compare les deux teintes et touche « Je veux ce modèle » sur le gris. Le lendemain matin, le visuel est dans l'affaire : vous rappelez avec le bon devis.",
    ariaDefilement: "Les 3 étapes du Showroom",
  },

  avis: {
    titre: "Chaque chantier fini vous rapporte un avis Google.",
    lead: "La demande part seule le lendemain de la réception, avec le lien direct vers votre fiche. Vous n'avez rien à faire de plus.",
    faits: [
      { icone: "clock", titre: "Le lendemain à 10 h.", texte: "Puis deux rappels, à +3 et +7 jours, qui s'arrêtent dès que l'avis arrive." },
      { icone: "wrench", titre: "Les réserves d'abord.", texte: "S'il reste des réserves à la réception, la demande attend qu'elles soient réglées." },
      { icone: "qr-code", titre: "Le QR code en fin de pose.", texte: "Plein écran, à tendre au client. Et en image pour la carte de visite ou le camion." },
      { icone: "bell", titre: "Votre fiche Google connectée.", texte: "Vos avis dans l'appli, un e-mail à chaque nouvel avis, rattaché au bon chantier." },
    ] as Fait[],
    aVenir: { icone: "sparkles", titre: "Réponse proposée par l'IA", texte: "Vous la relisez avant qu'elle soit publiée.", etat: "bientot" } as Fait,
    regle: {
      titre: "Le même lien pour tous vos clients.",
      texte: "Quelle que soit leur satisfaction, sans tri par note, sans cadeau. C'est la règle de Google : vos avis ne risquent pas d'être retirés de votre fiche.",
    },
    scene: "Mardi, vous notez « Réceptionné, sans réserve » chez M. Lambert. Mercredi à 10 h, il reçoit votre lien Google. Samedi, un rappel. Lundi, son avis arrive : vous recevez un e-mail, la demande s'arrête.",
    navigateur: captures.avisFicheDemandePc,
    telephone: captures.avisQrMobile,
  },

  catalogues: {
    titre: "Le tarif de vos fournisseurs, directement dans le devis.",
    lead: "Vous cherchez le produit, vous entrez les cotes et les options : le prix de vente est calculé avec votre coefficient et arrive dans le devis.",
    faits: [
      { icone: "search", titre: "La page « Fournisseurs ».", texte: "Recherche d'un produit dans le catalogue de vos fournisseurs, configuration des cotes et des options." },
      { icone: "percent", titre: "Prix d'achat, prix de vente.", texte: "Le prix de vente est calculé avec votre coefficient, puis ajouté au devis en un geste." },
      { icone: "lock", titre: "Votre marge reste chez vous.", texte: "Le client ne voit jamais le prix d'achat, la remise ni le nom du fournisseur." },
      { icone: "sparkles", titre: "Comparer avec l'assistant.", texte: "« Compare ce volet chez mes deux fournisseurs » : il vous donne les prix, vous choisissez." },
    ] as Fait[],
    lien: "Les prix fournisseurs dans le devis",
  },

  emails: {
    titre: "Vos e-mails clients, classés. L'action proposée, vous validez.",
    lead: "Chaque entreprise a son adresse de transfert. L'IA classe chaque e-mail et propose quoi faire. Rien n'est créé ni envoyé sans vous.",
    faits: [
      { icone: "inbox", titre: "Une adresse de transfert.", texte: "Transférez vos e-mails, ou réglez un transfert automatique dans votre messagerie." },
      { icone: "list-checks", titre: "Chaque e-mail classé.", texte: "Nouvelle demande, client connu, devis fournisseur, réclamation." },
      { icone: "zap", titre: "Une action proposée.", texte: "Créer l'affaire, ajouter une note, ouvrir un SAV, préparer une réponse." },
      { icone: "user-check", titre: "Vous validez.", texte: "La réponse préparée reste un brouillon jusqu'à votre envoi." },
    ] as Fait[],
    scene: "Une demande Habitatpresto arrive par e-mail. Beabop la classe « nouvelle demande » et propose de créer l'affaire avec les coordonnées. Vous validez en un clic, le rappel est dans « À faire ».",
    lien: "Les e-mails clients classés",
    pointMatin: {
      titre: "Le point du matin, à 7 h.",
      texte: "Un e-mail « Votre journée » : les rappels du jour, les poses de la semaine, les devis à relancer et les SAV ouverts.",
    },
  },

  fabricant: {
    titre: "Vous êtes fabricant ou distributeur ?",
    lead: `Publiez votre tarif dans ${nom} : vos artisans clients configurent vos produits et les ajoutent à leurs devis, au bon prix, avec leur remise.`,
    faits: [
      { icone: "calendar-clock", titre: "Votre tarif toujours à jour chez les pros.", texte: "Importé en PDF ou Excel, lu par l'IA, vérifié par vous, publié une fois." },
      { icone: "phone", titre: "Moins d'appels pour des prix.", texte: "Vos artisans configurent les cotes et les options eux-mêmes : le prix est calculé." },
      { icone: "chart-column", titre: "Des statistiques d'usage.", texte: "Recherches, produits configurés, lignes ajoutées aux devis. Des nombres, jamais les clients des artisans." },
    ] as Fait[],
    bouton: "Devenir fournisseur partenaire",
    lien: "Découvrir l'espace fournisseur",
  },

  liens: {
    crm: "Le CRM des artisans en détail",
    devis: "Le logiciel de devis en détail",
    relance: "La relance des devis",
    showroom: "Le Showroom IA en détail",
    avis: "Obtenir des avis Google",
    chantier: "Le suivi de chantier en détail",
    sav: "La gestion du SAV en détail",
    assistant: "L'assistant IA en détail",
  },

  modules: {
    titre: `${nombreModules} modules, une seule fiche par affaire.`,
    lead: "Vous activez seulement ceux dont vous avez besoin. Tout ce qui est fait dans l'un sert aux autres.",
    legendeDisponible: "Disponible",
    legendeBientot: "En préparation",
    voirAutres: (k: number) => (k > 1 ? `Voir les ${k} autres fonctions` : "Voir l'autre fonction"),
    masquer: "Masquer",
    disponible: "Disponible :",
    aVenir: "À venir :",
  },

  chantiers: {
    titre: "Vos poses planifiées, la réception signée sur place.",
    lead: "La semaine de votre équipe sur un écran, une fiche de pose pour chaque poseur, et le PV signé au doigt le jour de la fin. Sur le téléphone comme sur l'ordinateur du bureau.",
    faits: [
      { icone: "calendar-days", titre: "Le planning des poses.", texte: "La semaine de l'équipe, jour par jour. « À planifier » montre les chantiers qui attendent une date." },
      { icone: "hard-hat", titre: "« Mes poses » pour vos poseurs.", texte: "Adresse, Itinéraire, Appeler, fiche de pose et plans. Jamais un montant." },
      { icone: "signature", titre: "Le PV signé sur le téléphone.", texte: "Le client lit le PV et signe au doigt. Les réserves sont notées avec leurs photos, puis réglées une à une." },
      { icone: "send", titre: "Le client prévenu de la date.", texte: "Vous relisez le message et vos consignes, puis il part. La veille, un rappel par e-mail, activé une fois par vous." },
    ] as Fait[],
    aussi: "Aussi : fiche de pose (matériel, consommables, plans, points d'attention), constat avant travaux, photos Avant, Pendant et Après commentées.",
    terrain: "Lisible en plein soleil, boutons utilisables avec des gants, l'écran complet au bureau. Appli installable sur l'écran d'accueil du téléphone.",
    scene: "Mardi soir, vous planifiez la pose Faure pour Karim et vous prévenez Mme Faure. Jeudi matin, Karim ouvre « Mes poses » et touche « Itinéraire ». À la fin, Mme Faure lit le PV et signe au doigt sur le téléphone de Karim : le chantier passe à « Réceptionné ».",
    navigateur: captures.chantierPlanningPc,
    telephone: captures.chantierPvMobile,
    remplacantNavigateur: captures.ficheAffaireJournalPc,
    remplacantTelephone: captures.ficheAffaireMobile,
    photoAlt: "Sur un chantier, le téléphone en main.",
  },

  sav: {
    titre: "Un souci après la pose ? Il arrive sur le bon chantier.",
    lead: "Votre client scanne le QR collé sur votre facture, décrit le souci et joint ses photos. Vous retrouvez tout sur le chantier, vous classez en deux touches, vous suivez jusqu'au bout.",
    faits: [
      { icone: "qr-code", titre: "Un lien et un QR à coller partout.", texte: "Sur vos factures, votre PV, une étiquette sur l'appareil, le camion. Pas de compte à créer pour le client." },
      { icone: "clipboard-paste", titre: "Par téléphone ou par e-mail aussi.", texte: "Vous notez le SAV depuis la fiche du chantier, ou « Coller un e-mail » reprend le texte reçu." },
      { icone: "tags", titre: "Classé en deux touches.", texte: "Réglage, Casse, Panne ou défaut. Sous garantie, Hors garantie ou À voir : c'est vous qui choisissez, l'appli affiche la date de réception." },
      { icone: "chart-column", titre: "Ce qui revient.", texte: "Les SAV comptés par produit, par fournisseur et par poseur, pour le dirigeant." },
    ] as Fait[],
    aVenir: { icone: "calendar-clock", titre: "Contrats d'entretien de pompe à chaleur", texte: "Date anniversaire, rappel et visite.", etat: "bientot" } as Fait,
    scene: "Samedi, M. Petit scanne le QR collé sur sa facture : sa porte d'entrée frotte, il joint deux photos. Lundi matin, l'appli vous propose son chantier : « C'est lui ? ». Vous rattachez, vous classez « Réglage » et vous l'appelez.",
    navigateur: captures.savFichePc,
    telephone: captures.savFormulaireMobile,
    panneau: {
      icone: "wrench",
      teinte: "sapin",
      titre: "SAV",
      lignes: ["Déclaré par le client avec ses photos", "Rattaché au bon chantier", "Classé et suivi jusqu'au bout"],
    } as PanneauModule,
  },

  confiance: {
    titre: "Vos clients restent à vous. Rien ne part sans vous.",
    points: [
      { icone: "lock", titre: "Vos données à part.", texte: "Chaque entreprise a ses données à part, cloisonnées dans la base elle-même, et ce cloisonnement est testé à chaque point d'entrée." },
      { icone: "user-check", titre: "Rien ne part sans votre accord.", texte: "Vous validez chaque devis et chaque message, et une seule fois chaque modèle de message automatique. L'assistant IA prépare des brouillons, il n'envoie rien." },
      { icone: "users", titre: "Des rôles contrôlés.", texte: "Dirigeant, bureau et poseur ont chacun leurs droits, contrôlés par le serveur. Le poseur ne voit que ses poses, jamais un montant." },
      { icone: "star", titre: "Des avis dans les règles de Google.", texte: "Tous vos clients reçoivent le même lien, sans tri par note, sans cadeau. Vos avis ne risquent pas d'être retirés." },
      { icone: "shield", titre: "Les données de vos clients respectées.", texte: "Information de vos clients, lien pour ne plus recevoir de messages, durées de conservation, effacement sur demande. Les photos du Showroom sont nettoyées de leur position GPS et effacées après 30 jours." },
      { icone: "leaf", titre: "Travaux d'économies d'énergie.", texte: `Pompe à chaleur ou isolation ? La loi interdit la prospection par e-mail et SMS pour ces travaux : ${nom} coupe ces envois pour vous et vous garde le QR code.` },
    ] as Fait[],
  },

  temoignages: {
    titre: "Ils l'utilisent sur leurs chantiers.",
  },

  tarifs: {
    titre: "Vous ne payez que les modules que vous utilisez.",
    lead: "Prix à venir. Laissez votre e-mail : vous les recevrez dès leur publication.",
    colonnes: { module: "Module", contenu: "Ce qu'il contient", comment: "Comment", prix: "Prix" },
    prixAVenir: "Prix à venir",
    legendeTableau: "Les modules et leur mode de paiement",
    lignes: [
      { teinte: "bleuet", module: [{ texte: "Socle" }], contenu: [{ texte: "Suivi des affaires, demandes entrantes, équipe (dirigeant et bureau), appli téléphone et PC" }], comment: "Toujours inclus", prix: null, socle: true },
      { teinte: "soleil", module: [{ texte: "Devis et factures" }], contenu: [{ texte: "Devis à la voix, PDF, articles ;" }, { texte: "factures et acomptes", etat: "bientot" }], comment: "À activer", prix: null },
      { teinte: "pomme", module: [{ texte: "Avis et réputation" }], contenu: [{ texte: "Demandes d'avis, QR code, fiche Google, alertes" }], comment: "À activer", prix: null },
      { teinte: "prune", module: [{ texte: "Showroom IA" }], contenu: [{ texte: "Catalogue, liens clients, rendez-vous, un nombre de visuels par mois" }], comment: "À activer", prix: null },
      { teinte: "violet", module: [{ texte: "Assistant IA" }], contenu: [{ texte: `Assistant dans l'appli, liaison avec ${assistantsExternes}, outils de chaque module ;` }, { texte: "tableau de bord", etat: "bientot" }], comment: "À activer", prix: null },
      { teinte: "indigo", module: [{ texte: "Chantiers et planning" }], contenu: [{ texte: "Planning des poses, rôle Poseur, fiche de pose, PV signé sur le téléphone, photos" }], comment: "À activer", prix: null },
      { teinte: "sapin", module: [{ texte: "SAV et entretien" }], contenu: [{ texte: "Formulaire et QR, suivi, « Ce qui revient » ;" }, { texte: "contrats d'entretien", etat: "bientot" }], comment: "À activer", prix: null },
      { teinte: "ardoise", module: [{ texte: "SMS" }], contenu: [{ texte: "Demandes d'avis et relances par SMS" }], comment: "Au volume", prix: null },
    ] as LigneTarif[],
    agence: { module: "Avec l'agence", contenu: "Site, publicité, demandes qualifiées qui arrivent dans l'appli", lien: "Recevoir plus de demandes" },
    boutonDemo: "Demander une démo",
  },

  faq: {
    titre: "Vos questions",
    autre: "Une autre question ?",
    autreLien: "Demandez-nous pendant la démo",
    questions: [
      { question: "Je dois changer de logiciel de devis ?", reponse: `Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans ${nom}, ils se remplissent seuls depuis l'affaire.` },
      { question: "Ça marche sur un chantier sans réseau ?", reponse: "Il faut un peu de réseau pour enregistrer. Sans réseau, l'appli vous le dit, et un PV ou un constat en cours reste à l'écran, prêt à repartir avec « Réessayer ».", suite: { texte: "Photos gardées sur le téléphone et envoyées au retour du réseau :", etat: "bientot" } },
      { question: "L'IA envoie-t-elle des messages à mes clients sans moi ?", reponse: "Non. L'assistant lit et prépare des brouillons (une demande, une note, un devis, un SAV), que vous confirmez. Rien ne part chez un client sans votre geste : vous validez chaque devis et chaque message, et une seule fois chaque modèle de message automatique (accusé de réception, demande d'avis, rappel la veille de la pose)." },
      { question: "Puis-je n'envoyer la demande d'avis qu'aux clients contents ?", reponse: "Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier." },
      { question: "Les couleurs du Showroom sont-elles exactes ?", reponse: "Proches, pas exactes : chaque visuel porte la mention « visuel indicatif ». Montrez l'échantillon avant la commande." },
      { question: "Ma secrétaire peut-elle s'en servir au bureau ?", reponse: "Oui, sur ordinateur, avec le rôle Bureau : elle prépare et envoie les devis, suit les affaires. Les réglages légaux et les messages automatiques restent au dirigeant." },
      { question: "Je fais de la pompe à chaleur : c'est adapté ?", reponse: `Oui : étapes Aides et Mise en service, TVA à 5,5 % vérifiée. Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : ${nom} coupe ces envois et vous garde le QR code pour les avis.` },
      { question: "Et la facture électronique obligatoire ?", reponse: `${nom} se branche sur une plateforme agréée pour émettre vos factures électroniques avant l'échéance légale.`, etat: "bientot" },
      { question: "Mes poseurs voient-ils mes prix ?", reponse: "Non. Avec le rôle Poseur, ils voient seulement leurs poses : adresse, Itinéraire, Appeler, fiche de pose, plans, photos et PV. Jamais un montant." },
      { question: "Comment relier mon IA ?", reponse: `Le dirigeant active les connexions dans les réglages, puis chacun relie son propre compte à ${assistantsExternes}. L'écran « Ce que l'IA peut faire » donne l'adresse à copier et les étapes. Votre IA ne voit que ce que votre rôle permet, et vous coupez la liaison quand vous voulez.` },
    ] as Faq[],
  },

  demo: {
    titre: "Voyons vos chantiers ensemble.",
    lead: config.dureeDemoMinutes
      ? `${config.dureeDemoMinutes} minutes, sur votre téléphone, avec vos vrais métiers.`
      : "Sur votre téléphone, avec vos vrais métiers.",
    points: [
      "Nous vous rappelons pour fixer un rendez-vous.",
      "Vous voyez l'appli sur un exemple de votre métier.",
      "Sans engagement de votre part.",
    ],
    compte: {
      titre: "Vous préférez commencer seul ?",
      deja: "Déjà un compte ?",
    },
  },

  footer: {
    nom,
    phrase: "Le logiciel des artisans du bâtiment, de la demande à l'avis Google.",
    fonctionnalites: "Fonctionnalités",
    fournisseurs: {
      titre: "Fournisseurs",
      liens: [
        { label: "Espace fournisseur", href: "/espace-fournisseur" },
        { label: "Devenir fournisseur partenaire", href: "/espace-fournisseur#devenir-fournisseur" },
      ],
    },
    entreprise: { titre: "Entreprise", demo: "Demander une démo", seConnecter: "Se connecter", creerCompte: "Créer un compte", tarifs: "Tarifs", faq: "Questions fréquentes", agence: "Recevoir plus de demandes" },
    legal: {
      titre: "Légal",
      liens: [
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Conditions d'utilisation", href: appLiens.conditions },
        { label: "Confidentialité", href: appLiens.confidentialite },
      ],
    },
    copyright: (annee: number) => `© ${annee} ${nom}`,
    captures: "Captures de l'application avec des données fictives.",
    marques: config.chatgptEssaye
      ? ["Claude est une marque d'Anthropic.", "ChatGPT est une marque d'OpenAI."]
      : ["Claude est une marque d'Anthropic."],
  },

  commun: {
    bientot: "Bientôt",
    exemple: "Exemple",
    fait: "Fait",
    aValider: "À valider",
  },

  notFound: {
    titre: "Page introuvable",
    texte: "Cette page n'existe pas ou a changé d'adresse.",
    lien: "Retour à l'accueil",
    services: "Ou allez directement à une fonctionnalité :",
  },
};

export type Contenu = typeof fr;
