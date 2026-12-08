# Captures de l'appli pour la landing

Ces images viennent du vrai front : composants de l'appli, DESIGN.md, build de production (`next build && next start`). Elles tournent sur des données fictives et sans back. Les pages de démonstration sont dans la copie jetable `crm360-captures` (branche `captures-landing`), sous `frontend/src/app/demo-captures/`. Le script de prise est `frontend/capture-landing.mjs`.

- Entreprise fictive : Menuiseries Durand, Toulouse. Clients, adresses, téléphones (06 00 00 …) et e-mails (`@exemple.fr`) sont inventés.
- Format PC : 1 440 × 900, échelle 1. Format mobile : 390 × 844, échelle 2, soit un fichier de 780 × 1 688.
- Tous les fichiers font moins de 600 Ko (PNG optimisés, sans perte).

| Fichier | Ce qu'elle montre | Usage proposé sur la landing |
|---|---|---|
| `pipeline-tableau-pc.png` | Tableau des affaires en 4 colonnes (Nouvelle demande, Contacté, Visite technique, Devis envoyé) avec nombres, totaux, montants estimés ou au devis et la prochaine action de chaque carte. Vue à 1 566 px rendue à 1 440 × 900, voir les limites. | Image principale du hero ou de la section « Toutes vos affaires d'un coup d'œil ». |
| `pipeline-tableau-mobile.png` | Le même tableau sur téléphone : onglets d'étape, cartes et bouton « Nouvelle demande ». | Pendant mobile du hero, dans un cadre de téléphone. |
| `pipeline-a-faire-pc.png` | « À faire » du jour : rappel en retard, appel à passer maintenant, rendez-vous de la journée, boutons Appeler et « A rappelé ». | Section « Chaque matin, vous savez qui appeler ». |
| `pipeline-a-faire-mobile.png` | « À faire » sur téléphone, avec les gros boutons Appeler. | Argument « sur le chantier, d'une main ». |
| `fiche-affaire-pc.png` | Fiche d'une affaire : client et commune, étape « Devis envoyé », métier, Appeler, SMS, Itinéraire, action du moment (Relancer), gestes Relancé, Signé, Perdu, bloc Devis. | Section « Tout le dossier client au même endroit ». |
| `fiche-affaire-mobile.png` | Haut de la fiche sur téléphone : contact en un geste et action du jour. | Visuel mobile de la même section. |
| `fiche-affaire-journal-pc.png` | Bas de la fiche : notes de l'équipe, paiements, journal daté de tout ce qui s'est passé. | Argument « l'historique se tient tout seul ». |
| `fiche-affaire-journal-mobile.png` | Journal de l'affaire sur téléphone. | Visuel secondaire de la même section. |
| `nouvelle-demande-pc.png` | Saisie rapide « Nouvelle demande » ouverte sur le tableau : téléphone, nom, commune, e-mail, souhait, message d'accueil. | Section « Une demande notée en 20 secondes ». |
| `nouvelle-demande-mobile.png` | La même saisie sur téléphone, en panneau du bas. | Visuel mobile de la même section, idéal en cadre de téléphone. |
| `devis-editeur-pc.png` | Éditeur de devis : lignes avec pièce, dimensions, quantité, prix, TVA 5,5 / 10 / 20 %. Barre du total TTC en bas. | Section Devis, image principale. |
| `devis-editeur-mobile.png` | Une ligne de devis sur téléphone. Voir les limites (barre du bas). | Visuel mobile de la section Devis, en recadrant la barre du bas. |
| `devis-totaux-pc.png` | Fin du devis : totaux HT, TVA par taux (5,5 % et 10 %), total TTC. | Argument « la TVA calculée juste, taux par taux ». |
| `devis-totaux-mobile.png` | Les totaux sur téléphone. Voir les limites (barre du bas). | Visuel secondaire de la section Devis. |
| `devis-verifier-pc.png` | « Vérifier avant d'envoyer » : adresse de la cliente, message, récapitulatif, Envoyer et Télécharger le PDF. | Argument « Rien ne part sans votre validation ». |
| `devis-verifier-mobile.png` | La même vérification sur téléphone. | Visuel mobile du même argument. |
| `avis-fiche-demande-pc.png` | Bloc Avis d'un chantier fini : « Demandé le 05/12 », rappels prévus, « Le client vous l'a dit ? », « Montrer le QR ». | Section Avis Google, image principale. |
| `avis-fiche-demande-mobile.png` | Le même bloc sur téléphone. | Visuel mobile de la section Avis. |
| `avis-fiche-recu-pc.png` | Bloc Avis à l'état « Avis reçu le 07/12 » (carré vert et libellé, aucune note affichée). | Argument « vous savez qui a répondu ». |
| `avis-fiche-recu-mobile.png` | L'état « Avis reçu » sur téléphone. | Visuel secondaire de la section Avis. |
| `avis-activation-pc.png` | Écran « Vos demandes d'avis » : le message fixe reçu par le client, la règle, le bouton d'activation. | Argument « vous activez une fois, ensuite tout part seul ». |
| `avis-activation-mobile.png` | Le même écran sur téléphone. | Visuel mobile du même argument. |
| `avis-activation-fiche-google-pc.png` | Suite de l'activation : fiche Google retrouvée (« Voir le lien », « Montrer le QR »), question des travaux d'économies d'énergie. | Visuel secondaire de la section Avis. |
| `avis-activation-fiche-google-mobile.png` | La même suite sur téléphone. | Visuel secondaire, mobile. |
| `avis-qr-pc.png` | Écran « Montrer le QR » plein écran blanc, à tendre au client. QR fictif des maquettes. | Peu utile sur PC ; à garder en réserve. |
| `avis-qr-mobile.png` | Le QR sur téléphone, tel que le client le voit. | Argument « le client scanne, c'est fait », en cadre de téléphone. |
| `showroom-catalogue-pc.png` | « Mon catalogue » : fenêtres PVC et alu, porte d'entrée, volets roulants, avec marque, description et teintes. | Section Showroom, côté artisan. |
| `showroom-catalogue-mobile.png` | Le catalogue sur téléphone. | Visuel mobile de la section Showroom. |
| `vitrine-produits-pc.png` | Page du client `/vitrine` : sa photo envoyée, choix du produit et de la teinte (Fenêtre Alu Confort 70, gris anthracite). | Étape 2 d'un « Comment ça marche » du Showroom. |
| `vitrine-produits-mobile.png` | Le choix de la teinte sur téléphone. | Même usage, mobile. |
| `vitrine-resultat-pc.png` | Résultat avant/après au curseur, « Visuel indicatif généré par IA, non contractuel » sur l'image et dessous, « Je veux ce modèle ». | Image principale de la section Showroom. |
| `vitrine-resultat-mobile.png` | Le même résultat sur téléphone. | Visuel phare du Showroom, en cadre de téléphone. |

