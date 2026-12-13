# Mise à jour de la landing : marque Beabop, deux animations, page cachée « Beabop Leads »

> **Pièces jointes** : tu n'as pas accès au disque d'Idriss. Les fichiers cités sont joints à ce message :
> - `PROMPT.md` (= `...\docs\landing\PROMPT.md`) ;
> - `02-Produit-1-Agence-Sites-Ads-Qualification.md` (= `...\docs\passation\02-...md`) ;
> - dossier `brand/` (= `...\docs\landing\assets\brand\`).
> Partout où ce texte donne un chemin `C:\Users\Idriss\...`, prends la pièce jointe du même nom. Les 6 captures (§ 5) te seront envoyées plus tard.


Tu as construit la landing de Beabop avec `PROMPT.md`. Cette mise à jour comporte quatre chantiers. Fais-les dans l'ordre, puis lance `npm run build` et vérifie le résultat à 390 px et à 1 440 px.

Le texte de référence reste à jour : `C:\Users\Idriss\Desktop\bepop\crm360\docs\landing\PROMPT.md`, notamment `config`, le logo et le favicon. Relis ses passages marqués D121, D122 et D123.

---

## 1. Marque : nom, logo, favicon, domaine

Le produit s'appelle **Beabop**. Ne l'appelle plus « Bebop 360 », « Bebop » ni « CRM 360 ».

**Fichiers fournis**, à copier depuis `C:\Users\Idriss\Desktop\bepop\crm360\docs\landing\assets\brand\` :

| Fichier fourni | Où le mettre dans ton projet | Usage |
|---|---|---|
| `beabop-logo-horizontal.svg` | `public/assets/brand/` | Logo de l'en-tête et du pied de page, sur fond clair. 28 px de haut, `alt="Beabop"`, lien vers `#accueil`, zone cliquable d'au moins 44 px. |
| `beabop-logo-horizontal-blanc.svg` | `public/assets/brand/` | Le même logo, sur fond bleu ou foncé. |
| `beabop-symbole.svg` | `src/app/icon.svg` | Favicon. Il remplace le « B » que tu as dessiné. |
| `beabop-symbole-blanc.svg` | `public/assets/brand/` | Symbole seul sur fond foncé, pour le centre de l'animation 2. |
| `apple-touch-icon.png` (180 × 180) | `src/app/apple-icon.png` | Icône quand on ajoute le site à l'écran d'accueil d'un iPhone. |
| `favicon.ico` | `src/app/favicon.ico` | Icône pour les anciens navigateurs. |
| `og-image-1200x630.png` | `public/og-beabop.png` | Image affichée quand on partage un lien. Elle remplace celle que tu devais produire. |
| `charte-beabop.pdf` | Ne pas copier | Charte de la marque. Lis-la pour l'espace autour du logo et les usages interdits. |

**Dans `config`** :
- `nom: "Beabop"` ;
- `siteUrl: "https://beabop.fr"` ;
- `urlAppli: "https://app.beabop.fr"`, ce qui affiche le bouton « Se connecter » ;
- `urlAgence` reste à `null` : la page Leads (section 4) reste cachée.

Remplace l'ancien nom partout :
- dans les textes et les métadonnées (title, description, Open Graph) ;
- dans le JSON-LD (`name`, `url`), le manifeste, le sitemap, le fichier robots et les mentions légales ;
- dans le texte alternatif des images.

**Vérifie avec** `grep -riE "bebop|crm ?360" src public` : ça ne doit rien renvoyer.

---

## 2. Animation 1 : le tableau des affaires qui vit tout seul

L'idée : un mini tableau des affaires de l'appli, dessiné en HTML et en CSS (pas une image), dont les cartes avancent seules de colonne en colonne. On comprend en 5 secondes que l'affaire avance d'une étape à l'autre.

- **Cadre** : une fenêtre d'appli blanche aux coins arrondis, avec en en-tête le symbole Beabop, « Affaires · Menuiseries Durand » et, en petit, « exemple illustratif ». À droite, deux onglets décoratifs « Tableau » et « Liste », le premier actif.
- **Colonnes** : celles de l'appli, chacune avec un point de la couleur de son étape (tokens de `DESIGN.md` et de `PROMPT.md` § 4.1), un compteur et un total en euros :
  1. Nouvelle demande ;
  2. Contacté ;
  3. Visite technique ;
  4. Devis envoyé ;
  5. Signé.
- **Cartes** : nom du client (Mme Faure, M. Laurent…), travaux (« 6 fenêtres PVC », « Porte d'entrée alu », « PAC air-eau »…) et montant. N'affiche **aucun score** : l'appli n'en a pas.
- **Mouvement** :
  - toutes les 2,5 s environ, une carte se soulève (ombre plus forte, légère inclinaison d'environ 2°) ;
  - elle glisse vers la colonne suivante en 600 à 800 ms, avec un ralenti doux ;
  - elle se pose, puis les compteurs et les totaux des deux colonnes se mettent à jour ;
  - une nouvelle carte apparaît de temps en temps dans « Nouvelle demande », en fondu ;
  - l'animation tourne en boucle sans fin, l'état revient au départ sans saut visible.
- **Responsive** : sous 768 px, 3 colonnes visibles avec un léger débordement, ou une seule colonne avec la pastille d'étape qui change. Choisis ce qui reste lisible.
- **Où la mettre** : dans le héros, à la place de la capture `pipeline-tableau-pc.png` ou à côté, sur PC. Sinon, en tête de la section Pipeline. Choisis ce qui rend le mieux et garde la capture dans l'autre emplacement.

---

## 3. Animation 2 : toutes vos demandes arrivent au même endroit

L'idée : un seul écran montre toutes les sources de demandes qui convergent vers Beabop, et ce qui en sort aussitôt.

- **Fond** : une section foncée, encre `#1b2133` ou plus sombre, avec une fine grille discrète.
- **À gauche, les sources** : des tuiles d'icône Lucide avec leur légende.
  - « Facebook · Instagram » (icône `megaphone`) ;
  - « Google » (`search`) ;
  - « Fiche Google » (`map-pin`) ;
  - « Votre site » (`globe`) ;
  - « Appel ou bouche-à-oreille » (`phone`).
  - Aucun logo de Facebook, Instagram ou Google : le mot écrit suffit.
- **Au centre** :
  - un cercle avec le symbole Beabop blanc, un halo bleu `#1f4fc8` qui respire lentement et un anneau en pointillés qui tourne doucement ;
  - au-dessus, une pastille « Une demande · une affaire · un rappel ».
- **Les flux** : des lignes courbes en pointillés relient chaque source au centre. Des points lumineux y circulent, l'un après l'autre, de la source vers Beabop.
- **À droite**, à chaque point arrivé, une carte apparaît avec l'heure en chiffres tabulaires :
  - « Nouvelle demande · 6 fenêtres », 08h42 ;
  - « Accusé de réception envoyé au client », 08h42 ;
  - « À faire : rappeler maintenant », 08h43 ;
  - les cartes défilent, et la plus ancienne disparaît.
- **Ce qu'on n'affiche pas ici** : « SMS de l'IA », un score ou un tri automatique. L'appli ne les fait pas, et ce serait une promesse trompeuse.
- **Mobile** : la composition passe à la verticale. Les sources sur une ligne défilante en haut, Beabop au milieu, les cartes en dessous.
- **Où la mettre** : dans la section « Toutes vos demandes au même endroit », ou juste avant la section Pipeline.

---

## Règles communes aux animations

- **Inspiration, pas copie.** L'idée de mouvement vient d'un site de référence (`https://leadevis-site.vercel.app/`). Tu peux regarder comment il bouge, mais tu ne reprends rien de lui :
  - ni son logo (le « d » jaune) ;
  - ni sa palette jaune et noir ;
  - ni ses textes ;
  - ni ses libellés (« Contacté par l'IA », « RDV fixé », les scores) ;
  - ni son code.
  - Tout le reste est Beabop : bleu outremer, Plus Jakarta Sans, couleurs d'étape, textes en français de l'appli.
- **Technique** : Motion, déjà dans le projet si tu l'as utilisé, ou CSS et SVG. Aucune autre bibliothèque lourde, ni Lottie, ni vidéo. Anime uniquement `transform` et `opacity`, jamais `top`, `left` ou `width`. Pas de saccade sur un téléphone moyen.
- **Lancement et pause** :
  - l'animation démarre quand elle entre à l'écran (`IntersectionObserver`) et se met en pause hors écran ;
  - elle se met aussi en pause au survol et au focus, avec un bouton pause et lecture discret de 44 px ;
  - c'est une exigence du WCAG 2.2.2, puisque le mouvement dure plus de 5 s.
- **Mouvement réduit** : si l'utilisateur a demandé moins d'animations (`prefers-reduced-motion: reduce`), affiche un état fixe et lisible, sans mouvement. Par exemple, le tableau avec ses cartes posées, et le schéma des flux avec les trois cartes visibles.
- **Accessibilité** :
  - le dessin animé est caché aux lecteurs d'écran (`aria-hidden`) ;
  - une phrase équivalente est lisible, par exemple : « Exemple : une demande arrive de votre site, l'affaire est créée et le rappel est noté dans À faire. »
- **Poids** : chaque animation ajoute moins de 30 Ko de JavaScript compressé. Le score Lighthouse Performance mobile reste au moins à 90.

---

## 4. Page cachée « Beabop Leads » (`/leads`)

Une page simple sur l'offre de l'agence, en plus du logiciel. Elle n'est accessible que par son lien direct : Idriss l'envoie aux prospects.

**Une page cachée :**
- `noindex, nofollow` ;
- absente du sitemap ;
- aucun lien vers elle depuis la landing (`urlAgence` reste `null`).

**Une seule histoire, deux propositions.**

**Le contenu, à reprendre du document de l'offre :** `C:\Users\Idriss\Desktop\bepop\crm360\docs\passation\02-Produit-1-Agence-Sites-Ads-Qualification.md`. Prends l'offre, le parcours et les questions du formulaire, **mais aucun prix et aucun chiffre de résultat** : c'est la règle 1 du § 11 de `PROMPT.md`.

### Structure

1. **Héros**
   - Titre court du type « Un site qui vous ramène des chantiers, relié à votre Beabop. » Tu peux proposer mieux, en restant simple.
   - Sous-titre : « On crée votre site, on lance vos publicités, on trie les demandes. Les bonnes arrivent dans Beabop. »
   - Bouton « Être rappelé ».
   - Visuel : l'animation 3 ci-dessous.
2. **Proposition 1 : un site simple, rapide, relié à Beabop**
   - Trois points :
     - « Prêt en quelques jours » : écris une durée seulement si `config.dureeSiteJours` est rempli, sinon cette phrase exacte ;
     - « Rapide et lisible sur téléphone » ;
     - « Chaque demande arrive dans Beabop ».
   - Ajoute aussi « Le site vous appartient ».
   - **Animation 3, le site qui se construit** :
     - des blocs s'assemblent dans un cadre de navigateur : en-tête avec le nom de l'artisan fictif, photo de réalisation, avis, bouton « Demander un devis », formulaire ;
     - un curseur remplit le formulaire et clique « Envoyer » ;
     - une carte « Nouvelle demande » s'envole et se pose dans la première colonne d'un mini tableau Beabop ;
     - l'animation tourne en boucle.
3. **Proposition 2 : des demandes qualifiées, pas des clics**
   - Le parcours en 4 étapes :
     1. publicités Facebook et Instagram ciblées autour de chez vous ;
     2. formulaire court en plusieurs étapes : type de travaux, quantité, délai, propriétaire, code postal ;
     3. tri de la demande : zone, propriétaire, délai réaliste ;
     4. la demande arrive dans Beabop et vous rappelez.
   - **Animation 4** : une variante de l'animation 2.
     - À gauche, seulement « Facebook · Instagram » et « Votre site ».
     - Au centre, une étape « Tri » avec 3 pastilles qui s'allument une à une : « Dans votre zone », « Propriétaire », « Projet sous 3 mois ».
     - À droite, les demandes retenues arrivent dans Beabop sous forme de cartes.
     - En bas, une demande « Écartée · hors zone » s'efface en gris.
   - Précise en texte simple que **ce tri est fait par notre équipe**, au formulaire et au téléphone, et non par un logiciel automatique. Ne promets ni score ni SMS automatique.
4. **Comment on travaille**, en 4 étapes courtes :
   1. appel de découverte ;
   2. création du site ;
   3. lancement des publicités ;
   4. point chaque mois, avec ce qui a été demandé, rappelé et signé, suivi dans Beabop.
5. **Questions fréquentes**, 4 ou 5 au plus :
   - le site m'appartient-il ? oui ;
   - dois-je utiliser Beabop ? les demandes y arrivent, c'est l'intérêt de l'offre ;
   - qui paie la publicité ?
   - en combien de temps ?
   - que se passe-t-il si j'arrête ?
   - Si une réponse n'est pas dans le document de l'offre, écris « Nous en parlons à l'appel » plutôt que d'inventer.
6. **Formulaire « Être rappelé »** : le même composant que la démo, envoyé avec `type: "leads"`. Champs : nom, entreprise, téléphone, métier, zone, et un message facultatif. Ajoute la mention RGPD.

**Style** : même charte que la landing (logo, bleu outremer, Plus Jakarta Sans, fonds pastel, coins arrondis). Un peu plus d'énergie si tu veux, par exemple une section foncée pour l'animation 4, mais une page courte : 5 à 6 écrans au plus. Ajoute l'en-tête « Beabop Leads » (le logo suivi du mot « Leads » en texte 700) et un pied de page minimal.

---

## 5. Les 6 captures qui manquent

Garde les remplaçants que tu as prévus pour Chantiers et SAV (S10, S10b) et pour l'Assistant (S4).

Idriss déposera plus tard les fichiers, avec leurs noms exacts, dans `C:\Users\Idriss\Desktop\bepop\crm360\docs\landing\assets\captures\` :
- `chantier-planning-pc.png` ;
- `chantier-pv-mobile.png` ;
- `sav-fiche-pc.png` ;
- `sav-formulaire-mobile.png` ;
- `assistant-chat-mobile.png` ;
- `assistant-outils-pc.png`.

Il te suffira alors de les copier dans `public/assets/captures/` et de relancer `npm run build`. Écris cette étape dans le README de ton projet.

---

## Vérification avant de rendre

- `npm run build` réussit, sans erreur et sans avertissement nouveau.
- À 390 px et à 1 440 px, les animations 1 à 4 tournent sans saccade et se mettent en pause hors écran et au survol. En mode `prefers-reduced-motion`, l'état fixe est lisible.
- Le contrôle avec `grep` du § 1 ne renvoie rien.
- Le favicon et l'image de partage sont les nouveaux.
- `/leads` répond, porte `noindex`, et n'apparaît ni dans le sitemap ni dans un lien de la landing.
- Lighthouse mobile : Performance ≥ 90 et Accessibilité ≥ 95, sur `/` et sur `/leads`.
- **Rapport court** : ce qui a changé, où sont les animations, les captures d'écran de `/` et de `/leads` sur PC et sur mobile, et ce qui reste à faire.
