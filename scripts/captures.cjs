// Captures par section aux largeurs demandées : node scripts/captures.mjs [largeurs] [dossier]
const { chromium } = require("playwright");
(async () => {
const largeurs = (process.argv[2] ?? "390,768,1440").split(",").map(Number);
const dossier = process.argv[3] ?? "docs/captures-controle";
const url = process.env.URL ?? "http://localhost:3000/";
const browser = await chromium.launch();
for (const w of largeurs) {
  const page = await browser.newPage({ viewport: { width: w, height: 900 }, deviceScaleFactor: 1, reducedMotion: "reduce" });
  await page.goto(url, { waitUntil: "networkidle" });
  // Charger les images paresseuses
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } window.scrollTo(0, 0); });
  await page.waitForTimeout(400);
  const debord = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${w}px : débordement horizontal ${debord}px, hauteur ${await page.evaluate(() => document.body.scrollHeight)}`);
  await page.screenshot({ path: `${dossier}/page-${w}.png`, fullPage: true });
  const ids = await page.$$eval("main > section[id]", (s) => s.map((x) => x.id));
  for (const id of ids) {
    const r = await page.$eval(`#${id}`, (e) => { const b = e.getBoundingClientRect(); return { x: 0, y: b.top + window.scrollY, width: window.innerWidth, height: b.height }; });
    if (w === 1440) console.log(`  #${id} : ${Math.round(r.height)}px`);
    await page.screenshot({ path: `${dossier}/${w}-${id}.png`, fullPage: true, clip: r });
  }
  await page.close();
}
await browser.close();
})();
