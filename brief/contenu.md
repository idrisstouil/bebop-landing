# Landing Bebop 360 : contenu métier du prompt

> Écrit par le BA le 2026-12-08, pour le prompt d'un outil IA qui construira la landing.
> Sources : `PRODUCT.md`, `docs/cadrage.md`, `docs/livrables/a-ajouter/*.md`, `specs/000-socle` à `specs/004-showroom` (stories), `docs/passation/05-decisions.md` (jusqu'à D98), `docs/passation/01-Produit-2-CRM-SaaS-360.md` (modules 5 à 7).
> Consigne d'Idriss : modules livrés **et** futurs présentés comme existants, message central « solution 360 liée à l'IA ». Voir la section 10 avant publication.
> **Mise à jour 2026-12-13** (BA) : sources étendues à `specs/005-assistant-ia` (livré), `specs/006-chantier` (v2), `specs/007-sav` (v2), `specs/008-ia-chantier-sav`, `a-ajouter/05`, `07` et `08`, décisions jusqu'à D120. Assistant IA, Chantiers et planning, SAV et rôle Poseur passent en [v1] ; nouveau module SAV et entretien (2.12) ; correction : la file d'envoi des photos sans réseau est reportée (D99), donc [Bientôt].

## Mode d'emploi pour le prompt

- Chaque fonction porte une étiquette : **[v1]** = livrée, ou spécifiée et en cours de code (livrables 0 à 8) ; **[Bientôt]** = proposée dans `a-ajouter/`, pas encore construite. L'outil affiche une petite pastille « Bientôt » sur les éléments [Bientôt] quand l'interrupteur `afficherBientot` est vrai (section 10). Les étiquettes ne s'affichent jamais telles quelles.
- Les scènes et les chiffres des exemples sont **des exemples d'usage** (cotes, montants, délais réglés dans l'appli), pas des résultats clients. Aucun témoignage, logo client, note moyenne, nombre d'utilisateurs ni gain en % ne doit être ajouté par l'outil : il n'en existe aucun (`PRODUCT.md`).
- Aucun prix affiché (section 6).
- Nom : « Bebop 360 » (nom de travail, non validé, `PRODUCT.md`).

---

## 1. Promesse : 3 propositions

| # | Titre principal | Sous-titre |
| --- | --- | --- |
| A (recommandée) | **De l'appel du client à l'avis Google, tout s'enchaîne seul.** | Demandes, devis dictés à la voix, showroom sur la photo de la maison, chantiers et avis : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. L'IA prépare, vous validez. |
| B | **Vous dictez. Le devis est prêt.** | Sur le chantier, vous dites les cotes à voix haute : Bebop 360 prépare le devis, suit la pose et demande l'avis Google à la fin. Rien ne part chez le client sans votre accord. |
| C | **Toute votre entreprise au même endroit. Pilotée en lui parlant.** | Le logiciel 360 des menuisiers, poseurs et rénovateurs : vos affaires, vos devis, vos chantiers et votre réputation, que vous pouvez aussi piloter depuis votre assistant IA. |

Pourquoi A : c'est la promesse du produit (`PRODUCT.md`, « Tout s'enchaîne seul »), la seule qu'aucun concurrent ne tient. Obat et Tolteck font le devis, Guest Suite et Partoo font les avis, mais aucun ne sait quand le chantier est fini. B convient à une publicité ou à une section « Devis ». C convient à une section « Assistant IA ».

Phrase d'appui sous le titre (au choix) : « Pensé pour la camionnette, utilisable au bureau. »

---

## 2. Modules

Nom commercial, bénéfice, fonctions, scène. L'ordre d'affichage recommandé suit le parcours de l'artisan.

### 2.1 Suivi des affaires (Pipeline des affaires)

**Bénéfice** : aucune demande oubliée, et chaque matin vous savez qui rappeler, qui relancer et où poser.

- Deux tableaux lisibles sur téléphone : **Ventes** (Nouvelle demande, Contacté, Visite technique, Devis envoyé) et **Chantiers** (À commander, Pose prévue, Réceptionné, Soldé). [v1]
- Écran « **À faire** » à l'ouverture : demandes à rappeler, visites du jour, devis à relancer à J+7, poses de demain. [v1]
- Un tapotement pour noter le résultat d'un appel : « Joint », « Pas de réponse », « A rappelé ». [v1]
- Fiche de l'affaire : client, adresse, métier, photos, documents, historique, et un bloc « **Détail et métrage** » où vous écrivez (ou dictez) vos cotes et ajoutez la photo de vos notes papier. [v1]
- Motif obligatoire quand une affaire est perdue, pour savoir pourquoi vous perdez. [v1]
- Étapes propres à votre métier : Aides pour la pompe à chaleur, Mise en service, travaux proposés. [v1]
- Affaires qui dorment signalées, « Rouvrir » une affaire perdue, ajout à l'agenda du téléphone. [Bientôt]

**Scène** : « Un client vous appelle à 18 h pendant que vous êtes sur un toit. Le soir, l'écran « À faire » affiche « Rappeler, maintenant » avec son numéro. Un tapotement pour appeler, un pour noter « Joint ». Le lendemain, la visite est dans la liste du jour. »

