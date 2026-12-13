# Landing Bebop 360 : style et structure (v2, refonte D111)

> Partie « style et structure » du prompt de construction de la landing (Next.js). Réécrite par l'archi UI/UX le 2026-12-11 pour la refonte **D111** (inspiration monday.com).
> **Référence d'identité : `DESIGN.md` v2** (racine de `crm360`, « Le tableau aimanté »). Ce fichier l'**étend** pour la landing : couleurs, police, teintes et règles d'accessibilité sont les mêmes ; ce qui est propre à la landing est marqué **[landing]**. Tout se retrouve, prêt à coller, dans `PROMPT.md` (§ 4 et § 5) : ce fichier en est la source et l'explication.
> **Inspiration, pas copie.** On reprend l'**esprit** de monday.com (héros coloré, sections à fonds pastel, captures produit dans des cadres arrondis, boutons pilule, couleurs vives et joyeuses) et la **structure** de guest-suite.com (ordre des sections, finition). On ne reprend **rien** d'identifiable : ni logo, ni nom, ni illustration, ni personnage, ni texte, ni capture, ni police (Poppins, Figtree), ni couleur signature (violet `#6161ff`), ni suite de couleurs de statut de monday. Personne ne doit pouvoir croire que Bebop 360 est un produit monday.
> **Mise à jour 2026-12-13** (BA) : captures refaites au nouveau style ; S10 devient « Chantiers et planning » (P · Indigo), nouvelle section S10b « SAV » (B) ; captures attendues et remplaçants au § 10.
> Contraintes de `PRODUCT.md`, inchangées : **aucun témoignage, chiffre client, logo client ni partenaire** (n'en inventer aucun) ; **aucun prix définitif** (« Prix à venir ») ; nom « Bebop 360 » non définitif, **une seule constante** (`config.nom`), jamais écrit en dur dans un composant.

---

## 1. Ce qu'on prend à monday.com (et ce qu'on en fait)

| Chez eux | On garde l'esprit | On fait autrement |
|---|---|---|
| Héros sur fond clair avec de grands titres très gras et des formes colorées | Un **héros coloré** : bande pleine de la marque (bleu outremer), titre très gras en blanc, le produit visible dès le premier écran | Pas de formes décoratives ni d'illustration : la couleur vient du fond de la bande et des **pastilles d'étape de l'appli** visibles dans les captures. |
| Sections alternées sur fonds pastel | **Fonds pastel** tirés des 13 teintes de l'appli, une teinte par module (la même que dans l'appli : Devis Soleil, Showroom Prune, Avis Pomme, Assistant Violet) | Le pastel est un **fond de bande** ; le texte reste en encre. Jamais de dégradé entre deux pastels. |
| Captures produit dans des cadres arrondis, ombre douce | **Cadres arrondis** (navigateur à 16 px, téléphone réaliste), ombre douce teintée d'encre | Nos **vraies captures**, jamais de fragments d'interface flottants ni de chiffres collés dessus. |
| Boutons pilule | **Boutons pilule** sur toute la landing **[landing]** | Dans l'appli, les boutons restent à 8 px (la pilule y signale un statut). Sur la landing, la pilule est l'appel à l'action. |
| Pastilles de statut pleines de couleur | Les **pastilles de l'appli** (étapes et états) apparaissent dans les schémas et la conversation | Toujours avec leur mot ; jamais de suite vert-orange-rouge qui imiterait la leur. |
| Personnages, illustrations 3D, logos clients, chiffres | Rien | On n'en a pas et on n'en invente pas. La preuve, c'est l'appli. |

Et de guest-suite.com, la structure : héros, carte des modules, modules un par un, le système qui les relie, preuves, tarifs, FAQ, appel final, pied ; titres très grands face à un texte calme ; un bouton principal évident, répété au même endroit.

## 2. Principes de la page

