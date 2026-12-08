#!/usr/bin/env node
// Static-export integrity check. Run after `npm run build`:  npm test
// Verifies, for every page in out/: unique <title> and description, canonical,
// exactly one <h1>, alt text on images, valid JSON-LD, working internal links
// and assets, and absence of editorial placeholders. Exits non-zero on failure.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
if (!fs.existsSync(OUT)) { console.error("out/ not found. Run `npm run build` first."); process.exit(2); }

const problems = [];
const fail = (page, msg) => problems.push(`${page}: ${msg}`);

const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? (e.name === "_next" ? [] : walk(p)) : [p];
});
const files = walk(OUT);
const pages = files.filter((f) => f.endsWith(".html") && !/(404|_not-found)\.html$/.test(f));

const exists = (urlPath) => {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (!clean || clean === "/") return true;
  const base = path.join(OUT, clean);
  return [base, `${base}.html`, path.join(base, "index.html")].some((c) => fs.existsSync(c) && fs.statSync(c).isFile());
};

const BANNED = [/to be confirmed/i, /being verified/i, /being confirmed/i, /\bTODO\b/, /\bTBD\b/, /lorem ipsum/i, /placeholder text/i, /owner-provided/i, /pending (confirmation|verification|owner)/i];
const titles = new Map();
const descs = new Map();

for (const file of pages) {
  const rel = "/" + path.relative(OUT, file).replace(/index\.html$/, "").replace(/\.html$/, "");
  const html = fs.readFileSync(file, "utf8");
  // /terrascope/ is the independent TerraScope app (git submodule), not a site page.
  if (rel.startsWith("/terrascope/")) continue;
  const isStub = /http-equiv="refresh"/i.test(html);
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title) fail(rel, "missing <title>");
  if (!isStub) {
    if (!desc) fail(rel, "missing meta description");
    if (!/<link rel="canonical"/.test(html)) fail(rel, "missing canonical");
    if (!/<meta property="og:title"/.test(html)) fail(rel, "missing og:title");
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) fail(rel, `expected 1 <h1>, found ${h1}`);
    if (titles.has(title)) fail(rel, `duplicate title also on ${titles.get(title)}`); else titles.set(title, rel);
    if (descs.has(desc)) fail(rel, `duplicate description also on ${descs.get(desc)}`); else descs.set(desc, rel);
    // Visible text only (exclude scripts/styles) for placeholder scan.
    const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
    for (const re of BANNED) if (re.test(text)) fail(rel, `editorial placeholder matched ${re}`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) fail(rel, `<img> without alt: ${m[0].slice(0, 80)}`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { fail(rel, "invalid JSON-LD"); }
  }
  const refs = [...html.matchAll(/\b(?:href|src)="(\/[^"#?][^"]*|\/)"/g)].map((m) => m[1]);
  for (const r of new Set(refs)) {
    if (r.startsWith("//")) continue;
    if (r.startsWith("/terrascope/") && !fs.existsSync(path.join(OUT, "terrascope", "index.html"))) { fail(rel, "TerraScope submodule missing from build"); continue; }
    if (!exists(r)) fail(rel, `broken internal reference ${r}`);
  }
}

// Required files and route sanity.
for (const f of ["robots.txt", "sitemap.xml", "og-image.jpg", "terrascope/index.html"]) {
  if (!fs.existsSync(path.join(OUT, f))) problems.push(`missing ${f}`);
}
if (fs.existsSync(path.join(OUT, "event_layout"))) problems.push("event_layout (removed Rasuwa map) must not be deployed");
const sitemap = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
for (const u of sitemap.matchAll(/<loc>https:\/\/sandip-acharya\.com\.np([^<]*)<\/loc>/g)) {
  if (!exists(u[1] || "/")) problems.push(`sitemap URL has no page: ${u[1]}`);
}
const robots = fs.readFileSync(path.join(OUT, "robots.txt"), "utf8");
if (!/Sitemap: https:\/\/sandip-acharya\.com\.np\/sitemap\.xml/.test(robots)) problems.push("robots.txt lacks sitemap line");

// Published photographs must exist at every declared width.
const photosSrc = fs.readFileSync("data/photos.js", "utf8");
for (const m of photosSrc.matchAll(/base: "([^"]+)",\s*widths: \[([^\]]+)\]/g)) {
  for (const w of m[2].split(",").map((x) => x.trim())) {
    if (!fs.existsSync(path.join(OUT, `${m[1]}-${w}.webp`))) problems.push(`missing photo ${m[1]}-${w}.webp`);
  }
}

console.log(`Checked ${pages.length} pages.`);
if (problems.length) { console.error(`\n${problems.length} problem(s):\n- ${problems.join("\n- ")}`); process.exit(1); }
console.log("All checks passed.");
