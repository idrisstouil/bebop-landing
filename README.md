# Landing Bebop 360

Page unique, statique (Next.js, export `out/`), en français. Tous les textes : `content/`. Réglages : `content/config.ts`.

```bash
npm install
npm run build
npm run serve
```

- Brief d'origine : `PROMPT.md` (sources : `contenu.md`, `style.md`).
- Rapport de construction, résultats des contrôles et valeurs par défaut : `docs/rapport.md`.
- Captures d'un concurrent pour inspiration : `reference/` (jamais publié, hors de `public/`).
- Formulaires : définir `NEXT_PUBLIC_FORM_ENDPOINT` (webhook, POST JSON) ou `config.emailContact` (repli `mailto:`).
