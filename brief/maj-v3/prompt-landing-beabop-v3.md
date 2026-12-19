# Mise à jour du site vitrine Beabop (beabop.fr) — v3

> Pièces jointes : `brand/` (logos, favicon, image de partage, charte), `captures/` (captures de l'app, à copier dans `public/assets/captures/`), `PROMPT.md` et `contenu.md` (prompt et textes d'origine du site, pour rester cohérent). Les chemins `C:\…` ne te concernent pas : utilise les pièces jointes.

Tu travailles sur le site vitrine existant de Beabop (le projet que tu as déjà construit : landing + page cachée `/leads`). Garde le style actuel (couleurs Beabop, Plus Jakarta Sans, logo du kit de marque) et ses animations. Cette version ajoute : les liens vers l'application, les nouveautés du produit, des pages de services pour le référencement, le SEO technique, et trois formulaires sans serveur.

## 0. Règles qui ne bougent pas

- **On ne montre que ce qui existe** dans l'application. Aucun chiffre de résultat inventé (« +30 % de CA »), aucun faux avis, aucune fausse note, aucun logo de client, aucun prix tant que je ne les donne pas.
- Les exemples chiffrés sont **fictifs et marqués comme tels** (« Exemple : »), avec des noms inventés (Menuiseries Durand, client M. Martin, téléphones en 06 00 00 …, e-mails en @exemple.fr).
- Français par défaut, ton simple et direct, pour des artisans du bâtiment pressés. Mobile d'abord, accessibilité AA, cibles tactiles de 44 px.
- Rien n'est envoyé à un client final sans validation de l'artisan : c'est un argument, répète-le là où c'est utile (IA, relances, e-mails reçus).

## 1. Domaine et liens vers l'application

- Le site est servi sur `https://beabop.fr`. L'application est sur `https://app.beabop.fr`.
- Mets l'adresse de l'application dans **une seule constante** (`APP_URL = "https://app.beabop.fr"`), utilisée partout.
- En-tête (PC et mobile) et sections d'appel à l'action :
  - **« Se connecter »** → `https://app.beabop.fr/connexion`
  - **« Créer un compte »** → `https://app.beabop.fr/creer-un-compte` (l'artisan laisse ses coordonnées ; nous activons son accès et il reçoit un lien par e-mail — dis-le en une phrase sous le bouton : « Nous activons votre accès, vous recevez un lien par e-mail »).
  - **« Demander une démo »** → le formulaire de la section 5.
- Liens de bas de page : « Conditions d'utilisation » → `https://app.beabop.fr/conditions`, « Confidentialité » → `https://app.beabop.fr/confidentialite`, plus une page **Mentions légales** sur le site (`/mentions-legales`) avec des champs `[À COMPLÉTER PAR IDRISS]` (raison sociale, SIRET, adresse, directeur de publication, hébergeur).

## 2. Nouveautés du produit à intégrer à la page d'accueil

Mets à jour les sections existantes et ajoute ce qui manque, avec une capture par module (voir section 6) :

1. **Pipeline des affaires** : toutes les demandes au même endroit, « À faire » du jour, rappels, glisser-déposer sur PC.
2. **Devis** : lignes, TVA, vérification avant envoi, PDF à vos couleurs, page client pour accepter. **Relance automatique préparée** : au bout de 7 jours sans réponse (réglable), Beabop prépare une relance personnalisée ; l'artisan la relit et l'envoie en deux gestes ; le client peut demander à ne plus être relancé.
3. **Catalogues fournisseurs (nouveau)** :
   - côté artisan : page « Fournisseurs », recherche d'un produit, configuration (cotes, options), prix d'achat et prix de vente calculés avec son coefficient, ajout direct au devis ; l'assistant peut comparer plusieurs fournisseurs. **Le prix d'achat, la remise et le nom du fournisseur ne sont jamais visibles par le client final.**
   - côté fournisseur (fabricant, distributeur) : espace dédié, import du tarif en PDF ou Excel lu par l'IA, points à vérifier, publication, invitation des pros avec leur remise, statistiques d'usage (des nombres, jamais les clients des artisans).
4. **E-mails reçus (nouveau)** : une adresse de transfert par entreprise ; l'IA classe chaque e-mail (nouvelle demande, client connu, devis fournisseur, réclamation) et propose une action (créer l'affaire, ajouter une note, ouvrir un SAV, préparer une réponse) ; l'artisan valide.
5. **Point du matin (nouveau)** : un e-mail à 7 h avec les rappels du jour, les poses de la semaine, les devis à relancer et les SAV ouverts.
6. **Chantier** : planning des poseurs, fiche de pose, PV de réception signé sur le téléphone, réserves, photos avant/après.
7. **SAV** : QR code à coller sur les documents, formulaire client avec photos, classement, « Ce qui revient ».
8. **Avis Google** : demande d'avis après la réception du chantier, QR code.
9. **Showroom IA** : le client voit le produit chez lui avant de signer.
10. **Assistant IA + connexion à Claude / ChatGPT (MCP)** : l'artisan parle à son CRM ; l'IA propose, l'artisan confirme.

