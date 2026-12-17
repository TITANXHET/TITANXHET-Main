import { useEffect, useRef, useState } from "react";
import {
  profile,
  pages,
  education,
  experience,
  strengths,
  certificates,
} from "./content.js";
import MessageDialog from "./MessageDialog.jsx";
import MagicCursor from "./MagicCursor.jsx";
import { CuriosityArtwork, PaperScene } from "./PaperScene.jsx";
import { Arrow, GithubIcon, ExternalLink } from "./Icons.jsx";
import { Projects } from "./Projects.jsx";
import Header, { Brand } from "./Header.jsx";
import Hero from "./Hero.jsx";
import Lab from "./Lab.jsx";

const { github, email } = profile;

function PageCTA({
  title = "Let’s build something.",
  description = "Have a classroom idea or a web project in mind? I’d love to hear it.",
}) {
  return (
    <section className="page-cta wrap">
      <div>
        <p className="eyebrow">Get in touch</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a href="/contact" className="button button-primary">
        <span>Contact me</span> <Arrow diagonal />
      </a>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Projects />
      <section
        id="approach"
        className="approach-section section wrap"
        aria-labelledby="approach-heading"
      >
        <div className="approach-text">
          <p className="eyebrow">02 / Early childhood education</p>
          <h2 id="approach-heading">
            Learning
            <br />
            <span className="accent">through play.</span>
          </h2>
          <p>
            Three blocks can be a house. Add wheels and they’re a train. I like
            to see what children imagine before I suggest what to build.
          </p>
          <p>
            At Mohawk College, I’m learning how to listen, make room for
            different ways to participate and let children lead. Try the Build
            and Play buttons to see the blocks change shape.
          </p>
          <a href="/about" className="text-link">
            My education &amp; experience <Arrow diagonal />
          </a>
        </div>
        <CuriosityArtwork />
      </section>
      <Lab />
      <PageCTA />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <section className="page-intro about-intro wrap">
        <div>
          <p className="eyebrow">About Het Patel</p>
          <h1 id="about-heading">
            From code
            <br />
            <span>to classrooms.</span>
          </h1>
          <p className="page-lead">
            I’m Het, an Early Childhood Education student with a background in
            technology and a love of helping people learn.
          </p>
          <a href="/contact" className="button button-primary">
            <span>Get in touch</span> <Arrow />
          </a>
        </div>
        <aside className="identity-note paper-card">
          <PaperScene scene="about" />
          <span className="identity-monogram" aria-hidden="true">
            hp<span>.</span>
          </span>
          <div className="paper-copy">
            <p>HET PATEL</p>
            <span>
              ECE student
              <br />
              Technology enthusiast
              <br />
              Hamilton, Ontario
            </span>
          </div>
        </aside>
      </section>
      <section
        className="section wrap story-grid"
        aria-labelledby="story-heading"
      >
        <div>
          <p className="eyebrow">01 / MY STORY</p>
          <h2 id="story-heading">
            My path
            <br />
            <span className="muted">to teaching.</span>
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
            <h2 id="education-heading">Education.</h2>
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
          <h2 id="experience-heading">Work history.</h2>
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
                  <Arrow diagonal />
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
      <PageCTA title="Have a question for me?" />
    </>
  );
}

function ContactPage({ writeMessage }) {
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
        <p className="eyebrow">Contact</p>
        <h1 id="contact-heading">
          Let’s say
          <br />
          <span>hello.</span>
        </h1>
        <p className="page-lead">
          Have an education opportunity or a website in mind? Tell me a little
          about it. I’d love to hear from you.
        </p>
        <a
          href={`mailto:${email}?subject=Hello%20Het`}
          onClick={writeMessage}
          aria-haspopup="dialog"
          className="button button-primary"
        >
          <span>Write a message</span> <Arrow />
        </a>
        <div className="contact-location">
          <span className="status-dot" />
          <span>Based in Hamilton, Ontario, Canada.</span>
        </div>
      </div>
      <div className="contact-panel paper-card">
        <PaperScene scene="contact" />
        <div className="paper-copy">
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>Find me here.</h2>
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
            <span className="eyebrow">CODE & PROJECTS</span>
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
      </div>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="page-intro wrap not-found">
      <p className="eyebrow">404 / Lost in space</p>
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

// Only the arrow follows the pointer. The hit target stays in place.
function useButtonMotion() {
  useEffect(() => {
    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer:fine)",
    );
    function follow(event) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const link = event.target.closest?.(".button, .header-contact");
      if (!link) return;
      const bounds = link.getBoundingClientRect();
      link.style.setProperty(
        "--pull-x",
        `${8 * ((event.clientX - bounds.left) / bounds.width - 0.5)}px`,
      );
      link.style.setProperty(
        "--pull-y",
        `${8 * ((event.clientY - bounds.top) / bounds.height - 0.5)}px`,
      );
    }
    function reset(event) {
      const link = event.target.closest?.(".button, .header-contact");
      if (
        !link ||
        (event.relatedTarget instanceof Node &&
          link.contains(event.relatedTarget))
      )
        return;
      link.style.removeProperty("--pull-x");
      link.style.removeProperty("--pull-y");
    }
    document.addEventListener("pointermove", follow, { passive: true });
    document.addEventListener("pointerout", reset);
    return () => {
      document.removeEventListener("pointermove", follow);
      document.removeEventListener("pointerout", reset);
    };
  }, []);
}

function App({ page = "home" }) {
  useButtonMotion();
  const dialog = useRef(null);
  function writeMessage(event) {
    if (
      !dialog.current?.showModal ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    dialog.current.showModal();
  }

  useEffect(() => {
    // A visitor can follow the sticky navigation from anywhere on a long page.
    // Only match the visible intro or closing invitation to the next page.
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
        }
      },
      { rootMargin: "-80px 0px 0px" },
    );
    for (const section of document.querySelectorAll(
      "main > section:first-child, .page-cta, .paper-card",
    )) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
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
      <Header page={page} writeMessage={writeMessage} />
      <main id="main" tabIndex="-1">
        {page === "home" ? (
          <HomePage />
        ) : page === "about" ? (
          <AboutPage />
        ) : page === "contact" ? (
          <ContactPage writeMessage={writeMessage} />
        ) : (
          <NotFoundPage />
        )}
      </main>
      <footer className="site-footer wrap">
        <Brand />
        <p>© 2026 Het Patel</p>
        <nav className="footer-links" aria-label="Footer navigation">
          <a href="/about">About</a>
          <a href="/#projects">Projects</a>
          <a href="/#playground">Playground</a>
          <a href="/contact">Contact</a>
          <a href="#main">Back to top ↑</a>
        </nav>
        <MagicCursor />
      </footer>
      <MessageDialog dialogRef={dialog} />
    </>
  );
}
export default App;
