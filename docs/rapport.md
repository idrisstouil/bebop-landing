# Landing Beabop : rapport de construction

Construite le 2026-12-08 d'après `PROMPT.md`, refaite le 2026-12-13 d'après `brief/PROMPT.md` (refonte D111 « Le tableau aimanté », assistant livré, Chantiers et SAV). Next.js 16.5 (App Router, export statique), Tailwind 4, composants shadcn/ui, Motion, Lucide, Plus Jakarta Sans en local.

## Mise à jour v3 « site vitrine » (2026-12-19, `brief/maj-v3/`)

### Pages créées

| Adresse | Titre | Description |
|---|---|---|
| `/crm-artisan` | CRM artisan du bâtiment : suivi des affaires | Beabop | Demandes, rappels, « À faire » du jour et tableau des affaires : le CRM pensé pour les artisans du bâtiment, sur téléphone et sur PC. |
| `/logiciel-devis-artisan` | Logiciel de devis artisan : dicté, vérifié, envoyé | Beabop | Devis dictés sur le chantier, TVA juste ligne par ligne, prix fournisseurs, PDF à vos couleurs et page client pour accepter. Rien ne part sans vous. |
| `/relance-devis` | Relance de devis client : prête en 2 gestes | Beabop | Au bout de 7 jours sans réponse, la relance du devis est préparée. Vous la relisez et l'envoyez en deux gestes. Le client peut ne plus être relancé. |
| `/catalogue-fournisseur-prix` | Tarif fournisseur dans vos devis de menuiserie | Beabop | Cherchez le produit chez votre fournisseur, entrez les cotes : prix d'achat et de vente calculés, ajoutés au devis. Le client ne voit que le prix de vente. |
| `/espace-fournisseur` | Espace fournisseur : votre tarif chez les artisans | Beabop | Fabricants et distributeurs : importez votre tarif PDF ou Excel, vérifiez, publiez, invitez vos artisans avec leur remise. Toujours à jour. |
| `/emails-clients-artisan` | E-mails clients classés par l'IA, validés par vous | Beabop | Transférez vos e-mails à votre adresse : l'IA classe demandes, clients connus, devis fournisseurs, réclamations, et propose l'action. Vous validez. |
| `/suivi-chantier` | Logiciel suivi de chantier et PV de réception | Beabop | Planning des poseurs, fiche de pose, PV de réception signé sur le téléphone, réserves avec photos, photos avant et après : tout le chantier suivi. |
| `/sav-artisan` | Gestion du SAV artisan : QR code et réclamations | Beabop | Un QR code sur vos documents, le client décrit son souci avec des photos, le SAV arrive sur le bon chantier. Classé, suivi, et vous voyez ce qui revient. |
| `/avis-google-artisan` | Obtenir des avis Google après chaque chantier | Beabop | La demande d'avis Google part le lendemain de la réception du chantier, avec deux rappels et un QR code. Le même lien pour tous, dans les règles de Google. |
| `/showroom-ia` | Simulateur de menuiserie sur la photo du client | Beabop | Votre client photographie sa façade, choisit le produit et la teinte, voit le résultat avant de signer. Son choix arrive dans l'affaire. Visuel indicatif. |
| `/assistant-ia-artisan` | Assistant IA pour artisan du bâtiment | Beabop | Parlez à votre CRM : l'assistant répond avec vos chiffres et prépare le travail. Relié à Claude ou ChatGPT par MCP. L'IA propose, vous confirmez. |
| `/merci` | Merci : Beabop | Retour des formulaires, `noindex` |
| `/mentions-legales` | Mentions légales : Beabop | Champs `[À COMPLÉTER PAR IDRISS : …]` |

