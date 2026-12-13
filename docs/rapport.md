# Landing Beabop : rapport de construction

Construite le 2026-12-08 d'après `PROMPT.md`, refaite le 2026-12-13 d'après `brief/PROMPT.md` (refonte D111 « Le tableau aimanté », assistant livré, Chantiers et SAV). Next.js 16.5 (App Router, export statique), Tailwind 4, composants shadcn/ui, Motion, Lucide, Plus Jakarta Sans en local.

## Mise à jour « Beabop » (2026-12-13, `brief/maj-2026-12/`)

**Marque.** Le produit s'appelle Beabop partout (`config.nom`), `siteUrl` = `https://beabop.fr`, `urlAppli` = `https://app.beabop.fr`.
Logo horizontal fourni (en-tête, pied de page, menu mobile : 28 px, `alt="Beabop"`, lien vers `#accueil`, zone de 44 px),
favicon `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`, manifeste, image de partage `public/og-beabop.png`.
`grep -riE "bebop|crm ?360" src public` ne renvoie rien. Avec le domaine, la landing est indexable (SEO Lighthouse 100) et le sitemap
liste `/`, `/mentions-legales` et `/confidentialite`.

**Où sont les animations** (code dans `src/components/landing/animations/`) :

| # | Animation | Emplacement | Fichier |
|---|---|---|---|
| 1 | Tableau des affaires qui avance seul | Héros de la landing, à la place de la capture ; `pipeline-tableau-pc.png` et `pipeline-a-faire-mobile.png` passent dans la section Affaires | `TableauAnime.tsx` |
| 2 | Toutes les demandes convergent vers Beabop | Nouvelle bande nuit `#demandes`, juste avant la section Affaires | `FluxAnime.tsx` |
| 3 | Le site qui se construit, la demande qui arrive dans Beabop | Héros de `/leads` | `SiteAnime.tsx` |
| 4 | Tri par l'équipe, demande retenue ou écartée | Bande nuit `#tri` de `/leads` | `TriAnime.tsx` |

Communes : `useLecture.ts` (IntersectionObserver, pause au survol et au focus, mouvement réduit), `BoutonLecture.tsx` (pause/lecture 44 px),
`convergence.tsx` (traits et points lumineux en SMIL, figés par `pauseAnimations()`). Seuls `transform` et `opacity` sont animés ;
ni Lottie ni vidéo. Le dessin est `aria-hidden`, une phrase équivalente est lue. Au rendu serveur, sans JS et avec mouvement réduit,
l'état final fixe est affiché, sans bouton. Poids : 2,8 à 3,4 Ko de JS compressé par animation.

Les captures `fiche-affaire-pc.png` et `nouvelle-demande-mobile.png` ne sont plus affichées (gardées dans `public/assets/captures/`).

**Page cachée `/leads`** (« Beabop Leads ») : héros, proposition 1 (le site), proposition 2 (le tri, bande nuit), comment on travaille,
5 questions, formulaire « Être rappelé » (même composant que la démo, `type: "leads"` ; nom, entreprise, téléphone, métier, zone,
message facultatif ; mention RGPD). Textes dans `content/leads.ts`, tirés du document de l'offre, sans prix, sans chiffre de résultat,
sans score ni SMS automatique : la page dit que le tri est fait par l'équipe. `noindex, nofollow`, absente du sitemap,
aucun lien depuis la landing ; ses textes sont dans un module à part et ne partent pas dans le JS de la landing.