1. **Une section, une idée, un écran** : à 1 440 × 900, chaque section tient en un écran (deux au plus pour les 15 modules, les chantiers et les tarifs).
2. **Le produit d'abord** : chaque module est montré en vraie capture, à côté du texte qui l'explique.
3. **La couleur dit le module** : chaque section de module prend le pastel de sa teinte ; la carte des modules (S2) et les 15 modules (S9) reprennent ces teintes sur leurs icônes. Le nom est toujours écrit.
4. **Mobile d'abord** : écrit pour 360 à 767 px, puis enrichi ; une colonne et des boutons pleine largeur sur téléphone.
5. **Calme dans le texte, vif dans les fonds** : titres en 800, texte en encre, aucun mot coloré dans un titre.
6. **Validation humaine** rappelée là où l'IA prépare : « Rien ne part chez vos clients sans votre validation. »

## 3. Plan de la page et fonds

Le plan et les textes exacts sont dans `PROMPT.md` § 5. Fonds **[landing]** :

| Code | Fond | Texte | Usage |
|---|---|---|---|
| **H** (héros) | `--brand` `#1f4fc8` | blanc (6,98:1), secondaire `--on-brand-2` `#dce5fb` (5,53:1) | S1 Héros, S15 Appel final |
| **B** (blanc) | `--surface` `#ffffff` | encre (16,01:1), `--ink-2` (8,18:1) | S0, S2, S5, S7, S10b, S13 |
| **C** (gris ciel) | `--bg` `#eef2f7` | encre (14,24:1), `--ink-2` (7,28:1) | S9, S12, S14, S16 |
| **P · teinte** (pastel) | `--<teinte>-soft` | encre (13,4:1 au moins), `--ink-2` (6,86:1 au moins), liens `--brand-text` (5,85:1 au moins) | S4 Violet, S6 Soleil, S8 Pomme, S10 Indigo |
| **N** (nuit) | `--night` `#1b2133` | blanc (16,01:1), secondaire `--on-night-2` `#c5cbd6` (9,82:1) | S3 Parcours, S11 Confiance |

Jamais deux bandes **H** ou **N** côte à côte ; jamais deux pastels de suite (une bande **B** ou **C** entre deux **P**).

| # | Section | Fond |
|---|---|---|
| S0 | Barre de navigation | B |
| S1 | Héros | **H** |
| S2 | Modules vedettes | B |
| S3 | Le 360 : parcours en 6 étapes | **N** |
| S4 | Assistant IA et MCP | P · Violet |
| S5 | Suivi des affaires | B |
| S6 | Devis à la voix | P · Soleil |
| S7 | Showroom IA | B |
| S8 | Avis Google | P · Pomme |
| S9 | Les 15 modules | C |
| S10 | Chantiers et planning | P · Indigo |
| S10b | SAV | B |
| S11 | Confiance | **N** |
| S12 | Témoignages (conditionnelle) | C |
| S13 | Tarifs | B |
| S14 | FAQ | C |
| S15 | Appel final et formulaire | **H** |
| S16 | Pied de page | C |

## 4. Jetons

### 4.1 Couleurs

Celles de `DESIGN.md` v2 (marque par défaut figée pour la landing : bleu outremer) :
- **Marque** : `--brand` `#1f4fc8`, `--brand-foreground` blanc, `--brand-text` `#1f4fc8`, survol `--primary-hover` `#153b99`, `--accent` `#e7eefb`, `--accent-strong` `#d4e0f8`.
- **Neutres** : `--bg` `#eef2f7`, `--surface` `#ffffff`, `--surface-2` `#f5f7fa`, `--ink` `#1b2133`, `--ink-2` `#474f63`, `--line` `#dde2ea`, `--line-strong` `#7d879b`.
- **États** : Fait `--done` `#2fbf71` (texte encre), `--done-text` `#0f7a43` ; erreur `--danger` `#c92a1e`, `--danger-text` `#b42318`.
- **Teintes** (plein / texte / pastel) : Ciel, Bleuet, Violet, Soleil, Rose, Menthe, Indigo, Prune, Pomme, Sapin, Ardoise, Graphite, Galet (valeurs exactes dans `DESIGN.md` > Colors > Tertiary).
- **[landing]** `--night` `#1b2133` (= encre), `--on-night-2` `#c5cbd6`, `--night-line` `#3a4358` (décoratif), `--on-brand-2` `#dce5fb`, `--brand-line` `#4a6fd6` (décoratif).

