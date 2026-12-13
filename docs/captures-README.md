# Captures de l'appli pour la landing

Ces images viennent du vrai front, dans son style refondu « Le tableau aimanté » (D111 à D113, `main` au 12 décembre 2026) : composants de l'appli, DESIGN.md, build de production (`next build && next start`). Refaites le 12 décembre 2026. Elles tournent sur des données fictives et sans back. Les pages de démonstration sont dans la copie jetable `crm360-captures` (branche `captures-landing`), sous `frontend/src/app/demo-captures/`. Le script de prise est `frontend/capture-landing.mjs`.

- Entreprise fictive : Menuiseries Durand, Toulouse. Clients, adresses, téléphones (06 00 00 …) et e-mails (`@exemple.fr`) sont inventés.
- Format PC : 1 440 × 900, échelle 1. Format mobile : 390 × 844, échelle 2, soit un fichier de 780 × 1 688.
- Tous les fichiers font moins de 600 Ko (200 Ko au plus ; PNG optimisés, sans perte).
- La coque montre les modules Pipeline, Devis, Avis et Showroom actifs (session fictive de dirigeant). Le script attend le contenu réel : aucun squelette, aucune image non chargée.

| Fichier | Ce qu'elle montre | Usage proposé sur la landing |
|---|---|---|
| `pipeline-tableau-pc.png` | Tableau des affaires en 4 colonnes colorées (Nouvelle demande, Contacté, Visite technique, Devis envoyé) avec nombres, totaux, montants estimés ou au devis et la prochaine action de chaque carte. Les 4 colonnes tiennent désormais à 1 440 px. | Image principale du hero ou de la section « Toutes vos affaires d'un coup d'œil ». |
| `pipeline-tableau-mobile.png` | Le même tableau sur téléphone : pastilles d'étape, cartes et bouton « Nouvelle demande ». | Pendant mobile du hero, dans un cadre de téléphone. |
| `pipeline-a-faire-pc.png` | « À faire » du jour : rappel en retard, appel à passer maintenant, rendez-vous de la journée avec la pastille d'étape de chaque affaire, boutons Appeler et « A rappelé ». | Section « Chaque matin, vous savez qui appeler ». |
| `pipeline-a-faire-mobile.png` | « À faire » sur téléphone, avec les gros boutons Appeler. | Argument « sur le chantier, d'une main ». |
| `fiche-affaire-pc.png` | Fiche d'une affaire : client et commune, étape « Devis envoyé », métier, Appeler, SMS, Itinéraire, action du moment (Relancer), gestes Relancé, Signé, Perdu, Choisir l'étape, bloc Devis ; à droite, notes et journal. | Section « Tout le dossier client au même endroit ». |
| `fiche-affaire-mobile.png` | Haut de la fiche sur téléphone : contact en un geste et action du jour. | Visuel mobile de la même section. |
| `fiche-affaire-journal-pc.png` | La fiche défilée : à gauche action du moment, Devis, « Le projet » ; à droite le journal daté de tout ce qui s'est passé, en entier. | Argument « l'historique se tient tout seul ». |
| `fiche-affaire-journal-mobile.png` | Journal de l'affaire sur téléphone. | Visuel secondaire de la même section. |
| `nouvelle-demande-pc.png` | Saisie rapide « Nouvelle demande » ouverte sur le tableau : « Coller une demande », téléphone, nom, commune, e-mail, souhait, message d'accueil, « Créer la demande ». | Section « Une demande notée en 20 secondes ». |
| `nouvelle-demande-mobile.png` | La même saisie sur téléphone, en panneau du bas, vue depuis son titre (le bouton « Créer la demande » est plus bas, après défilement). | Visuel mobile de la même section, idéal en cadre de téléphone. |
| `devis-editeur-pc.png` | Éditeur de devis : lignes avec pièce, dimensions, quantité, prix, TVA 5,5 / 10 / 20 %. Barre du total TTC en bas. | Section Devis, image principale. |
| `devis-editeur-mobile.png` | Une ligne de devis sur téléphone, avec la barre du total, Aperçu et Envoyer au-dessus de la navigation. | Visuel mobile de la section Devis, en recadrant la barre du bas. |
| `devis-totaux-pc.png` | Fin du devis : totaux HT, TVA par taux (5,5 % et 10 %), total TTC, barre Aperçu et Envoyer. | Argument « la TVA calculée juste, taux par taux ». |
| `devis-totaux-mobile.png` | Les totaux sur téléphone, avec la barre du total et Envoyer. | Visuel secondaire de la section Devis. |
| `devis-verifier-pc.png` | « Vérifier avant d'envoyer » : adresse de la cliente, message, récapitulatif, Envoyer et Télécharger le PDF. | Argument « Rien ne part sans votre validation ». |
| `devis-verifier-mobile.png` | La même vérification sur téléphone. | Visuel mobile du même argument. |
| `avis-fiche-demande-pc.png` | Fiche d'un chantier réceptionné (encaisser le solde, devis accepté) et son bloc Avis : « Demandé le 05/12 », e-mail masqué, « des rappels suivent », « Le client vous l'a dit ? », « Montrer le QR ». | Section Avis Google, image principale. |
| `avis-fiche-demande-mobile.png` | Le même bloc sur téléphone. | Visuel mobile de la section Avis. |
| `avis-fiche-recu-pc.png` | Bloc Avis à l'état « Avis reçu le 07/12 » (pastille verte, « L'appli ne montre pas la note »). | Argument « vous savez qui a répondu ». |
| `avis-fiche-recu-mobile.png` | L'état « Avis reçu » sur téléphone. | Visuel secondaire de la section Avis. |
| `avis-activation-pc.png` | Écran « Vos demandes d'avis » : l'e-mail exact reçu par le client (De, À, objet, texte), « Voir la règle », la barre « Activer les demandes d'avis ». | Argument « vous activez une fois, ensuite tout part seul ». |
| `avis-activation-mobile.png` | Le même écran sur téléphone. | Visuel mobile du même argument. |
| `avis-activation-fiche-google-pc.png` | Suite de l'activation : fiche Google choisie (adresse, « Voir le lien », « Changer de fiche »), question des travaux d'économies d'énergie, bouton d'activation. | Visuel secondaire de la section Avis. |
| `avis-activation-fiche-google-mobile.png` | La même suite sur téléphone. | Visuel secondaire, mobile. |
| `avis-qr-pc.png` | Écran « Montrer le QR » dans la coque de l'appli : titre, QR, « Télécharger l'image », « Conseil pour vous ». QR fictif des maquettes. | Peu utile sur PC ; à garder en réserve. |
| `avis-qr-mobile.png` | Le QR sur téléphone, tel que le client le voit. | Argument « le client scanne, c'est fait », en cadre de téléphone. |
| `showroom-catalogue-pc.png` | « Mon catalogue » : fenêtres PVC et alu, porte d'entrée, volets roulants, avec marque, description et teintes. | Section Showroom, côté artisan. |
| `showroom-catalogue-mobile.png` | Le catalogue sur téléphone. | Visuel mobile de la section Showroom. |
| `vitrine-produits-pc.png` | Page du client `/vitrine` : sa photo envoyée, choix du produit et de la teinte (Fenêtre Alu Confort 70, gris anthracite). | Étape 2 d'un « Comment ça marche » du Showroom. |
| `vitrine-produits-mobile.png` | Le choix de la teinte sur téléphone. | Même usage, mobile. |
| `vitrine-resultat-pc.png` | Résultat avant/après au curseur, « Visuel indicatif généré par IA, non contractuel » sur l'image et dessous, « Je veux ce modèle ». | Image principale de la section Showroom. |
| `vitrine-resultat-mobile.png` | Le même résultat sur téléphone. | Visuel phare du Showroom, en cadre de téléphone. |

