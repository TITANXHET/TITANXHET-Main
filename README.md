# Het Patel · Portfolio

[Visit the portfolio](https://titanxhet.vercel.app/)

An ECE portfolio with a technology side: résumé-based education and experience, real web projects, an interactive playground, and a desktop sparkle cursor.

- `/` introduces Het's ECE focus, approach, and technology interests.
- `/about` contains education, work experience, skills, and training.
- `/contact` offers email and GitHub contact with a copy-email button.

Each page is rendered into its own HTML file at build time and hydrated with React. Standard links support direct visits, refresh, browser history, and keyboard navigation. Vercel's `cleanUrls` serves `/about` and `/contact` without file extensions.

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

The build fails on a React render error. Checks validate every page's content, page links, anchors, contact information, metadata, assets, sitemap, and a 100 KB gzip budget for JavaScript and CSS. Vercel and GitHub Actions run these checks before deployment/after pushes respectively. Dependencies and build outputs stay out of version control.

## Content and interactions

`src/content.js` stores contact details, page metadata, education, experience, skills, and training. Page components live in `src/App.jsx`; styles live in `src/index.css`. The supplied résumé informs the professional content. The original PDF, residential address, personal phone number, and referee contact information are not published.

The Home illustration switches between Grow, Build, and Play. `src/PaperScene.jsx` defines the paper pieces and their positions, with styles in `src/paper.css`. Each piece keeps a unique name so the browser can move it between Home, About, and Contact. `index.html` opts into same-origin view transitions and `src/motion.css` sets their timing. Regular links handle navigation and history. With reduced motion enabled, the controls switch scenes immediately and pages load without animation.

`src/MagicCursor.jsx` adds a decorative glow and fading star trail only for desktop viewports with a fine pointer. It respects reduced-motion preferences, preserves the system cursor, never captures clicks, and stops drawing when idle. A footer toggle saves the visitor's preference locally. Touch/mobile layouts have no cursor effect.

The Yeti illustration comes from the existing [Yeti login interface repository](https://github.com/TITANXHET/yeti-login-page-TITANXHET), presented as an animation study rather than an authentication service. The portfolio mockup and ECE artwork are illustrations. Fonts are served locally; Manrope includes its OFL license through Fontsource.

## Current dependency advisory

As of 2026-11-17, the full dependency audit reports [GHSA-fc5q-39xc-vjpf](https://github.com/advisories/GHSA-fc5q-39xc-vjpf) in Picomatch, a transitive dependency of the Vite build tools. No patched release is currently published. The deployed site is static HTML, CSS, and browser JavaScript; Picomatch is not part of the deployed runtime, and the production-dependency audit is clean. The full audit remains enabled in CI and will report this issue until an upstream fix is available. Do not apply the audit's suggested forced Vite downgrade without reviewing compatibility and other advisories.