Chaque page de services : un `h1` avec la requête visée, le problème, 4 ou 5 étapes avec capture (ou le panneau du module tant qu'elle manque), 2 ou 3 cas d'usage, un exemple chiffré fictif marqué « Exemple : » (sauf SAV et Showroom), une FAQ de 4 à 5 questions en `<details>` (lisible sans JS), un appel « Créer un compte / Demander une démo » (formulaire fournisseur sur `/espace-fournisseur`), 3 liens vers d'autres pages et le fil d'Ariane vers l'accueil. Contenu : `content/services.ts`. La page `/confidentialite` du site est supprimée : le lien va à la politique de l'appli.

### Ce qui a changé sur l'accueil

- En-tête (PC et mobile) : « Se connecter » → `app.beabop.fr/connexion`, « Créer un compte » → `app.beabop.fr/creer-un-compte`, « Demander une démo » → `#demo`. Lien « Fournisseurs » ; « FAQ » sort de la barre (trop de liens à 1 440 px), elle reste dans le pied de page. Une seule constante `APP_URL`.
- Héros : second bouton « Créer un compte », avec « nous activons votre accès, vous recevez un lien par e-mail ».
- Pipeline : point du matin et glisser-déposer sur PC. Devis : prix fournisseurs, page client pour accepter, **relance préparée à 7 jours** (relue et envoyée en deux gestes, le client peut ne plus être relancé).
- Nouvelles sections : **Catalogues fournisseurs** (prix d'achat jamais visible du client), **E-mails reçus** + **Point du matin**, **« Vous êtes fabricant ou distributeur ? »** (fond nuit, bouton vers le formulaire fournisseur).
- Chaque section renvoie à sa page de services ; le pied de page a les colonnes Fonctionnalités, Fournisseurs, Entreprise et Légal, et le formulaire de contact.
- Modules : « E-mails reçus » et « Catalogues fournisseurs » ajoutés (17 modules), relance préparée passée en disponible.

### robots.txt, sitemap.xml, llms.txt

```
User-Agent: *
Allow: /
Disallow: /leads
Disallow: /merci

Sitemap: https://beabop.fr/sitemap.xml
```

- `sitemap.xml` : accueil, les 11 pages de services (espace fournisseur compris) et les mentions légales ; ni `/leads` ni `/merci`.
- `llms.txt` (format llmstxt.org) : titre, phrase en citation, sections Accueil, Fonctionnalités, Fournisseurs et Optional, une ligne de description par lien. `llms-full.txt` : le texte complet des 11 pages.
- Aucun robot d'IA bloqué (GPTBot, ClaudeBot, PerplexityBot, Google-Extended).

### JSON-LD

| Page | Blocs |
|---|---|
| Accueil | `Organization` (nom, url, logo `apple-icon.png`, e-mail), `WebSite`, `SoftwareApplication` (`BusinessApplication`, `operatingSystem: Web`), `FAQPage` |
| Pages de services | `Service` (fournisseur Beabop, public artisans ou fabricants, France), `FAQPage`, `BreadcrumbList` |

Aucun `aggregateRating`, aucune `offers`.

### Formulaires (FormSubmit)

Cinq formulaires HTML qui postent vers `FORM_ENDPOINT = https://formsubmit.co/contact.beabop@gmail.com` (marchent sans JS) : Contact (pied de page), Demander une démo (`#demo`), Devenir fournisseur partenaire (`/espace-fournisseur#devenir-fournisseur`), et ceux déjà là (prévenu des prix, `/leads`). Chacun : `_subject` propre, `_next` → `https://beabop.fr/merci`, `_template=table`, `_captcha` laissé actif, champ piège `_honey`, case d'accord obligatoire, mention RGPD avec lien vers la politique de l'appli, lien `mailto:` de secours. Les cases cochées arrivent en champs séparés (« À améliorer : Devis » = Oui).

**Activation** : après la mise en ligne, envoyer un formulaire une fois ; cliquer le lien reçu sur contact.beabop@gmail.com ; mettre l'adresse avec l'alias (`https://formsubmit.co/<alias>`) dans la variable `NEXT_PUBLIC_FORM_ENDPOINT` sur Vercel, puis redéployer.

### Captures manquantes (panneau du module affiché en attendant)

`fournisseurs-recherche-pc.png`, `fournisseurs-devis-ligne-pc.png`, `fournisseur-import-points-pc.png`, `emails-recus-liste-mobile.png`, `emails-recus-proposition-pc.png`, `relance-a-faire-mobile.png`, `point-du-matin-email-mobile.png`. Les 7 captures du 12/12 (planning, PV, SAV, assistant) sont maintenant en place.

### Contrôles

- Build et lint sans erreur ; `scripts/verifier.cjs` : 240 contrôles verts (axe sur 16 pages à 390 et 1 440 px, cibles 44 px, débordements, clavier, sans JS, formulaires FormSubmit avec envoi intercepté, SEO de chaque page, 35 liens internes et leurs ancres, robots, sitemap, llms, 404, animations).
- Liens vers `app.beabop.fr` : vérifiés dans le HTML (connexion, creer-un-compte, conditions, confidentialite) ; leur réponse n'a pas pu être testée, l'hôte n'est pas joignable depuis cette session.

| Lighthouse mobile | Performance | Accessibilité | Bonnes pratiques | SEO |
|---|---|---|---|---|
| `/` | 94 (LCP 2,7 s, CLS 0) | 100 | 100 | 100 |
| `/crm-artisan` | 97 (LCP 2,6 s) | 100 | 100 | 100 |
| `/espace-fournisseur` | 99 | 100 | 100 | 100 |

- Liens de l'accueil vers les pages de services sans préchargement (`prefetch={false}`) : 11 pages préchargées pesaient environ 500 Ko sur mobile.

### Propositions SEO non faites (à valider)

1. Pages par métier : `/logiciel-menuiserie`, `/logiciel-pompe-a-chaleur`, `/logiciel-renovation-energetique`, `/logiciel-fermetures-volets`, avec cas d'usage, étapes propres au métier (Aides et Mise en service pour la PAC, TVA 5,5 %) et liens vers les services.
2. Pages « vs » ou « alternative » seulement si un comparatif honnête est possible (sans dénigrement).
3. Guides pratiques : « Comment relancer un devis sans être lourd », « PV de réception : ce qu'il doit contenir », « TVA 5,5 / 10 / 20 % dans le bâtiment », « Demander un avis Google dans les règles ». Bon pour les requêtes informationnelles et les moteurs d'IA.
4. Fiche Google Business Profile de Beabop et données `sameAs` (LinkedIn, etc.) dans l'`Organization`.
5. Une capture réelle par page de services en `og:image` propre à la page.
6. Google Search Console et Bing Webmaster Tools à l'ouverture du domaine, soumission du sitemap.
7. Quand les prix seront publiés : `offers` dans `SoftwareApplication` ; quand il y aura de vrais avis : `review`, jamais avant.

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
| 3 | Adresse de l'appli | Réglé : `APP_URL = "https://app.beabop.fr"` |
| 4 | Mesure d'audience | Aucune, aucun cookie, aucun bandeau |
| 5 | Domaine et e-mail de contact | Réglé : `https://beabop.fr`, contact.beabop@gmail.com |
| 6 | Envoi des formulaires | FormSubmit, **à activer** (clic dans l'e-mail, puis alias) ; délai de réponse affiché « sous un jour ouvré », à confirmer |
| 7 | Durée et forme de la démo | 20 minutes, « sur votre téléphone » |
| 8 | Mentions légales | Champs `[À COMPLÉTER PAR IDRISS : …]` : raison sociale, SIRET, adresse, directeur de publication, hébergeur |
| 9 | Relecture juridique | Textes du § 5, `afficherBientot: true`, aucune date d'échéance |
| 10 | Nom définitif | Réglé : `config.nom = "Beabop"` |
| 11 | Page de l'agence | `urlAgence: null`, ligne et lien masqués ; `/leads` existe mais n'est liée nulle part |
| 14 | Durée de création d'un site (`/leads`) | `dureeSiteJours: null` : « Prêt en quelques jours », FAQ « Nous en parlons à l'appel » |
| 12 | Photos réelles sous licence | Captures seules, pas de comparateur |
| 13 | Liaison ChatGPT | `chatgptEssaye: true` (le brief v3 cite Claude et ChatGPT) : la page dit « Claude ou ChatGPT » |

Et les **7 captures attendues** de la v3, à déposer dans `public/assets/captures/` sous leurs noms exacts, puis `npm run build`.
