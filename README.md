# Landing Beabop

Landing statique (Next.js, export `out/`), en français, et page cachée `/leads` (« Beabop Leads »).
Tous les textes : `content/` (`fr.ts` pour la landing, `leads.ts` pour `/leads`). Réglages : `content/config.ts`.

```bash
npm install
npm run build
npm run serve
```

- Brief d'origine : `PROMPT.md` ; mises à jour : `brief/` (dont `brief/maj-2026-12/`, marque Beabop, animations et `/leads`).
- Rapport de construction, résultats des contrôles et valeurs par défaut : `docs/rapport.md`.
- Captures d'un concurrent pour inspiration : `reference/` (jamais publié, hors de `public/`).
- Appli : une seule constante `APP_URL` (`content/config.ts`), d'où viennent Se connecter, Créer un compte, Conditions et Confidentialité.
- Formulaires : HTML pur envoyé à FormSubmit (`FORM_ENDPOINT` dans `content/config.ts`), sans serveur ni JS.
  Définitions dans `content/formulaires.ts`. Activation : voir plus bas.
- Pages de services (référencement) : `content/services.ts`, une entrée par page, rendue par `src/app/[slug]/page.tsx`.
- Marque : logos et symbole dans `public/assets/brand/`, favicon `src/app/icon.svg`, `src/app/favicon.ico`,
  `src/app/apple-icon.png`, image de partage `public/og-beabop.png`.
- `/leads` : `noindex, nofollow`, absente du sitemap, aucun lien depuis la landing. Elle n'est accessible que par son lien direct.

## Activer les formulaires (FormSubmit)

1. Envoyer une première fois n'importe quel formulaire du site en ligne.
2. FormSubmit envoie un e-mail d'activation à `contact.beabop@gmail.com` : cliquer sur le lien.
3. FormSubmit donne ensuite une adresse alias aléatoire. Sur Vercel : Settings, Environment Variables, ajouter
   `NEXT_PUBLIC_FORM_ENDPOINT` = `https://formsubmit.co/<alias>` (Production et Preview), puis redéployer
   (Deployments, « Redeploy »). Aucun changement de code. Sans cette variable, l'e-mail en clair est utilisé.

Après l'envoi, FormSubmit renvoie le visiteur sur `https://beabop.fr/merci`.

## Ajouter les captures qui manquent

Tant qu'une capture manque, la section affiche le panneau du module et le build l'indique (« Capture absente : … »).
Copier les fichiers, avec ces noms exacts, dans `public/assets/captures/`, puis relancer `npm run build` :

- `fournisseurs-recherche-pc.png` : page Fournisseurs, produit configuré avec prix d'achat et de vente
- `fournisseurs-devis-ligne-pc.png` : ligne fournisseur ajoutée au devis
- `fournisseur-import-points-pc.png` : espace fournisseur, points à vérifier après lecture du tarif
- `emails-recus-liste-mobile.png` : liste des e-mails reçus classés
- `emails-recus-proposition-pc.png` : e-mail ouvert avec la proposition « Créer l'affaire »
- `relance-a-faire-mobile.png` : relance prête dans « À faire »
- `point-du-matin-email-mobile.png` : e-mail « Votre journée »

Format : PNG de 200 Ko au plus ; PC en 1 440 × 900 ; mobile pris en 390 × 844 à l'échelle 2. Rien d'autre à changer.