Ajoute une section **« Vous êtes fabricant ou distributeur ? »** (fond différent) : bénéfices pour le fournisseur (tarif toujours à jour chez les pros, moins d'appels pour des prix, statistiques), bouton vers le formulaire fournisseur (section 5).

## 3. Pages de services pour le référencement

Crée une page statique par service, chacune avec : un `h1` clair qui contient la requête visée, le problème de l'artisan, comment Beabop le règle (3 à 5 étapes avec capture), **2 ou 3 cas d'usage concrets** (ex. menuisier poseur de volets, installateur de pompes à chaleur, entreprise de rénovation de 5 personnes), **un exemple chiffré fictif** quand c'est pertinent, une FAQ de 4 à 6 questions, un appel à l'action (Créer un compte / Demander une démo), et des liens vers 2 ou 3 autres pages de services.

| Adresse | Sujet | Requête visée (indicative) |
|---|---|---|
| `/crm-artisan` | Pipeline des affaires, À faire, rappels | crm artisan bâtiment |
| `/logiciel-devis-artisan` | Devis, PDF, signature, TVA | logiciel devis artisan |
| `/relance-devis` | Relance des devis sans réponse | relance devis client artisan |
| `/catalogue-fournisseur-prix` | Prix fournisseurs dans le devis (artisan) | tarif fournisseur devis menuiserie |
| `/espace-fournisseur` | Pour les fabricants et distributeurs | diffuser tarif fabricant artisans |
| `/emails-clients-artisan` | E-mails reçus classés par l'IA | gérer demandes clients e-mail artisan |
| `/suivi-chantier` | Planning, fiche de pose, PV de réception | logiciel suivi chantier pv réception |
| `/sav-artisan` | SAV, QR code, réclamations | gestion sav artisan |
| `/avis-google-artisan` | Avis Google après chantier | obtenir avis google artisan |
| `/showroom-ia` | Le client voit le produit chez lui | simulateur menuiserie photo client |
| `/assistant-ia-artisan` | Assistant IA et connexion Claude / ChatGPT | assistant ia artisan bâtiment |

Exemples de cas d'usage à décliner (adapte à chaque page) :
- « Un menuisier reçoit une demande Habitatpresto par e-mail : Beabop la classe, propose de créer l'affaire avec les coordonnées, l'artisan valide en un clic. »
- « Un poseur prépare un devis de 3 volets roulants : il cherche le produit chez son fournisseur, entre les cotes, le prix de vente arrive dans le devis ; le client ne voit que le prix de vente. »
- « Un installateur de PAC n'a pas de nouvelle d'un devis envoyé il y a 7 jours : la relance est prête dans « À faire », il la relit et l'envoie. »
- « À la réception du chantier, le client signe le PV sur le téléphone, une réserve est notée avec sa photo ; le lendemain, la demande d'avis Google part. »

Dans le **pied de page**, ajoute une colonne « Fonctionnalités » avec un lien vers chaque page de services, et une colonne « Fournisseurs » (Espace fournisseur, Devenir fournisseur partenaire).

## 4. SEO technique

- Pour chaque page : `<title>` unique (60 caractères au plus), `meta description` (155 au plus), `link rel="canonical"` vers `https://beabop.fr/...`, Open Graph et Twitter Card (image `og-image-1200x630.png` du kit de marque), `lang="fr"`, un seul `h1`, titres hiérarchisés, textes alternatifs sur toutes les images.
- **`/robots.txt`** : tout autorisé, sauf `/leads` et `/merci` ; ligne `Sitemap: https://beabop.fr/sitemap.xml`. Ne bloque pas les robots des moteurs d'IA (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).
- **`/sitemap.xml`** généré au build : accueil, pages de services, espace fournisseur, mentions légales ; **sans** `/leads` ni `/merci` (qui restent en `noindex`).
- **`/llms.txt`** (format llmstxt.org) : une phrase sur Beabop, puis des listes de liens Markdown vers l'accueil et chaque page de services avec une ligne de description. Option : `/llms-full.txt` avec le texte complet des pages de services.
- **Données structurées JSON-LD** :
  - accueil : `Organization` (nom Beabop, url, logo, `email` contact), `WebSite`, `SoftwareApplication` (`applicationCategory: BusinessApplication`, `operatingSystem: Web`), **sans** `aggregateRating` ni `offers` chiffrés tant qu'il n'y a ni vrais avis ni prix publiés ;
  - pages de services : `Service` (ou `WebPage` + `about`), `FAQPage` pour la FAQ, `BreadcrumbList` ;
  - valide chaque bloc (pas de propriété inventée).
- Performance : images en AVIF/WebP avec `width`/`height`, chargement différé hors du premier écran, police préchargée, pas de décalage de mise en page ; animations en pause hors de l'écran et coupées si l'utilisateur a réduit les animations.
- Liens internes : chaque page de services relie à 2 ou 3 autres et à l'accueil ; l'accueil relie à toutes.
- Page 404 utile (liens vers l'accueil et les services).

Propose dans ton rapport d'autres améliorations SEO que tu juges utiles (par exemple des pages par métier : menuiserie, pompes à chaleur, rénovation énergétique, avec cas d'usage), sans les faire avant mon accord.

## 5. Formulaires : version la plus simple, sans serveur ni SMTP

Utilise **FormSubmit** (formsubmit.co) : le formulaire HTML poste directement vers le service, qui transfère le message à la boîte Gmail de Beabop. Aucun compte, aucun serveur, aucune configuration SMTP.

- Action : `https://formsubmit.co/contact.beabop@gmail.com` dans une constante `FORM_ENDPOINT`.
  - Au premier envoi, FormSubmit envoie un e-mail d'activation à contact.beabop@gmail.com : **Idriss clique pour activer**.
  - FormSubmit donne ensuite une adresse alias aléatoire : remplace l'e-mail en clair par cet alias dans `FORM_ENDPOINT` (pour ne pas exposer l'adresse aux robots). Laisse un commentaire dans le code à cet endroit.
