import { config } from "./config";
import { nombreModules } from "./modules";
import type { Capture, Fait, Faq, LigneTarif } from "./types";

// Tous les textes de la page. Écrits avec des espaces normales : typo() pose les insécables au rendu.
// Chaque « Bebop 360 » s'écrit avec ${config.nom}.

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
  ficheAffaireJournalPc: { src: `${C}fiche-affaire-journal-pc.png`, alt: "Bas de la fiche d'une affaire sur ordinateur : notes de l'équipe, paiements et journal daté de tout ce qui s'est passé." },
  ficheAffaireMobile: { src: `${C}fiche-affaire-mobile.png`, alt: "Fiche d'une affaire sur téléphone : gros boutons Appeler, SMS et Itinéraire, puis l'action du jour." },
} satisfies Record<string, Capture>;

const editeurNom = config.editeur.raisonSociale ?? nom;

const mentionRgpdDemo = config.emailContact
  ? `${editeurNom} utilise ces informations seulement pour vous rappeler au sujet de la démo. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en écrivant à ${config.emailContact}. En savoir plus :`
  : `${editeurNom} utilise ces informations seulement pour vous rappeler au sujet de la démo. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en nous écrivant depuis la page Confidentialité. En savoir plus :`;

const mentionRgpdPrix = config.emailContact
  ? `${editeurNom} utilise votre e-mail seulement pour vous prévenir de la publication des prix. Il est gardé jusqu'à cette publication. Vous pouvez le consulter, le corriger ou le faire effacer en écrivant à ${config.emailContact}. En savoir plus :`
  : `${editeurNom} utilise votre e-mail seulement pour vous prévenir de la publication des prix. Il est gardé jusqu'à cette publication. Vous pouvez le consulter, le corriger ou le faire effacer en nous écrivant depuis la page Confidentialité. En savoir plus :`;

