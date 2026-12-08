# Landing Bebop 360 : style et structure

> Partie « style et structure » du prompt de construction de la landing (Next.js). Écrite par l'archi UI/UX le 2026-12-08.
> **Référence d'identité : `DESIGN.md`** (racine de `crm360`, direction « Nuancier », D18). Ce fichier ne fait que l'**étendre** pour la landing : tout ce qui n'est pas écrit ici suit DESIGN.md. En cas d'écart, DESIGN.md gagne, sauf les exceptions marquées **[landing]** ci-dessous.
> Inspiration de structure : guest-suite.com (captures internes dans `docs/landing/assets/reference/`, **ne pas publier, ne pas copier**). Guest Suite est un concurrent cité dans `PRODUCT.md` : on reprend son ordre et son niveau de finition, jamais son texte, ses images, sa couleur ni ses effets signature.
> Contraintes de `PRODUCT.md` qui pèsent sur le design : **aucun témoignage, chiffre client, logo client ni partenaire n'existe** (n'en inventer aucun) ; **aucun prix validé** (aucun prix affiché comme définitif) ; nom « Bebop 360 » non définitif (une seule constante, jamais écrit en dur dans les composants).

---

## 1. Ce que guest-suite.com fait bien (et ce qu'on en fait)

Mesures relevées à 1 440 px (styles calculés, 2026-12-08) : page de 8 650 px, conteneur de **1 152 px**, h1 **60 px / 70 px, graisse 750, approche -1,8 px**, h2 38 px, h3 34 px, corps 16 / 24 px, boutons pilule de 44 px (14 px, 600) avec ombre colorée, fond général bleu très pâle `oklch(0.972 0.012 250)`, cartes blanches à rayon de 24 px environ.