## Limites à connaître

- **Avis** : le module n'est pas encore dans le front. Les écrans Avis sont reproduits d'après les maquettes validées (`specs/003-avis/maquettes/`) avec les composants de l'appli. À reprendre quand le module sera livré.
- **Aperçu du PDF du devis** : pas de capture. Le PDF est produit par le back (Java, OpenPDF). Sans back, sans Java sur le poste et sans toucher aux conteneurs, il n'a pas pu être généré.
- **`pipeline-tableau-pc.png`** : à 1 440 px, la 4e colonne déborde de l'écran (4 colonnes de 288 px). La page a été rendue à 1 566 px de large puis réduite à 1 440 × 900 (échelle 0,92).
- **`fiche-affaire-journal-pc.png`** : sur PC, les blocs de « Plus de détails » restent masqués dans le front actuel (voir plus bas). Pour la capture, ils ont été ouverts comme le prévoit DESIGN.md.
- **`devis-editeur-mobile.png` et `devis-totaux-mobile.png`** : la barre d'actions du devis passe sous la barre du bas. Sur téléphone, on ne voit que « Supprimer le brouillon » ; « Aperçu » et « Envoyer » sont cachés. À recadrer, ou à refaire après correction.
- **Images du Showroom** : ce sont les dessins d'exemple des maquettes (`specs/004-showroom/maquettes/img/`), pas des photos. Pour le catalogue, la photo de chaque produit est un recadrage de ces dessins. Sur le résultat, la mention IA vient de l'écran : la bande dessinée dans le fichier d'exemple a été retirée, pour éviter qu'elle apparaisse en double.
