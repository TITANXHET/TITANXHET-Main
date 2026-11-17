import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const html = await readFile("dist/index.html", "utf8");
assert.match(html, /id="hero-heading"/);
for (const id of ["main", "home", "projects", "about", "contact", "playground"])
  assert.ok(html.includes(`id="${id}"`), `Missing ${id}`);
for (const [, id] of html.matchAll(/href="#([^"?]+)"/g))
  assert.ok(html.includes(`id="${id}"`), `Broken anchor #${id}`);
assert.equal(
  (html.match(/<h1[ >]/g) || []).length,
  1,
  "There must be exactly one main heading.",
);
assert.match(html, /href="mailto:hetjpatel25@gmail.com/);
assert.match(
  html,
  /https:\/\/github.com\/TITANXHET\/yeti-login-page-TITANXHET/,
);
assert.doesNotMatch(
  html,
  /Coming soon|Let’s connect soon|\/vite\.svg|<!--app-html-->/,
);
assert.match(html, /name="description"/);
assert.match(html, /property="og:image"/);
assert.match(html, /rel="canonical" href="https:\/\/titanxhet.vercel.app\/"/);
for (const [, asset] of html.matchAll(/(?:src|href)="(\/[^"#?]+)"/g)) {
  if (asset === "/") continue;
  assert.ok((await stat(`dist${asset}`)).isFile(), `Missing asset ${asset}`);
}
for (const asset of [
  "favicon.svg",
  "social-preview.png",
  "robots.txt",
  "sitemap.xml",
  "yeti.svg",
])
  await stat(`dist/${asset}`);
const assets = await readdir("dist/assets");
let gzipBytes = 0;
for (const asset of assets.filter((name) => /\.(js|css)$/.test(name)))
  gzipBytes += gzipSync(await readFile(`dist/assets/${asset}`)).length;
assert.ok(
  gzipBytes < 100_000,
  `JS + CSS exceeds the 100 KB gzip budget: ${gzipBytes}`,
);
console.log(
  `PASS: rendered content, headings, contact, anchors, metadata and assets. JS + CSS: ${(gzipBytes / 1024).toFixed(1)} KB gzip.`,
);
