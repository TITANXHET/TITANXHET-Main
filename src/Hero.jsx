import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons.jsx";
import { renderForm, sculpture } from "./ribbons.js";
import "./hero.css";

const chapters = [
  {
    title: "Hey, I’m",
    accent: "Het Patel.",
    art: "hello",
    label: "Introduction",
    description: (
      <>
        I study <strong>Early Childhood Education</strong> at Mohawk College and
        build playful, interactive websites.
      </>
    ),
    actions: [
      ["View projects", "#projects"],
      ["About me", "/about"],
    ],
  },
  {
    title: "I build",
    accent: "for the web.",
    art: "code",
    label: "Web development",
    description: (
      <>
        I use <strong>React, SVG and JavaScript</strong> to make small details
        respond to you, from a character’s eyes to a sky you can draw on.
      </>
    ),
    actions: [
      ["Playground", "#playground"],
      ["Projects", "#projects"],
    ],
  },
  {
    title: "I learn",
    accent: "through play.",
    art: "read",
    label: "Early childhood education",
    description: (
      <>
        At <strong>Mohawk College</strong>, I’m learning to turn children’s
        questions into activities they can shape themselves.
      </>
    ),
    actions: [
      ["My approach", "#approach"],
      ["My story", "/about"],
    ],
  },
];

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Toronto",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const tick = () => setTime(clock.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <p className="local-time">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="9.5" />
        <ellipse cx="12" cy="12" rx="4.5" ry="9.5" />
        <path d="M2.5 12h19M4.5 6.5Q12 9 19.5 6.5M4.5 17.5Q12 15 19.5 17.5" />
      </svg>
      Hamilton, ON <span>{time || "Canada"}</span>
    </p>
  );
}

// Only translate the foreground layers. The star field and horizon stay fixed
// to the hero, so pointer movement never moves the buttons' hit targets.
function useDepth(ref) {
  useEffect(() => {
    const node = ref.current;
    const motion = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    function tilt(event) {
      if (!motion.matches || event.pointerType !== "mouse") return;
      const bounds = node.getBoundingClientRect();
      const x = 2 * ((event.clientX - bounds.left) / bounds.width) - 1;
      const y = 2 * ((event.clientY - bounds.top) / bounds.height) - 1;
      node.style.setProperty("--dx", x.toFixed(3));
      node.style.setProperty("--dy", y.toFixed(3));
    }
    function clear() {
      node.style.removeProperty("--dx");
      node.style.removeProperty("--dy");
    }
    node.addEventListener("pointermove", tilt, { passive: true });
    node.addEventListener("pointerleave", clear);
    motion.addEventListener("change", clear);
    return () => {
      node.removeEventListener("pointermove", tilt);
      node.removeEventListener("pointerleave", clear);
      motion.removeEventListener("change", clear);
    };
  }, [ref]);
}

function Orbit() {
  return (
    <div aria-hidden="true" className="orbits">
      <div className="track track-one">
        <i />
      </div>
      <div className="track track-two">
        <i />
      </div>
      <i className="satellite planet" />
      <i className="satellite moon" />
      <i className="glint g-one" />
      <i className="glint g-two" />
      <i className="glint g-three" />
    </div>
  );
}

