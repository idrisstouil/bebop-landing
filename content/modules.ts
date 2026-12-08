import { config } from "./config";
import type { Etat, Fonction, Module } from "./types";

// Les 14 modules et leurs fonctions. Quand une fonction est livrée, passer son état à "v1".
const v1 = (texte: string): Fonction => ({ texte, etat: "v1" });
const bientot = (texte: string): Fonction => ({ texte, etat: "bientot" });

export const groupes = [
  "Recevoir les demandes",
  "Vendre",
  "Poser et facturer",
  "Fidéliser",
  "Piloter",
] as const;

export const modules: Module[] = [
  {
    id: "demandes",
    groupe: "Recevoir les demandes",
    icone: "inbox",
    nom: "Site et demandes entrantes",
    benefice: "Toutes vos demandes arrivent au même endroit, quelle que soit leur origine, sans recopier un numéro.",
    fonctions: [
      v1("Formulaire de votre site : la demande arrive seule dans l'appli, avec une alerte par e-mail."),
      v1("Demandes relayées par l'agence partenaire (publicité Facebook, Instagram, Google)."),
      v1("« Coller une demande » : l'e-mail d'une plateforme de mise en relation devient une affaire en 3 tapotements."),
      v1("Saisie rapide au téléphone : nom, numéro, métier, en quelques secondes."),
      v1("Client déjà connu reconnu : sa nouvelle demande rejoint son affaire en cours, sans doublon."),
      bientot("Page de demande pour l'artisan sans site."),
      bientot("Notification sur le téléphone."),
      bientot("Réceptionniste IA : l'appel manqué est repris, le client laisse sa demande, elle arrive dans l'appli."),
    ],
  },
  {
    id: "affaires",
    groupe: "Recevoir les demandes",
    icone: "square-kanban",
    nom: "Suivi des affaires",
    benefice: "Aucune demande oubliée, et chaque matin vous savez qui rappeler, qui relancer et où poser.",
    fonctions: [
      v1("Deux tableaux lisibles sur téléphone : Ventes (Nouvelle demande, Contacté, Visite technique, Devis envoyé) et Chantiers (À commander, Pose prévue, Réceptionné, Soldé)."),
      v1("« À faire » à l'ouverture : demandes à rappeler, visites du jour, devis à relancer à J+7, poses de demain."),
      v1("Un tapotement pour noter le résultat d'un appel : « Joint », « Pas de réponse », « A rappelé »."),
      v1("Fiche de l'affaire : client, adresse, métier, photos, documents, historique, détail et métrage écrit ou dicté."),
      v1("Motif obligatoire quand une affaire est perdue, pour savoir pourquoi vous perdez."),
      v1("Étapes propres à votre métier : Aides et Mise en service pour la pompe à chaleur."),
      bientot("Affaires qui dorment signalées."),
      bientot("« Rouvrir » une affaire perdue."),
      bientot("Ajout à l'agenda du téléphone."),
    ],
  },
  {
    id: "devis",
    groupe: "Vendre",
    icone: "mic",
    nom: "Devis à la voix",
    benefice: "Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir.",
    fonctions: [
      v1("Devis ouvert depuis l'affaire en 1 tapotement, déjà rempli : client, adresse, objet, validité."),
      v1("Lignes notées comme un relevé : pièce, largeur × hauteur en mm, quantité. Le prix peut attendre : la ligne reste « À chiffrer »."),
      v1("Dictée sur chaque champ, avec le micro du téléphone."),
      v1("TVA 5,5 / 10 / 20 % ligne par ligne, avec la question « Le logement a-t-il plus de 2 ans ? »."),
      v1("Totaux au centime, mentions obligatoires (assurance décennale, médiateur), formulaire de rétractation joint, franchise en base gérée."),
      v1("« Mes articles » : tapez « fen », votre fenêtre PVC 2 vantaux arrive avec son prix et sa TVA."),
      v1("PDF à votre logo et à votre couleur, envoyé par e-mail après « Vérifier avant d'envoyer »."),
      v1("« Marquer accepté » : l'affaire passe seule en Chantiers."),
      v1("Version 2 ou deuxième devis (bon, mieux, premium) sur la même affaire."),
      bientot("Devis par IA : vous dictez ou photographiez un devis fournisseur, l'IA propose les lignes, vous les validez une à une."),
      bientot("Signature électronique par le client sur son téléphone."),
      bientot("Options à cocher dans un seul devis, coefficient de marge, modèles de devis."),
      bientot("Import de vos tarifs Excel."),
      bientot("Visuel du Showroom joint au devis."),
    ],
  },
  {
    id: "showroom",
    groupe: "Vendre",
    icone: "scan-eye",
    nom: "Showroom IA",
    benefice: "Votre client voit vos fenêtres sur la photo de sa maison, depuis son canapé, et vous savez ce qu'il a choisi.",
    fonctions: [
      v1("Votre catalogue : fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos telles quelles et vos teintes."),
      v1("Un lien pour un client précis, par e-mail, SMS ou WhatsApp. Pas de compte à créer pour le client."),
      v1("Le client prend sa façade en photo, choisit produit et teinte : 2 visuels avant / après, à télécharger."),
      v1("« Je veux ce modèle » : le visuel arrive dans l'affaire, la pastille « Le client a choisi » s'allume, vous recevez un e-mail."),
      v1("« Montrer en rendez-vous » : la même page sur votre téléphone, devant le client."),
      v1("Mention « visuel indicatif » sur chaque visuel."),
      bientot("Simulateur sur votre site : chaque essai devient une demande."),
      bientot("Catalogues fabricants préremplis."),
      bientot("Plusieurs produits sur une même façade."),
      bientot("Relance d'un lien non ouvert."),
    ],
  },
  {
    id: "relances",
    groupe: "Vendre",
    icone: "message-square-text",
    nom: "Relances et SMS",
    benefice: "Les relances se font sans que vous y pensiez, et toujours avec vos mots validés une fois.",
    fonctions: [
      v1("« Relancer » à J+7 dans « À faire » pour chaque devis envoyé."),
      v1("Accusé de réception par e-mail à chaque nouvelle demande : « Je vous rappelle dans la journée »."),
      v1("Demandes d'avis et rappels par e-mail ou SMS."),
      v1("Chaque message automatique part d'un modèle que vous avez validé une fois ; le client peut se désinscrire en un tapotement."),
      bientot("Relance automatique des devis par e-mail."),
      bientot("Accusé de réception par SMS."),
      bientot("Alerte « devis ouvert par le client »."),
    ],
  },
  {
    id: "chantiers",
    groupe: "Poser et facturer",
    icone: "hard-hat",
    nom: "Chantiers et planning",
    benefice: "Vous voyez où en est chaque chantier, de la commande à la réception, sans tableau blanc.",
    fonctions: [
      v1("Tableau Chantiers : À commander (livraison en date ou en semaine, « S14 »), Pose prévue, Posé, Mise en service, Réceptionné avec ou sans réserves."),
      v1("Photos du chantier prises même sans réseau : elles partent seules au retour du réseau."),
      v1("« Réserves réglées » en un tapotement."),
      bientot("Rôle poseur avec « Mes poses » : adresse, consignes, photos, réception signée sur place, jamais aucun montant."),
      bientot("Planning d'équipe."),
      bientot("Prise de rendez-vous en ligne pour la visite technique."),
      bientot("SMS au client la veille de la pose."),
      bientot("SAV rattaché à l'affaire, contrats d'entretien de pompe à chaleur."),
    ],
  },
  {
    id: "facturation",
    groupe: "Poser et facturer",
    icone: "receipt",
    nom: "Facturation et acomptes",
    benefice: "Du devis signé à la facture de solde sans ressaisir, et sans piège sur l'acompte.",
    fonctions: [
      v1("Acompte noté à la signature, « Payé » en un geste à la fin du chantier."),
      v1("Alerte légale : signé chez le client, aucun paiement avant le 8e jour (« Pas d'acompte avant le 14/12 »)."),
      bientot("Facture d'acompte, facture de solde depuis le devis signé, avoir, numéros sans trou."),
      bientot("Demande d'acompte par e-mail avec votre IBAN, au premier jour permis ; paiement en ligne."),
      bientot("Suivi payé / impayé, relances d'impayés, fichier pour le comptable."),
      bientot("Facture électronique, par une plateforme agréée."),
    ],
  },
  {
    id: "aides",
    groupe: "Poser et facturer",
    icone: "hand-coins",
    nom: "Aides et primes",
    benefice: "Le reste à charge fait signer.",
    fonctions: [
      bientot("Suivi du dossier MaPrimeRénov' ou CEE : à monter, déposé, accordé, versé."),
      bientot("Reste à charge sur le devis."),
      bientot("Simulateur d'aides."),
    ],
  },
  {
    id: "documents",
    groupe: "Poser et facturer",
    icone: "shield-check",
    nom: "Documents de l'entreprise",
    benefice: "Ne jamais envoyer un devis avec une assurance périmée.",
    fonctions: [
      bientot("Décennale, RGE et Kbis au même endroit."),
      bientot("Alerte avant l'échéance, en tête de « À faire »."),
      bientot("Mention RGE sur le devis."),
    ],
  },
  {
    id: "avis",
    groupe: "Fidéliser",
    icone: "star",
    nom: "Avis et réputation Google",
    benefice: "Chaque chantier fini vous rapporte un avis, sans que vous ayez à y penser.",
    fonctions: [
      v1("La demande d'avis part seule le lendemain de la réception, à 10 h, avec le lien direct vers votre fiche Google."),
      v1("Deux rappels, à +3 et +7 jours, qui s'arrêtent dès que l'avis est reçu."),
      v1("Réserves à la réception : la demande attend qu'elles soient réglées."),
      v1("QR code plein écran à montrer au client, image à télécharger pour la carte de visite ou le camion."),
      v1("Fiche Google connectée : vos avis dans l'appli, alerte par e-mail à chaque nouvel avis, « Associer à un chantier »."),
      v1("Envoi par SMS."),
      bientot("Réponse proposée par l'IA, que vous relisez avant publication ; publication depuis l'appli."),
      bientot("Enquête de satisfaction séparée."),
      bientot("Vos avis affichés sur votre site."),
      bientot("Plaques NFC."),
      bientot("Facebook et Pages Jaunes."),
      bientot("Comparaison aux concurrents de votre secteur."),
    ],
  },
  {
    id: "visibilite",
    groupe: "Fidéliser",
    icone: "map-pin",
    nom: "Visibilité Google",
    benefice: "Plus de visibilité locale avec les mêmes clients contents.",
    fonctions: [
      bientot("Visuels de vos meilleurs avis, prêts pour la fiche Google et les réseaux."),
      bientot("Thèmes qui reviennent dans vos avis : ponctualité, propreté."),
    ],
  },
  {
    id: "espace-client",
    groupe: "Fidéliser",
    icone: "user-round",
    nom: "Espace client",
    benefice: "Moins d'appels « où en est mon chantier ? ».",
    fonctions: [
      bientot("Suivi des étapes par le client."),
      bientot("Documents et date de pose, sans vous appeler."),
    ],
  },
  {
    id: "assistant",
    groupe: "Piloter",
    icone: "sparkles",
    nom: "Assistant IA et MCP",
    benefice: "Vous posez une question à votre assistant IA, il vous répond avec vos chiffres et prépare le travail ; vous validez.",
    fonctions: [
      bientot(`${config.nom} relié à votre assistant IA, grâce au protocole MCP : il lit vos affaires, devis, chantiers et avis, et prépare des actions.`),
      bientot("Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris."),
      bientot("Ce qui touche un client (devis, relance, réponse à un avis) reste en brouillon jusqu'à votre accord."),
      bientot("Tableau de bord : devis signés, taux de transformation, demandes par origine, avis."),
      bientot("Résumé et tri des demandes par l'IA : urgence, budget."),
    ],
  },
  {
    id: "equipe",
    groupe: "Piloter",
    icone: "users",
    nom: "Équipe et rôles",
    benefice: "Chacun fait sa part, et vos clients restent chez vous.",
    fonctions: [
      v1("Invitation d'un membre par e-mail, retrait ou changement de rôle à tout moment."),
      v1("Rôles Dirigeant et Bureau : le bureau prépare et envoie, le dirigeant garde les réglages légaux et les messages automatiques."),
      v1("Plusieurs entreprises avec un seul compte, chacune séparée."),
      bientot("Rôle Poseur : ses poses, ses photos, jamais un montant."),
      bientot("Changer d'entreprise sans se déconnecter."),
      bientot("Double authentification ; connexion par Google ou Apple."),
    ],
  },
];

/** État calculé d'un module : « bientot » si toutes ses fonctions le sont. */
export function etatModule(m: Module): Etat {
  return m.fonctions.every((f) => f.etat === "bientot") ? "bientot" : "v1";
}

/** Fonctions dans l'ordre d'affichage : disponibles d'abord. */
export function fonctionsTriees(m: Module): Fonction[] {
  return [...m.fonctions.filter((f) => f.etat === "v1"), ...m.fonctions.filter((f) => f.etat !== "v1")];
}

export const nombreModules = modules.length;
