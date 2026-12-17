import { useEffect, useRef, useState } from "react";

// The native pointer stays visible. This is decoration, never a replacement
// for the system cursor, and never intercepts a click or keyboard focus.
export default function MagicCursor() {
  const canvasRef = useRef(null);
  const haloRef = useRef(null);
  const [eligible, setEligible] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const desktop = window.matchMedia(
      "(min-width: 761px) and (hover: hover) and (pointer: fine)",
    );
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEligible(desktop.matches && !motion.matches);
    update();
    try {
      setEnabled(localStorage.getItem("het-magic-cursor") !== "off");
    } catch {
      /* Storage can be unavailable in private browsing. */
    }
    desktop.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      desktop.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!eligible || !enabled) return;
    const canvas = canvasRef.current;
    const halo = haloRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx || !halo) return;
    let frame = 0;
    let previous = 0;
    let lastSpawn = 0;
    let visible = false;
    let particles = [];
    const pointer = { x: 0, y: 0, hx: 0, hy: 0 };
    const colours = ["#ff8236", "#908eff", "#78e3ff"];
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const addSpark = (x, y, burst = false) => {
      particles.push({
        x,
        y,
        age: 0,
        life: 380 + Math.random() * 320,
        size: burst ? 3 + Math.random() * 3 : 2 + Math.random() * 2,
        vx: (Math.random() - 0.5) * (burst ? 110 : 30),
        vy: (Math.random() - 0.7) * (burst ? 110 : 25),
        rotation: Math.random() * Math.PI,
        colour: colours[Math.floor(Math.random() * colours.length)],
      });
      if (particles.length > 48) particles.shift();
    };
    const draw = (time) => {
      frame = 0;
      const delta = Math.min(previous ? time - previous : 16, 40);
      previous = time;
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pointer.hx += (pointer.x - pointer.hx) * 0.24;
      pointer.hy += (pointer.y - pointer.hy) * 0.24;
      halo.style.transform = `translate3d(${pointer.hx}px, ${pointer.hy}px, 0)`;
      particles = particles.filter((p) => p.age < p.life);
      for (const p of particles) {
        p.age += delta;
        p.x += (p.vx * delta) / 1000;
        p.y += (p.vy * delta) / 1000;
        const fade = Math.max(0, 1 - p.age / p.life);
        const radius = p.size * fade;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation + p.age * 0.001);
        ctx.globalAlpha = fade * 0.8;
        ctx.fillStyle = p.colour;
        ctx.beginPath();
        ctx.moveTo(0, -radius * 1.5);
        ctx.lineTo(radius * 0.32, -radius * 0.32);
        ctx.lineTo(radius * 1.5, 0);
        ctx.lineTo(radius * 0.32, radius * 0.32);
        ctx.lineTo(0, radius * 1.5);
        ctx.lineTo(-radius * 0.32, radius * 0.32);
        ctx.lineTo(-radius * 1.5, 0);
        ctx.lineTo(-radius * 0.32, -radius * 0.32);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      // Stop drawing once the trail has faded and the halo has settled.
      if (
        particles.length ||
        (visible &&
          Math.hypot(pointer.x - pointer.hx, pointer.y - pointer.hy) > 0.2)
      )
        frame = requestAnimationFrame(draw);
      else previous = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const move = (event) => {
      if (event.pointerType !== "mouse") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!visible) {
        pointer.hx = pointer.x;
        pointer.hy = pointer.y;
      }
      visible = true;
      halo.dataset.visible = "true";
      halo.dataset.interactive = String(
        Boolean(
          event.target.closest?.("a, button, summary, input, [role='button']"),
        ),
      );
      const now = performance.now();
      if (now - lastSpawn > 22) {
        addSpark(pointer.x, pointer.y);
        lastSpawn = now;
      }
      wake();
    };
    const click = (event) => {
      if (event.pointerType !== "mouse") return;
      for (let i = 0; i < 7; i++) addSpark(event.clientX, event.clientY, true);
      wake();
    };
    const hide = () => {
      visible = false;
      halo.dataset.visible = "false";
    };
    const exit = (event) => {
      if (!event.relatedTarget) hide();
    };
    const keyboard = (event) => {
      if (event.key === "Tab") hide();
    };
    const visibility = () => {
      if (document.hidden) {
        hide();
        particles = [];
        cancelAnimationFrame(frame);
        frame = 0;
        previous = 0;
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };
    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", click, { passive: true });
    document.addEventListener("pointerout", exit);
    window.addEventListener("blur", hide);
    document.addEventListener("keydown", keyboard);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      document.removeEventListener("pointerout", exit);
      window.removeEventListener("blur", hide);
      document.removeEventListener("keydown", keyboard);
      document.removeEventListener("visibilitychange", visibility);
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      halo.dataset.visible = "false";
    };
  }, [eligible, enabled]);

  function toggle() {
    const next = !enabled;
    setEnabled(next);
    try {
      localStorage.setItem("het-magic-cursor", next ? "on" : "off");
    } catch {
      /* The toggle still works without persistence. */
    }
  }

  return (
    <>
      {eligible && (
        <button
          type="button"
          className="magic-toggle"
          aria-pressed={enabled}
          onClick={toggle}
        >
          <span aria-hidden="true">✦</span> Magical cursor
          <span
            className={`toggle-track ${enabled ? "on" : ""}`}
            aria-hidden="true"
          >
            <span />
          </span>
        </button>
      )}
      {eligible && enabled && (
        <>
          <canvas className="magic-canvas" ref={canvasRef} aria-hidden="true" />
          <div className="magic-halo" ref={haloRef} aria-hidden="true">
            <span />
          </div>
        </>
      )}
    </>
  );
}
