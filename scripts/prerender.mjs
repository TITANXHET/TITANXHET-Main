import { readFile, writeFile } from "node:fs/promises";
import { render } from "../.ssr/entry-server.js";
import { pages, profile } from "../src/content.js";

const site = "https://titanxhet.vercel.app";
function structuredData(page, canonical) {
  const person = { "@id": `${site}/#person` };
  const website = { "@id": `${site}/#website` };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...person,
        name: profile.name,
        url: `${site}/`,
        sameAs: [profile.github],
        homeLocation: { "@type": "Place", name: profile.location },
      },
      {
        "@type": "WebSite",
        ...website,
        url: `${site}/`,
        name: profile.name,
        author: person,
      },
      {
        "@type": {
          home: "ProfilePage",
          about: "AboutPage",
          contact: "ContactPage",
        }[page],
        url: canonical,
        name: pages[page].title,
        description: pages[page].description,
        inLanguage: "en-CA",
        isPartOf: website,
        mainEntity: person,
      },
    ],
  };
  // Prevent profile text containing a closing script tag from ending the data block.
  return JSON.stringify(schema).replaceAll("<", "\\u003c");
}

const template = await readFile("dist/index.html", "utf8");
if (!template.includes("<!--app-html-->"))
  throw new Error("Missing HTML rendering placeholder.");
const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
for (const [page, meta] of Object.entries(pages)) {
  const markup = render(page); // A render error must fail the deployment.
  if (!markup.includes("<h1") || markup.length < 1000)
    throw new Error(`${page} did not render.`);
  const canonical = `${site}${meta.path}`;
  let html = template
    .replace("<!--app-html-->", markup)
    .replace(/<title>.*?<\/title>/, `<title>${escape(meta.title)}</title>`);
  for (const [attribute, key, content] of [
    ["name", "description", meta.description],
    ["property", "og:title", meta.title],
    ["property", "og:description", meta.description],
    ["property", "og:url", canonical],
    ["name", "twitter:title", meta.title],
    ["name", "twitter:description", meta.description],
  ]) {
    html = html.replace(
      new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*/?>`),
      `<meta ${attribute}="${key}" content="${escape(content)}" />`,
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${canonical}" />`,
  );
  const extraMeta =
    page === "not-found"
      ? '<meta name="robots" content="noindex" />'
      : `<script type="application/ld+json">${structuredData(page, canonical)}</script>`;
  html = html.replace("</head>", () => `  ${extraMeta}\n  </head>`);
  const file =
    page === "home"
      ? "index.html"
      : page === "not-found"
        ? "404.html"
        : `${page}.html`;
  await writeFile(`dist/${file}`, html);
}
console.log("Rendered Home, About, Contact, and 404 pages successfully.");
