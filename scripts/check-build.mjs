import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { pages, pageFromPath, profile } from "../src/content.js";

const rendered = {};
for (const key of Object.keys(pages))
  rendered[key] = await readFile(
    `dist/${key === "home" ? "index" : key === "not-found" ? "404" : key}.html`,
    "utf8",
  );
for (const [page, html] of Object.entries(rendered)) {
  assert.equal(
    (html.match(/<h1[ >]/g) || []).length,
    1,
    `${page}: exactly one main heading required.`,
  );
  assert.ok(html.includes('id="main"'), `${page}: missing main content.`);
  for (const [, href] of html.matchAll(/href="([^"?]+)"/g)) {
    if (href.startsWith("#"))
      assert.ok(
        html.includes(`id="${href.slice(1)}"`),
        `${page}: broken anchor ${href}`,
      );
    if (href.startsWith("/") && !href.includes(".")) {
      const [path, hash] = href.split("#");
      const target = pageFromPath(path);
      assert.notEqual(target, "not-found", `${page}: broken page link ${href}`);
      if (hash)
        assert.ok(
          rendered[target].includes(`id="${hash}"`),
          `${page}: broken cross-page anchor ${href}`,
        );
    }
  }
  assert.match(html, /href="\/about"/);
  assert.match(html, /href="\/contact"/);
  assert.doesNotMatch(
    html,
    /href="#(?:about|contact)"|Coming soon|\/vite\.svg|<!--app-html-->/,
  );
  const url = `https://titanxhet.vercel.app${pages[page].path}`;
  assert.ok(
    html.includes(`rel="canonical" href="${url}"`),
    `${page}: wrong canonical.`,
  );
  assert.ok(html.includes(`property="og:url" content="${url}"`));
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert.ok(title && description, `${page}: missing page metadata.`);
  assert.ok(html.includes(`property="og:title" content="${title}"`));
  assert.ok(
    html.includes(`name="twitter:description" content="${description}"`),
  );
  const data = html.match(
    /<script type="application\/ld\+json">([^<]+)<\/script>/,
  )?.[1];
  if (page === "not-found") {
    assert.equal(data, undefined);
  } else {
    assert.ok(data, `${page}: missing JSON-LD.`);
    const graph = JSON.parse(data)["@graph"];
    const person = graph.find((item) => item["@type"] === "Person");
    const site = graph.find((item) => item["@type"] === "WebSite");
    const entry = graph.find((item) => item["@type"].endsWith("Page"));
    assert.equal(person.name, profile.name);
    assert.equal(entry.mainEntity["@id"], person["@id"]);
    assert.equal(entry.isPartOf["@id"], site["@id"]);
    assert.equal(entry.url, url);
    assert.equal(entry.name, pages[page].title);
  }
  assert.match(html, /property="og:image"/);
  assert.match(html, /<dialog [^>]*aria-labelledby="message-title"/);
  assert.match(html, /<form method="dialog"/);
  assert.match(html, /<textarea [^>]*required=""[^>]*maxLength="1200"/i);
  for (const id of ["topic", "message"]) {
    assert.ok(html.includes(`for="${id}"`) && html.includes(`id="${id}"`));
  }
  assert.match(html, /social-preview-ece\.png/);
  for (const [, asset] of html.matchAll(
    /(?:src|href)="(\/(?:assets\/[^"#?]+|[^"#?]+\.(?:svg|png|webp)))"/g,
  ))
    assert.ok(
      (await stat(`dist${asset}`)).isFile(),
      `${page}: missing asset ${asset}`,
    );
}
// A repeated view-transition-name cancels the entire page transition.
for (const page of ["home", "about", "contact"]) {
  const html = rendered[page];
  const names = [...html.matchAll(/--piece-name:(paper-[a-z-]+)/g)].map(
    (match) => match[1],
  );
  assert.equal(
    new Set(names).size,
    names.length,
    `${page}: duplicate paper piece`,
  );
  for (const key of ["flower", "sun", "brick"]) {
    assert.ok(names.includes(`paper-${key}`), `${page}: missing shared ${key}`);
  }
  assert.equal((html.match(/class="nav-marker"/g) || []).length, 1);
  assert.match(html, /prefers-reduced-motion:\s*no-preference/);
  assert.match(html, /@view-transition\s*\{\s*navigation:\s*auto/);
}
for (const label of ["Grow", "Build", "Play"]) {
  assert.ok(
    rendered.home.includes(`>${label}</button>`),
    `Missing ${label} control`,
  );
}
// Portraits that are swapped in after interaction aren't in the first HTML.
for (const pose of ["hello", "code", "read"]) {
  for (const suffix of ["", "-sm"]) {
    const file = await readFile(`dist/orbit/${pose}${suffix}.webp`);
    assert.equal(file.toString("ascii", 8, 12), "WEBP");
  }
}
for (const file of ["dust.svg", "horizon.webp"]) {
  assert.ok((await stat(`dist/orbit/${file}`)).size > 0);
}
assert.match(
  rendered.home,
  /srcSet="\/orbit\/hello-sm\.webp 600w, \/orbit\/hello\.webp 1000w"/i,
);
assert.match(rendered.home, /aria-label="Previous scene"/);
assert.match(rendered.home, /aria-label="Next scene"/);
assert.match(rendered.home, /aria-label="Pause animations"/);
assert.match(rendered.home, /aria-label="Draw stars"/);
assert.match(rendered.home, /aria-label="Undo last star"/);
assert.match(rendered.home, /Save PNG/);
for (const [page, html] of Object.entries(rendered)) {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(ids.length, new Set(ids).size, `${page}: duplicate id`);
  assert.match(html, /aria-controls="navigation"/);
  assert.match(html, /id="navigation"/);
  assert.match(html, /aria-label="Sound effects"/);
}
assert.match(rendered.home, /Early Childhood Education/);
assert.match(rendered.home, /id="projects"/);
assert.match(rendered.home, /id="playground"/);
assert.match(rendered.home, /automation and AI/);
assert.match(rendered.about, /Ganpat University/);
assert.match(rendered.about, /English Teacher \(IELTS\)/);
assert.match(rendered.about, /Pioneer Gas Station/);
assert.ok(rendered.contact.includes(`mailto:${profile.email}`));
assert.match(rendered.contact, /Copy email address/);
assert.match(rendered["not-found"], /content="noindex"/);
assert.equal(pageFromPath("/about/"), "about");
assert.equal(pageFromPath("/contact.html"), "contact");
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const robots = await readFile("dist/robots.txt", "utf8");
assert.ok(robots.includes("Sitemap: https://titanxhet.vercel.app/sitemap.xml"));
assert.doesNotMatch(sitemap, /\/404/);
for (const page of ["home", "about", "contact"])
  assert.ok(
    sitemap.includes(`https://titanxhet.vercel.app${pages[page].path}</loc>`),
  );
const card = await readFile("dist/social-preview-ece.png");
assert.equal(card.readUInt32BE(16), 1200, "Social card width");
assert.equal(card.readUInt32BE(20), 630, "Social card height");
const assets = await readdir("dist/assets");
let gzipBytes = 0;
for (const asset of assets.filter((name) => /\.(js|css)$/.test(name)))
  gzipBytes += gzipSync(await readFile(`dist/assets/${asset}`)).length;
assert.ok(
  gzipBytes < 100_000,
  `JS + CSS exceeds the 100 KB gzip budget: ${gzipBytes}`,
);
console.log(
  `PASS: all pages, route links, resume content, contact, metadata, assets, and sitemap. JS + CSS: ${(gzipBytes / 1024).toFixed(1)} KB gzip.`,
);