| Élément | Chez eux | On garde | On fait autrement |
|---|---|---|---|
| Ordre | Héros, logos, outil gratuit, modules en onglets, « le système », ROI, preuves, intégrations, blog, presse, appel final, pied | Héros, puis **les modules un par un**, puis **le système** qui les relie, puis preuves, tarifs, FAQ, appel final | Pas de logos, de presse ni de blog : on n'en a pas. La preuve, c'est **l'appli elle-même**, montrée en vraies captures. |
| Héros | h1 de 3 lignes très gras, une phrase, 2 boutons (démo + vidéo d'1 min), grande vignette vidéo dessous | h1 court qui nomme la catégorie et l'acheteur, une phrase, **2 boutons au plus**, le produit visible dès le premier écran | Pas de vidéo au lancement, pas de nuage de requêtes qui défile. Le visuel du héros est **l'appli dans un cadre d'appareil**, pas une ambiance. |
| Captures produit | Fragments d'interface (cartes de stats, tableau) posés en vrac sur un panneau blanc | Une capture par section, toujours lisible, toujours **à côté du texte qui l'explique** | Un seul cadre par capture (navigateur ou téléphone), pas de fragments flottants, pas de pastilles « +46 % » collées dessus. |
| Modules | Bande d'onglets à icônes (Fiches, Avis, Réponses…) qui change la carte | Une bande qui nomme tous les modules en un coup d'œil | Des **liens d'ancre** vers chaque section, pas des onglets qui cachent le contenu. |
| Le système | Anneau « 78/100 » au centre, 6 bénéfices autour | Un schéma central qui montre que tout est relié | Un **fil des étapes** du métier (demande à avis), pas un score inventé. |
| Preuves | « +10 000 marques », « 4,7/5 sur Google », mur de logos | La place réservée aux preuves, juste avant les tarifs | **Rien d'inventé.** Section témoignages affichée seulement avec de vrais témoignages validés (voir S10). |
| Couleur | Rose framboise, dégradés rose-orangé, fond bleuté | Une couleur d'action forte et unique, un fond légèrement teinté | Notre bleu RAL 5017 en aplat, aucun dégradé, la coque bleu nuit pour les bandes sombres. |
| Typo | Bricolage Grotesque (titres), Inter Tight (texte) | Le contraste fort entre titres très grands et texte calme | **Archivo seule** (celle de l'appli), en 700 pour les titres. |
| Boutons | Pilules, flèche dans un rond blanc, ombre colorée | Un bouton principal évident, répété au même endroit | Rectangles à 2 px, sans ombre, icône Lucide. |
| Animations | Défilements en boucle (requêtes, logos), apparitions au défilement | Un héros qui entre une fois | Pas de boucle, pas d'apparition section par section (voir § 7). |
| Pied de page | 5 colonnes de liens, badges, nom géant en filigrane | Colonnes de liens courtes, mentions légales en bas | Pas de nom géant en filigrane (devenu un tic de template), pas de badge de certification qu'on n'a pas. |
| Mobile 390 px | Même ordre, une colonne, boutons pleine largeur, menu burger | Tout | Cibles de 44 px partout (chez eux, certains liens du pied en font moins). |

---

## 2. Principes de la page

1. **L'appli est le héros.** Chaque section montre un vrai écran de Bebop 360 (captures des maquettes ou de l'appli), dans un cadre d'appareil. Aucune illustration générique, aucun tableau de bord « type ».
2. **Le nuancier, en plus grand.** Même carton blanc, même encre, mêmes bordures de 1 px, mêmes coins de 2 px que l'appli. L'expression vient de la **taille** (titres jusqu'à 64 px), du **rythme** (bandes claires et bandes bleu nuit alternées) et des **carrés d'état RAL** utilisés pour ce qu'ils veulent dire.
3. **Une section, une idée, un écran.** À 1 440 × 900, chaque section tient en un écran (deux au plus pour le Showroom et les tarifs), son titre en haut, jamais le titre de la suivante visible en bas.
4. **On parle comme l'artisan.** Demandes, Affaires, Devis, Chantier, Réceptionné, Avis. Vouvoiement. Pas de « solution », « plateforme », « booster », « révolutionner ».
5. **Rien ne part sans vous.** La validation humaine (règle 6 de CLAUDE.md) est un argument visible : chaque fois que l'IA ou un automatisme apparaît, la mention « Vous validez » ou « Rien ne part sans votre validation. » l'accompagne.

---

## 3. Plan de la page

Ancres : `#accueil`, `#modules`, `#affaires`, `#devis`, `#showroom`, `#avis`, `#360`, `#terrain`, `#temoignages`, `#tarifs`, `#faq`, `#demo`.
Fonds : **C** = `--paper-tint` (fond de page), **B** = `--paper` (carton blanc), **N** = `--shell` (bleu nuit, texte blanc). Jamais deux bandes **N** côte à côte, jamais plus de deux **C** ou **B** de suite sans changement.

| # | Section | Fond | Hauteur à 1 440 × 900 | Capture(s) |
|---|---|---|---|---|
| S0 | Barre de navigation | B | 64 px collante | — |
| S1 | Héros | C | 1 écran | `pipeline-tableau-pc.png` + `a-faire-mobile.png` |
| S2 | Bande des modules | B | env. 240 px (rattachée au héros, bordure haute) | — (icônes Lucide) |
| S3 | Demandes et affaires | C | 1 écran | `demandes-liste-pc.png` + `fiche-affaire-mobile.png` |
| S4 | Devis | B | 1 écran | `devis-editeur-pc.png` + `devis-editeur-mobile.png` |
| S5 | Showroom IA (démo avant / après) | C | 1 à 2 écrans | `showroom-avant.jpg` + `showroom-resultat-*.jpg` + `showroom-resultat-mobile.png` |
| S6 | Avis Google | B | 1 écran | `avis-mes-avis-pc.png` + `avis-valider-mobile.png` |
| S7 | Le 360 + IA (schéma) | N | 1 écran | — (schéma en HTML) |
| S8 | Sur le chantier, au bureau | C | 1 écran | `terrain-chantier.jpg` + `a-faire-soleil-mobile.png` |
| S9 | Témoignages (conditionnelle) | B | 1 écran | portraits ou photos de chantier réels |
| S10 | Tarifs | C | 1 à 2 écrans | — |
| S11 | FAQ | B | 1 écran | — |
| S12 | Appel final (démo) | N | 1 écran au plus (env. 560 px) | — |
| S13 | Pied de page | C | à sa hauteur | — |

### S0. Barre de navigation
- **But :** se repérer et demander une démo à tout moment.
- **Contenu :** à gauche le nom « Bebop 360 » en texte (700, 20 px, encre, lien vers `#accueil`, 44 px de haut ; pas de logo image tant qu'il n'existe pas). Au centre (à partir de 1 280 px) : Fonctionnalités (`#modules`), Showroom IA, Tarifs, FAQ. À droite : « Se connecter » (bouton `ghost`, mène à `/connexion`), « Demander une démo » (principal, `#demo`).
- **Style :** fond `--paper`, filet bas 1 px `--line`, hauteur 64 px (56 px sous 768 px), `position: sticky; top: 0; z-index: 20`. Lien actif (section visible) : texte `--brand-text` 700 + soulignement 2 px décalé de 6 px. Pas d'ombre, pas de flou de fond.
- **Mobile :** nom + « Démo » (principal `sm`, 44 px) + bouton icône « Menu » 44 × 44 (`aria-expanded`, `aria-controls`). Le menu est un **Sheet** shadcn plein écran depuis le haut, sans animation d'ouverture (règle des menus de DESIGN.md) : entrées de 56 px, texte 600 20 px, « Demander une démo » pleine largeur en bas, Échap et « Fermer » rendent le focus au bouton.

### S1. Héros
- **But :** en 5 secondes, comprendre « le logiciel des artisans du bâtiment, de la demande à l'avis Google, fait pour le téléphone » et voir l'appli.
- **Contenu :** h1 (2 à 3 lignes à 1 440, 11 à 13 mots au plus ; exemple de ton : « Vos demandes deviennent des chantiers signés, puis des avis Google. ») ; une phrase en `lead` (exemple : « Un seul outil pour les artisans du bâtiment : demandes, devis, chantiers et avis, sur votre téléphone comme au bureau. ») ; **un fait dur** sur une ligne, avec carré d'état « À valider » (aplat `--brand`, anneau intérieur blanc) : « Rien ne part chez vos clients sans votre validation. » ; boutons « Demander une démo » (principal `lg`, 56 px) et « Voir l'appli » (outline `lg`, ancre `#modules`).
- **Visuel :** **cadre navigateur** avec `pipeline-tableau-pc.png` (kanban des Affaires) et, posé devant en bas à gauche, **cadre téléphone** avec `a-faire-mobile.png` (écran À faire). Les deux captures montrent la même entreprise fictive (Roca Habitat) et les mêmes clients : on doit reconnaître « Bonnet · Clapiers » sur les deux.
- **Pas de** vidéo, de badge « Nouveau », de note étoilée ni de chiffre d'utilisateurs.

### S2. Bande des modules
- **But :** donner la carte de l'offre en un coup d'œil, comme un nuancier ouvert.
- **Contenu :** titre h2 court (exemple : « Quatre modules, un seul fil »), puis 4 **pastilles de module** (composant § 5.4) : Demandes et affaires, Devis, Showroom IA, Avis Google. Chacune : icône Lucide (`inbox`, `file-text`, `house` ou `scan-eye`, `star`), nom en 700, une ligne de bénéfice en meta, lien vers sa section. Une 5e pastille, plus large, en fond `--accent` bordé `--brand` : « Le 360 : tout s'enchaîne » vers `#360`.
- **Règle :** modules livrés seulement (Pipeline, Devis, Avis, Showroom). Chantier et SAV, facturation, pilotage : **absents** tant qu'ils ne sont pas livrés (DESIGN.md : jamais de fonction qui n'existe pas, pas de « bientôt »).

### S3. Demandes et affaires (`#affaires`)
- **But :** montrer qu'aucune demande ne se perd et qu'on sait quoi faire maintenant.
- **Contenu :** h2, phrase, liste de 3 faits courts (icône Lucide 20 px + texte 600 + une ligne meta) : demandes de toutes les sources au même endroit (formulaires, Facebook et Instagram, fiche Google, e-mails) ; une étape écrite en toutes lettres pour chaque affaire ; la prochaine action datée sur chaque carte. Lien texte « Voir le pipeline en détail » seulement si une page existe ; sinon rien.
- **Visuel :** cadre navigateur `demandes-liste-pc.png` + cadre téléphone `fiche-affaire-mobile.png` (fiche d'une visite technique, boutons Appeler, SMS, Itinéraire visibles).
- **Mise en page :** texte à gauche, visuel à droite.

### S4. Devis (`#devis`)
- **But :** montrer qu'on chiffre vite, au doigt sur chantier ou au clavier au bureau.
- **Contenu :** h2, phrase, 3 faits : lignes de devis en cartes au doigt et en tableau au clavier ; TVA par taux calculée (5,5 %, 10 %, 20 %) ; PDF propre au logo de l'artisan. Petit encart « Raccourcis clavier » avec 3 touches en `kbd` (Tab, Entrée, Ctrl + D) visible à partir de 1 280 px seulement : il parle au bureau.
- **Visuel :** cadre navigateur `devis-editeur-pc.png` + cadre téléphone `devis-editeur-mobile.png`.
- **Mise en page :** **inversée** (visuel à gauche, texte à droite).

### S5. Showroom IA (`#showroom`)
- **But :** le moment « waouh » de la page : le client voit sa façade avec les nouvelles menuiseries.
- **Contenu :** h2 (exemple : « Montrez à votre client sa maison avec ses nouvelles fenêtres »), phrase, **comparateur avant / après interactif** (§ 5.7) avec un **sélecteur de teintes** en carrés RAL (Blanc 9016, Gris anthracite 7016, Chêne doré) qui change l'image « Après ». Trois étapes numérotées sous le titre : 1 « Photo de la façade », 2 « Produit et teinte », 3 « Le visuel, à envoyer ou à montrer ». Mention obligatoire **sur l'image** (bande) et **sous le comparateur** : « Visuel indicatif généré par IA, non contractuel. »
- **Visuel :** `showroom-avant.jpg` et 3 `showroom-resultat-<teinte>.jpg` pré-générés (aucun appel IA depuis la landing) ; sur PC, cadre téléphone `showroom-resultat-mobile.png` à droite (« ce que voit votre client »).
- **Mise en page :** pleine largeur du conteneur, comparateur en 7 colonnes, texte et teintes en 5.

### S6. Avis Google (`#avis`)
- **But :** chaque chantier réceptionné rapporte un avis, sans y penser.
- **Contenu :** h2, phrase, 3 faits : la demande d'avis se prépare à la réception du chantier ; vous la relisez avant l'envoi ; une réponse est proposée pour chaque avis, publiée seulement après votre accord. Bloc « À valider » repris du module avis de DESIGN.md (fond `--accent`, bordure `--brand`, « Rien ne part sans votre validation. ») en HTML réel à côté de la capture, pas dans l'image.
- **Visuel :** cadre navigateur `avis-mes-avis-pc.png` + cadre téléphone `avis-valider-mobile.png`.
- **Mise en page :** texte à gauche, visuel à droite. Pas de logo Google dessiné ; le mot « Google » écrit suffit.

### S7. Le 360 + IA (`#360`)
- **But :** dire ce que personne d'autre ne fait : les logiciels de devis gèrent la gestion, les outils d'avis la visibilité, **Bebop 360 relie les deux parce qu'il sait quand le chantier se termine**.
- **Contenu :** h2 (exemple : « Une action, la suite se fait seule »), une phrase, puis le **fil des étapes** (§ 5.6) : Demande reçue, Visite technique, Visuel Showroom, Devis envoyé, Signé, Chantier, Réceptionné, Avis demandé. Sous trois étapes, une **puce IA** : « L'IA prépare le visuel », « L'IA propose la réponse à l'avis », « La demande d'avis se prépare seule », toujours suivie de « Vous validez ». En dessous, une ligne en `shell-muted-foreground` : « Chaque étape faite prépare la suivante, sans rien ressaisir. »
- **Visuel :** aucun écran ; le schéma est en HTML et CSS (pas d'image, pas de SVG lourd).
- **Fond :** `--shell`, texte blanc : c'est la bande sombre qui casse le rythme au milieu de la page.

### S8. Sur le chantier, au bureau (`#terrain`)
- **But :** rassurer le patron qui travaille dehors : l'appli tient au soleil, avec des gants, avec peu de réseau.
- **Contenu :** h2, 4 faits en grille (icône + titre 700 + une ligne) : « Lisible en plein soleil » (contrastes élevés), « Des boutons pour les gros doigts » (48 px), « Peu de réseau ? Vos photos partent dès qu'il revient », « Au bureau, le tableau complet au clavier ». Uniquement des faits vrais aujourd'hui (DESIGN.md, D38) : pas de « fonctionne hors ligne ».
- **Visuel :** `terrain-chantier.jpg` (photo réelle d'un chantier ou d'une camionnette, sous licence, **sans** visage présenté comme un client) en 4:5 à gauche ; `a-faire-soleil-mobile.png` dans un cadre téléphone posé sur la photo, débordant de 48 px vers la droite.

### S9. Témoignages (`#temoignages`) : section conditionnelle
- **But :** la preuve par les pairs.
- **Règle :** **rendue seulement si au moins un témoignage réel, signé et validé par Idriss existe** dans le fichier de données. Zéro témoignage : la section n'existe pas (pas de « bientôt », pas de place vide, pas de faux avis). Le client test (Les Fenêtres du Midi) n'apparaît qu'avec son accord écrit pour la publication.
- **Contenu :** 1 à 3 cartes (§ 5.8). Un seul témoignage : carte large, citation en `h3` 24 px. Pas de carrousel.

### S10. Tarifs (`#tarifs`)
- **But :** montrer comment on paie (une base + des modules à activer), sans afficher de prix non validé.
- **Contenu :** h2, phrase « Vous activez seulement les modules dont vous avez besoin. », **tableau des modules** (§ 5.9) : une ligne par module livré, ce qu'il contient en meta, colonne prix. Tant que le prix d'un module vaut `null` dans les données, la cellule affiche « Tarif communiqué à la démo » en `ink-2`. Sous le tableau : bouton principal « Demander une démo ». Rien sur l'essai gratuit, l'engagement ou la remise tant qu'Idriss ne l'a pas validé.

### S11. FAQ (`#faq`)
- **But :** lever les freins avant la démo.
- **Contenu :** 6 à 8 questions dans un **Accordion** shadcn (§ 5.10). Sujets à faire valider par le BA : la validation avant envoi, les données de l'entreprise (qui les voit), le téléphone et l'ordinateur, le réseau faible, les modules à la carte, les visuels IA non contractuels, la démo. Aucune réponse ne promet une fonction non livrée.
- **Mise en page :** 1 280 px et plus : titre et phrase « Une autre question ? » + lien de contact en 4 colonnes à gauche, accordéon en 8 colonnes à droite.

### S12. Appel final (`#demo`)
- **But :** une seule action, demander une démo.
- **Contenu :** h2 en `display` blanc (exemple : « Voyons vos chantiers ensemble »), une phrase, bouton principal **inversé** (fond `--paper`, texte `--brand-text`, 56 px) « Demander une démo », et sous le bouton en meta `shell-muted-foreground` : « 30 minutes en visio, sur vos vrais dossiers. » (durée à valider). Si un formulaire est utilisé : 4 champs au plus (Nom, Entreprise, Téléphone, Métier), règles des formulaires de DESIGN.md (libellés visibles, erreurs sous le champ, `noValidate`), sur fond `--paper` dans une carte de 448 px.
- **Fond :** `--shell`.

### S13. Pied de page
- **Contenu :** nom « Bebop 360 » + une phrase ; 3 colonnes de liens : Produit (les 4 modules, Tarifs, FAQ), Entreprise (Contact, Se connecter), Légal (Mentions légales, Confidentialité, Conditions d'utilisation, Cookies si des cookies existent) ; bouton de langue (globe + « English » avec `lang="en"`) ; ligne de bas : « © 2026 Bebop 360 » à gauche. Crédits photo éventuels sur **une** ligne, en meta.
- **Style :** fond `--paper-tint`, filet haut 1 px `--line`, liens meta 600 `ink-2`, 44 px de haut chacun, soulignement au survol.

---

## 4. Jetons

### 4.1 Couleurs (reprises de DESIGN.md, marque par défaut figée)
La landing utilise **la marque par défaut seulement** (bleu RAL 5017). Elle ne lit ni ne pose jamais la marque d'une entreprise.

| Jeton | Valeur | Usage sur la landing |
|---|---|---|
| `--paper-tint` | `#f4f4f0` | Fond de page, bandes **C** |
| `--paper` | `#ffffff` | Barre de navigation, bandes **B**, cartes, cadres d'appareil (intérieur) |
| `--ink` | `#15181a` | Titres, texte principal, contour des cadres d'appareil, focus des cartes |
| `--ink-2` | `#42484d` | Phrases d'accompagnement, meta, liens du pied (9,3:1 sur blanc) |
| `--line` | `#b9bebb` | Filets, bordures des cartes et des pastilles |
| `--line-strong` | `#7c827f` | Contour des boutons outline, des champs, pointillés |
| `--muted` | `#ecede9` | Survol des lignes, fond des badges, encart `kbd` |
| `--brand` | `#005387` | Bouton principal, carré « À valider », curseur du comparateur, soulignement du lien actif |
| `--brand-text` | `#005387` | Liens, entrée active de la navigation, anneau de focus (8,1:1) |
| `--primary-hover` | `#00406a` | Survol du bouton principal |
| `--accent` | `#e9eff4` | Pastille « Le 360 », bloc « À valider », teinte choisie |
| `--shell` | `#002b4d` | Bandes **N** (S7, S12), barre du navigateur dessiné |
| `--shell-active` | `#134367` | Survol dans les bandes **N**, segments du fil des étapes |
| `--shell-border` | `#466784` | Filets dans les bandes **N** |
| `--shell-muted-foreground` | `#c8daeb` | Texte secondaire sur **N** (10:1) |
| `--success` / `--success-text` | `#008351` / `#006b42` | Carré « Fait » du fil des étapes, coches des faits |
| `--warning` | `#de5307` | Carré « Décalé » s'il apparaît dans une capture expliquée, jamais en texte |
| `--destructive` | `#c1121c` | Erreurs de formulaire seulement |

**Règle du nuancier sur la landing :** un carré de couleur d'état n'apparaît que pour dire son état (« À valider », « Fait »), toujours avec son libellé écrit. Pas de carré rouge, orange ou vert décoratif. Les 4 modules n'ont **pas** chacun leur couleur.

### 4.2 Typographie **[landing]**
Archivo seule, fichiers déjà livrés : `frontend/src/app/fonts/archivo-latin.woff2` (préchargé) et `archivo-latin-ext.woff2` (`preload: false`), deux déclarations `next/font/local`, `weight: "400 700"`, `display: "swap"` (DESIGN.md, Typography). **Graisses 400, 600, 700 seulement**, même pour les très grands titres (la police monte à 900, on ne s'en sert pas).

Échelle par paliers (pas de taille fluide `clamp`, comme l'appli) :

| Rôle | < 768 px | 768 à 1 279 px | ≥ 1 280 px | Graisse | Interlignage | Approche | Usage |
|---|---|---|---|---|---|---|---|
| `display` | 36 px (2,25 rem) | 48 px (3 rem) | 64 px (4 rem) | 700 | 1.05 | -0.02em | h1 du héros, h2 de l'appel final |
| `h2` | 28 px (1,75 rem) | 36 px (2,25 rem) | 44 px (2,75 rem) | 700 | 1.1 | -0.015em | Titre de section |
| `h3` | 20 px (1,25 rem) | 22 px (1,375 rem) | 24 px (1,5 rem) | 700 | 1.2 | -0.01em | Titre de pastille, de fait, de carte, citation |
| `lead` | 18 px (1,125 rem) | 20 px (1,25 rem) | 20 px | 400 | 1.45 | 0 | Phrase sous un h1 ou un h2, en `ink-2` |
| `body` | 16 px | 16 px | 17 px (1,0625 rem) | 400 | 1.5 | 0 | Texte courant, réponses de la FAQ |
| `label` | 16 px | 16 px | 16 px | 600 | 1.3 | 0 | Boutons, entrées de navigation, titres de faits |
| `meta` | 14 px | 14 px | 14 px | 400 ou 600 | 1.4 | 0 | Lignes secondaires, pied, mentions |

- `text-wrap: balance` sur `display`, `h2`, `h3` ; `text-wrap: pretty` sur `lead` et `body`.
- Largeur de ligne : `display` 14 ch au plus, `h2` 20 ch, `lead` 52 ch, `body` 62 ch.
- Chiffres tabulaires sur tout montant, taux ou durée (`font-variant-numeric: tabular-nums`).
- **Glyphes absents d'Archivo livrée :** « → », « ≈ », « ✓ », « ★ » et l'espace fine U+202F. Flèches, coches et étoiles = icônes Lucide ; montants avec U+00A0 (« 13 400 € ») ; U+00A0 avant « ? », « ! », « : », « ; » et dans « ».
- Aucun surtitre en capitales au-dessus des titres, aucun texte en capitales, aucun mot du titre surligné dans une autre couleur ni dans un bloc de fond.

### 4.3 Grille et espacements **[landing]**
- **Conteneur :** 72 rem (1 152 px) de contenu. Bords égaux partout : `padding-inline: max(var(--page-pad), calc((100% - 72rem) / 2))` sur chaque section, la barre et le pied (même règle que la page du client du Showroom).
- `--page-pad` : 16 px (< 768), 24 px (768 à 1 279), 32 px (≥ 1 280).
- **Colonnes :** 4 (< 768, écart 16 px), 8 (768 à 1 279, écart 24 px), 12 (≥ 1 280, écart 32 px).
- **Rangées alternées (S3, S4, S6) à 1 280 px :** texte sur les colonnes 1 à 5, visuel sur 7 à 12 (une colonne vide entre les deux) ; inversé : visuel 1 à 6, texte 8 à 12. Texte centré verticalement sur le visuel.
- **Espace vertical des sections** `--section-y` : 64 px (< 768), 96 px (768 à 1 279), 112 px (≥ 1 280). Au-dessus du héros : 48 / 64 / 80 px sous la barre.
- **Échelle interne** (celle de DESIGN.md, Tailwind 4 px) : titre de section vers `lead` 16 px ; `lead` vers contenu 32 px ; entre faits 24 px ; entre texte et boutons 32 px ; entre deux boutons 12 px ; padding des cartes 24 px (16 px sous 768) ; entre cartes 16 px (24 px à 1 280).

### 4.4 Rayons
- **2 px partout** (`--radius`) : boutons, cartes, pastilles, champs, accordéon, badges, carrés des teintes, cadre navigateur. Aucune pilule.
- **0 px** : carrés d'état (12 px) et cases du fil des étapes (18 px).
- **Exception [landing] : le cadre téléphone** représente un objet réel : coque 40 px de rayon extérieur, écran 30 px. C'est le seul arrondi de la page.

### 4.5 Ombres **[landing]**
- Au repos, rien n'a d'ombre (règle du carton à plat), **sauf les cadres d'appareil**, qui sont des objets posés sur la page : `--shadow-device: 0 24px 48px -24px rgb(21 24 26 / 0.28), 0 2px 6px rgb(21 24 26 / 0.08)`.
- Le Sheet du menu mobile et les éventuels menus gardent `--shadow-overlay` (`0 8px 24px rgb(21 24 26 / 0.14)`).
- Aucune ombre colorée, aucune lueur, aucun flou de fond.

### 4.6 Bordures et fonds
- 1 px `--line` pour les cartes et les pastilles ; 1 px `--ink` pour les cadres d'appareil ; 2 px `--ink` sous le titre des colonnes du tableau des tarifs.
- Fonds en **aplats** uniquement. Aucun dégradé, aucun motif de points ou de grille, aucun grain. Seule exception technique : le masque de fondu de 48 px sur le bord d'un conteneur qui défile (bande des modules sur mobile).

---

## 5. Composants

Base : shadcn/ui (style `base-nova` du projet) via son MCP, comme l'appli. Pas d'autre librairie de composants. Icônes Lucide, trait 2 px, 20 px (24 px dans les pastilles de module).

### 5.1 Boutons
| Variante | Fond | Texte | Bordure | Hauteur | Survol | Usage |
|---|---|---|---|---|---|---|
| Principal `lg` | `--brand` | blanc, 600 16 px | aucune | 56 px, padding 24 px | `--primary-hover` | « Demander une démo » (héros, tarifs) |
| Principal | `--brand` | blanc | aucune | 48 px, padding 16 px | `--primary-hover` | Formulaire, menu mobile |
| Principal `sm` | `--brand` | blanc, meta 600 | aucune | 44 px, padding 12 px | `--primary-hover` | Barre de navigation |
| Outline `lg` | `--paper` | encre | 1 px `--line-strong` | 56 px | fond `--muted`, bordure encre | « Voir l'appli » |
| Inversé `lg` (sur **N**) | `--paper` | `--brand-text` 600 | aucune | 56 px | fond `--accent` | Appel final |
| Ghost | transparent | encre | aucune | 44 px | fond `--muted` | « Se connecter » |
| Lien | — | `--brand-text` 600, souligné 1 px décalé 3 px | — | 44 px de cible | soulignement 2 px | Liens dans le texte |

- Icône à **droite** pour aller plus loin (`arrow-right` 20 px), à **gauche** pour une action (`calendar`, `play`). L'icône glisse de 2 px vers la droite au survol (§ 7).
- Appui : décalage de 1 px vers le bas. Focus : contour plein 3 px `--brand-text` décalé de 2 px (blanc sur **N**).
- Deux boutons côte à côte au plus. Sous 768 px : empilés, pleine largeur, le principal en premier.

### 5.2 Barre de navigation
Voir S0. Entrées texte 600 16 px, 44 px de haut, padding 12 px, écart 4 px. Le « Menu » mobile ouvre un **Sheet**.

### 5.3 Cadres d'appareil (composant maison `DeviceFrame`)
Les captures ne sont jamais posées nues : toujours dans un cadre, toujours avec un vrai `alt`.

**Navigateur (`variant="browser"`)**
- Boîte `--paper`, bordure 1 px `--ink`, rayon 2 px, ombre `--shadow-device`.
- Barre du haut de 32 px (28 px sous 768) en `--shell` : 3 carrés de 8 px à gauche en `--shell-border` (pas les ronds rouge-jaune-vert de macOS), champ d'adresse centré de 40 % de large, fond `--shell-active`, texte meta `--shell-muted-foreground` « app.bebop360.fr » (adresse à confirmer).
- Image au ratio **16:10** (capture 1 440 × 900), `object-fit: cover; object-position: top left`. Jamais déformée, jamais floue : fichier en 2 880 × 1 800.

**Téléphone (`variant="phone"`)**
- Coque `--ink`, 10 px d'épaisseur, rayon 40 px ; écran rayon 30 px ; encoche : pilule `--ink` de 30 % de large et 22 px de haut centrée en haut (dessinée en CSS, seul élément arrondi en pilule autorisé, c'est l'objet).
- Écran au ratio **390:844**, image 780 × 1 688.
- Largeur : 240 px (< 768), 260 px (768 à 1 279), 280 px (≥ 1 280).
- Ombre `--shadow-device`.

**Composition « navigateur + téléphone »** (S1, S3, S4, S6) :
- ≥ 1 280 px : le navigateur occupe sa colonne ; le téléphone se pose devant, en bas à gauche, décalé de -48 px vers la gauche et de +64 px vers le bas, sans sortir du conteneur (le décalage se prend sur la colonne vide de la grille).
- 768 à 1 279 px : navigateur pleine largeur, téléphone en bas à droite, débordant de 48 px sous le navigateur.
- < 768 px : **téléphone seul**, centré (la capture PC serait illisible à 358 px). Art direction avec `<picture>` et `getImageProps()` de `next/image`, jamais deux images chargées en même temps.

### 5.4 Pastille de module (`ModuleSwatch`)
Lien entier construit comme une **Card**, façon échantillon de nuancier :
- Fond `--paper`, bordure 1 px `--line`, rayon 2 px, padding 20 px, hauteur 168 px au moins.
- En haut : carré de 40 px fond `--accent`, icône Lucide 24 px trait `--brand-text`. Dessous : nom du module en `h3`, une ligne en meta `ink-2` (exemple : « Aucune demande perdue, la prochaine action sur chaque carte »). En bas à droite : icône `arrow-down-right` 20 px `ink-2`.
- Survol : bordure `--ink`, icône flèche en `--brand-text`. Focus : contour 3 px sur toute la pastille.
- Variante « Le 360 » : fond `--accent`, bordure `--brand`, icône en aplat `--brand` / blanc.
- Grille : ≥ 1 280 px, 5 colonnes égales sur une rangée ; 768 à 1 279 px, 2 × 2 + « Le 360 » pleine largeur ; < 768 px, une rangée défilante avec `scroll-snap` (pastilles de 240 px, la 2e visible à moitié pour inviter à glisser, fondu de bord 48 px), **dans son propre conteneur** (la page ne défile jamais en largeur).

### 5.5 Rangée « texte + capture » (`FeatureRow`)
- h2, `lead`, liste de 3 faits (`<ul>`, pas de cartes) : icône Lucide 20 px dans un carré de 36 px fond `--accent` | titre `label` 600 | ligne meta `ink-2`. Écart de 24 px entre faits, filet `--line` entre eux sous 768 px seulement.
- Visuel : composition navigateur + téléphone (§ 5.3).
- Prop `reverse` pour inverser l'ordre à partir de 1 280 px. Sous 1 280 px, **toujours** texte d'abord, visuel ensuite.

### 5.6 Fil des étapes « 360 + IA » (`ChainSchema`)
Le schéma de S7, en HTML et CSS, liste ordonnée `<ol>` (lue dans l'ordre par un lecteur d'écran) :
- **Étape :** case carrée de 18 px à coins vifs (case de tâche de DESIGN.md), contour 2 px blanc ; libellé en `label` 600 blanc dessous ; numéro en meta `shell-muted-foreground` (« 1 »).
- **État final (après l'entrée animée ou sous mouvement réduit) :** les 7 premières cases en aplat `--success` avec arête foncée (« Fait ») ; la dernière, « Avis demandé », en carré « À valider » (`--brand` avec anneau intérieur blanc de 2 px). Légende sous le fil : deux carrés + « Fait » et « À valider par vous ».
- **Liaison :** trait horizontal de 2 px `--shell-border` entre les cases (vertical sous 768 px), avec une icône `chevron-right` 16 px `--shell-muted-foreground` à mi-chemin. Pas de caractère « → ».
- **Puce IA :** sous les étapes concernées, rectangle bordé 1 px `--shell-border`, rayon 2 px, padding 6 × 10 px, icône `sparkles` 16 px + texte meta 600 blanc (« L'IA propose la réponse ») puis, sur la ligne suivante, « Vous validez » en meta 400 `--shell-muted-foreground`. Jamais de violet ni de dégradé pour l'IA.
- **Mise en page :** ≥ 1 280 px, 8 étapes sur une ligne (colonnes égales) ; 768 à 1 279 px, 2 lignes de 4 ; < 768 px, frise verticale à gauche (case, trait, libellé à droite, puce IA sous le libellé), lignes de 56 px au moins.

### 5.7 Comparateur avant / après du Showroom (`ShowroomCompare`)
Repris de la page du client du Showroom (`specs/004-showroom/ecrans.md`, `revues/taste-vitrine.md` points 16, 17, 25), en version vitrine :
- **Cadre** au ratio réel du visuel (3:2 par défaut), bordure 1 px `--ink`, rayon 2 px, **sans** ombre (ce n'est pas un appareil).
- Deux couches empilées : « Avant » dessous, « Après » dessus découpée par `clip-path: inset(0 0 0 var(--pos))`. Visuel « Après » jamais recadré (`object-fit: contain` ou ratio exact).
- **Curseur :** `input type="range"` natif, invisible, posé sur toute l'image (min 0, max 100, pas de 5), `aria-label` « Comparer avant et après », `aria-valuetext` « Après visible à 60 % ». Trait vertical 2 px blanc avec arête 1 px `--ink` ; poignée carrée de 44 × 44 px fond `--paper`, bordure 1 px `--ink`, icône `move-horizontal` 20 px. Survol de la poignée : fond `--muted`. Focus clavier : contour 3 px `--brand-text` autour de la poignée. Flèches gauche et droite, Début, Fin.
- **Étiquettes** « Avant » et « Après » : badges carton bordés 1 px `--ink`, 600 meta, 32 px de haut, aux coins hauts, sous la bande.
- **Bande de mention** par-dessus les deux couches, en bas : 8 % de la hauteur (24 px au moins), fond `rgb(21 24 26 / 0.82)`, texte blanc 600 meta centré « Visuel indicatif généré par IA, non contractuel », `aria-hidden` (la mention est écrite sous le comparateur).
- **Teintes :** `ToggleGroup` shadcn à choix unique (`aria-pressed`) de 3 carrés : chaque carré de 44 × 44 px rempli de la teinte (Blanc 9016 `#f1f0ea`, Gris anthracite 7016 `#383e42`, Chêne doré en photo de texture 88 × 88), bordure 1 px `--line-strong`, rayon 2 px, nom de la teinte écrit dessous en meta 600 (la couleur seule ne suffit jamais). Choisie : bordure 2 px `--ink` + fond `--accent` autour, coche Lucide 16 px. Changer de teinte remplace l'image « Après » et garde la position du curseur ; annonce `aria-live="polite"` « Gris anthracite affiché ».
- **Mobile :** comparateur pleine largeur du conteneur, teintes en ligne dessous, cadre téléphone masqué.

### 5.8 Carte de témoignage (`TestimonialCard`)
- **Card** `--paper`, bordure 1 px `--line`, padding 24 px (32 px à 1 280). Pas de guillemet géant décoratif.
- Citation entre « » en `h3` 400 (un seul passage en 700 au plus, s'il est dans le texte original), 4 lignes au plus.
- Pied de carte sous un filet : photo réelle carrée 48 px (rayon 2 px, jamais ronde, jamais une photo de banque d'images), nom en 700, métier et commune en meta `ink-2`. Note en étoiles seulement si elle vient d'un vrai avis Google lié (icônes `star` Lucide pleines en encre).
- Données dans un seul fichier (`testimonials.ts`) : nom, métier, commune, citation, photo, date d'accord. Liste vide = section non rendue.

### 5.9 Tableau des tarifs (`PricingTable`)
- ≥ 768 px : **Table** shadcn dans une **Card** : colonnes Module (nom en 700 + ce qu'il contient en meta) | Pour qui (meta) | Prix (aligné à droite, tabulaire). Lignes de 64 px au moins, filets `--line`, filet 2 px `--ink` sous l'en-tête. Ligne « Base » en tête (fond `--accent`) si le modèle de prix en a une (à confirmer).
- < 768 px : liste de cartes, une par module : nom, contenu, prix sous un filet.
- Prix : format français, chiffres tabulaires, U+00A0 entre les milliers et avant « € », « HT par mois » en meta sous le montant. Valeur `null` : « Tarif communiqué à la démo » en meta 600 `ink-2`, jamais « 0 € », jamais « dès … » inventé.
- Pas de colonne « recommandée » mise en avant, pas de badge « Populaire ».

### 5.10 FAQ
- **Accordion** shadcn, ouverture multiple autorisée, dans un conteneur bordé 1 px `--line`.
- Question : bouton pleine largeur de 64 px au moins (56 px sous 768), `label` 600 18 px, chevron 20 px à droite qui pivote de 180° (160 ms). Survol : fond `--muted`.
- Réponse : `body` 400 `ink-2`, padding 0 24 px 24 px, 62 ch au plus.
- Données structurées `FAQPage` en JSON-LD générées depuis les mêmes textes.

### 5.11 Appel final et pied
Voir S12 et S13. L'appel final est une bande pleine largeur `--shell` (pas une carte arrondie flottante comme chez Guest Suite), contenu centré sur 8 colonnes, `display` blanc, bouton inversé.

### 5.12 Carré d'état (réutilisé de l'appli)
Carré de 12 px, coins à 0, aplat de la couleur, arête 1 px `color-mix(in oklch, couleur, var(--ink) 30%)`, libellé 600 à 8 px. Variantes utilisées : `validate` (`--brand` + anneau blanc 2 px) et `ok` (`--success`). Sur **N**, anneau et libellé en blanc.

---

## 6. Responsive (mobile d'abord)

Écrire les styles pour 360 à 767 px, puis ajouter à 768 px (`md:`) et à 1 280 px (`xl:` **sur la landing seulement** ; l'appli n'utilise pas `xl:`). Tester à 320, 390, 768, 1 024, 1 280 et 1 440 px.

| Élément | < 768 px (base) | À partir de 768 px | À partir de 1 280 px |
|---|---|---|---|
| Barre | 56 px ; nom + « Démo » + Menu | 64 px ; nom + « Se connecter » + « Demander une démo » + Menu | Liens centraux visibles, plus de Menu |
| Héros | Une colonne : h1 36 px, `lead`, fait, 2 boutons empilés pleine largeur, puis téléphone seul (240 px) coupé par le bas de la section (bord net, pas de fondu) | h1 48 px, boutons côte à côte, navigateur pleine largeur sous le texte + téléphone en bas à droite | 2 colonnes : texte sur 5 colonnes, visuel sur 7 ; h1 64 px ; hauteur `min(100svh - 64px, 900px)`, 640 px au moins |
| Bande des modules | Rangée défilante, pastilles de 240 px | Grille 2 × 2 + « Le 360 » pleine largeur | 5 colonnes sur une ligne |
| Rangées S3, S4, S6 | Texte puis téléphone seul (260 px), centré | Texte puis navigateur + téléphone | Texte et visuel côte à côte, alternés |
| Showroom | Comparateur pleine largeur, teintes dessous, étapes en liste | Idem, étapes sur une ligne | Comparateur 7 colonnes + texte et teintes 5 colonnes + cadre téléphone |
| Fil 360 | Vertical | 2 lignes de 4 | 1 ligne de 8 |
| Terrain | Photo 4:5 pleine largeur, téléphone dessous, faits en 1 colonne | Photo et faits côte à côte (4 + 4 colonnes), faits en 1 colonne | Photo 5 colonnes + téléphone posé dessus, faits en 2 × 2 sur 6 colonnes |
| Témoignages | 1 colonne | 2 colonnes (3e dessous) | 3 colonnes |
| Tarifs | Cartes | Tableau | Tableau sur 10 colonnes centrées |
| FAQ | Titre puis accordéon | Idem | Titre 4 colonnes, accordéon 8 |
| Appel final | Bouton pleine largeur | Bouton à sa largeur, centré | Idem, `display` 64 px |
| Pied | Colonnes empilées | 3 colonnes | Nom + phrase sur 4 colonnes, liens sur 8 |

- **Écran tactile :** cibles de 44 px et corps 16 px quelle que soit la largeur (règle du tactile de DESIGN.md). Sur la landing, la densité ne baisse jamais à la souris : boutons de 44 à 56 px partout (même choix que la page du client du Showroom).
- **Aucun défilement horizontal de la page** à 320 px. Les conteneurs qui défilent (bande des modules) le font seuls.
- Zones de sécurité : `padding-bottom: env(safe-area-inset-bottom)` dans le Sheet du menu.

---

## 7. Animations (Motion)

Bibliothèque `motion` (déjà dans `frontend/package.json`), via `LazyMotion` + `domAnimation` et les composants `m.*`, chargés seulement dans les composants qui animent (`"use client"` limité à eux). Courbe par défaut `cubic-bezier(0.16, 1, 0.3, 1)` (`--ease-out-expo`).

**Autorisé (et rien d'autre) :**

| Quoi | Comment | Durée | Pourquoi |
|---|---|---|---|
| Entrée du héros, une fois au chargement | Texte : opacité 0 à 1 + translation Y 12 px à 0, h1 puis `lead` puis boutons, décalage de 60 ms. Visuel : navigateur puis téléphone, translation Y 24 px, départ à 200 ms | 480 ms | Mettre l'œil sur le titre puis sur l'appli |
| Fil des étapes (S7), une fois quand il entre à l'écran (`whileInView`, `once: true`, `amount: 0.5`) | Les cases se remplissent l'une après l'autre (contour vers aplat `--success`), le trait de liaison se dessine (`scaleX` 0 à 1), la dernière prend l'état « À valider » | 120 ms par étape, total environ 1 s | Montrer que chaque étape prépare la suivante : c'est le message |
| Comparateur (S5), une fois quand il entre à l'écran | Le curseur glisse de 50 % à 35 %, puis revient à 50 % ; s'arrête dès que la personne touche ou tape une touche | 1 200 ms | Montrer que l'image se manipule |
| Boutons | Fond et bordure 160 ms ; flèche droite +2 px au survol ; appui -1 px | 160 ms | Répondre au pointeur |
| Pastilles de module, liens | Bordure vers `--ink` ; soulignement de 1 à 2 px | 160 ms | Répondre au pointeur |
| Accordéon | Chevron 180° ; hauteur de la réponse (`height: auto` de Motion) | 200 ms | Voir où apparaît la réponse |
| Ancres | `scroll-behavior: smooth` sur `html`, `scroll-margin-top: 80px` sur les sections | navigateur | Ne pas perdre le fil en sautant |

**Interdit :** apparition des sections ou des cartes au défilement, parallaxe, défilement en boucle (logos, requêtes), compteurs qui montent, carrousels, onglets qui tournent seuls, inclinaison 3D au survol, captures qui zooment, curseur personnalisé, animation d'ouverture du menu.

**`prefers-reduced-motion: reduce`** (via `useReducedMotion()` de Motion **et** le bloc CSS de DESIGN.md) : tout est affiché dans son état final dès le premier rendu (fil des étapes rempli, curseur à 50 %), aucune translation, `scroll-behavior: auto`. Aucun contenu ne doit dépendre d'une animation pour devenir visible : le HTML rendu côté serveur est déjà dans l'état final, l'animation part de là (pas d'`opacity: 0` dans le HTML initial sans JS).

---

## 8. Accessibilité

- **Contrastes AA minimum, viser AAA pour le texte :** encre sur `--paper-tint` 15:1 ; `ink-2` sur blanc 9,3:1 ; `--brand-text` sur blanc 8,1:1 ; blanc sur `--shell` 14,5:1 ; `--shell-muted-foreground` sur `--shell` 10:1 ; blanc sur `--brand` 8,1:1. Bande de mention : blanc sur `rgb(21 24 26 / 0.82)` à contrôler sur l'image la plus claire (4,5:1 au moins). Jamais de texte sur une photo sans aplat dessous.
- **Cibles :** 44 × 44 px au moins pour tout lien ou contrôle hors texte courant, 8 px d'écart au moins entre deux cibles (liens du pied, teintes, entrées du menu).
- **Clavier :** lien d'évitement « Aller au contenu » en premier (visible au focus, carton, bordure 2 px encre) ; ordre de tabulation = ordre visuel (le téléphone superposé n'est pas focalisable) ; focus 3 px `--brand-text` décalé de 2 px, blanc sur **N**, jamais masqué par la barre collante (`scroll-padding-top: 80px`) ; Sheet du menu : focus piégé, Échap ferme ; comparateur aux flèches ; accordéon à Entrée et Espace.
- **Structure :** un seul `h1` (héros) ; un `h2` par section ; `h3` pour pastilles, faits, cartes ; `<header>`, `<nav aria-label="Principale">`, `<main>`, `<footer>` ; chaque section `aria-labelledby` son h2.
- **Images :** `alt` qui dit ce que montre l'écran (« Tableau des affaires par étape : Nouvelle demande, Contacté, Visite technique, Devis envoyé »), pas « capture d'écran ». Photo décorative : `alt=""`.
- **Couleur jamais seule :** chaque carré d'état et chaque teinte ont leur nom écrit.
- **Langue :** `lang="fr"` ; version anglaise sur sa propre adresse avec `hreflang`. Textes dans `messages/fr.json` et `messages/en.json` si la landing vit dans `frontend/` (règle de CLAUDE.md), jamais en dur.
- **Contrôle :** axe-core à 0 violation (WCAG 2.2 AA) à 390 et 1 440 px, navigation complète au clavier vérifiée à la main.

---

## 9. Performance (Lighthouse 90 ou plus sur les 4 catégories, en mobile)

- **Rendu statique** (SSG) : aucune donnée à la demande, aucune requête à l'API de l'appli au chargement.
- **Images :** `next/image` partout, `width` et `height` posés (aucun décalage de mise en page), `sizes` exact (exemple navigateur du héros : `(min-width: 1280px) 680px, (min-width: 768px) 90vw, 0px` ; téléphone : `(min-width: 1280px) 280px, 260px`). Formats AVIF puis WebP. `priority` (ou `fetchPriority="high"`) **seulement** sur l'image principale du héros visible à la largeur courante (téléphone sur mobile, navigateur sur PC) ; tout le reste en `loading="lazy"`. Budget : héros 200 Ko au plus à 390 px, page entière 1,2 Mo au plus à 390 px.
- **Polices :** Archivo locale via `next/font/local`, deux fichiers (latin préchargé, latin étendu non préchargé), `display: swap` ; aucune requête vers Google Fonts ni autre tiers.
- **JavaScript :** composants serveur par défaut ; `"use client"` seulement pour le menu mobile, le comparateur, le fil animé, l'accordéon. Motion en `LazyMotion` (`domAnimation`, environ 15 Ko). Budget : 90 Ko gzip au plus de JS propre à la page.
- **Tiers :** aucun script tiers au premier chargement (pas de chat, pas de pixel, pas de vidéo intégrée). Pas de cookie de mesure au lancement, donc pas de bandeau de cookies (à confirmer par Idriss, sujet juridique).
- **Objectifs mesurés** (Lighthouse mobile, réseau 4G lente simulée) : Performance 90 ou plus, Accessibilité 100, Bonnes pratiques 100, SEO 100 ; LCP sous 2,5 s, CLS sous 0,05, INP sous 200 ms.
- **SEO de base :** `metadata` Next (titre, description, `canonical`, Open Graph avec `og-bebop360.png` 1 200 × 630), `sitemap.xml`, `robots.txt`, JSON-LD `SoftwareApplication` (sans note ni prix inventés) et `FAQPage`.

---

## 10. Les captures à produire (`docs/landing/assets/captures/`)

Tant que l'appli réelle n'est pas déployée, les captures se font **sur les maquettes** des livrables (données fictives « Roca Habitat »), avec Playwright. Règles : viewport seul (pas pleine page), `deviceScaleFactor: 2`, police chargée avant la prise, mention « Données fictives » des maquettes masquée, aucun bandeau d'état parasite (hors réseau, photos en attente) sauf en S8, aucun nom de personne réelle. Fichiers sources en PNG, convertis par `next/image`.

| Fichier | Source | Viewport | État à montrer | Section |
|---|---|---|---|---|
| `pipeline-tableau-pc.png` | `specs/001-pipeline/maquettes/ventes.html` | 1 440 × 900 | Kanban des Affaires, filtre « Tous », 5 colonnes visibles | S1 |
| `a-faire-mobile.png` | `specs/001-pipeline/maquettes/a-faire.html` | 390 × 844 | « Aujourd'hui », sans le cadre « photos en attente » en tête | S1 |
| `demandes-liste-pc.png` | `specs/001-pipeline/maquettes/demandes.html` | 1 440 × 900 | Tableau des demandes avec sources variées | S3 |
| `fiche-affaire-mobile.png` | `specs/001-pipeline/maquettes/fiche-visite.html` | 390 × 844 | En-tête (Appeler, SMS, Itinéraire) et bloc « À faire » | S3 |
| `devis-editeur-pc.png` | `specs/002-devis/maquettes/editeur.html` | 1 440 × 900 | Tableau des lignes, ligne en cours en `accent`, total visible | S4 |
| `devis-editeur-mobile.png` | `specs/002-devis/maquettes/editeur.html` | 390 × 844 | Cartes de lignes + barre du total | S4 |
| `showroom-avant.jpg` | photo réelle d'une façade (sous licence ou de l'artisan, avec accord) ; à défaut `specs/004-showroom/maquettes/img/avant.svg` | 1 800 × 1 200 | Façade de jour, de face | S5 |
| `showroom-resultat-blanc.jpg`, `showroom-resultat-gris-anthracite.jpg`, `showroom-resultat-chene-dore.jpg` | sorties réelles du Showroom sur la même photo ; à défaut les SVG `apres-*` de la maquette | 1 800 × 1 200 | Même cadrage que l'avant, bande de mention incluse dans le fichier | S5 |
| `showroom-resultat-mobile.png` | `specs/004-showroom/maquettes/client.html` (étape résultat) | 390 × 844 | « Votre visuel est prêt » | S5 |
| `avis-mes-avis-pc.png` | `specs/003-avis/maquettes/mes-avis.html` | 1 440 × 900 | Note, derniers avis, un « Pas encore répondu » | S6 |
| `avis-valider-mobile.png` | `specs/003-avis/maquettes/envoyer.html` | 390 × 844 | Demande d'avis à relire, « Rien ne part sans votre validation. » | S6 |
| `a-faire-soleil-mobile.png` | `specs/001-pipeline/maquettes/a-faire.html` | 390 × 844 | Avec le bandeau « Pas de réseau » et la file d'envoi | S8 |
| `terrain-chantier.jpg` | photo réelle sous licence (chantier, camionnette, mains sur un téléphone) | 1 600 × 2 000 (4:5) | Lumière de jour, sans visage présenté comme client | S8 |
| `og-bebop360.png` | composition : h1 + capture du héros sur `--paper-tint` | 1 200 × 630 | — | Partage |

Quand l'appli tourne sur un environnement de démo, refaire les mêmes fichiers depuis l'appli, mêmes noms, mêmes états.

---

## 11. Cinq choses à éviter (pour ne pas faire « template IA »)

1. **Le dégradé et le flou.** Pas de dégradé violet, rose ou bleu-cyan, pas de halo lumineux derrière le héros, pas de cartes en verre dépoli (`backdrop-blur`), pas de grain ni de grille de points en fond. Chez nous : aplats `--paper-tint`, `--paper`, `--shell`, et c'est tout.
2. **La rangée de trois cartes identiques.** Pas de « icône dans un rond coloré + titre + deux lignes » répété en 3 ou 6 cartes, pas de surtitre en capitales espacées au-dessus de chaque titre (« FONCTIONNALITÉS »), pas de mot du titre surligné en couleur. Chaque section a sa forme : rangée texte + appareil, fil des étapes, comparateur, tableau, accordéon.
3. **Les fausses preuves.** Pas de « +10 000 artisans », de « 4,9/5 », de mur de logos, d'avis signés « Jean D., plombier », de photo de banque d'images présentée comme un client, de tableau de bord inventé qui n'est pas notre appli. Une section sans vraie preuve n'est pas affichée.
4. **La rondeur molle.** Pas de pilules, pas de rayons de 16 à 24 px, pas d'ombres douces sous chaque carte, pas de boutons avec une flèche dans un rond. Coins de 2 px, bordures de 1 px visibles, une seule ombre (les appareils). Seul le téléphone est arrondi, parce que c'est un téléphone.
5. **Tout qui bouge.** Pas de sections qui apparaissent en fondu au défilement, pas de bande de logos ou de mots qui défile sans fin, pas de compteur qui monte, pas d'emoji, pas de « Révolutionnez votre activité » ni de « tout-en-un propulsé par l'IA ». Trois animations dans toute la page (héros, fil des étapes, comparateur), chacune explique quelque chose.

---

## 12. Si l'outil de construction utilise Taste Skill

Taste Skill est autorisé pour la landing (CLAUDE.md). Type de page : `software`. Ce fichier **remplace** ce que Taste tire au sort : palette (§ 4.1), police (Archivo seule, § 4.2), rayon (`sharp`, 2 px), boutons (`solid`), marque (texte seul). On garde ses règles de base : bords égaux, une section par écran, pas de légende sous une image, l'appli réelle dans un seul cadre par visuel, survol et appui visibles, cibles de 44 px, rien d'inventé. On **ne** prend **pas** : effet shader, fond CSS animé, scène WebGL, boucles de cartes, compteurs (Idriss veut une page simple et claire, cohérente avec l'appli). Ses « moments » sont nos deux animations de S5 et S7.
