import { createServer, loadEnv } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";

const vite = await createServer({ server: { middlewareMode: true }, appType: "custom" });
const env = loadEnv("production", process.cwd(), "");
const origin = process.env.SITE_URL || env.SITE_URL || "https://econishati.calrixsoftworks.tech";
const escape = s => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
try {
  const { App, pages } = await vite.ssrLoadModule("/src/App.tsx");
  const template = await readFile("dist/index.html", "utf8");
  for (const [path, page] of Object.entries(pages)) {
    const meta = page.head?.().meta ?? [];
    const tags = meta.map(m => m.title ? `<title>${escape(m.title)}</title>` :
      m.name ? `<meta name="${escape(m.name)}" content="${escape(
        m.name === "twitter:image" ? new URL(m.content ?? path, origin).href : m.content ?? ""
      )}">` :
      m.property ? `<meta property="${escape(m.property)}" content="${escape(
        ["og:url", "og:image"].includes(m.property) ? new URL(m.content ?? path, origin).href : m.content ?? ""
      )}">` : "").join("\n");
    const canonical = new URL(path, origin).href;
    const html = template.replace("<!--page-meta-->", tags + `\n<link rel="canonical" href="${canonical}">`)
      .replace('<div id="root">', `<div id="root" data-page="${path}">`)
      .replace("<!--page-content-->", renderToString(createElement(App, { path })));
    const file = path === "/" ? "dist/index.html" : join("dist", path.slice(1) + ".html");
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }
  const urls = Object.keys(pages).map(path => `<url><loc>${escape(new URL(path, origin).href)}</loc></url>`).join("");
  await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`);
  await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${new URL("/sitemap.xml", origin).href}\n`);
  console.log("Pre-rendered", Object.keys(pages).length, "pages");
} finally { await vite.close(); }
process.exit(0);