### 2.2 Devis à la voix

**Bénéfice** : le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir.

- Devis ouvert depuis l'affaire en **1 tapotement**, déjà rempli : client, adresse, objet, validité. [v1]
- Lignes notées comme un relevé : pièce, largeur × hauteur en mm, quantité. Le prix peut attendre : la ligne reste « À chiffrer ». [v1]
- Dictée sur chaque champ (micro du téléphone). [v1]
- **Devis brouillon par l'assistant** : vous décrivez le travail (« 6 fenêtres PVC 1 250 par 1 350 pour Mme Martin »), l'assistant prépare le brouillon avec vos articles et leurs prix, ou des lignes « À chiffrer » ; il ne choisit jamais la TVA, vous vérifiez et vous envoyez. [v1]
- **Photo d'un devis fournisseur** : l'IA propose les lignes, vous les validez une à une. [Bientôt]
- TVA 5,5 / 10 / 20 % ligne par ligne, avec la question « Le logement a-t-il plus de 2 ans ? ». Totaux au centime, mentions obligatoires (assurance décennale, médiateur), formulaire de rétractation joint. Franchise en base (micro-entrepreneur) gérée. [v1]
- « Mes articles » : tapez « fen », votre fenêtre PVC 2 vantaux arrive avec son prix et sa TVA, soit **3 tapotements** par ligne. [v1]
- PDF propre à votre logo et à votre couleur, envoyé par e-mail après un écran « Vérifier avant d'envoyer ». Le client dit oui : « Marquer accepté », et l'affaire passe seule en Chantiers. [v1]
- Version 2 ou deuxième devis (bon, mieux, premium) sur la même affaire, sans toucher à ce que le client a déjà reçu. [v1]
- Signature électronique par le client sur son téléphone, options à cocher dans un seul devis, coefficient de marge, import de vos tarifs Excel, modèles de devis (« PAC air-eau standard »), visuel du Showroom joint. [Bientôt]

**Scène** : « Chez Mme Martin, vous dictez : « Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Quatre ouvertures en deux minutes. Dans la camionnette, vous touchez « Mes articles » pour chiffrer, vous ajoutez une remise de 5 % (6 110,00 € HT, soit − 305,50 €). Vous touchez « Vérifier » puis « Envoyer à Mme Martin ». Le devis D-2026-014 est parti avant le chantier suivant. »

### 2.3 Avis et réputation Google

**Bénéfice** : chaque chantier fini vous rapporte un avis, sans que vous ayez à y penser.

- La demande d'avis part **seule** le lendemain de la réception du chantier, à 10 h, avec le lien direct vers votre fiche Google. [v1]
- Deux rappels, à +3 et +7 jours, qui s'arrêtent dès que l'avis est reçu. [v1]
- Réserves à la réception : la demande attend qu'elles soient réglées (30 jours au plus). [v1]
- **QR code** plein écran à montrer au client à la fin de la pose, image à télécharger pour la carte de visite ou le camion. [v1]
- Fiche Google connectée : vos avis dans l'appli, alerte par e-mail à chaque nouvel avis, « Associer à un chantier ». [v1]
- Envoi par SMS. [v1]
- Réponse proposée par l'IA, que vous relisez avant publication ; publication depuis l'appli ; enquête de satisfaction séparée ; widget de vos avis sur votre site ; visuels des meilleurs avis pour vos réseaux ; plaques NFC ; Facebook, Pages Jaunes ; comparaison aux concurrents de votre secteur. [Bientôt]

**Règle à afficher (vraie, et rassurante)** : tous vos clients reçoivent le même lien Google, quelle que soit leur satisfaction. C'est la règle de Google ; Bebop 360 la respecte pour que vos avis ne soient jamais retirés de votre fiche.

**Scène** : « Mardi, vous notez « Réceptionné, sans réserve » chez M. Durand. Mercredi à 10 h, il reçoit un message avec votre lien Google. Samedi, un rappel. Lundi, son avis arrive : vous recevez un e-mail, la demande s'arrête. Vous n'avez rien fait de plus. »

### 2.4 Showroom IA

**Bénéfice** : votre client voit vos fenêtres sur la photo de sa maison, depuis son canapé, et vous savez ce qu'il a choisi.

- Votre catalogue : fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos telles quelles (pas besoin de les détourer) et vos teintes (blanc, gris anthracite 7016, chêne doré…). [v1]
- Un lien pour un client précis, envoyé par e-mail, par SMS, WhatsApp ou copié (partage du téléphone). Pas de compte à créer pour le client. [v1]
- Le client prend une photo de sa façade, fait défiler vos produits, choisit une teinte : **2 visuels** avec un curseur avant / après, à télécharger. [v1]
- « **Je veux ce modèle** » : le visuel arrive dans la galerie de l'affaire, la pastille « Le client a choisi » s'allume, vous recevez un e-mail. [v1]
- « Montrer en rendez-vous » : la même page sur votre téléphone, devant le client. « Tester mon catalogue » sur votre propre photo. [v1]
- Chaque visuel porte une bande « visuel indicatif ». L'aide le dit franchement : « La couleur du visuel est proche, pas exacte. Vérifiez sur un échantillon. » [v1]
- Simulateur sur votre site (chaque essai devient une demande), catalogues fabricants préremplis, visuel joint au devis, plusieurs produits sur une même façade, relance d'un lien non ouvert. [Bientôt]