**Teinte de chaque module** (icônes de S2 et S9, pastel des sections) : Suivi des affaires Bleuet, Devis Soleil, Showroom Prune, Avis Pomme, Assistant IA Violet, Le 360 marque, Chantiers et planning Indigo, Factures et acomptes Menthe, Clients Ciel, Équipe Rose, SAV et entretien Sapin, autres modules Ardoise.

### 4.2 Typographie **[landing]**

**Plus Jakarta Sans** seule (OFL, auto-hébergée, fichiers dans `assets/fonts/`), graisses 400, 600, 700, 800.

| Rôle | < 768 px | 768 à 1 279 px | ≥ 1 280 px | Graisse | Interlignage | Approche |
|---|---|---|---|---|---|---|
| `display` | 40 px | 52 px | 68 px | 800 | 1.04 | -0.03em |
| `h2` | 30 px | 38 px | 46 px | 800 | 1.08 | -0.02em |
| `h3` | 20 px | 22 px | 24 px | 700 | 1.2 | -0.01em |
| `lead` | 18 px | 20 px | 20 px | 400 | 1.45 | 0 |
| `body` | 16 px | 16 px | 17 px | 400 | 1.55 | 0 |
| `label` | 16 px | 16 px | 16 px | 700 | 1.3 | 0 |
| `meta` | 14 px | 14 px | 14 px | 400 ou 600 | 1.4 | 0 |

Mêmes règles qu'avant : `text-wrap: balance` sur les titres, 14 / 20 / 52 / 62 ch au plus, chiffres tabulaires, ni capitales décoratives ni surtitres, aucun mot de titre coloré ou surligné, pas de « … » ; glyphes absents (U+202F, « → », « ≈ », « ✓ », « ★ ») remplacés par des icônes Lucide ; espaces insécables U+00A0 par `typo()`.

### 4.3 Grille et espacements

Inchangés : conteneur de 72 rem, bords égaux, `--page-pad` 16 / 24 / 32 px, 4 / 8 / 12 colonnes, `--section-y` 64 / 96 / 112 px.

### 4.4 Rayons **[landing]**

| Rayon | Valeur | Usage |
|---|---|---|
| Pilule | 999 px | Boutons, pastilles (« Bientôt », états, étapes), puces d'exemple de l'assistant. |
| 8 px | `--radius-control` | Champs du formulaire, carré d'icône des faits. |
| 12 px | `--radius-card` | Petites cartes (encadré « Exemple », exemples, bloc règle des avis). |
| 20 px | `--radius-feature` | Cartes de module (S2, S9), carte du formulaire, conversation de S4, tableau des tarifs. |
| 16 px | `--radius-frame` | Cadre navigateur. Le téléphone garde ses rayons réalistes (40 / 30 px). |

### 4.5 Ombres **[landing]**

- `--shadow-card` (celle de l'appli) sous les cartes de module et la carte du formulaire.
- `--shadow-raised` au survol d'une carte cliquable.
- `--shadow-device: 0 28px 56px -24px rgb(27 33 51 / 0.32), 0 4px 12px rgb(27 33 51 / 0.08)` sous les cadres d'appareil (sur **H**, l'ombre est plus marquée : `0 32px 64px -24px rgb(10 20 60 / 0.45)`).
- Aucune ombre colorée, aucune lueur, aucun flou d'arrière-plan.

## 5. Composants

### 5.1 Boutons **[landing]** (base shadcn `Button`, en pilule)

| Variante | Fond | Texte | Bordure | Hauteur | Survol |
|---|---|---|---|---|---|
| Principal `lg` | `--brand` | blanc 700 | aucune | 56 px, padding 28 px | `--primary-hover` |
| Principal | `--brand` | blanc 700 | aucune | 48 px, padding 20 px | `--primary-hover` |
| Principal `sm` | `--brand` | blanc 700 14 px | aucune | 44 px, padding 16 px | `--primary-hover` |
| Contour `lg` | `--surface` | encre 700 | 1 px `--line-strong` | 56 px | fond `--surface-2`, bordure encre |
| Inversé `lg` (sur **H** et **N**) | blanc | `--brand-text` 700 | aucune | 56 px | fond `--accent` |
| Contour clair `lg` (sur **H** et **N**) | transparent | blanc 700 | 2 px blanc | 56 px | fond `rgb(255 255 255 / 0.12)` (blanc 5,38:1 sur H, 11,02:1 sur N) |
| Ghost | transparent | encre 600 | aucune | 44 px | fond `--surface-2` |

