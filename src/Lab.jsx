import { useEffect, useRef, useState } from "react";
import { Playground } from "./Projects.jsx";
import "./lab.css";

const colours = [
  ["Tangerine", "#ff9b57"],
  ["Lilac", "#b9a1ff"],
  ["Ice", "#70eeff"],
];

const plane = [
  [229, 151],
  [465, 62],
  [374, 265],
  [331, 213],
  [295, 245],
  [298, 184],
  [465, 62],
  [331, 213],
  [295, 245],
  [298, 184],
  [229, 151],
];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function star(ctx, x, y, colour, radius) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, radius * 3.5);
  glow.addColorStop(0, colour + "e8");
  glow.addColorStop(0.23, colour + "6b");
  glow.addColorStop(1, colour + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(x - radius * 4, y - radius * 4, radius * 8, radius * 8);
  ctx.beginPath();
  ctx.moveTo(x, y - radius);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.quadraticCurveTo(
      x,
      y,
      x + Math.cos(a) * radius,
      y + Math.sin(a) * radius,
    );
  }
  ctx.fillStyle = "#fffeff";
  ctx.fill();
}

// Coordinates stay in logical units. Resizing a phone or opening the second
// experiment doesn't reset a visitor's drawing or reduce its export quality.
function paint(canvas, points, sample, ink) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.setTransform(3, 0, 0, 3, 0, 0);
  ctx.fillStyle = "#050613";
  ctx.fillRect(0, 0, 600, 360);
  for (const [x, y, hue] of [
    [110, 325, "#331f70"],
    [460, 72, "#152752"],
    [595, 425, "#592043"],
  ]) {
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, 320);
    cloud.addColorStop(0, hue);
    cloud.addColorStop(1, hue + "00");
    ctx.fillStyle = cloud;
    ctx.fillRect(0, 0, 600, 360);
  }
  for (let i = 1; i <= 350; i++) {
    const x = Math.abs(Math.sin(i * 76.3) * 6173) % 600;
    const y = Math.abs(Math.sin(i * 27.1) * 3782) % 360;
    ctx.fillStyle = i % 6 ? "#dcdfff75" : "#fff";
    ctx.beginPath();
    ctx.arc(x, y, (i % 7) / 10 + 0.2, 0, Math.PI * 2);
    ctx.fill();
    if (i % 41 === 0) star(ctx, x, y, "#c4bcff", 3 + (i % 3));
  }
  ctx.lineCap = "round";
  if (sample) {
    ctx.save();
    ctx.strokeStyle = "#ffd0a7aa";
    ctx.lineWidth = 1.8;
    ctx.setLineDash([3, 7]);
    ctx.beginPath();
    ctx.moveTo(58, 294);
    ctx.bezierCurveTo(290, 330, 220, 155, 135, 227);
    ctx.bezierCurveTo(65, 296, 244, 300, 276, 231);
    ctx.stroke();
    ctx.restore();
  }
  const vertices = sample
    ? plane.map(([x, y]) => ({ x, y, colour: ink }))
    : points;
  for (let i = 1; i < vertices.length; i++) {
    const end = vertices[i],
      start = vertices[i - 1];
    ctx.beginPath();
    ctx.moveTo(start.x, start.y);
    ctx.lineTo(end.x, end.y);
    const line = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
    line.addColorStop(0, start.colour);
    line.addColorStop(1, end.colour);
    ctx.strokeStyle = line;
    ctx.lineWidth = 1.8;
    ctx.shadowColor = end.colour;
    ctx.shadowBlur = 14;
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  for (const { x, y, colour } of vertices) star(ctx, x, y, colour, 9);
}

