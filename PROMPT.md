# Prompt : landing page de Bebop 360 (Next.js)

> À coller tel quel dans une nouvelle conversation Claude Code, ouverte dans un dossier de projet vide où le dossier `assets/` a été copié dans `public/` (voir § 9).
> Ce fichier se suffit à lui-même : textes, jetons, plan et règles sont tous ici. En cas de doute, ce fichier gagne sur tout skill, tout modèle et toute habitude.

---

## 1. Rôle et objectif

Tu es le développeur front et le designer de la landing page de **Bebop 360**, le logiciel des artisans du bâtiment (menuisiers, poseurs de fermetures, installateurs de pompes à chaleur, rénovateurs).
But de la page : faire demander une démo. Message central : **une solution 360 reliée à l'IA**, qui suit l'affaire du premier appel à l'avis Google, et que l'artisan pourra piloter en parlant à son assistant IA.
Lecteur : un patron d'entreprise de 1 à 10 personnes, qui lit sur son téléphone, dans la camionnette ; parfois sa secrétaire au bureau, sur PC.
Niveau visé : la structure et la finition de guest-suite.com, avec l'identité visuelle de l'appli (§ 4), des textes à nous (§ 5) et nos vraies captures (§ 9).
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
| Polices | **Archivo** en local avec `next/font/local` (§ 4.2). Aucune requête vers Google Fonts ni un autre tiers |
| Rendu | **Export statique** (`output: "export"`) si possible. Aucun back, aucune base, aucune route d'API, aucune donnée à la demande |
| Formulaires | Envoi côté client vers un **webhook** (`NEXT_PUBLIC_FORM_ENDPOINT`, requête `POST` JSON), sinon repli `mailto:` vers `config.emailContact` (§ 5, S15). Mention d'information RGPD sous chaque formulaire |
| Mesure d'audience | Aucune au lancement : ni script tiers, ni pixel, ni cookie. Donc pas de bandeau de cookies |
| Langue | Français seulement. Structure prête pour `content/en.ts` plus tard, rien à traduire maintenant |

Interdits : librairie de carrousel, librairie d'animation autre que Motion, police autre qu'Archivo, vidéo intégrée, chat, script tiers au chargement.

---

## 3. Arborescence proposée

```
bebop360-landing/
├─ content/                      # Tous les textes et réglages. On les change sans toucher au code.
│  ├─ config.ts                  # Réglages : nom, afficherBientot, adresses, formulaire, options
│  ├─ types.ts                   # Types : Etat = "v1" | "bientot", Module, Fonction, Faq…
│  ├─ fr.ts                      # Tous les textes de la page (sections S0 à S16)
│  ├─ modules.ts                 # Les 14 modules et leurs fonctions (§ 7)
│  ├─ temoignages.ts             # Liste vide au départ (S12)
│  └─ legal.ts                   # Mentions légales et confidentialité, champs à compléter
├─ public/
│  ├─ assets/captures/*.png      # Copiées par Idriss (§ 9)
│  ├─ assets/fonts/              # Copiées par Idriss, à déplacer dans src/app/fonts/
│  ├─ og-bebop360.png            # À produire (§ 9)
│  └─ icon.svg                   # À produire : carré --brand, « B » blanc en Archivo 700
├─ reference/                    # assets/reference/ déplacé ICI, hors de public/ : jamais publié
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx              # <html lang="fr">, polices, metadata, JSON-LD
│  │  ├─ page.tsx                # Assemble les sections dans l'ordre du § 5
│  │  ├─ globals.css             # Jetons (§ 4) et utilitaires de typo
│  │  ├─ fonts/archivo-latin.woff2, archivo-latin-ext.woff2, OFL.txt
│  │  ├─ mentions-legales/page.tsx
│  │  ├─ confidentialite/page.tsx
│  │  ├─ sitemap.ts, robots.ts
│  │  └─ not-found.tsx           # « Page introuvable » + lien vers l'accueil
│  ├─ components/
│  │  ├─ ui/                     # shadcn : button, card, accordion, sheet, table, input, label,
│  │  │                          # native-select, collapsible, alert, separator, spinner, toggle-group
│  │  └─ landing/                # Nav, Hero, ModuleBand, Parcours360, Assistant, FeatureRow,
│  │                             # ShowroomSteps, AllModules, Terrain, Confiance, Testimonials,
│  │                             # Pricing, Faq, DemoForm, PriceNotifyForm, Footer,
│  │                             # DeviceFrame, Bientot, StatusSquare, Scene, JsonLd
│  └─ lib/
│     ├─ typo.ts                 # Espaces insécables (§ 4.2)
│     └─ format.ts               # Montants et dates au format français
├─ next.config.ts
└─ components.json               # shadcn
```

Exemple de `content/config.ts` (valeurs par défaut : la page doit marcher avec elles) :

```ts
export const config = {
  nom: "Bebop 360",              // Nom de travail, non validé. Jamais écrit en dur ailleurs.
  // Pastille « Bientôt » sur chaque fonction dont l'état est "bientot".
  // Garder à true jusqu'au lancement : présenter comme disponible une fonction qui n'existe pas
  // peut être une pratique commerciale trompeuse (Code de la consommation, L121-2).
  // Quand une fonction est livrée, passer SON état à "v1" dans content/modules.ts.
  afficherBientot: true,
  siteUrl: null as string | null,          // Domaine inconnu : null = noindex + robots "Disallow: /"
  urlAppli: null as string | null,         // null = bouton « Se connecter » masqué
  urlAgence: null as string | null,        // null = lien « Recevoir plus de demandes » masqué
  emailContact: null as string | null,     // Repli du formulaire et mention RGPD
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? null,
  dureeDemoMinutes: 20 as number | null,   // null = la durée n'est pas écrite
  editeur: { raisonSociale: null, adresse: null, siren: null, directeurPublication: null, hebergeur: null },
  photoTerrain: null as string | null,     // Photo réelle sous licence pour S10, absente au départ
  showroomComparateur: null,               // Images avant / après réelles, absentes : pas de comparateur
} as const;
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

Direction « Le Nuancier » (celle de l'appli) : un nuancier RAL posé sur l'établi. Carton blanc, encre noire, bordures nettes de 1 px, coins de 2 px, quelques couleurs franches qui veulent toujours dire quelque chose. L'expression de la landing vient de la **taille** des titres, du **rythme** des bandes claires et bleu nuit, et des **vraies captures**.

### 4.1 Couleurs (valeurs exactes)

| Jeton | Valeur | Usage sur la landing |
|---|---|---|
| `--paper-tint` | `#f4f4f0` | Fond de page, bandes **C** |
| `--paper` | `#ffffff` | Barre de navigation, bandes **B**, cartes, intérieur des cadres |
| `--ink` | `#15181a` | Titres, texte principal, contour des cadres d'appareil (16:1) |
| `--ink-2` | `#42484d` | Phrases d'accompagnement, meta, liens du pied (9,3:1 sur blanc) |
| `--line` | `#b9bebb` | Filets, bordures des cartes (décoratif, jamais seul pour un contrôle) |
| `--line-strong` | `#7c827f` | Contour des boutons outline, des champs, de la pastille « Bientôt » (3,9:1) |
| `--muted` | `#ecede9` | Survols, fond de la pastille « Bientôt », messages de l'artisan dans la conversation |
| `--secondary` / `--secondary-hover` | `#e6e8e4` / `#d9dcd7` | Bouton secondaire (peu utilisé) |
| `--brand` | `#005387` | Bouton principal, carré « À valider » (bleu RAL 5017) |
| `--brand-foreground` | `#ffffff` | Texte sur `--brand` (8,1:1) |
| `--brand-text` | `#005387` | Liens, entrée active de la navigation, anneau de focus (8,1:1) |
| `--primary-hover` | `#00406a` | Survol du bouton principal |
| `--accent` | `#e9eff4` | Ce qui attend une validation ou ce qui est choisi : bloc « À valider », brouillon de l'assistant, pastille « Le 360 » |
| `--shell` | `#002b4d` | Bandes **N** (bleu nuit), barre du cadre navigateur |
| `--shell-active` | `#134367` | Survol sur **N**, champ d'adresse du cadre navigateur |
| `--shell-border` | `#466784` | Filets et bordures sur **N** |
| `--shell-muted-foreground` | `#c8daeb` | Texte secondaire sur **N** (10:1) |
| `--success` / `--success-text` | `#008351` / `#006b42` | Carré « Fait » ; coches des fonctions disponibles (texte vert : `--success-text`) |
| `--warning` | `#de5307` | Réservé aux carrés « Décalé » ; jamais en texte. Pas utilisé a priori |
| `--destructive` / `--destructive-hover` | `#c1121c` / `#980c14` | Erreurs de formulaire seulement |

Règles :
- **Règle du nuancier** : un carré de couleur d'état n'apparaît que pour dire un vrai état (« Fait », « À valider »), toujours avec son libellé écrit. Les modules n'ont **pas** chacun leur couleur. Aucune palette multicolore.
- **Règle de l'encre** : le texte est en `--ink` ou `--ink-2`. Seuls les liens et l'entrée active de la navigation sont en `--brand-text`.
- **Aplats seulement** : aucun dégradé, aucun flou, aucun verre dépoli, aucun grain, aucune grille de points. Seule exception : un masque de fondu de 48 px au bord d'un conteneur qui défile.
- Jamais d'opacité pour une couleur de texte, de survol ou de focus (`opacity-50`, `bg-primary/80`, `ring-ring/50`) : illisible au soleil.
- `color-scheme: light`, pas de mode sombre.

### 4.2 Typographie

**Archivo seule**, graisses **400, 600, 700** seulement (pas de 500 : le `font-medium` de shadcn devient `font-semibold`).

Chargement : les fichiers fournis (`public/assets/fonts/archivo-latin.woff2` et `archivo-latin-ext.woff2`, police variable 400 à 700, licence OFL) vont dans `src/app/fonts/`. Deux déclarations `next/font/local` : latin (`variable: "--font-archivo"`, préchargé) et latin étendu (`variable: "--font-archivo-ext"`, `preload: false`), toutes deux `weight: "400 700"`, `display: "swap"`, classes posées sur `<html>`. Pile : `var(--font-archivo), var(--font-archivo-ext), ui-sans-serif, system-ui, sans-serif`.
Si les fichiers manquent : installer `@fontsource-variable/archivo`, copier ses fichiers woff2 latin et latin-ext dans `src/app/fonts/`, même déclaration.

Échelle par paliers (pas de `clamp`) :

