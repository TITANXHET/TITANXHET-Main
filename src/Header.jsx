import { useEffect, useRef, useState } from "react";
import { Arrow } from "./Icons.jsx";

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Het Patel, home">
      <img src="/favicon.svg" width="46" height="34" alt="" />
      <span className="brand-name">Het Patel</span>
    </a>
  );
}

// Synthesize short chimes only after a visitor opts in on this page.
function Sound() {
  const [active, setActive] = useState(false);
  const output = useRef(null);
  const [unavailable, setUnavailable] = useState(false);

  function chime(pitches) {
    const audio = output.current;
    if (!audio || audio.state === "closed") return;
    pitches.forEach((pitch, index) => {
      const start = audio.currentTime + index * 0.07;
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.frequency.value = pitch;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.034, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.38);
      tone.connect(gain).connect(audio.destination);
      tone.start(start);
      tone.stop(start + 0.4);
    });
  }
  useEffect(() => {
    if (!active) return;
    function listen(event) {
      const target = event.target.closest?.("button, a, summary");
      if (!target || target.matches(".sound")) return;
      if (target.matches(".companion")) chime([523, 659, 784, 1046]);
      else if (target.matches(".scene-arrow")) chime([440, 659]);
      else if (target.matches(".sky-pad")) {
        const notes = [392, 494, 587, 784, 880];
        chime([notes[Math.floor(Math.random() * notes.length)]]);
      } else chime([587]);
    }
    document.addEventListener("click", listen);
    return () => document.removeEventListener("click", listen);
  }, [active]);
  useEffect(
    () => () => {
      output.current?.close();
    },
    [],
  );

  async function toggle() {
    if (active) {
      setActive(false);
      output.current?.close();
      output.current = null;
      return;
    }
    try {
      const Audio = window.AudioContext || window.webkitAudioContext;
      output.current ??= new Audio();
      await output.current.resume();
      chime([440, 659, 880]);
      setActive(true);
    } catch {
      setActive(false);
      setUnavailable(true);
    }
  }

  if (unavailable)
    return (
      <span role="status" className="sr-only">
        Sound isn’t available in this browser.
      </span>
    );
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label="Sound effects"
      title={active ? "Mute sound effects" : "Enable sound effects"}
      className="sound"
      onClick={toggle}
    >
      <svg
        viewBox="0 0 26 24"
        width="24"
        height="22"
        fill="none"
        strokeWidth="2.1"
        stroke="currentColor"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {[4, 12, 20, 9, 15, 5].map((h, i) => (
          <path
            key={i}
            d={`M${3 + i * 4} ${12 - h / 2}v${h}`}
            style={{ "--i": i }}
          />
        ))}
      </svg>
    </button>
  );
}

const links = [
  ["home", "/", "Home"],
  ["about", "/about", "About"],
  ["projects", "/#projects", "Projects"],
  ["playground", "/#playground", "Playground"],
  ["contact", "/contact", "Contact"],
];

export default function Header({ page, writeMessage }) {
  const [section, setSection] = useState(page);
  const [open, setOpen] = useState(false);
  const menu = useRef(null);
  const header = useRef(null);

  useEffect(() => {
    const element = header.current;
    const sections = [...document.querySelectorAll("main > section")];
    let frame;
    function refresh() {
      frame = 0;
      element.toggleAttribute("data-scrolled", window.scrollY > 12);
      if (page !== "home") return;
      const point = Math.min(window.innerHeight * 0.4, 340);
      const current = sections.find((item) => {
        const rect = item.getBoundingClientRect();
        return rect.top <= point && rect.bottom >= point;
      });
      setSection(
        ["projects", "playground"].includes(current?.id) ? current.id : page,
      );
    }
    function update() {
      if (!frame) frame = requestAnimationFrame(refresh);
    }
    // A development build may mount after the browser's first anchor lookup.
    if (import.meta.env.DEV && location.hash && window.scrollY === 0) {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
    refresh();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(frame);
    };
  }, [page]);

  useEffect(() => {
    if (!open) return;
    function outside(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        menu.current.focus();
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className="site-header"
      data-open={open}
      onClick={(e) => {
        if (e.target.closest("a")) setOpen(false);
      }}
    >
      <div className="header-inner wrap">
        <Brand />
        <button
          ref={menu}
          type="button"
          aria-expanded={open}
          aria-controls="navigation"
          className="menu-button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav aria-label="Main navigation" id="navigation">
          {links.map(([key, path, label]) => (
            <a
              href={path}
              key={key}
              aria-current={
                section === key
                  ? section === page
                    ? "page"
                    : "location"
                  : undefined
              }
            >
              {label}
              {section === key && (
                <span className="nav-marker" aria-hidden="true" />
              )}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <Sound />
          <a
            className="header-contact"
            href="/contact"
            aria-haspopup="dialog"
            onClick={writeMessage}
          >
            Let’s talk <Arrow diagonal />
          </a>
        </div>
      </div>
    </header>
  );
}
