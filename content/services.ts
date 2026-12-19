import { assistantsExternes, config } from "./config";
import { captures, capturesAttendues, type PanneauModule } from "./fr";
import type { Capture, Faq, IconName, Teinte } from "./types";

// Pages de services (référencement). Une page par sujet, chacune visant une requête.
// Règles : on ne montre que ce qui existe ; exemples chiffrés fictifs et marqués « Exemple : » ;
// noms inventés ; rien n'est envoyé à un client final sans la validation de l'artisan.

const nom = config.nom;

export type Etape = { titre: string; texte: string; capture?: Capture };
export type CasUsage = { metier: string; titre: string; texte: string };
export type Service = {
  slug: string;
  /** Libellé court : pied de page, liens croisés, llms.txt. */
  nomCourt: string;
  /** <title> : 60 caractères au plus. */
  titreSeo: string;
  /** meta description : 155 caractères au plus. */
  description: string;
  h1: string;
  chapeau: string;
  teinte: Teinte;
  icone: IconName;
  /** Remplaçant des captures attendues (panneau du module, jamais une fausse interface). */
  panneau: PanneauModule;
  probleme: { titre: string; texte: string; points: string[] };
  solution: { titre: string; etapes: Etape[] };
  cas: CasUsage[];
  exemple?: { titre: string; lignes: string[]; note?: string };
  faq: Faq[];
  liens: string[];
  /** Page fournisseur : formulaire « Devenir fournisseur partenaire » à la place de l'appel à l'action artisan. */
  fournisseur?: boolean;
};

const C = captures;
const A = capturesAttendues;

