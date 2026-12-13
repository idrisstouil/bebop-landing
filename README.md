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
- Formulaires : définir `NEXT_PUBLIC_FORM_ENDPOINT` (webhook, POST JSON) ou `config.emailContact` (repli `mailto:`).
  Le formulaire de `/leads` envoie `type: "leads"`, celui de la landing `type: "demo"`.
- Marque : logos et symbole dans `public/assets/brand/`, favicon `src/app/icon.svg`, `src/app/favicon.ico`,
  `src/app/apple-icon.png`, image de partage `public/og-beabop.png`.
- `/leads` : `noindex, nofollow`, absente du sitemap, aucun lien depuis la landing. Elle n'est accessible que par son lien direct.

## Ajouter les 6 captures qui manquent

Tant qu'une capture manque, la section affiche son remplaçant (Assistant, Chantiers, SAV) et le build l'indique
(« Capture absente : … »). Pour les ajouter :

1. Copier les fichiers, avec ces noms exacts, depuis
   `C:\Users\Idriss\Desktop\bepop\crm360\docs\landing\assets\captures\` vers `public/assets/captures/` :
   - `chantier-planning-pc.png`
   - `chantier-pv-mobile.png`
   - `sav-fiche-pc.png`
   - `sav-formulaire-mobile.png`
   - `assistant-chat-mobile.png`
   - `assistant-outils-pc.png`
2. Relancer `npm run build`. Rien d'autre à changer dans le code.

Les captures vont par paire : une section garde son remplaçant tant que ses deux fichiers ne sont pas là.
