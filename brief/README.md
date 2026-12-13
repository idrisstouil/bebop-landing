# Landing Bebop 360 : mode d'emploi

Version du 2026-12-13 : refonte, assistant livré, Chantier, SAV, outils IA.

1. Polices déjà copiées dans `docs/landing/assets/fonts/` : **Plus Jakarta Sans** seulement (`plus-jakarta-sans-latin.woff2`, `plus-jakarta-sans-latin-ext.woff2`, `OFL-plus-jakarta-sans.txt`), police de la refonte D111. Les fichiers Archivo ont été supprimés.
2. Crée un dossier de projet vide (hors de `crm360`) et copie tout `docs/landing/assets/` dans son `public/` : tu obtiens `public/assets/captures/`, `public/assets/reference/` et `public/assets/fonts/`.
3. Ouvre une nouvelle conversation Claude Code dans ce dossier et colle tout le contenu de `PROMPT.md`, tel quel. Elle déplacera seule `reference/` hors de `public/` et les polices dans `src/app/fonts/`.
4. Elle te posera 13 questions (tarifs, témoignage, adresse de l'appli, cookies, domaine, ChatGPT…) et continuera avec les valeurs par défaut : réponds quand tu peux.
5. `contenu.md` et `style.md` sont les sources du prompt : ne les colle pas, tout ce qu'il faut est déjà dans `PROMPT.md`.
6. Captures : celles de `assets/captures/` ont été **refaites le 12/12/2026 dans le nouveau style** de l'appli, sous les mêmes noms (détail dans `assets/captures/README.md`). **Six captures sont à venir**, à ajouter dans `assets/captures/` sous ces noms exacts (PC 1 440 × 900 ; mobile 390 × 844 à l'échelle 2, soit 780 × 1 688 ; données fictives de Menuiseries Durand) :
   - livrable 6 Chantier : `chantier-planning-pc.png` (planning de la semaine), `chantier-pv-mobile.png` (PV signé au doigt, avec une réserve) ;
   - livrable 7 SAV : `sav-fiche-pc.png` (fiche d'un SAV rattaché et classé), `sav-formulaire-mobile.png` (formulaire du client ouvert par le QR) ;
   - assistant IA : `assistant-chat-mobile.png` (conversation dans l'appli avec une carte à confirmer), `assistant-outils-pc.png` (écran « Ce que l'IA peut faire »).
   Tant qu'elles manquent, la landing affiche un remplaçant (captures de la fiche d'affaire, panneau du module SAV, conversation en HTML) ; une fois ajoutées, une nouvelle construction de la landing les montre sans changer le code (`PROMPT.md` § 4.6 et § 9.2).
7. ChatGPT : la page ne nomme que Claude tant que la liaison avec ChatGPT n'a pas été essayée pour de vrai et consignée sur la recette (spec du livrable 5). Quand c'est fait, passer `chatgptEssaye` à `true` dans `content/config.ts` de la landing.
