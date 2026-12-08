# Landing Bebop 360 : rapport de construction

Construite le 2026-12-08 d'après `PROMPT.md`. Next.js 16.5 (App Router, export statique), Tailwind 4, composants shadcn/ui, Motion, Lucide, Archivo en local.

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

## Résultats

| Contrôle | Résultat |
|---|---|
| `npm run build` et `npm run lint` | sans erreur ni avertissement TypeScript ; export statique dans `out/` |
| axe-core WCAG 2.2 AA, 390 et 1 440 px, accueil et pages légales | 0 violation |
| Cibles cliquables ≥ 44 × 44 px (hors liens dans une phrase), 6 largeurs | toutes conformes |
| Défilement horizontal de la page, 320 à 1 440 px | aucun |
| Clavier | lien d'évitement en premier, menu mobile (focus piégé, Échap, retour du focus), accordéon (Entrée), Collapsible, focus jamais sous la barre |
| `prefers-reduced-motion` | parcours rempli d'emblée, défilement non animé, héros immobile |
| Sans JS | tout le contenu visible (réponses de la FAQ et fonctions repliées comprises) |
| Réseau | aucune requête vers un tiers, aucun cookie, aucune ressource en erreur ; 615 Ko transférés à 390 px page entière défilée |
| Lighthouse mobile (local, simulation 4G) | Performance 94 à 96, Accessibilité 100, Bonnes pratiques 100, SEO 66 ; CLS 0 ; TBT 110 à 190 ms ; LCP 2,4 à 3,0 s |
| JS propre à la page | environ 64 Ko gzip (le reste, environ 176 Ko, est le socle React / Next.js commun à toute page Next) |
| `afficherBientot: false` | 0 pastille, la construction passe ; à `true` : 72 pastilles |

SEO à 66 : c'est voulu. Tant que `config.siteUrl` vaut `null`, la page est en `noindex` et `robots.txt` en `Disallow: /`, et Lighthouse retire ces points. Avec un domaine, la note remonte.

LCP : juste à la limite des 2,5 s en simulation locale (le serveur de test ajoute 450 ms de premier octet). Chez un hébergeur avec CDN, il devrait passer dessous. À remesurer sur le vrai domaine.

Captures finales : `docs/captures-finales/` (pages entières à 390, 768 et 1 440 px).

## Écarts et choix à connaître

- **shadcn/ui** : le registre `ui.shadcn.com` était bloqué par le réseau de la session. Les composants (button, card, accordion, sheet, table, input, label, native-select, collapsible, alert, separator, spinner) ont été écrits à la main d'après les sources shadcn, sur les primitives Radix (`radix-ui`), puis ramenés aux jetons du § 4 (coins 2 px, 600, pas d'opacité). `components.json` est en place : `npx shadcn@latest add …` marchera plus tard.
- **Entrée du héros en CSS**, pas en Motion : le HTML reste dans l'état final, rien ne dépend du JS, et le premier affichage n'attend pas l'hydratation. L'opacité part de 0,01 (invisible à l'œil) pour que le LCP compte dès le premier affichage. Motion sert au remplissage du parcours (S3), chargé après le reste (`LazyMotion` paresseux).
- **Menu mobile** chargé au premier appui (le Dialog Radix pèse environ 40 Ko).
- **`scroll-margin-top` des sections retiré** : il s'additionnait à `scroll-padding-top` (les ancres tombaient 160 px trop bas).
- **Sitemap** : avec `siteUrl` à `null`, `sitemap.xml` est vide (Next ne permet pas d'omettre le fichier dans un export) ; `robots.txt` interdit tout et ne cite pas de sitemap.
- **Une section par écran à 1 440 × 900** : tenu pour S1, S2, S5, S8, S10, S11, S14. Dépassent légèrement : S3 (904 px), S6 (881 px), S15 (958 px). Dépassent nettement : S4 Assistant (1 262 px : le § 5 met texte, 3 faits et 7 exemples dans 5 colonnes) et S7 Showroom (1 334 px, 2 écrans permis). S9 et S13 prennent 2 écrans ou plus, comme prévu.
- **Captures en réserve** : toutes les captures de `public/assets/captures/` sont copiées dans l'export (et optimisées), y compris celles non utilisées. La page ne charge que les siennes.
- `docs/captures-README.md` : le README des captures, sorti de `public/` pour ne pas être publié.
- Skills du § 10 (superpowers, Taste, impeccable, seo…) : non installés dans cette session ; leurs contrôles ont été faits à la main et par `scripts/verifier.cjs`.

## Valeurs par défaut encore en place (§ 12)

| # | Question | En place |
|---|---|---|
| 1 | Structure des tarifs, engagement, essai, frais, utilisateur en plus | Tableau du § 5, tous les prix « Prix à venir » |
| 2 | Accord écrit du témoignage des Fenêtres du Midi | `temoignages: []`, S12 non rendue |
| 3 | Adresse de l'appli | `urlAppli: null`, « Se connecter » masqué |
| 4 | Mesure d'audience | Aucune, aucun cookie, aucun bandeau |
| 5 | Domaine et e-mail de contact | `siteUrl: null` (noindex), `emailContact: null` |
| 6 | Webhook du formulaire | Rien : « L'envoi n'est pas encore branché. » (avertissement à la construction) |
| 7 | Durée et forme de la démo | 20 minutes, « sur votre téléphone » |
| 8 | Mentions légales | Champs `[À compléter : …]`, alerte « Texte provisoire » |
| 9 | Relecture juridique | Textes du § 5, `afficherBientot: true`, aucune date d'échéance |
| 10 | Nom définitif | `config.nom = "Bebop 360"` |
| 11 | Page de l'agence | `urlAgence: null`, ligne et lien masqués |
| 12 | Photos réelles sous licence | Captures seules, pas de comparateur |
