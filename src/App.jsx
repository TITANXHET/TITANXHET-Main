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
import { Arrow, Spark, GithubIcon, ExternalLink } from "./Icons.jsx";
import { Projects, Playground } from "./Projects.jsx";

const { github, email } = profile;

function Brand() {
  return (
    <a href="/" className="brand" aria-label="Het Patel, home">
      <img src="/favicon.svg" width="42" height="42" alt="" />
      <span className="brand-name">Het Patel</span>
    </a>
  );
}

function Header({ page, writeMessage }) {
  const [inProjects, setInProjects] = useState(false);
  useEffect(() => {
    const projects = document.querySelector("#projects");
    if (!projects || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInProjects(entry.isIntersecting),
      { rootMargin: "-90px 0px -100px 0px" },
    );
    observer.observe(projects);
    return () => observer.disconnect();
  }, []);
  const active = inProjects ? "projects" : page;
  return (
    <header className="site-header">
      <div className="header-inner wrap">
        <Brand />
        <nav aria-label="Main navigation">
          {[
            ["home", "/", "Home"],
            ["about", "/about", "About"],
            ["projects", "/#projects", "Projects"],
            ["contact", "/contact", "Contact"],
          ].map(([key, path, label]) => (
            <a
              href={path}
              key={key}
              aria-current={
                active === key ? (inProjects ? "location" : "page") : undefined
              }
            >
              {label}
              {active === key && (
                <span className="nav-marker" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>
        <a
          className="header-contact"
          href="/contact"
          aria-haspopup="dialog"
          onClick={writeMessage}
        >
          Let’s talk <Arrow diagonal />
        </a>
      </div>
    </header>
  );
}

function PageCTA({
  title = "Let’s start a conversation.",
  description = "Tell me about your classroom, a project, or an opportunity.",
}) {
  return (
    <section className="page-cta wrap">
      <div>
        <Spark />
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <a href="/contact" className="button button-primary">
        <span>Get in touch</span> <Arrow />
      </a>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <section className="hero wrap" id="home" aria-labelledby="hero-heading">
        <div className="hero-copy">
          <p className="hero-intro">
            Hey, I’m Het!
            <svg
              viewBox="0 0 35 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 15 7 3m6 17L26 7m-8 21 14-3" />
            </svg>
          </p>
          <h1 id="hero-heading">
            A caring heart.
            <br />
            <span>
              A curious{" "}
              <em>
                mind.
                <svg
                  viewBox="0 0 200 16"
                  preserveAspectRatio="none"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2 13C34 2 162-6 198 11Q203 16 190 14C132 7 58 9 7 16Q-1 16 2 13Z" />
                </svg>
              </em>
            </span>
          </h1>
          <p className="hero-description">
            I’m an Early Childhood Education student at Mohawk College with a
            love for technology, creative coding, and learning through play.
          </p>
          <div className="hero-actions">
            <a href="/about" className="button button-primary">
              <span>Get to know me</span> <Arrow />
            </a>
            <a href="#projects" className="text-link">
              View projects <Arrow diagonal />
            </a>
          </div>
          <p className="hero-location">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </svg>
            Hamilton, Ontario, Canada
          </p>
        </div>
        <CuriosityArtwork />
      </section>
      <div className="values-band">
        <svg
          className="wave-border"
          viewBox="0 0 1440 54"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0 28C120 78 239-12 401 11S658 64 820 25 1075 56 1220 28 1390 4 1440 21V54H0Z"
          />
        </svg>
        <section
          className="section wrap approach-section"
          id="approach"
          aria-labelledby="approach-heading"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">What matters to me</p>
              <h2 id="approach-heading">
                Small moments. <span className="muted">Big connections.</span>
              </h2>
            </div>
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
                    {icon === "heart" ? (
                      <svg viewBox="0 0 40 40" width="38" fill="currentColor">
                        <path d="M20 35C-15 13 10-5 20 10 30-5 55 13 20 35Z" />
                      </svg>
                    ) : icon === "growth" ? (
                      <svg viewBox="0 0 40 40" width="38" fill="currentColor">
                        <path d="M19 37v-9Q3 28 3 12q15 0 16 13Q19 4 37 4q0 17-15 17v16Z" />
                      </svg>
                    ) : (
                      <Spark />
                    )}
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
      </div>
      <section
        className="technology-section section"
        aria-labelledby="technology-heading"
      >
        <div className="wrap technology-grid">
          <div className="technology-copy">
            <p className="eyebrow">The technology side</p>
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

// Only the arrow follows the pointer. The hit target stays in place.
function useButtonMotion() {
  useEffect(() => {
    const motion = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (pointer:fine)",
    );
    const links = document.querySelectorAll(".button, .header-contact");
    function follow(event) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const link = event.currentTarget;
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
      event.currentTarget.style.removeProperty("--pull-x");
      event.currentTarget.style.removeProperty("--pull-y");
    }
    links.forEach((link) => {
      link.addEventListener("pointermove", follow);
      link.addEventListener("pointerleave", reset);
    });
    return () =>
      links.forEach((link) => {
        link.removeEventListener("pointermove", follow);
        link.removeEventListener("pointerleave", reset);
      });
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
      "main > section:first-child, .page-cta",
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
