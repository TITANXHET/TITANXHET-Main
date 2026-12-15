import { useState } from "react";
import { profile } from "./content.js";
import { Arrow, Spark, GithubIcon, ExternalLink } from "./Icons.jsx";
import { Sun } from "./Sun.jsx";
import "./projects.css";

const palettes = [
  { name: "Sunshine", color: "#ffda69" },
  { name: "Lilac", color: "#d6c5ff" },
  { name: "Sky", color: "#a8e0fa" },
];

export function Playground() {
  const [selected, setSelected] = useState(0);
  const [compact, setCompact] = useState(false);
  const [liked, setLiked] = useState(false);

  function reset() {
    setSelected(0);
    setCompact(false);
    setLiked(false);
  }

  return (
    <section
      className="playground"
      id="playground"
      tabIndex="-1"
      aria-labelledby="playground-heading"
    >
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h3 id="playground-heading">Interface playground</h3>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
      <div className="playground-canvas">
        <div
          className={`demo-card${compact ? " compact" : ""}`}
          style={{ "--demo-accent": palettes[selected].color }}
        >
          <div className="demo-card-top">
            <span>Made with curiosity</span>
            <button
              className={`heart${liked ? " liked" : ""}`}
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
          <div className="demo-flower">
            <Spark />
          </div>
          <p>
            Make something
            <br />
            <em>worth clicking.</em>
          </p>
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
                <span aria-hidden="true">{selected === index ? "✓" : ""}</span>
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
            className={`toggle-track${compact ? " on" : ""}`}
            aria-hidden="true"
          >
            <span />
          </span>
          Compact
        </button>
        <span className="sr-only" role="status">
          {palettes[selected].name} palette. {compact ? "Compact" : "Full"}{" "}
          layout. {liked ? "Heart added." : ""}
        </span>
      </div>
    </section>
  );
}

function PortfolioPreview() {
  return (
    <div className="portfolio-preview" aria-hidden="true">
      <div className="preview-nav">
        <b>
          <img src="/favicon.svg" alt="" width="16" height="16" /> Het Patel
        </b>
        <span>Home &nbsp; About &nbsp; Projects</span>
        <span>Let’s talk</span>
      </div>
      <div className="preview-layout">
        <div>
          <small>Hey, I’m Het!</small>
          <strong>
            A caring heart.
            <br />
            <em>A curious mind.</em>
          </strong>
          <span>Get to know me</span>
        </div>
        <Sun />
      </div>
    </div>
  );
}

function YetiPreview() {
  return (
    <div className="yeti-form-preview" aria-hidden="true">
      <img src="/yeti.svg" width="200" height="200" alt="" loading="lazy" />
      <div className="yeti-fake-input">
        Email
        <i />
      </div>
      <div className="yeti-fake-input">
        Password<i>••••••••</i>
      </div>
      <span>Log in</span>
    </div>
  );
}

function ProjectCard({
  id,
  title,
  category,
  year,
  description,
  tags,
  details,
  repo,
  demo,
  children,
}) {
  const target = `${id}-details`;

  function revealDetails(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    // Open synchronously before the native anchor scrolls to the project.
    const disclosure = document.getElementById(target).closest("details");
    disclosure.open = true;
    // Focus the visible toggle after fragment navigation, even while its content animates.
    requestAnimationFrame(() => {
      const summary = disclosure.querySelector("summary");
      summary.focus({ preventScroll: true });
      summary.scrollIntoView({ block: "start" });
    });
  }

  return (
    <article className="project-card">
      <a
        href={`#${target}`}
        className={`project-visual ${id}-visual`}
        onClick={revealDetails}
      >
        <span className="sr-only">Read about the {title.toLowerCase()}</span>
        {children}
        <span className="visual-arrow">
          <Arrow diagonal />
        </span>
      </a>
      <div className="project-body">
        <p className="project-category">
          <span>{category}</span>
          <span>{year}</span>
        </p>
        <h3>{title}</h3>
        <p className="project-description">{description}</p>
        <ul className="tags" aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <details>
          <summary>
            Inside the project<span className="sr-only"> — {title}</span>
            <span aria-hidden="true">+</span>
          </summary>
          <div id={target} className="project-details">
            {details.map(([label, text]) => (
              <p key={label}>
                <strong>{label}</strong>
                {text}
              </p>
            ))}
          </div>
        </details>
        <div className="project-links">
          {demo ? (
            <ExternalLink href={demo}>
              Try the live demo <Arrow diagonal />
            </ExternalLink>
          ) : (
            <a href="#home">
              View this site <Arrow diagonal />
            </a>
          )}
          <ExternalLink href={`${profile.github}/${repo}`}>
            <span>
              View code<span className="sr-only"> for {title}</span>
            </span>
            <GithubIcon />
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      className="work-section section wrap"
      id="projects"
      aria-labelledby="work-heading"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">From my desk</p>
          <h2 id="work-heading">
            Selected <span className="muted">projects.</span>
          </h2>
        </div>
        <p>Open a project to see how I built it.</p>
      </div>
      <div className="project-grid">
        <ProjectCard
          id="portfolio"
          title="Personal portfolio"
          category="Web development"
          year="2026"
          description="A home for my ECE journey and technology interests. I built it with React and gave it a cast of illustrated characters."
          tags={["React", "CSS", "Vite"]}
          details={[
            ["The goal", "Help visitors explore my work and get in touch."],
            [
              "The approach",
              "I reuse the same illustrations across pages so the pieces can move between scenes. The pages render to HTML at build time.",
            ],
            [
              "The result",
              "Visitors can read my story and browse my work even with JavaScript turned off. With JavaScript, they can also play with the illustrations and controls.",
            ],
          ]}
          repo="TITANXHET-Main"
        >
          <PortfolioPreview />
        </ProjectCard>
        <ProjectCard
          id="yeti"
          title="Yeti login interface"
          category="Interaction study"
          year="2024"
          description="The Yeti follows your typing, covers its eyes when you enter a password, and peeks when you choose Show."
          tags={["JavaScript", "SVG", "CSS animation"]}
          details={[
            [
              "The goal",
              "Explore how a character can respond to a visitor filling out a form.",
            ],
            [
              "The interaction",
              "Typing moves the Yeti’s eyes. Focusing the password field brings its arms up to cover them.",
            ],
            [
              "The scope",
              "This animation study uses Darin Senneff’s Yeti illustration. Use the sample details in the demo and keep your real credentials private.",
            ],
          ]}
          repo="yeti-login-page-TITANXHET"
          demo="https://yeti-login-page-titanxhet.vercel.app/"
        >
          <YetiPreview />
        </ProjectCard>
      </div>
      <article className="experiment-row">
        <span className="experiment-symbol">
          <Spark />
        </span>
        <div>
          <h3>Make the card your own.</h3>
          <p>Pick a colour, switch the layout or add a heart.</p>
        </div>
        <a href="#playground" className="text-link">
          Try the playground <Arrow diagonal />
        </a>
      </article>
    </section>
  );
}
