import { useEffect, useRef, useState } from "react";

const github = "https://github.com/TITANXHET";
const email = "hetjpatel25@gmail.com";
const sections = ["home", "projects", "about", "contact"];
const palettes = [
  { name: "Sunshine", color: "#e8ed71", ink: "#1b2118" },
  { name: "Lilac", color: "#cab4f6", ink: "#231a32" },
  { name: "Sky", color: "#9ed9ee", ink: "#152b32" },
];

function Arrow({ diagonal = false, className = "" }) {
  return (
    <svg
      className={`arrow ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={diagonal ? "M6 18 18 6M6 6h12v12" : "M4 12h15m-6-6 6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function Spark() {
  return (
    <svg className="spark" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <path
        d="M50 9v82M9 50h82M21 21l58 58M21 79l58-58"
        stroke="currentColor"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </svg>
  );
}
function GithubIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.37-1.18-3.37-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}
function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Playground() {
  const [selected, setSelected] = useState(0);
  const [compact, setCompact] = useState(false);
  const [liked, setLiked] = useState(false);
  const palette = palettes[selected];
  return (
    <div
      className="playground"
      id="playground"
      tabIndex="-1"
      aria-label="Interactive interface playground"
    >
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>little ideas / big curiosity</span>
        <span className="window-plus" aria-hidden="true">
          +
        </span>
      </div>
      <div
        className="playground-canvas"
        style={{ "--demo-accent": palette.color, "--demo-ink": palette.ink }}
      >
        <div className={`demo-card ${compact ? "compact" : ""}`}>
          <div className="demo-card-top">
            <span className="demo-label">A WORK IN PROGRESS</span>
            <button
              className={`heart ${liked ? "liked" : ""}`}
              type="button"
              aria-label={liked ? "Remove heart" : "Add a heart"}
              aria-pressed={liked}
              onClick={() => setLiked(!liked)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m12 20-8-8C-1 6 7 0 12 6c5-6 13 0 8 6Z" />
              </svg>
            </button>
          </div>
          <div className="demo-flower" aria-hidden="true">
            <Spark />
          </div>
          <h2>
            Make something
            <br />
            <span>worth clicking.</span>
          </h2>
          <p>
            A small idea. A little code.
            <br />
            Something you can try.
          </p>
          <div className="demo-card-bottom">
            <span>Made with curiosity</span>
            <span className="demo-arrow">
              <Arrow diagonal />
            </span>
          </div>
        </div>
        <div className="playground-controls">
          <fieldset>
            <legend>Pick a colour</legend>
            <div className="swatches">
              {palettes.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={item.name}
                  aria-pressed={selected === index}
                  style={{ "--swatch": item.color }}
                  onClick={() => setSelected(index)}
                >
                  <span aria-hidden="true">
                    {selected === index ? "✓" : ""}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
          <button
            className="layout-toggle"
            type="button"
            aria-pressed={compact}
            onClick={() => setCompact(!compact)}
          >
            <span
              className={`toggle-track ${compact ? "on" : ""}`}
              aria-hidden="true"
            >
              <span />
            </span>
            Compact
          </button>
        </div>
        <span className="sr-only" role="status">
          {palette.name} palette. {compact ? "Compact" : "Full"} layout.{" "}
          {liked ? "Heart added." : ""}
        </span>
      </div>
      <div className="playground-caption">
        <span className="tiny-star" aria-hidden="true">
          ✦
        </span>{" "}
        Go on, try the controls. This one is interactive.
      </div>
    </div>
  );
}

function PortfolioPreview() {
  return (
    <div className="portfolio-preview" aria-hidden="true">
      <div className="preview-nav">
        <b>hp.</b>
        <span>WORK &nbsp; ABOUT &nbsp; CONTACT</span>
      </div>
      <div className="preview-layout">
        <div>
          <small>HELLO, I'M HET</small>
          <strong>
            Learning.
            <br />
            Making.
            <br />
            <em>Repeating.</em>
          </strong>
          <span className="preview-button">Explore my work ↗</span>
        </div>
        <div className="preview-art">
          <span>
            <Spark />
          </span>
          <small>IDEA → INTERFACE</small>
        </div>
      </div>
      <div className="preview-bottom">
        PERSONAL PORTFOLIO<span>2026 EDITION</span>
      </div>
    </div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef(null);

  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      frame = 0;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      let current = "home";
      for (const id of sections) {
        if (
          document.getElementById(id)?.getBoundingClientRect().top <=
          window.innerHeight * 0.35
        )
          current = id;
      }
      setActive(atBottom ? "contact" : current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive);
    };
    updateActive();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(copyTimer.current);
    };
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus(
        "Please select the email address to copy it, or use the email link.",
      );
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyStatus(""), 6000);
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner wrap">
          <a href="#home" className="brand" aria-label="Het Patel, home">
            <span className="brand-mark">
              hp<span>.</span>
            </span>
            <span className="brand-name">het patel</span>
          </a>
          <nav aria-label="Main navigation">
            {[
              ["projects", "Work"],
              ["about", "About"],
              ["contact", "Contact"],
            ].map(([id, label]) => (
              <a
                href={`#${id}`}
                key={id}
                aria-current={active === id ? "location" : undefined}
                onClick={() => setActive(id)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a className="header-contact" href={`mailto:${email}`}>
            Let’s talk <Arrow diagonal />
          </a>
        </div>
      </header>

      <main id="main" tabIndex="-1">
        <section className="hero wrap" id="home" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> HAMILTON, CANADA
            </p>
            <p className="hero-intro">
              Hey, I’m Het{" "}
              <span className="wave" aria-label="waving hand">
                ✋
              </span>
            </p>
            <h1 id="hero-heading">
              I learn by
              <br />
              <span>building.</span>
            </h1>
            <p className="hero-description">
              A student and tech enthusiast turning curiosity into websites,
              playful interfaces, and small experiments.
            </p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore my work <Arrow />
              </a>
              <ExternalLink href={github} className="text-link">
                <GithubIcon /> GitHub <Arrow diagonal />
              </ExternalLink>
            </div>
            <div className="hero-note">
              <span className="note-line" />
              <span>Always learning. Always making something.</span>
            </div>
          </div>
          <Playground />
          <div className="hero-footer">
            <span>PERSONAL PORTFOLIO / TITANXHET</span>
            <a href="#projects">
              SCROLL TO EXPLORE <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>

        <section
          className="work-section section wrap"
          id="projects"
          aria-labelledby="work-heading"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / SELECTED WORK</p>
              <h2 id="work-heading">
                From idea to <span className="muted">interface.</span>
              </h2>
            </div>
            <p>
              Projects and experiments.
              <br /> A little more learned with each one.
            </p>
          </div>
          <div className="project-grid">
            <article className="project-card">
              <a
                href="#portfolio-details"
                className="project-visual portfolio-visual"
                aria-label="Read about the personal portfolio"
              >
                <PortfolioPreview />
                <span className="visual-badge">YOU’RE HERE</span>
              </a>
              <div className="project-body">
                <div className="project-category">
                  <span>01 / WEB DEVELOPMENT</span>
                  <span>2026</span>
                </div>
                <h3>Personal portfolio</h3>
                <p>
                  A home for my work, interests, and experiments. Built with
                  React, with accessible navigation and a responsive layout.
                </p>
                <ul className="tags" aria-label="Technologies">
                  <li>React</li>
                  <li>CSS</li>
                  <li>Vite</li>
                </ul>
                <details id="portfolio-details">
                  <summary>
                    Inside the project <span aria-hidden="true">+</span>
                  </summary>
                  <div className="project-details">
                    <p>
                      <strong>The goal</strong>Make it easy to discover my work
                      and get in touch.
                    </p>
                    <p>
                      <strong>The approach</strong>Reusable React components, a
                      layout that adapts to small screens, and content rendered
                      into HTML at build time.
                    </p>
                    <p>
                      <strong>The result</strong>A working portfolio with
                      project summaries, email contact, and an interactive
                      interface playground.
                    </p>
                  </div>
                </details>
                <div className="project-links">
                  <a href="#home">
                    View this site <Arrow diagonal />
                  </a>
                  <ExternalLink href={`${github}/TITANXHET-Main`}>
                    View code <GithubIcon />
                  </ExternalLink>
                </div>
              </div>
            </article>
            <article className="project-card">
              <a
                href="#yeti-details"
                className="project-visual yeti-visual"
                aria-label="Read about the Yeti login interface"
              >
                <div className="yeti-form-preview">
                  <img
                    src="/yeti.svg"
                    width="200"
                    height="200"
                    alt="Yeti character from the login interface project"
                    loading="lazy"
                  />
                  <div className="yeti-fake-input">
                    <span>Email</span>
                    <i />
                  </div>
                  <div className="yeti-fake-input">
                    <span>Password</span>
                    <i>••••••••</i>
                  </div>
                  <span className="yeti-fake-button">Log in</span>
                </div>
                <span className="visual-badge">UI PRACTICE</span>
              </a>
              <div className="project-body">
                <div className="project-category">
                  <span>02 / INTERACTION STUDY</span>
                  <span>2024</span>
                </div>
                <h3>Yeti login interface</h3>
                <p>
                  A playful front-end study: a Yeti follows the email input,
                  covers its eyes for the password, and reacts to the
                  show-password control.
                </p>
                <ul className="tags" aria-label="Technologies">
                  <li>JavaScript</li>
                  <li>SVG</li>
                  <li>GSAP</li>
                </ul>
                <details id="yeti-details">
                  <summary>
                    Inside the project <span aria-hidden="true">+</span>
                  </summary>
                  <div className="project-details">
                    <p>
                      <strong>The focus</strong>Exploring how animation can
                      respond to form interactions.
                    </p>
                    <p>
                      <strong>The interaction</strong>Input and focus events
                      drive the character’s face and arms. A checkbox changes
                      password visibility.
                    </p>
                    <p>
                      <strong>The scope</strong>A visual login demonstration in
                      my public repository. It does not include account
                      authentication.
                    </p>
                  </div>
                </details>
                <div className="project-links">
                  <ExternalLink href={`${github}/yeti-login-page-TITANXHET`}>
                    Explore the project <Arrow diagonal />
                  </ExternalLink>
                  <ExternalLink
                    href={`${github}/yeti-login-page-TITANXHET/blob/main/dist/script.js`}
                  >
                    View code <GithubIcon />
                  </ExternalLink>
                </div>
              </div>
            </article>
          </div>
          <article className="experiment-row">
            <span className="experiment-symbol" aria-hidden="true">
              <Spark />
            </span>
            <div>
              <p className="eyebrow">03 / INTERACTIVE DEMO</p>
              <h3>One component. A few possibilities.</h3>
              <p>
                Try the interface playground above: change its colour, switch
                the layout, and add a heart. A small React experiment, right in
                this portfolio.
              </p>
            </div>
            <a href="#playground" className="text-link">
              Try the playground <Arrow diagonal />
            </a>
          </article>
        </section>

        <section
          className="about-section section"
          id="about"
          aria-labelledby="about-heading"
        >
          <div className="wrap about-grid">
            <div className="about-heading">
              <p className="eyebrow">02 / A LITTLE ABOUT ME</p>
              <h2 id="about-heading">
                Curiosity is
                <br />
                the starting
                <br />
                <span className="accent">point.</span>
              </h2>
              <div className="about-stamp">
                <span aria-hidden="true">↗</span>
                <p>
                  Based in Hamilton.
                  <br />
                  Learning everywhere.
                </p>
              </div>
            </div>
            <div className="about-content">
              <p className="about-lead">
                I’m Het Patel, a student at Mohawk College with an interest in
                web development, automation, and AI.
              </p>
              <p>
                I like taking an idea, trying it out, and figuring out how to
                make it work. This portfolio is a place to share that process
                through small projects and hands-on experiments.
              </p>
              <div className="focus-list">
                <div>
                  <span className="focus-number">01</span>
                  <div>
                    <h3>Building for the web</h3>
                    <p>Working with HTML, CSS, JavaScript, and React.</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </div>
                <div>
                  <span className="focus-number">02</span>
                  <div>
                    <h3>Making interfaces feel alive</h3>
                    <p>Exploring animation and small, useful interactions.</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </div>
                <div>
                  <span className="focus-number">03</span>
                  <div>
                    <h3>Following the next idea</h3>
                    <p>Curious about automation and AI-powered tools.</p>
                  </div>
                  <span aria-hidden="true">↗</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="contact-section section wrap"
          id="contact"
          aria-labelledby="contact-heading"
        >
          <p className="eyebrow">03 / SAY HELLO</p>
          <div className="contact-heading-row">
            <h2 id="contact-heading">
              Good things start
              <br />
              with a <span className="accent">hello.</span>
            </h2>
            <span className="contact-star" aria-hidden="true">
              <Spark />
            </span>
          </div>
          <p className="contact-description">
            Have an idea, a question, or something interesting to share?
            <br className="desktop-break" /> I’d love to hear from you.
          </p>
          <div className="contact-actions">
            <a
              href={`mailto:${email}?subject=Hello%20from%20your%20portfolio`}
              className="button button-primary"
            >
              Send me an email <Arrow diagonal />
            </a>
            <ExternalLink href={github} className="text-link">
              <GithubIcon /> Find me on GitHub <Arrow diagonal />
            </ExternalLink>
          </div>
          <div className="email-row">
            <a href={`mailto:${email}`}>{email}</a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
            >
              <svg
                className="icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <rect x="8" y="8" width="12" height="12" rx="2" />
                <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          </div>
          <p className="copy-status" role="status">
            {copyStatus}
          </p>
        </section>
      </main>
      <footer className="site-footer wrap">
        <a className="brand" href="#home" aria-label="Het Patel, back to top">
          <span className="brand-mark">
            hp<span>.</span>
          </span>
          <span className="brand-name">het patel</span>
        </a>
        <p>© 2026 Het Patel. Built with curiosity.</p>
        <a href="#home" className="back-top">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </>
  );
}
export default App;
