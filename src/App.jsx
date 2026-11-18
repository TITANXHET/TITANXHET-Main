import { useEffect, useRef, useState } from "react";
import {
  profile,
  pages,
  education,
  experience,
  strengths,
  certificates,
} from "./content.js";
import MagicCursor from "./MagicCursor.jsx";
const { github, email } = profile;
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

function Projects() {
  return (
    <section
      className="work-section section wrap"
      id="projects"
      aria-labelledby="work-heading"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">03 / THE TECHNOLOGY SIDE</p>
          <h2 id="work-heading">
            Still making <span className="muted">things.</span>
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
              A home for my ECE journey and technology interests. Built with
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
                  <strong>The goal</strong>Make it easy to discover my work and
                  get in touch.
                </p>
                <p>
                  <strong>The approach</strong>Reusable React components, a
                  layout that adapts to small screens, and content rendered into
                  HTML at build time.
                </p>
                <p>
                  <strong>The result</strong>A working portfolio with dedicated
                  About and Contact pages, project summaries, and an interactive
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
              A playful front-end study: a Yeti follows the email input, covers
              its eyes for the password, and reacts to the show-password
              control.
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
                  <strong>The focus</strong>Exploring how animation can respond
                  to form interactions.
                </p>
                <p>
                  <strong>The interaction</strong>Input and focus events drive
                  the character’s face and arms. A checkbox changes password
                  visibility.
                </p>
                <p>
                  <strong>The scope</strong>A visual login demonstration in my
                  public repository. It does not include account authentication.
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
            Try the interface playground: change its colour, switch the layout,
            and add a heart. A small React experiment, right in this portfolio.
          </p>
        </div>
        <a href="#playground" className="text-link">
          Try the playground <Arrow diagonal />
        </a>
      </article>
    </section>
  );
}

function Brand() {
  return (
    <a href="/" className="brand" aria-label="Het Patel, home">
      <span className="brand-mark">
        hp<span>.</span>
      </span>
      <span className="brand-name">het patel</span>
    </a>
  );
}

