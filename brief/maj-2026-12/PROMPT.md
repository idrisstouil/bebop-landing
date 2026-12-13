# Prompt : landing page de Beabop (Next.js)

> **Mise à jour 2026-12-13.** Les captures sont refaites au nouveau style (mêmes noms). **L'assistant IA est livré** : chat dans l'appli (entrée Assistant sur le téléphone, Ctrl+K sur PC), liaison de Claude (et de ChatGPT quand `config.chatgptEssaye` vaut `true`) par MCP, lectures et brouillons confirmés par l'artisan, rien n'est envoyé au client sans lui ; ses pastilles « Bientôt » sont retirées (S2, S4, S13, § 6, § 7). **Nouveaux modules présentés comme disponibles** : **Chantiers et planning** (planning des poses, rôle Poseur et « Mes poses », fiche de pose, confirmation de date et rappel la veille validés par l'artisan, constat, PV signé au doigt avec réserves, photos Avant / Pendant / Après) et **SAV et entretien** (formulaire par lien et QR, « Coller un e-mail », rattachement, classement, suivi, « Ce qui revient ») ; l'assistant les lit et prépare des SAV en brouillon, et l'écran « Ce que l'IA peut faire » explique comment relier son IA. Ce qui change : S2 (8 cartes), S3 (étapes 2, 4 et 5), S4 (textes et conversation), S6 (fait de l'assistant), **S10 devient « Chantiers et planning »** (`#chantiers`, P · Indigo), **nouvelle section S10b « SAV »** (`#sav`, B), S11, S13, S14 (10 questions), S16, § 6, § 7 (**15 modules**), § 9 (6 captures attendues, remplaçants en attendant), § 12 (question 13). Correction : la file d'envoi des photos sans réseau est reportée (D99) : « Bientôt » partout, plus jamais présentée comme disponible.

> À coller tel quel dans une nouvelle conversation Claude Code, ouverte dans un dossier de projet vide où le dossier `assets/` a été copié dans `public/` (voir § 9).
> Ce fichier se suffit à lui-même : textes, jetons, plan et règles sont tous ici. En cas de doute, ce fichier gagne sur tout skill, tout modèle et toute habitude.

> **Mise à jour refonte D111 (2026-12-11).** L'appli change d'apparence, la landing aussi : elle s'inspire désormais de **l'esprit de monday.com** (héros coloré, sections à fonds pastel, captures produit dans des cadres arrondis, boutons pilule, couleurs vives), avec l'identité propre de Beabop (`DESIGN.md` v2, « Le tableau aimanté »). Ce qui change : **toute l'identité du § 4** (palette bleu outremer et 13 teintes, police **Plus Jakarta Sans** à la place d'Archivo, rayons de 8 à 20 px et pilules, ombres douces), les **fonds des sections** du § 5 (nouveaux codes H, B, C, P, N), le style de quelques composants (pastilles d'état au lieu des carrés, conversation en bulles, parcours en pastilles d'étape), les règles 10 et 11 du § 8, le favicon (§ 9.5) et la ligne Taste du § 10. **Ce qui ne change pas** : les textes, le plan S0 à S16, les noms des captures (refaites depuis au nouveau style, voir la mise à jour du 2026-12-13), et les interdits de `PRODUCT.md` (aucun témoignage, chiffre ou logo inventé, aucun prix définitif, nom dans `config.nom` seulement). **Inspiration, pas copie** : rien d'identifiable de monday.com (logo, nom, illustrations, textes, police, couleur signature).

---

## 1. Rôle et objectif

Tu es le développeur front et le designer de la landing page de **Beabop**, le logiciel des artisans du bâtiment (menuisiers, poseurs de fermetures, installateurs de pompes à chaleur, rénovateurs).
But de la page : faire demander une démo. Message central : **une solution 360 reliée à l'IA**, qui suit l'affaire du premier appel à la pose, à l'avis Google et au SAV, et que l'artisan pilote en parlant à son assistant IA.
Lecteur : un patron d'entreprise de 1 à 10 personnes, qui lit sur son téléphone, dans la camionnette ; parfois sa secrétaire au bureau, sur PC.
Niveau visé : la structure et la finition de guest-suite.com, l'esprit visuel de monday.com (couleurs vives, fonds pastel, cadres arrondis, boutons pilule), avec l'identité visuelle de l'appli (§ 4), des textes à nous (§ 5) et nos vraies captures (§ 9).
Tu livres une page unique, statique, rapide, accessible, mobile d'abord et parfaite sur PC, dont tous les textes vivent dans des fichiers de contenu séparés du code.

---

## 2. Stack imposée

| Sujet | Choix |
|---|---|
| Cadre | **Next.js, App Router, dernière version stable**, TypeScript strict |
| Styles | **Tailwind CSS** (version 4, configuration dans le CSS avec `@theme`) |
| Composants | **shadcn/ui** seulement (ajout par le MCP shadcn ou `npx shadcn@latest add`). Aucune autre librairie de composants. Icônes **Lucide** (`lucide-react`) |
| Animations | **Motion** (`motion/react`), via `LazyMotion` + `domAnimation` et les composants `m.*`, seulement dans les 2 ou 3 composants qui animent |
| Images | `next/image` partout. Avec l'export statique : paquet `next-image-export-optimizer` (génère WebP et tailles à la construction). S'il pose problème, garder les pages statiques sans `output: "export"` et le signaler à Idriss |
| Polices | **Plus Jakarta Sans** en local avec `next/font/local` (§ 4.2). Aucune requête vers Google Fonts ni un autre tiers |
| Rendu | **Export statique** (`output: "export"`) si possible. Aucun back, aucune base, aucune route d'API, aucune donnée à la demande |
| Formulaires | Envoi côté client vers un **webhook** (`NEXT_PUBLIC_FORM_ENDPOINT`, requête `POST` JSON), sinon repli `mailto:` vers `config.emailContact` (§ 5, S15). Mention d'information RGPD sous chaque formulaire |
| Mesure d'audience | Aucune au lancement : ni script tiers, ni pixel, ni cookie. Donc pas de bandeau de cookies |
| Langue | Français seulement. Structure prête pour `content/en.ts` plus tard, rien à traduire maintenant |

Interdits : librairie de carrousel, librairie d'animation autre que Motion, police autre que Plus Jakarta Sans, vidéo intégrée, chat, script tiers au chargement.

---

## 3. Arborescence proposée

```
bebop360-landing/
├─ content/                      # Tous les textes et réglages. On les change sans toucher au code.
│  ├─ config.ts                  # Réglages : nom, afficherBientot, adresses, formulaire, options
│  ├─ types.ts                   # Types : Etat = "v1" | "bientot", Module, Fonction, Faq…
│  ├─ fr.ts                      # Tous les textes de la page (sections S0 à S16)
│  ├─ modules.ts                 # Les 15 modules et leurs fonctions (§ 7)
│  ├─ temoignages.ts             # Liste vide au départ (S12)
│  └─ legal.ts                   # Mentions légales et confidentialité, champs à compléter
├─ public/
│  ├─ assets/captures/*.png      # Copiées par Idriss (§ 9)
│  ├─ assets/fonts/              # Copiées par Idriss, à déplacer dans src/app/fonts/
│  ├─ og-beabop.png              # Fourni : copie de assets/brand/og-image-1200x630.png (D123)
│  └─ icon.svg                   # Fourni : assets/brand/beabop-symbole.svg (D123)
├─ reference/                    # assets/reference/ déplacé ICI, hors de public/ : jamais publié
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              # <html lang="fr">, polices, metadata, JSON-LD
│  │  ├─ page.tsx                # Assemble les sections dans l'ordre du § 5
│  │  ├─ globals.css             # Jetons (§ 4) et utilitaires de typo
│  │  ├─ fonts/plus-jakarta-sans-latin.woff2, plus-jakarta-sans-latin-ext.woff2, OFL-plus-jakarta-sans.txt
│  │  ├─ mentions-legales/page.tsx
│  │  ├─ confidentialite/page.tsx
│  │  ├─ sitemap.ts, robots.ts
│  │  └─ not-found.tsx           # « Page introuvable » + lien vers l'accueil
│  ├─ components/
│  │  ├─ ui/                     # shadcn : button, card, accordion, sheet, table, input, label,
│  │  │                          # native-select, collapsible, alert, separator, spinner, toggle-group
│  │  └─ landing/                # Nav, Hero, ModuleBand, Parcours360, Assistant, FeatureRow,
│  │                             # ShowroomSteps, AllModules, Chantiers, Sav, Confiance, Testimonials,
│  │                             # Pricing, Faq, DemoForm, PriceNotifyForm, Footer,
│  │                             # DeviceFrame, CaptureAttendue, Bientot, StatusPill, StagePill, Scene, JsonLd
│  └─ lib/
│     ├─ typo.ts                 # Espaces insécables (§ 4.2)
│     ├─ format.ts               # Montants et dates au format français
│     └─ captures.ts             # Capture présente ou remplaçant (§ 4.6, § 9.2)
├─ next.config.ts
└─ components.json               # shadcn
```

Exemple de `content/config.ts` (valeurs par défaut : la page doit marcher avec elles) :

```ts
export const config = {
  nom: "Beabop",              // Nom de marque (D121). Jamais écrit en dur ailleurs.
  // Pastille « Bientôt » sur chaque fonction dont l'état est "bientot".
  // Garder à true jusqu'au lancement : présenter comme disponible une fonction qui n'existe pas
  // peut être une pratique commerciale trompeuse (Code de la consommation, L121-2).
  // Quand une fonction est livrée, passer SON état à "v1" dans content/modules.ts.
  afficherBientot: true,
  siteUrl: "https://beabop.fr" as string | null, // Domaine de la landing (D122) ; null = noindex + robots "Disallow: /"
  urlAppli: "https://app.beabop.fr" as string | null, // L'appli (D122) ; null = bouton « Se connecter » masqué
  urlAgence: null as string | null,        // null = lien « Recevoir plus de demandes » masqué
  emailContact: null as string | null,     // Repli du formulaire et mention RGPD
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? null,
  dureeDemoMinutes: 20 as number | null,   // null = la durée n'est pas écrite
  editeur: { raisonSociale: null, adresse: null, siren: null, directeurPublication: null, hebergeur: null },
  photoTerrain: null as string | null,     // Photo réelle sous licence pour S10, absente au départ
  showroomComparateur: null,               // Images avant / après réelles, absentes : pas de comparateur
  // Liaison avec ChatGPT : annoncée seulement après un essai réel consigné sur la recette
  // (spec du livrable 5). false = la page ne nomme que Claude.
  chatgptEssaye: false,
} as const;

// Nom des IA à relier, écrit partout où les textes du § 5 disent {assistantsExternes}.
export const assistantsExternes = config.chatgptEssaye ? "Claude ou ChatGPT" : "Claude";
```

Exemple d'extrait de `content/fr.ts` (même forme pour toutes les sections) :

```ts
export const fr = {
  hero: {
    titre: "De l'appel du client à l'avis Google, tout s'enchaîne seul.",
    sousTitre: "Demandes, devis dictés à la voix, showroom sur la photo de la maison, chantiers et avis : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. L'IA prépare, vous validez.",
    fait: "Rien ne part chez vos clients sans votre validation.",
    appui: "Pensé pour la camionnette, utilisable au bureau.",
    boutonPrincipal: "Demander une démo",
    boutonSecondaire: "Voir le parcours en 6 étapes",
  },
  // …
} as const;
```

Règle : aucun texte visible écrit dans un composant. Les composants lisent `content/`.

---

## 4. Identité visuelle

Direction « Le tableau aimanté » (celle de l'appli, `DESIGN.md` v2, décision D111), **inspirée de l'esprit de monday.com** : couleurs vives et joyeuses, héros coloré, sections à fonds pastel, captures produit dans des cadres arrondis, boutons pilule, ombres douces. Chaque module a sa teinte (la même que dans l'appli) ; chaque couleur est toujours accompagnée de son mot. L'expression vient de la **couleur des bandes**, de la **taille** des titres et des **vraies captures**.

**Inspiration, pas copie (règle juridique).** Ne reprends rien d'identifiable de monday.com : ni logo, ni nom, ni illustration, ni personnage, ni texte, ni capture, ni police (Poppins, Figtree), ni couleur signature (violet `#6161ff`), ni leurs couleurs de statut (vert `#00c875`, orange `#fdab3d`, rouge `#e2445c`), ni logo en points de couleur. Personne ne doit pouvoir croire que la page est celle d'un produit monday. Ne va pas chercher leur site pour t'en inspirer : tout ce qu'il faut est ici.

### 4.1 Couleurs (valeurs exactes)

| Jeton | Valeur | Usage sur la landing |
|---|---|---|
| `--bg` | `#eef2f7` | Fond gris ciel, bandes **C** |
| `--surface` | `#ffffff` | Barre de navigation, bandes **B**, cartes, intérieur des cadres |
| `--surface-2` | `#f5f7fa` | Barre du cadre navigateur, en-tête du tableau des tarifs, pastille « Bientôt », survols |
| `--ink` | `#1b2133` | Titres et texte principal (16,01:1 sur blanc, 13,4:1 au moins sur tous les pastels) |
| `--ink-2` | `#474f63` | Phrases d'accompagnement, meta, liens du pied (8,18:1 sur blanc, 6,86:1 au moins sur les pastels) |
| `--line` | `#dde2ea` | Filets, bordures des cartes (décoratif, jamais seul pour un contrôle) |
| `--line-strong` | `#7d879b` | Contour des boutons contour, des champs, de la pastille « Bientôt » (3,61:1) |
| `--brand` | `#1f4fc8` | Bandes **H**, bouton principal, pastille « À valider », bulle de l'artisan (bleu outremer) |
| `--brand-foreground` | `#ffffff` | Texte sur `--brand` (6,98:1) |
| `--brand-text` | `#1f4fc8` | Liens, entrée active de la navigation, anneau de focus (6,98:1 sur blanc, 5,85:1 au moins sur les pastels) |
| `--primary-hover` | `#153b99` | Survol du bouton principal (blanc 9,92:1) |
| `--accent` / `--accent-strong` | `#e7eefb` / `#d4e0f8` | Ce qui est choisi ou à valider : ligne « Socle » des tarifs, survol du bouton inversé |
| `--on-brand-2` | `#dce5fb` | Texte secondaire sur **H** (5,53:1) |
| `--night` | `#1b2133` | Bandes **N** (nuit) |
| `--on-night-2` | `#c5cbd6` | Texte secondaire sur **N** (9,82:1) |
| `--night-line` | `#3a4358` | Filets sur **N** (décoratif) |
| `--done` / `--done-text` | `#2fbf71` / `#0f7a43` | Pastille « Fait » (texte encre, 6,72:1) ; coches des fonctions disponibles (`--done-text`) |
| `--danger` / `--danger-text` | `#c92a1e` / `#b42318` | Erreurs du formulaire seulement |

**Teintes** (reprises de l'appli ; plein / texte / pastel) :

| Teinte | Plein | Texte posé sur le plein | Texte sur blanc ou pastel | Pastel | Module ou étape |
|---|---|---|---|---|---|
| Ciel | `#38b2f0` | encre | `#0369a1` | `#e3f3fc` | Clients ; étape « Nouvelle demande » |
| Bleuet | `#4a63e0` | blanc | `#3446c4` | `#e8ecfc` | Suivi des affaires |
| Violet | `#8b45e6` | blanc | `#6d28d9` | `#f1e9fd` | Assistant IA ; étape « Visite technique » |
| Soleil | `#ffc933` | encre | `#7a5600` | `#fff6d6` | Devis ; étape « Devis envoyé » |
| Rose | `#cf2f7e` | blanc | `#b8236b` | `#f9e6f0` | Équipe |
| Menthe | `#14b8a6` | encre | `#11706a` | `#e6f7f5` | Factures et acomptes |
| Indigo | `#5a48d6` | blanc | `#4636b8` | `#ecebfb` | Chantiers et planning ; étape « Pose prévue » ; section S10 |
| Prune | `#a7339e` | blanc | `#8e2a86` | `#f6e8f4` | Showroom IA |
| Pomme | `#9ad14b` | encre | `#3f7d12` | `#eef7e0` | Avis Google ; étape « Réceptionné » |
| Sapin | `#1b6e47` | blanc | `#166c45` | `#e3f1ea` | SAV et entretien ; icônes de la section S10b |
| Ardoise | `#5b6b82` | blanc | `#4b5a70` | `#e9edf3` | Autres modules |

Règles :
- **Règle de l'aimant** : une couleur (teinte ou état) n'apparaît jamais seule : toujours avec son mot (nom du module, nom de l'étape, « Fait », « À valider »).
- **Règle du texte posé** : sur un plein, le texte est l'encre ou le blanc indiqué ; sur blanc ou pastel, le ton « texte » de la teinte. Le texte courant reste en `--ink` ou `--ink-2` ; aucun mot de titre coloré.
- **Pastels en bandes, pleins en petits objets** : les pastels font les fonds de section ; les pleins ne servent qu'aux pastilles, aux icônes et aux bandes **H**.
- **Aucun dégradé**, aucun flou, aucun verre dépoli, aucun grain, aucune forme décorative flottante. Seule exception : un masque de fondu de 48 px au bord d'un conteneur qui défile.
- Jamais d'opacité pour une couleur de texte ou de focus (`opacity-50`, `ring-ring/50`) : illisible au soleil. Seul le survol du bouton « contour clair » sur **H** / **N** pose un voile blanc à 12 % (texte blanc 5,38:1 sur **H**).
- `color-scheme: light`, pas de mode sombre.

### 4.2 Typographie

**Plus Jakarta Sans seule**, graisses **400, 600, 700, 800** (pas de 500 : le `font-medium` de shadcn devient `font-semibold`).

Chargement : les fichiers fournis (`public/assets/fonts/plus-jakarta-sans-latin.woff2` et `plus-jakarta-sans-latin-ext.woff2`, police variable 200 à 800, licence OFL dans `OFL-plus-jakarta-sans.txt`) vont dans `src/app/fonts/`. Deux déclarations `next/font/local` : latin (`variable: "--font-jakarta"`, préchargé) et latin étendu (`variable: "--font-jakarta-ext"`, `preload: false`), toutes deux `weight: "400 800"`, `display: "swap"`, classes posées sur `<html>`. Pile : `var(--font-jakarta), var(--font-jakarta-ext), ui-sans-serif, system-ui, sans-serif`.
Si les fichiers manquent : installer `@fontsource-variable/plus-jakarta-sans`, copier ses fichiers woff2 latin et latin-ext dans `src/app/fonts/`, même déclaration. `assets/fonts/` ne contient que Plus Jakarta Sans (les fichiers Archivo ont été supprimés).

Échelle par paliers (pas de `clamp`) :

| Rôle | < 768 px | 768 à 1 279 px | ≥ 1 280 px | Graisse | Interlignage | Approche | Usage |
|---|---|---|---|---|---|---|---|
| `display` | 40 px | 52 px | 68 px | 800 | 1.04 | -0.03em | h1 du héros, h2 de l'appel final |
| `h2` | 30 px | 38 px | 46 px | 800 | 1.08 | -0.02em | Titre de section |
| `h3` | 20 px | 22 px | 24 px | 700 | 1.2 | -0.01em | Titres de faits, de cartes, d'étapes |
| `lead` | 18 px | 20 px | 20 px | 400 | 1.45 | 0 | Phrase sous un titre, en `--ink-2` (`--on-brand-2` sur **H**, `--on-night-2` sur **N**) |
| `body` | 16 px | 16 px | 17 px | 400 | 1.55 | 0 | Texte courant, réponses de la FAQ |
| `label` | 16 px | 16 px | 16 px | 700 | 1.3 | 0 | Boutons, navigation, titres de fonctions |
| `meta` | 14 px | 14 px | 14 px | 400 ou 600 | 1.4 | 0 | Lignes secondaires, pied, mentions, pastilles |

- `text-wrap: balance` sur `display`, `h2`, `h3` ; `text-wrap: pretty` sur `lead` et `body`.
- Largeur de ligne : `display` 14 ch, `h2` 20 ch, `lead` 52 ch, `body` 62 ch au plus.
- `font-variant-numeric: tabular-nums` sur tout montant, heure, date, durée, pourcentage.
- Aucun surtitre en capitales au-dessus des titres, aucun texte en capitales, aucun mot de titre surligné ou coloré.
- Pas de « … » sur une information utile : on passe à la ligne (`overflow-wrap: break-word`).

**Glyphes absents des fichiers Plus Jakarta Sans fournis** : « → », « ≈ », « ✓ », « ★ » et l'espace fine U+202F. Donc : flèches, coches et étoiles = icônes Lucide ; jamais ces caractères dans les textes.
**Espaces insécables** : `src/lib/typo.ts` exporte `typo(texte)`, appliqué à chaque texte au rendu, qui pose U+00A0 avant « ? », « ! », « : », « ; », après « « » et avant « » », entre un nombre et « € », « % », « h », « mm », « jours », et entre les groupes de milliers (« 12 480,00 € »). Si tu utilises `Intl.NumberFormat("fr-FR")`, remplace son U+202F par U+00A0. Les textes de `content/` s'écrivent avec des espaces normales.

Formats : montants « 12 480,00 € » ou « 3 960 € », dates « 15/12 » ou « mardi 15/12 », heures « 10 h », dimensions « 1 250 × 1 350 mm ». Vouvoiement. Pas de point d'exclamation.

### 4.3 Grille et espacements

- **Conteneur** : 72 rem (1 152 px) de contenu. Bords égaux partout : chaque section, la barre et le pied ont `padding-inline: max(var(--page-pad), calc((100% - 72rem) / 2))`.
- `--page-pad` : 16 px (< 768), 24 px (768 à 1 279), 32 px (≥ 1 280).
- **Colonnes** : 4 (< 768, écart 16 px), 8 (768 à 1 279, écart 24 px), 12 (≥ 1 280, écart 32 px).
- **Rangées alternées texte + capture** à ≥ 1 280 px : texte colonnes 1 à 5, visuel 7 à 12 ; inversé : visuel 1 à 6, texte 8 à 12. Texte centré verticalement sur le visuel.
- **Espace vertical des sections** `--section-y` : 64 px (< 768), 96 px (768 à 1 279), 112 px (≥ 1 280). Haut du héros sous la barre : 48 / 64 / 80 px.
- **Échelle interne** (multiples de 4 px) : titre de section vers `lead` 16 px ; `lead` vers contenu 32 px ; entre faits 24 px ; texte vers boutons 32 px ; entre deux boutons 12 px ; padding des cartes 24 px (20 px sous 768) ; entre cartes 16 px (24 px à ≥ 1 280).
- Points de rupture de la landing : `md` = 768 px, `xl` = 1 280 px. Écrire d'abord pour 360 à 767 px, puis ajouter.
- **Une section, une idée, un écran** : à 1 440 × 900, chaque section tient en un écran (deux au plus pour S9, S10 et S13), sans voir le titre de la suivante en bas.
- Les bandes (fonds **H**, **P**, **N**) vont d'un bord à l'autre de la fenêtre ; leur contenu suit le conteneur.

### 4.4 Rayons, bordures, ombres

| Rayon | Valeur | Usage |
|---|---|---|
| Pilule | 999 px | **Boutons**, pastilles (« Bientôt », « Fait », « À valider », étapes), exemples de questions de S4, champ d'adresse du cadre navigateur |
| `--radius-control` | 8 px | Champs du formulaire, carré d'icône des faits |
| `--radius-card` | 12 px | Encadré « Exemple », bloc règle des avis, carré d'icône des cartes de module |
| `--radius-frame` | 16 px | Cadre navigateur, bulles de la conversation (coin côté émetteur à 6 px) |
| `--radius-feature` | 20 px | Cartes de module (S2, S9), conversation de S4, tableau des tarifs, accordéon de la FAQ, carte du formulaire, carte de témoignage |

- Bordures 1 px `--line` (cartes, cadres) ; 1 px `--line-strong` (champs, boutons contour) ; 2 px blanc (bouton « contour clair » sur **H** / **N**).
- Ombres douces, teintées d'encre, **jamais colorées** :
  - `--shadow-card: 0 1px 2px rgb(27 33 51 / 0.06), 0 1px 3px rgb(27 33 51 / 0.07)` : cartes au repos.
  - `--shadow-raised: 0 6px 16px -4px rgb(27 33 51 / 0.14), 0 2px 4px rgb(27 33 51 / 0.06)` : survol d'une carte cliquable.
  - `--shadow-device: 0 28px 56px -24px rgb(27 33 51 / 0.32), 0 4px 12px rgb(27 33 51 / 0.08)` : cadres d'appareil, conversation, carte du formulaire. Sur **H** : `0 32px 64px -24px rgb(10 20 60 / 0.45)`.
  - `--shadow-overlay: 0 18px 40px -10px rgb(27 33 51 / 0.24), 0 4px 10px rgb(27 33 51 / 0.08)` : menu mobile.
- Aucune lueur, aucun flou d'arrière-plan.

### 4.5 Bloc à reporter dans `globals.css`

```css
@import "tailwindcss";

:root {
  --bg: #eef2f7; --surface: #ffffff; --surface-2: #f5f7fa;
  --ink: #1b2133; --ink-2: #474f63; --line: #dde2ea; --line-strong: #7d879b;
  --brand: #1f4fc8; --brand-foreground: #ffffff; --brand-text: #1f4fc8;
  --primary-hover: #153b99; --accent: #e7eefb; --accent-strong: #d4e0f8;
  --on-brand-2: #dce5fb; --night: #1b2133; --on-night-2: #c5cbd6; --night-line: #3a4358;
  --done: #2fbf71; --done-text: #0f7a43; --danger: #c92a1e; --danger-text: #b42318;
  --ciel: #38b2f0; --ciel-text: #0369a1; --ciel-soft: #e3f3fc;
  --bleuet: #4a63e0; --bleuet-text: #3446c4; --bleuet-soft: #e8ecfc;
  --violet: #8b45e6; --violet-text: #6d28d9; --violet-soft: #f1e9fd;
  --soleil: #ffc933; --soleil-text: #7a5600; --soleil-soft: #fff6d6;
  --rose: #cf2f7e; --rose-text: #b8236b; --rose-soft: #f9e6f0;
  --menthe: #14b8a6; --menthe-text: #11706a; --menthe-soft: #e6f7f5;
  --indigo: #5a48d6; --indigo-text: #4636b8; --indigo-soft: #ecebfb;
  --prune: #a7339e; --prune-text: #8e2a86; --prune-soft: #f6e8f4;
  --pomme: #9ad14b; --pomme-text: #3f7d12; --pomme-soft: #eef7e0;
  --sapin: #1b6e47; --sapin-text: #166c45; --sapin-soft: #e3f1ea;
  --ardoise: #5b6b82; --ardoise-text: #4b5a70; --ardoise-soft: #e9edf3;
  --galet: #c5cbd6;
  --radius: 8px;
  --sh-card: 0 1px 2px rgb(27 33 51 / 0.06), 0 1px 3px rgb(27 33 51 / 0.07);
  --sh-raised: 0 6px 16px -4px rgb(27 33 51 / 0.14), 0 2px 4px rgb(27 33 51 / 0.06);
  --sh-device: 0 28px 56px -24px rgb(27 33 51 / 0.32), 0 4px 12px rgb(27 33 51 / 0.08);
  --sh-overlay: 0 18px 40px -10px rgb(27 33 51 / 0.24), 0 4px 10px rgb(27 33 51 / 0.08);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --page-pad: 16px; --section-y: 64px;
  color-scheme: light;
}
@media (min-width: 768px)  { :root { --page-pad: 24px; --section-y: 96px; } }
@media (min-width: 1280px) { :root { --page-pad: 32px; --section-y: 112px; } }

@theme inline {
  --font-sans: var(--font-jakarta), var(--font-jakarta-ext), ui-sans-serif, system-ui, sans-serif;
  --color-background: var(--bg); --color-foreground: var(--ink);
  --color-card: var(--surface); --color-card-foreground: var(--ink);
  --color-popover: var(--surface); --color-popover-foreground: var(--ink);
  --color-primary: var(--brand); --color-primary-foreground: var(--brand-foreground);
  --color-secondary: var(--surface-2); --color-secondary-foreground: var(--ink);
  --color-muted: var(--surface-2); --color-muted-foreground: var(--ink-2);
  --color-accent: var(--accent); --color-accent-foreground: var(--brand-text);
  --color-destructive: var(--danger);
  --color-border: var(--line); --color-input: var(--line-strong); --color-ring: var(--brand-text);
  --color-bg: var(--bg); --color-surface: var(--surface); --color-surface-2: var(--surface-2);
  --color-ink: var(--ink); --color-ink-2: var(--ink-2);
  --color-line: var(--line); --color-line-strong: var(--line-strong);
  --color-brand: var(--brand); --color-brand-text: var(--brand-text); --color-primary-hover: var(--primary-hover);
  --color-accent-strong: var(--accent-strong); --color-on-brand-2: var(--on-brand-2);
  --color-night: var(--night); --color-on-night-2: var(--on-night-2); --color-night-line: var(--night-line);
  --color-done: var(--done); --color-done-text: var(--done-text); --color-danger-text: var(--danger-text);
  --color-ciel: var(--ciel); --color-ciel-text: var(--ciel-text); --color-ciel-soft: var(--ciel-soft);
  --color-bleuet: var(--bleuet); --color-bleuet-text: var(--bleuet-text); --color-bleuet-soft: var(--bleuet-soft);
  --color-violet: var(--violet); --color-violet-text: var(--violet-text); --color-violet-soft: var(--violet-soft);
  --color-soleil: var(--soleil); --color-soleil-text: var(--soleil-text); --color-soleil-soft: var(--soleil-soft);
  --color-rose: var(--rose); --color-rose-text: var(--rose-text); --color-rose-soft: var(--rose-soft);
  --color-menthe: var(--menthe); --color-menthe-text: var(--menthe-text); --color-menthe-soft: var(--menthe-soft);
  --color-indigo: var(--indigo); --color-indigo-text: var(--indigo-text); --color-indigo-soft: var(--indigo-soft);
  --color-prune: var(--prune); --color-prune-text: var(--prune-text); --color-prune-soft: var(--prune-soft);
  --color-pomme: var(--pomme); --color-pomme-text: var(--pomme-text); --color-pomme-soft: var(--pomme-soft);
  --color-sapin: var(--sapin); --color-sapin-text: var(--sapin-text); --color-sapin-soft: var(--sapin-soft);
  --color-ardoise: var(--ardoise); --color-ardoise-text: var(--ardoise-text); --color-ardoise-soft: var(--ardoise-soft);
  --color-galet: var(--galet);
  --radius-sm: 6px; --radius-md: 8px; --radius-lg: 8px; --radius-xl: 12px; --radius-2xl: 16px; --radius-3xl: 20px;
  --radius-control: 8px; --radius-card: 12px; --radius-frame: 16px; --radius-feature: 20px;
  --shadow-card: var(--sh-card); --shadow-raised: var(--sh-raised);
  --shadow-device: var(--sh-device); --shadow-overlay: var(--sh-overlay);
}

@utility text-display { font-size: 2.5rem; line-height: 1.04; letter-spacing: -0.03em; font-weight: 800; text-wrap: balance;
  @media (min-width: 768px) { font-size: 3.25rem; } @media (min-width: 1280px) { font-size: 4.25rem; } }
@utility text-h2 { font-size: 1.875rem; line-height: 1.08; letter-spacing: -0.02em; font-weight: 800; text-wrap: balance;
  @media (min-width: 768px) { font-size: 2.375rem; } @media (min-width: 1280px) { font-size: 2.875rem; } }
@utility text-h3 { font-size: 1.25rem; line-height: 1.2; letter-spacing: -0.01em; font-weight: 700; text-wrap: balance;
  @media (min-width: 768px) { font-size: 1.375rem; } @media (min-width: 1280px) { font-size: 1.5rem; } }
@utility text-lead { font-size: 1.125rem; line-height: 1.45; text-wrap: pretty;
  @media (min-width: 768px) { font-size: 1.25rem; } }
@utility text-body { font-size: 1rem; line-height: 1.55; text-wrap: pretty;
  @media (min-width: 1280px) { font-size: 1.0625rem; } }
@utility text-label { font-size: 1rem; line-height: 1.3; font-weight: 700; }
@utility text-meta { font-size: 0.875rem; line-height: 1.4; }

html { scroll-behavior: smooth; scroll-padding-top: 80px; }
section[id] { scroll-margin-top: 80px; }
:focus-visible { outline: 3px solid var(--brand-text); outline-offset: 2px; }
.sur-couleur :focus-visible { outline-color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: 0ms !important; animation-duration: 0ms !important; }
}
```

Les ombres sont rangées dans `:root` sous `--sh-*` et exposées par `@theme` en utilitaires `shadow-card`, `shadow-raised`, `shadow-device`, `shadow-overlay`.

### 4.6 Composants partagés

**Boutons** (base shadcn `Button`, **en pilule** `rounded-full`, texte 700) :

| Variante | Fond | Texte | Bordure | Hauteur | Survol | Usage |
|---|---|---|---|---|---|---|
| Principal `lg` | `--brand` | blanc 16 px | aucune | 56 px, padding 28 px | `--primary-hover` | « Demander une démo » (tarifs, bandes **B** / **C** / **P**) |
| Principal | `--brand` | blanc | aucune | 48 px, padding 20 px | `--primary-hover` | Formulaires, menu mobile |
| Principal `sm` | `--brand` | blanc 14 px | aucune | 44 px, padding 16 px | `--primary-hover` | Barre de navigation |
| Contour `lg` | `--surface` | encre | 1 px `--line-strong` | 56 px | fond `--surface-2`, bordure encre | Bouton secondaire sur fond clair |
| Inversé `lg` (sur **H** et **N**) | blanc | `--brand-text` | aucune | 56 px | fond `--accent` | Bouton principal du héros et de l'appel final |
| Contour clair `lg` (sur **H** et **N**) | transparent | blanc | 2 px blanc | 56 px | voile blanc à 12 % | Bouton secondaire du héros |
| Ghost | transparent | encre | aucune | 44 px | fond `--surface-2` | « Se connecter » |
| Lien | — | `--brand-text` 600, souligné 1 px décalé 3 px | — | cible 44 px | soulignement 2 px | Liens dans le texte |

Icône Lucide 20 px : à droite pour aller plus loin (`arrow-right`, glisse de 2 px au survol), à gauche pour une action. Appui : décalage de 1 px vers le bas. Deux boutons côte à côte au plus ; sous 768 px, empilés, pleine largeur, le principal en premier. **Pas de réduction de taille à la souris** : 44 à 56 px partout sur la landing. Pas de flèche dans un rond.

**Pastille « Bientôt »** (`Bientot.tsx`, composant maison) :
- Rendue seulement si `etat === "bientot"` **et** `config.afficherBientot === true`.
- `<span>` en ligne, **pilule** de 24 px, padding 0 10 px, fond `--surface-2`, bordure 1 px `--line-strong`, texte « Bientôt » meta 700 `--ink`, `white-space: nowrap`, 8 px à gauche du texte qu'elle qualifie, alignée au milieu.
- Sur **H** et **N** : fond transparent, bordure blanche, texte blanc.
- Jamais en couleur de marque ni en orange (elle ne doit pas ressembler à un bouton ou à une alerte). Pas d'icône. Non focalisable.
- Exemple : `Signature électronique par le client sur son téléphone [Bientôt]`.

**Pastille d'état** (`StatusPill.tsx`, remplace l'ancien carré d'état) : pilule de 28 px, padding 2 × 12 px, texte meta 700, toujours avec son mot. Variantes : `ok` (fond `--done`, texte encre, « Fait »), `validate` (fond `--brand`, texte blanc, icône `circle-dot` 16 px, « À valider »). **Pastille d'étape** (`StagePill.tsx`) : même forme, fond plein de la teinte de l'étape, texte posé du tableau des teintes (« Nouvelle demande » Ciel, « Visite technique » Violet, « Devis envoyé » Soleil, « Pose prévue » Indigo, « Réceptionné » Pomme).

**Cadres d'appareil** (`DeviceFrame.tsx`). Une capture n'est jamais posée nue.
- `variant="browser"` : boîte blanche, bordure 1 px `--line`, **coins 16 px**, ombre `--shadow-device`. Barre du haut de 36 px (30 px sous 768) en `--surface-2`, filet bas `--line` : **3 ronds de 10 px en `--galet`** à gauche (pas les ronds rouge-jaune-vert de macOS), champ d'adresse **en pilule** centré de 40 % de large, fond blanc, texte meta `--ink-2` = `config.nom` (pas de faux domaine). Image au ratio **16:10** (captures de 1 440 × 900), `object-fit: cover; object-position: top left`, coins bas de 16 px.
- `variant="phone"` : coque `--ink` de 10 px d'épaisseur, rayon extérieur 40 px, écran rayon 30 px, encoche en pilule `--ink` de 30 % de large et 22 px de haut centrée en haut. Écran au ratio **390:844** (captures de 780 × 1 688). Largeur : 240 px (< 768), 260 px (768 à 1 279), 280 px (≥ 1 280). Ombre `--shadow-device`.
- Composition « navigateur + téléphone » : ≥ 1 280 px, le téléphone se pose devant le navigateur en bas à gauche, décalé de -48 px à gauche et +64 px en bas, sans sortir du conteneur ; 768 à 1 279 px, navigateur pleine largeur, téléphone en bas à droite, débordant de 48 px sous le navigateur ; < 768 px, **téléphone seul**, centré (la capture PC serait illisible).
- Sur un fond pastel ou **H**, les cadres restent blancs : c'est ce contraste qui donne l'effet « produit posé ».
- Chargement : le navigateur est dans un bloc `hidden md:block` avec `loading="lazy"`. Seule l'image du héros visible en premier reçoit `priority`.
- Le téléphone superposé n'est pas focalisable. Chaque image a un `alt` qui dit ce que montre l'écran (§ 9), jamais « capture d'écran ».

**Encadré « Exemple »** (`Scene.tsx`) : les scènes des sections. Bloc blanc à coins 12 px, bordure 1 px `--line`, ombre `--shadow-card`, padding 16 px, titre meta 700 encre « Exemple », texte meta `--ink-2`, 62 ch au plus. Jamais de filet coloré sur un seul côté. Si la section dépasse un écran à ≥ 1 280 px, l'encadré peut être omis à cette largeur.

**Rangée « texte + capture »** (`FeatureRow.tsx`) : h2, `lead`, liste `<ul>` de 3 ou 4 faits (pas de cartes) ; chaque fait = carré de 40 px à coins 8 px (fond **blanc** sur une bande pastel, fond **pastel de la teinte de la section** sur une bande blanche) avec icône Lucide 20 px dans le ton « texte » de la teinte, titre `label`, une ligne meta `--ink-2`, pastille « Bientôt » éventuelle. Écart 24 px, filet `--line` entre les faits sous 768 px seulement. Prop `reverse` à partir de 1 280 px ; en dessous, toujours texte d'abord, visuel ensuite. Prop `teinte` (nom de la teinte de la section).

**Captures** : les fichiers de `assets/captures/` ont été **refaits le 12/12/2026 dans le style refondu de l'appli** (« Le tableau aimanté », mêmes noms qu'avant) : utilise-les tels quels, sans retouche ni recoloration. **Six captures n'existent pas encore** (Chantier, SAV, assistant : § 9.2) ; le coordinateur les ajoutera dans `public/assets/captures/` **sous les noms fixés au § 9.2**.

**Capture attendue** (`CaptureAttendue.tsx` + `src/lib/captures.ts`) : à la construction (composant serveur, export statique), `captures.ts` vérifie avec `fs.existsSync` que chaque fichier de `public/assets/captures/` cité par une section existe. Présent : le `DeviceFrame` habituel. Absent : le **remplaçant** prévu au § 9.2 pour cette section, et un avertissement dans la sortie de la construction (« Capture absente : chantier-planning-pc.png, remplaçant affiché »). Quand le fichier arrive, une nouvelle construction l'affiche : aucun code à changer. Remplaçant de type **« panneau du module »** (quand aucune capture existante ne convient) : carte blanche au ratio du cadre qu'elle remplace (16:10 pour le navigateur, 390:844 pour le téléphone), bordure 1 px `--line`, coins 20 px, ombre `--shadow-device`, contenu centré : carré de 72 px à coins 16 px au fond pastel de la teinte du module avec son icône Lucide de 36 px dans le ton « texte », nom du module (`h3`), puis 3 lignes meta `--ink-2` précédées d'une icône `check` 16 px `--done-text` (texte fixé au § 9.2). Jamais de fausse interface dessinée, jamais de mention « capture à venir » visible.

---

## 5. Plan de la page, section par section

Fonds : **H** = `--brand` (héros coloré, texte blanc, classe `sur-couleur`), **B** = `--surface` (blanc), **C** = `--bg` (gris ciel), **P** = pastel de la teinte de la section (`--violet-soft`, `--soleil-soft`, `--pomme-soft`, `--indigo-soft` ; texte encre), **N** = `--night` (bleu nuit, texte blanc, classe `sur-couleur`). Jamais deux bandes **H** ou **N** côte à côte, jamais deux pastels de suite. Les bandes vont d'un bord à l'autre de la fenêtre.
Ancres : `#accueil`, `#modules-vedettes`, `#parcours`, `#assistant`, `#affaires`, `#devis`, `#showroom`, `#avis`, `#modules`, `#chantiers`, `#sav`, `#confiance`, `#temoignages`, `#tarifs`, `#faq`, `#demo`.
Structure : un seul `h1` (héros), un `h2` par section, chaque section `aria-labelledby` son h2 ; `<header>`, `<nav aria-label="Principale">`, `<main id="contenu">`, `<footer>`.
Tous les textes ci-dessous sont **exacts** : recopie-les dans `content/fr.ts` sans les réécrire. Les noms de personnes et les montants sont des exemples d'usage avec des données fictives. Dans `content/`, chaque « Beabop » des textes s'écrit avec `config.nom` (gabarit `${config.nom}`) ; `{…}` désigne une valeur de `config` ; `{assistantsExternes}` vaut « Claude » ou « Claude ou ChatGPT » selon `config.chatgptEssaye` (§ 3).

| # | Section | Fond | Capture(s) |
|---|---|---|---|
| S0 | Barre de navigation | B | — |
| S1 | Héros | H | `pipeline-tableau-pc.png` + `pipeline-a-faire-mobile.png` |
| S2 | Bande des modules vedettes | B | — (icônes) |
| S3 | Le 360 : le parcours en 6 étapes | N | — (schéma HTML) |
| S4 | Assistant IA et MCP | P (Violet) | `assistant-outils-pc.png` + `assistant-chat-mobile.png` (à venir ; en attendant : conversation HTML) |
| S5 | Suivi des affaires | B | `fiche-affaire-pc.png` + `nouvelle-demande-mobile.png` |
| S6 | Devis à la voix | P (Soleil) | `devis-editeur-pc.png` + `devis-verifier-mobile.png` |
| S7 | Showroom IA | B | `showroom-catalogue-mobile.png`, `vitrine-produits-mobile.png`, `vitrine-resultat-mobile.png` |
| S8 | Avis Google | P (Pomme) | `avis-fiche-demande-pc.png` + `avis-qr-mobile.png` |
| S9 | Les 15 modules | C | — (icônes) |
| S10 | Chantiers et planning | P (Indigo) | `chantier-planning-pc.png` + `chantier-pv-mobile.png` (à venir ; en attendant : `fiche-affaire-journal-pc.png` + `fiche-affaire-mobile.png`) |
| S10b | SAV | B | `sav-fiche-pc.png` + `sav-formulaire-mobile.png` (à venir ; en attendant : panneau du module SAV) |
| S11 | Confiance | N | — |
| S12 | Témoignages (conditionnelle) | C | photos réelles fournies avec le témoignage |
| S13 | Tarifs | B | — |
| S14 | FAQ | C | — |
| S15 | Appel final et formulaire | H | — |
| S16 | Pied de page | C | — |

Tous les chemins de captures sont sous `/assets/captures/` (soit `public/assets/captures/`).

---

### S0. Barre de navigation (B)

- **But** : se repérer et demander une démo à tout moment.
- **Textes** :
  - Logo : `public/assets/brand/beabop-logo-horizontal.svg` (28 px de haut, alt « Beabop », lien vers `#accueil`, zone cliquable de 44 px ; version `-blanc` sur fond bleu) — D123.
  - Liens (visibles à ≥ 1 280 px) : « Fonctionnalités » (`#modules`), « Assistant IA » (`#assistant`), « Showroom IA » (`#showroom`), « Tarifs » (`#tarifs`), « FAQ » (`#faq`).
  - « Se connecter » (ghost, vers `config.urlAppli`, masqué si `null`).
  - « Demander une démo » (principal `sm`, vers `#demo`). Sous 768 px : « Démo ».
  - Menu mobile : bouton icône `menu` 44 × 44, `aria-label="Ouvrir le menu"`, `aria-expanded`, `aria-controls`.
  - Lien d'évitement, premier élément focalisable : « Aller au contenu » (visible au focus, fond blanc, coins 8 px, ombre `--shadow-overlay`).
- **Mise en page** : fond `--surface`, filet bas 1 px `--line`, hauteur 56 px (< 768) puis 64 px, `position: sticky; top: 0; z-index: 20`. Pas d'ombre, pas de flou. Lien actif (section visible, `IntersectionObserver`) : texte `--brand-text` 700 + soulignement 2 px décalé de 6 px. Entrées texte 600 16 px, 44 px de haut, padding 12 px.
  - < 768 : nom + « Démo » + Menu. 768 à 1 279 : nom + « Se connecter » + « Demander une démo » + Menu. ≥ 1 280 : liens centraux, plus de Menu.
  - Menu : **Sheet** shadcn plein écran depuis le haut, **sans animation d'ouverture**, entrées de 56 px en texte 600 20 px, « Demander une démo » pleine largeur en bas, bouton « Fermer », focus piégé, Échap ferme et rend le focus au bouton Menu, `padding-bottom: env(safe-area-inset-bottom)`.
- **Animation** : aucune.

### S1. Héros `#accueil` (H)

- **But** : en 5 secondes, comprendre « le logiciel 360 des artisans du bâtiment, de la demande à l'avis Google, avec l'IA, sur le téléphone », et voir l'appli.
- **Textes** :
  - h1 (`display`) : « De l'appel du client à l'avis Google, tout s'enchaîne seul. »
  - `lead` : « Demandes, devis dictés à la voix, showroom sur la photo de la maison, chantiers et avis : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. L'IA prépare, vous validez. »
  - Fait, sur une ligne, précédé d'une icône `shield-check` 20 px blanche : « Rien ne part chez vos clients sans votre validation. »
  - Boutons : « Demander une démo » (inversé `lg`, `#demo`, icône `arrow-right`) ; « Voir le parcours en 6 étapes » (contour clair `lg`, `#parcours`).
  - Ligne meta `--on-brand-2` sous les boutons : « Pensé pour la camionnette, utilisable au bureau. »
- **Capture** : navigateur `/assets/captures/pipeline-tableau-pc.png` ; téléphone `/assets/captures/pipeline-a-faire-mobile.png`. Les deux montrent la même entreprise fictive (Menuiseries Durand) et les mêmes clients (« Lefèvre · Balma », « Garcia · Colomiers »).
- **Mise en page** :
  - < 768 : une colonne ; h1, lead, fait, boutons empilés pleine largeur, ligne meta, puis téléphone seul (240 px) centré, coupé net par le bas de la section (pas de fondu). Le téléphone porte `priority`.
  - 768 à 1 279 : h1 48 px, boutons côte à côte, navigateur pleine largeur sous le texte + téléphone en bas à droite.
  - ≥ 1 280 : 2 colonnes, texte sur 5 colonnes, visuel sur 7 ; h1 64 px ; hauteur `min(100svh - 64px, 900px)`, 640 px au moins. Le navigateur est l'image principale (LCP).
- **Animation** (une fois au chargement) : texte opacité 0 à 1 + translation Y 12 px à 0, h1 puis lead puis boutons, décalage 60 ms ; visuel : navigateur puis téléphone, translation Y 24 px, départ à 200 ms ; 480 ms, `--ease-out-expo`. Le HTML rendu côté serveur est déjà dans l'état final (pas d'`opacity: 0` dans le HTML initial) ; avec `prefers-reduced-motion`, rien ne bouge.
- **Fond** : bande pleine `--brand`, h1 et lead en blanc et `--on-brand-2`. Les cadres d'appareil restent blancs, avec l'ombre plus marquée (§ 4.4). Aucune forme décorative, aucun dégradé.
- **Pas de** vidéo, badge « Nouveau », note étoilée, chiffre d'utilisateurs, logos, illustration ni personnage.

### S2. Bande des modules vedettes `#modules-vedettes` (B)

- **But** : la carte de l'offre en un coup d'œil, chaque module avec sa couleur.
- **Textes** :
  - h2 : « Toute votre entreprise au même endroit. »
  - 8 pastilles de module (lien entier vers la section), dans cet ordre :

| Icône Lucide | Nom (h3) | Ligne meta | Lien | Pastille | Teinte |
|---|---|---|---|---|---|
| `square-kanban` | Suivi des affaires | Chaque matin, vous savez qui rappeler. | `#affaires` | — | Bleuet |
| `mic` | Devis à la voix | Vous dictez les cotes, le devis est prêt. | `#devis` | — | Soleil |
| `scan-eye` | Showroom IA | Vos fenêtres sur la photo de sa maison. | `#showroom` | — | Prune |
| `hard-hat` | Chantiers et planning | Vos poses planifiées, le PV signé sur le téléphone. | `#chantiers` | — | Indigo |
| `star` | Avis Google | Chaque chantier fini rapporte un avis. | `#avis` | — | Pomme |
| `wrench` | SAV | Un QR à scanner, le souci arrive sur le bon chantier. | `#sav` | — | Sapin |
| `sparkles` | Assistant IA | Pilotez votre entreprise en lui parlant. | `#assistant` | — | Violet |
| `route` | Le 360 : tout s'enchaîne | Une seule fiche, du premier appel au SAV. | `#parcours` | — (variante marque) | marque |

  - Sous la grille, lien texte : « Voir les {n} modules » (`#modules`, icône `arrow-down` ; `n` calculé depuis `content/modules.ts`, soit 15).
- **Carte de module** : fond `--surface`, bordure 1 px `--line`, **coins 20 px**, ombre `--shadow-card`, padding 20 px, 168 px de haut au moins ; en haut carré de 44 px à coins 12 px au **fond pastel de la teinte du module**, icône 24 px dans le ton « texte » de la teinte ; nom en `h3` ; ligne meta `--ink-2` ; en bas à droite icône `arrow-down-right` 20 px `--ink-2`. Survol : ombre `--shadow-raised`, bordure `--line-strong`, flèche en `--brand-text` (160 ms). Focus : contour 3 px sur toute la carte. Variante « Le 360 » : fond `--brand`, texte blanc et `--on-brand-2`, carré d'icône blanc à icône `--brand-text`.
- **Mise en page** : < 768, une rangée qui défile dans **son propre conteneur** (`scroll-snap`, pastilles de 240 px, la 2e visible à moitié, fondu de bord 48 px), la page ne défile jamais en largeur ; 768 à 1 279, grille 2 × 4 (cartes de 140 px de haut au moins) ; ≥ 1 280, grille 4 × 2.
- **Animation** : survol seulement.

### S3. Le 360 : le parcours en 6 étapes `#parcours` (N)

- **But** : dire ce que personne d'autre ne fait. Les logiciels de devis font la gestion, les outils d'avis font la visibilité ; Beabop relie tout parce qu'il sait quand le chantier se termine. Chaque geste de l'artisan prépare la suite.
- **Textes** :
  - h2 : « Une action, la suite se fait seule. »
  - `lead` (`--on-night-2`) : « Une seule fiche par affaire, du premier appel à l'avis Google. Rien n'est ressaisi. Exemple : 6 fenêtres chez Mme Martin. »
  - Les 6 étapes (liste ordonnée `<ol>`) :

| # | Titre (h3) | « Vous : » | « Beabop : » | Puce IA (2 lignes) |
|---|---|---|---|---|
| 1 | La demande arrive. | Rien. Mme Martin remplit le formulaire de votre site à 21 h. | L'affaire est créée, vous recevez l'e-mail, elle reçoit « Je vous rappelle dans la journée ». | — |
| 2 | Vous rappelez, vous passez. | « Joint » après l'appel. À la visite, vous dictez le métrage. | L'étape avance. Le métrage et les photos de la visite sont rangés dans l'affaire. | — |
| 3 | Elle choisit chez elle. | Vous lui envoyez le lien du Showroom. | Elle photographie sa façade, compare blanc et gris anthracite, touche « Je veux ce modèle ». Le visuel arrive dans l'affaire. | « L'IA prépare le visuel » / « Vous envoyez le lien » |
| 4 | Le devis part. | « Vérifier », puis « Envoyer ». | Les lignes du relevé sont déjà là, la TVA à 5,5 % est vérifiée. À J+7 sans réponse, « Relancer » apparaît. | « L'assistant prépare le brouillon » / « Vous vérifiez prix et TVA » |
| 5 | Signé, planifié, posé. | « Marquer accepté », puis « Planifier » la pose. | L'affaire passe en Chantiers, la pose arrive dans « Mes poses » de votre poseur. À la fin, Mme Martin lit le PV et signe au doigt sur le téléphone : « Réceptionné ». | — |
| 6 | L'avis arrive. | Rien de plus. | Le lendemain à 10 h, Mme Martin reçoit votre lien Google. Rappel à +3 jours. Son avis arrive, vous êtes prévenu, la demande s'arrête. | « L'IA propose la réponse » [Bientôt] / « Vous validez avant publication » |

  - Légende sous le fil : pastille `ok` « Fait », pastille `validate` « À valider par vous ».
  - Ligne finale meta `--on-night-2` : « Chaque étape faite prépare la suivante, sans rien ressaisir. »
- **Composant** (`Parcours360.tsx`, HTML et CSS, pas d'image ni de SVG lourd) :
  - Étape : **pastille ronde de 40 px** à la teinte de l'étape (1 Ciel, 2 Violet, 3 Prune, 4 Soleil, 5 Indigo, 6 Pomme ; numéro en 800 dans le texte posé de la teinte) ; titre `label` 700 blanc 18 px ; lignes « Vous : » et « {config.nom} : » en meta, le préfixe en 600 blanc, le reste en `--on-night-2`.
  - État de départ (avant l'animation) : pastilles en contour 2 px `--night-line`, numéro en `--on-night-2`. État final : toutes pleines.
  - Liaison : trait de 2 px `--night-line` entre les pastilles (horizontal à ≥ 1 280, vertical sous 768) avec une icône `chevron-right` (ou `chevron-down`) 16 px `--on-night-2` à mi-chemin. Jamais le caractère « → ».
  - Puce IA : **pilule** bordée 1 px `--night-line`, padding 6 × 12 px ; ligne 1 : icône `sparkles` 16 px violet clair `#c9a8f5` (7,93:1) + texte meta 600 blanc + pastille « Bientôt » éventuelle ; ligne 2 : texte meta 400 `--on-night-2` (« Vous envoyez le lien »). Jamais de dégradé pour l'IA.
- **Mise en page** : ≥ 1 280, 6 colonnes égales sur une ligne ; 768 à 1 279, 2 lignes de 3 ; < 768, frise verticale à gauche (case, trait, texte à droite), lignes de 56 px au moins.
- **Animation** (une fois, `whileInView`, `once: true`, `amount: 0.5`) : les pastilles se remplissent l'une après l'autre (contour vers plein de leur teinte), le trait se dessine (`scaleX` ou `scaleY` de 0 à 1), 120 ms par étape, environ 1 s en tout. Avec `prefers-reduced-motion` ou sans JS : tout est rempli d'emblée.

### S4. Assistant IA et MCP `#assistant` (P · Violet)

- **But** : le message central. L'artisan parle à son assistant IA, dans l'appli ou depuis l'IA qu'il utilise déjà, reliée par le protocole MCP : l'assistant répond avec ses chiffres et prépare des brouillons, l'artisan confirme. Rien ne part chez un client sans lui. (Module livré : aucune pastille « Bientôt » dans cette section.)
- **Textes** :
  - h2 : « Pilotez votre entreprise en lui parlant. »
  - `lead` : « Posez vos questions à l'assistant de l'appli, au clavier ou avec le micro du téléphone, ou depuis {assistantsExternes}, relié à Beabop grâce au protocole MCP. Il lit vos affaires, vos devis, votre planning, vos chantiers et vos SAV, répond avec vos chiffres et prépare des brouillons. Vous validez. »
  - 3 faits (icône `--violet-text` dans un carré blanc à coins 8 px) :
    1. `messages-square` — **Il répond.** « Qui pose où cette semaine ? Quels devis attendent une réponse ? Quels SAV sont à traiter ? La réponse tient en dix lignes, avec vos chiffres. »
    2. `file-pen-line` — **Il prépare, vous confirmez.** « Une demande, une note, un devis sans prix inventé ni TVA choisie à votre place, un SAV : chaque brouillon attend votre accord. »
    3. `shield-check` — **Il n'envoie rien seul.** « Pour envoyer quoi que ce soit à un client, vous ouvrez l'appli et vous validez. Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris. »
  - Ligne meta `--ink-2` sous les faits, icône `info` 16 px : « Sur le téléphone, l'entrée Assistant ; sur l'ordinateur, Ctrl+K. L'écran « Ce que l'IA peut faire » liste ses outils, module par module, et vous guide pour relier votre IA. »
  - Titre de la liste d'exemples (`label`) : « Ce que vous pouvez lui demander »
  - 7 exemples (liste `<ul>`, chaque entrée = **pilule** blanche bordée 1 px `--line`, padding 10 × 16 px, icône `message-square` 16 px `--violet-text`, texte meta 600 encre, passe à la ligne si besoin ; non cliquables) :
    1. « Quels devis n'ont pas de réponse depuis 7 jours ? »
    2. « Qui pose où cette semaine, et quels chantiers attendent une date ? »
    3. « Où en est le chantier Durand : il reste des réserves ? »
    4. « Quels SAV sont à traiter, et qu'est-ce qui revient le plus ? »
    5. « Mme Roux a appelé, son volet ne descend plus : note un SAV. »
    6. « Crée une demande : M. Leroy, porte d'entrée alu, il attend mon appel. »
    7. « Prépare un devis pour Mme Martin : 6 fenêtres PVC 1 250 par 1 350. »
- **Visuel** : composition navigateur `/assets/captures/assistant-outils-pc.png` (écran « Ce que l'IA peut faire ») + téléphone `/assets/captures/assistant-chat-mobile.png` (la conversation dans l'appli), par `CaptureAttendue` (§ 4.6). **Ces deux captures n'existent pas encore** : tant qu'elles manquent, le remplaçant est la **conversation en HTML** ci-dessous (une seule des deux formes est rendue ; si une seule capture est présente, garder la conversation).
- **Conversation en HTML** (remplaçant ; `<figure>`, `figcaption` meta `--ink-2` : « Exemple de conversation, données fictives. ») :
  - Panneau blanc, bordure 1 px `--line`, **coins 20 px**, ombre `--shadow-device`. En-tête de 52 px, filet bas `--line` : icône `sparkles` 16 px `--violet-text` + « Votre assistant IA » (700) + meta `--ink-2` « relié à {config.nom} ».
  - Messages : **bulles** à coins 16 px (coin côté émetteur à 6 px), padding 10 × 14 px. Message de l'artisan à droite, fond `--brand`, texte blanc, 80 % de large au plus, préfixe meta 600 « Vous » au-dessus. Réponse de l'assistant à gauche, fond blanc, bordure 1 px `--line`, ombre `--shadow-card`, préfixe meta 600 « Assistant ».
  - Contenu exact :
    - **Vous** : « Qu'est-ce que je pose cette semaine, et quels devis attendent une réponse ? »
    - **Assistant** : « Cette semaine, 2 poses : » puis liste : « mardi 15/12 et mercredi 16/12, Faure · Tournefeuille, Karim et Julien, date confirmée au client » ; « jeudi 17/12 matin, Blanc · Cugnaux, Karim, date pas encore confirmée ». Puis « 3 devis attendent une réponse : » et liste : « Chevalier · Muret, 3 960 €, envoyé il y a 17 jours » ; « Mercier · Saint-Orens, 8 420,37 €, il y a 10 jours » ; « Girard · Castanet-Tolosan, 12 750 €, il y a 7 jours ».
    - **Vous** : « Mme Roux a appelé : le volet roulant de la chambre ne descend plus. Note un SAV. »
    - **Assistant** : « J'ai trouvé son chantier : Roux · L'Union, réceptionné le 02/11. Voici le SAV à créer : » Suivi d'une carte : fond blanc, contour intérieur 2 px `--brand`, coins 12 px, pastille `validate` « À confirmer par vous », ligne 600 « Nouveau SAV · Roux · L'Union », ligne meta « Volet roulant de la chambre qui ne descend plus. » Aucun faux bouton dans la carte. Puis : « Rien n'est envoyé à Mme Roux. Confirmez, et le SAV arrive dans vos SAV, en « Nouveau ». »
  - Montants en chiffres tabulaires. Aucun logo d'assistant du marché ; aucun nom d'assistant dans la conversation.
- **Mise en page** : < 768, texte, faits, ligne meta, visuel (téléphone seul, ou conversation), puis exemples (liste verticale) ; 768 à 1 279, texte puis visuel pleine largeur, exemples en 2 colonnes ; ≥ 1 280, texte + faits + exemples sur les colonnes 1 à 5, visuel sur 7 à 12.
- **Animation** : aucune (pas de messages qui apparaissent un à un).

### S5. Suivi des affaires `#affaires` (B)

- **But** : aucune demande ne se perd, et l'artisan sait quoi faire maintenant.
- **Textes** :
  - h2 : « Chaque matin, vous savez qui rappeler. »
  - `lead` : « Aucune demande oubliée : qui rappeler, qui relancer, où poser demain, tout est dans « À faire » à l'ouverture. »
  - Faits :
    1. `inbox` — **Toutes vos demandes au même endroit.** « Votre site, l'agence, les plateformes : « Coller une demande » crée l'affaire en 3 tapotements. »
    2. `list-checks` — **« À faire » dès l'ouverture.** « Demandes à rappeler, visites du jour, devis à relancer à J+7, poses de demain. »
    3. `phone` — **Un tapotement après l'appel.** « « Joint », « Pas de réponse », « A rappelé » : l'étape avance et la prochaine action est prévue. »
    4. `folder-open` — **Tout le dossier sur la fiche.** « Client, adresse, photos, documents, historique, et le détail du métrage, écrit ou dicté. »
  - Scène (encadré « Exemple », § 4.6) : « Un client vous appelle à 18 h pendant que vous êtes sur un toit. Le soir, « À faire » affiche « Rappeler, maintenant » avec son numéro. Un tapotement pour appeler, un pour noter « Joint ». Le lendemain, la visite est dans la liste du jour. »
- **Capture** : navigateur `/assets/captures/fiche-affaire-pc.png` ; téléphone `/assets/captures/nouvelle-demande-mobile.png`.
- **Mise en page** : `FeatureRow`, texte à gauche, visuel à droite. < 768 : texte puis téléphone seul (260 px) centré. La scène peut passer sous les faits ou être omise à ≥ 1 280 si la section dépasse un écran.
- **Animation** : aucune.

### S6. Devis à la voix `#devis` (P · Soleil)

- **But** : on chiffre vite, à la voix sur chantier ou au clavier au bureau, sans recopier le soir.
- **Textes** :
  - h2 : « Vous dictez les cotes. Le devis est prêt. »
  - `lead` : « Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir. »
  - Faits :
    1. `mic` — **Dictée sur chaque champ.** « « Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Quatre ouvertures en deux minutes. »
    2. `zap` — **Déjà rempli depuis l'affaire.** « Client, adresse, objet, validité. « Mes articles » : votre fenêtre arrive avec son prix et sa TVA. »
    3. `percent` — **La TVA juste, ligne par ligne.** « 5,5 %, 10 % ou 20 %, totaux au centime, mentions obligatoires et formulaire de rétractation joints. »
    4. `send` — **Vérifier, puis envoyer.** « PDF à votre logo et à votre couleur. Le client dit oui : « Marquer accepté », l'affaire passe en Chantiers. »
  - Fait de l'assistant, sous la liste, sans pastille : `sparkles` — **Ou demandez-le à l'assistant.** « « Prépare un devis pour Mme Martin : 6 fenêtres PVC. » Le brouillon arrive avec vos articles et leurs prix ; vous vérifiez, vous choisissez la TVA, vous envoyez. »
  - Scène : « Dans la camionnette, vous chiffrez avec « Mes articles », vous ajoutez une remise de 5 % (6 110,00 € HT, soit − 305,50 €). Vous touchez « Vérifier », puis « Envoyer à Mme Martin ». Le devis D-2026-014 est parti avant le chantier suivant. »
- **Capture** : navigateur `/assets/captures/devis-editeur-pc.png` ; téléphone `/assets/captures/devis-verifier-mobile.png` (écran « Vérifier avant d'envoyer », « Rien ne part sans votre validation. »).
- **Mise en page** : `FeatureRow reverse` (visuel à gauche, texte à droite à ≥ 1 280).
- **Pas de** bouton « Voir un devis dicté » : aucune vidéo n'existe. Pas d'aperçu de PDF (absent, § 9).

### S7. Showroom IA `#showroom` (B)

- **But** : le moment fort de la page. Le client voit les produits de l'artisan sur la photo de sa propre maison, depuis son canapé, et l'artisan sait ce qu'il a choisi.
- **Textes** :
  - h2 : « Votre client voit vos fenêtres sur la photo de sa maison. »
  - `lead` : « Il photographie sa façade, choisit le produit et la teinte, compare avant et après. Vous savez ce qu'il a choisi avant de rappeler. »
  - 3 étapes (`<ol>`, numéro dans un rond de 36 px fond `--prune-soft`, chiffre 800 `--prune-text`) :
    1. **Votre catalogue.** « Fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos telles quelles et vos teintes : blanc, gris anthracite 7016, chêne doré. »
    2. **Un lien, il choisit.** « Vous l'envoyez par e-mail, SMS ou WhatsApp. Pas de compte à créer : il prend sa façade en photo et choisit le produit et la teinte. »
    3. **Le visuel, et son choix.** « Avant et après au curseur, à télécharger. « Je veux ce modèle » : le visuel arrive dans l'affaire et vous êtes prévenu par e-mail. »
  - Mention obligatoire, sous les étapes, icône `info` 16 px, meta 600 encre : « Visuel indicatif généré par IA, non contractuel. La couleur est proche, pas exacte : vérifiez sur un échantillon. »
  - Ligne avec pastille : « Simulateur sur votre site : chaque essai devient une demande. » [Bientôt]
  - Scène : « Mme Leroy hésite entre du blanc et du gris anthracite pour ses 6 fenêtres. Vous lui envoyez le lien le soir. Elle compare les deux teintes et touche « Je veux ce modèle » sur le gris. Le lendemain matin, le visuel est dans l'affaire : vous rappelez avec le bon devis. »
- **Captures** (une par étape, chacune dans un cadre téléphone) :
  1. `/assets/captures/showroom-catalogue-mobile.png`
  2. `/assets/captures/vitrine-produits-mobile.png`
  3. `/assets/captures/vitrine-resultat-mobile.png` (porte déjà la mention IA sur l'image)
- **Mise en page** : en haut, h2 + lead (8 colonnes au plus). Dessous, les 3 étapes : chaque étape = téléphone puis numéro, titre et texte dessous.
  - < 768 : rangée qui défile dans son propre conteneur (`scroll-snap`, téléphone de 240 px, le 2e visible à moitié, fondu de bord 48 px) ; mention et scène sous la rangée.
  - 768 à 1 279 : 3 colonnes, téléphones de 200 px.
  - ≥ 1 280 : 3 colonnes de 4, téléphones de 260 px, mention sous la rangée. La section peut prendre 2 écrans.
- **Comparateur avant / après interactif** : **ne pas le construire** tant que `config.showroomComparateur` vaut `null` (aucune vraie photo de façade n'existe). Ne jamais appeler d'IA depuis la landing.
- **Animation** : aucune.

### S8. Avis Google `#avis` (P · Pomme)

- **But** : chaque chantier réceptionné rapporte un avis, sans y penser, et dans les règles de Google.
- **Textes** :
  - h2 : « Chaque chantier fini vous rapporte un avis Google. »
  - `lead` : « La demande part seule le lendemain de la réception, avec le lien direct vers votre fiche. Vous n'avez rien à faire de plus. »
  - Faits :
    1. `clock` — **Le lendemain à 10 h.** « Puis deux rappels, à +3 et +7 jours, qui s'arrêtent dès que l'avis arrive. »
    2. `wrench` — **Les réserves d'abord.** « S'il reste des réserves à la réception, la demande attend qu'elles soient réglées. »
    3. `qr-code` — **Le QR code en fin de pose.** « Plein écran, à tendre au client. Et en image pour la carte de visite ou le camion. »
    4. `bell` — **Votre fiche Google connectée.** « Vos avis dans l'appli, un e-mail à chaque nouvel avis, rattaché au bon chantier. »
  - Fait à venir avec pastille : `sparkles` — **Réponse proposée par l'IA** [Bientôt] « Vous la relisez avant qu'elle soit publiée. »
  - Bloc règle, en HTML à côté de la capture (fond blanc, contour intérieur 2 px `--brand`, coins 12 px, padding 16 px, icône `shield-check` 20 px `--brand-text`) : titre 600 « Le même lien pour tous vos clients. » ; texte : « Quelle que soit leur satisfaction, sans tri par note, sans cadeau. C'est la règle de Google : vos avis ne risquent pas d'être retirés de votre fiche. »
  - Scène : « Mardi, vous notez « Réceptionné, sans réserve » chez M. Lambert. Mercredi à 10 h, il reçoit votre lien Google. Samedi, un rappel. Lundi, son avis arrive : vous recevez un e-mail, la demande s'arrête. »
- **Capture** : navigateur `/assets/captures/avis-fiche-demande-pc.png` ; téléphone `/assets/captures/avis-qr-mobile.png`.
- **Mise en page** : `FeatureRow`, texte à gauche, visuel à droite. Le mot « Google » écrit suffit : aucun logo Google dessiné.

### S9. Les 15 modules `#modules` (C)

- **But** : montrer l'étendue du 360, modules livrés et à venir, sans noyer le lecteur.
- **Textes** :
  - h2 : « {n} modules, une seule fiche par affaire. » (`n` calculé depuis `content/modules.ts`, soit 15.)
  - `lead` : « Vous activez seulement ceux dont vous avez besoin. Tout ce qui est fait dans l'un sert aux autres. »
  - Légende (meta) : icône `check` `--done-text` + « Disponible » ; pastille « Bientôt » + « En préparation ». La légende « Bientôt » n'apparaît que si `config.afficherBientot`.
  - 5 groupes (h3) puis cartes (h4 stylé en `h3`) : données et textes exacts au § 7.
- **Carte de module** : `Card` blanche, bordure 1 px `--line`, **coins 20 px**, ombre `--shadow-card`, padding 24 px. En haut : carré 44 px à coins 12 px au fond pastel de la teinte du module (§ 4.1) + icône 24 px dans le ton « texte » de la teinte, nom, pastille « Bientôt » si toutes ses fonctions sont à venir. Dessous : bénéfice en meta `--ink-2`. Puis `<ul>` des fonctions : les 3 premières visibles, chacune avec `check` 16 px `--done-text` (disponible) ou `clock` 16 px `--ink-2` + pastille « Bientôt » (à venir). Les suivantes dans un **Collapsible** shadcn : bouton lien 44 px « Voir les {k} autres fonctions » / « Masquer », chevron qui pivote (160 ms). Ordre des fonctions : disponibles d'abord.
- **Mise en page** : < 768, 1 colonne ; 768 à 1 279, 2 colonnes ; ≥ 1 280, 3 colonnes. Titres de groupe sur toute la largeur, 48 px au-dessus. Peut prendre 2 écrans.
- **Animation** : chevron seulement.

### S10. Chantiers et planning `#chantiers` (P · Indigo)

- **But** : montrer que le chantier se tient dans le même outil, du planning à la réception : le patron planifie, le poseur part avec sa fiche et sans un seul prix, le client signe le PV sur le téléphone. Et rassurer : l'appli tient sur le chantier comme au bureau.
- **Textes** :
  - h2 : « Vos poses planifiées, la réception signée sur place. »
  - `lead` : « La semaine de votre équipe sur un écran, une fiche de pose pour chaque poseur, et le PV signé au doigt le jour de la fin. Sur le téléphone comme sur l'ordinateur du bureau. »
  - 4 faits en grille (icône `--indigo-text` dans un carré blanc + titre `h3` 20 px + une ligne) :
    1. `calendar-days` — **Le planning des poses.** « La semaine de l'équipe, jour par jour. « À planifier » montre les chantiers qui attendent une date. »
    2. `hard-hat` — **« Mes poses » pour vos poseurs.** « Adresse, Itinéraire, Appeler, fiche de pose et plans. Jamais un montant. »
    3. `signature` — **Le PV signé sur le téléphone.** « Le client lit le PV et signe au doigt. Les réserves sont notées avec leurs photos, puis réglées une à une. »
    4. `send` — **Le client prévenu de la date.** « Vous relisez le message et vos consignes, puis il part. La veille, un rappel par e-mail, activé une fois par vous. »
  - Ligne meta `--ink-2`, icône `camera` 16 px : « Aussi : fiche de pose (matériel, consommables, plans, points d'attention), constat avant travaux, photos Avant, Pendant et Après commentées. »
  - Ligne meta `--ink-2`, icône `sun` 16 px : « Lisible en plein soleil, boutons utilisables avec des gants, l'écran complet au bureau. Appli installable sur l'écran d'accueil du téléphone. »
  - Scène : « Mardi soir, vous planifiez la pose Faure pour Karim et vous prévenez Mme Faure. Jeudi matin, Karim ouvre « Mes poses » et touche « Itinéraire ». À la fin, Mme Faure lit le PV et signe au doigt sur le téléphone de Karim : le chantier passe à « Réceptionné ». »
- **Capture** (par `CaptureAttendue`, § 4.6) : navigateur `/assets/captures/chantier-planning-pc.png` (le planning de la semaine) ; téléphone `/assets/captures/chantier-pv-mobile.png` (le PV signé au doigt). **Ces deux captures n'existent pas encore.** Remplaçant tant qu'elles manquent : navigateur `/assets/captures/fiche-affaire-journal-pc.png` et téléphone `/assets/captures/fiche-affaire-mobile.png` (gros boutons Appeler, SMS, Itinéraire), avec leur `alt` du § 9.2.
  - Si `config.photoTerrain` est renseigné : photo 4:5 à gauche (5 colonnes) avec le téléphone posé dessus, débordant de 48 px à droite ; sinon, composition navigateur + téléphone habituelle.
- **Mise en page** : ≥ 1 280, visuel 1 à 6, faits en 2 × 2 sur 8 à 12 ; 768 à 1 279, faits en 2 × 2 puis visuel ; < 768, faits en 1 colonne puis téléphone seul. La scène peut être omise à ≥ 1 280 si la section dépasse deux écrans.
- **Interdit** : écrire « fonctionne hors ligne » ou que des photos ou des notes sont gardées sans réseau (la file d'envoi est reportée : « Bientôt » au § 7) ; dire que le PV signé au doigt a une valeur légale, qu'il « vaut » un PV papier ou qu'il protège l'artisan ; parler de SMS envoyés par {config.nom} (le SMS part du téléphone de l'artisan) ; suivre ou localiser les poseurs.

### S10b. SAV `#sav` (B)

- **But** : après la pose, le souci du client arrive rangé sur le bon chantier, et le patron voit ce qui revient. Rien ne part chez le client depuis le SAV : l'artisan répond avec Appeler, SMS ou Écrire, depuis son téléphone.
- **Textes** :
  - h2 : « Un souci après la pose ? Il arrive sur le bon chantier. »
  - `lead` : « Votre client scanne le QR collé sur votre facture, décrit le souci et joint ses photos. Vous retrouvez tout sur le chantier, vous classez en deux touches, vous suivez jusqu'au bout. »
  - Faits (`FeatureRow`, teinte Sapin : carrés au fond `--sapin-soft`, icônes `--sapin-text`) :
    1. `qr-code` — **Un lien et un QR à coller partout.** « Sur vos factures, votre PV, une étiquette sur l'appareil, le camion. Pas de compte à créer pour le client. »
    2. `clipboard-paste` — **Par téléphone ou par e-mail aussi.** « Vous notez le SAV depuis la fiche du chantier, ou « Coller un e-mail » reprend le texte reçu. »
    3. `tags` — **Classé en deux touches.** « Réglage, Casse, Panne ou défaut. Sous garantie, Hors garantie ou À voir : c'est vous qui choisissez, l'appli affiche la date de réception. »
    4. `chart-column` — **Ce qui revient.** « Les SAV comptés par produit, par fournisseur et par poseur, pour le dirigeant. »
  - Fait à venir avec pastille : `calendar-clock` — **Contrats d'entretien de pompe à chaleur** [Bientôt] « Date anniversaire, rappel et visite. »
  - Scène : « Samedi, M. Petit scanne le QR collé sur sa facture : sa porte d'entrée frotte, il joint deux photos. Lundi matin, l'appli vous propose son chantier : « C'est lui ? ». Vous rattachez, vous classez « Réglage » et vous l'appelez. »
- **Capture** (par `CaptureAttendue`) : navigateur `/assets/captures/sav-fiche-pc.png` (la fiche d'un SAV) ; téléphone `/assets/captures/sav-formulaire-mobile.png` (le formulaire que le client ouvre en scannant le QR). **Ces deux captures n'existent pas encore.** Remplaçant tant qu'elles manquent : **panneau du module SAV** (§ 4.6) au format navigateur (téléphone seul sous 768 px), teinte Sapin, icône `wrench`, titre « SAV », lignes du § 9.2.
- **Mise en page** : `FeatureRow reverse` (visuel à gauche, texte à droite à ≥ 1 280) ; < 768, texte puis téléphone (ou panneau) seul.
- **Interdit** : dire que l'appli décide ou qualifie la garantie (garantie de parfait achèvement, biennale, décennale), citer une durée de garantie ; promettre une réponse ou un accusé envoyé au client ; lier le SAV à la demande d'avis (un SAV ne bloque ni ne déclenche jamais une demande d'avis).

### S11. Confiance `#confiance` (N)

- **But** : répondre aux craintes (mes données, mes clients, l'IA, Google) avec des faits vrais, sans label.
- **Textes** :
  - h2 : « Vos clients restent à vous. Rien ne part sans vous. »
  - 6 points (`<ul>` en grille, icône 20 px blanche dans un rond de 40 px bordé 1 px `--night-line` + titre 700 blanc + texte meta `--on-night-2`, filets `--night-line` entre les lignes) :
    1. `lock` — **Vos données à part.** « Chaque entreprise a ses données à part, cloisonnées dans la base elle-même, et ce cloisonnement est testé à chaque point d'entrée. »
    2. `user-check` — **Rien ne part sans votre accord.** « Vous validez chaque devis et chaque message, et une seule fois chaque modèle de message automatique. L'assistant IA prépare des brouillons, il n'envoie rien. »
    3. `users` — **Des rôles contrôlés.** « Dirigeant, bureau et poseur ont chacun leurs droits, contrôlés par le serveur. Le poseur ne voit que ses poses, jamais un montant. »
    4. `star` — **Des avis dans les règles de Google.** « Tous vos clients reçoivent le même lien, sans tri par note, sans cadeau. Vos avis ne risquent pas d'être retirés. »
    5. `shield` — **Les données de vos clients respectées.** « Information de vos clients, lien pour ne plus recevoir de messages, durées de conservation, effacement sur demande. Les photos du Showroom sont nettoyées de leur position GPS et effacées après 30 jours. »
    6. `leaf` — **Travaux d'économies d'énergie.** « Pompe à chaleur ou isolation ? La loi interdit la prospection par e-mail et SMS pour ces travaux : Beabop coupe ces envois pour vous et vous garde le QR code. »
- **Mise en page** : ≥ 1 280, 3 colonnes × 2 ; 768 à 1 279, 2 colonnes ; < 768, 1 colonne.
- **Interdit** : « hébergé en Europe », « conforme RGPD » en badge, « certifié », tout logo de label.

### S12. Témoignages `#temoignages` (C) : conditionnelle

- **Règle** : rendue **seulement** si `content/temoignages.ts` contient au moins un témoignage réel, signé, avec une date d'accord écrit. Liste vide (valeur par défaut) : la section n'existe pas, ni place vide, ni « bientôt », ni lien dans la navigation. Aucun témoignage inventé, jamais.
- **Données** : `{ nom, metier, commune, citation, photo, dateAccord }`.
- **Carte** : `Card` blanche, bordure 1 px `--line`, coins 20 px, ombre `--shadow-card`, padding 24 px (32 px à ≥ 1 280). Citation entre « » en `h3` graisse 400, 4 lignes au plus. Sous un filet : photo réelle **ronde** de 48 px (jamais de banque d'images), nom 700, métier et commune en meta `--ink-2`. Pas de guillemet géant, pas de carrousel, pas d'étoiles.
- **Textes** : h2 « Ils l'utilisent sur leurs chantiers. »
- **Mise en page** : 1 témoignage = carte large ; 2 ou 3 = 1, 2 puis 3 colonnes.
- Si S12 est rendue, garder l'alternance des fonds : S12 C, S13 B.

### S13. Tarifs `#tarifs` (B)

- **But** : montrer comment on paie (un socle + des modules à activer), sans aucun prix.
- **Textes** :
  - h2 : « Vous ne payez que les modules que vous utilisez. »
  - `lead` : « Prix à venir. Laissez votre e-mail : vous les recevrez dès leur publication. »
  - Tableau (colonnes « Module », « Ce qu'il contient », « Comment », « Prix ») ; la colonne Prix affiche « Prix à venir » tant que `prix` vaut `null` (valeur par défaut partout) :

| Module | Ce qu'il contient | Comment |
|---|---|---|
| Socle | Suivi des affaires, demandes entrantes, équipe (dirigeant et bureau), appli téléphone et PC | Toujours inclus |
| Devis et factures | Devis à la voix, PDF, articles ; factures et acomptes [Bientôt] | À activer |
| Avis et réputation | Demandes d'avis, QR code, fiche Google, alertes | À activer |
| Showroom IA | Catalogue, liens clients, rendez-vous, un nombre de visuels par mois | À activer |
| Assistant IA | Assistant dans l'appli, liaison avec {assistantsExternes}, outils de chaque module ; tableau de bord [Bientôt] | À activer |
| Chantiers et planning | Planning des poses, rôle Poseur, fiche de pose, PV signé sur le téléphone, photos | À activer |
| SAV et entretien | Formulaire et QR, suivi, « Ce qui revient » ; contrats d'entretien [Bientôt] | À activer |
| SMS | Demandes d'avis et relances par SMS | Au volume |

  - Ligne seulement si `config.urlAgence` : « Avec l'agence » / « Site, publicité, demandes qualifiées qui arrivent dans l'appli » / lien « Recevoir plus de demandes ».
  - Formulaire « Être prévenu des prix » (`PriceNotifyForm`) : champ « Votre e-mail » (requis), bouton principal « Être prévenu des prix », ligne meta « Un e-mail, pas de démarchage. », mention RGPD (S15). Envoi `type: "prix"`.
  - Bouton outline `lg` sous le tableau : « Demander une démo » (`#demo`).
- **Composant** : ≥ 768, `Table` shadcn dans une `Card` à coins 20 px et ombre `--shadow-card`, lignes de 64 px au moins, filets `--line`, en-tête fond `--surface-2` en meta 700 `--ink-2`, ligne « Socle » sur fond `--accent`, « Prix à venir » en pastille `--surface-2` ; chaque module précédé d'un point de 10 px de sa teinte (le nom reste écrit) ; tableau sur 10 colonnes centrées à ≥ 1 280. < 768 : une carte par module (nom, contenu, « Comment » et « Prix à venir » sous un filet).
- **Interdit** : tout montant, « dès … », « 0 € », essai gratuit, engagement, remise, colonne « recommandée », badge « Populaire ».

### S14. FAQ `#faq` (C)

- **But** : lever les freins avant la démo.
- **Textes** : h2 « Vos questions » ; à côté, meta : « Une autre question ? » + lien « Demandez-nous pendant la démo » (`#demo`).
- **Questions et réponses exactes** (Accordion shadcn, ouverture multiple) :
  1. **Je dois changer de logiciel de devis ?** Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans Beabop, ils se remplissent seuls depuis l'affaire.
  2. **Ça marche sur un chantier sans réseau ?** Il faut un peu de réseau pour enregistrer. Sans réseau, l'appli vous le dit, et un PV ou un constat en cours reste à l'écran, prêt à repartir avec « Réessayer ». Photos gardées sur le téléphone et envoyées au retour du réseau : [Bientôt, pastille dans la réponse]
  3. **L'IA envoie-t-elle des messages à mes clients sans moi ?** Non. L'assistant lit et prépare des brouillons (une demande, une note, un devis, un SAV), que vous confirmez. Rien ne part chez un client sans votre geste : vous validez chaque devis et chaque message, et une seule fois chaque modèle de message automatique (accusé de réception, demande d'avis, rappel la veille de la pose).
  4. **Puis-je n'envoyer la demande d'avis qu'aux clients contents ?** Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier.
  5. **Les couleurs du Showroom sont-elles exactes ?** Proches, pas exactes : chaque visuel porte la mention « visuel indicatif ». Montrez l'échantillon avant la commande.
  6. **Ma secrétaire peut-elle s'en servir au bureau ?** Oui, sur ordinateur, avec le rôle Bureau : elle prépare et envoie les devis, suit les affaires. Les réglages légaux et les messages automatiques restent au dirigeant.
  7. **Je fais de la pompe à chaleur : c'est adapté ?** Oui : étapes Aides et Mise en service, TVA à 5,5 % vérifiée. Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : Beabop coupe ces envois et vous garde le QR code pour les avis.
  8. **Et la facture électronique obligatoire ?** Beabop se branche sur une plateforme agréée pour émettre vos factures électroniques avant l'échéance légale. [Bientôt, pastille dans la réponse ; aucune date écrite]
  9. **Mes poseurs voient-ils mes prix ?** Non. Avec le rôle Poseur, ils voient seulement leurs poses : adresse, Itinéraire, Appeler, fiche de pose, plans, photos et PV. Jamais un montant.
  10. **Comment relier mon IA ?** Le dirigeant active les connexions dans les réglages, puis chacun relie son propre compte à {assistantsExternes}. L'écran « Ce que l'IA peut faire » donne l'adresse à copier et les étapes. Votre IA ne voit que ce que votre rôle permet, et vous coupez la liaison quand vous voulez.
- **Composant** : carte blanche à coins 20 px, bordure 1 px `--line`, ombre `--shadow-card`, filets `--line` entre les questions ; question = bouton pleine largeur de 64 px au moins (56 px sous 768), `label` 600 18 px, chevron 20 px à droite qui pivote de 180° (160 ms), survol fond `--surface-2` ; réponse `body` `--ink-2`, padding 0 24 px 24 px, 62 ch au plus. Entrée et Espace ouvrent.
- **Mise en page** : ≥ 1 280, titre et « Une autre question ? » sur 4 colonnes à gauche, accordéon sur 8 ; en dessous, titre puis accordéon.
- **Données structurées** `FAQPage` générées depuis les mêmes textes (sans la pastille).
- **Animation** : chevron et hauteur de la réponse (200 ms), rien d'autre.

### S15. Appel final et formulaire `#demo` (H)

- **But** : une seule action, demander une démo.
- **Textes** :
  - h2 (`display`, blanc) : « Voyons vos chantiers ensemble. »
  - `lead` (`--on-brand-2`) : « {dureeDemoMinutes} minutes, sur votre téléphone, avec vos vrais métiers. » (si `dureeDemoMinutes` vaut `null` : « Sur votre téléphone, avec vos vrais métiers. »)
  - 3 lignes meta avec `check` 16 px blanc : « Nous vous rappelons pour fixer un rendez-vous. » ; « Vous voyez l'appli sur un exemple de votre métier. » ; « Sans engagement de votre part. »
  - Formulaire (carte blanche de 448 px au plus, coins 20 px, ombre `--shadow-device`, padding 32 px, 24 px sous 768) :
    - Titre de carte (800 22 px) : « Demander une démo »
    - « Votre nom » (requis, `autocomplete="name"`)
    - « Votre entreprise » (facultatif, `autocomplete="organization"`)
    - « Téléphone » (requis, `type="tel"`, `autocomplete="tel"`, `inputmode="tel"`)
    - « E-mail » (facultatif, `type="email"`, `autocomplete="email"`)
    - « Votre métier » (`native-select` shadcn, facultatif) : Menuiserie ; Fermetures, volets et portails ; Pompe à chaleur ; Isolation et rénovation énergétique ; Autre métier du bâtiment.
    - Champ piège invisible anti-spam (`name="site"`, masqué aux humains et aux lecteurs d'écran, `tabindex="-1"`).
    - Bouton principal pilule pleine largeur 48 px : « Demander une démo ».
    - Mention RGPD (meta `--ink-2`, sous le bouton) : « {editeur.raisonSociale ou config.nom} utilise ces informations seulement pour vous rappeler au sujet de la démo. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en écrivant à {emailContact}. En savoir plus : Confidentialité. » (si `emailContact` vaut `null` : « en nous écrivant depuis la page Confidentialité »). Aucune case précochée, aucune inscription à une lettre d'information.
- **Règles du formulaire** :
  - Libellés visibles au-dessus des champs (600 14 px), champs de 48 px, corps 16 px, bordure 1 px `--line-strong`, coins 8 px, écart 16 px. `noValidate` : aucun message du navigateur.
  - Erreurs sous le champ, en `--danger-text` meta 600, avec icône `circle-alert`, `aria-describedby`, `aria-invalid` ; focus sur le premier champ en erreur. Textes : « Indiquez votre nom. » ; « Indiquez un numéro à 10 chiffres, par exemple 06 12 34 56 78. » ; « Cette adresse e-mail semble incomplète. » Téléphone accepté : 10 chiffres commençant par 0, ou +33 suivi de 9 chiffres, espaces et points ignorés.
  - Envoi : rien pendant 300 ms, puis `Spinner` dans le bouton (immobile si mouvement réduit), libellé inchangé, `aria-busy` + `aria-disabled` (pas `disabled`), second appui ignoré.
  - Envoi vers `config.formEndpoint` : `POST` JSON `{ type: "demo", nom, entreprise, telephone, email, metier, page: location.href, date: new Date().toISOString() }`.
  - Repli si `formEndpoint` vaut `null` et `emailContact` est renseigné : ouvrir `mailto:` avec objet « Demande de démo {config.nom} » et le contenu des champs ; afficher « Votre messagerie va s'ouvrir. Envoyez le message pour confirmer votre demande. »
  - Si les deux valent `null` : le formulaire s'affiche et se valide ; à l'envoi, alerte neutre (fond `--surface-2`, bordure `--line`, coins 12 px) « L'envoi n'est pas encore branché. » + avertissement dans la console ; la construction affiche aussi un avertissement.
  - Succès : la carte affiche « Merci, c'est noté. » (700 20 px) + « Nous vous rappelons pour fixer la démo. », région `aria-live="polite"`.
  - Erreur d'envoi : alerte (fond `#fdeceb`, contour 2 px `--danger`, coins 12 px, `role="alert"`) « L'envoi n'a pas marché. » + « Réessayez dans un instant. » + bouton outline « Réessayer » ; champs gardés.
  - Pas de réseau (`navigator.onLine === false` ou échec réseau) : alerte d'information (fond `--ciel-soft`, coins 12 px, icône `wifi-off` `--ciel-text`) « Pas de réseau. » + « Vos informations sont gardées : réessayez quand le réseau revient. » + « Réessayer ». Rien n'est renvoyé tout seul.
- **Mise en page** : ≥ 1 280, texte sur les colonnes 1 à 6, carte sur 8 à 12 ; en dessous, texte puis carte pleine largeur. C'est une bande pleine largeur bleu outremer ; seule la carte du formulaire est arrondie.

### S16. Pied de page (C)

- **Textes** :
  - Nom `config.nom` (800 20 px) + phrase : « Le logiciel des artisans du bâtiment, de la demande à l'avis Google. »
  - Colonne **Produit** : Suivi des affaires, Devis à la voix, Showroom IA, Chantiers et planning, Avis Google, SAV, Assistant IA, Les {n} modules, Tarifs, FAQ.
  - Colonne **Entreprise** : Demander une démo ; Se connecter (si `urlAppli`) ; Recevoir plus de demandes (si `urlAgence`).
  - Colonne **Légal** : Mentions légales (`/mentions-legales`), Confidentialité (`/confidentialite`). Pas de lien « Cookies » : il n'y en a pas.
  - Ligne du bas : « © {année} {config.nom} » à gauche ; à droite, meta : « Captures de l'application avec des données fictives. » puis « Claude est une marque d'Anthropic. » (et, si `config.chatgptEssaye`, « ChatGPT est une marque d'OpenAI. »).
- **Style** : fond `--bg`, filet haut 1 px `--line`, liens meta 600 `--ink-2`, 44 px de haut chacun, 8 px d'écart au moins, soulignés au survol. Pas de nom géant en filigrane, pas de badge.
- **Mise en page** : < 768 colonnes empilées ; 768 à 1 279, 3 colonnes ; ≥ 1 280, nom et phrase sur 4 colonnes, liens sur 8.

### Pages légales

`/mentions-legales` et `/confidentialite` : même barre et même pied, contenu dans `content/legal.ts`, titres h1 (`h2` de l'échelle), corps `body` 62 ch. En tête, alerte neutre : « Texte provisoire, en cours de relecture. » Champs inconnus écrits `[À compléter : raison sociale]`, etc., depuis `config.editeur`. Confidentialité : quelles données (formulaires), pourquoi (vous rappeler, vous prévenir des prix), combien de temps (3 ans après le dernier échange ; jusqu'à la publication des prix pour l'e-mail des tarifs), vos droits et à qui écrire, aucun cookie ni mesure d'audience. Ne pas écrire où les données sont hébergées.

---

## 6. Le bloc « 360 + IA »

Le message central se lit en trois endroits, qui doivent dire la même chose :

1. **Héros (S1)** : « L'IA prépare, vous validez. » et le fait « Rien ne part chez vos clients sans votre validation. »
2. **Parcours (S3)** : chaque geste de l'artisan déclenche la suite, avec les puces IA sous les étapes 3, 4 et 6.
3. **Assistant (S4)** : « Pilotez votre entreprise en lui parlant. » et la conversation.

Ce que fait l'IA, et ce qu'elle ne fait jamais (à respecter dans tous les textes) :

| L'IA… | Exemples | État |
|---|---|---|
| **prépare** | Visuels du Showroom | v1 |
| **prépare** (brouillons de l'assistant, confirmés par vous) | Une demande ; une note sur une affaire ; un devis brouillon (articles de « Mes articles » avec leur prix, ou lignes « À chiffrer », jamais de TVA choisie) ; un SAV ; une note sur un SAV | v1 |
| **prépare** | Lignes de devis à partir de la photo d'un devis fournisseur ; réponses aux avis ; relances ; résumé et tri des demandes | Bientôt |
| **répond** | Questions sur vos « À faire », affaires, devis, articles, demandes d'avis, planning, chantiers et SAV, dans l'appli ou depuis {assistantsExternes} relié par MCP | v1 |
| **n'envoie jamais rien seule** | Tout message vers un client part d'un modèle que vous avez validé ou d'un geste de votre part. L'assistant ne fait aucun geste qui engage : ni envoi, ni signature, ni réception, ni suppression. C'est une règle du produit, pas une option. | v1 |

Ce qui se fait seul après chaque geste (référence pour S3 et S9) :

| Ce que vous faites | Ce qui se fait seul | État |
|---|---|---|
| Rien (la demande arrive du site) | Affaire créée, alerte par e-mail, accusé au client, « Rappeler, maintenant » | v1 |
| « Joint » après l'appel | L'étape avance, la prochaine action est prévue | v1 |
| Le client touche « Je veux ce modèle » | Visuel dans l'affaire, pastille « Le client a choisi », e-mail à vous | v1 |
| « Envoyer » le devis | Affaire à « Devis envoyé », montant repris, relance prévue à J+7 | v1 |
| « Marquer accepté » | Affaire en Chantiers à « À commander », autres devis « Plus valables » | v1 |
| « Planifier » la pose | Affaire à « Pose prévue », pose dans le planning et dans « Mes poses » de l'équipe | v1 |
| « Envoyer » la confirmation de date (après relecture) | La veille de la pose à 17 h, rappel par e-mail, si vous l'avez activé une fois | v1 |
| « Réceptionné », ou PV signé au doigt | Affaire à « Réceptionné », PV en PDF dans le dossier ; demande d'avis le lendemain à 10 h, rappels à +3 et +7 jours (après les réserves s'il y en a) | v1 |
| Le client scanne le QR du SAV | SAV « Nouveau », alerte par e-mail au dirigeant et au bureau, chantier proposé (« C'est lui ? ») | v1 |
| « Payé » | Chantier soldé, facture de solde prête à vérifier | Bientôt (facture) |

Vocabulaire de l'IA : « l'IA prépare », « l'IA propose », « votre assistant IA », « vous validez », « vous confirmez ». Jamais « IA autonome », « automatisation intelligente », « propulsé par l'IA », « agent ». Le mot « MCP » apparaît une fois dans le lead de S4 et une fois dans S9, toujours expliqué (« grâce au protocole MCP »). **Noms d'assistants** : seulement « Claude » et, si `config.chatgptEssaye`, « ChatGPT », en texte, là où le § 5 écrit `{assistantsExternes}` (S4, S13, FAQ 10, § 7) et dans la mention des marques du pied ; jamais de logo, jamais « partenaire », « officiel », « certifié » ni « recommandé par ». Aucun autre nom d'assistant du marché.

---

## 7. Les modules

`content/modules.ts` : 15 modules, 5 groupes. L'état d'un module est **calculé** : « bientot » si toutes ses fonctions le sont. La pastille suit la règle du § 4.6.

### 7.1 Modules

| # | Groupe | Icône Lucide | Nom | Bénéfice (phrase exacte) |
|---|---|---|---|---|
| 1 | Recevoir les demandes | `inbox` | Site et demandes entrantes | Toutes vos demandes arrivent au même endroit, quelle que soit leur origine, sans recopier un numéro. |
| 2 | Recevoir les demandes | `square-kanban` | Suivi des affaires | Aucune demande oubliée, et chaque matin vous savez qui rappeler, qui relancer et où poser. |
| 3 | Vendre | `mic` | Devis à la voix | Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir. |
| 4 | Vendre | `scan-eye` | Showroom IA | Votre client voit vos fenêtres sur la photo de sa maison, depuis son canapé, et vous savez ce qu'il a choisi. |
| 5 | Vendre | `message-square-text` | Relances et SMS | Les relances se font sans que vous y pensiez, et toujours avec vos mots validés une fois. |
| 6 | Poser et facturer | `hard-hat` | Chantiers et planning | Chaque pose planifiée, chaque poseur avec sa fiche, la réception signée sur place, sans tableau blanc. |
| 7 | Poser et facturer | `receipt` | Facturation et acomptes | Du devis signé à la facture de solde sans ressaisir, et sans piège sur l'acompte. |
| 8 | Poser et facturer | `hand-coins` | Aides et primes | Le reste à charge fait signer. |
| 9 | Poser et facturer | `shield-check` | Documents de l'entreprise | Ne jamais envoyer un devis avec une assurance périmée. |
| 10 | Fidéliser | `star` | Avis et réputation Google | Chaque chantier fini vous rapporte un avis, sans que vous ayez à y penser. |
| 11 | Fidéliser | `wrench` | SAV et entretien | Le souci signalé après la pose arrive rangé sur le bon chantier, et vous voyez ce qui revient. |
| 12 | Fidéliser | `map-pin` | Visibilité Google | Plus de visibilité locale avec les mêmes clients contents. |
| 13 | Fidéliser | `user-round` | Espace client | Moins d'appels « où en est mon chantier ? ». |
| 14 | Piloter | `sparkles` | Assistant IA et MCP | Vous posez une question à votre assistant IA, il vous répond avec vos chiffres et prépare le travail ; vous validez. |
| 15 | Piloter | `users` | Équipe et rôles | Chacun fait sa part, et vos clients restent chez vous. |

Vérifie que chaque nom d'icône existe dans la version de `lucide-react` installée ; sinon prends la plus proche (`kanban`, `house`, `hard-hat` ou `construction`).

### 7.2 Fonctions (texte exact, état)

**1. Site et demandes entrantes**
| Fonction | État |
|---|---|
| Formulaire de votre site : la demande arrive seule dans l'appli, avec une alerte par e-mail. | v1 |
| Demandes relayées par l'agence partenaire (publicité Facebook, Instagram, Google). | v1 |
| « Coller une demande » : l'e-mail d'une plateforme de mise en relation devient une affaire en 3 tapotements. | v1 |
| Saisie rapide au téléphone : nom, numéro, métier, en quelques secondes. | v1 |
| Client déjà connu reconnu : sa nouvelle demande rejoint son affaire en cours, sans doublon. | v1 |
| Page de demande pour l'artisan sans site. | Bientôt |
| Notification sur le téléphone. | Bientôt |
| Réceptionniste IA : l'appel manqué est repris, le client laisse sa demande, elle arrive dans l'appli. | Bientôt |

**2. Suivi des affaires**
| Fonction | État |
|---|---|
| Deux tableaux lisibles sur téléphone : Ventes (Nouvelle demande, Contacté, Visite technique, Devis envoyé) et Chantiers (À commander, Pose prévue, Réceptionné, Soldé). | v1 |
| « À faire » à l'ouverture : demandes à rappeler, visites du jour, devis à relancer à J+7, poses de demain. | v1 |
| Un tapotement pour noter le résultat d'un appel : « Joint », « Pas de réponse », « A rappelé ». | v1 |
| Fiche de l'affaire : client, adresse, métier, photos, documents, historique, détail et métrage écrit ou dicté. | v1 |
| Motif obligatoire quand une affaire est perdue, pour savoir pourquoi vous perdez. | v1 |
| Étapes propres à votre métier : Aides et Mise en service pour la pompe à chaleur. | v1 |
| Affaires qui dorment signalées. | Bientôt |
| « Rouvrir » une affaire perdue. | Bientôt |
| Ajout à l'agenda du téléphone. | Bientôt |

**3. Devis à la voix**
| Fonction | État |
|---|---|
| Devis ouvert depuis l'affaire en 1 tapotement, déjà rempli : client, adresse, objet, validité. | v1 |
| Lignes notées comme un relevé : pièce, largeur × hauteur en mm, quantité. Le prix peut attendre : la ligne reste « À chiffrer ». | v1 |
| Dictée sur chaque champ, avec le micro du téléphone. | v1 |
| TVA 5,5 / 10 / 20 % ligne par ligne, avec la question « Le logement a-t-il plus de 2 ans ? ». | v1 |
| Totaux au centime, mentions obligatoires (assurance décennale, médiateur), formulaire de rétractation joint, franchise en base gérée. | v1 |
| « Mes articles » : tapez « fen », votre fenêtre PVC 2 vantaux arrive avec son prix et sa TVA. | v1 |
| PDF à votre logo et à votre couleur, envoyé par e-mail après « Vérifier avant d'envoyer ». | v1 |
| « Marquer accepté » : l'affaire passe seule en Chantiers. | v1 |
| Version 2 ou deuxième devis (bon, mieux, premium) sur la même affaire. | v1 |
| Devis brouillon préparé par l'assistant à partir de votre description : vos articles avec leur prix, ou des lignes « À chiffrer ». Il ne choisit jamais la TVA ; vous vérifiez et vous envoyez. | v1 |
| Photo d'un devis fournisseur : l'IA propose les lignes, vous les validez une à une. | Bientôt |
| Signature électronique par le client sur son téléphone. | Bientôt |
| Options à cocher dans un seul devis, coefficient de marge, modèles de devis. | Bientôt |
| Import de vos tarifs Excel. | Bientôt |
| Visuel du Showroom joint au devis. | Bientôt |

**4. Showroom IA**
| Fonction | État |
|---|---|
| Votre catalogue : fenêtres, portes d'entrée, volets roulants, portails, portes de garage, avec vos photos telles quelles et vos teintes. | v1 |
| Un lien pour un client précis, par e-mail, SMS ou WhatsApp. Pas de compte à créer pour le client. | v1 |
| Le client prend sa façade en photo, choisit produit et teinte : 2 visuels avant / après, à télécharger. | v1 |
| « Je veux ce modèle » : le visuel arrive dans l'affaire, la pastille « Le client a choisi » s'allume, vous recevez un e-mail. | v1 |
| « Montrer en rendez-vous » : la même page sur votre téléphone, devant le client. | v1 |
| Mention « visuel indicatif » sur chaque visuel. | v1 |
| Simulateur sur votre site : chaque essai devient une demande. | Bientôt |
| Catalogues fabricants préremplis. | Bientôt |
| Plusieurs produits sur une même façade. | Bientôt |
| Relance d'un lien non ouvert. | Bientôt |

**5. Relances et SMS**
| Fonction | État |
|---|---|
| « Relancer » à J+7 dans « À faire » pour chaque devis envoyé. | v1 |
| Accusé de réception par e-mail à chaque nouvelle demande : « Je vous rappelle dans la journée ». | v1 |
| Demandes d'avis et rappels par e-mail ou SMS. | v1 |
| Chaque message automatique part d'un modèle que vous avez validé une fois ; le client peut se désinscrire en un tapotement. | v1 |
| Relance automatique des devis par e-mail. | Bientôt |
| Accusé de réception par SMS. | Bientôt |
| Alerte « devis ouvert par le client ». | Bientôt |

**6. Chantiers et planning**
| Fonction | État |
|---|---|
| Planning des poses : la semaine de l'équipe, jour par jour, sur l'ordinateur et sur le téléphone ; « À planifier » liste les chantiers qui attendent une date. | v1 |
| Une pose : une date, un créneau, un nombre de jours et une équipe ; une double pose est signalée. | v1 |
| Rôle Poseur avec « Mes poses » : adresse, Itinéraire, Appeler, fiche de pose, photos et PV, jamais un montant. | v1 |
| Fiche de pose : matériel, consommables, plans, points d'attention. | v1 |
| Prévenir le client de la date : vous relisez le message et vos consignes, il part par e-mail, ou par SMS depuis votre téléphone. | v1 |
| Rappel la veille de la pose par e-mail, activé une fois par vous, à couper quand vous voulez. | v1 |
| Constat avant travaux, signé sur le téléphone. | v1 |
| PV de réception lu par le client et signé au doigt, rangé en PDF dans le dossier ; réserves avec photos, réglées une à une. | v1 |
| Photos Avant, Pendant et Après travaux, commentées. | v1 |
| Tableau Chantiers : À commander (livraison en date ou en semaine, « S14 »), Pose prévue, Posé, Mise en service, Réceptionné avec ou sans réserves. | v1 |
| Photos prises sans réseau, envoyées au retour du réseau. | Bientôt |
| Synchronisation avec Google Agenda ou Outlook. | Bientôt |
| SMS de confirmation et de rappel envoyés pour vous. | Bientôt |
| Dossier photos en PDF pour vos dossiers d'aides. | Bientôt |
| Prise de rendez-vous en ligne pour la visite technique. | Bientôt |

**7. Facturation et acomptes**
| Fonction | État |
|---|---|
| Acompte noté à la signature, « Payé » en un geste à la fin du chantier. | v1 |
| Alerte légale : signé chez le client, aucun paiement avant le 8e jour (« Pas d'acompte avant le 14/12 »). | v1 |
| Facture d'acompte, facture de solde depuis le devis signé, avoir, numéros sans trou. | Bientôt |
| Demande d'acompte par e-mail avec votre IBAN, au premier jour permis ; paiement en ligne. | Bientôt |
| Suivi payé / impayé, relances d'impayés, fichier pour le comptable. | Bientôt |
| Facture électronique, par une plateforme agréée. | Bientôt |

**8. Aides et primes**
| Fonction | État |
|---|---|
| Suivi du dossier MaPrimeRénov' ou CEE : à monter, déposé, accordé, versé. | Bientôt |
| Reste à charge sur le devis. | Bientôt |
| Simulateur d'aides. | Bientôt |

**9. Documents de l'entreprise**
| Fonction | État |
|---|---|
| Décennale, RGE et Kbis au même endroit. | Bientôt |
| Alerte avant l'échéance, en tête de « À faire ». | Bientôt |
| Mention RGE sur le devis. | Bientôt |

**10. Avis et réputation Google**
| Fonction | État |
|---|---|
| La demande d'avis part seule le lendemain de la réception, à 10 h, avec le lien direct vers votre fiche Google. | v1 |
| Deux rappels, à +3 et +7 jours, qui s'arrêtent dès que l'avis est reçu. | v1 |
| Réserves à la réception : la demande attend qu'elles soient réglées. | v1 |
| QR code plein écran à montrer au client, image à télécharger pour la carte de visite ou le camion. | v1 |
| Fiche Google connectée : vos avis dans l'appli, alerte par e-mail à chaque nouvel avis, « Associer à un chantier ». | v1 |
| Envoi par SMS. | v1 |
| Réponse proposée par l'IA, que vous relisez avant publication ; publication depuis l'appli. | Bientôt |
| Enquête de satisfaction séparée. | Bientôt |
| Vos avis affichés sur votre site. | Bientôt |
| Plaques NFC. | Bientôt |
| Facebook et Pages Jaunes. | Bientôt |
| Comparaison aux concurrents de votre secteur. | Bientôt |

**11. SAV et entretien**
| Fonction | État |
|---|---|
| Un lien et un QR code de votre entreprise, à coller sur vos factures, votre PV, une étiquette sur l'appareil ou votre camion. | v1 |
| Le client décrit son souci et joint ses photos, sans compte à créer. | v1 |
| SAV noté depuis la fiche du chantier, ou « Coller un e-mail » : le texte reçu devient un SAV. | v1 |
| Le bon chantier proposé (« C'est lui ? ») : vous confirmez le rattachement. | v1 |
| Classé en deux touches : Réglage, Casse, Panne ou défaut ; Sous garantie, Hors garantie, À voir. Vous choisissez, l'appli affiche la date de réception. | v1 |
| Suivi : Nouveau, En cours, Réglé ou Sans suite, avec notes et photos. | v1 |
| « Ce qui revient » : les SAV comptés par produit, par fournisseur et par poseur, pour le dirigeant. | v1 |
| Alerte par e-mail à chaque déclaration. | v1 |
| Contrats d'entretien de pompe à chaleur : date anniversaire, rappel, visite. | Bientôt |
| Adresse e-mail dédiée : l'e-mail du client devient un SAV, pièces jointes comprises. | Bientôt |
| Messages de suivi au client (« Passage prévu jeudi »), validés à chaque envoi. | Bientôt |
| QR propre à chaque chantier, imprimé sur le PV. | Bientôt |

**12. Visibilité Google**
| Fonction | État |
|---|---|
| Visuels de vos meilleurs avis, prêts pour la fiche Google et les réseaux. | Bientôt |
| Thèmes qui reviennent dans vos avis : ponctualité, propreté. | Bientôt |

**13. Espace client**
| Fonction | État |
|---|---|
| Suivi des étapes par le client. | Bientôt |
| Documents et date de pose, sans vous appeler. | Bientôt |

**14. Assistant IA et MCP**
| Fonction | État |
|---|---|
| Un assistant dans l'appli : l'entrée Assistant sur le téléphone, Ctrl+K sur l'ordinateur, « Demander à l'assistant » sur la fiche et le devis. Vous tapez ou dictez avec le micro du clavier. | v1 |
| Relié à {assistantsExternes} grâce au protocole MCP : le dirigeant active les connexions, chacun relie son compte et peut couper la liaison. | v1 |
| Il lit vos « À faire », affaires, devis, articles, demandes d'avis, planning, chantiers et SAV, et répond avec vos chiffres. | v1 |
| Il prépare des brouillons, que vous confirmez : une demande, une note, un devis sans prix inventé ni TVA choisie, un SAV. | v1 |
| Rien ne part chez un client : pour envoyer, vous ouvrez l'appli et vous validez. | v1 |
| Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris. | v1 |
| Écran « Ce que l'IA peut faire » : ses outils, module par module, et comment relier votre IA. | v1 |
| Conversations gardées 30 jours, effaçables quand vous voulez. | v1 |
| Tableau de bord : devis signés, taux de transformation, demandes par origine, avis. | Bientôt |
| Résumé et tri des demandes par l'IA : urgence, budget. | Bientôt |

**15. Équipe et rôles**
| Fonction | État |
|---|---|
| Invitation d'un membre par e-mail, retrait ou changement de rôle à tout moment. | v1 |
| Rôles Dirigeant et Bureau : le bureau prépare et envoie, le dirigeant garde les réglages légaux et les messages automatiques. | v1 |
| Plusieurs entreprises avec un seul compte, chacune séparée. | v1 |
| Rôle Poseur : ses poses, sa fiche de pose, ses photos et le PV, jamais un montant. | v1 |
| Changer d'entreprise sans se déconnecter. | Bientôt |
| Double authentification ; connexion par Google ou Apple. | Bientôt |

---

## 8. Règles absolues

1. **Aucun faux témoignage, logo client, logo partenaire, chiffre de résultat** (« +10 000 artisans », « 4,9/5 », « +46 % d'avis », « 2 h gagnées par jour »), aucune note moyenne, aucun nombre d'utilisateurs, aucune photo de banque d'images présentée comme un client, aucun tableau de bord inventé qui n'est pas l'appli.
2. **Aucun prix**, même indicatif, même « à partir de ». Tout prix vaut `null` et s'affiche « Prix à venir ».
3. **Pas d'« hébergé en Europe »**, ni « vos données restent en France / en Europe », ni « tout reste en Europe », nulle part (page, pages légales, métadonnées).
4. **Showroom** : la mention « Visuel indicatif généré par IA, non contractuel » accompagne chaque visuel du Showroom montré sur la page.
5. **Pastille « Bientôt »** sur chaque fonction ou module à venir, selon `config.afficherBientot` (§ 4.6). Aucune autre forme de « bientôt disponible ».
6. **Validation humaine visible** : chaque fois que l'IA ou un automatisme apparaît, « vous validez » ou « Rien ne part sans votre validation. » l'accompagne.
7. **Accessibilité** : contrastes AA au minimum (viser AAA pour le texte, valeurs du § 4.1) ; cibles de **44 × 44 px** au moins avec 8 px d'écart ; tout au clavier (lien d'évitement, ordre de tabulation = ordre visuel, focus 3 px `--brand-text` décalé de 2 px, blanc sur **H** et **N**, jamais caché par la barre collante, menu fermable par Échap avec retour du focus) ; la couleur n'est jamais seule (chaque pastille, chaque teinte de module a son texte) ; `alt` utiles ; `lang="fr"` ; **`prefers-reduced-motion`** respecté (tout dans l'état final, aucune translation, défilement non animé) ; aucun contenu qui dépend d'une animation pour apparaître. axe-core : 0 violation WCAG 2.2 AA à 390 et 1 440 px.
8. **Lighthouse mobile ≥ 90** dans les 4 catégories (viser Accessibilité, Bonnes pratiques et SEO à 100). LCP < 2,5 s, CLS < 0,05, INP < 200 ms. Images avec `width`, `height` et `sizes` exacts (exemple navigateur du héros : `(min-width: 1280px) 680px, (min-width: 768px) 90vw, 1px` ; téléphone : `(min-width: 1280px) 280px, 260px`). Budget : héros ≤ 200 Ko et page ≤ 1,2 Mo à 390 px ; JS propre à la page ≤ 90 Ko gzip ; `"use client"` seulement pour la barre (menu et lien actif), le parcours animé, le héros animé, l'accordéon, les Collapsible et les formulaires.
9. **Vocabulaire** : chantier, demande, devis, pose, réception, relancer, avis Google, métrage, cotes, « sur votre téléphone », « dans la camionnette », « vous validez ». Jamais : lead, pipeline (dans un titre), workflow, process, solution digitale, transformation numérique, booster, révolutionner, disruptif, dashboard, KPI, onboarding, setup, SaaS, plateforme tout-en-un, automatisation intelligente, IA autonome, « 5 étoiles garanties », « filtrer les avis négatifs ».
10. **Formes interdites** (pour ne pas faire « modèle IA ») : dégradés, halos, verre dépoli, grain, formes décoratives flottantes (blobs, vagues, confettis), illustrations et personnages ; rangées de trois cartes identiques « icône dans un rond + titre + 2 lignes » ; surtitres en capitales ; mots de titre colorés ; ombres colorées ; flèche dans un rond ; rayons au-delà de 20 px (sauf pilules et téléphone) ; sections qui apparaissent au défilement, parallaxe, défilement en boucle, compteurs qui montent, carrousels, onglets qui tournent seuls, inclinaison 3D, captures qui zooment, curseur personnalisé, emoji. Animations autorisées : entrée du héros, remplissage du parcours, survols, chevrons ; rien d'autre.
11. **Aucune reprise de guest-suite.com ni de monday.com** : ni texte, ni image, ni logo, ni illustration, ni police. Guest Suite : ni couleur framboise, ni effets signature (nuage de requêtes qui défile, anneau de score, boutons pilules à flèche ronde). monday.com : ni violet `#6161ff`, ni vert `#00c875`, orange `#fdab3d`, rouge `#e2445c`, ni Poppins, ni Figtree, ni logo en points de couleur, ni personnages 3D, ni tableau « à la monday » recoloré. Rien ne doit faire croire à un produit de l'une ou l'autre. Les fichiers de `reference/` ne sont jamais publiés ni importés dans le code.
12. **Nom** : `config.nom` partout, jamais « Beabop » écrit en dur dans un composant.
13. **Ne pousse rien en ligne, ne déploie pas et ne supprime aucun fichier fourni sans l'accord d'Idriss.**

---

## 9. Les assets

### 9.1 Mise en place

Idriss copie le dossier `assets/` dans `public/` du nouveau projet (soit `public/assets/captures/`, `public/assets/reference/` et `public/assets/fonts/`). Ta première action :
1. déplacer `public/assets/reference/` vers `reference/` à la racine (hors de `public/` : ces captures d'un concurrent ne doivent jamais être servies) ;
2. déplacer `public/assets/fonts/plus-jakarta-sans-*.woff2` et `OFL-plus-jakarta-sans.txt` vers `src/app/fonts/` (§ 4.2).

Les captures viennent du vrai front de l'appli **dans son style refondu** (« Le tableau aimanté », refaites le 12/12/2026, mêmes noms qu'avant), sur des données fictives (entreprise « Menuiseries Durand », Toulouse ; téléphones en 06 00 00 …, e-mails en `@exemple.fr`). PC : 1 440 × 900. Mobile : 390 × 844 à l'échelle 2, soit 780 × 1 688. Toutes en PNG de 200 Ko au plus. **Six captures sont attendues** (Chantier, SAV, assistant) : elles n'existent pas encore ; le coordinateur les ajoutera sous les noms du § 9.2, aux mêmes formats. En attendant, `CaptureAttendue` affiche le remplaçant prévu (§ 4.6).

### 9.2 Captures utilisées

| Fichier (`/assets/captures/`) | Section | Cadre | `alt` |
|---|---|---|---|
| `pipeline-tableau-pc.png` | S1, image OG | navigateur | Tableau des affaires en quatre colonnes : Nouvelle demande, Contacté, Visite technique, Devis envoyé, avec la prochaine action de chaque client. |
| `pipeline-a-faire-mobile.png` | S1 | téléphone | Écran À faire sur téléphone : rappels en retard et appels à passer maintenant, avec de grands boutons Appeler. |
| `fiche-affaire-pc.png` | S5 | navigateur | Fiche d'une affaire : client et commune, étape Devis envoyé, boutons Appeler, SMS, Itinéraire et action du moment, Relancer. |
| `nouvelle-demande-mobile.png` | S5 | téléphone | Saisie rapide d'une nouvelle demande sur téléphone : téléphone, nom, commune, souhait du client. |
| `devis-editeur-pc.png` | S6 | navigateur | Éditeur de devis : lignes avec pièce, dimensions en millimètres, quantité, prix et TVA à 5,5, 10 ou 20 %, total TTC en bas. |
| `devis-verifier-mobile.png` | S6 | téléphone | Écran Vérifier avant d'envoyer : adresse de la cliente, message et récapitulatif du devis. Rien ne part sans votre validation. |
| `showroom-catalogue-mobile.png` | S7 étape 1 | téléphone | Catalogue du Showroom sur téléphone : fenêtres, porte d'entrée et volets roulants avec leurs teintes. |
| `vitrine-produits-mobile.png` | S7 étape 2 | téléphone | Page du client : il choisit le produit et la teinte, ici gris anthracite, pour la photo de sa façade. |
| `vitrine-resultat-mobile.png` | S7 étape 3 | téléphone | Visuel avant et après de la façade avec les nouvelles fenêtres, curseur de comparaison et bouton Je veux ce modèle. Visuel indicatif généré par IA, non contractuel. |
| `avis-fiche-demande-pc.png` | S8 | navigateur | Bloc Avis d'un chantier réceptionné : demande envoyée le 05/12, rappels prévus, bouton Montrer le QR. |
| `avis-qr-mobile.png` | S8 | téléphone | QR code plein écran à montrer au client pour qu'il laisse son avis Google. |
| `fiche-affaire-journal-pc.png` | S10 (remplaçant) | navigateur | Fiche d'une affaire sur ordinateur : action du moment, devis et projet à gauche, journal daté de tout ce qui s'est passé à droite. |
| `fiche-affaire-mobile.png` | S10 (remplaçant) | téléphone | Fiche d'une affaire sur téléphone : gros boutons Appeler, SMS et Itinéraire, puis l'action du jour. |

**Captures attendues** (n'existent pas encore ; noms fixés, à ajouter par le coordinateur dans `assets/captures/`, mêmes formats, mêmes données fictives) :

| Fichier (`/assets/captures/`) | Ce qu'elle doit montrer | Section | Cadre | `alt` | Remplaçant tant qu'elle manque |
|---|---|---|---|---|---|
| `chantier-planning-pc.png` | Le planning de la semaine sur PC : jours en colonnes, poses avec client, commune, créneau et équipe | S10 | navigateur | Planning des poses de la semaine : chaque jour, les chantiers avec leur commune, leur créneau et l'équipe de pose. | `fiche-affaire-journal-pc.png` |
| `chantier-pv-mobile.png` | Le PV de réception sur téléphone, au moment de la signature au doigt du client, avec une réserve notée | S10 | téléphone | PV de réception sur téléphone : le client lit le texte, une réserve est notée avec sa photo, il signe au doigt. | `fiche-affaire-mobile.png` |
| `sav-fiche-pc.png` | La fiche d'un SAV sur PC : chantier rattaché, date de réception, « Le problème » et « Prise en charge », photos du client, notes | S10b | navigateur | Fiche d'un SAV : le chantier rattaché, le classement Réglage et Sous garantie choisi par l'artisan, les photos envoyées par le client. | Panneau du module SAV (teinte Sapin, icône `wrench`, titre « SAV » ; lignes : « Déclaré par le client avec ses photos », « Rattaché au bon chantier », « Classé et suivi jusqu'au bout ») |
| `sav-formulaire-mobile.png` | Le formulaire que le client ouvre en scannant le QR, sur téléphone | S10b | téléphone | Formulaire de déclaration d'un SAV sur téléphone : le client décrit son souci et ajoute ses photos. | Même panneau du module SAV, au format téléphone |
| `assistant-chat-mobile.png` | Une conversation avec l'assistant dans l'appli, sur téléphone, avec une carte à confirmer | S4 | téléphone | Conversation avec l'assistant sur téléphone : il répond avec les poses de la semaine et propose un SAV à confirmer. | Conversation en HTML de S4 |
| `assistant-outils-pc.png` | L'écran « Ce que l'IA peut faire » sur PC : outils par module, adresse à copier, compte connecté (données fictives) | S4 | navigateur | Écran Ce que l'IA peut faire : les outils de l'assistant module par module, et les étapes pour relier votre IA. | Conversation en HTML de S4 |

### 9.3 Captures en réserve (fournies, non utilisées par défaut)

| Fichier | Contenu | Remarque |
|---|---|---|
| `pipeline-tableau-mobile.png` | Tableau des affaires sur téléphone, pastilles d'étape | Remplaçant possible du téléphone de S1 |
| `pipeline-a-faire-pc.png` | « À faire » du jour sur PC | — |
| `nouvelle-demande-pc.png` | Saisie rapide sur PC | — |
| `fiche-affaire-journal-mobile.png` | Journal de l'affaire sur téléphone | — |
| `devis-totaux-pc.png` | Totaux HT, TVA par taux, TTC | Remplaçant de l'aperçu du PDF si besoin |
| `devis-verifier-pc.png` | « Vérifier avant d'envoyer » sur PC | — |
| `devis-editeur-mobile.png`, `devis-totaux-mobile.png` | Devis sur téléphone, barre du total avec Aperçu et Envoyer | Remplaçants possibles du téléphone de S6 |
| `showroom-catalogue-pc.png`, `vitrine-produits-pc.png`, `vitrine-resultat-pc.png` | Showroom sur PC | `vitrine-resultat-pc.png` peut servir en navigateur à ≥ 1 280 si S7 manque de poids |
| `avis-fiche-demande-mobile.png`, `avis-fiche-recu-pc.png`, `avis-fiche-recu-mobile.png` | Bloc Avis, demandé ou reçu | — |
| `avis-activation-pc.png`, `avis-activation-mobile.png`, `avis-activation-fiche-google-pc.png`, `avis-activation-fiche-google-mobile.png` | Activation des demandes d'avis et fiche Google | — |
| `avis-qr-pc.png` | QR plein écran sur PC | Peu utile |

Limites : les écrans Avis sont ceux du module livré, sur des vues fictives, avec le QR fictif des maquettes ; les images du Showroom sont des **dessins d'exemple**, pas des photos ; aucun aperçu du PDF du devis.

### 9.4 Références (inspiration seulement)

`reference/guest-suite-1440-hero.png`, `guest-suite-1440-full.png`, `guest-suite-390-hero.png`, `guest-suite-390-full.png`. Ce qu'on en retient : l'ordre (héros, carte des modules, modules un par un, le système qui les relie, preuves, tarifs, FAQ, appel final, pied), des titres très grands et très gras face à un texte calme, le produit visible dès le premier écran, un bouton principal évident répété au même endroit, une colonne et des boutons pleine largeur sur mobile, une finition soignée partout. Mesures relevées chez eux à 1 440 px : conteneur 1 152 px, h1 60 px, corps 16 / 24 px. Rien d'autre.

**monday.com** (aucune capture fournie, n'en ajoute pas, ne va pas sur leur site) : on n'en garde que l'esprit décrit au § 4 (héros coloré, fonds pastel par section, captures dans des cadres arrondis à ombre douce, boutons pilule, pastilles de statut pleines). Leur palette, leur police, leurs illustrations et leurs textes sont interdits (§ 8, règle 11).

### 9.5 Assets manquants et remplaçants

| Manque | Remplaçant en attendant |
|---|---|
| Photos réelles sous licence (chantier, camionnette, mains sur un téléphone) pour S10 | Composition navigateur + téléphone avec les captures ; `config.photoTerrain = null` |
| Captures du Chantier, du SAV et de l'assistant (6 fichiers, § 9.2) | Remplaçants du § 9.2 par `CaptureAttendue` ; avertissement à la construction ; aucune fausse interface |
| Photos réelles de façade avant / après pour un comparateur interactif du Showroom | Les 3 téléphones de S7 ; pas de comparateur (`config.showroomComparateur = null`) |
| Aperçu du PDF du devis | Rien : le fait « PDF à votre logo » reste en texte. Si un visuel manque, `devis-totaux-pc.png` |
| Logo | `assets/brand/beabop-logo-horizontal.svg` (et `-blanc` sur fond foncé), D123 |
| Image de partage `og-beabop.png` (1 200 × 630) | Fournie : `assets/brand/og-image-1200x630.png` (D123) |
| Favicon | Fourni : `src/app/icon.svg` = `assets/brand/beabop-symbole.svg`, `src/app/apple-icon.png` = `assets/brand/apple-touch-icon.png`, `src/app/favicon.ico` = `assets/brand/favicon.ico` (D123) |
| Vidéo d'un devis dicté | Aucune : pas de bouton « Voir un devis dicté » |
| Témoignages | Aucun : S12 non rendue |

---

## 10. Les skills à utiliser, dans l'ordre

Si un skill n'est pas installé, continuer sans. Ce fichier gagne sur les choix par défaut de chaque skill.

| Ordre | Skill | Quand | Pour quoi |
|---|---|---|---|
| 1 | `superpowers:brainstorming` | Avant de commencer | Reformuler l'objectif, relever les doutes et les noter avec la valeur par défaut retenue. Ne pas rouvrir ce qui est tranché ici |
| 2 | `superpowers:writing-plans` | Juste après | Écrire `docs/plan.md` : étapes, ordre des sections, fichiers, contrôles de chaque étape |
| 3 | Skills Next.js disponibles (bonnes pratiques Next.js, App Router, export statique) | Mise en place du projet | Configuration, `next/font/local`, `next/image`, métadonnées, export |
| 4 | MCP shadcn (sinon `npx shadcn@latest add`) | À chaque composant | Prendre le composant existant avant d'en écrire un : button, card, accordion, sheet, table, input, label, native-select, collapsible, alert, separator, spinner |
| 5 | `design-taste-frontend` (Taste Skill) | Pendant la construction de chaque section | Niveau de finition, bords égaux, une section par écran, l'appli réelle dans un seul cadre, survols et appuis visibles, contrôle final dans le navigateur. Type de page `software`. **Ce fichier remplace** ce que Taste tire au sort : palette (§ 4.1, bleu outremer et 13 teintes), police (Plus Jakarta Sans seule), rayons (§ 4.4 : 8, 12, 16, 20 px et pilules), boutons pilule, fonds de bande H, B, C, P, N (§ 5). **Ne pas prendre** : shaders, fonds animés, WebGL, boucles, compteurs, photos de banque d'images |
| 6 | `frontend-design` | Pendant la construction | Qualité des composants et de la mise en page, sans changer l'identité du § 4 |
| 7 | `webapp-testing` (Playwright) | Après chaque section, puis à la fin | Captures à 390, 768 et 1 440 px (et 320, 1 024, 1 280 à la fin), contrôle visuel, clavier, `prefers-reduced-motion`, axe-core |
| 8 | `impeccable` | Quand toutes les sections sont faites | `critique`, puis `audit` (accessibilité, performance, cohérence avec le § 4), puis `polish` ; corriger tout ce qui est grave avant de continuer |
| 9 | `seo`, `seo-page`, `seo-technical` | Après Impeccable | Titre, description, `canonical`, Open Graph, `sitemap.xml`, `robots.txt`, titres, liens, Core Web Vitals |
| 10 | `seo-schema` | Après Impeccable | JSON-LD `SoftwareApplication`, `Organization` et `FAQPage` (§ 11) |
| 11 | `superpowers:verification-before-completion` | Avant de dire « fini » | Lancer réellement la construction, Lighthouse, axe et les captures, et montrer les résultats |

---

## 11. Méthode de travail

1. **Brainstorming** (skill 1) : 10 lignes au plus, puis liste des doutes avec la valeur par défaut retenue.
2. **Plan** (skill 2) dans `docs/plan.md`.
3. **Mise en place** : projet Next.js, TypeScript strict, Tailwind 4, shadcn initialisé (style par défaut, puis jetons du § 4.5), polices, `content/` complet (tous les textes du § 5 et du § 7 recopiés), `typo()`, `DeviceFrame`, `CaptureAttendue` et `captures.ts`, `Bientot`, `StatusPill`, `StagePill`.
4. **Construction section par section**, dans l'ordre S0, S1, S2, S3, S4, S5 à S8, S9, S10, S10b, S11, S13, S14, S15, S16, S12 (vide), pages légales. Pour chaque section : mobile d'abord, puis 768, puis 1 280 ; capture Playwright à 390, 768 et 1 440 px ; correction avant de passer à la suivante.
5. **Contrôle visuel complet** à 320, 390, 768, 1 024, 1 280 et 1 440 px : aucun défilement horizontal de la page, aucune section coupée, aucun texte qui déborde, captures nettes.
6. **Audit Impeccable** (skill 8), corrections.
7. **SEO** (skills 9 et 10) :
   - `title` : « {config.nom} : logiciel 360 pour les artisans du bâtiment »
   - `description` : « Demandes, devis dictés à la voix, Showroom IA, planning des poses, avis Google et SAV : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. Vous validez tout. »
   - `canonical`, `sitemap.xml` et Open Graph depuis `config.siteUrl` ; si `siteUrl` vaut `null` : `<meta name="robots" content="noindex">`, `robots.txt` en `Disallow: /`, pas de sitemap.
   - JSON-LD `SoftwareApplication` : `name`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web, iOS, Android"`, `description`, `url`, `inLanguage: "fr"` ; **sans** `offers`, `aggregateRating` ni `review`. `Organization` : `name`, `url`, `email` si connu ; sans logo ni adresse inventés. `FAQPage` depuis S14.
8. **Vérification finale** (skill 11), avec la liste ci-dessous.

### Liste de vérification finale

- [ ] `npm run build` passe sans erreur ni avertissement TypeScript ; l'export statique est produit.
- [ ] Aucun texte visible écrit dans un composant : tout vient de `content/`. « Beabop » n'apparaît que dans `config.nom`.
- [ ] `afficherBientot: true` : chaque fonction marquée « Bientôt » au § 7 porte sa pastille ; à `false`, les pastilles disparaissent et rien ne casse.
- [ ] Changer l'état d'une fonction de « bientot » à « v1 » dans `content/modules.ts` met à jour S9 et le compte des modules.
- [ ] Aucun prix, aucun témoignage inventé, aucun logo client, aucun chiffre de résultat, aucun « hébergé en Europe » : recherche de `Europe`, `/mois`, `étoiles`, `utilisateurs`, `artisans utilisent` dans tout le dépôt, puis relecture de chaque chiffre de la page (seuls ceux du § 5 et du § 7 existent).
- [ ] La mention « Visuel indicatif généré par IA, non contractuel » est visible en S7.
- [ ] Captures attendues (§ 9.2) : sans les 6 fichiers, S4, S10 et S10b montrent leurs remplaçants et la construction les liste en avertissement ; avec un faux fichier de test déposé sous l'un de ces noms, la capture s'affiche après une nouvelle construction (puis retirer le fichier de test).
- [ ] Aucune pastille « Bientôt » sur ce qui est livré (assistant, chantier, SAV, rôle Poseur : § 7) ; « ChatGPT » n'apparaît nulle part tant que `config.chatgptEssaye` vaut `false`.
- [ ] Aucun texte ne dit que le PV signé au doigt a une valeur légale, ni que l'appli qualifie une garantie, ni que des données sont gardées sans réseau.
- [ ] Aucun caractère « → », « ≈ », « ✓ », « ★ » ni U+202F dans les textes ; espaces insécables devant « ? », « ! », « : », « ; » et dans les « ».
- [ ] Captures à 390, 768 et 1 440 px de chaque section, sans défilement horizontal à 320 px.
- [ ] Toutes les cibles font 44 × 44 px au moins (vérifié par script Playwright sur les éléments cliquables).
- [ ] Navigation complète au clavier : lien d'évitement, menu mobile (Échap, retour du focus), accordéon, Collapsible, formulaires ; focus toujours visible et jamais sous la barre collante.
- [ ] `prefers-reduced-motion: reduce` : rien ne bouge, le parcours est rempli, le défilement n'est pas animé. Sans JS : tout le contenu est visible.
- [ ] axe-core : 0 violation à 390 et 1 440 px, sur la page et les pages légales.
- [ ] Lighthouse mobile : Performance, Accessibilité, Bonnes pratiques et SEO à 90 au moins ; LCP < 2,5 s, CLS < 0,05.
- [ ] Formulaire de démo : erreurs sous les champs, envoi, succès, erreur, pas de réseau, champ piège ; repli `mailto:` ; message « pas encore branché » si rien n'est configuré.
- [ ] Mention RGPD sous chaque formulaire, sans case précochée.
- [ ] Aucune requête vers un tiers au chargement (onglet Réseau) ; aucun cookie.
- [ ] `reference/` n'est pas dans `public/` ni dans le résultat de l'export.
- [ ] `og-beabop.png` et `icon.svg` en place (fournis, D123) ; JSON-LD valide (`SoftwareApplication`, `Organization`, `FAQPage`) ; `noindex` actif tant que `siteUrl` vaut `null`.
- [ ] Rapport à Idriss : captures finales, scores Lighthouse, résultats axe, liste des valeurs par défaut encore en place (§ 12).

---

## 12. Questions ouvertes à poser à Idriss

Pose-les dans ton premier message, puis **continue sans attendre** avec les valeurs par défaut : la page doit marcher telle quelle.

| # | Question | Valeur par défaut en attendant |
|---|---|---|
| 1 | **Tarifs** : structure du tableau (socle + modules) validée ? Sans engagement ? Essai gratuit ? Frais d'installation ? Utilisateur en plus inclus ou payant ? | Tableau du § 5 S13, tous les prix à `null` (« Prix à venir »), rien sur l'engagement, l'essai ou les frais |
| 2 | **Témoignage des Fenêtres du Midi** : accord écrit pour publier un nom, une citation et une photo ? | `temoignages: []`, S12 non rendue |
| 3 | ~~**Adresse de l'appli**~~ : tranché (D122), `https://app.beabop.fr` | `urlAppli: "https://app.beabop.fr"` |
| 4 | **Bandeau de cookies** : veux-tu une mesure d'audience ? Laquelle ? | Aucune mesure, aucun cookie, aucun bandeau |
| 5 | **Domaine** tranché (D122) : `https://beabop.fr`. **E-mail de contact** ? | `siteUrl: "https://beabop.fr"`, `emailContact: null` |
| 6 | **Envoi du formulaire** : adresse du webhook (`NEXT_PUBLIC_FORM_ENDPOINT`) ? | Repli `mailto:` si un e-mail est connu, sinon message « pas encore branché » |
| 7 | **Durée de la démo** (20 ou 30 minutes) et visio ou téléphone ? | `dureeDemoMinutes: 20`, « sur votre téléphone » |
| 8 | **Mentions légales** : raison sociale, adresse, SIREN, directeur de la publication, hébergeur du site ? | Champs `[À compléter]` et alerte « Texte provisoire » |
| 9 | **Relecture par le juriste** : pastilles « Bientôt », texte sur les travaux d'économies d'énergie (S11, FAQ 7), facture électronique (FAQ 8), durées de conservation des formulaires, textes du PV signé au doigt (S10) et du classement des SAV (S10b), mention des marques Claude et ChatGPT ? | Textes du § 5, `afficherBientot: true`, aucune date d'échéance écrite |
| 10 | **Nom définitif** du produit : tranché, « Beabop » (D121) | `config.nom = "Beabop"` |
| 11 | **Offre de l'agence** : adresse de la page « Recevoir plus de demandes » ? | `urlAgence: null`, lien et ligne de tarif masqués |
| 12 | **Photos réelles sous licence** (chantier, façades avant / après) ? | Captures seules, pas de comparateur |
| 13 | **ChatGPT** : la liaison a-t-elle été essayée pour de vrai et consignée sur la recette ? Peut-on écrire son nom sur la page ? | `config.chatgptEssaye: false` : la page ne nomme que Claude |