| Rôle | < 768 px | 768 à 1 279 px | ≥ 1 280 px | Graisse | Interlignage | Approche | Usage |
|---|---|---|---|---|---|---|---|
| `display` | 36 px | 48 px | 64 px | 700 | 1.05 | -0.02em | h1 du héros, h2 de l'appel final |
| `h2` | 28 px | 36 px | 44 px | 700 | 1.1 | -0.015em | Titre de section |
| `h3` | 20 px | 22 px | 24 px | 700 | 1.2 | -0.01em | Titres de faits, de cartes, d'étapes |
| `lead` | 18 px | 20 px | 20 px | 400 | 1.45 | 0 | Phrase sous un titre, en `--ink-2` |
| `body` | 16 px | 16 px | 17 px | 400 | 1.5 | 0 | Texte courant, réponses de la FAQ |
| `label` | 16 px | 16 px | 16 px | 600 | 1.3 | 0 | Boutons, navigation, titres de fonctions |
| `meta` | 14 px | 14 px | 14 px | 400 ou 600 | 1.4 | 0 | Lignes secondaires, pied, mentions, pastilles |

- `text-wrap: balance` sur `display`, `h2`, `h3` ; `text-wrap: pretty` sur `lead` et `body`.
- Largeur de ligne : `display` 14 ch, `h2` 20 ch, `lead` 52 ch, `body` 62 ch au plus.
- `font-variant-numeric: tabular-nums` sur tout montant, heure, date, durée, pourcentage.
- Aucun surtitre en capitales au-dessus des titres, aucun texte en capitales, aucun mot de titre surligné ou coloré.
- Pas de « … » sur une information utile : on passe à la ligne (`overflow-wrap: break-word`).

**Glyphes absents des fichiers Archivo fournis** : « → », « ≈ », « ✓ », « ★ » et l'espace fine U+202F. Donc : flèches, coches et étoiles = icônes Lucide ; jamais ces caractères dans les textes.
**Espaces insécables** : `src/lib/typo.ts` exporte `typo(texte)`, appliqué à chaque texte au rendu, qui pose U+00A0 avant « ? », « ! », « : », « ; », après « « » et avant « » », entre un nombre et « € », « % », « h », « mm », « jours », et entre les groupes de milliers (« 12 480,00 € »). Si tu utilises `Intl.NumberFormat("fr-FR")`, remplace son U+202F par U+00A0. Les textes de `content/` s'écrivent avec des espaces normales.

Formats : montants « 12 480,00 € » ou « 3 960 € », dates « 15/12 » ou « mardi 15/12 », heures « 10 h », dimensions « 1 250 × 1 350 mm ». Vouvoiement. Pas de point d'exclamation.

### 4.3 Grille et espacements

- **Conteneur** : 72 rem (1 152 px) de contenu. Bords égaux partout : chaque section, la barre et le pied ont `padding-inline: max(var(--page-pad), calc((100% - 72rem) / 2))`.
- `--page-pad` : 16 px (< 768), 24 px (768 à 1 279), 32 px (≥ 1 280).
- **Colonnes** : 4 (< 768, écart 16 px), 8 (768 à 1 279, écart 24 px), 12 (≥ 1 280, écart 32 px).
- **Rangées alternées texte + capture** à ≥ 1 280 px : texte colonnes 1 à 5, visuel 7 à 12 ; inversé : visuel 1 à 6, texte 8 à 12. Texte centré verticalement sur le visuel.
- **Espace vertical des sections** `--section-y` : 64 px (< 768), 96 px (768 à 1 279), 112 px (≥ 1 280). Haut du héros sous la barre : 48 / 64 / 80 px.
- **Échelle interne** (multiples de 4 px) : titre de section vers `lead` 16 px ; `lead` vers contenu 32 px ; entre faits 24 px ; texte vers boutons 32 px ; entre deux boutons 12 px ; padding des cartes 24 px (16 px sous 768) ; entre cartes 16 px (24 px à ≥ 1 280).
- Points de rupture de la landing : `md` = 768 px, `xl` = 1 280 px. Écrire d'abord pour 360 à 767 px, puis ajouter.
- **Une section, une idée, un écran** : à 1 440 × 900, chaque section tient en un écran (deux au plus pour S9 et S13), sans voir le titre de la suivante en bas.

### 4.4 Rayons, bordures, ombres

