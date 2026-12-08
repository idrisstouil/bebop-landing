// Petit serveur statique pour tester l'export (out/) sans dépendance.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { gzipSync } from "node:zlib";

const racine = join(process.cwd(), "out");
const port = Number(process.env.PORT ?? 3000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml", ".json": "application/json", ".ico": "image/x-icon",
};

async function trouver(chemin) {
  const p = normalize(join(racine, decodeURIComponent(chemin.split("?")[0])));
  if (!p.startsWith(racine)) return null;
  for (const c of [p, `${p}.html`, join(p, "index.html")]) {
    try { if ((await stat(c)).isFile()) return c; } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const f = await trouver(req.url ?? "/");
  if (!f) {
    res.writeHead(404, { "Content-Type": types[".html"] });
    res.end(await readFile(join(racine, "404.html")).catch(() => "404"));
    return;
  }
  const cache = f.includes("/_next/static/") || f.includes("nextImageExportOptimizer") ? "public, max-age=31536000, immutable" : "no-cache";
  let corps = await readFile(f);
  const entetes = { "Content-Type": types[extname(f)] ?? "application/octet-stream", "Cache-Control": cache };
  // Compression comme chez un hébergeur (texte seulement).
  if (/\.(html|js|css|svg|txt|xml|json)$/.test(f) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
    corps = gzipSync(corps);
    entetes["Content-Encoding"] = "gzip";
  }
  res.writeHead(200, entetes);
  res.end(corps);
}).listen(port, () => console.log(`http://localhost:${port}`));