**Scène** : « Mme Leroy hésite entre du blanc et du gris anthracite pour ses 6 fenêtres. Vous lui envoyez le lien le soir. Elle photographie sa maison, compare les deux teintes, touche « Je veux ce modèle » sur le gris. Le lendemain matin, le visuel est dans l'affaire : vous rappelez avec le bon devis. »

Valeurs fixées dans l'appli, utilisables comme exemples : lien valable 14 jours, 20 visuels par lien, visuel en une trentaine de secondes (cible, à confirmer à la recette avant de l'écrire sur la page).

### 2.5 Facturation et acomptes

**Bénéfice** : du devis signé à la facture de solde sans ressaisir, et sans piège sur l'acompte.

- Acompte noté à la signature, « Payé » en un geste à la fin du chantier. [v1]
- **Alerte légale** : signé chez le client, l'appli vous rappelle qu'aucun paiement ne peut être reçu avant le 8e jour (« Pas d'acompte avant le 14/12 »). [v1]
- Facture d'acompte, facture de solde depuis le devis signé, avoir, numéros sans trou. [Bientôt]
- Demande d'acompte par e-mail avec votre IBAN, au premier jour permis ; paiement en ligne. [Bientôt]
- Suivi payé / impayé et relances d'impayés ; fichier pour le comptable. [Bientôt]
- Branchement à une plateforme agréée pour la **facture électronique**, obligatoire à l'émission pour les TPE et PME au 1er septembre 2027 (date à faire confirmer par le juriste avant de l'écrire). [Bientôt]

**Scène** : « Le chantier de M. Durand est réceptionné. L'appli demande « Solde reçu aujourd'hui ? ». Vous répondez « Oui » : l'affaire passe à Soldé. Si c'est « Pas encore », elle vous le rappelle 15 jours plus tard. »

### 2.6 Chantiers et planning (livrable 6, `specs/006-chantier` v2)

**Bénéfice** : chaque pose planifiée, chaque poseur avec sa fiche, la réception signée sur place, sans tableau blanc.

- Tableau Chantiers : À commander (livraison en date ou en semaine, « S14 »), Pose prévue, Posé, Mise en service (PAC), Réceptionné avec ou sans réserves. [v1]
- **Planning des poses** (agenda interne, partagé par l'équipe) : la semaine jour par jour, sur PC et sur téléphone, filtre par membre ; « **À planifier** » liste les chantiers qui attendent une date (livraison prévue d'abord). Une pose = une date, un créneau, un nombre de jours, une équipe ; double pose signalée sans blocage. [v1]
- Rôle **Poseur** avec « **Mes poses** » : adresse, Itinéraire, Appeler, fiche de pose, plans, photos, PV ; **jamais un montant**. [v1]
- **Fiche de pose** : matériel, consommables, plans, points d'attention ; le poseur la lit. [v1]
- **Prévenir le client de la date** : l'artisan relit le message exact (consignes comprises) puis l'envoie, par e-mail, ou par SMS depuis son propre téléphone. [v1]
- **Rappel la veille** à 17 h, par e-mail, activé une fois par le dirigeant sur le modèle exact, coupable à tout moment. [v1]
- **Constat avant travaux** signé sur le téléphone. [v1]
- **PV de réception** lu par le client et **signé au doigt** (client et membre présent), PDF rangé dans les documents de l'affaire, copie au client sur un geste ; **réserves en liste** avec photos, réglées une à une. [v1] (Ne jamais écrire que le PV signé au doigt a une valeur légale : textes et valeur à faire relire par le juriste, `specs/006-chantier/a-valider.md`.)
- **Photos Avant, Pendant, Après travaux**, commentées. [v1]
- Photos prises sans réseau, envoyées au retour du réseau (reporté, D99). [Bientôt]
- Synchronisation Google Agenda ou Outlook, export de l'agenda, SMS envoyés par Bebop, dossier photos en PDF, levée des réserves signée, prise de rendez-vous en ligne pour la visite technique (`a-ajouter/07-chantier.md`). [Bientôt]

**Scène** : « Mardi soir, vous planifiez la pose Faure pour Karim et vous prévenez Mme Faure. Jeudi matin, Karim ouvre « Mes poses » et touche « Itinéraire ». À la fin, Mme Faure lit le PV et signe au doigt sur le téléphone de Karim : le chantier passe à « Réceptionné ». »

### 2.7 Relances et SMS

**Bénéfice** : les relances se font sans que vous y pensiez, et toujours avec vos mots validés une fois.

- « Relancer » à J+7 dans « À faire » pour chaque devis envoyé. [v1]
- Accusé de réception à chaque nouvelle demande (« Je vous rappelle dans la journée »), par e-mail. [v1]
- Demandes d'avis et rappels par e-mail ou SMS. [v1]
- Relance automatique des devis par e-mail, accusé de réception par SMS, alerte « devis ouvert par le client ». [Bientôt]
- Chaque message automatique part d'un modèle que vous avez lu et validé une fois ; le client peut toujours se désinscrire en un tapotement. [v1]

