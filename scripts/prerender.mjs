// Förrenderar marknadssidorna till statisk HTML efter `vite build`, och skriver sitemap.xml.
// Sökmotorer och länkförhandsvisningar får då färdig text och rätt titel utan att köra JavaScript.
// Misslyckas något här lämnas den vanliga SPA-builden orörd: sajten fungerar ändå.
import { build } from "vite";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const SITE_URL = "https://letrend.se";

async function main() {
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  if (!template.includes("<!--app-html-->") || !template.includes("<!--app-head-->")) {
    throw new Error("index.html saknar markörerna <!--app-head--> och <!--app-html-->");
  }

  await build({
    root,
    logLevel: "warn",
    build: { ssr: "src/entry-server.tsx", outDir: ssrDir, emptyOutDir: true, rollupOptions: { output: { format: "esm" } } },
    ssr: { noExternal: ["react-helmet-async"] },
  });

  const { render, routes } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);

  let written = 0;
  for (const { path: route } of routes) {
    const { html, head } = render(route);
    if (!html || !head.includes("<title")) throw new Error(`Tom rendering för ${route}`);
    const page = template
      .replace(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, head)
      .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-path="${route}">${html}</div>`);
    const file = route === "/" ? path.join(dist, "index.html") : path.join(dist, route, "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, page, "utf8");
    // Vissa värdar slår upp /priser som priser.html, andra som priser/index.html. Skriv båda.
    if (route !== "/") await writeFile(path.join(dist, `${route}.html`), page, "utf8");
    written += 1;
  }

  // Adresser utan förrenderad sida får ett rent skal i stället för startsidans innehåll.
  await writeFile(path.join(dist, "200.html"), template, "utf8");

  const today = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map(
      (r) =>
        `  <url><loc>${SITE_URL}${r.path === "/" ? "/" : r.path}</loc><lastmod>${today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`,
    )
    .join("\n");
  await writeFile(
    path.join(dist, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    "utf8",
  );

  await rm(ssrDir, { recursive: true, force: true });
  console.log(`prerender: ${written} sidor och sitemap.xml skrivna`);
}

main().catch(async (err) => {
  await rm(ssrDir, { recursive: true, force: true }).catch(() => {});
  console.warn(`prerender: hoppades över (${err?.message ?? err}). Sajten byggdes som vanlig SPA.`);
});