export const services: Service[] = [
  {
    slug: "crm-artisan",
    nomCourt: "CRM artisan",
    titreSeo: `CRM artisan du bâtiment : suivi des affaires | ${nom}`,
    description: "Demandes, rappels, « À faire » du jour et tableau des affaires : le CRM pensé pour les artisans du bâtiment, sur téléphone et sur PC.",
    h1: "Le CRM des artisans du bâtiment : chaque demande suivie jusqu'au chantier",
    chapeau: `${nom} range toutes vos demandes au même endroit et vous dit chaque matin qui rappeler, qui relancer et où poser. Sur le téléphone dans la camionnette, sur l'ordinateur au bureau.`,
    teinte: "bleuet",
    icone: "square-kanban",
    panneau: { icone: "square-kanban", teinte: "bleuet", titre: "Suivi des affaires", lignes: ["Toutes les demandes au même endroit", "« À faire » chaque matin", "Une fiche par affaire, du premier appel à l'avis"] },
    probleme: {
      titre: "Des demandes partout, des rappels oubliés",
      texte: "Un appel sur le chantier, un e-mail d'une plateforme, un formulaire sur votre site, un SMS le soir : les demandes arrivent de partout, et finissent sur un carnet ou dans votre tête.",
      points: [
        "Un client rappelé trop tard est un client qui a signé ailleurs.",
        "Les devis envoyés dorment sans relance.",
        "Le soir, il faut tout recopier au bureau.",
      ],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Toutes les demandes au même endroit.", texte: "Le formulaire de votre site arrive seul. Un e-mail de plateforme se colle avec « Coller une demande ». Un appel se note en quelques secondes : téléphone, nom, commune, souhait du client.", capture: C.nouvelleDemandePc },
        { titre: "« À faire » chaque matin.", texte: "Rappels en retard, rappels du moment, visites du jour, devis à relancer, poses de demain : la journée tient sur un écran, avec un bouton Appeler.", capture: C.pipelineAFairePc },
        { titre: "Un geste après l'appel.", texte: "« Joint », « Pas de réponse », « A rappelé » : l'étape avance et la prochaine action est prévue. Appeler, SMS et Itinéraire sont en haut de la fiche.", capture: C.ficheAffaireMobile },
        { titre: "Le tableau des affaires, en glisser-déposer sur PC.", texte: "Nouvelle demande, Contacté, Visite technique, Devis envoyé : chaque colonne affiche son nombre et son total. Sur l'ordinateur, vous glissez une carte d'une étape à l'autre.", capture: C.pipelineTableauPc },
        { titre: "Le point du matin par e-mail.", texte: "À 7 h, un e-mail « Votre journée » : les rappels du jour, les poses de la semaine, les devis à relancer et les SAV ouverts.", capture: A.pointDuMatinEmailMobile },
      ],
    },
    cas: [
      { metier: "Menuisier poseur de volets", titre: "La demande de la plateforme ne se perd plus.", texte: `Une demande Habitatpresto arrive par e-mail. ${nom} la classe et propose de créer l'affaire avec les coordonnées : le menuisier valide d'un geste, le rappel est dans « À faire ».` },
      { metier: "Installateur de pompes à chaleur", titre: "Les étapes de son métier.", texte: "Ses affaires passent par les étapes Aides et Mise en service. La TVA à 5,5 % est vérifiée sur le devis, et la mise en service apparaît dans le suivi du chantier." },
      { metier: "Entreprise de rénovation de 5 personnes", titre: "Chacun voit ce qui le concerne.", texte: "Le dirigeant voit tout, la secrétaire prépare les devis au bureau avec le rôle Bureau, les deux poseurs ne voient que leurs poses, jamais un montant." },
    ],
    exemple: {
      titre: "Exemple : lundi matin chez Menuiseries Durand",
      lignes: [
        "7 actions dans « À faire » aujourd'hui, 4 demain.",
        "2 rappels : Mme Lefèvre (en retard) et M. Garcia (maintenant).",
        "1 visite technique à 14 h, 1 devis à envoyer, 1 devis à relancer.",
      ],
      note: "Données fictives.",
    },
    faq: [
      { question: "Ça marche sur le téléphone ?", reponse: "Oui. L'appli est pensée pour le téléphone (lisible en plein soleil, grands boutons) et s'installe sur l'écran d'accueil. Au bureau, vous avez l'écran complet sur l'ordinateur." },
      { question: "Et les demandes des plateformes de mise en relation ?", reponse: "Vous collez l'e-mail reçu avec « Coller une demande » : l'affaire est créée en 3 tapotements. Vous pouvez aussi transférer vos e-mails à votre adresse « E-mails reçus » : l'IA les classe et propose de créer l'affaire, vous validez." },
      { question: "Un client déjà connu redemande un devis : j'ai un doublon ?", reponse: "Non. Le client est reconnu et sa nouvelle demande rejoint son affaire en cours." },
      { question: "Mes poseurs voient-ils mes prix ?", reponse: "Non. Avec le rôle Poseur, ils voient seulement leurs poses : adresse, Itinéraire, Appeler, fiche de pose, plans, photos et PV. Jamais un montant." },
      { question: "Que deviennent les affaires perdues ?", reponse: "Un motif est demandé quand une affaire est perdue. Vous savez ainsi pourquoi vous perdez des chantiers." },
    ],
    liens: ["logiciel-devis-artisan", "relance-devis", "emails-clients-artisan"],
  },
  {
    slug: "logiciel-devis-artisan",
    nomCourt: "Logiciel de devis",
    titreSeo: `Logiciel de devis artisan : dicté, vérifié, envoyé | ${nom}`,
    description: "Devis dictés sur le chantier, TVA juste ligne par ligne, prix fournisseurs, PDF à vos couleurs et page client pour accepter. Rien ne part sans vous.",
    h1: "Logiciel de devis pour artisan : vous dictez les cotes, le devis est prêt",
    chapeau: "Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir. Vous vérifiez, vous envoyez : rien ne part chez le client sans votre geste.",
    teinte: "soleil",
    icone: "file-pen-line",
    panneau: { icone: "file-pen-line", teinte: "soleil", titre: "Devis", lignes: ["Lignes dictées sur le chantier", "TVA juste, ligne par ligne", "Vérifié par vous avant l'envoi"] },
    probleme: {
      titre: "Le devis se fait le soir, et il part trop tard",
      texte: "Les cotes sont sur un bout de papier, les prix dans le tarif du fournisseur, la TVA à vérifier à chaque ligne. Le devis attend le soir ou le week-end, pendant que le client en reçoit d'autres.",
      points: [
        "Recopier le métrage prend du temps et crée des erreurs.",
        "Une TVA à 5,5 %, 10 % ou 20 % mal choisie coûte cher.",
        "Un devis qui arrive une semaine après la visite a moins de chances d'être signé.",
      ],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Dictée sur chaque champ.", texte: "« Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Pièce, désignation, largeur, hauteur, quantité : les lignes se remplissent pendant que vous parlez.", capture: C.devisEditeurMobile },
        { titre: "Vos articles et les prix de vos fournisseurs.", texte: "« Mes articles » apporte votre fenêtre avec son prix et sa TVA. Depuis le catalogue d'un fournisseur, le produit configuré arrive avec le prix de vente calculé.", capture: A.fournisseursDevisLignePc },
        { titre: "La TVA juste, ligne par ligne.", texte: "5,5 %, 10 % ou 20 %, totaux au centime, mentions obligatoires et formulaire de rétractation joints.", capture: C.devisTotauxPc },
        { titre: "Vérifier, puis envoyer.", texte: "L'écran « Vérifier » montre l'adresse, le message et le récapitulatif. Le PDF est à votre logo et à votre couleur. Rien ne part sans votre validation.", capture: C.devisVerifierMobile },
        { titre: "Le client accepte en ligne.", texte: "Il ouvre sa page, lit le devis et l'accepte. L'affaire avance, et sans réponse au bout de 7 jours, une relance est préparée pour vous." },
      ],
    },
    cas: [
      { metier: "Poseur de volets roulants", titre: "Un devis de 3 volets depuis le tarif du fournisseur.", texte: "Il cherche le produit chez son fournisseur, entre les cotes, et le prix de vente arrive dans le devis. Le client ne voit que le prix de vente : ni le prix d'achat, ni la remise, ni le nom du fournisseur." },
      { metier: "Menuisier", titre: "Le devis chiffré dans la camionnette.", texte: "Après la visite, il dicte les 6 ouvertures, ajoute une remise et touche « Vérifier ». Le devis part avant le chantier suivant." },
      { metier: "Installateur de pompes à chaleur", titre: "La TVA vérifiée ligne par ligne.", texte: "La pompe à chaleur passe à 5,5 %, une ligne de travaux annexes à 10 % : les totaux sont calculés au centime." },
    ],
    exemple: {
      titre: "Exemple : devis de fenêtres et porte pour M. Martin",
      lignes: [
        "Total HT : 5 935,00 €.",
        "TVA 5,5 % sur 3 635,00 € : 199,93 €.",
        "TVA 10 % sur 2 300,00 € : 230,00 €.",
        "Total TTC : 6 364,93 €.",
      ],
      note: "Montants fictifs.",
    },
    faq: [
      { question: "Je dois changer de logiciel de devis ?", reponse: `Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans ${nom}, ils se remplissent seuls depuis l'affaire.` },
      { question: "Quels taux de TVA ?", reponse: "5,5 %, 10 % et 20 %, choisis ligne par ligne. Les totaux par taux et le total TTC sont calculés au centime." },
      { question: "Le devis contient-il les mentions obligatoires ?", reponse: "Oui : mentions obligatoires et formulaire de rétractation sont joints au devis." },
      { question: "Le devis part-il tout seul ?", reponse: "Non. Vous passez par « Vérifier », puis vous touchez « Envoyer ». Rien ne part chez le client sans votre validation." },
      { question: "Mon client voit-il mon prix d'achat ?", reponse: "Non. Quand une ligne vient du catalogue d'un fournisseur, le client ne voit que le prix de vente. Le prix d'achat, la remise et le nom du fournisseur restent chez vous." },
    ],
    liens: ["catalogue-fournisseur-prix", "relance-devis", "crm-artisan"],
  },
  {
    slug: "relance-devis",
    nomCourt: "Relance des devis",
    titreSeo: `Relance de devis client : prête en 2 gestes | ${nom}`,
    description: "Au bout de 7 jours sans réponse, la relance du devis est préparée. Vous la relisez et l'envoyez en deux gestes. Le client peut ne plus être relancé.",
    h1: "Relance de devis : la relance est prête, vous l'envoyez en deux gestes",
    chapeau: `Un devis sans réponse depuis 7 jours ? ${nom} prépare une relance personnalisée et la met dans « À faire ». Vous la relisez, vous l'envoyez. Elle ne part jamais sans vous.`,
    teinte: "ardoise",
    icone: "send",
    panneau: { icone: "send", teinte: "ardoise", titre: "Relance des devis", lignes: ["Préparée à 7 jours sans réponse", "Relue et envoyée par vous", "Le client peut ne plus être relancé"] },
    probleme: {
      titre: "Les devis envoyés dorment",
      texte: "Le devis est parti, le client ne répond pas, et la journée passe. Relancer demande de retrouver le devis, d'écrire un message, de penser à le faire au bon moment.",
      points: [
        "Sans relance, un client indécis signe chez celui qui l'a rappelé.",
        "Écrire chaque relance à la main prend du temps.",
        "Relancer trop souvent agace.",
      ],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "7 jours sans réponse.", texte: "Le délai est réglable. Passé ce délai, le devis remonte dans « À faire » avec sa relance." },
        { titre: "Une relance déjà écrite.", texte: "Le message reprend le nom du client et son projet. Vous le relisez et le modifiez si vous voulez.", capture: A.relanceAFaireMobile },
        { titre: "Envoyée en deux gestes.", texte: "Vous relisez, vous envoyez. Rien ne part sans votre validation." },
        { titre: "Le client garde la main.", texte: "Il peut demander à ne plus être relancé : la relance suivante n'est pas préparée." },
        { titre: "La suite sur la fiche.", texte: "« Relancé », « Signé », « Perdu » : vous notez le résultat d'un geste, la prochaine action est prévue.", capture: C.ficheAffairePc },
      ],
    },
    cas: [
      { metier: "Installateur de pompes à chaleur", titre: "La relance prête dans « À faire ».", texte: "Il n'a pas de nouvelle d'un devis envoyé il y a 7 jours : la relance est prête dans « À faire », il la relit et l'envoie." },
      { metier: "Menuisier", titre: "Le client compare deux devis.", texte: "La note de l'affaire dit « compare avec un autre devis, rappeler mardi ». La relance est relue avant de partir, et le rappel de mardi est dans « À faire »." },
      { metier: "Entreprise de rénovation", titre: "La secrétaire relance pour toute l'équipe.", texte: "Au bureau, elle voit tous les devis à relancer de la journée, relit chaque message et l'envoie." },
    ],
    exemple: {
      titre: "Exemple : le devis de Mme Mercier",
      lignes: [
        "Devis D-2026-0142 de 8 420,37 € envoyé le 27/11.",
        "Le 4/12, sans réponse, la relance est dans « À faire ».",
        "Relue et envoyée en deux gestes ; le rappel est prévu le mardi suivant.",
      ],
      note: "Données fictives.",
    },
    faq: [
      { question: "Les relances partent-elles seules ?", reponse: "Non. La relance est préparée, vous la relisez et vous l'envoyez. Rien ne part chez un client sans votre validation." },
      { question: "Je peux changer le délai de 7 jours ?", reponse: "Oui, le délai est réglable." },
      { question: "Et si le client ne veut plus être relancé ?", reponse: "Il peut le demander : il n'est plus relancé." },
      { question: "Je peux modifier le message ?", reponse: "Oui. La relance est un brouillon : vous la lisez et la changez avant de l'envoyer." },
    ],
    liens: ["logiciel-devis-artisan", "crm-artisan", "assistant-ia-artisan"],
  },
  {
    slug: "catalogue-fournisseur-prix",
    nomCourt: "Prix fournisseurs dans le devis",
    titreSeo: `Tarif fournisseur dans vos devis de menuiserie | ${nom}`,
    description: "Cherchez le produit chez votre fournisseur, entrez les cotes : prix d'achat et de vente calculés, ajoutés au devis. Le client ne voit que le prix de vente.",
    h1: "Le tarif fournisseur dans vos devis de menuiserie : cherchez, configurez, c'est chiffré",
    chapeau: "Plus besoin d'ouvrir le tarif PDF du fabricant pour chaque ligne. Vous cherchez le produit, vous entrez les cotes et les options : le prix de vente est calculé avec votre coefficient et arrive dans le devis.",
    teinte: "menthe",
    icone: "tags",
    panneau: { icone: "tags", teinte: "menthe", titre: "Catalogues fournisseurs", lignes: ["Le produit configuré, cotes et options", "Prix d'achat et prix de vente calculés", "Ajouté au devis en un geste"] },
    probleme: {
      titre: "Chiffrer avec le tarif papier prend une soirée",
      texte: "Le tarif du fabricant fait des dizaines de pages, change au fil de l'année, et chaque ligne demande de chercher la bonne grille, la bonne option, puis d'appliquer votre coefficient.",
      points: [
        "Un tarif périmé, c'est une marge perdue.",
        "Recopier les prix crée des erreurs.",
        "Comparer deux fournisseurs prend encore plus de temps.",
      ],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "La page Fournisseurs.", texte: "Vous cherchez un produit dans le catalogue de vos fournisseurs." },
        { titre: "Cotes et options.", texte: "Vous entrez la largeur, la hauteur et les options. Le prix d'achat s'affiche, et le prix de vente est calculé avec votre coefficient.", capture: A.fournisseursRecherchePc },
        { titre: "Ajouté au devis.", texte: "Le produit arrive dans le devis avec son prix de vente. Vous vérifiez la ligne comme les autres.", capture: A.fournisseursDevisLignePc },
        { titre: "Comparer avec l'assistant.", texte: "« Compare ce volet chez mes deux fournisseurs » : l'assistant vous donne les prix, vous choisissez." },
      ],
    },
    cas: [
      { metier: "Poseur de volets roulants", titre: "3 volets roulants chiffrés en quelques minutes.", texte: "Il prépare un devis de 3 volets roulants : il cherche le produit chez son fournisseur, entre les cotes, le prix de vente arrive dans le devis ; le client ne voit que le prix de vente." },
      { metier: "Menuisier", titre: "Deux fournisseurs comparés.", texte: "Il hésite entre deux fabricants pour une porte d'entrée alu : l'assistant compare les prix des deux catalogues, il garde le meilleur pour son client." },
      { metier: "Entreprise de rénovation", titre: "Le bureau chiffre avec le bon tarif.", texte: "La secrétaire prépare les devis avec le tarif publié par le fournisseur : il est toujours celui en vigueur." },
    ],
    exemple: {
      titre: "Exemple : un volet roulant de 1 200 × 1 350 mm",
      lignes: [
        "Prix d'achat : 412,00 € HT.",
        "Coefficient de l'artisan : 1,6.",
        "Prix de vente : 659,20 € HT, soit 1 977,60 € HT pour 3 volets.",
        "Le client voit seulement le prix de vente.",
      ],
      note: "Prix fictifs.",
    },
    faq: [
      { question: "Mon client voit-il mon prix d'achat ou ma remise ?", reponse: "Jamais. Le prix d'achat, la remise et le nom du fournisseur ne sont pas visibles par le client final : il ne voit que le prix de vente." },
      { question: "D'où viennent les prix ?", reponse: "Du tarif publié par le fournisseur dans son espace. Il vous invite avec votre remise." },
      { question: "Mon fournisseur n'est pas encore là. Que faire ?", reponse: "Parlez-lui de l'espace fournisseur : il importe son tarif en PDF ou Excel et invite ses artisans clients." },
      { question: "Je peux modifier la ligne après l'ajout ?", reponse: "Oui. La ligne est dans votre devis : vous la vérifiez comme les autres avant l'envoi." },
    ],
    liens: ["logiciel-devis-artisan", "espace-fournisseur", "assistant-ia-artisan"],
  },
  {
    slug: "espace-fournisseur",
    nomCourt: "Espace fournisseur",
    titreSeo: `Espace fournisseur : votre tarif chez les artisans | ${nom}`,
    description: "Fabricants et distributeurs : importez votre tarif PDF ou Excel, vérifiez, publiez, invitez vos artisans avec leur remise. Toujours à jour.",
    h1: "Espace fournisseur : diffusez votre tarif aux artisans, toujours à jour",
    chapeau: `Fabricant ou distributeur ? Publiez votre tarif dans ${nom} : vos artisans clients configurent vos produits et les ajoutent à leurs devis, au bon prix, avec leur remise.`,
    teinte: "menthe",
    icone: "tags",
    panneau: { icone: "tags", teinte: "menthe", titre: "Espace fournisseur", lignes: ["Tarif PDF ou Excel lu par l'IA", "Points à vérifier avant publication", "Vos artisans invités avec leur remise"] },
    probleme: {
      titre: "Votre tarif vit dans des PDF",
      texte: "Chaque mise à jour du tarif repart par e-mail, et vos artisans chiffrent parfois avec l'ancienne version. Votre équipe passe du temps au téléphone à donner des prix.",
      points: [
        "Des devis faits avec un tarif périmé.",
        "Des appels pour un prix ou une option.",
        "Aucune idée de l'usage réel de votre tarif.",
      ],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Importez votre tarif.", texte: "PDF ou Excel : l'IA le lit et prépare votre catalogue." },
        { titre: "Vérifiez les points signalés.", texte: "Les points à vérifier sont listés avant la publication. Vous corrigez, vous validez.", capture: A.fournisseurImportPointsPc },
        { titre: "Publiez.", texte: "Le tarif publié est celui que vos artisans utilisent dans leurs devis." },
        { titre: "Invitez vos artisans avec leur remise.", texte: "Chaque pro rattaché voit vos produits avec ses conditions." },
        { titre: "Suivez l'usage.", texte: "Des statistiques en nombres : recherches, produits configurés, lignes ajoutées aux devis. Jamais les clients des artisans." },
      ],
    },
    cas: [
      { metier: "Fabricant de menuiseries PVC", titre: "Un nouveau tarif, publié une fois.", texte: "Le tarif de l'année est importé, les points signalés sont vérifiés, et tous les artisans rattachés chiffrent avec la nouvelle version." },
      { metier: "Distributeur de volets et portails", titre: "Moins d'appels pour un prix.", texte: "Ses artisans configurent eux-mêmes les cotes et les options : le prix est calculé, l'équipe commerciale répond aux vraies questions." },
    ],
    exemple: {
      titre: "Exemple : le mois d'un fabricant",
      lignes: ["38 recherches de produits par ses artisans.", "21 produits configurés.", "12 lignes ajoutées à des devis."],
      note: "Chiffres fictifs, pour montrer la forme des statistiques : des nombres, jamais les clients des artisans.",
    },
    faq: [
      { question: "Voyez-vous les clients des artisans ?", reponse: "Non. Les statistiques sont des nombres d'usage. Les clients des artisans, leurs devis et leurs prix de vente ne vous sont jamais montrés." },
      { question: "Quels formats de tarif ?", reponse: "PDF ou Excel. L'IA lit le tarif et liste les points à vérifier avant que vous publiiez." },
      { question: "Qui fixe les remises ?", reponse: "Vous. Vous invitez chaque pro avec sa remise." },
      { question: "Comment mettre à jour le tarif ?", reponse: "Vous importez la nouvelle version, vous vérifiez, vous publiez : vos artisans utilisent aussitôt le tarif à jour." },
      { question: "Combien ça coûte ?", reponse: "Nous en parlons ensemble : remplissez le formulaire, nous vous rappelons." },
    ],
    liens: ["catalogue-fournisseur-prix", "logiciel-devis-artisan", "crm-artisan"],
    fournisseur: true,
  },
  {
    slug: "emails-clients-artisan",
    nomCourt: "E-mails clients classés",
    titreSeo: `E-mails clients classés par l'IA, validés par vous | ${nom}`,
    description: "Transférez vos e-mails à votre adresse : l'IA classe demandes, clients connus, devis fournisseurs, réclamations, et propose l'action. Vous validez.",
    h1: "Gérer les demandes clients par e-mail : l'IA classe, propose, vous validez",
    chapeau: `Chaque entreprise a son adresse de transfert. Vos e-mails y arrivent, l'IA les classe et propose quoi faire. Vous validez d'un geste. ${nom} ne répond jamais seul à un client.`,
    teinte: "ciel",
    icone: "inbox",
    panneau: { icone: "inbox", teinte: "ciel", titre: "E-mails reçus", lignes: ["Classés par l'IA", "Une action proposée pour chacun", "Rien ne part sans votre validation"] },
    probleme: {
      titre: "La boîte e-mail déborde",
      texte: "Demandes de plateformes, clients qui écrivent, devis de fournisseurs, réclamations : tout arrive au même endroit, et une demande importante se perd entre deux publicités.",
      points: ["Une demande lue trop tard.", "Des coordonnées recopiées à la main.", "Une réclamation qui reste sans suite."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Une adresse de transfert pour votre entreprise.", texte: "Vous transférez vos e-mails, ou vous réglez un transfert automatique dans votre messagerie." },
        { titre: "Chaque e-mail classé.", texte: "Nouvelle demande, client connu, devis fournisseur, réclamation.", capture: A.emailsRecusListeMobile },
        { titre: "Une action proposée.", texte: "Créer l'affaire, ajouter une note, ouvrir un SAV, préparer une réponse.", capture: A.emailsRecusPropositionPc },
        { titre: "Vous validez.", texte: "Rien n'est créé ni envoyé sans votre accord. La réponse préparée reste un brouillon jusqu'à votre envoi." },
      ],
    },
    cas: [
      { metier: "Menuisier", titre: "La demande Habitatpresto devient une affaire.", texte: `Un menuisier reçoit une demande Habitatpresto par e-mail : ${nom} la classe, propose de créer l'affaire avec les coordonnées, l'artisan valide en un clic.` },
      { metier: "Installateur de pompes à chaleur", titre: "La réclamation devient un SAV.", texte: "Un client écrit que sa pompe à chaleur fait du bruit : l'e-mail est classé « réclamation », l'IA propose d'ouvrir un SAV sur son chantier, l'installateur valide." },
      { metier: "Entreprise de rénovation", titre: "Le devis du fournisseur rangé dans l'affaire.", texte: "Le devis d'un fournisseur arrive par e-mail : l'IA propose de l'ajouter en note à la bonne affaire." },
    ],
    exemple: {
      titre: "Exemple : la boîte du lundi matin",
      lignes: ["6 e-mails reçus pendant le week-end.", "2 nouvelles demandes, 1 client connu, 2 devis fournisseurs, 1 réclamation.", "6 actions proposées, validées en quelques minutes."],
      note: "Données fictives.",
    },
    faq: [
      { question: "Je dois changer d'adresse e-mail ?", reponse: "Non. Vous gardez votre adresse et vous transférez les e-mails à votre adresse de transfert." },
      { question: "L'IA répond-elle à mes clients ?", reponse: "Non. Elle prépare une réponse que vous relisez. Rien ne part sans votre validation." },
      { question: "Qu'est-ce que l'IA sait faire avec un e-mail ?", reponse: "Le classer (nouvelle demande, client connu, devis fournisseur, réclamation) et proposer une action : créer l'affaire, ajouter une note, ouvrir un SAV ou préparer une réponse." },
      { question: "Et si le classement est faux ?", reponse: "Vous ne validez pas la proposition et vous choisissez l'action vous-même. Rien n'est fait sans vous." },
    ],
    liens: ["crm-artisan", "sav-artisan", "assistant-ia-artisan"],
  },
  {
    slug: "suivi-chantier",
    nomCourt: "Suivi de chantier",
    titreSeo: `Logiciel suivi de chantier et PV de réception | ${nom}`,
    description: "Planning des poseurs, fiche de pose, PV de réception signé sur le téléphone, réserves avec photos, photos avant et après : tout le chantier suivi.",
    h1: "Logiciel de suivi de chantier : planning, fiche de pose et PV de réception signé",
    chapeau: "La semaine de votre équipe sur un écran, une fiche de pose pour chaque poseur, et le PV signé au doigt le jour de la fin. Sur le téléphone comme sur l'ordinateur du bureau.",
    teinte: "indigo",
    icone: "hard-hat",
    panneau: { icone: "hard-hat", teinte: "indigo", titre: "Chantiers", lignes: ["Planning des poseurs", "Fiche de pose", "PV signé sur le téléphone"] },
    probleme: {
      titre: "Le planning est sur un tableau blanc",
      texte: "Le planning change, le poseur n'a pas la bonne adresse, le PV papier se perd dans la camionnette, et la réserve notée à la main est oubliée.",
      points: ["Des poses déplacées sans prévenir le client.", "Des PV papier égarés.", "Des réserves sans photo, donc sans preuve."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Le planning des poseurs.", texte: "La semaine de l'équipe, jour par jour. « À planifier » liste les chantiers qui attendent une date ; une double pose est signalée.", capture: C.chantierPlanningPc },
        { titre: "La fiche de pose.", texte: "« Mes poses » pour chaque poseur : adresse, Itinéraire, Appeler, matériel, consommables, plans et points d'attention. Jamais un montant." },
        { titre: "Le PV signé sur le téléphone.", texte: "Le client lit le PV et signe au doigt. Le PV est rangé en PDF dans le dossier.", capture: C.chantierPvMobile },
        { titre: "Les réserves avec leurs photos.", texte: "Chaque réserve est décrite et photographiée, puis réglée une à une.", capture: C.chantierPvReserveMobile },
        { titre: "Photos avant et après.", texte: "Photos Avant, Pendant et Après travaux, commentées et rangées sur le chantier." },
      ],
    },
    cas: [
      { metier: "Menuisier", titre: "La réception, puis l'avis.", texte: "À la réception du chantier, le client signe le PV sur le téléphone, une réserve est notée avec sa photo ; le lendemain, la demande d'avis Google part." },
      { metier: "Entreprise de rénovation de 5 personnes", titre: "Deux poseurs, une semaine lisible.", texte: "Le dirigeant planifie la semaine au bureau. Chaque poseur ouvre « Mes poses » le matin et touche « Itinéraire »." },
      { metier: "Installateur de pompes à chaleur", titre: "La mise en service dans le suivi.", texte: "Le chantier passe par Pose prévue, Posé, Mise en service, puis Réceptionné." },
    ],
    exemple: {
      titre: "Exemple : la semaine du 14 décembre",
      lignes: ["9 poses planifiées du lundi au vendredi, 3 poseurs.", "4 chantiers « À planifier ».", "1 date changée, le client à prévenir à nouveau."],
      note: "Données fictives.",
    },
    faq: [
      { question: "Mes poseurs voient-ils les montants ?", reponse: "Non. Avec le rôle Poseur, ils voient leurs poses, la fiche de pose, les plans, les photos et le PV. Jamais un montant." },
      { question: "Le client est-il prévenu de la date ?", reponse: "Oui, après votre relecture : vous relisez le message et vos consignes, puis il part par e-mail, ou par SMS depuis votre téléphone." },
      { question: "Ça marche sur un chantier sans réseau ?", reponse: "Il faut un peu de réseau pour enregistrer. Sans réseau, l'appli vous le dit, et un PV en cours reste à l'écran, prêt à repartir avec « Réessayer »." },
      { question: "Que deviennent les réserves ?", reponse: "Elles sont notées avec leurs photos sur le PV, puis réglées une à une. S'il reste des réserves, la demande d'avis attend qu'elles soient réglées." },
    ],
    liens: ["sav-artisan", "avis-google-artisan", "crm-artisan"],
  },
  {
    slug: "sav-artisan",
    nomCourt: "SAV",
    titreSeo: `Gestion du SAV artisan : QR code et réclamations | ${nom}`,
    description: "Un QR code sur vos documents, le client décrit son souci avec des photos, le SAV arrive sur le bon chantier. Classé, suivi, et vous voyez ce qui revient.",
    h1: "Gestion du SAV pour artisan : un QR code, la réclamation arrive sur le bon chantier",
    chapeau: "Votre client scanne le QR collé sur votre facture, décrit le souci et joint ses photos. Vous retrouvez tout sur le chantier, vous classez en deux touches, vous suivez jusqu'au bout.",
    teinte: "sapin",
    icone: "wrench",
    panneau: { icone: "wrench", teinte: "sapin", titre: "SAV", lignes: ["Déclaré par le client avec ses photos", "Rattaché au bon chantier", "Classé et suivi jusqu'au bout"] },
    probleme: {
      titre: "Les réclamations arrivent n'importe comment",
      texte: "Un SMS flou, un appel pendant une pose, un e-mail sans photo : il faut retrouver le chantier, la date de pose, savoir si c'est sous garantie.",
      points: ["Des SAV oubliés.", "Des allers-retours pour comprendre le problème.", "Aucune idée de ce qui revient le plus."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Un lien et un QR à coller partout.", texte: "Sur vos factures, votre PV, une étiquette sur l'appareil ou votre camion. Pas de compte à créer pour le client." },
        { titre: "Le client décrit et photographie.", texte: "Il écrit son problème et joint jusqu'à 5 photos.", capture: C.savFormulaireMobile },
        { titre: "Rattaché et classé.", texte: "L'appli propose le bon chantier, vous confirmez. Réglage, Casse, Panne ou défaut ; Sous garantie, Hors garantie ou À voir : vous choisissez, la date de réception est affichée.", capture: C.savFichePc },
        { titre: "Suivi jusqu'au bout.", texte: "Nouveau, En cours, Réglé ou Sans suite, avec notes et photos. Vous répondez au client depuis votre téléphone : rien ne part de l'appli sans vous." },
        { titre: "« Ce qui revient ».", texte: "Les SAV comptés par produit, par fournisseur et par poseur, pour le dirigeant." },
      ],
    },
    cas: [
      { metier: "Menuisier poseur de volets", titre: "Le volet qui ne descend plus.", texte: "La cliente scanne le QR de sa facture et envoie deux photos. Le SAV arrive sur son chantier, classé « Réglage » et « Sous garantie », passage prévu le 17/12." },
      { metier: "Installateur de pompes à chaleur", titre: "La réclamation reçue par e-mail.", texte: "Le client écrit que sa PAC fait du bruit : l'e-mail est classé réclamation, l'IA propose d'ouvrir un SAV, l'installateur valide." },
      { metier: "Entreprise de rénovation", titre: "Le dirigeant voit ce qui revient.", texte: "« Ce qui revient » montre quel produit et quel fournisseur reviennent le plus souvent en SAV." },
    ],
    faq: [
      { question: "Le client doit-il créer un compte ?", reponse: "Non. Il scanne le QR ou ouvre le lien, décrit son souci et joint ses photos." },
      { question: "C'est l'appli qui décide si c'est sous garantie ?", reponse: "Non, c'est vous. L'appli affiche la date de réception pour vous aider à choisir." },
      { question: "Et les SAV signalés par téléphone ?", reponse: "Vous notez le SAV depuis la fiche du chantier, ou « Coller un e-mail » reprend le texte reçu." },
      { question: "Le client reçoit-il des messages automatiques ?", reponse: "Non. Vous lui répondez par Appeler, SMS ou Écrire depuis votre téléphone." },
      { question: "Suis-je prévenu d'un nouveau SAV ?", reponse: "Oui, par une alerte e-mail à chaque déclaration." },
    ],
    liens: ["suivi-chantier", "emails-clients-artisan", "avis-google-artisan"],
  },
  {
    slug: "avis-google-artisan",
    nomCourt: "Avis Google",
    titreSeo: `Obtenir des avis Google après chaque chantier | ${nom}`,
    description: "La demande d'avis Google part le lendemain de la réception du chantier, avec deux rappels et un QR code. Le même lien pour tous, dans les règles de Google.",
    h1: "Obtenir des avis Google après chaque chantier, sans y penser",
    chapeau: "La demande part seule le lendemain de la réception, avec le lien direct vers votre fiche. Vous l'activez une fois, ensuite tout part seul.",
    teinte: "pomme",
    icone: "star",
    panneau: { icone: "star", teinte: "pomme", titre: "Avis Google", lignes: ["Demande le lendemain de la réception", "Deux rappels, arrêtés à l'avis", "QR code à montrer au client"] },
    probleme: {
      titre: "Les clients contents oublient de laisser un avis",
      texte: "Le chantier est fini, le client est ravi, et vous partez sur le suivant. Demander l'avis au bon moment, relancer, envoyer le bon lien : personne n'y pense.",
      points: ["Peu d'avis malgré des clients satisfaits.", "Des demandes envoyées trop tard.", "Le risque de trier les clients, interdit par Google."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Vous activez une fois.", texte: "Vous indiquez votre fiche Google. Le message est fixe : votre client reçoit un e-mail avec le lien vers votre fiche.", capture: C.avisActivationPc },
        { titre: "Le lendemain de la réception, à 10 h.", texte: "La demande part seule. S'il reste des réserves, elle attend qu'elles soient réglées." },
        { titre: "Deux rappels.", texte: "À +3 et +7 jours, arrêtés dès que l'avis arrive." },
        { titre: "Le QR code en fin de pose.", texte: "Plein écran, à tendre au client. Et en image pour la carte de visite ou le camion.", capture: C.avisQrMobile },
        { titre: "L'avis reçu, sur le chantier.", texte: "Un e-mail à chaque nouvel avis, rattaché au bon chantier ; les rappels s'arrêtent.", capture: C.avisFicheRecuPc },
      ],
    },
    cas: [
      { metier: "Menuisier", titre: "PV signé, avis demandé.", texte: "À la réception du chantier, le client signe le PV sur le téléphone, une réserve est notée avec sa photo ; une fois la réserve réglée, la demande d'avis Google part le lendemain." },
      { metier: "Installateur de pompes à chaleur", titre: "Le QR code plutôt que l'e-mail.", texte: `Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : ${nom} coupe ces envois et lui garde le QR code à montrer au client.` },
      { metier: "Poseur de volets", titre: "Le QR sur le camion.", texte: "Il télécharge l'image du QR code et la colle sur son camion et sa carte de visite." },
    ],
    exemple: {
      titre: "Exemple : le chantier de M. Lambert",
      lignes: ["Mardi : « Réceptionné, sans réserve ».", "Mercredi à 10 h : la demande d'avis part.", "Samedi : un rappel. Lundi : l'avis arrive, la demande s'arrête."],
      note: "Données fictives.",
    },
    faq: [
      { question: "Puis-je n'envoyer la demande qu'aux clients contents ?", reponse: "Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier." },
      { question: "Je peux changer le texte du message ?", reponse: "Non : le texte est fixe, pour rester dans les règles de Google." },
      { question: "Et s'il reste des réserves ?", reponse: "La demande attend qu'elles soient réglées." },
      { question: "Je fais de la pompe à chaleur : ça marche ?", reponse: `Oui, avec le QR code. La loi interdit la prospection par e-mail et SMS pour les travaux d'économies d'énergie : ${nom} coupe ces envois pour vous.` },
    ],
    liens: ["suivi-chantier", "sav-artisan", "showroom-ia"],
  },
  {
    slug: "showroom-ia",
    nomCourt: "Showroom IA",
    titreSeo: `Simulateur de menuiserie sur la photo du client | ${nom}`,
    description: "Votre client photographie sa façade, choisit le produit et la teinte, voit le résultat avant de signer. Son choix arrive dans l'affaire. Visuel indicatif.",
    h1: "Simulateur de menuiserie sur la photo du client : il voit le produit chez lui",
    chapeau: "Il photographie sa façade, choisit le produit et la teinte, compare avant et après. Vous savez ce qu'il a choisi avant de rappeler.",
    teinte: "prune",
    icone: "scan-eye",
    panneau: { icone: "scan-eye", teinte: "prune", titre: "Showroom IA", lignes: ["Votre catalogue et vos teintes", "La photo de sa maison", "Son choix dans l'affaire"] },
    probleme: {
      titre: "Le client n'arrive pas à se décider",
      texte: "Blanc ou gris anthracite ? Deux vantaux ou trois ? Sur un catalogue, le client hésite, demande à réfléchir, et le devis attend.",
      points: ["Des allers-retours avant de signer.", "Un échantillon qui ne suffit pas.", "Un choix qui change après la commande."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Votre catalogue.", texte: "Fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos et vos teintes.", capture: C.showroomCataloguePc },
        { titre: "Un lien, il choisit.", texte: "Vous l'envoyez par e-mail, SMS ou WhatsApp. Pas de compte à créer : il photographie sa façade, choisit le produit et la teinte.", capture: C.vitrineProduitsMobile },
        { titre: "Avant et après.", texte: "Il compare au curseur et télécharge le visuel.", capture: C.vitrineResultatMobile },
        { titre: "Son choix dans l'affaire.", texte: "« Je veux ce modèle » : le visuel arrive dans l'affaire et vous êtes prévenu par e-mail." },
      ],
    },
    cas: [
      { metier: "Menuisier", titre: "Blanc ou gris anthracite.", texte: "Mme Leroy hésite pour ses 6 fenêtres. Elle compare les deux teintes le soir et choisit le gris : le lendemain, le visuel est dans l'affaire, le menuisier rappelle avec le bon devis." },
      { metier: "Poseur de portes d'entrée", titre: "La porte vue sur la façade.", texte: "Le client essaie trois modèles de porte d'entrée sur la photo de sa maison avant la visite." },
    ],
    faq: [
      { question: "Les couleurs sont-elles exactes ?", reponse: "Proches, pas exactes : chaque visuel porte la mention « visuel indicatif généré par IA, non contractuel ». Montrez l'échantillon avant la commande." },
      { question: "Le client doit-il créer un compte ?", reponse: "Non. Il ouvre le lien, prend sa façade en photo et choisit." },
      { question: "Que deviennent les photos ?", reponse: "Elles sont nettoyées de leur position GPS et effacées après 30 jours." },
      { question: "Quels produits ?", reponse: "Fenêtres, portes d'entrée, volets roulants, portails et portes de garage, avec vos photos et vos teintes." },
    ],
    liens: ["logiciel-devis-artisan", "crm-artisan", "avis-google-artisan"],
  },
  {
    slug: "assistant-ia-artisan",
    nomCourt: "Assistant IA",
    titreSeo: `Assistant IA pour artisan du bâtiment | ${nom}`,
    description: `Parlez à votre CRM : l'assistant répond avec vos chiffres et prépare le travail. Relié à ${assistantsExternes} par MCP. L'IA propose, vous confirmez.`,
    h1: "Assistant IA pour artisan du bâtiment : vous parlez à votre CRM, vous confirmez",
    chapeau: `Posez vos questions à l'assistant de l'appli, au clavier ou à la voix, ou depuis ${assistantsExternes}, relié à ${nom} grâce au protocole MCP. Il répond avec vos chiffres et prépare des brouillons. Vous confirmez.`,
    teinte: "violet",
    icone: "sparkles",
    panneau: { icone: "sparkles", teinte: "violet", titre: "Assistant IA", lignes: ["Il répond avec vos chiffres", "Il prépare, vous confirmez", "Il n'envoie rien seul"] },
    probleme: {
      titre: "Chercher une information prend du temps",
      texte: "Quels devis attendent une réponse ? Qui pose où cette semaine ? Pour le savoir, il faut ouvrir plusieurs écrans, souvent sur un chantier, avec des gants.",
      points: ["Des minutes perdues à chercher.", "Des saisies répétées.", "Une IA générique qui ne connaît pas vos affaires."],
    },
    solution: {
      titre: `Comment ${nom} règle ça`,
      etapes: [
        { titre: "Vous demandez.", texte: "« Note une demande : Martine Garcia, Colomiers, 3 fenêtres bois en PVC. » Au clavier ou à la voix, sur le téléphone ou avec Ctrl+K sur l'ordinateur.", capture: C.assistantChatMobile },
        { titre: "Il propose, vous confirmez.", texte: "Une demande, une note, un devis sans prix inventé ni TVA choisie à votre place, un SAV : chaque brouillon attend votre accord." },
        { titre: `Relié à ${assistantsExternes}.`, texte: "L'écran « Ce que l'IA peut faire » donne l'adresse du serveur MCP à copier et liste les outils, module par module.", capture: C.assistantOutilsPc },
        { titre: "Il ne voit que ce que votre rôle permet.", texte: "Et rien d'un module que vous n'avez pas pris. Vous coupez la liaison quand vous voulez." },
      ],
    },
    cas: [
      { metier: "Menuisier", titre: "La demande notée à la voix.", texte: "Entre deux poses, il dicte la demande d'une cliente. L'assistant prépare la fiche, il touche « Confirmer »." },
      { metier: "Installateur de pompes à chaleur", titre: "Les devis à relancer.", texte: "« Quels devis n'ont pas de réponse depuis 7 jours ? » La liste arrive avec les montants et les dates d'envoi." },
      { metier: "Poseur de volets", titre: "Deux fournisseurs comparés.", texte: "Il demande à l'assistant de comparer le prix d'un volet chez ses deux fournisseurs, puis choisit." },
    ],
    faq: [
      { question: "L'IA envoie-t-elle des messages à mes clients ?", reponse: "Non. L'assistant lit et prépare des brouillons, que vous confirmez. Pour envoyer quoi que ce soit à un client, vous ouvrez l'appli et vous validez." },
      { question: "Comment relier mon IA ?", reponse: `Le dirigeant active les connexions dans les réglages, puis chacun relie son propre compte à ${assistantsExternes}. L'écran « Ce que l'IA peut faire » donne l'adresse à copier et les étapes.` },
      { question: "Que voit l'IA ?", reponse: "Seulement ce que votre rôle permet, et rien d'un module que vous n'avez pas pris." },
      { question: "Combien de temps sont gardées les conversations ?", reponse: "30 jours, et vous pouvez les effacer quand vous voulez." },
      { question: "Peut-elle inventer un prix ?", reponse: "Non. Elle prépare un devis sans prix inventé ni TVA choisie à votre place : vous vérifiez avant l'envoi." },
    ],
    liens: ["crm-artisan", "emails-clients-artisan", "catalogue-fournisseur-prix"],
  },
];

export const servicesParSlug = Object.fromEntries(services.map((s) => [s.slug, s])) as Record<string, Service>;

/** Textes communs aux pages de services. */
export const textesServices = {
  accueil: "Accueil",
  fonctionnalites: "Fonctionnalités",
  casTitre: "Cas d'usage",
  faqTitre: "Questions fréquentes",
  liensTitre: "À lire aussi",
  ctaTitre: `Essayez ${nom} sur vos chantiers`,
  ctaTexte: "Créez votre compte, ou demandez une démo sur un exemple de votre métier.",
  ctaFournisseurTitre: "Devenir fournisseur partenaire",
  ctaFournisseurSection: "Votre tarif chez vos artisans",
  autresFonctions: "Toutes les fonctionnalités",
};