**Scène** : « Un devis envoyé lundi n'a pas de réponse. Le lundi suivant, « Relancer Mme Martin » apparaît en tête de « À faire ». Un tapotement pour l'appeler. »

### 2.8 Assistant IA et MCP : « pilotez votre entreprise en lui parlant » (livrable 5 livré, outils du livrable 8)

**Bénéfice** : vous posez une question à votre assistant IA, il vous répond avec vos chiffres et prépare le travail ; vous validez.

- **Dans l'appli** : entrée « Assistant » sur le téléphone, **Ctrl+K** sur l'ordinateur, bouton « Demander à l'assistant » sur la fiche d'affaire et le devis. On tape ou on dicte avec le micro du clavier du téléphone. Conversations gardées 30 jours, effaçables à tout moment. [v1]
- **Depuis Claude** (et ChatGPT, seulement après un essai réel consigné sur la recette : spec 005), relié par le protocole MCP : le dirigeant active les connexions, chacun **lie son propre compte**, voit et coupe ses liaisons. [v1]
- **Il lit** : « À faire », affaires, devis (et devis sans réponse), « Mes articles », état des demandes d'avis ; **et depuis le livrable 8** : planning des poses, chantiers à planifier, fiche d'un chantier et ses réserves, SAV à traiter, fiche d'un SAV, « Ce qui revient » (dirigeant seul). [v1]
- **Il prépare des brouillons, confirmés par l'artisan** : une demande (sans accusé envoyé), une note, un devis brouillon (articles du catalogue avec leur prix ou lignes « À chiffrer », **jamais de TVA**), un SAV, une note sur un SAV. [v1]
- **Il n'envoie rien** et ne fait aucun geste qui engage (envoi, signature, réception, suppression, réglage) : il donne le lien vers l'écran de l'appli où l'artisan agit. [v1]
- Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris ; le poseur n'y a jamais accès. [v1]
- **Écran « Ce que l'IA peut faire »** (Réglages > Connexions IA) : les outils de chaque module en mots simples (« Lecture » ou « Brouillon, avec votre accord »), l'adresse à copier, le compte et l'entreprise à utiliser, les IA déjà reliées. [v1]
- Tableau de bord : devis signés, taux de transformation, demandes par origine, avis. [Bientôt]
- Résumé et tri des demandes par l'IA (urgence, budget) ; brouillons de relance ; réponses aux avis. [Bientôt]

Exemples de demandes : section 3. Aucun nom de modèle ni d'hébergeur sur la page.

**Scène** : « Le dimanche soir, vous demandez : « Qu'est-ce que je pose cette semaine, et quels devis attendent une réponse ? » La réponse tient en dix lignes. Vous ajoutez : « Mme Roux a appelé, son volet ne descend plus : note un SAV. » L'assistant trouve son chantier et vous montre le SAV à créer ; vous confirmez. Rien n'est envoyé à Mme Roux. »

### 2.9 Site et demandes entrantes

**Bénéfice** : toutes vos demandes arrivent au même endroit, quelle que soit leur origine, sans recopier un numéro.

- Formulaire de votre site : la demande arrive seule dans l'appli, avec une alerte par e-mail. **0 tapotement.** [v1]
- Demandes relayées par l'agence partenaire (publicité Facebook, Instagram, Google). [v1]
- « **Coller une demande** » : l'e-mail d'une plateforme de mise en relation devient une affaire en 3 tapotements. [v1]
- Saisie rapide au téléphone : nom, numéro, métier, en quelques secondes. [v1]
- Client déjà connu reconnu : sa nouvelle demande rejoint son affaire en cours au lieu de créer un doublon. [v1]
- Page de demande hébergée pour l'artisan sans site, simulateur Showroom sur votre site, notification sur le téléphone. [Bientôt]
- **Réceptionniste IA** : l'appel manqué est repris, le client laisse sa demande, elle arrive dans l'appli. [Bientôt]

**Scène** : « Un e-mail d'une plateforme arrive pendant une pose. Vous le copiez, touchez « Coller une demande » : nom, téléphone et ville sont repris. Trois tapotements, l'affaire existe. »

### 2.10 Équipe et rôles

**Bénéfice** : chacun fait sa part, et vos clients restent chez vous.

- Invitation d'un membre par e-mail, retrait ou changement de rôle à tout moment. [v1]
- Rôles **Dirigeant** et **Bureau** (le bureau prépare et envoie, le dirigeant garde la main sur les réglages légaux et les messages automatiques). [v1]
- Rôle **Poseur** : ses poses, sa fiche de pose, ses photos et le PV, jamais un montant, ni dans les fiches, ni dans les documents. [v1, livrable 6]
- Plusieurs entreprises avec un seul compte (deux sociétés, deux activités), chacune séparée. [v1]
- Changer d'entreprise sans se déconnecter, double authentification, connexion par Google ou Apple. [Bientôt]

