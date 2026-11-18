import { readFile, writeFile } from "node:fs/promises";
import { render } from "../.ssr/entry-server.js";
import { pages } from "../src/content.js";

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
  const canonical = `https://titanxhet.vercel.app${meta.path}`;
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
  if (page === "not-found")
    html = html.replace(
      "</head>",
      '<meta name="robots" content="noindex" /></head>',
    );
  const file =
    page === "home"
      ? "index.html"
      : page === "not-found"
        ? "404.html"
        : `${page}.html`;
  await writeFile(`dist/${file}`, html);
}
console.log("Rendered Home, About, Contact, and 404 pages successfully.");
