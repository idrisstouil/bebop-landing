// Contrôles automatiques de la liste de vérification (§ 11) sur l'export servi en local.
// Lancer : npm run build && npm run serve, puis node scripts/verifier.cjs
// Pastilles pleines du parcours : Ciel, Violet, Prune, Soleil, Indigo, Pomme (§ 5, S3).
const TEINTES_PARCOURS = ["rgb(56, 178, 240)", "rgb(139, 69, 230)", "rgb(167, 51, 158)", "rgb(255, 201, 51)", "rgb(90, 72, 214)", "rgb(154, 209, 75)"];
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const URL = process.env.URL ?? "http://localhost:3000";
let echecs = 0;
const ok = (cond, msg) => { console.log(`${cond ? "OK  " : "ÉCHEC"} ${msg}`); if (!cond) echecs++; };

(async () => {
  const browser = await chromium.launch();

  // 1. axe-core WCAG 2.2 AA à 390 et 1 440 px, sur la page et les pages légales
  for (const w of [390, 1440]) {
    for (const chemin of ["/", "/leads", "/mentions-legales", "/confidentialite"]) {
      const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
      const page = await ctx.newPage();
      await page.goto(URL + chemin, { waitUntil: "networkidle" });
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      ok(r.violations.length === 0, `axe ${w}px ${chemin} : ${r.violations.length} violation(s) ${r.violations.map((v) => `${v.id}(${v.nodes.length})`).join(" ")}`);
      for (const v of r.violations) for (const n of v.nodes.slice(0, 3)) console.log(`      ${v.id} ${n.target} ${n.failureSummary?.split("\n")[1] ?? ""}`);
      await ctx.close();
    }
  }

  // 2. Cibles de 44 × 44 px (hors liens dans une phrase) et aucun débordement horizontal
  for (const [w, chemin] of [320, 390, 768, 1024, 1280, 1440].flatMap((w) => [[w, "/"], [w, "/leads"]])) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(URL + chemin, { waitUntil: "networkidle" });
    const petits = await page.$$eval("a[href], button, input, select, summary", (els) =>
      els.filter((e) => {
        const r = e.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false; // masqué
        if (e.closest("[aria-hidden=true]") || e.tabIndex < 0 || e.classList.contains("sr-only")) return false;
        if (e.tagName === "A" && e.parentElement && e.parentElement.tagName === "P" && e.parentElement.textContent.trim() !== e.textContent.trim()) return false; // lien dans une phrase
        return r.height < 44 - 0.5 || r.width < 44 - 0.5;
      }).map((e) => `${e.tagName} « ${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 30)} » ${Math.round(e.getBoundingClientRect().width)}×${Math.round(e.getBoundingClientRect().height)}`));
    ok(petits.length === 0, `cibles ≥ 44 px à ${w}px ${chemin} ${petits.slice(0, 6).join(" ; ")}`);
    const deb = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    ok(deb <= 0, `pas de défilement horizontal à ${w}px ${chemin} (${deb})`);
    await page.close();
  }

  // 3. Clavier : lien d'évitement, menu mobile, Échap et retour du focus
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    await page.keyboard.press("Tab");
    ok((await page.evaluate(() => document.activeElement.textContent)).includes("Aller au contenu"), "premier Tab : « Aller au contenu »");
    const menu = page.locator("button[aria-controls=menu-mobile]");
    ok((await menu.getAttribute("aria-expanded")) === "false" && !!(await menu.getAttribute("aria-controls")), "bouton Menu : aria-expanded et aria-controls");
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.waitForSelector("[role=dialog]");
    ok((await menu.getAttribute("aria-expanded")) === "true", "menu ouvert");
    await page.keyboard.press("Escape");
    await page.waitForTimeout(100);
    ok((await page.$("[role=dialog]")) === null, "Échap ferme le menu");
    ok(await menu.evaluate((b) => b === document.activeElement), "le focus revient au bouton Menu");
    // Lien du menu : ferme puis va à l'ancre
    await menu.click();
    await page.getByRole("dialog").getByRole("link", { name: "Tarifs" }).click();
    await page.waitForFunction(() => Math.abs(document.getElementById("tarifs").getBoundingClientRect().top - 80) < 30 || Math.abs(document.getElementById("tarifs").getBoundingClientRect().top) < 90, null, { timeout: 5000 }).catch(() => {});
    const top = await page.$eval("#tarifs", (e) => Math.round(e.getBoundingClientRect().top));
    ok(Math.abs(top - 80) < 30 || Math.abs(top) < 90, `lien du menu mène à #tarifs (haut à ${top}px)`);
    await page.close();
  }

  // 4. Focus jamais caché sous la barre collante (scroll-padding)
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    let cache = 0;
    for (let i = 0; i < 120; i++) {
      await page.keyboard.press("Tab");
      const r = await page.evaluate(() => { const e = document.activeElement; const b = e.getBoundingClientRect(); return { top: b.top, header: !!e.closest("header"), nom: e.tagName + " " + (e.textContent || "").trim().slice(0, 30) }; });
      if (!r.header && r.nom.slice(0, 4) !== "BODY" && r.top < 64) { cache++; console.log(`      sous la barre : ${r.nom} (${Math.round(r.top)})`); }
    }
    ok(cache === 0, `focus jamais sous la barre (${cache} cas sur 120 tabulations)`);
    await page.close();
  }

  // 5. Mouvement réduit : le parcours est rempli d'emblée
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    const fonds = await page.$$eval("#parcours ol > li > div:first-child > span:first-child", (els) => els.map((e) => getComputedStyle(e).backgroundColor));
    ok(fonds.length === 6 && fonds.every((c, i) => c === TEINTES_PARCOURS[i]), `parcours rempli avec mouvement réduit (${fonds.join(", ")})`);
    ok((await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)) === "auto", "défilement non animé");
    await page.close();
  }
  // 5 bis. Avec mouvement : le parcours se remplit au défilement
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    await page.$eval("#parcours", (e) => e.scrollIntoView());
    await page.waitForTimeout(1800);
    const fonds = await page.$$eval("#parcours ol > li > div:first-child > span:first-child", (els) => els.map((e) => getComputedStyle(e).backgroundColor));
    ok(fonds.length === 6 && fonds.every((c, i) => c === TEINTES_PARCOURS[i]), "parcours rempli après l'animation");
    await page.close();
  }

  // 6. Sans JS : tout le contenu est visible
  {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    await page.goto(URL + "/", { waitUntil: "load" });
    const visibles = await page.$$eval(".accordeon-contenu, .collapsible-contenu", (els) => els.filter((e) => e.offsetHeight > 0).length + "/" + els.length);
    const [a, b] = visibles.split("/");
    ok(a === b, `sans JS : réponses et fonctions visibles (${visibles})`);
    ok(await page.isVisible("text=Visuel indicatif généré par IA, non contractuel"), "mention du Showroom visible");
    await ctx.close();
  }

  // 7. Aucune requête vers un tiers, aucun cookie ; FAQ fermée avec JS
  {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    const tiers = [];
    let octets = 0;
    const erreurs = [];
    page.on("response", (r) => { if (r.status() >= 400) erreurs.push(`${r.status()} ${r.url()}`); });
    page.on("request", (r) => { if (!r.url().startsWith(URL) && !r.url().startsWith("data:")) tiers.push(r.url()); });
    page.on("response", async (r) => { try { octets += (await r.body()).length; } catch {} });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } });
    await page.waitForTimeout(500);
    ok(tiers.length === 0, `aucune requête vers un tiers ${tiers.slice(0, 3).join(" ")}`);
    ok((await ctx.cookies()).length === 0, "aucun cookie");
    ok(erreurs.length === 0, `aucune ressource en erreur ${erreurs.slice(0, 3).join(" ")}`);
    console.log(`      poids total transféré à 390 px (page défilée) : ${(octets / 1024).toFixed(0)} Ko`);
    ok(octets < 1.2 * 1024 * 1024, "page ≤ 1,2 Mo à 390 px");
    const faqOuvertes = await page.$$eval("#faq .accordeon-contenu", (els) => els.filter((e) => e.offsetHeight > 0).length);
    ok(faqOuvertes === 0, "FAQ fermée au chargement");
    await page.getByRole("button", { name: /Je dois changer/ }).focus();
    await page.keyboard.press("Enter");
    await page.waitForTimeout(300);
    ok((await page.$$eval("#faq .accordeon-contenu", (els) => els.filter((e) => e.offsetHeight > 0).length)) === 1, "Entrée ouvre une question");
    await ctx.close();
  }

  // 8. Formulaire de démo : erreurs, focus, champ piège, « pas encore branché », succès, échec, hors ligne
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const logs = [];
    page.on("console", (m) => logs.push(m.text()));
    await page.goto(URL + "/#demo", { waitUntil: "networkidle" });
    const form = page.locator("#demo form");
    await form.getByRole("button", { name: "Demander une démo" }).click();
    ok(await page.isVisible("text=Indiquez votre nom."), "erreur nom");
    ok(await page.isVisible("text=Indiquez un numéro à 10 chiffres"), "erreur téléphone");
    ok(await page.evaluate(() => document.activeElement.id === "demo-nom"), "focus sur le premier champ en erreur");
    ok((await page.getAttribute("#demo-nom", "aria-invalid")) === "true" && (await page.getAttribute("#demo-nom", "aria-describedby")) === "demo-nom-erreur", "aria-invalid et aria-describedby");
    await page.fill("#demo-nom", "Jean Test");
    await page.fill("#demo-telephone", "06.12.34.56.78");
    await page.fill("#demo-email", "jean@");
    await form.getByRole("button", { name: "Demander une démo" }).click();
    ok(await page.isVisible("text=Cette adresse e-mail semble incomplète."), "erreur e-mail");
    await page.fill("#demo-email", "");
    await page.fill("#demo-telephone", "+33 6 12 34 56 78");
    await form.getByRole("button", { name: "Demander une démo" }).click();
    await page.waitForTimeout(200);
    ok(await page.isVisible("text=L'envoi n'est pas encore branché."), "sans webhook ni e-mail : « pas encore branché »");
    ok(logs.some((l) => l.includes("non branché")), "avertissement dans la console");
    ok(await page.isVisible("text=Mention") || (await page.isVisible("text=utilise ces informations seulement")), "mention RGPD sous le formulaire");
    ok((await page.$$("#demo input[type=checkbox]")).length === 0, "aucune case précochée");
    await page.close();
  }

  // 9. Animations en boucle (WCAG 2.2.2) : elles tournent à l'écran, s'arrêtent hors écran et au bouton (pas au survol)
  //    pause ; avec mouvement réduit, état fixe sans bouton. Page cachée /leads : noindex, hors sitemap, sans lien.
  {
    const ANIMS = [["/", "#accueil figure"], ["/", "#demandes"], ["/leads", "#accueil"], ["/leads", "#tri"]];
    const empreinte = (page, sel) => page.$eval(sel, (e) => e.innerHTML.length + "|" + [...e.querySelectorAll("[data-etat],[style]")].map((x) => (x.getAttribute("data-etat") || "") + (x.getAttribute("style") || "")).join("").length + "|" + e.textContent);
    for (const [chemin, sel] of ANIMS) {
      const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
      await page.goto(URL + chemin, { waitUntil: "networkidle" });
      await page.$eval(sel, (e) => e.scrollIntoView({ block: "center" }));
      await page.mouse.move(2, 2);
      const a = await empreinte(page, sel);
      await page.waitForTimeout(5000);
      const b = await empreinte(page, sel);
      ok(a !== b, `${chemin} ${sel} : l'animation tourne à l'écran`);
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      await page.waitForTimeout(3000);
      const c = await empreinte(page, sel);
      await page.waitForTimeout(4000);
      ok(c === (await empreinte(page, sel)), `${chemin} ${sel} : en pause hors écran`);
      await page.$eval(sel, (e) => e.scrollIntoView({ block: "center" }));
      const bouton = page.locator(`${sel} button[aria-label="Mettre l'animation en pause"]`);
      await bouton.click();
      ok((await page.locator(`${sel} button[aria-label="Relancer l'animation"]`).count()) === 1, `${chemin} ${sel} : bouton pause (44 px) → lecture`);
      await page.mouse.move(2, 2);
      await page.waitForTimeout(3000);
      const d = await empreinte(page, sel);
      await page.waitForTimeout(4000);
      ok(d === (await empreinte(page, sel)), `${chemin} ${sel} : arrêtée après le bouton pause`);
      await page.locator(`${sel} button[aria-label="Relancer l'animation"]`).click();
      await page.waitForTimeout(5000);
      ok(d !== (await empreinte(page, sel)), `${chemin} ${sel} : repart après le bouton lecture`);
      await page.close();
      const r = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
      await r.goto(URL + chemin, { waitUntil: "networkidle" });
      await r.$eval(sel, (e) => e.scrollIntoView({ block: "center" }));
      const e1 = await empreinte(r, sel);
      await r.waitForTimeout(6000);
      ok(e1 === (await empreinte(r, sel)) && (await r.locator(`${sel} button[aria-label^="Mettre"]`).count()) === 0, `${chemin} ${sel} : état fixe avec mouvement réduit`);
      await r.close();
    }
    // Survol : la souris n'arrête pas l'animation 2 (elle tourne toujours ; seul le bouton l'arrête)
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    await page.$eval("#demandes", (e) => e.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(1500);
    await page.hover("#demandes svg");
    await page.waitForTimeout(1000);
    const s1 = await empreinte(page, "#demandes");
    await page.waitForTimeout(4000);
    ok(s1 !== (await empreinte(page, "#demandes")), "/ #demandes : continue de tourner sous la souris");
    // /leads cachée
    const robots = await page.goto(URL + "/leads").then(() => page.$eval('meta[name="robots"]', (m) => m.content));
    ok(/noindex/.test(robots) && /nofollow/.test(robots), `/leads : ${robots}`);
    const plan = await (await fetch(URL + "/sitemap.xml")).text();
    ok(!plan.includes("/leads"), "/leads absente du sitemap");
    await page.goto(URL + "/", { waitUntil: "networkidle" });
    ok((await page.$$eval('a[href*="leads"]', (x) => x.length)) === 0, "aucun lien vers /leads depuis la landing");
    await page.close();
  }

  await browser.close();
  console.log(echecs === 0 ? "\nTout est vert." : `\n${echecs} contrôle(s) en échec.`);
  process.exit(echecs ? 1 : 0);
})();
