import { readFile, writeFile } from "node:fs/promises";
import { render } from "../.ssr/entry-server.js";

const html = await readFile("dist/index.html", "utf8");
const markup = render(); // A render exception must fail the deployment, not ship a blank page.
if (!markup.includes('id="hero-heading"') || markup.length < 1000)
  throw new Error("The portfolio did not render.");
if (!html.includes("<!--app-html-->"))
  throw new Error("Missing HTML rendering placeholder.");
await writeFile("dist/index.html", html.replace("<!--app-html-->", markup));
console.log("Rendered portfolio HTML successfully.");