Icône Lucide de 20 px : `arrow-right` à droite pour aller plus loin (glisse de 2 px au survol). Appui : 1 px vers le bas. Deux boutons côte à côte au plus ; sous 768 px, empilés pleine largeur, principal en premier. 44 à 56 px partout.

### 5.2 Barre de navigation

Blanche, filet bas `--line`, 56 puis 64 px, collante, sans ombre ni flou. Nom `config.nom` en 800 20 px. Lien actif : `--brand-text` 700 + soulignement 2 px. « Demander une démo » en principal `sm` pilule.

### 5.3 Cadres d'appareil (`DeviceFrame`)

- **Navigateur** : boîte blanche, coins 16 px, filet 1 px `--line`, ombre `--shadow-device`. Barre du haut de 36 px fond `--surface-2`, filet bas `--line`, **trois points ronds de 10 px en `--galet`** (pas les couleurs de macOS), champ d'adresse en pilule fond blanc, texte meta `--ink-2` = `config.nom`. Image 16:10, `object-position: top left`, coins bas à 16 px.
- **Téléphone** : coque encre de 10 px, rayon extérieur 40 px, écran 30 px, encoche en pilule. 240 / 260 / 280 px de large.
- Compositions inchangées (téléphone devant le navigateur à ≥ 1 280 ; téléphone seul sous 768).
- **Sur un fond pastel ou H**, les cadres restent blancs : c'est ce contraste qui donne l'effet « produit posé ».

### 5.4 Carte de module (`ModuleCard`, S2) et carte des 15 modules (S9)

Carte blanche, coins 20 px, ombre `--shadow-card`, filet `--line`, padding 20 à 24 px. En haut, **carré de 44 px à coins 12 px au fond pastel de la teinte du module**, icône 24 px dans le ton texte de la teinte ; nom en `h3` ; ligne meta `--ink-2` ; flèche `arrow-down-right` en bas à droite. Survol : ombre `raised`, flèche en `--brand-text`. Variante « Le 360 » : fond `--brand`, texte blanc, carré d'icône blanc à icône `--brand-text`.

### 5.5 Rangée « texte + capture » (`FeatureRow`)

h2, lead, 3 ou 4 faits ; chaque fait = carré de 40 px à coins 8 px, fond **blanc** sur une bande pastel (fond pastel sur une bande blanche), icône 20 px dans le ton texte de la teinte de la section ; titre `label` ; une ligne meta. Visuel en cadre arrondi à côté.

### 5.6 Fil des étapes « 360 » (`Parcours360`, S3 sur **N**)

Chaque étape est une **pastille d'étape de l'appli** (pastille ronde de 40 px pleine d'une teinte de l'appli : 1 Ciel, 2 Violet, 3 Prune, 4 Soleil, 5 Indigo, 6 Pomme) avec son numéro et son nom écrits ; trait de 2 px `--night-line` entre elles, chevron `--on-night-2`. Textes en blanc et `--on-night-2`. Puce IA : pilule bordée 1 px `--night-line`, icône `sparkles` en violet clair `#c9a8f5` (7,93:1 sur nuit), « Bientôt » éventuel. Animation : les pastilles s'allument l'une après l'autre (contour vers plein), une fois.

### 5.7 Conversation de l'assistant (S4, sur pastel Violet)

Panneau blanc, coins 20 px, ombre `--shadow-device`. Bulles comme dans l'appli : artisan à droite fond `--brand` texte blanc, assistant à gauche blanc à filet `--line` ; coins 16 px, coin côté émetteur 6 px. Carte brouillon : contour intérieur 2 px `--brand`, pastille « À valider » pleine marque. Exemples de questions : pilules blanches à filet `--line`, icône `message-square`, non cliquables.

### 5.8 Pastilles

- **« Bientôt »** : pilule de 24 px, fond `--surface-2`, filet 1 px `--line-strong`, texte meta 700 encre ; sur **H** ou **N** : fond transparent, filet blanc, texte blanc. Jamais en couleur de marque ni en orange. Non focalisable.
- **États** (« Fait », « À valider ») : pastilles pleines de l'appli (`--done` texte encre, `--brand` texte blanc), toujours avec leur mot. Remplacent les carrés d'état de la v1.