export const fr = {
  meta: {
    title: `${nom} : logiciel 360 pour les artisans du bâtiment`,
    description: "Demandes, devis dictés à la voix, Showroom IA, chantiers et avis Google : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. Vous validez tout.",
    navigateurAdresse: nom,
  },

  nav: {
    nom,
    evitement: "Aller au contenu",
    liens: [
      { label: "Fonctionnalités", href: "#modules" },
      { label: "Assistant IA", href: "#assistant" },
      { label: "Showroom IA", href: "#showroom" },
      { label: "Tarifs", href: "#tarifs" },
      { label: "FAQ", href: "#faq" },
    ],
    seConnecter: "Se connecter",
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
    faitEtat: "À valider",
    appui: "Pensé pour la camionnette, utilisable au bureau.",
    boutonPrincipal: "Demander une démo",
    boutonSecondaire: "Voir le parcours en 6 étapes",
    navigateur: captures.pipelineTableauPc,
    telephone: captures.pipelineAFaireMobile,
  },

  vedettes: {
    titre: "Toute votre entreprise au même endroit.",
    pastilles: [
      { icone: "square-kanban", nom: "Suivi des affaires", texte: "Chaque matin, vous savez qui rappeler.", href: "#affaires" },
      { icone: "mic", nom: "Devis à la voix", texte: "Vous dictez les cotes, le devis est prêt.", href: "#devis" },
      { icone: "scan-eye", nom: "Showroom IA", texte: "Vos fenêtres sur la photo de sa maison.", href: "#showroom" },
      { icone: "star", nom: "Avis Google", texte: "Chaque chantier fini rapporte un avis.", href: "#avis" },
      { icone: "sparkles", nom: "Assistant IA", texte: "Pilotez votre entreprise en lui parlant.", href: "#assistant", etat: "bientot" },
      { icone: "route", nom: "Le 360 : tout s'enchaîne", texte: "Une seule fiche, du premier appel à l'avis.", href: "#parcours", accent: true },
    ] as { icone: Fait["icone"] | "route"; nom: string; texte: string; href: string; etat?: "bientot"; accent?: boolean }[],
    lienTous: `Voir les ${nombreModules} modules`,
  },

  parcours: {
    titre: "Une action, la suite se fait seule.",
    lead: "Une seule fiche par affaire, du premier appel à l'avis Google. Rien n'est ressaisi. Exemple : 6 fenêtres chez Mme Martin.",
    prefixeVous: "Vous :",
    prefixeProduit: `${nom} :`,
    etapes: [
      {
        titre: "La demande arrive.",
        vous: "Rien. Mme Martin remplit le formulaire de votre site à 21 h.",
        produit: "L'affaire est créée, vous recevez l'e-mail, elle reçoit « Je vous rappelle dans la journée ».",
      },
      {
        titre: "Vous rappelez, vous passez.",
        vous: "« Joint » après l'appel. À la visite, vous dictez le métrage.",
        produit: "L'étape avance. Les photos prises dans une cave sans réseau partent au retour du réseau.",
      },
      {
        titre: "Elle choisit chez elle.",
        vous: "Vous lui envoyez le lien du Showroom.",
        produit: "Elle photographie sa façade, compare blanc et gris anthracite, touche « Je veux ce modèle ». Le visuel arrive dans l'affaire.",
        ia: { prepare: "L'IA prépare le visuel", valide: "Vous envoyez le lien" },
      },
      {
        titre: "Le devis part.",
        vous: "« Vérifier », puis « Envoyer ».",
        produit: "Les lignes du relevé sont déjà là, la TVA à 5,5 % est vérifiée. À J+7 sans réponse, « Relancer » apparaît.",
        ia: { prepare: "L'IA propose les lignes", etat: "bientot", valide: "Vous validez chaque ligne" },
      },
      {
        titre: "Signé, commandé, posé.",
        vous: "« Marquer accepté », puis « Réceptionné ».",
        produit: "L'affaire passe en Chantiers. À la réception : « Solde reçu aujourd'hui ? ».",
      },
      {
        titre: "L'avis arrive.",
        vous: "Rien de plus.",
        produit: "Le lendemain à 10 h, Mme Martin reçoit votre lien Google. Rappel à +3 jours. Son avis arrive, vous êtes prévenu, la demande s'arrête.",
        ia: { prepare: "L'IA propose la réponse", etat: "bientot", valide: "Vous validez avant publication" },
      },
    ] as { titre: string; vous: string; produit: string; ia?: { prepare: string; valide: string; etat?: "bientot" } }[],
    etapeLabel: "Étape",
    legendeFait: "Fait",
    legendeValider: "À valider par vous",
    final: "Chaque étape faite prépare la suivante, sans rien ressaisir.",
  },

  assistant: {
    titre: "Pilotez votre entreprise en lui parlant.",
    titreEtat: "bientot" as const,
    lead: `Reliez ${nom} à votre assistant IA, grâce au protocole MCP. Il lit vos affaires, vos devis, vos chantiers et vos avis, répond avec vos chiffres et prépare le travail. Vous validez.`,
    faits: [
      { icone: "messages-square", titre: "Il répond.", texte: "Qu'est-ce que je pose cette semaine ? Quels devis attendent une réponse ? La réponse tient en dix lignes." },
      { icone: "file-pen-line", titre: "Il prépare.", texte: "Relances, réponses aux avis, lignes de devis, résumé des demandes : tout arrive en brouillon." },
      { icone: "shield-check", titre: "Il n'envoie rien seul.", texte: "Ce qui touche un client attend votre accord. Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris." },
    ] as Fait[],
    exemplesTitre: "Ce que vous pouvez lui demander",
    exemples: [
      "Quels devis n'ont pas de réponse depuis 7 jours ?",
      "Qu'est-ce que je pose cette semaine, et à quelle adresse ?",
      "Quels chantiers sont réceptionnés mais pas encore payés ?",
      "Prépare la relance de Mme Martin pour son devis de fenêtres.",
      "Combien d'avis Google ce mois-ci, et lesquels n'ont pas encore de réponse ?",
      "Crée une demande : M. Leroy, porte d'entrée alu, à rappeler demain matin.",
      "D'où viennent mes demandes signées cette année : site, agence ou plateformes ?",
    ],
    conversation: {
      legende: "Exemple de conversation, données fictives.",
      enTete: "Votre assistant IA",
      relie: `relié à ${nom}`,
      vous: "Vous",
      assistant: "Assistant",
      q1: "Qu'est-ce que je pose cette semaine, et quels devis attendent une réponse ?",
      r1Poses: "Cette semaine, 2 poses :",
      poses: [
        "mardi 15/12, Faure · Tournefeuille, 4 fenêtres PVC",
        "jeudi 17/12, Blanc · Cugnaux, porte d'entrée alu",
      ],
      r1Devis: "3 devis attendent une réponse :",
      devis: [
        "Chevalier · Muret, 3 960 €, envoyé il y a 17 jours, déjà relancé",
        "Mercier · Saint-Orens, 8 420,37 €, il y a 10 jours",
        "Girard · Castanet-Tolosan, 12 750 €, il y a 7 jours",
      ],
      q2: "Prépare la relance pour les trois.",
      r2: `3 brouillons sont prêts dans ${nom}. Rien n'est envoyé : relisez-les, puis validez.`,
      brouillonTitre: "Brouillon, à valider",
      brouillonTexte: "Relance de M. Mercier, devis de fenêtres PVC et porte d'entrée alu",
    },
  },

  affaires: {
    titre: "Chaque matin, vous savez qui rappeler.",
    lead: "Aucune demande oubliée : qui rappeler, qui relancer, où poser demain, tout est dans « À faire » à l'ouverture.",
    faits: [
      { icone: "inbox", titre: "Toutes vos demandes au même endroit.", texte: "Votre site, l'agence, les plateformes : « Coller une demande » crée l'affaire en 3 tapotements." },
      { icone: "list-checks", titre: "« À faire » dès l'ouverture.", texte: "Demandes à rappeler, visites du jour, devis à relancer à J+7, poses de demain." },
      { icone: "phone", titre: "Un tapotement après l'appel.", texte: "« Joint », « Pas de réponse », « A rappelé » : l'étape avance et la prochaine action est prévue." },
      { icone: "folder-open", titre: "Tout le dossier sur la fiche.", texte: "Client, adresse, photos, documents, historique, et le détail du métrage, écrit ou dicté." },
    ] as Fait[],
    scene: "Un client vous appelle à 18 h pendant que vous êtes sur un toit. Le soir, « À faire » affiche « Rappeler, maintenant » avec son numéro. Un tapotement pour appeler, un pour noter « Joint ». Le lendemain, la visite est dans la liste du jour.",
    navigateur: captures.ficheAffairePc,
    telephone: captures.nouvelleDemandeMobile,
  },

  devis: {
    titre: "Vous dictez les cotes. Le devis est prêt.",
    lead: "Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir.",
    faits: [
      { icone: "mic", titre: "Dictée sur chaque champ.", texte: "« Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Quatre ouvertures en deux minutes." },
      { icone: "zap", titre: "Déjà rempli depuis l'affaire.", texte: "Client, adresse, objet, validité. « Mes articles » : votre fenêtre arrive avec son prix et sa TVA." },
      { icone: "percent", titre: "La TVA juste, ligne par ligne.", texte: "5,5 %, 10 % ou 20 %, totaux au centime, mentions obligatoires et formulaire de rétractation joints." },
      { icone: "send", titre: "Vérifier, puis envoyer.", texte: "PDF à votre logo et à votre couleur. Le client dit oui : « Marquer accepté », l'affaire passe en Chantiers." },
    ] as Fait[],
    aVenir: { icone: "sparkles", titre: "Devis par IA", texte: "Dictez ou photographiez un devis fournisseur : l'IA propose les lignes, vous les validez une à une.", etat: "bientot" } as Fait,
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
      etat: "À valider",
      titre: "Le même lien pour tous vos clients.",
      texte: "Quelle que soit leur satisfaction, sans tri par note, sans cadeau. C'est la règle de Google : vos avis ne risquent pas d'être retirés de votre fiche.",
    },
    scene: "Mardi, vous notez « Réceptionné, sans réserve » chez M. Lambert. Mercredi à 10 h, il reçoit votre lien Google. Samedi, un rappel. Lundi, son avis arrive : vous recevez un e-mail, la demande s'arrête.",
    navigateur: captures.avisFicheDemandePc,
    telephone: captures.avisQrMobile,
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

  terrain: {
    titre: "Sur le chantier comme au bureau.",
    lead: "Le même outil sur votre téléphone, dans la camionnette, et sur l'ordinateur du bureau.",
    faits: [
      { icone: "sun", titre: "Lisible en plein soleil.", texte: "Texte foncé sur fond clair, contrastes élevés, aucun gris pâle." },
      { icone: "hand", titre: "Des boutons pour les gros doigts.", texte: "44 px au moins, utilisables avec des gants." },
      { icone: "wifi-off", titre: "Peu de réseau ? Pas de souci.", texte: "Vos photos et vos notes sont gardées sur le téléphone et partent dès que le réseau revient." },
      { icone: "monitor", titre: "Au bureau, l'écran complet.", texte: "Tableaux, devis et fiches sur grand écran, au clavier." },
    ] as Fait[],
    installable: "Appli installable sur l'écran d'accueil du téléphone.",
    scene: "Sonia, au bureau, prépare le devis sur l'ordinateur pendant que vous êtes chez le client. Vous le relisez sur votre téléphone, et il part.",
    navigateur: captures.ficheAffaireJournalPc,
    telephone: captures.ficheAffaireMobile,
    photoAlt: "Sur un chantier, le téléphone en main.",
  },

  confiance: {
    titre: "Vos clients restent à vous. Rien ne part sans vous.",
    points: [
      { icone: "lock", titre: "Vos données à part.", texte: "Chaque entreprise a ses données à part, cloisonnées dans la base elle-même, et ce cloisonnement est testé à chaque point d'entrée." },
      { icone: "user-check", titre: "Rien ne part sans votre accord.", texte: "Vous validez chaque devis, et une seule fois chaque modèle de message automatique." },
      { icone: "users", titre: "Des rôles contrôlés.", texte: "Dirigeant et bureau ont chacun leurs droits, contrôlés par le serveur.", suite: { texte: "Rôle poseur, sans aucun montant.", etat: "bientot" as const } },
      { icone: "star", titre: "Des avis dans les règles de Google.", texte: "Tous vos clients reçoivent le même lien, sans tri par note, sans cadeau. Vos avis ne risquent pas d'être retirés." },
      { icone: "shield", titre: "Les données de vos clients respectées.", texte: "Information de vos clients, lien pour ne plus recevoir de messages, durées de conservation, effacement sur demande. Les photos du Showroom sont nettoyées de leur position GPS et effacées après 30 jours." },
      { icone: "leaf", titre: "Travaux d'économies d'énergie.", texte: `Pompe à chaleur ou isolation ? La loi interdit la prospection par e-mail et SMS pour ces travaux : ${nom} coupe ces envois pour vous et vous garde le QR code.` },
    ] as (Fait & { suite?: { texte: string; etat: "bientot" } })[],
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
      { module: [{ texte: "Socle" }], contenu: [{ texte: "Suivi des affaires, demandes entrantes, équipe (dirigeant et bureau), appli téléphone et PC" }], comment: "Toujours inclus", prix: null, socle: true },
      { module: [{ texte: "Devis et factures" }], contenu: [{ texte: "Devis à la voix, PDF, articles ;" }, { texte: "factures et acomptes", etat: "bientot" }], comment: "À activer", prix: null },
      { module: [{ texte: "Avis et réputation" }], contenu: [{ texte: "Demandes d'avis, QR code, fiche Google, alertes" }], comment: "À activer", prix: null },
      { module: [{ texte: "Showroom IA" }], contenu: [{ texte: "Catalogue, liens clients, rendez-vous, un nombre de visuels par mois" }], comment: "À activer", prix: null },
      { module: [{ texte: "Assistant IA", etat: "bientot" }], contenu: [{ texte: "Assistant relié par MCP, tableau de bord, IA de devis et de réponses" }], comment: "À activer", prix: null },
      { module: [{ texte: "Chantiers et planning", etat: "bientot" }], contenu: [{ texte: "Poseur, planning, SAV, entretien" }], comment: "À activer", prix: null },
      { module: [{ texte: "SMS" }], contenu: [{ texte: "Demandes d'avis et relances par SMS" }], comment: "Au volume", prix: null },
    ] as LigneTarif[],
    agence: { module: "Avec l'agence", contenu: "Site, publicité, demandes qualifiées qui arrivent dans l'appli", lien: "Recevoir plus de demandes" },
    formulaire: {
      titre: "Être prévenu des prix",
      email: "Votre e-mail",
      bouton: "Être prévenu des prix",
      appui: "Un e-mail, pas de démarchage.",
      mentionRgpd: mentionRgpdPrix,
      succesTitre: "C'est noté.",
      succesTexte: "Vous recevrez les prix dès leur publication.",
    },
    boutonDemo: "Demander une démo",
  },

  faq: {
    titre: "Vos questions",
    autre: "Une autre question ?",
    autreLien: "Demandez-nous pendant la démo",
    questions: [
      { question: "Je dois changer de logiciel de devis ?", reponse: `Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans ${nom}, ils se remplissent seuls depuis l'affaire.` },
      { question: "Ça marche sur un chantier sans réseau ?", reponse: "Vos photos et vos notes sont gardées sur le téléphone et partent au retour du réseau. Le devis et l'envoi aux clients demandent du réseau." },
      { question: "L'IA envoie-t-elle des messages à mes clients sans moi ?", reponse: "Non. Vous validez chaque devis avant l'envoi, et une seule fois chaque modèle de message automatique (accusé de réception, demande d'avis). Sans votre accord, rien ne part." },
      { question: "Puis-je n'envoyer la demande d'avis qu'aux clients contents ?", reponse: "Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier." },
      { question: "Les couleurs du Showroom sont-elles exactes ?", reponse: "Proches, pas exactes : chaque visuel porte la mention « visuel indicatif ». Montrez l'échantillon avant la commande." },
      { question: "Ma secrétaire peut-elle s'en servir au bureau ?", reponse: "Oui, sur ordinateur, avec le rôle Bureau : elle prépare et envoie les devis, suit les affaires. Les réglages légaux et les messages automatiques restent au dirigeant." },
      { question: "Je fais de la pompe à chaleur : c'est adapté ?", reponse: `Oui : étapes Aides et Mise en service, TVA à 5,5 % vérifiée. Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : ${nom} coupe ces envois et vous garde le QR code pour les avis.` },
      { question: "Et la facture électronique obligatoire ?", reponse: `${nom} se branche sur une plateforme agréée pour émettre vos factures électroniques avant l'échéance légale.`, etat: "bientot" },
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
    formulaire: {
      titre: "Demander une démo",
      nom: "Votre nom",
      entreprise: "Votre entreprise",
      telephone: "Téléphone",
      email: "E-mail",
      metier: "Votre métier",
      facultatif: "facultatif",
      metierVide: "Choisir un métier",
      metiers: [
        "Menuiserie",
        "Fermetures, volets et portails",
        "Pompe à chaleur",
        "Isolation et rénovation énergétique",
        "Autre métier du bâtiment",
      ],
      piege: "Ne pas remplir ce champ",
      bouton: "Demander une démo",
      mentionRgpd: mentionRgpdDemo,
      lienConfidentialite: "Confidentialité",
      succesTitre: "Merci, c'est noté.",
      succesTexte: "Nous vous rappelons pour fixer la démo.",
      objetMail: `Demande de démo ${nom}`,
    },
  },

  // Textes communs aux deux formulaires.
  formulaires: {
    erreurNom: "Indiquez votre nom.",
    erreurTelephone: "Indiquez un numéro à 10 chiffres, par exemple 06 12 34 56 78.",
    erreurEmail: "Cette adresse e-mail semble incomplète.",
    erreurEmailRequis: "Indiquez votre e-mail.",
    mailto: "Votre messagerie va s'ouvrir. Envoyez le message pour confirmer votre demande.",
    nonBranche: "L'envoi n'est pas encore branché.",
    echecTitre: "L'envoi n'a pas marché.",
    echecTexte: "Réessayez dans un instant.",
    horsLigneTitre: "Pas de réseau.",
    horsLigneTexte: "Vos informations sont gardées : réessayez quand le réseau revient.",
    reessayer: "Réessayer",
    envoiEnCours: "Envoi en cours",
  },

  footer: {
    nom,
    phrase: "Le logiciel des artisans du bâtiment, de la demande à l'avis Google.",
    produit: {
      titre: "Produit",
      liens: [
        { label: "Suivi des affaires", href: "/#affaires" },
        { label: "Devis à la voix", href: "/#devis" },
        { label: "Showroom IA", href: "/#showroom" },
        { label: "Avis Google", href: "/#avis" },
        { label: "Assistant IA", href: "/#assistant" },
        { label: `Les ${nombreModules} modules`, href: "/#modules" },
        { label: "Tarifs", href: "/#tarifs" },
        { label: "FAQ", href: "/#faq" },
      ],
    },
    entreprise: { titre: "Entreprise", demo: "Demander une démo", seConnecter: "Se connecter", agence: "Recevoir plus de demandes" },
    legal: {
      titre: "Légal",
      liens: [
        { label: "Mentions légales", href: "/mentions-legales" },
        { label: "Confidentialité", href: "/confidentialite" },
      ],
    },
    copyright: (annee: number) => `© ${annee} ${nom}`,
    captures: "Captures de l'application avec des données fictives.",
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
  },
};

export type Contenu = typeof fr;
