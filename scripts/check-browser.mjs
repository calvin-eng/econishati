import { preview } from "vite";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const address = server.httpServer.address();
const base = `http://127.0.0.1:${address.port}`;
let browser;
const errors = [];
const anchors = [];
const ids = new Map();
try {
  browser = await chromium.launch({ channel: "chrome", headless: true });
  const page = await browser.newPage();
  // Keep local tests deterministic; Google Maps requires a network connection.
  await page.route("https://www.google.com/maps**", route => route.fulfill({ status: 200, contentType: "text/html", body: "<title>Map fixture</title>" }));
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  page.on("response", r => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  const routes = ["/", "/about", "/contact", "/products", "/projects", "/solutions",
    "/solutions/solar", "/solutions/wind", "/solutions/biomass", "/solutions/geothermal", "/solutions/electrical"];
  for (const width of [1440, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of routes) {
      const response = await page.goto(base + route, { waitUntil: "networkidle" });
      assert.equal(response.status(), 200, route);
      assert.equal(await page.locator("h1").count(), 1, route);
      const energy = route === "/" || route.startsWith("/solutions/");
      assert.equal(await page.locator(energy ? ".energy-poster" : ".inner-panel").count(), 1, `Hero panel ${route}`);
      assert.equal(await page.getByRole("link", { name: "Chat on WhatsApp" }).count(), 1);
      assert.equal(await page.locator("footer .footer-socials a").count(), 4);
      assert.equal(await page.locator('footer a[aria-label="Call us"]').count(), 1);
      assert.equal(await page.locator('footer a[aria-label="Email us"]').count(), 1);
      if (energy) {
        assert.equal(await page.locator(".energy-flow").first().evaluate(el => getComputedStyle(el).animationName), "energy-flow");
      }
      if (width === 1440) {
        const links = await page.locator("a[href]").evaluateAll(as => as.map(a => ({
          origin: a.origin, path: a.pathname, hash: a.hash, protocol: a.protocol
        })));
        for (const link of links) {
          if (link.origin === base) anchors.push(link);
        }
        ids.set(route, new Set(await page.locator("[id]").evaluateAll(els => els.map(el => el.id))));
      }
      const result = await page.locator("img").evaluateAll(async imgs => {
        await Promise.all(imgs.map(img => { img.loading = "eager"; return img.decode().catch(() => {}); }));
        return imgs.filter(img => !img.naturalWidth).map(img => img.src);
      });
      assert.deepEqual(result, [], `Images ${route} ${width}`);
      const dimensions = await page.evaluate(() => [innerWidth, document.documentElement.scrollWidth]);
      assert.ok(dimensions[1] <= dimensions[0], `Overflow ${route} ${width}: ${dimensions}`);
    }
  }
  for (const link of anchors) {
    const path = link.path.replace(/\/$/, "") || "/";
    assert.ok(ids.has(path), `Unknown internal route ${path}`);
    if (link.hash) assert.ok(ids.get(path).has(decodeURIComponent(link.hash.slice(1))), `Missing anchor ${path}${link.hash}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(base);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects" }).click();
  assert.equal(new URL(page.url()).pathname, "/projects");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.goto(base + "/products");
  const productImages = await page.locator("article img").evaluateAll(imgs => imgs.map(img => img.getAttribute("src")));
  assert.equal(productImages.length, 23);
  assert.equal(new Set(productImages).size, 23, "Each catalogue item uses its own preview photo");
  await page.goto(base + "/projects");
  const industrial = page.getByRole("img", { name: "Industrial PV Plant — Manufacturing" });
  assert.match(await industrial.getAttribute("src"), /project-industrial-preview\.jpg$/);
  await page.goto(base + "/contact#contact-form");
  assert.equal(await page.locator("#contact-form").count(), 1);
  const map = page.locator('iframe[src*="google.com/maps"]');
  await map.waitFor({ state: "visible" });
  assert.ok(await map.isVisible(), "Map is visible without a load button");
  assert.match(await map.getAttribute("src"), /-6\.773082,39\.222138/);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Home" }).click();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Contact" }).click();
  await map.waitFor({ state: "visible" });
  assert.ok(await map.isVisible(), "Map renders after returning to Contact");
  assert.equal(await page.locator("#contact-form").evaluate(form => form.checkValidity()), false);
  const files = await readdir("public/assets");
  const loaded = await page.evaluate(async files => Promise.all(files.map(async file => {
    const img = new Image(); img.src = "/assets/" + file;
    try { await img.decode(); return true; } catch { return false; }
  })), files);
  assert.ok(loaded.every(Boolean), "All local assets decode");
  assert.deepEqual(errors, [], "Browser errors");
  console.log(`Passed ${routes.length} routes at 4 widths, navigation, filters, form validation, and ${files.length} assets.`);
} finally {
  await browser?.close();
  await new Promise(resolve => server.httpServer.close(resolve));
}