function KineticArt({ initial, paused, onSwipe }) {
  const [mode, setMode] = useState(initial);
  const canvas = useRef(null);
  const swipe = useRef(null);
  const moved = useRef(false);
  const phase = useRef(0);

  useEffect(() => {
    const node = canvas.current;
    const ctx = node.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const lines = sculpture(mode);
    const hero = node.closest(".hero");
    let frame,
      last = 0,
      visible = true;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    function draw() {
      const p = phase.current;
      renderForm(
        ctx,
        lines,
        0.15 + 0.24 * Math.sin(p) + x,
        0.43 + 0.19 * Math.sin(p * 1.4) + y,
        -0.36 + 0.28 * Math.sin(p * 0.74),
        mode,
      );
    }
    function tick(time) {
      frame = requestAnimationFrame(tick);
      if (time - last < 39) return;
      phase.current += Math.min(time - last, 80) * 0.00043;
      last = time;
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      draw();
    }
    function reset() {
      cancelAnimationFrame(frame);
      if (!motion.matches) {
        phase.current = 0;
        x = y = 0;
      }
      draw();
      if (!paused && motion.matches && visible && !document.hidden)
        frame = requestAnimationFrame(tick);
    }
    function aim(e) {
      if (e.pointerType !== "mouse" || paused || !motion.matches) return;
      const rect = node.getBoundingClientRect();
      targetX = Math.max(
        -0.38,
        Math.min(0.38, (e.clientX - rect.left) / rect.width - 0.5),
      );
      targetY = Math.max(
        -0.26,
        Math.min(0.26, (e.clientY - rect.top) / rect.height - 0.5),
      );
    }
    function centre() {
      targetX = targetY = 0;
    }
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            reset();
          })
        : null;
    observer?.observe(node);
    hero.addEventListener("pointermove", aim, { passive: true });
    hero.addEventListener("pointerleave", centre);
    document.addEventListener("visibilitychange", reset);
    motion.addEventListener("change", reset);
    reset();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", reset);
      motion.removeEventListener("change", reset);
      hero.removeEventListener("pointermove", aim);
      hero.removeEventListener("pointerleave", centre);
    };
  }, [mode, paused]);

  function start(event) {
    moved.current = false;
    if (event.isPrimary && event.pointerType === "touch")
      swipe.current = event.clientX;
  }
  function end(event) {
    if (swipe.current == null || !event.isPrimary) return;
    const dx = swipe.current - event.clientX;
    swipe.current = null;
    if (Math.abs(dx) > 48) {
      moved.current = true;
      onSwipe(Math.sign(dx));
    }
  }

  return (
    <div className="companion-position">
      <button
        type="button"
        className="companion"
        aria-label={
          "Change sculpture. Current shape is " +
          ["knot", "loop", "flower"][mode]
        }
        title="Change shape"
        onClick={(e) => {
          if (!moved.current || e.detail === 0) setMode((n) => (n + 1) % 3);
        }}
        onPointerDown={start}
        onPointerUp={end}
        onPointerCancel={() => {
          swipe.current = null;
        }}
      >
        <span className="floating">
          <canvas ref={canvas} width="720" height="720" aria-hidden="true" />
        </span>
      </button>
    </div>
  );
}

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef(null);
  const chapter = chapters[index];
  useDepth(ref);

  function step(by) {
    setIndex((i) => (i + by + chapters.length) % chapters.length);
  }
  useEffect(() => {
    const hero = ref.current;
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) =>
      hero.toggleAttribute("data-idle", !entry.isIntersecting),
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="hero"
      id="home"
      data-paused={paused}
      data-chapter={chapter.art}
      aria-label="Meet Het Patel"
      aria-roledescription="carousel"
    >
      <div className="sky" aria-hidden="true">
        <div className="stars" />
        <div className="meteor" />
        <div className="meteor second" />
      </div>
      <div className="wrap hero-frame">
        <div className="hero-grid">
          <div className="hero-copy">
            <LocalTime />
            <div aria-live="polite" aria-atomic="true">
              <div key={chapter.art} className="slide-copy">
                <h1 id="hero-heading">
                  <span>
                    <span>{chapter.title}</span>
                  </span>{" "}
                  <span>
                    <span>{chapter.accent}</span>
                  </span>
                </h1>
                <p className="hero-description">{chapter.description}</p>
                <div className="hero-actions">
                  {chapter.actions.map(([label, href], i) => (
                    <a
                      key={label}
                      href={href}
                      className={`button ${i === 0 ? "button-primary" : "button-secondary"}`}
                    >
                      <span>{label}</span>
                      <Arrow
                        diagonal
                        className={href.startsWith("#") ? "down" : ""}
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="hero-art">
            <Orbit />
            <KineticArt
              key={chapter.art}
              initial={index}
              paused={paused}
              onSwipe={step}
            />
          </div>
        </div>
        <div className="hero-bottom">
          <a className="scroll-cue" href="#projects">
            <svg
              viewBox="0 0 20 30"
              width="18"
              height="27"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.55"
              aria-hidden="true"
            >
              <rect x="1.2" y="1.2" width="17.6" height="27.6" rx="8.8" />
              <path strokeWidth="2.25" strokeLinecap="round" d="M10 8v4" />
            </svg>
            Scroll to explore
          </a>
          <div
            className="chapter-picker"
            role="group"
            aria-label="Introduction scenes"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") step(1);
              if (e.key === "ArrowLeft") step(-1);
            }}
          >
            <div className="chapter-count">
              <span aria-hidden="true">0{index + 1}</span>
              <div className="chapter-lines">
                {chapters.map(({ label }, i) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={`Show ${label.toLowerCase()}`}
                    aria-pressed={index === i}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <span aria-hidden="true">03</span>
            </div>
            <button
              className="scene-arrow prev"
              type="button"
              aria-label="Previous scene"
              onClick={() => step(-1)}
            >
              <Arrow />
            </button>
            <button
              className="scene-arrow"
              type="button"
              aria-label="Next scene"
              onClick={() => step(1)}
            >
              <Arrow />
            </button>
          </div>
          <button
            className="motion-switch"
            type="button"
            aria-label={paused ? "Play animations" : "Pause animations"}
            title={paused ? "Play animations" : "Pause animations"}
            onClick={() => setPaused(!paused)}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                d={paused ? "M4 1 15 8 4 15z" : "M3 2h3v12H3zM10 2h3v12h-3z"}
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
