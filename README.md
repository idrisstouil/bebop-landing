# Landing Bebop 360 : mode d'emploi

1. Polices déjà copiées dans `docs/landing/assets/fonts/` (`archivo-latin.woff2`, `archivo-latin-ext.woff2`, `OFL.txt`).
2. Crée un dossier de projet vide (hors de `crm360`) et copie tout `docs/landing/assets/` dans son `public/` : tu obtiens `public/assets/captures/`, `public/assets/reference/` et `public/assets/fonts/`.
3. Ouvre une nouvelle conversation Claude Code dans ce dossier et colle tout le contenu de `PROMPT.md`, tel quel. Elle déplacera seule `reference/` hors de `public/` et les polices dans `src/app/fonts/`.
4. Elle te posera 12 questions (tarifs, témoignage, adresse de l'appli, cookies, domaine…) et continuera avec les valeurs par défaut : réponds quand tu peux.
5. `contenu.md` et `style.md` sont les sources du prompt : ne les colle pas, tout ce qu'il faut est déjà dans `PROMPT.md`.