### 5.9 Témoignage (conditionnel), tarifs, FAQ, formulaire

- **Témoignage** : carte blanche à coins 20 px, photo réelle **ronde** de 48 px, citation en `h3` 400. Seulement avec un vrai témoignage signé.
- **Tarifs** : tableau dans une carte blanche à coins 20 px, en-tête fond `--surface-2`, ligne « Socle » fond `--accent`, colonne « Prix » : « Prix à venir » en pastille `--surface-2`. Aucun montant.
- **FAQ** : accordéon dans une carte blanche à coins 20 px, questions de 64 px, filets `--line`, chevron qui pivote.
- **Formulaire** (S15 sur **H**) : carte blanche à coins 20 px, ombre `--shadow-device`, champs de 48 px à coins 8 px, bouton principal pilule pleine largeur.

## 6. Responsive

Inchangé dans son principe (mobile d'abord, téléphone seul sous 768 px, rangées défilantes dans leur propre conteneur avec `scroll-snap`, la page ne défile jamais en largeur). Sous 768 px, les bandes pastel vont d'un bord à l'autre de l'écran ; les cadres gardent 16 px de marge.

## 7. Animations (Motion)

Entrée du héros (une fois), allumage des pastilles du parcours (une fois), survols, chevrons. Rien d'autre : pas d'apparition au défilement, pas de parallaxe, pas de compteurs, pas de carrousel. `prefers-reduced-motion` : tout dans l'état final.

## 8. Accessibilité

Contrastes AA mesurés (tableau du § 3) ; cibles de 44 × 44 px ; focus 3 px `--brand-text` (blanc sur **H** et **N**) ; la couleur n'est jamais seule ; un `h1` ; axe-core 0 violation à 390 et 1 440 px.

## 9. Performance

Lighthouse 90 ou plus sur les 4 catégories en mobile ; une seule police préchargée (latin) ; images en WebP ; seule l'image du héros en `priority`.

## 10. Captures

Les captures de `assets/captures/` ont été **refaites le 12/12/2026 dans le style refondu** (`DESIGN.md` v2, « Le tableau aimanté »), **sous les mêmes noms de fichiers** (voir `assets/captures/README.md`) : les utiliser telles quelles, sans retouche ni recoloration.

**Captures attendues** (mise à jour du 2026-12-13) : `chantier-planning-pc.png`, `chantier-pv-mobile.png` (S10), `sav-fiche-pc.png`, `sav-formulaire-mobile.png` (S10b), `assistant-chat-mobile.png`, `assistant-outils-pc.png` (S4). Elles n'existent pas encore ; en attendant, la landing montre un remplaçant (`PROMPT.md` § 4.6 et § 9.2) : captures de la fiche d'affaire pour S10, panneau du module (carte blanche, carré pastel de la teinte, icône, nom, trois lignes) pour S10b, conversation en HTML pour S4. Jamais de fausse interface dessinée.

## 11. Ce qu'il ne faut pas faire

1. Copier monday.com : logo, nom, illustrations, personnages, textes, police, violet `#6161ff`, couleurs de statut, logo en points de couleur.
2. Inventer une preuve : témoignage, logo, chiffre, note, nombre d'utilisateurs.
3. Mettre du texte coloré dans un titre, ou du texte sur une teinte pleine claire (Ciel, Soleil, Menthe, Pomme) autrement qu'en encre.
4. Dégradés, halos, verre dépoli, grain, formes décoratives flottantes, emoji.
5. Rangées de trois cartes identiques « icône dans un rond + titre + 2 lignes » ; flèche dans un rond.

## 12. Taste Skill

Utilisable pour la finition de la landing (jamais pour l'appli). Ce fichier et `PROMPT.md` remplacent ce que Taste tire au sort : palette (§ 4.1), police (Plus Jakarta Sans seule), rayons (§ 4.4), boutons pilule, fonds de bande (§ 3). Ne pas prendre : shaders, fonds animés, WebGL, boucles, compteurs, photos de banque d'images.
