// Contrôles automatiques de la liste de vérification (§ 11) sur l'export servi en local.
// Lancer : npm run build && npm run serve, puis node scripts/verifier.cjs
// Pastilles pleines du parcours : Ciel, Violet, Prune, Soleil, Indigo, Pomme (§ 5, S3).
const TEINTES_PARCOURS = ["rgb(56, 178, 240)", "rgb(139, 69, 230)", "rgb(167, 51, 158)", "rgb(255, 201, 51)", "rgb(90, 72, 214)", "rgb(154, 209, 75)"];
const { chromium } = require("playwright");
const { AxeBuilder } = require("@axe-core/playwright");
const URL = process.env.URL ?? "http://localhost:3000";
let echecs = 0;
const SERVICES = ["/crm-artisan", "/logiciel-devis-artisan", "/relance-devis", "/catalogue-fournisseur-prix", "/espace-fournisseur", "/emails-clients-artisan", "/suivi-chantier", "/sav-artisan", "/avis-google-artisan", "/showroom-ia", "/assistant-ia-artisan"];
const ok = (cond, msg) => { console.log(`${cond ? "OK  " : "ÉCHEC"} ${msg}`); if (!cond) echecs++; };

(async () => {
  const browser = await chromium.launch();

  // 1. axe-core WCAG 2.2 AA à 390 et 1 440 px, sur la page et les pages légales
  for (const w of [390, 1440]) {
    for (const chemin of ["/", "/leads", "/mentions-legales", "/merci", "/page-inexistante", ...SERVICES]) {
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
  for (const [w, chemin] of [320, 390, 768, 1024, 1280, 1440].flatMap((w) => [[w, "/"], [w, "/leads"], [w, "/crm-artisan"], [w, "/espace-fournisseur"]])) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.goto(URL + chemin, { waitUntil: "networkidle" });
    const petits = await page.$$eval("a[href], button, input, select, summary", (els) =>
      els.filter((e) => {
        // Case ou bouton radio : la cible est son libellé englobant.
        const cible = (e.type === "checkbox" || e.type === "radio") && e.closest("label") ? e.closest("label") : e;
        const r = cible.getBoundingClientRect();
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

  // 8. Formulaires FormSubmit : HTML pur, champs cachés, champ piège, accord obligatoire, mention RGPD, secours mailto
  {
    const attendus = [["/", "#demo form", "Beabop – Demande de démo"], ["/", "#contact form", "Beabop – Contact"], ["/", "#tarifs form", "Beabop – Être prévenu des prix"], ["/espace-fournisseur", "#devenir-fournisseur form", "Beabop – Devenir fournisseur partenaire"], ["/leads", "#rappel form", "Beabop – Leads : être rappelé"]];
    const sujets = new Set();
    for (const [chemin, sel, sujet] of attendus) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
      await page.goto(URL + chemin, { waitUntil: "networkidle" });
      const f = await page.$eval(sel, (form) => ({
        action: form.action, methode: form.method,
        caches: Object.fromEntries([...form.querySelectorAll("input[type=hidden]")].map((i) => [i.name, i.value])),
        piege: (() => { const h = form.querySelector('input[name="_honey"]'); return !!h && h.getBoundingClientRect().left < 0 && h.tabIndex === -1 && !!h.closest("[aria-hidden=true]"); })(),
        captcha: !!form.querySelector('[name="_captcha"]'),
        accord: !!form.querySelector('input[type=checkbox][name="Accord"][required]'),
        coches: form.querySelectorAll("input:checked").length,
        rgpd: form.textContent.includes("transitent par FormSubmit") && !!form.querySelector('a[href="https://app.beabop.fr/confidentialite"]'),
        secours: !!form.querySelector('a[href^="mailto:"]'),
        valide: form.checkValidity(),
      }));
      ok(/^https:\/\/formsubmit\.co\//.test(f.action) && f.methode === "post", `${sel} : POST vers FormSubmit`);
      ok(f.caches._subject === sujet && f.caches._next === "https://beabop.fr/merci" && f.caches._template === "table", `${sel} : _subject « ${f.caches._subject} », _next, _template`);
      sujets.add(f.caches._subject);
      ok(f.piege && !f.captcha, `${sel} : champ piège _honey caché, _captcha laissé actif`);
      ok(f.accord && f.coches === 0 && !f.valide, `${sel} : accord obligatoire, rien de précoché, envoi vide bloqué`);
      ok(f.rgpd && f.secours, `${sel} : mention RGPD avec lien et e-mail de secours`);
      await page.close();
    }
    ok(sujets.size === attendus.length, "un sujet différent par formulaire");
    // Envoi réel intercepté : les champs arrivent à FormSubmit, rien ne part sans JS.
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    let corps = null;
    await page.route("https://formsubmit.co/**", (r) => { corps = r.request().postData(); r.fulfill({ status: 200, body: "ok" }); });
    await page.goto(URL + "/", { waitUntil: "load" });
    const demo = page.locator("#demo form");
    await demo.getByLabel("Prénom et nom").fill("Jean Test");
    await demo.getByLabel("Entreprise", { exact: true }).fill("Menuiseries Durand");
    await demo.getByLabel("E-mail", { exact: true }).fill("jean@exemple.fr");
    await demo.getByLabel("Téléphone", { exact: true }).fill("06 00 00 00 00");
    await demo.locator('input[name="À améliorer : Relances"]').check({ force: true });
    for (const sel of await demo.locator("select[required]").all()) await sel.selectOption({ index: 1 });
    await demo.locator('input[name="Accord"]').check({ force: true });
    ok(await demo.evaluate((f) => f.checkValidity()), "formulaire de démo rempli : valide");
    await demo.getByRole("button", { name: /démo/i }).click();
    await page.waitForTimeout(800);
    const p = new URLSearchParams(corps ?? "");
    ok(!!corps && p.get("email") === "jean@exemple.fr" && p.get("_subject") === "Beabop – Demande de démo" && p.get("À améliorer : Relances") === "Oui" && p.get("_honey") === "", `envoi sans JS : champs reçus par FormSubmit (${[...p.keys()].length} champs)`);
    await ctx.close();
  }

  // 10. SEO : titre, description, canonical, un seul h1, partage, JSON-LD ; robots, sitemap, llms.txt ; liens internes ; 404
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const titres = new Set();
    const liens = new Set();
    for (const chemin of ["/", ...SERVICES, "/mentions-legales"]) {
      await page.goto(URL + chemin, { waitUntil: "load" });
      const m = await page.evaluate(() => ({
        titre: document.title,
        desc: document.querySelector('meta[name="description"]')?.content ?? "",
        canon: document.querySelector('link[rel="canonical"]')?.href ?? "",
        robots: document.querySelector('meta[name="robots"]')?.content ?? "",
        h1: document.querySelectorAll("h1").length,
        og: document.querySelector('meta[property="og:image"]')?.content ?? "",
        tw: document.querySelector('meta[name="twitter:card"]')?.content ?? "",
        lang: document.documentElement.lang,
        sansAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt")).length,
        ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent)["@graph"].map((g) => g["@type"]).join(","); } catch { return "INVALIDE"; } }).join(","),
        hrefs: [...document.querySelectorAll("a[href]")].map((a) => a.getAttribute("href")),
        sautTitres: (() => { let prec = 1, saut = false; for (const h of document.querySelectorAll("main h1, main h2, main h3, main h4")) { const n = +h.tagName[1]; if (n > prec + 1) saut = true; prec = n; } return saut; })(),
      }));
      const attendu = `https://beabop.fr${chemin}`;
      ok(m.titre.length <= 60 && !titres.has(m.titre) && m.desc.length > 50 && m.desc.length <= 155, `${chemin} : titre (${m.titre.length}) unique, description (${m.desc.length})`);
      titres.add(m.titre);
      ok(m.canon === attendu && /index/.test(m.robots) && !/noindex/.test(m.robots), `${chemin} : canonical ${m.canon}`);
      ok(m.h1 === 1 && !m.sautTitres && m.lang === "fr" && m.sansAlt === 0, `${chemin} : un h1, titres hiérarchisés, lang fr, alt partout`);
      ok(/og-beabop\.png$/.test(m.og) && m.tw === "summary_large_image", `${chemin} : Open Graph et Twitter Card`);
      const ldAttendu = chemin === "/" ? /Organization.*WebSite.*SoftwareApplication.*FAQPage/ : chemin === "/mentions-legales" ? /^$/ : /Service,FAQPage,BreadcrumbList/;
      ok(ldAttendu.test(m.ld) && !/aggregateRating|offers|INVALIDE/.test(m.ld), `${chemin} : JSON-LD ${m.ld || "(aucun)"}`);
      m.hrefs.forEach((h) => liens.add(h.startsWith("#") ? chemin + h : h));
      if (SERVICES.includes(chemin)) {
        const vers = m.hrefs.filter((h) => SERVICES.includes(h) && h !== chemin);
        ok(new Set(vers).size >= 2 && m.hrefs.includes("/"), `${chemin} : liens vers d'autres services et l'accueil`);
      }
    }
    await page.goto(URL + "/", { waitUntil: "load" });
    const depuisAccueil = await page.$$eval("a[href]", (a) => a.map((x) => x.getAttribute("href")));
    ok(SERVICES.every((s) => depuisAccueil.includes(s)), "l'accueil relie toutes les pages de services");
    const ld = await page.$eval('script[type="application/ld+json"]', (s) => JSON.parse(s.textContent)["@graph"]);
    const org = ld.find((g) => g["@type"] === "Organization");
    const app = ld.find((g) => g["@type"] === "SoftwareApplication");
    ok(org.logo && org.email && org.url === "https://beabop.fr/" && app.applicationCategory === "BusinessApplication" && app.operatingSystem === "Web", "JSON-LD accueil : logo, e-mail, BusinessApplication, Web");
    // Liens internes et ancres
    const internes = [...liens].filter((h) => h.startsWith("/") || h.startsWith("#"));
    const casses = [];
    for (const h of internes) {
      const [chemin, ancre] = h.split("#");
      const r = await fetch(URL + (chemin || "/"));
      if (r.status !== 200) { casses.push(`${h} (${r.status})`); continue; }
      if (ancre && !(await r.text()).includes(`id="${ancre}"`)) casses.push(`${h} (ancre)`);
    }
    ok(casses.length === 0, `${internes.length} liens internes sans erreur ${casses.slice(0, 5).join(" ")}`);
    const app2 = [...liens].filter((h) => h.startsWith("https://app.beabop.fr")).sort();
    ok(JSON.stringify(app2) === JSON.stringify(["https://app.beabop.fr/conditions", "https://app.beabop.fr/confidentialite", "https://app.beabop.fr/connexion", "https://app.beabop.fr/creer-un-compte"]), `liens vers l'appli : ${app2.join(" ")}`);
    // robots, sitemap, llms
    const robots = await (await fetch(URL + "/robots.txt")).text();
    ok(/Allow: \//.test(robots) && /Disallow: \/leads/.test(robots) && /Disallow: \/merci/.test(robots) && /Sitemap: https:\/\/beabop\.fr\/sitemap\.xml/.test(robots) && !/GPTBot|ClaudeBot|PerplexityBot|Google-Extended/.test(robots), "robots.txt : tout permis sauf /leads et /merci, robots d'IA non bloqués");
    const plan = await (await fetch(URL + "/sitemap.xml")).text();
    ok(SERVICES.every((s) => plan.includes(`https://beabop.fr${s}<`)) && plan.includes("https://beabop.fr/mentions-legales") && !/leads|merci/.test(plan), "sitemap : accueil, services, mentions ; ni /leads ni /merci");
    const llms = await (await fetch(URL + "/llms.txt")).text();
    ok(/^# Beabop\n\n> /.test(llms) && SERVICES.every((s) => llms.includes(`(https://beabop.fr${s})`)), "llms.txt au format llmstxt.org, avec chaque service");
    ok((await fetch(URL + "/llms-full.txt")).status === 200, "llms-full.txt");
    // /merci et 404
    await page.goto(URL + "/merci");
    ok(/noindex/.test(await page.$eval('meta[name="robots"]', (m) => m.content)), "/merci en noindex");
    const r404 = await page.goto(URL + "/page-inexistante");
    ok(r404.status() === 404 && (await page.$$eval("main a[href]", (a) => a.filter((x) => x.getAttribute("href").startsWith("/") && x.getAttribute("href").length > 1).length)) >= 11, "404 utile : accueil et liens vers les services");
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