function Header({ page }) {
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Brand />
        <nav aria-label="Main navigation">
          {[
            ["home", "/", "Home"],
            ["about", "/about", "About"],
            ["contact", "/contact", "Contact"],
          ].map(([key, path, label]) => (
            <a
              href={path}
              key={key}
              aria-current={page === key ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href="/contact">
          Let’s connect <Arrow diagonal />
        </a>
      </div>
    </header>
  );
}

function CuriosityArtwork() {
  return (
    <figure className="curiosity-artwork">
      <div className="curiosity-card">
        <div className="artwork-label">
          <span>CARE + CURIOSITY</span>
          <span aria-hidden="true">↗</span>
        </div>
        <svg
          viewBox="0 0 380 260"
          role="img"
          aria-label="A playful flower, sun, and building blocks representing growth and learning"
        >
          <circle cx="288" cy="62" r="42" fill="#e8ed71" />
          <path
            d="M272 61q6 8 12 0m13 0q6 8 12 0M279 76q11 10 22 0"
            fill="none"
            stroke="#323a27"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M105 215V110"
            stroke="#3e6651"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M104 187c-41 0-57-22-58-43 34-2 58 12 58 43m3-28c41 0 57-22 58-43-34-2-58 12-58 43"
            fill="#527b5c"
          />
          <g fill="#f4ad98">
            <ellipse cx="105" cy="56" rx="23" ry="40" />
            <ellipse
              cx="105"
              cy="56"
              rx="23"
              ry="40"
              transform="rotate(60 105 93)"
            />
            <ellipse
              cx="105"
              cy="56"
              rx="23"
              ry="40"
              transform="rotate(120 105 93)"
            />
            <ellipse
              cx="105"
              cy="56"
              rx="23"
              ry="40"
              transform="rotate(180 105 93)"
            />
            <ellipse
              cx="105"
              cy="56"
              rx="23"
              ry="40"
              transform="rotate(240 105 93)"
            />
            <ellipse
              cx="105"
              cy="56"
              rx="23"
              ry="40"
              transform="rotate(300 105 93)"
            />
          </g>
          <circle cx="105" cy="93" r="22" fill="#faf2dc" />
          <rect
            x="209"
            y="172"
            width="69"
            height="69"
            rx="8"
            fill="#faf2dc"
            transform="rotate(-8 243 206)"
          />
          <rect
            x="283"
            y="172"
            width="69"
            height="69"
            rx="8"
            fill="#e8ed71"
            transform="rotate(7 317 206)"
          />
          <path
            d="M232 147v-20a32 32 0 0 1 64 0v20"
            fill="none"
            stroke="#8562a9"
            strokeWidth="25"
          />
          <path
            d="M186 34v22m-11-11h22M344 117v18m-9-9h18"
            stroke="#8562a9"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </svg>
        <p>
          A little care.
          <br />
          <strong>A world of possibility.</strong>
        </p>
        <div className="artwork-bottom">
          <span>LISTEN · EXPLORE · GROW</span>
          <span>✦</span>
        </div>
      </div>
      <figcaption>
        <span className="note-line" /> Growing as an educator. Staying curious.
      </figcaption>
    </figure>
  );
}

function PageCTA({
  title = "Let’s start a conversation.",
  description = "About education, an opportunity, or an interesting idea.",
}) {
  return (
    <section className="page-cta wrap">
      <div>
        <p className="eyebrow">THERE’S ALWAYS MORE TO LEARN</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a href="/contact" className="button button-primary">
        Get in touch <Arrow diagonal />
      </a>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section
        className="hero ece-hero wrap"
        id="home"
        aria-labelledby="hero-heading"
      >
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> ECE STUDENT · HAMILTON, ONTARIO
          </p>
          <p className="hero-intro">
            Hey, I’m Het{" "}
            <span className="wave" aria-label="waving hand">
              ✋
            </span>
          </p>
          <h1 id="hero-heading">
            A caring heart.
            <br />
            <span>A curious mind.</span>
          </h1>
          <p className="hero-description">
            I’m an Early Childhood Education student at Mohawk College. I care
            about helping children feel supported, included, and excited to
            learn.
          </p>
          <p className="hero-secondary">
            And I’m still a tech enthusiast. There’s always another idea to
            explore.
          </p>
          <div className="hero-actions">
            <a href="/about" className="button button-primary">
              Get to know me <Arrow />
            </a>
            <a href="#projects" className="text-link">
              My tech projects <Arrow diagonal />
            </a>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>Care, creativity, and a little curiosity.</span>
          </div>
        </div>
        <CuriosityArtwork />
        <div className="hero-footer">
          <span>EARLY CHILDHOOD EDUCATION + TECHNOLOGY</span>
          <a href="#approach">
            KEEP EXPLORING <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>
      <section
        className="section wrap approach-section"
        id="approach"
        aria-labelledby="approach-heading"
      >
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / WHAT MATTERS TO ME</p>
            <h2 id="approach-heading">
              Small moments.
              <br />
              <span className="muted">Meaningful connections.</span>
            </h2>
          </div>
          <p>
            Patient. Attentive. Always learning.
            <br /> The qualities I bring to my work.
          </p>
        </div>
        <div className="values-grid">
          {[
            [
              "01",
              "Care that listens.",
              "I value patience, warmth, and taking time to understand each child. Strong relationships start with feeling heard.",
              "heart",
            ],
            [
              "02",
              "Room to explore.",
              "I’m learning to create engaging, inclusive environments that support children’s social, emotional, and cognitive development.",
              "spark",
            ],
            [
              "03",
              "Learning together.",
              "Communication, teamwork, and encouragement matter to me. I enjoy helping others build confidence while continuing to learn myself.",
              "growth",
            ],
          ].map(([number, title, text, icon]) => (
            <article className={`value-card value-${icon}`} key={number}>
              <div className="value-card-top">
                <span className="eyebrow">{number}</span>
                <span className="value-symbol" aria-hidden="true">
                  {icon === "heart" ? "♡" : icon === "growth" ? "↗" : <Spark />}
                </span>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <a href="/about" className="text-link section-link">
          My education & experience <Arrow />
        </a>
      </section>
      <section
        className="technology-section section"
        aria-labelledby="technology-heading"
      >
        <div className="wrap technology-grid">
          <div className="technology-copy">
            <p className="eyebrow">02 / ANOTHER SIDE OF ME</p>
            <h2 id="technology-heading">
              Care meets
              <br />
              <span className="accent">curiosity.</span>
            </h2>
            <p>
              My background in Information Technology is still part of who I am.
              I enjoy web development, playful interfaces, and exploring what
              automation and AI can do.
            </p>
            <p>
              Building little things helps me practise creativity and
              problem-solving. This interactive card is one of those
              experiments.
            </p>
            <a className="text-link" href="#projects">
              Explore my tech projects <Arrow diagonal />
            </a>
            <div className="interest-tags">
              <span>Web development</span>
              <span>AI & automation</span>
              <span>Creative technology</span>
            </div>
          </div>
          <Playground />
        </div>
      </section>
      <Projects />
      <PageCTA />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="page-intro about-intro wrap">
        <div>
          <p className="eyebrow">A LITTLE ABOUT ME</p>
          <h1 id="about-heading">
            Grounded in care.
            <br />
            <span>Driven by curiosity.</span>
          </h1>
          <p className="page-lead">
            I’m Het, an Early Childhood Education student with a background in
            technology and a love of helping people learn.
          </p>
        </div>
        <aside className="identity-note">
          <span className="identity-monogram" aria-hidden="true">
            hp<span>.</span>
          </span>
          <p>HET PATEL</p>
          <span>
            ECE student
            <br />
            Technology enthusiast
            <br />
            Hamilton, Ontario
          </span>
        </aside>
      </section>
      <section
        className="section wrap story-grid"
        aria-labelledby="story-heading"
      >
        <div>
          <p className="eyebrow">01 / MY STORY</p>
          <h2 id="story-heading">
            People first.
            <br />
            <span className="muted">Learning, always.</span>
          </h2>
        </div>
        <div className="story-copy">
          <p>
            I’m studying Early Childhood Education at Mohawk College, where I’m
            developing my understanding of child development, behaviour
            guidance, and engaging learning environments.
          </p>
          <p>
            Before this, I completed a diploma in Information Technology at
            Ganpat University and worked as an IELTS English teacher in India.
            Teaching helped me appreciate how patience, encouragement, and
            adapting to different learning needs can build someone’s confidence.
          </p>
          <p>
            Alongside my studies, I work as a night shift cashier at Pioneer Gas
            Station. It’s taught me to be reliable, organized, and calm when
            solving problems. I bring those same qualities to working with
            others.
          </p>
          <p>
            Outside my ECE studies, I’m still interested in technology, web
            development, automation, and AI. For me, caring about people and
            being curious about how things work belong together.
          </p>
        </div>
      </section>
      <section
        className="resume-section section"
        aria-labelledby="education-heading"
      >
        <div className="wrap resume-grid">
          <div className="resume-label">
            <p className="eyebrow">02 / EDUCATION</p>
            <h2 id="education-heading">The foundations.</h2>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article className="timeline-item" key={item.school}>
                <p className="timeline-years">{item.years}</p>
                <h3>{item.title}</h3>
                <p className="timeline-place">
                  {item.school} <span>· {item.detail}</span>
                </p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section
        className="section wrap resume-grid"
        aria-labelledby="experience-heading"
      >
        <div className="resume-label">
          <p className="eyebrow">03 / EXPERIENCE</p>
          <h2 id="experience-heading">
            Learning
            <br />
            through doing.
          </h2>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.place}>
              <p className="timeline-years">{item.years}</p>
              <h3>{item.title}</h3>
              <p className="timeline-place">{item.place}</p>
              <p>{item.description}</p>
              <ul className="tags" aria-label="Skills practised">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <section
        className="skills-section section"
        aria-labelledby="skills-heading"
      >
        <div className="wrap skills-grid">
          <div>
            <p className="eyebrow">04 / WHAT I BRING</p>
            <h2 id="skills-heading">Skills I build on.</h2>
            <ul className="skill-list">
              {strengths.map((skill) => (
                <li key={skill}>
                  <span aria-hidden="true">↗</span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">05 / TRAINING</p>
            <h2>Safety & awareness.</h2>
            <ul className="certificate-list">
              {certificates.map((item) => (
                <li key={item}>
                  <span aria-hidden="true">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <PageCTA title="A connection starts with hello." />
    </>
  );
}

function ContactPage() {
  const [copyStatus, setCopyStatus] = useState("");
  const copyTimer = useRef(null);
  useEffect(() => () => window.clearTimeout(copyTimer.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("Email copied.");
    } catch {
      setCopyStatus("Select the address to copy it, or use the email link.");
    }
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyStatus(""), 6000);
  }
  return (
    <section className="contact-page wrap" aria-labelledby="contact-heading">
      <div className="contact-page-copy">
        <p className="eyebrow">SAY HELLO</p>
        <h1 id="contact-heading">
          Good things start
          <br />
          with a <span>hello.</span>
        </h1>
        <p className="page-lead">
          An opportunity in education, a creative idea, or a conversation about
          technology. I’d love to hear from you.
        </p>
        <a
          href={`mailto:${email}?subject=Hello%20Het`}
          className="button button-primary"
        >
          Send me an email <Arrow diagonal />
        </a>
        <div className="contact-location">
          <span className="status-dot" />
          <span>Based in Hamilton, Ontario, Canada.</span>
        </div>
      </div>
      <div className="contact-panel">
        <span className="contact-illustration" aria-hidden="true">
          <Spark />
        </span>
        <p className="eyebrow">LET’S CONNECT</p>
        <h2>
          A simple hello
          <br />
          is a great start.
        </h2>
        <div className="contact-method">
          <span className="eyebrow">EMAIL</span>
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
        </div>
        <div className="contact-method">
          <span className="eyebrow">THE TECHNOLOGY SIDE</span>
          <ExternalLink href={github} className="text-link">
            <GithubIcon /> Explore my GitHub <Arrow diagonal />
          </ExternalLink>
        </div>
        <p className="contact-panel-note">
          Interested in my background?
          <br />
          <a href="/about">
            Get to know me <Arrow diagonal />
          </a>
        </p>
      </div>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="page-intro wrap not-found">
      <p className="eyebrow">404 / A LITTLE DETOUR</p>
      <h1>
        Let’s find
        <br />
        <span>our way back.</span>
      </h1>
      <p className="page-lead">
        This page isn’t here. There’s plenty to explore from home.
      </p>
      <a href="/" className="button button-primary">
        Back to home <Arrow />
      </a>
    </section>
  );
}

function App({ page = "home" }) {
  useEffect(() => {
    const meta = pages[page];
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", meta.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `https://titanxhet.vercel.app${meta.path}`);
  }, [page]);
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header page={page} />
      <main id="main" tabIndex="-1">
        {page === "home" ? (
          <HomePage />
        ) : page === "about" ? (
          <AboutPage />
        ) : page === "contact" ? (
          <ContactPage />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <footer className="site-footer wrap">
        <Brand />
        <p>© 2026 Het Patel. Care & curiosity.</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
        <MagicCursor />
      </footer>
    </>
  );
}
export default App;