## Limites à connaître

- **Avis** : les écrans sont maintenant ceux du module livré (vrais composants), sur des vues fictives. Le QR est le QR fictif des maquettes (`specs/003-avis/maquettes/`), servi à la place de l'image du back.
- **Aperçu du PDF du devis** : pas de capture. Le PDF est produit par le back (Java, OpenPDF). Sans back, sans Java sur le poste et sans toucher aux conteneurs, il n'a pas pu être généré.
- **Pages défilées** (fiche, journal, totaux du devis, Avis sur PC) : le haut de la page passe sous l'en-tête fixe ; un liseré de la carte du dessus peut rester visible sous l'en-tête.
- **`nouvelle-demande-pc.png`** : le champ vide « Texte reçu » a été abaissé à 3 rem pour que « Créer la demande » tienne dans les 900 px.
- **`fiche-affaire-journal-pc.png`** : les blocs de « Plus de détails » ont été forcés ouverts sur PC, comme le prévoit DESIGN.md.
- **`devis-verifier-pc.png`** : message d'envoi raccourci d'une phrase pour que « Télécharger le PDF » tienne dans la page.
- **Champ de recherche sur téléphone** : le texte d'aide « Nom, téléphone ou commune » est coupé à 390 px, comme dans l'appli.
- **`vitrine-produits-mobile.png`** : la carte voisine dépasse à gauche du carrousel de produits, comme dans l'appli.
- **Images du Showroom** : ce sont les dessins d'exemple des maquettes (`specs/004-showroom/maquettes/img/`), pas des photos. Pour le catalogue, la photo de chaque produit est un recadrage de ces dessins. Sur le résultat, la mention IA vient de l'écran : la bande dessinée dans le fichier d'exemple a été retirée, pour éviter qu'elle apparaisse en double.