**Contrôles (2026-12-13)** : `tsc`, lint et build sans erreur (seuls avertissements : les 6 captures attendues et le formulaire non branché,
déjà connus). `scripts/verifier.cjs` tout vert, avec les nouveaux tests : axe 0 violation sur `/` et `/leads` à 390 et 1 440 px,
cibles de 44 px et pas de débordement de 320 à 1 440 px sur les deux pages, chaque animation tourne à l'écran, s'arrête hors écran,
au survol et au bouton pause, reste fixe avec mouvement réduit ; `/leads` noindex, hors sitemap, sans lien.
Lighthouse mobile, deux passages : `/` Performance 92 et 91, Accessibilité 100, Bonnes pratiques 100, SEO 100 (LCP 2,6 et 3,3 s : le titre,
attendu derrière le JS d'hydratation) ; `/leads` Performance 97 et 98, Accessibilité 100, Bonnes pratiques 100, SEO 66 (voulu : noindex).
Captures : `docs/captures-finales/page-390.jpg`, `page-768.jpg`, `page-1440.jpg`, `leads-390.jpg`, `leads-1440.jpg`.

**Reste à faire** : les 6 captures attendues (voir le README) ; le branchement des formulaires (webhook ou e-mail) ; les mentions légales ;
la durée de création d'un site si on veut l'écrire (`dureeSiteJours`) ; envoyer le lien `/leads` aux prospects une fois la page en ligne.

## Mise à jour du 2026-12-13

- **Identité** : jetons du § 4.5 recopiés tels quels (bleu outremer, 11 teintes, rayons 8 à 20 px, pilules, ombres douces), Plus Jakarta Sans seule (fichiers de `brief/assets/fonts/` dans `src/app/fonts/`, Archivo retiré), favicon refait (carré bleu, « B » 800 vectorisé), image de partage refaite.
- **Fonds des bandes** : H (héros, appel final), B, C, P (Assistant violet, Devis soleil, Avis pomme, Chantiers indigo), N (parcours, confiance).
- **Composants** : `StatusPill` et `StagePill` remplacent le carré d'état ; parcours en pastilles rondes aux teintes des étapes ; conversation en bulles ; cartes de module à la couleur de leur module ; point de teinte devant chaque ligne des tarifs.
- **Contenu** : textes du 13/12 recopiés (S2 à 8 cartes, S3 étapes 2, 4, 5, S4, S6, S11, S13, FAQ à 10 questions, pied avec la mention des marques), **15 modules** (§ 7) générés depuis le brief, `chatgptEssaye: false` et `assistantsExternes` dans `content/config.ts` : la page ne nomme que Claude.
- **Nouvelles sections** : S10 « Chantiers et planning » (`#chantiers`) remplace « Sur le chantier comme au bureau » ; S10b « SAV » (`#sav`).
- **Captures** : les 32 captures refaites le 12/12 remplacent les anciennes. Les **6 captures attendues** (planning, PV, fiche SAV, formulaire SAV, conversation, outils de l'IA) n'existent pas encore : `src/lib/captures.ts` les cherche à la construction, affiche le remplaçant prévu (conversation HTML en S4, fiche d'affaire en S10, panneau du module SAV en S10b) et écrit « Capture absente : …, remplaçant affiché » dans la sortie. Vérifié : un faux fichier déposé sous `sav-fiche-pc.png` et `sav-formulaire-mobile.png` s'affiche après une nouvelle construction (fichiers de test retirés).
- **FAQ 2** : la phrase sur les photos gardées sans réseau n'apparaît qu'avec sa pastille « Bientôt » (si `afficherBientot` vaut `false`, elle disparaît au lieu de laisser une phrase qui finit par « : »).

## Lancer

```bash
npm install
npm run build      # next build + optimisation des images (WebP), résultat dans out/
npm run serve      # sert out/ sur http://localhost:3000 (gzip, comme un hébergeur)
node scripts/verifier.cjs          # contrôles automatiques (axe, cibles 44 px, clavier, formulaires…)
node scripts/captures.cjs 390,768,1440 <dossier>   # captures par section
```

Tous les textes sont dans `content/` (`fr.ts`, `modules.ts`, `legal.ts`, `temoignages.ts`) et les réglages dans `content/config.ts`.

## Plan suivi

1. Mise en place : projet Next.js, TypeScript strict, Tailwind 4 et jetons du § 4.5, polices dans `src/app/fonts/`, `reference/` sorti de `public/`, captures dans `public/assets/captures/`.
2. `content/` complet (§ 5 et § 7 recopiés), `typo()` (insécables posées au rendu), `DeviceFrame`, `Bientot`, `StatusSquare`, `Scene`, `FeatureRow`.
3. Sections S0 à S16, S12 conditionnelle (vide), pages légales, 404.
4. Contrôles Playwright à 320, 390, 768, 1 024, 1 280 et 1 440 px ; axe ; Lighthouse ; SEO et JSON-LD.

## Résultats (2026-12-13)

| Contrôle | Résultat |
|---|---|
| `npm run build` et `npm run lint` | sans erreur ni avertissement TypeScript ; export statique dans `out/` ; seuls avertissements : les 6 captures attendues et le formulaire non branché |
| axe-core WCAG 2.2 AA, 390 et 1 440 px, accueil et pages légales | 0 violation |
| Cibles cliquables ≥ 44 × 44 px, 320 à 1 440 px | toutes conformes |
| Défilement horizontal de la page, 320 à 1 440 px | aucun |
| Clavier | lien d'évitement en premier, menu mobile (Échap, retour du focus), accordéon, Collapsible, focus jamais sous la barre (120 tabulations) |
| `prefers-reduced-motion` | parcours rempli d'emblée aux 6 teintes, défilement non animé, héros immobile |
| Sans JS | tout le contenu visible (21/21 réponses et fonctions repliées) |
| Réseau | aucune requête vers un tiers, aucun cookie, aucune ressource en erreur ; 919 Ko transférés à 390 px page entière défilée (budget 1,2 Mo) |
| Lighthouse mobile (local, simulation 4G, 2 passages) | Performance 93 et 97, Accessibilité 100, Bonnes pratiques 100, SEO 66 ; LCP 2,4 à 2,5 s ; CLS 0 ; TBT 120 à 250 ms |
| JS chargé par l'accueil | 244 Ko gzip en tout, dont environ 176 Ko de socle React / Next.js ; environ 68 Ko propres à la page |
| `afficherBientot: false` | 0 pastille, la construction passe ; à `true`, chaque fonction à venir porte la sienne |
| Recherche `Europe`, `/mois`, `étoiles`, `utilisateurs`, `ChatGPT` (hors config et mention conditionnelle des marques), « → ≈ ✓ ★ », U+202F | rien sur la page |

SEO à 66 : voulu. Tant que `config.siteUrl` vaut `null`, la page est en `noindex` et `robots.txt` en `Disallow: /`.

Hauteurs à 1 440 × 900 : S1 836, S2 861, S3 939, S4 1 491, S5 802, S6 960, S7 1 288, S8 953, S9 3 771, S10 1 068, S10b 1 001, S11 704, S13 1 307, S14 875, S15 979 px. Dépassent d'un écran : S4 (texte, 3 faits, ligne d'aide et 7 exemples sur 5 colonnes, comme le demande le § 5) et, légèrement, S3, S6, S10b et S15.

Captures finales : `docs/captures-finales/` (pages entières à 390, 768 et 1 440 px).

## Écarts et choix à connaître

- **shadcn/ui** : le registre `ui.shadcn.com` était bloqué par le réseau de la session. Les composants (button, card, accordion, sheet, table, input, label, native-select, collapsible, alert, separator, spinner) ont été écrits à la main d'après les sources shadcn, sur les primitives Radix (`radix-ui`), puis ramenés aux jetons du § 4 (pilules, coins 8 à 20 px, texte 700, pas d'opacité). `components.json` est en place : `npx shadcn@latest add …` marchera plus tard.
- **Entrée du héros en CSS**, pas en Motion : le HTML reste dans l'état final, rien ne dépend du JS, et le premier affichage n'attend pas l'hydratation. L'opacité part de 0,01 (invisible à l'œil) pour que le LCP compte dès le premier affichage. Motion sert au remplissage du parcours (S3), chargé après le reste (`LazyMotion` paresseux).
- **Menu mobile** chargé au premier appui (le Dialog Radix pèse environ 40 Ko).
- **`scroll-margin-top` des sections retiré** : il s'additionnait à `scroll-padding-top` (les ancres tombaient 160 px trop bas).
- **Sitemap** : avec `siteUrl` à `null`, `sitemap.xml` est vide (Next ne permet pas d'omettre le fichier dans un export) ; `robots.txt` interdit tout et ne cite pas de sitemap.
- **Captures en réserve** : toutes les captures de `public/assets/captures/` sont copiées dans l'export (et optimisées), y compris celles non utilisées. La page ne charge que les siennes.
- `docs/captures-README.md` : le README des captures, sorti de `public/` pour ne pas être publié (la version du 12/12 est dans `brief/assets/captures/README.md`).
- **`scroll-margin-top`** du § 4.5 non repris (il s'additionne à `scroll-padding-top`).
- **`brief/`** : le brief poussé par Idriss est gardé tel quel dans le dépôt ; ses images de `reference/` ne sont ni dans `public/` ni dans l'export.
- Skills du § 10 (superpowers, Taste, impeccable, seo…) : non installés dans cette session ; leurs contrôles ont été faits à la main et par `scripts/verifier.cjs`.

## Valeurs par défaut encore en place (§ 12)

| # | Question | En place |
|---|---|---|
| 1 | Structure des tarifs, engagement, essai, frais, utilisateur en plus | Tableau du § 5, tous les prix « Prix à venir » |
| 2 | Accord écrit du témoignage des Fenêtres du Midi | `temoignages: []`, S12 non rendue |
| 3 | Adresse de l'appli | Réglé : `urlAppli: "https://app.beabop.fr"`, « Se connecter » affiché |
| 4 | Mesure d'audience | Aucune, aucun cookie, aucun bandeau |
| 5 | Domaine et e-mail de contact | Domaine réglé (`siteUrl: "https://beabop.fr"`, la landing est indexable) ; `emailContact: null` |
| 6 | Webhook du formulaire | Rien : « L'envoi n'est pas encore branché. » (avertissement à la construction) |
| 7 | Durée et forme de la démo | 20 minutes, « sur votre téléphone » |
| 8 | Mentions légales | Champs `[À compléter : …]`, alerte « Texte provisoire » |
| 9 | Relecture juridique | Textes du § 5, `afficherBientot: true`, aucune date d'échéance |
| 10 | Nom définitif | Réglé : `config.nom = "Beabop"` |
| 11 | Page de l'agence | `urlAgence: null`, ligne et lien masqués ; `/leads` existe mais n'est liée nulle part |
| 14 | Durée de création d'un site (`/leads`) | `dureeSiteJours: null` : « Prêt en quelques jours », FAQ « Nous en parlons à l'appel » |
| 12 | Photos réelles sous licence | Captures seules, pas de comparateur |
| 13 | Liaison ChatGPT essayée et consignée ? | `chatgptEssaye: false` : la page ne nomme que Claude |

Et, nouveau : les **6 captures attendues** (§ 9.2) à déposer dans `public/assets/captures/` sous leurs noms exacts, puis `npm run build`.