function StarMap() {
  const canvas = useRef(null);
  const [colour, setColour] = useState(colours[0][1]);
  const [points, setPoints] = useState([]);
  const [sample, setSample] = useState(true);
  const [marker, setMarker] = useState({ x: 300, y: 180 });
  const [error, setError] = useState("");

  const [active, setActive] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "550px" },
    );
    observer.observe(canvas.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (active) paint(canvas.current, points, sample, colour);
  }, [active, points, sample, colour]);
  function undo() {
    setPoints((prev) => prev.slice(0, -1));
  }
  function move(event) {
    const offsets = {
      ArrowRight: [15, 0],
      ArrowLeft: [-15, 0],
      ArrowUp: [0, -15],
      ArrowDown: [0, 15],
    };
    if (event.key === "Backspace") {
      event.preventDefault();
      undo();
      return;
    }
    if (!Object.hasOwn(offsets, event.key)) return;
    event.preventDefault();
    const [dx, dy] = offsets[event.key];
    setMarker(({ x, y }) => ({
      x: clamp(x + dx, 10, 590),
      y: clamp(y + dy, 10, 350),
    }));
  }
  function place(event) {
    let { x, y } = marker;
    if (event.detail) {
      const rect = event.currentTarget.getBoundingClientRect();
      x = clamp((600 * (event.clientX - rect.left)) / rect.width, 10, 590);
      y = clamp((360 * (event.clientY - rect.top)) / rect.height, 10, 350);
      setMarker({ x, y });
    }
    if (points.length >= 120) return;
    setSample(false);
    setPoints((prev) => [...prev, { x, y, colour }]);
  }
  function save() {
    canvas.current.toBlob((blob) => {
      if (!blob) {
        setError("Couldn’t save this sky. Please try again.");
        return;
      }
      setError("");
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "my-constellation.png";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    });
  }
  return (
    <div className="drawing">
      <div className="drawing-top">
        <span className="dot-group" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <h3>Constellation studio</h3>
        <button
          type="button"
          className="sample-toggle"
          onClick={() => {
            setPoints([]);
            setSample(!points.length && !sample);
          }}
        >
          {sample || points.length ? "Clear" : "Example"}
        </button>
      </div>
      <button
        type="button"
        className="sky-pad"
        onClick={place}
        onKeyDown={move}
        aria-label="Draw stars"
        aria-describedby="draw-hint"
      >
        <canvas
          ref={canvas}
          width={active ? 1800 : 600}
          height={active ? 1080 : 360}
          aria-hidden="true"
        />
        <i
          className="crosshair"
          aria-hidden="true"
          style={{ left: marker.x / 6 + "%", top: marker.y / 3.6 + "%" }}
        />
      </button>
      <div className="drawing-bar">
        <div role="group" aria-label="Next star colour" className="ink">
          {colours.map(([name, hex]) => (
            <button
              key={hex}
              type="button"
              aria-pressed={hex === colour}
              aria-label={name + " stars"}
              onClick={() => setColour(hex)}
              style={{ "--ink": hex }}
            >
              <i />
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={undo}
          disabled={!points.length}
          aria-label="Undo last star"
          title="Undo last star"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 4-6 6 6 6M3 10h11a7 7 0 0 1 7 7v2" />
          </svg>
        </button>
        <button
          type="button"
          onClick={save}
          className="save"
          disabled={!active || (!sample && !points.length)}
        >
          <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3v13m-5-5 5 5 5-5M4 17v4h16v-4" />
          </svg>
          Save PNG
        </button>
      </div>
      <p
        role="status"
        className={error || points.length === 120 ? "notice" : "sr-only"}
      >
        {error ||
          (sample
            ? "Example paper plane"
            : points.length === 120
              ? "120 stars reached. Save, undo or clear to start again."
              : `${points.length} ${points.length === 1 ? "star" : "stars"}`)}
      </p>
    </div>
  );
}

export default function Lab() {
  const [stars, setStars] = useState(true);
  return (
    <section
      className="lab-section section wrap"
      id="playground"
      aria-labelledby="lab-title"
    >
      <div className="lab-copy">
        <p className="eyebrow">03 / Experiments</p>
        <h2 id="lab-title">
          Creative
          <br />
          <span className="accent">playground.</span>
        </h2>
        <p>
          I’m exploring creative coding, automation and AI. Here are two small
          web experiments you can try right here.
        </p>
        <div
          className="lab-select"
          role="group"
          aria-label="Choose an experiment"
        >
          <button
            type="button"
            aria-pressed={stars}
            onClick={() => setStars(true)}
          >
            Star map
          </button>
          <button
            type="button"
            aria-pressed={!stars}
            onClick={() => setStars(false)}
          >
            Card studio
          </button>
        </div>
        <p className="hint" id="draw-hint">
          {stars ? (
            <>
              Tap the sky to start a new constellation. Change colours as you
              go, then save your drawing.
              <span className="sr-only">
                {" "}
                Use the arrow keys to move and Space to add a star.
              </span>
            </>
          ) : (
            "Choose a colour, switch the layout or tap the heart to see the card react."
          )}
        </p>
      </div>
      <div className="experiments">
        <div hidden={!stars}>
          <StarMap />
        </div>
        <div hidden={stars}>
          <Playground />
        </div>
      </div>
    </section>
  );
}
