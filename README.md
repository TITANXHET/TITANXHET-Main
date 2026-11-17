# Het Patel · Portfolio

[Visit the portfolio](https://titanxhet.vercel.app/)

A personal portfolio with project summaries, email/GitHub contact links, and an interactive interface playground. Built with React and Vite; fonts are served locally.

## Develop

Use Node 22 (version 22.12 or later). Vercel and CI both use Node 22.

```sh
npm ci
npm run dev
```

## Validate and build

```sh
npm run check
npm audit --audit-level=high
```

The build renders the React app into static HTML, then hydrates it in the browser. A render exception fails the build, so a successful compilation cannot silently ship the previous `React is not defined` blank page. Checks validate content, internal anchors, contact links, metadata, assets, and a 100 KB gzip budget for JavaScript and CSS.

Vercel runs `npm run check` before publishing `dist/`. GitHub Actions runs the same checks on pushes and pull requests. Dependencies and generated output are excluded from version control; never commit `node_modules`.

## Content

Update copy, project summaries, contact details, and the playground in `src/App.jsx`; keep the fallback email in `src/main.jsx` and the assertions in `scripts/check-build.mjs` consistent. Edit typography and responsive styles in `src/index.css`. SEO and sharing metadata live in `index.html`; update canonical URLs, `robots.txt` and `sitemap.xml` together if the domain changes.

The Yeti illustration is drawn from the existing [Yeti login interface repository](https://github.com/TITANXHET/yeti-login-page-TITANXHET), presented as an animation study, not a working authentication service. The portfolio mockup is an illustrative interface preview. Manrope is distributed under its included OFL license through Fontsource.