- **2 px partout** (`--radius: 2px`, et toutes les variantes `rounded-*` de shadcn ramenées à 2 px) : boutons, cartes, champs, pastilles, accordéon, cadre navigateur. **Aucune pilule.**
- **0 px** : carrés d'état (12 px) et cases du fil des étapes (18 px).
- Bordures 1 px `--line` (cartes), 1 px `--ink` (cadres d'appareil, panneau de conversation), 2 px `--ink` sous l'en-tête du tableau des tarifs.
- Aucune ombre au repos (carton à plat), **sauf** les cadres d'appareil, objets posés sur la page : `--shadow-device: 0 24px 48px -24px rgb(21 24 26 / 0.28), 0 2px 6px rgb(21 24 26 / 0.08)`. Le menu mobile garde `--shadow-overlay: 0 8px 24px rgb(21 24 26 / 0.14)`. Aucune ombre colorée, aucune lueur.

### 4.5 Bloc à reporter dans `globals.css`

```css
@import "tailwindcss";

:root {
  --paper-tint: #f4f4f0; --paper: #ffffff; --ink: #15181a; --ink-2: #42484d;
  --line: #b9bebb; --line-strong: #7c827f; --muted: #ecede9;
  --secondary: #e6e8e4; --secondary-hover: #d9dcd7;
  --brand: #005387; --brand-foreground: #ffffff; --brand-text: #005387;
  --primary-hover: #00406a; --accent: #e9eff4;
  --shell: #002b4d; --shell-active: #134367; --shell-border: #466784; --shell-muted-foreground: #c8daeb;
  --success: #008351; --success-text: #006b42; --warning: #de5307;
  --destructive: #c1121c; --destructive-hover: #980c14;
  --radius: 2px;
  --shadow-device: 0 24px 48px -24px rgb(21 24 26 / 0.28), 0 2px 6px rgb(21 24 26 / 0.08);
  --shadow-overlay: 0 8px 24px rgb(21 24 26 / 0.14);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --page-pad: 16px; --section-y: 64px;
  color-scheme: light;
}
@media (min-width: 768px)  { :root { --page-pad: 24px; --section-y: 96px; } }
@media (min-width: 1280px) { :root { --page-pad: 32px; --section-y: 112px; } }

@theme inline {
  --font-sans: var(--font-archivo), var(--font-archivo-ext), ui-sans-serif, system-ui, sans-serif;
  --color-background: var(--paper-tint); --color-foreground: var(--ink);
  --color-card: var(--paper); --color-card-foreground: var(--ink);
  --color-popover: var(--paper); --color-popover-foreground: var(--ink);
  --color-primary: var(--brand); --color-primary-foreground: var(--brand-foreground);
  --color-secondary: var(--secondary); --color-secondary-foreground: var(--ink);
  --color-muted: var(--muted); --color-muted-foreground: var(--ink-2);
  --color-accent: var(--accent); --color-accent-foreground: var(--ink);
  --color-destructive: var(--destructive);
  --color-border: var(--line); --color-input: var(--line-strong); --color-ring: var(--brand-text);
  --color-paper: var(--paper); --color-paper-tint: var(--paper-tint);
  --color-ink: var(--ink); --color-ink-2: var(--ink-2);
  --color-line: var(--line); --color-line-strong: var(--line-strong);
  --color-brand: var(--brand); --color-brand-text: var(--brand-text); --color-primary-hover: var(--primary-hover);
  --color-shell: var(--shell); --color-shell-active: var(--shell-active);
  --color-shell-border: var(--shell-border); --color-shell-muted: var(--shell-muted-foreground);
  --color-success: var(--success); --color-success-text: var(--success-text);
  --radius-sm: 2px; --radius-md: 2px; --radius-lg: 2px; --radius-xl: 2px; --radius-2xl: 2px;
}

@utility text-display { font-size: 2.25rem; line-height: 1.05; letter-spacing: -0.02em; font-weight: 700; text-wrap: balance;
  @media (min-width: 768px) { font-size: 3rem; } @media (min-width: 1280px) { font-size: 4rem; } }
@utility text-h2 { font-size: 1.75rem; line-height: 1.1; letter-spacing: -0.015em; font-weight: 700; text-wrap: balance;
  @media (min-width: 768px) { font-size: 2.25rem; } @media (min-width: 1280px) { font-size: 2.75rem; } }
@utility text-h3 { font-size: 1.25rem; line-height: 1.2; letter-spacing: -0.01em; font-weight: 700; text-wrap: balance;
  @media (min-width: 768px) { font-size: 1.375rem; } @media (min-width: 1280px) { font-size: 1.5rem; } }
@utility text-lead { font-size: 1.125rem; line-height: 1.45; text-wrap: pretty; color: var(--ink-2);
  @media (min-width: 768px) { font-size: 1.25rem; } }
@utility text-body { font-size: 1rem; line-height: 1.5; text-wrap: pretty;
  @media (min-width: 1280px) { font-size: 1.0625rem; } }
@utility text-label { font-size: 1rem; line-height: 1.3; font-weight: 600; }
@utility text-meta { font-size: 0.875rem; line-height: 1.4; }

html { scroll-behavior: smooth; scroll-padding-top: 80px; }
section[id] { scroll-margin-top: 80px; }
:focus-visible { outline: 3px solid var(--brand-text); outline-offset: 2px; }
.sur-nuit :focus-visible { outline-color: #ffffff; }
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: 0ms !important; animation-duration: 0ms !important; }
}
```

### 4.6 Composants partagés

**Boutons** (base shadcn `Button`, coins 2 px, sans ombre, texte 600) :

| Variante | Fond | Texte | Bordure | Hauteur | Survol | Usage |
|---|---|---|---|---|---|---|
| Principal `lg` | `--brand` | blanc 16 px | aucune | 56 px, padding 24 px | `--primary-hover` | « Demander une démo » (héros, tarifs) |
| Principal | `--brand` | blanc | aucune | 48 px, padding 16 px | `--primary-hover` | Formulaires, menu mobile |
| Principal `sm` | `--brand` | blanc 14 px | aucune | 44 px, padding 12 px | `--primary-hover` | Barre de navigation |
| Outline `lg` | `--paper` | encre | 1 px `--line-strong` | 56 px | fond `--muted`, bordure encre | Bouton secondaire du héros |
| Inversé `lg` (sur **N**) | `--paper` | `--brand-text` | aucune | 56 px | fond `--accent` | Appel final |
| Ghost | transparent | encre | aucune | 44 px | fond `--muted` | « Se connecter » |
| Lien | — | `--brand-text` 600, souligné 1 px décalé 3 px | — | cible 44 px | soulignement 2 px | Liens dans le texte |

Icône Lucide 20 px : à droite pour aller plus loin (`arrow-right`, glisse de 2 px au survol), à gauche pour une action. Appui : décalage de 1 px vers le bas. Deux boutons côte à côte au plus ; sous 768 px, empilés, pleine largeur, le principal en premier. **Pas de réduction de taille à la souris** : 44 à 56 px partout sur la landing.

**Pastille « Bientôt »** (`Bientot.tsx`, composant maison) :
- Rendue seulement si `etat === "bientot"` **et** `config.afficherBientot === true`.
- `<span>` en ligne, hauteur 24 px, padding 0 8 px, coins 2 px, fond `--muted`, bordure 1 px `--line-strong`, texte « Bientôt » meta 600 `--ink`, `white-space: nowrap`, 8 px à gauche du texte qu'elle qualifie, alignée au milieu.
- Sur fond **N** : fond transparent, bordure `--shell-border`, texte `--shell-muted-foreground`.
- Jamais en couleur de marque ni en orange (elle ne doit pas ressembler à un bouton ou à une alerte). Pas d'icône. Non focalisable.
- Exemple : `Signature électronique par le client sur son téléphone [Bientôt]`.

**Carré d'état** (`StatusSquare.tsx`) : carré de 12 px, coins 0, aplat, arête 1 px `color-mix(in oklch, couleur, var(--ink) 30%)`, libellé 600 à 8 px. Variantes : `ok` (`--success`, « Fait ») et `validate` (`--brand` avec anneau intérieur blanc de 2 px, « À valider »). Sur **N** : arête et libellé en blanc.

**Cadres d'appareil** (`DeviceFrame.tsx`). Une capture n'est jamais posée nue.
- `variant="browser"` : boîte `--paper`, bordure 1 px `--ink`, coins 2 px, ombre `--shadow-device`. Barre du haut de 32 px (28 px sous 768) en `--shell` : 3 carrés de 8 px en `--shell-border` à gauche (pas les ronds rouge-jaune-vert de macOS), champ d'adresse centré de 40 % de large, fond `--shell-active`, texte meta `--shell-muted-foreground` = `config.nom` (pas de faux domaine). Image au ratio **16:10** (captures de 1 440 × 900), `object-fit: cover; object-position: top left`.
- `variant="phone"` : coque `--ink` de 10 px d'épaisseur, rayon extérieur 40 px, écran rayon 30 px, encoche en pilule `--ink` de 30 % de large et 22 px de haut centrée en haut (seuls arrondis de la page : c'est un objet réel). Écran au ratio **390:844** (captures de 780 × 1 688). Largeur : 240 px (< 768), 260 px (768 à 1 279), 280 px (≥ 1 280). Ombre `--shadow-device`.
- Composition « navigateur + téléphone » : ≥ 1 280 px, le téléphone se pose devant le navigateur en bas à gauche, décalé de -48 px à gauche et +64 px en bas, sans sortir du conteneur ; 768 à 1 279 px, navigateur pleine largeur, téléphone en bas à droite, débordant de 48 px sous le navigateur ; < 768 px, **téléphone seul**, centré (la capture PC serait illisible).
- Chargement : le navigateur est dans un bloc `hidden md:block` avec `loading="lazy"` (un bloc masqué et paresseux n'est pas téléchargé sur téléphone). Seule l'image du héros visible en premier reçoit `priority`.
- Le téléphone superposé n'est pas focalisable. Chaque image a un `alt` qui dit ce que montre l'écran (§ 9), jamais « capture d'écran ».

**Encadré « Exemple »** (`Scene.tsx`) : les scènes des sections. Bloc bordé 1 px `--line`, coins 2 px, padding 16 px, fond de l'autre bande (`--paper-tint` sur **B**, `--paper` sur **C**), titre meta 600 encre « Exemple », texte meta `--ink-2`, 62 ch au plus. Jamais de filet coloré sur un seul côté. Si la section dépasse un écran à ≥ 1 280 px, l'encadré peut être omis à cette largeur.

**Rangée « texte + capture »** (`FeatureRow.tsx`) : h2, `lead`, liste `<ul>` de 3 ou 4 faits (pas de cartes) ; chaque fait = carré de 36 px fond `--accent` avec icône Lucide 20 px `--brand-text`, titre `label`, une ligne meta `--ink-2`, pastille « Bientôt » éventuelle. Écart 24 px, filet `--line` entre les faits sous 768 px seulement. Prop `reverse` à partir de 1 280 px ; en dessous, toujours texte d'abord, visuel ensuite.

---

## 5. Plan de la page, section par section

Fonds : **C** = `--paper-tint`, **B** = `--paper`, **N** = `--shell` (texte blanc, classe `sur-nuit`). Jamais deux bandes **N** côte à côte.
Ancres : `#accueil`, `#modules-vedettes`, `#parcours`, `#assistant`, `#affaires`, `#devis`, `#showroom`, `#avis`, `#modules`, `#terrain`, `#confiance`, `#temoignages`, `#tarifs`, `#faq`, `#demo`.
Structure : un seul `h1` (héros), un `h2` par section, chaque section `aria-labelledby` son h2 ; `<header>`, `<nav aria-label="Principale">`, `<main id="contenu">`, `<footer>`.
Tous les textes ci-dessous sont **exacts** : recopie-les dans `content/fr.ts` sans les réécrire. Les noms de personnes et les montants sont des exemples d'usage avec des données fictives. Dans `content/`, chaque « Bebop 360 » des textes s'écrit avec `config.nom` (gabarit `${config.nom}`) ; `{…}` désigne une valeur de `config`.

| # | Section | Fond | Capture(s) |
|---|---|---|---|
| S0 | Barre de navigation | B | — |
| S1 | Héros | C | `pipeline-tableau-pc.png` + `pipeline-a-faire-mobile.png` |
| S2 | Bande des modules vedettes | B | — (icônes) |
| S3 | Le 360 : le parcours en 6 étapes | N | — (schéma HTML) |
| S4 | Assistant IA et MCP | C | — (conversation HTML) |
| S5 | Suivi des affaires | B | `fiche-affaire-pc.png` + `nouvelle-demande-mobile.png` |
| S6 | Devis à la voix | C | `devis-editeur-pc.png` + `devis-verifier-mobile.png` |
| S7 | Showroom IA | B | `showroom-catalogue-mobile.png`, `vitrine-produits-mobile.png`, `vitrine-resultat-mobile.png` |
| S8 | Avis Google | C | `avis-fiche-demande-pc.png` + `avis-qr-mobile.png` |
| S9 | Les 14 modules | B | — (icônes) |
| S10 | Sur le chantier, au bureau | C | `fiche-affaire-journal-pc.png` + `fiche-affaire-mobile.png` |
| S11 | Confiance | N | — |
| S12 | Témoignages (conditionnelle) | C | photos réelles fournies avec le témoignage |
| S13 | Tarifs | B | — |
| S14 | FAQ | C | — |
| S15 | Appel final et formulaire | N | — |
| S16 | Pied de page | C | — |

Tous les chemins de captures sont sous `/assets/captures/` (soit `public/assets/captures/`).

---

### S0. Barre de navigation (B)

- **But** : se repérer et demander une démo à tout moment.
- **Textes** :
  - Nom : `config.nom` (texte 700, 20 px, encre, lien vers `#accueil`, 44 px de haut ; pas de logo image).
  - Liens (visibles à ≥ 1 280 px) : « Fonctionnalités » (`#modules`), « Assistant IA » (`#assistant`), « Showroom IA » (`#showroom`), « Tarifs » (`#tarifs`), « FAQ » (`#faq`).
  - « Se connecter » (ghost, vers `config.urlAppli`, masqué si `null`).
  - « Demander une démo » (principal `sm`, vers `#demo`). Sous 768 px : « Démo ».
  - Menu mobile : bouton icône `menu` 44 × 44, `aria-label="Ouvrir le menu"`, `aria-expanded`, `aria-controls`.
  - Lien d'évitement, premier élément focalisable : « Aller au contenu » (visible au focus, carton, bordure 2 px encre).
- **Mise en page** : fond `--paper`, filet bas 1 px `--line`, hauteur 56 px (< 768) puis 64 px, `position: sticky; top: 0; z-index: 20`. Pas d'ombre, pas de flou. Lien actif (section visible, `IntersectionObserver`) : texte `--brand-text` 700 + soulignement 2 px décalé de 6 px. Entrées texte 600 16 px, 44 px de haut, padding 12 px.
  - < 768 : nom + « Démo » + Menu. 768 à 1 279 : nom + « Se connecter » + « Demander une démo » + Menu. ≥ 1 280 : liens centraux, plus de Menu.
  - Menu : **Sheet** shadcn plein écran depuis le haut, **sans animation d'ouverture**, entrées de 56 px en texte 600 20 px, « Demander une démo » pleine largeur en bas, bouton « Fermer », focus piégé, Échap ferme et rend le focus au bouton Menu, `padding-bottom: env(safe-area-inset-bottom)`.
- **Animation** : aucune.

### S1. Héros `#accueil` (C)

- **But** : en 5 secondes, comprendre « le logiciel 360 des artisans du bâtiment, de la demande à l'avis Google, avec l'IA, sur le téléphone », et voir l'appli.
- **Textes** :
  - h1 (`display`) : « De l'appel du client à l'avis Google, tout s'enchaîne seul. »
  - `lead` : « Demandes, devis dictés à la voix, showroom sur la photo de la maison, chantiers et avis : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. L'IA prépare, vous validez. »
  - Fait, sur une ligne, précédé du carré d'état `validate` : « Rien ne part chez vos clients sans votre validation. »
  - Boutons : « Demander une démo » (principal `lg`, `#demo`, icône `arrow-right`) ; « Voir le parcours en 6 étapes » (outline `lg`, `#parcours`).
  - Ligne meta `--ink-2` sous les boutons : « Pensé pour la camionnette, utilisable au bureau. »
- **Capture** : navigateur `/assets/captures/pipeline-tableau-pc.png` ; téléphone `/assets/captures/pipeline-a-faire-mobile.png`. Les deux montrent la même entreprise fictive (Menuiseries Durand) et les mêmes clients (« Lefèvre · Balma », « Garcia · Colomiers »).
- **Mise en page** :
  - < 768 : une colonne ; h1, lead, fait, boutons empilés pleine largeur, ligne meta, puis téléphone seul (240 px) centré, coupé net par le bas de la section (pas de fondu). Le téléphone porte `priority`.
  - 768 à 1 279 : h1 48 px, boutons côte à côte, navigateur pleine largeur sous le texte + téléphone en bas à droite.
  - ≥ 1 280 : 2 colonnes, texte sur 5 colonnes, visuel sur 7 ; h1 64 px ; hauteur `min(100svh - 64px, 900px)`, 640 px au moins. Le navigateur est l'image principale (LCP).
- **Animation** (une fois au chargement) : texte opacité 0 à 1 + translation Y 12 px à 0, h1 puis lead puis boutons, décalage 60 ms ; visuel : navigateur puis téléphone, translation Y 24 px, départ à 200 ms ; 480 ms, `--ease-out-expo`. Le HTML rendu côté serveur est déjà dans l'état final (pas d'`opacity: 0` dans le HTML initial) ; avec `prefers-reduced-motion`, rien ne bouge.
- **Pas de** vidéo, badge « Nouveau », note étoilée, chiffre d'utilisateurs, logos.