- Champs cachés : `_subject` (différent par formulaire, ex. « Beabop – Demande de démo »), `_next` vers `https://beabop.fr/merci`, `_template` = `table`, `_captcha` laissé actif, et un champ piège `_honey` invisible contre les robots.
- Sous chaque bouton d'envoi, une mention RGPD : « Vos informations servent uniquement à vous répondre. Elles transitent par FormSubmit (service d'envoi de formulaires) et arrivent dans la boîte e-mail de Beabop. Voir la [politique de confidentialité](https://app.beabop.fr/confidentialite). » Case à cocher obligatoire pour accepter.
- Page `/merci` (noindex) : remerciement, délai de réponse, liens vers l'accueil et « Créer un compte ».
- Prévois un lien `mailto:` de secours (« ou écrivez-nous à … ») si le service ne répond pas.

Les trois formulaires :

1. **Contact** (pied de page, court) : nom, e-mail, téléphone (facultatif), message.
2. **Demander une démo** (section dédiée + ancre `#demo`, appelée par les boutons) : prénom et nom, entreprise, métier (liste : menuiserie, fermetures et volets, pompes à chaleur, rénovation énergétique, autre), nombre de personnes, e-mail, téléphone, ce que vous voulez améliorer (cases : devis, relances, chantiers, SAV, avis Google, e-mails clients, prix fournisseurs), message libre.
3. **Devenir fournisseur partenaire** (page `/espace-fournisseur` + section de l'accueil) : entreprise, nom, fonction, e-mail, téléphone, familles de produits (menuiseries, volets, portails, PAC…), format du tarif (PDF, Excel, autre), nombre approximatif d'artisans clients, artisans à rattacher en premier (facultatif), message.

## 6. Captures

Les captures existantes sont dans `public/assets/captures/` (mêmes noms qu'avant). Pour les nouveaux modules, prévois un emplacement avec un remplaçant propre tant que le fichier manque, et liste les noms attendus dans ton rapport :

- `fournisseurs-recherche-pc.png` (page Fournisseurs côté artisan, produit configuré avec prix d'achat et de vente)
- `fournisseurs-devis-ligne-pc.png` (ligne fournisseur ajoutée au devis)
- `fournisseur-import-points-pc.png` (espace fournisseur : points à vérifier après lecture du tarif)
- `emails-recus-liste-mobile.png` (liste des e-mails reçus classés)
- `emails-recus-proposition-pc.png` (e-mail ouvert avec la proposition « Créer l'affaire »)
- `relance-a-faire-mobile.png` (relance prête dans « À faire »)
- `point-du-matin-email-mobile.png` (e-mail « Votre journée »)

Format : PNG de 200 Ko au plus ; PC en 1 440 × 900 ; mobile pris en 390 × 844 à l'échelle 2.

## 7. Ce que tu rends

1. Le site à jour, qui compile, sans erreur de lien (vérifie tous les liens internes et ceux vers app.beabop.fr).
2. Un rapport court : pages créées (adresse, titre, description), ce qui a changé sur l'accueil, contenu de `robots.txt`, `sitemap.xml` et `llms.txt`, blocs JSON-LD par type de page, formulaires et la marche à suivre pour l'activation FormSubmit, captures manquantes, scores Lighthouse (SEO, accessibilité, performance) sur mobile pour l'accueil et une page de services, et tes propositions d'amélioration non faites.