**Scène** : « Sonia, au bureau, prépare le devis sur l'ordinateur pendant que vous êtes chez le client. Vous le relisez sur votre téléphone et il part. »

### 2.11 Autres modules (extras de `a-ajouter/`, tous [Bientôt])

| Nom commercial | Bénéfice | Fonctions | Scène |
| --- | --- | --- | --- |
| **Espace client** | Moins d'appels « où en est mon chantier ? ». | Suivi des étapes par le client, documents, date de pose. | « La veille de la pose, M. Durand voit l'heure d'arrivée de l'équipe sans vous appeler. » |
| **Aides et primes** (PAC, rénovation) | Le reste à charge fait signer. | Suivi du dossier MaPrimeRénov' ou CEE (à monter, déposé, accordé, versé), reste à charge sur le devis, simulateur d'aides. | « Le dossier CEE de Mme Martin passe à « Accordé » : l'appli vous le rappelle avant la pose. » |
| **Documents de l'entreprise** | Ne jamais envoyer un devis avec une assurance périmée. | Décennale, RGE, Kbis, alerte avant l'échéance, mention RGE sur le devis. | « Un mois avant la fin de votre décennale, une alerte en tête de « À faire ». » |
| **Visibilité Google** | Plus de visibilité locale avec les mêmes clients contents. | Visuels des meilleurs avis pour la fiche Google et les réseaux, thèmes récurrents des avis (ponctualité, propreté). | « Un avis reçu sur la pose de la porte d'entrée devient un visuel prêt à publier. » |

### 2.12 SAV et entretien (livrable 7, `specs/007-sav` v2)

**Bénéfice** : le souci signalé après la pose arrive rangé sur le bon chantier, et vous voyez ce qui revient.

