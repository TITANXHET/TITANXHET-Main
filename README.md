# Het Patel · Portfolio

[Visit the portfolio](https://titanxhet.vercel.app/)

A space-themed portfolio for Het Patel, an Early Childhood Education student who builds interactive websites.

- `/` introduces Het, a kinetic sculpture, web projects, a learning-through-play illustration and two interactive experiments.
- `/about` contains education, work experience, skills, and training.
- `/contact` offers email, a local draft composer, address copying, and GitHub contact.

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

The build fails on a React render error. Checks validate every page's content, page links, anchors, contact information, metadata, structured data, assets, sitemap, and a 100 KB gzip budget for JavaScript and CSS. Vercel and GitHub Actions run these checks before deployment/after pushes respectively. Dependencies and build outputs stay out of version control.

## Content and interactions

`src/content.js` stores contact details, page metadata, education, experience, skills, and training. Page components live in `src/App.jsx`. Project previews and card controls are in `src/Projects.jsx`. The star map is in `src/Lab.jsx`. Global layout and type styles live in `src/index.css`. The supplied résumé informs the professional content. The original PDF, residential address, personal phone number, and referee contact information are not published.

`src/Hero.jsx` presents three scenes. The arrows, position indicators, left/right keys on the controls and horizontal swipes on the artwork change scenes. A tap cycles through a knot, loop and flower. The Canvas renderer projects mathematical curves in `src/ribbons.js` and stops when offscreen, paused or in reduced motion mode. The pause button stops the ambient animation. System reduced motion turns off all motion by default. The clock follows the America/Toronto time zone.

`src/Header.jsx` contains the mobile navigation and optional Web Audio effects. They start muted on each page. The constellation canvas is activated near the viewport. Its drawing and PNG export are local to the page. Arrow keys move the marker, Space adds a star, and Backspace undoes one. The two experiments keep their state while switching between them.

The education illustration switches between Grow, Build, and Play with buttons or a horizontal swipe. The walking character is in `src/Sun.jsx` and `src/SunWalk.jsx`. `src/PaperScene.jsx` defines the paper pieces and their positions, with styles in `src/paper.css`. Each piece keeps a unique name so the browser can move it between Home, About, and Contact. `index.html` opts into same-origin view transitions and `src/motion.css` sets their timing. Regular links handle navigation and history. With reduced motion enabled, the controls switch scenes immediately and pages load without animation.

`src/MagicCursor.jsx` adds a decorative glow and fading star trail only for desktop viewports with a fine pointer. It respects reduced-motion preferences, preserves the system cursor, never captures clicks, and stops drawing when idle. A footer toggle saves the visitor's preference locally. Touch/mobile layouts have no cursor effect.

The Yeti illustration comes from the existing [Yeti login interface repository](https://github.com/TITANXHET/yeti-login-page-TITANXHET), presented as an animation study rather than an authentication service. The portfolio mockup and ECE artwork are illustrations.

“Let’s talk” and “Write a message” open a native dialog. `src/MessageDialog.jsx` validates a draft and passes the subject and message to the visitor’s email client via `mailto:`. The visitor sends it there. Webmail users can copy the message. There is no server submission, tracking, or draft storage. Direct email links also work without JavaScript.

## Assets and delivery

Sora, Manrope, Fraunces and Caveat are served locally. The font licenses are in `public/font-licenses.txt`. The small Caveat file supplies the hand-lettered illustration prompt. When editing that lettering, regenerate the subset with FontTools and Brotli from the Latin 700 WOFF2 in `@fontsource/caveat@5.3.1`.

```sh
pyftsubset caveat-latin-700-normal.woff2 --text='Hey, I’m Het! Try me!' --flavor=woff2 --output-file=src/caveat-greeting.woff2
```

The knot thumbnail and sharing card use the same equations as the live canvas. The existing space backdrop is an AI-generated WebP. The 1200 × 630 social card is `public/social-orbit.png`. The prerender step creates metadata and JSON-LD for indexable pages. Vercel serves the security headers defined in `vercel.json` and caches fingerprinted files under `/assets/` for a year. Keep the dependency audit enabled in CI and review proposed upgrades before changing toolchain versions.