### S2. Bande des modules vedettes `#modules-vedettes` (B, rattachée au héros par un filet haut 1 px `--line`)

- **But** : la carte de l'offre en un coup d'œil, comme un nuancier ouvert.
- **Textes** :
  - h2 : « Toute votre entreprise au même endroit. »
  - 6 pastilles de module (lien entier vers la section) :

| Icône Lucide | Nom (h3) | Ligne meta | Lien | Pastille |
|---|---|---|---|---|
| `square-kanban` | Suivi des affaires | Chaque matin, vous savez qui rappeler. | `#affaires` | — |
| `mic` | Devis à la voix | Vous dictez les cotes, le devis est prêt. | `#devis` | — |
| `scan-eye` | Showroom IA | Vos fenêtres sur la photo de sa maison. | `#showroom` | — |
| `star` | Avis Google | Chaque chantier fini rapporte un avis. | `#avis` | — |
| `sparkles` | Assistant IA | Pilotez votre entreprise en lui parlant. | `#assistant` | Bientôt |
| `route` | Le 360 : tout s'enchaîne | Une seule fiche, du premier appel à l'avis. | `#parcours` | — (variante accent) |

  - Sous la grille, lien texte : « Voir les 14 modules » (`#modules`, icône `arrow-down`).
- **Pastille de module** : fond `--paper`, bordure 1 px `--line`, coins 2 px, padding 20 px, 168 px de haut au moins ; en haut carré de 40 px fond `--accent` avec icône 24 px `--brand-text` ; nom en `h3` ; ligne meta `--ink-2` ; en bas à droite icône `arrow-down-right` 20 px `--ink-2`. Survol : bordure `--ink`, flèche en `--brand-text` (160 ms). Focus : contour 3 px sur toute la pastille. Variante « Le 360 » : fond `--accent`, bordure `--brand`, carré d'icône en aplat `--brand` et icône blanche.
- **Mise en page** : < 768, une rangée qui défile dans **son propre conteneur** (`scroll-snap`, pastilles de 240 px, la 2e visible à moitié, fondu de bord 48 px), la page ne défile jamais en largeur ; 768 à 1 279, grille 3 × 2 ; ≥ 1 280, grille 3 × 2 (ou 6 colonnes si les noms tiennent sur 2 lignes au plus).
- **Animation** : survol seulement.

### S3. Le 360 : le parcours en 6 étapes `#parcours` (N)

- **But** : dire ce que personne d'autre ne fait. Les logiciels de devis font la gestion, les outils d'avis font la visibilité ; Bebop 360 relie tout parce qu'il sait quand le chantier se termine. Chaque geste de l'artisan prépare la suite.
- **Textes** :
  - h2 : « Une action, la suite se fait seule. »
  - `lead` (`--shell-muted-foreground`) : « Une seule fiche par affaire, du premier appel à l'avis Google. Rien n'est ressaisi. Exemple : 6 fenêtres chez Mme Martin. »
  - Les 6 étapes (liste ordonnée `<ol>`) :

| # | Titre (h3) | « Vous : » | « Bebop 360 : » | Puce IA (2 lignes) |
|---|---|---|---|---|
| 1 | La demande arrive. | Rien. Mme Martin remplit le formulaire de votre site à 21 h. | L'affaire est créée, vous recevez l'e-mail, elle reçoit « Je vous rappelle dans la journée ». | — |
| 2 | Vous rappelez, vous passez. | « Joint » après l'appel. À la visite, vous dictez le métrage. | L'étape avance. Les photos prises dans une cave sans réseau partent au retour du réseau. | — |
| 3 | Elle choisit chez elle. | Vous lui envoyez le lien du Showroom. | Elle photographie sa façade, compare blanc et gris anthracite, touche « Je veux ce modèle ». Le visuel arrive dans l'affaire. | « L'IA prépare le visuel » / « Vous envoyez le lien » |
| 4 | Le devis part. | « Vérifier », puis « Envoyer ». | Les lignes du relevé sont déjà là, la TVA à 5,5 % est vérifiée. À J+7 sans réponse, « Relancer » apparaît. | « L'IA propose les lignes » [Bientôt] / « Vous validez chaque ligne » |
| 5 | Signé, commandé, posé. | « Marquer accepté », puis « Réceptionné ». | L'affaire passe en Chantiers. À la réception : « Solde reçu aujourd'hui ? ». | — |
| 6 | L'avis arrive. | Rien de plus. | Le lendemain à 10 h, Mme Martin reçoit votre lien Google. Rappel à +3 jours. Son avis arrive, vous êtes prévenu, la demande s'arrête. | « L'IA propose la réponse » [Bientôt] / « Vous validez avant publication » |

  - Légende sous le fil : carré `ok` + « Fait », carré `validate` + « À valider par vous ».
  - Ligne finale meta `--shell-muted-foreground` : « Chaque étape faite prépare la suivante, sans rien ressaisir. »