- **Un lien et un QR code par entreprise**, à montrer ou télécharger en image, à coller sur les factures faites dans le logiciel actuel, le PV, une étiquette sur l'appareil, le camion (pas sur le devis). [v1]
- **Formulaire du client**, sans compte : il décrit son souci et joint ses photos ; la page affiche « C'est envoyé » avec la date et l'heure. [v1]
- **Saisie par l'artisan** depuis la fiche du chantier, ou « **Coller un e-mail** » : le texte reçu devient un SAV, les photos s'ajoutent depuis le téléphone. [v1]
- **Rattachement proposé** (« C'est lui ? ») à une affaire signée du même client ; l'artisan confirme ; un SAV sans chantier reste possible. [v1]
- **Classement en deux touches** : « Le problème » (Réglage, Casse, Panne ou défaut, Autre) et « Prise en charge » (Sous garantie, Hors garantie, À voir). **L'artisan choisit** ; l'appli affiche seulement la date de réception et le temps écoulé. Ne jamais écrire que l'appli qualifie une garantie ni citer une durée de garantie (point juridique, `specs/007-sav/a-valider.md`). [v1]
- **Suivi** : Nouveau, En cours, Réglé, Sans suite ; notes et photos ; l'artisan répond par Appeler, SMS ou Écrire depuis son téléphone (rien ne part de Bebop chez le client). [v1]
- **« Ce qui revient »** : SAV comptés par produit, fournisseur et poseur (listes propres à l'entreprise), des nombres, pas de taux ; dirigeant seul. [v1]
- Alerte par e-mail au dirigeant et au bureau à chaque déclaration du formulaire ; nombre de SAV nouveaux sur l'entrée « SAV » du menu. [v1]
- Contrats d'entretien PAC, adresse e-mail dédiée, accusé et messages de suivi au client, QR par chantier imprimé sur le PV, rôle poseur dans le SAV (`a-ajouter/08-sav.md`). [Bientôt]
- Un SAV ne déclenche ni ne bloque jamais une demande d'avis (aucun filtre selon la satisfaction).

**Scène** : « Samedi, M. Petit scanne le QR collé sur sa facture : sa porte d'entrée frotte, il joint deux photos. Lundi matin, l'appli vous propose son chantier : « C'est lui ? ». Vous rattachez, vous classez « Réglage » et vous l'appelez. »

---

## 3. Le 360 avec l'IA

### Comment les modules se tiennent

**Une seule fiche par affaire, du premier appel à l'avis.** La demande crée l'affaire ; la visite y ajoute le métrage et les photos ; le Showroom y dépose le visuel choisi ; le devis se remplit depuis elle ; la signature la fait passer en Chantiers ; le planning y lit la date de pose ; le PV signé fait la réception, qui déclenche la demande d'avis ; l'avis s'y rattache ; un SAV s'y rattache après la pose. Rien n'est ressaisi.

| Ce que vous faites | Ce qui se fait seul |
| --- | --- |
| Rien (la demande arrive du site) | Affaire créée, alerte par e-mail, accusé au client, « Rappeler, maintenant » [v1] |
| « Joint » après l'appel | L'étape avance, le prochain « À faire » est prévu [v1] |
| Le client touche « Je veux ce modèle » | Visuel dans l'affaire, pastille, e-mail à vous [v1] |
| « Envoyer » le devis | Affaire à « Devis envoyé », montant repris, relance prévue à J+7 [v1] |
| « Marquer accepté » | Affaire en Chantiers à « À commander », autres devis « Plus valables » [v1] |
| « Planifier » la pose | Affaire à « Pose prévue », pose dans le planning et dans « Mes poses » [v1] |
| « Envoyer » la confirmation de date (après relecture) | Rappel par e-mail la veille à 17 h, si le dirigeant l'a activé une fois [v1] |
| « Réceptionné », ou PV signé au doigt | PV en PDF dans le dossier ; demande d'avis le lendemain à 10 h, rappels à +3 et +7 jours (après les réserves s'il y en a) [v1] |
| Le client scanne le QR du SAV | SAV « Nouveau », alerte par e-mail, chantier proposé [v1] |
| « Payé » | Chantier soldé, facture de solde prête à vérifier [Bientôt pour la facture] |

### Ce que fait l'IA (et ce qu'elle ne fait jamais)

- **Elle prépare** : visuels du Showroom [v1] ; brouillons de l'assistant, confirmés par l'artisan : demande, note, devis brouillon sans TVA choisie, SAV, note sur un SAV [v1] ; lignes de devis depuis la photo d'un devis fournisseur, réponses aux avis, relances, résumé des demandes [Bientôt].
- **Elle répond** à vos questions sur vos affaires, devis, planning, chantiers et SAV, dans l'appli ou depuis Claude relié par MCP (ChatGPT après essai consigné) [v1].
- **Elle n'envoie rien seule** : tout message vers un client part d'un modèle que vous avez validé ou d'un geste de votre part. C'est une règle du produit, pas une option.

### 7 exemples de demandes à l'assistant (tous possibles avec les outils livrés)

1. « Quels devis n'ont pas de réponse depuis 7 jours ? »
2. « Qui pose où cette semaine, et quels chantiers attendent une date ? »
3. « Où en est le chantier Durand : il reste des réserves ? »
4. « Quels SAV sont à traiter, et qu'est-ce qui revient le plus ? » (la seconde partie : dirigeant seul)
5. « Mme Roux a appelé, son volet ne descend plus : note un SAV. » (brouillon à confirmer)
6. « Crée une demande : M. Leroy, porte d'entrée alu, il attend mon appel. » (brouillon à confirmer)
7. « Prépare un devis pour Mme Martin : 6 fenêtres PVC 1 250 par 1 350. » (brouillon, TVA choisie par l'artisan)

Retirés de la version du 2026-12-08, faute d'outil : « réceptionnés mais pas encore payés », « Prépare la relance… », « avis sans réponse », « d'où viennent mes demandes signées » (relances, réponses aux avis et tableau de bord : [Bientôt]).

---

## 4. Parcours d'un artisan en 6 étapes

Exemple : une entreprise de menuiserie, 6 fenêtres chez Mme Martin.

1. **La demande arrive.** Mme Martin remplit le formulaire de votre site à 21 h. L'affaire est créée, vous recevez l'e-mail, elle reçoit « Je vous rappelle dans la journée ». Vous : 0 tapotement.
2. **Vous rappelez, vous passez.** Le matin, « Rappeler, maintenant » en tête de « À faire ». Appel, « Joint ». À la visite, vous dictez le métrage et prenez les photos : tout est rangé dans l'affaire.
3. **Elle choisit chez elle.** Vous envoyez le Showroom. Elle photographie sa façade, compare blanc et gris anthracite, touche « Je veux ce modèle ». Le visuel arrive dans l'affaire.
4. **Le devis part.** Les lignes du relevé sont déjà là. Vous chiffrez avec vos articles, la TVA à 5,5 % est vérifiée, vous touchez « Vérifier » puis « Envoyer » : 2 tapotements. À J+7 sans réponse, « Relancer » apparaît.
5. **Signé, planifié, posé.** « Marquer accepté » : l'affaire passe en Chantiers. « Matériel commandé, S14 », puis « Planifier » : la pose arrive dans le planning et dans « Mes poses » du poseur, Mme Martin est prévenue de la date après votre relecture. À la fin, elle lit le PV et signe au doigt sur le téléphone : « Réceptionné », avec la question « Solde reçu aujourd'hui ? » (posée au dirigeant ou au bureau, jamais au poseur).
6. **L'avis arrive.** Le lendemain à 10 h, Mme Martin reçoit votre lien Google. Rappel à +3 jours. Son avis est publié, vous êtes alerté, la demande s'arrête.

---

## 5. Preuves et confiance (seulement ce qui est vrai d'après les specs)

| Point | Texte proposé pour la page | Source | État |
| --- | --- | --- | --- |
| Vos clients restent à vous | « Chaque entreprise a ses données à part, cloisonnées dans la base elle-même, et ce cloisonnement est testé à chaque point d'entrée. » | D23, D68, constitution II | Vrai (socle livré) |
| Rien ne part sans vous | « Aucun message ne part chez un client sans votre accord : vous validez chaque devis, et une fois chaque modèle de message automatique. » | constitution VI, D36, D94, D97 | Vrai |
| Rôles | « Dirigeant, bureau et poseur ont chacun leurs droits, contrôlés par le serveur. Le poseur ne voit que ses poses, jamais un montant. » | D39, D42, D115 | Vrai (livrable 6) |
| L'IA n'envoie rien | « L'assistant IA prépare des brouillons, il n'envoie rien. » | D106, D120, constitution VI | Vrai (livrables 5 et 8) |
| Plusieurs entreprises | « Un seul compte pour vos deux sociétés, chacune séparée. » | Socle US8 | Vrai |
| Sur le chantier | « Appli installable sur l'écran d'accueil, lisible en plein soleil, boutons utilisables avec des gants (44 px). » | `PRODUCT.md`, D19, D20 | Vrai. **Corrigé le 2026-12-13** : la file d'envoi des photos sans réseau (D38) est reportée par D99 ; ne plus écrire que photos ou notes sont gardées sans réseau ([Bientôt]) |
| PV signé au doigt | « Le client lit le PV et signe au doigt sur le téléphone. » | D115, spec 006 | Vrai ; **ne pas** écrire qu'il a une valeur légale (juriste, `specs/006-chantier/a-valider.md`) |
| Garantie du SAV | « Vous choisissez : sous garantie, hors garantie ou à voir. » | D117, spec 007 | Vrai ; **ne pas** écrire que l'appli qualifie la garantie ni citer de durée |
| Avis conformes à Google | « Tous vos clients reçoivent le même lien Google, sans tri par note, sans cadeau. Vos avis ne risquent pas d'être retirés. » | cadrage, D36, D44 | Vrai |
| Travaux d'économies d'énergie | « Vous faites de la PAC ou de l'isolation ? La loi interdit la prospection par e-mail et SMS pour ces travaux : Bebop 360 coupe ces envois pour vous et vous laisse le QR code. » | D41, D84, art. L223-8 | Vrai (texte à faire relire par le juriste) |
| Données personnelles de vos clients | « Information de vos clients, lien pour ne plus recevoir de messages, durées de conservation, effacement sur demande. Les photos du Showroom sont nettoyées (position GPS retirée) et effacées après 30 jours. » | Pipeline US15, Avis US5 et US8, Showroom US9 | Vrai |
| Mots de passe et sessions | « Mots de passe selon les recommandations de la CNIL ; restez connecté sur votre téléphone, pas sur le PC partagé du bureau. » | D53, Socle US2 | Vrai |
| **Hébergement en Europe** | « Vos données sont hébergées dans l'Union européenne. » | `docs/legal/confidentialite-provisoire.md` (crochets) | **À confirmer par Idriss** (hébergeur, e-mail, sauvegardes) avant d'écrire cette phrase |
| **Showroom et Europe** | Ne pas écrire « tout reste en Europe » | D92 : fal.ai traite aux États-Unis, question au juriste | **Faux aujourd'hui** pour la photo du Showroom |

À ne pas afficher : logos de clients, « utilisé par X artisans », note sur 5, témoignages, « certifié », « conforme RGPD » en badge (aucune certification n'existe ; dire ce qu'on fait, pas un label).

---

## 6. Tarifs

**Texte de la page : « Prix à venir. Vous ne payez que les modules que vous utilisez. »** Bouton : « Être prévenu des prix ».

Structure proposée, **à valider par Idriss** (aucun prix, D9 : prix revus à la fin) :

| Bloc | Contenu | Remarque |
| --- | --- | --- |
| **Socle** | Suivi des affaires, demandes entrantes, équipe (dirigeant et bureau), appli téléphone et PC | Toujours inclus |
| **Devis et factures** | Devis à la voix, PDF, articles ; factures et acomptes [Bientôt] | Module à activer |
| **Avis et réputation** | Demandes d'avis, QR, fiche Google, alertes | Module à activer |
| **Showroom IA** | Catalogue, liens clients, rendez-vous | Avec un nombre de visuels par mois (300 aujourd'hui) ; visuels en plus sur demande |
| **Assistant IA** | Assistant dans l'appli, liaison avec Claude (ChatGPT après essai), outils de chaque module ; tableau de bord [Bientôt] | Module à activer ; crédits IA à étudier |
| **Chantiers et planning** | Planning des poses, rôle Poseur, fiche de pose, PV signé sur le téléphone, photos | Module à activer |
| **SAV et entretien** | Formulaire et QR, suivi, « Ce qui revient » ; contrats d'entretien [Bientôt] | Module à activer |
| **SMS** | Envois SMS des avis et relances | Au volume, à fixer avec le fournisseur |
| **Utilisateur en plus** | Par membre au-delà du premier | À trancher : inclus ou payant |
| **Avec l'agence** | Site, publicité, demandes qualifiées qui arrivent dans l'appli | Offre de l'agence partenaire ; le logiciel reste vendable seul |

Questions pour Idriss : sans engagement ou non ? essai gratuit ? frais d'installation (les maquettes de l'associé citent 990 €, non validé) ? Les fourchettes du doc 01 (socle 69 à 89 €, Showroom 29 à 49 €) restent des hypothèses : ne pas les publier.

---

## 7. FAQ (10 questions)

1. **Je dois changer de logiciel de devis ?**
   Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans Bebop 360, ils se remplissent seuls depuis l'affaire.
2. **Ça marche sur un chantier sans réseau ?**
   Il faut un peu de réseau pour enregistrer. Sans réseau, l'appli vous le dit, et un PV ou un constat en cours reste à l'écran, prêt à repartir avec « Réessayer ». Photos gardées sur le téléphone et envoyées au retour du réseau : [Bientôt] (corrigé le 2026-12-13, D99).
3. **L'IA envoie-t-elle des messages à mes clients sans moi ?**
   Non. L'assistant lit et prépare des brouillons (une demande, une note, un devis, un SAV), que vous confirmez. Rien ne part chez un client sans votre geste : vous validez chaque devis et chaque message, et une seule fois chaque modèle de message automatique (accusé de réception, demande d'avis, rappel la veille de la pose).
4. **Puis-je n'envoyer la demande d'avis qu'aux clients contents ?**
   Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier.
5. **Les couleurs du Showroom sont-elles exactes ?**
   Proches, pas exactes : chaque visuel porte la mention « visuel indicatif ». Montrez l'échantillon avant la commande.
6. **Ma secrétaire peut-elle s'en servir au bureau ?**
   Oui, sur ordinateur, avec le rôle Bureau : elle prépare et envoie les devis, suit les affaires. Les réglages légaux et les messages automatiques restent au dirigeant.
7. **Je fais de la pompe à chaleur : c'est adapté ?**
   Oui : étapes Aides et Mise en service, TVA à 5,5 % vérifiée. Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : Bebop 360 coupe ces envois et vous garde le QR code pour les avis.
8. **Et la facture électronique obligatoire ?**
   Bebop 360 se branche sur une plateforme agréée pour émettre vos factures électroniques avant l'échéance légale. [Bientôt ; date du 1er septembre 2027 à faire confirmer par le juriste]
9. **Mes poseurs voient-ils mes prix ?**
   Non. Avec le rôle Poseur, ils voient seulement leurs poses : adresse, Itinéraire, Appeler, fiche de pose, plans, photos et PV. Jamais un montant.
10. **Comment relier mon IA ?**
   Le dirigeant active les connexions dans les réglages, puis chacun relie son propre compte à Claude (ChatGPT après essai consigné). L'écran « Ce que l'IA peut faire » donne l'adresse à copier et les étapes. Votre IA ne voit que ce que votre rôle permet, et vous coupez la liaison quand vous voulez.

---

## 8. Appels à l'action

| Emplacement | Texte du bouton | Texte d'appui |
| --- | --- | --- |
| Principal (haut de page, fin de page) | **Demander une démo** | « 20 minutes, sur votre téléphone, avec vos vrais métiers. » (durée à valider) |
| Secondaire | **Voir le parcours en 6 étapes** | ancre vers la section 4 |
| Showroom | **Essayer le Showroom sur ma maison** | seulement si une démo publique existe, sinon « Voir un exemple » |
| Devis | **Voir un devis dicté** | vidéo ou animation courte |
| Tarifs | **Être prévenu des prix** | « Un e-mail, pas de démarchage. » |
| Agence | **Recevoir plus de demandes** | lien vers l'offre de l'agence |
| Barre fixe sur mobile | **Être rappelé** | formulaire nom + téléphone |

Le formulaire de démo est lui-même une collecte de données : il lui faut une mention d'information courte (qui, pourquoi, combien de temps), sans case précochée.

---

## 9. Ton et vocabulaire

Ton : simple, concret, rassurant. Phrases courtes, verbes d'action, exemples de chantier. On parle comme un artisan à un autre artisan.

| À utiliser | À éviter |
| --- | --- |
| chantier | lead |
| demande | pipeline (en titre ; dire « suivi des affaires ») |
| devis | workflow, process |
| pose, poser | solution digitale, transformation numérique |
| réception | booster, révolutionner, disruptif |
| relancer | dashboard, KPI |
| avis Google | « 5 étoiles garanties », « filtrer les avis négatifs » |
| métrage, cotes | onboarding, setup |
| sur votre téléphone, dans la camionnette | SaaS, plateforme tout-en-un |
| vous validez | automatisation intelligente, IA autonome |

Règles d'écriture : montants en « 12 480,00 € », dates « 07/12/2026 », pas d'anglicisme, pas de point d'exclamation en série, pas de promesse chiffrée de résultat.

---

## 10. Pour Idriss : présenter le futur comme existant

Présenter des fonctions qui n'existent pas encore comme disponibles peut être une pratique commerciale trompeuse (Code de la consommation, art. L121-1 et suivants, notamment L121-2 sur les caractéristiques et la disponibilité d'un service ; ces articles visent aussi les pratiques entre professionnels, et les sanctions de L132-2 vont jusqu'à 300 000 € d'amende). Option simple : chaque fonction marquée [Bientôt] dans ce fichier porte une petite pastille grise « Bientôt », pilotée par un seul interrupteur `afficherBientot` (vrai par défaut, à passer à faux fonction par fonction quand elle est livrée). Ma recommandation : garder l'interrupteur à vrai jusqu'au lancement, et faire relire la page par le juriste avec les mentions légales (D71).