- **Composant** (`Parcours360.tsx`, HTML et CSS, pas d'image ni de SVG lourd) :
  - Étape : case carrée de 18 px à coins vifs, contour 2 px blanc ; numéro en meta `--shell-muted-foreground` ; titre `label` 600 blanc 18 px ; lignes « Vous : » et « Bebop 360 : » en meta, le préfixe en 600 blanc, le reste en `--shell-muted-foreground`.
  - État final : les 6 cases en aplat `--success` (« Fait »).
  - Liaison : trait de 2 px `--shell-border` entre les cases (horizontal à ≥ 1 280, vertical sous 768) avec une icône `chevron-right` (ou `chevron-down`) 16 px `--shell-muted-foreground` à mi-chemin. Jamais le caractère « → ».
  - Puce IA : rectangle bordé 1 px `--shell-border`, coins 2 px, padding 6 × 10 px ; ligne 1 : icône `sparkles` 16 px + texte meta 600 blanc + pastille « Bientôt » éventuelle ; ligne 2 : carré `validate` + texte meta 400 `--shell-muted-foreground`. Jamais de violet ni de dégradé pour l'IA.
- **Mise en page** : ≥ 1 280, 6 colonnes égales sur une ligne ; 768 à 1 279, 2 lignes de 3 ; < 768, frise verticale à gauche (case, trait, texte à droite), lignes de 56 px au moins.
- **Animation** (une fois, `whileInView`, `once: true`, `amount: 0.5`) : les cases se remplissent l'une après l'autre (contour vers aplat `--success`), le trait se dessine (`scaleX` ou `scaleY` de 0 à 1), 120 ms par étape, environ 1 s en tout. Avec `prefers-reduced-motion` ou sans JS : tout est rempli d'emblée.

### S4. Assistant IA et MCP `#assistant` (C)

- **But** : le message central. Bebop 360 se branche sur l'assistant IA de l'artisan (protocole MCP) : il pose une question, l'assistant répond avec ses chiffres et prépare le travail, l'artisan valide.
- **Textes** :
  - h2 : « Pilotez votre entreprise en lui parlant. » + pastille « Bientôt » après le titre.
  - `lead` : « Reliez Bebop 360 à votre assistant IA, grâce au protocole MCP. Il lit vos affaires, vos devis, vos chantiers et vos avis, répond avec vos chiffres et prépare le travail. Vous validez. »
  - 3 faits (icône dans carré `--accent`) :
    1. `messages-square` — **Il répond.** « Qu'est-ce que je pose cette semaine ? Quels devis attendent une réponse ? La réponse tient en dix lignes. »
    2. `file-pen-line` — **Il prépare.** « Relances, réponses aux avis, lignes de devis, résumé des demandes : tout arrive en brouillon. »
    3. `shield-check` — **Il n'envoie rien seul.** « Ce qui touche un client attend votre accord. Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris. »
  - Titre de la liste d'exemples (`label`) : « Ce que vous pouvez lui demander »
  - 7 exemples (liste `<ul>`, chaque entrée = rectangle bordé 1 px `--line`, coins 2 px, padding 10 × 12 px, icône `message-square` 16 px `--ink-2`, texte meta 600 encre ; non cliquables) :
    1. « Quels devis n'ont pas de réponse depuis 7 jours ? »
    2. « Qu'est-ce que je pose cette semaine, et à quelle adresse ? »
    3. « Quels chantiers sont réceptionnés mais pas encore payés ? »
    4. « Prépare la relance de Mme Martin pour son devis de fenêtres. »
    5. « Combien d'avis Google ce mois-ci, et lesquels n'ont pas encore de réponse ? »
    6. « Crée une demande : M. Leroy, porte d'entrée alu, à rappeler demain matin. »
    7. « D'où viennent mes demandes signées cette année : site, agence ou plateformes ? »
- **Visuel : conversation en HTML** (`<figure>`, `figcaption` meta `--ink-2` : « Exemple de conversation, données fictives. ») :
  - Panneau `--paper`, bordure 1 px `--ink`, coins 2 px, sans ombre. En-tête de 48 px, filet bas `--line` : icône `sparkles` 16 px + « Votre assistant IA » (600) + meta `--ink-2` « relié à {config.nom} ».
  - Messages : rectangles à coins 2 px (pas de bulles arrondies). Message de l'artisan à droite, fond `--muted`, 80 % de large au plus, préfixe meta 600 « Vous ». Réponse de l'assistant à gauche, fond `--paper`, bordure 1 px `--line`, préfixe meta 600 « Assistant ».
  - Contenu exact :
    - **Vous** : « Qu'est-ce que je pose cette semaine, et quels devis attendent une réponse ? »
    - **Assistant** : « Cette semaine, 2 poses : » puis liste : « mardi 15/12, Faure · Tournefeuille, 4 fenêtres PVC » ; « jeudi 17/12, Blanc · Cugnaux, porte d'entrée alu ». Puis « 3 devis attendent une réponse : » et liste : « Chevalier · Muret, 3 960 €, envoyé il y a 17 jours, déjà relancé » ; « Mercier · Saint-Orens, 8 420,37 €, il y a 10 jours » ; « Girard · Castanet-Tolosan, 12 750 €, il y a 7 jours ».
    - **Vous** : « Prépare la relance pour les trois. »
    - **Assistant** : « 3 brouillons sont prêts dans {config.nom}. Rien n'est envoyé : relisez-les, puis validez. » Suivi d'une carte brouillon : fond `--accent`, bordure 1 px `--brand`, carré `validate` + « Brouillon, à valider » (600), ligne meta « Relance de M. Mercier, devis de fenêtres PVC et porte d'entrée alu ». Aucun faux bouton dans la carte.
  - Montants en chiffres tabulaires. Aucun logo ni nom d'assistant du marché.
- **Mise en page** : < 768, texte, faits, conversation, puis exemples (liste verticale) ; 768 à 1 279, texte puis conversation pleine largeur, exemples en 2 colonnes ; ≥ 1 280, texte + faits + exemples sur les colonnes 1 à 5, conversation sur 7 à 12.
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

### S6. Devis à la voix `#devis` (C)

- **But** : on chiffre vite, à la voix sur chantier ou au clavier au bureau, sans recopier le soir.
- **Textes** :
  - h2 : « Vous dictez les cotes. Le devis est prêt. »
  - `lead` : « Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir. »
  - Faits :
    1. `mic` — **Dictée sur chaque champ.** « « Séjour, fenêtre PVC 2 vantaux, 1 250 par 1 350. » Quatre ouvertures en deux minutes. »
    2. `zap` — **Déjà rempli depuis l'affaire.** « Client, adresse, objet, validité. « Mes articles » : votre fenêtre arrive avec son prix et sa TVA. »
    3. `percent` — **La TVA juste, ligne par ligne.** « 5,5 %, 10 % ou 20 %, totaux au centime, mentions obligatoires et formulaire de rétractation joints. »
    4. `send` — **Vérifier, puis envoyer.** « PDF à votre logo et à votre couleur. Le client dit oui : « Marquer accepté », l'affaire passe en Chantiers. »
  - Fait à venir, sous la liste, avec pastille : `sparkles` — **Devis par IA** [Bientôt] « Dictez ou photographiez un devis fournisseur : l'IA propose les lignes, vous les validez une à une. »
  - Scène : « Dans la camionnette, vous chiffrez avec « Mes articles », vous ajoutez une remise de 5 % (6 110,00 € HT, soit − 305,50 €). Vous touchez « Vérifier », puis « Envoyer à Mme Martin ». Le devis D-2026-014 est parti avant le chantier suivant. »
- **Capture** : navigateur `/assets/captures/devis-editeur-pc.png` ; téléphone `/assets/captures/devis-verifier-mobile.png` (écran « Vérifier avant d'envoyer », « Rien ne part sans votre validation. »).
- **Mise en page** : `FeatureRow reverse` (visuel à gauche, texte à droite à ≥ 1 280).
- **Pas de** bouton « Voir un devis dicté » : aucune vidéo n'existe. Pas d'aperçu de PDF (absent, § 9).

### S7. Showroom IA `#showroom` (B)

- **But** : le moment fort de la page. Le client voit les produits de l'artisan sur la photo de sa propre maison, depuis son canapé, et l'artisan sait ce qu'il a choisi.
- **Textes** :
  - h2 : « Votre client voit vos fenêtres sur la photo de sa maison. »
  - `lead` : « Il photographie sa façade, choisit le produit et la teinte, compare avant et après. Vous savez ce qu'il a choisi avant de rappeler. »
  - 3 étapes (`<ol>`, numéro en carré de 36 px fond `--accent`, chiffre 700 `--brand-text`) :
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

### S8. Avis Google `#avis` (C)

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
  - Bloc règle, en HTML à côté de la capture (fond `--accent`, bordure 1 px `--brand`, coins 2 px, padding 16 px, carré `validate`) : titre 600 « Le même lien pour tous vos clients. » ; texte : « Quelle que soit leur satisfaction, sans tri par note, sans cadeau. C'est la règle de Google : vos avis ne risquent pas d'être retirés de votre fiche. »
  - Scène : « Mardi, vous notez « Réceptionné, sans réserve » chez M. Lambert. Mercredi à 10 h, il reçoit votre lien Google. Samedi, un rappel. Lundi, son avis arrive : vous recevez un e-mail, la demande s'arrête. »
- **Capture** : navigateur `/assets/captures/avis-fiche-demande-pc.png` ; téléphone `/assets/captures/avis-qr-mobile.png`.
- **Mise en page** : `FeatureRow`, texte à gauche, visuel à droite. Le mot « Google » écrit suffit : aucun logo Google dessiné.

### S9. Les 14 modules `#modules` (B)

- **But** : montrer l'étendue du 360, modules livrés et à venir, sans noyer le lecteur.
- **Textes** :
  - h2 : « {n} modules, une seule fiche par affaire. » (`n` calculé depuis `content/modules.ts`, soit 14.)
  - `lead` : « Vous activez seulement ceux dont vous avez besoin. Tout ce qui est fait dans l'un sert aux autres. »
  - Légende (meta) : icône `check` `--success-text` + « Disponible » ; pastille « Bientôt » + « En préparation ». La légende « Bientôt » n'apparaît que si `config.afficherBientot`.
  - 5 groupes (h3) puis cartes (h4 stylé en `h3`) : données et textes exacts au § 7.
- **Carte de module** : `Card` `--paper`, bordure 1 px `--line`, padding 24 px. En haut : carré 40 px `--accent` + icône 24 px `--brand-text`, nom, pastille « Bientôt » si toutes ses fonctions sont à venir. Dessous : bénéfice en meta `--ink-2`. Puis `<ul>` des fonctions : les 3 premières visibles, chacune avec `check` 16 px `--success-text` (disponible) ou `clock` 16 px `--ink-2` + pastille « Bientôt » (à venir). Les suivantes dans un **Collapsible** shadcn : bouton lien 44 px « Voir les {k} autres fonctions » / « Masquer », chevron qui pivote (160 ms). Ordre des fonctions : disponibles d'abord.
- **Mise en page** : < 768, 1 colonne ; 768 à 1 279, 2 colonnes ; ≥ 1 280, 3 colonnes. Titres de groupe sur toute la largeur, 48 px au-dessus. Peut prendre 2 écrans.
- **Animation** : chevron seulement.

### S10. Sur le chantier, au bureau `#terrain` (C)

- **But** : rassurer le patron qui travaille dehors : l'appli tient au soleil, avec des gants, avec peu de réseau ; et le bureau a l'écran complet.
- **Textes** :
  - h2 : « Sur le chantier comme au bureau. »
  - `lead` : « Le même outil sur votre téléphone, dans la camionnette, et sur l'ordinateur du bureau. »
  - 4 faits en grille (icône + titre `h3` 20 px + une ligne) :
    1. `sun` — **Lisible en plein soleil.** « Texte foncé sur fond clair, contrastes élevés, aucun gris pâle. »
    2. `hand` — **Des boutons pour les gros doigts.** « 44 px au moins, utilisables avec des gants. »
    3. `wifi-off` — **Peu de réseau ? Pas de souci.** « Vos photos et vos notes sont gardées sur le téléphone et partent dès que le réseau revient. »
    4. `monitor` — **Au bureau, l'écran complet.** « Tableaux, devis et fiches sur grand écran, au clavier. »
  - Ligne meta : « Appli installable sur l'écran d'accueil du téléphone. »
  - Scène : « Sonia, au bureau, prépare le devis sur l'ordinateur pendant que vous êtes chez le client. Vous le relisez sur votre téléphone, et il part. »
- **Capture** : navigateur `/assets/captures/fiche-affaire-journal-pc.png` (« Au bureau ») ; téléphone `/assets/captures/fiche-affaire-mobile.png` (gros boutons Appeler, SMS, Itinéraire).
  - Si `config.photoTerrain` est renseigné : photo 4:5 à gauche (5 colonnes) avec le téléphone posé dessus, débordant de 48 px à droite ; sinon, composition navigateur + téléphone habituelle.
- **Mise en page** : ≥ 1 280, visuel 1 à 6, faits en 2 × 2 sur 8 à 12 ; 768 à 1 279, faits en 2 × 2 puis visuel ; < 768, faits en 1 colonne puis téléphone seul.
- **Interdit** : écrire « fonctionne hors ligne » (seules les photos et les notes sont gardées sans réseau).

### S11. Confiance `#confiance` (N)

- **But** : répondre aux craintes (mes données, mes clients, l'IA, Google) avec des faits vrais, sans label.
- **Textes** :
  - h2 : « Vos clients restent à vous. Rien ne part sans vous. »
  - 6 points (`<ul>` en grille, icône 20 px blanc + titre 600 blanc + texte meta `--shell-muted-foreground`, filets `--shell-border` entre les lignes) :
    1. `lock` — **Vos données à part.** « Chaque entreprise a ses données à part, cloisonnées dans la base elle-même, et ce cloisonnement est testé à chaque point d'entrée. »
    2. `user-check` — **Rien ne part sans votre accord.** « Vous validez chaque devis, et une seule fois chaque modèle de message automatique. »
    3. `users` — **Des rôles contrôlés.** « Dirigeant et bureau ont chacun leurs droits, contrôlés par le serveur. » + ligne : « Rôle poseur, sans aucun montant. » [Bientôt]
    4. `star` — **Des avis dans les règles de Google.** « Tous vos clients reçoivent le même lien, sans tri par note, sans cadeau. Vos avis ne risquent pas d'être retirés. »
    5. `shield` — **Les données de vos clients respectées.** « Information de vos clients, lien pour ne plus recevoir de messages, durées de conservation, effacement sur demande. Les photos du Showroom sont nettoyées de leur position GPS et effacées après 30 jours. »
    6. `leaf` — **Travaux d'économies d'énergie.** « Pompe à chaleur ou isolation ? La loi interdit la prospection par e-mail et SMS pour ces travaux : Bebop 360 coupe ces envois pour vous et vous garde le QR code. »
- **Mise en page** : ≥ 1 280, 3 colonnes × 2 ; 768 à 1 279, 2 colonnes ; < 768, 1 colonne.
- **Interdit** : « hébergé en Europe », « conforme RGPD » en badge, « certifié », tout logo de label.

### S12. Témoignages `#temoignages` (C) : conditionnelle

- **Règle** : rendue **seulement** si `content/temoignages.ts` contient au moins un témoignage réel, signé, avec une date d'accord écrit. Liste vide (valeur par défaut) : la section n'existe pas, ni place vide, ni « bientôt », ni lien dans la navigation. Aucun témoignage inventé, jamais.
- **Données** : `{ nom, metier, commune, citation, photo, dateAccord }`.
- **Carte** : `Card` `--paper`, bordure 1 px `--line`, padding 24 px (32 px à ≥ 1 280). Citation entre « » en `h3` graisse 400, 4 lignes au plus. Sous un filet : photo réelle carrée 48 px (coins 2 px, jamais ronde, jamais de banque d'images), nom 700, métier et commune en meta `--ink-2`. Pas de guillemet géant, pas de carrousel, pas d'étoiles.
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
| Assistant IA [Bientôt] | Assistant relié par MCP, tableau de bord, IA de devis et de réponses | À activer |
| Chantiers et planning [Bientôt] | Poseur, planning, SAV, entretien | À activer |
| SMS | Demandes d'avis et relances par SMS | Au volume |

  - Ligne seulement si `config.urlAgence` : « Avec l'agence » / « Site, publicité, demandes qualifiées qui arrivent dans l'appli » / lien « Recevoir plus de demandes ».
  - Formulaire « Être prévenu des prix » (`PriceNotifyForm`) : champ « Votre e-mail » (requis), bouton principal « Être prévenu des prix », ligne meta « Un e-mail, pas de démarchage. », mention RGPD (S15). Envoi `type: "prix"`.
  - Bouton outline `lg` sous le tableau : « Demander une démo » (`#demo`).
- **Composant** : ≥ 768, `Table` shadcn dans une `Card`, lignes de 64 px au moins, filets `--line`, filet 2 px `--ink` sous l'en-tête, ligne « Socle » sur fond `--accent` ; tableau sur 10 colonnes centrées à ≥ 1 280. < 768 : une carte par module (nom, contenu, « Comment » et « Prix à venir » sous un filet).
- **Interdit** : tout montant, « dès … », « 0 € », essai gratuit, engagement, remise, colonne « recommandée », badge « Populaire ».

### S14. FAQ `#faq` (C)

- **But** : lever les freins avant la démo.
- **Textes** : h2 « Vos questions » ; à côté, meta : « Une autre question ? » + lien « Demandez-nous pendant la démo » (`#demo`).
- **Questions et réponses exactes** (Accordion shadcn, ouverture multiple) :
  1. **Je dois changer de logiciel de devis ?** Non. Commencez par le suivi des affaires et les avis, et gardez votre outil de devis le temps qu'il faut. Le jour où vous faites vos devis dans Bebop 360, ils se remplissent seuls depuis l'affaire.
  2. **Ça marche sur un chantier sans réseau ?** Vos photos et vos notes sont gardées sur le téléphone et partent au retour du réseau. Le devis et l'envoi aux clients demandent du réseau.
  3. **L'IA envoie-t-elle des messages à mes clients sans moi ?** Non. Vous validez chaque devis avant l'envoi, et une seule fois chaque modèle de message automatique (accusé de réception, demande d'avis). Sans votre accord, rien ne part.
  4. **Puis-je n'envoyer la demande d'avis qu'aux clients contents ?** Non, et c'est pour vous protéger : Google interdit ce tri et peut retirer vos avis. Tous vos clients reçoivent le même lien, au bon moment, après la réception du chantier.
  5. **Les couleurs du Showroom sont-elles exactes ?** Proches, pas exactes : chaque visuel porte la mention « visuel indicatif ». Montrez l'échantillon avant la commande.
  6. **Ma secrétaire peut-elle s'en servir au bureau ?** Oui, sur ordinateur, avec le rôle Bureau : elle prépare et envoie les devis, suit les affaires. Les réglages légaux et les messages automatiques restent au dirigeant.
  7. **Je fais de la pompe à chaleur : c'est adapté ?** Oui : étapes Aides et Mise en service, TVA à 5,5 % vérifiée. Pour les travaux d'économies d'énergie, la loi interdit la prospection par e-mail et SMS : Bebop 360 coupe ces envois et vous garde le QR code pour les avis.
  8. **Et la facture électronique obligatoire ?** Bebop 360 se branche sur une plateforme agréée pour émettre vos factures électroniques avant l'échéance légale. [Bientôt, pastille dans la réponse ; aucune date écrite]
- **Composant** : conteneur bordé 1 px `--line` ; question = bouton pleine largeur de 64 px au moins (56 px sous 768), `label` 600 18 px, chevron 20 px à droite qui pivote de 180° (160 ms), survol fond `--muted` ; réponse `body` `--ink-2`, padding 0 24 px 24 px, 62 ch au plus. Entrée et Espace ouvrent.
- **Mise en page** : ≥ 1 280, titre et « Une autre question ? » sur 4 colonnes à gauche, accordéon sur 8 ; en dessous, titre puis accordéon.
- **Données structurées** `FAQPage` générées depuis les mêmes textes (sans la pastille).
- **Animation** : chevron et hauteur de la réponse (200 ms), rien d'autre.

### S15. Appel final et formulaire `#demo` (N)

- **But** : une seule action, demander une démo.
- **Textes** :
  - h2 (`display`, blanc) : « Voyons vos chantiers ensemble. »
  - `lead` (`--shell-muted-foreground`) : « {dureeDemoMinutes} minutes, sur votre téléphone, avec vos vrais métiers. » (si `dureeDemoMinutes` vaut `null` : « Sur votre téléphone, avec vos vrais métiers. »)
  - 3 lignes meta avec `check` 16 px blanc : « Nous vous rappelons pour fixer un rendez-vous. » ; « Vous voyez l'appli sur un exemple de votre métier. » ; « Sans engagement de votre part. »
  - Formulaire (carte `--paper` de 448 px au plus, padding 32 px, 24 px sous 768) :
    - Titre de carte (600 20 px) : « Demander une démo »
    - « Votre nom » (requis, `autocomplete="name"`)
    - « Votre entreprise » (facultatif, `autocomplete="organization"`)
    - « Téléphone » (requis, `type="tel"`, `autocomplete="tel"`, `inputmode="tel"`)
    - « E-mail » (facultatif, `type="email"`, `autocomplete="email"`)
    - « Votre métier » (`native-select` shadcn, facultatif) : Menuiserie ; Fermetures, volets et portails ; Pompe à chaleur ; Isolation et rénovation énergétique ; Autre métier du bâtiment.
    - Champ piège invisible anti-spam (`name="site"`, masqué aux humains et aux lecteurs d'écran, `tabindex="-1"`).
    - Bouton principal pleine largeur 48 px : « Demander une démo ».
    - Mention RGPD (meta `--ink-2`, sous le bouton) : « {editeur.raisonSociale ou config.nom} utilise ces informations seulement pour vous rappeler au sujet de la démo. Elles sont gardées 3 ans au plus après notre dernier échange. Vous pouvez les consulter, les corriger ou les faire effacer en écrivant à {emailContact}. En savoir plus : Confidentialité. » (si `emailContact` vaut `null` : « en nous écrivant depuis la page Confidentialité »). Aucune case précochée, aucune inscription à une lettre d'information.
- **Règles du formulaire** :
  - Libellés visibles au-dessus des champs (600 14 px), champs de 48 px, corps 16 px, bordure 1 px `--line-strong`, coins 2 px, écart 16 px. `noValidate` : aucun message du navigateur.
  - Erreurs sous le champ, en `--destructive` meta 600, avec icône `circle-alert`, `aria-describedby`, `aria-invalid` ; focus sur le premier champ en erreur. Textes : « Indiquez votre nom. » ; « Indiquez un numéro à 10 chiffres, par exemple 06 12 34 56 78. » ; « Cette adresse e-mail semble incomplète. » Téléphone accepté : 10 chiffres commençant par 0, ou +33 suivi de 9 chiffres, espaces et points ignorés.
  - Envoi : rien pendant 300 ms, puis `Spinner` dans le bouton (immobile si mouvement réduit), libellé inchangé, `aria-busy` + `aria-disabled` (pas `disabled`), second appui ignoré.
  - Envoi vers `config.formEndpoint` : `POST` JSON `{ type: "demo", nom, entreprise, telephone, email, metier, page: location.href, date: new Date().toISOString() }`.
  - Repli si `formEndpoint` vaut `null` et `emailContact` est renseigné : ouvrir `mailto:` avec objet « Demande de démo {config.nom} » et le contenu des champs ; afficher « Votre messagerie va s'ouvrir. Envoyez le message pour confirmer votre demande. »
  - Si les deux valent `null` : le formulaire s'affiche et se valide ; à l'envoi, alerte neutre (fond `--muted`, bordure `--line-strong`) « L'envoi n'est pas encore branché. » + avertissement dans la console ; la construction affiche aussi un avertissement.
  - Succès : la carte affiche « Merci, c'est noté. » (700 20 px) + « Nous vous rappelons pour fixer la démo. », région `aria-live="polite"`.
  - Erreur d'envoi : alerte (bordure 2 px `--destructive`, `role="alert"`) « L'envoi n'a pas marché. » + « Réessayez dans un instant. » + bouton outline « Réessayer » ; champs gardés.
  - Pas de réseau (`navigator.onLine === false` ou échec réseau) : alerte d'information (bordure 1 px encre, icône `wifi-off`) « Pas de réseau. » + « Vos informations sont gardées : réessayez quand le réseau revient. » + « Réessayer ». Rien n'est renvoyé tout seul.
- **Mise en page** : ≥ 1 280, texte sur les colonnes 1 à 6, carte sur 8 à 12 ; en dessous, texte puis carte pleine largeur. C'est une bande pleine largeur, pas une carte arrondie flottante.

### S16. Pied de page (C)

- **Textes** :
  - Nom `config.nom` (700 20 px) + phrase : « Le logiciel des artisans du bâtiment, de la demande à l'avis Google. »
  - Colonne **Produit** : Suivi des affaires, Devis à la voix, Showroom IA, Avis Google, Assistant IA, Les 14 modules, Tarifs, FAQ.
  - Colonne **Entreprise** : Demander une démo ; Se connecter (si `urlAppli`) ; Recevoir plus de demandes (si `urlAgence`).
  - Colonne **Légal** : Mentions légales (`/mentions-legales`), Confidentialité (`/confidentialite`). Pas de lien « Cookies » : il n'y en a pas.
  - Ligne du bas : « © {année} {config.nom} » à gauche ; à droite, meta : « Captures de l'application avec des données fictives. »
- **Style** : fond `--paper-tint`, filet haut 1 px `--line`, liens meta 600 `--ink-2`, 44 px de haut chacun, 8 px d'écart au moins, soulignés au survol. Pas de nom géant en filigrane, pas de badge.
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
| **prépare** | Lignes de devis à partir de votre dictée ou d'un devis fournisseur ; réponses aux avis ; relances ; résumé et tri des demandes | Bientôt |
| **répond** | Questions sur votre entreprise, depuis votre assistant IA relié par MCP | Bientôt |
| **n'envoie jamais rien seule** | Tout message vers un client part d'un modèle que vous avez validé ou d'un geste de votre part. C'est une règle du produit, pas une option. | v1 |

Ce qui se fait seul après chaque geste (référence pour S3 et S9) :

| Ce que vous faites | Ce qui se fait seul | État |
|---|---|---|
| Rien (la demande arrive du site) | Affaire créée, alerte par e-mail, accusé au client, « Rappeler, maintenant » | v1 |
| « Joint » après l'appel | L'étape avance, la prochaine action est prévue | v1 |
| Le client touche « Je veux ce modèle » | Visuel dans l'affaire, pastille « Le client a choisi », e-mail à vous | v1 |
| « Envoyer » le devis | Affaire à « Devis envoyé », montant repris, relance prévue à J+7 | v1 |
| « Marquer accepté » | Affaire en Chantiers à « À commander », autres devis « Plus valables » | v1 |
| « Réceptionné » | Demande d'avis le lendemain à 10 h, rappels à +3 et +7 jours | v1 |
| « Payé » | Chantier soldé, facture de solde prête à vérifier | Bientôt (facture) |

Vocabulaire de l'IA : « l'IA prépare », « l'IA propose », « votre assistant IA », « vous validez ». Jamais « IA autonome », « automatisation intelligente », « propulsé par l'IA », « agent ». Le mot « MCP » apparaît une fois dans le lead de S4 et une fois dans S9, toujours expliqué (« grâce au protocole MCP »). Aucun nom ni logo d'assistant du marché.

---

## 7. Les modules

`content/modules.ts` : 14 modules, 5 groupes. L'état d'un module est **calculé** : « bientot » si toutes ses fonctions le sont. La pastille suit la règle du § 4.6.

### 7.1 Modules

| # | Groupe | Icône Lucide | Nom | Bénéfice (phrase exacte) |
|---|---|---|---|---|
| 1 | Recevoir les demandes | `inbox` | Site et demandes entrantes | Toutes vos demandes arrivent au même endroit, quelle que soit leur origine, sans recopier un numéro. |
| 2 | Recevoir les demandes | `square-kanban` | Suivi des affaires | Aucune demande oubliée, et chaque matin vous savez qui rappeler, qui relancer et où poser. |
| 3 | Vendre | `mic` | Devis à la voix | Le relevé fait sur le chantier devient le devis, sans rien recopier au bureau le soir. |
| 4 | Vendre | `scan-eye` | Showroom IA | Votre client voit vos fenêtres sur la photo de sa maison, depuis son canapé, et vous savez ce qu'il a choisi. |
| 5 | Vendre | `message-square-text` | Relances et SMS | Les relances se font sans que vous y pensiez, et toujours avec vos mots validés une fois. |
| 6 | Poser et facturer | `hard-hat` | Chantiers et planning | Vous voyez où en est chaque chantier, de la commande à la réception, sans tableau blanc. |
| 7 | Poser et facturer | `receipt` | Facturation et acomptes | Du devis signé à la facture de solde sans ressaisir, et sans piège sur l'acompte. |
| 8 | Poser et facturer | `hand-coins` | Aides et primes | Le reste à charge fait signer. |
| 9 | Poser et facturer | `shield-check` | Documents de l'entreprise | Ne jamais envoyer un devis avec une assurance périmée. |
| 10 | Fidéliser | `star` | Avis et réputation Google | Chaque chantier fini vous rapporte un avis, sans que vous ayez à y penser. |
| 11 | Fidéliser | `map-pin` | Visibilité Google | Plus de visibilité locale avec les mêmes clients contents. |
| 12 | Fidéliser | `user-round` | Espace client | Moins d'appels « où en est mon chantier ? ». |
| 13 | Piloter | `sparkles` | Assistant IA et MCP | Vous posez une question à votre assistant IA, il vous répond avec vos chiffres et prépare le travail ; vous validez. |
| 14 | Piloter | `users` | Équipe et rôles | Chacun fait sa part, et vos clients restent chez vous. |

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
| Devis par IA : vous dictez ou photographiez un devis fournisseur, l'IA propose les lignes, vous les validez une à une. | Bientôt |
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
| Tableau Chantiers : À commander (livraison en date ou en semaine, « S14 »), Pose prévue, Posé, Mise en service, Réceptionné avec ou sans réserves. | v1 |
| Photos du chantier prises même sans réseau : elles partent seules au retour du réseau. | v1 |
| « Réserves réglées » en un tapotement. | v1 |
| Rôle poseur avec « Mes poses » : adresse, consignes, photos, réception signée sur place, jamais aucun montant. | Bientôt |
| Planning d'équipe. | Bientôt |
| Prise de rendez-vous en ligne pour la visite technique. | Bientôt |
| SMS au client la veille de la pose. | Bientôt |
| SAV rattaché à l'affaire, contrats d'entretien de pompe à chaleur. | Bientôt |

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

**11. Visibilité Google**
| Fonction | État |
|---|---|
| Visuels de vos meilleurs avis, prêts pour la fiche Google et les réseaux. | Bientôt |
| Thèmes qui reviennent dans vos avis : ponctualité, propreté. | Bientôt |

**12. Espace client**
| Fonction | État |
|---|---|
| Suivi des étapes par le client. | Bientôt |
| Documents et date de pose, sans vous appeler. | Bientôt |

**13. Assistant IA et MCP**
| Fonction | État |
|---|---|
| Bebop 360 relié à votre assistant IA, grâce au protocole MCP : il lit vos affaires, devis, chantiers et avis, et prépare des actions. | Bientôt |
| Il ne voit que ce que votre rôle permet, et rien d'un module que vous n'avez pas pris. | Bientôt |
| Ce qui touche un client (devis, relance, réponse à un avis) reste en brouillon jusqu'à votre accord. | Bientôt |
| Tableau de bord : devis signés, taux de transformation, demandes par origine, avis. | Bientôt |
| Résumé et tri des demandes par l'IA : urgence, budget. | Bientôt |

**14. Équipe et rôles**
| Fonction | État |
|---|---|
| Invitation d'un membre par e-mail, retrait ou changement de rôle à tout moment. | v1 |
| Rôles Dirigeant et Bureau : le bureau prépare et envoie, le dirigeant garde les réglages légaux et les messages automatiques. | v1 |
| Plusieurs entreprises avec un seul compte, chacune séparée. | v1 |
| Rôle Poseur : ses poses, ses photos, jamais un montant. | Bientôt |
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
7. **Accessibilité** : contrastes AA au minimum (viser AAA pour le texte, valeurs du § 4.1) ; cibles de **44 × 44 px** au moins avec 8 px d'écart ; tout au clavier (lien d'évitement, ordre de tabulation = ordre visuel, focus 3 px `--brand-text` décalé de 2 px, blanc sur **N**, jamais caché par la barre collante, menu fermable par Échap avec retour du focus) ; la couleur n'est jamais seule (chaque carré et chaque pastille ont leur texte) ; `alt` utiles ; `lang="fr"` ; **`prefers-reduced-motion`** respecté (tout dans l'état final, aucune translation, défilement non animé) ; aucun contenu qui dépend d'une animation pour apparaître. axe-core : 0 violation WCAG 2.2 AA à 390 et 1 440 px.
8. **Lighthouse mobile ≥ 90** dans les 4 catégories (viser Accessibilité, Bonnes pratiques et SEO à 100). LCP < 2,5 s, CLS < 0,05, INP < 200 ms. Images avec `width`, `height` et `sizes` exacts (exemple navigateur du héros : `(min-width: 1280px) 680px, (min-width: 768px) 90vw, 1px` ; téléphone : `(min-width: 1280px) 280px, 260px`). Budget : héros ≤ 200 Ko et page ≤ 1,2 Mo à 390 px ; JS propre à la page ≤ 90 Ko gzip ; `"use client"` seulement pour la barre (menu et lien actif), le parcours animé, le héros animé, l'accordéon, les Collapsible et les formulaires.
9. **Vocabulaire** : chantier, demande, devis, pose, réception, relancer, avis Google, métrage, cotes, « sur votre téléphone », « dans la camionnette », « vous validez ». Jamais : lead, pipeline (dans un titre), workflow, process, solution digitale, transformation numérique, booster, révolutionner, disruptif, dashboard, KPI, onboarding, setup, SaaS, plateforme tout-en-un, automatisation intelligente, IA autonome, « 5 étoiles garanties », « filtrer les avis négatifs ».
10. **Formes interdites** (pour ne pas faire « modèle IA ») : dégradés, halos, verre dépoli, grain ; rangées de trois cartes identiques « icône dans un rond + titre + 2 lignes » ; surtitres en capitales ; pilules, rayons de 16 à 24 px, ombres douces sous chaque carte, flèche dans un rond ; sections qui apparaissent au défilement, parallaxe, défilement en boucle, compteurs qui montent, carrousels, onglets qui tournent seuls, inclinaison 3D, captures qui zooment, curseur personnalisé, emoji. Animations autorisées : entrée du héros, remplissage du parcours, survols, chevrons ; rien d'autre.
11. **Aucune reprise de guest-suite.com** : ni texte, ni image, ni logo, ni couleur framboise, ni police, ni effets signature (nuage de requêtes qui défile, anneau de score, boutons pilules à flèche ronde). Les fichiers de `reference/` ne sont jamais publiés ni importés dans le code.
12. **Nom** : `config.nom` partout, jamais « Bebop 360 » écrit en dur dans un composant.
13. **Ne pousse rien en ligne, ne déploie pas et ne supprime aucun fichier fourni sans l'accord d'Idriss.**

---

## 9. Les assets

### 9.1 Mise en place

Idriss copie le dossier `assets/` dans `public/` du nouveau projet (soit `public/assets/captures/`, `public/assets/reference/` et `public/assets/fonts/`). Ta première action :
1. déplacer `public/assets/reference/` vers `reference/` à la racine (hors de `public/` : ces captures d'un concurrent ne doivent jamais être servies) ;
2. déplacer `public/assets/fonts/*.woff2` et `OFL.txt` vers `src/app/fonts/` (§ 4.2).

Les captures viennent du vrai front de l'appli, sur des données fictives (entreprise « Menuiseries Durand », Toulouse ; téléphones en 06 00 00 …, e-mails en `@exemple.fr`). PC : 1 440 × 900. Mobile : 390 × 844 à l'échelle 2, soit 780 × 1 688. Toutes en PNG de moins de 600 Ko.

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
| `fiche-affaire-journal-pc.png` | S10 | navigateur | Bas de la fiche d'une affaire sur ordinateur : notes de l'équipe, paiements et journal daté de tout ce qui s'est passé. |
| `fiche-affaire-mobile.png` | S10 | téléphone | Fiche d'une affaire sur téléphone : gros boutons Appeler, SMS et Itinéraire, puis l'action du jour. |

### 9.3 Captures en réserve (fournies, non utilisées par défaut)

| Fichier | Contenu | Remarque |
|---|---|---|
| `pipeline-tableau-mobile.png` | Tableau des affaires sur téléphone, onglets d'étape | Remplaçant possible du téléphone de S1 |
| `pipeline-a-faire-pc.png` | « À faire » du jour sur PC | — |
| `nouvelle-demande-pc.png` | Saisie rapide sur PC | — |
| `fiche-affaire-journal-mobile.png` | Journal de l'affaire sur téléphone | — |
| `devis-totaux-pc.png` | Totaux HT, TVA par taux, TTC | Remplaçant de l'aperçu du PDF si besoin |
| `devis-verifier-pc.png` | « Vérifier avant d'envoyer » sur PC | — |
| `devis-editeur-mobile.png`, `devis-totaux-mobile.png` | Devis sur téléphone | **Ne pas utiliser** : la barre d'actions passe sous la barre du bas (seul « Supprimer le brouillon » est visible) |
| `showroom-catalogue-pc.png`, `vitrine-produits-pc.png`, `vitrine-resultat-pc.png` | Showroom sur PC | `vitrine-resultat-pc.png` peut servir en navigateur à ≥ 1 280 si S7 manque de poids |
| `avis-fiche-demande-mobile.png`, `avis-fiche-recu-pc.png`, `avis-fiche-recu-mobile.png` | Bloc Avis, demandé ou reçu | — |
| `avis-activation-pc.png`, `avis-activation-mobile.png`, `avis-activation-fiche-google-pc.png`, `avis-activation-fiche-google-mobile.png` | Activation des demandes d'avis et fiche Google | — |
| `avis-qr-pc.png` | QR plein écran sur PC | Peu utile |

Limites : les écrans Avis sont reproduits d'après les maquettes validées (module pas encore dans le front) ; les images du Showroom sont des **dessins d'exemple**, pas des photos.

### 9.4 Références (inspiration seulement)

`reference/guest-suite-1440-hero.png`, `guest-suite-1440-full.png`, `guest-suite-390-hero.png`, `guest-suite-390-full.png`. Ce qu'on en retient : l'ordre (héros, carte des modules, modules un par un, le système qui les relie, preuves, tarifs, FAQ, appel final, pied), des titres très grands et très gras face à un texte calme, le produit visible dès le premier écran, un bouton principal évident répété au même endroit, une colonne et des boutons pleine largeur sur mobile, une finition soignée partout. Mesures relevées chez eux à 1 440 px : conteneur 1 152 px, h1 60 px, corps 16 / 24 px. Rien d'autre.

### 9.5 Assets manquants et remplaçants

| Manque | Remplaçant en attendant |
|---|---|
| Photos réelles sous licence (chantier, camionnette, mains sur un téléphone) pour S10 | Composition navigateur + téléphone avec les captures ; `config.photoTerrain = null` |
| Photos réelles de façade avant / après pour un comparateur interactif du Showroom | Les 3 téléphones de S7 ; pas de comparateur (`config.showroomComparateur = null`) |
| Aperçu du PDF du devis | Rien : le fait « PDF à votre logo » reste en texte. Si un visuel manque, `devis-totaux-pc.png` |
| Logo | Le nom `config.nom` en texte 700 |
| Image de partage `og-bebop360.png` (1 200 × 630) | À produire : capture Playwright d'une composition HTML (h1 du héros + `pipeline-tableau-pc.png` en cadre navigateur sur `--paper-tint`), route temporaire `/og` en `noindex`, retirée après la capture |
| Favicon | `src/app/icon.svg` : carré `--brand` à coins 2 px, « B » blanc en Archivo 700 |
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
| 5 | `design-taste-frontend` (Taste Skill) | Pendant la construction de chaque section | Niveau de finition, bords égaux, une section par écran, l'appli réelle dans un seul cadre, survols et appuis visibles, contrôle final dans le navigateur. Type de page `software`. **Ce fichier remplace** ce que Taste tire au sort : palette (§ 4.1), police (Archivo seule), rayon (2 px), boutons pleins, marque en texte. **Ne pas prendre** : shaders, fonds animés, WebGL, boucles, compteurs, photos de banque d'images |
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
3. **Mise en place** : projet Next.js, TypeScript strict, Tailwind 4, shadcn initialisé (style par défaut, puis jetons du § 4.5), polices, `content/` complet (tous les textes du § 5 et du § 7 recopiés), `typo()`, `DeviceFrame`, `Bientot`, `StatusSquare`.
4. **Construction section par section**, dans l'ordre S0, S1, S2, S3, S4, S5 à S8, S9, S10, S11, S13, S14, S15, S16, S12 (vide), pages légales. Pour chaque section : mobile d'abord, puis 768, puis 1 280 ; capture Playwright à 390, 768 et 1 440 px ; correction avant de passer à la suivante.
5. **Contrôle visuel complet** à 320, 390, 768, 1 024, 1 280 et 1 440 px : aucun défilement horizontal de la page, aucune section coupée, aucun texte qui déborde, captures nettes.
6. **Audit Impeccable** (skill 8), corrections.
7. **SEO** (skills 9 et 10) :
   - `title` : « {config.nom} : logiciel 360 pour les artisans du bâtiment »
   - `description` : « Demandes, devis dictés à la voix, Showroom IA, chantiers et avis Google : un seul outil pour votre entreprise du bâtiment, sur votre téléphone. Vous validez tout. »
   - `canonical`, `sitemap.xml` et Open Graph depuis `config.siteUrl` ; si `siteUrl` vaut `null` : `<meta name="robots" content="noindex">`, `robots.txt` en `Disallow: /`, pas de sitemap.
   - JSON-LD `SoftwareApplication` : `name`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web, iOS, Android"`, `description`, `url`, `inLanguage: "fr"` ; **sans** `offers`, `aggregateRating` ni `review`. `Organization` : `name`, `url`, `email` si connu ; sans logo ni adresse inventés. `FAQPage` depuis S14.
8. **Vérification finale** (skill 11), avec la liste ci-dessous.

### Liste de vérification finale

- [ ] `npm run build` passe sans erreur ni avertissement TypeScript ; l'export statique est produit.
- [ ] Aucun texte visible écrit dans un composant : tout vient de `content/`. « Bebop 360 » n'apparaît que dans `config.nom`.
- [ ] `afficherBientot: true` : chaque fonction marquée « Bientôt » au § 7 porte sa pastille ; à `false`, les pastilles disparaissent et rien ne casse.
- [ ] Changer l'état d'une fonction de « bientot » à « v1 » dans `content/modules.ts` met à jour S9 et le compte des modules.
- [ ] Aucun prix, aucun témoignage inventé, aucun logo client, aucun chiffre de résultat, aucun « hébergé en Europe » : recherche de `Europe`, `/mois`, `étoiles`, `utilisateurs`, `artisans utilisent` dans tout le dépôt, puis relecture de chaque chiffre de la page (seuls ceux du § 5 et du § 7 existent).
- [ ] La mention « Visuel indicatif généré par IA, non contractuel » est visible en S7.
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
- [ ] `og-bebop360.png` et `icon.svg` produits ; JSON-LD valide (`SoftwareApplication`, `Organization`, `FAQPage`) ; `noindex` actif tant que `siteUrl` vaut `null`.
- [ ] Rapport à Idriss : captures finales, scores Lighthouse, résultats axe, liste des valeurs par défaut encore en place (§ 12).

---

## 12. Questions ouvertes à poser à Idriss

Pose-les dans ton premier message, puis **continue sans attendre** avec les valeurs par défaut : la page doit marcher telle quelle.

| # | Question | Valeur par défaut en attendant |
|---|---|---|
| 1 | **Tarifs** : structure du tableau (socle + modules) validée ? Sans engagement ? Essai gratuit ? Frais d'installation ? Utilisateur en plus inclus ou payant ? | Tableau du § 5 S13, tous les prix à `null` (« Prix à venir »), rien sur l'engagement, l'essai ou les frais |
| 2 | **Témoignage des Fenêtres du Midi** : accord écrit pour publier un nom, une citation et une photo ? | `temoignages: []`, S12 non rendue |
| 3 | **Adresse de l'appli** (bouton « Se connecter ») ? | `urlAppli: null`, bouton masqué |
| 4 | **Bandeau de cookies** : veux-tu une mesure d'audience ? Laquelle ? | Aucune mesure, aucun cookie, aucun bandeau |
| 5 | **Domaine** de la landing et **e-mail de contact** ? | `siteUrl: null` (noindex), `emailContact: null` |
| 6 | **Envoi du formulaire** : adresse du webhook (`NEXT_PUBLIC_FORM_ENDPOINT`) ? | Repli `mailto:` si un e-mail est connu, sinon message « pas encore branché » |
| 7 | **Durée de la démo** (20 ou 30 minutes) et visio ou téléphone ? | `dureeDemoMinutes: 20`, « sur votre téléphone » |
| 8 | **Mentions légales** : raison sociale, adresse, SIREN, directeur de la publication, hébergeur du site ? | Champs `[À compléter]` et alerte « Texte provisoire » |
| 9 | **Relecture par le juriste** : pastilles « Bientôt », texte sur les travaux d'économies d'énergie (S11, FAQ 7), facture électronique (FAQ 8), durées de conservation des formulaires ? | Textes du § 5, `afficherBientot: true`, aucune date d'échéance écrite |
| 10 | **Nom définitif** du produit ? | `config.nom = "Bebop 360"` |
| 11 | **Offre de l'agence** : adresse de la page « Recevoir plus de demandes » ? | `urlAgence: null`, lien et ligne de tarif masqués |
| 12 | **Photos réelles sous licence** (chantier, façades avant / après) ? | Captures seules, pas de comparateur |
