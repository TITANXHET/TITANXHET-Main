import { useRef, useState } from "react";
import { Sun } from "./Sun.jsx";
import { SunWalk } from "./SunWalk.jsx";

// A piece keeps its own centre, angle and size across illustrations. Coordinates
// are in a 440-unit-wide frame. The same pieces travel between documents, too.
const poses = {
  grow: {
    sun: [212, 134, 227, -9],
    stem: [48, 277, 78, -4, 88],
    flower: [43, 240, 69, -12],
    brick: [383, 289, 61, 0, 57],
    tile: [388, 233, 55, 6],
    roof: [393, 180, 60, 6, 51],
    arch: [350, 283, 0],
    star: [133, 39, 32, -6],
    glint: [91, 205, 24, 9],
  },
  build: {
    sun: [374, 58, 96, -9],
    stem: [42, 214, 76, 0],
    flower: [41, 153, 76, 13],
    brick: [139, 197, 78, 0, 112],
    tile: [349, 197, 78, 0, 112],
    roof: [244, 87, 300, 0, 108],
    arch: [244, 197, 132, 0, 112],
    star: [106, 60, 51, -15],
    glint: [411, 168, 30, 12],
  },
  play: {
    sun: [245, 143, 66, -8],
    stem: [104, 138, 95, 5, 88],
    flower: [108, 78, 103, -7],
    brick: [107, 179, 152, 0, 78],
    tile: [357, 179, 102, 0, 78],
    roof: [245, 49, 138, 0, 39],
    arch: [245, 143, 122, 0, 150],
    train: [220, 136, 440, 0, 272],
    star: [29, 80, 38, 9],
    glint: [327, 106, 27, -10],
  },
  about: {
    sun: [370, 46, 86, -10],
    stem: [222, 146, 97, -2],
    flower: [218, 81, 111, 12],
    brick: [293, 165, 61],
    tile: [354, 165, 61],
    roof: [406, 168, 43, 0, 55],
    arch: [323, 106, 90, 0, 58],
    star: [292, 31, 37, 9],
    glint: [406, 115, 23, 7],
  },
  contact: {
    sun: [361, 66, 104, 10],
    brick: [91, 72, 140, -11, 94],
    flower: [90, 76, 51, 23],
    star: [247, 43, 41, -12],
    glint: [416, 19, 22, 7],
  },
};

const pieces = {
  sun: <Sun />,
  stem: (
    <g fill="#499b56" stroke="#191915" strokeWidth="3">
      <path
        d="M48 99Q52 52 46 1"
        stroke="#191915"
        strokeWidth="7"
        fill="none"
      />
      <path d="M49 87Q4 88 3 45Q48 45 49 87" />
      <path d="M49 70Q50 28 97 28Q96 68 49 70" fill="#6db757" />
      <path
        d="M17 58 48 86M82 40 51 67"
        fill="none"
        stroke="#191915"
        strokeWidth="1.8"
      />
    </g>
  ),
  flower: (
    <>
      <path
        fill="#ff684b"
        stroke="#191915"
        strokeWidth="3"
        d="M33 19C35-3 63-5 67 18C85 5 103 27 85 43C107 49 98 80 76 74C83 96 55 108 46 86C31 107 6 86 20 69C-3 69-2 36 17 36C9 21 22 11 33 19Z"
      />
      <circle
        stroke="#191915"
        strokeWidth="2.8"
        cx="50"
        cy="50"
        r="21"
        fill="#ffda52"
      />
      <g fill="#191915">
        <ellipse cx="43" cy="47" rx="1.9" ry="2.8" />
        <ellipse cx="57" cy="47" rx="1.9" ry="2.8" />
        <path
          d="M44 55q6 7 12 0"
          stroke="#191915"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </>
  ),
  brick: (
    <rect
      width="100"
      height="100"
      rx="3"
      fill="#7fb9f6"
      stroke="#191915"
      strokeWidth="4"
    />
  ),
  tile: (
    <>
      <rect
        width="100"
        height="100"
        rx="4"
        fill="#ffbecf"
        stroke="#191915"
        strokeWidth="4"
      />
      <circle className="tile-window" cx="50" cy="50" r="27" fill="#e74f31" />
    </>
  ),
  roof: (
    <path
      d="M0 100 50 0 100 100Z"
      fill="#345bfc"
      stroke="#191915"
      strokeWidth="4"
      strokeLinejoin="round"
    />
  ),
  arch: (
    <path
      d="M0 100V65a50 64 0 0 1 100 0v35H71V65a21 27 0 0 0-42 0v35Z"
      fill="#ff684b"
      stroke="#191915"
      strokeWidth="3"
    />
  ),
  star: (
    <path
      d="M50 0Q56 41 94 50Q56 57 50 100Q44 57 6 50Q44 41 50 0"
      stroke="#191915"
      strokeWidth="7"
      strokeLinejoin="round"
      fill="#ffcc33"
    />
  ),
  glint: (
    <path
      d="M50 0Q55 44 100 50Q55 56 50 100Q45 56 0 50Q45 44 50 0"
      fill="#191915"
    />
  ),
  train: (
    <g>
      <path d="M346 152V98h36v54" fill="#344641" />
      <rect x="338" y="91" width="51" height="17" rx="6" fill="#344641" />
      <path
        d="M368 74q-24-10 0-21t-1-23"
        stroke="#7980b2"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="25" y="207" width="390" height="16" rx="8" fill="#23493d" />
      {[64, 151, 247, 364].map((x) => (
        <g key={x}>
          <circle cx={x} cy="230" r="26" fill="#33283d" />
          <circle cx={x} cy="230" r="11" fill="#fff6d3" />
        </g>
      ))}
    </g>
  ),
};

const scenes = [
  {
    key: "grow",
    label: "Grow",
    alt: "A smiling sun carrying a book past a flower and a tower of blocks",
    line: "A little care.",
    bold: "A world of possibility.",
  },
  {
    key: "build",
    label: "Build",
    alt: "The blocks form a house with an orange doorway",
    line: "I build with blocks.",
    bold: "And with code.",
  },
  {
    key: "play",
    label: "Play",
    alt: "The flower and sun ride a toy train",
    line: "What if these blocks",
    bold: "could take us places?",
  },
];

export function PaperScene({ scene }) {
  const pose = poses[scene];
  return (
    <div className={`paper-scene scene-${scene}`} aria-hidden="true">
      {scene === "contact" ? (
        <svg className="flight-path" viewBox="0 0 440 142">
          <path d="M155 84c58-6 84 61 116 29s-43-50-24-4c14 33 59-31 83-38" />
        </svg>
      ) : (
        scene !== "about" && (
          <>
            <svg className="flight-path" viewBox="0 0 440 345">
              <path
                strokeDasharray="5 5"
                d="M281 36c24 1 77 62 87 36 13-32-70 4-9 40q23 13 56-49"
              />
              <g strokeWidth="2.3" strokeLinejoin="round">
                <path
                  fill="#fffdf5"
                  d="M363 24 433 9 404 62 393 42 381 51 382 35Z"
                />
                <path fill="#95b5ff" d="M381 51 382 35 433 9 393 42Z" />
                <path d="M381 51 393 42" />
                <path
                  d="M32 106 17 99m20-5L25 80m21 5-4-11M119 245l-17-5m15-5-8-5"
                  strokeWidth="3"
                />
                <path
                  fill="#ff7050"
                  d="M303 62q-17-27 4-16 7-13 13-4 4 7-17 20Z"
                />
                <path d="M72 30v20m-10-10h20M353 119v16m-8-8h16M14 175v13m-7-6h14" />
                <path d="M22 318h60m-18-1q3-13 9-17m-8 16-2-12m341-6q5-18 16-20m-12 20q7-10 16-10" />
              </g>
            </svg>
            <SunWalk />
          </>
        )
      )}
      {Object.entries(pieces).map(([name, drawing]) => {
        const point = pose[name];
        if (!point && (scene === "about" || scene === "contact")) return null;
        // Keep the wheels mounted so a mid-animation direction change reverses smoothly.
        const [x, y, width, angle = 0, height = width] = point || [220, 205, 0];
        const top = scene === "play" || scene === "build" ? y + 45 : y;
        return (
          <span
            key={name}
            className={`paper-piece piece-${name}`}
            style={{
              "--piece-name": `paper-${name}`,
              "--pose": `translate(${x - 50}%, ${top - 50}%) rotate(${angle}deg) scale(${width / 100}, ${height / 100})`,
            }}
          >
            {name === "sun" ? (
              drawing
            ) : (
              <svg
                viewBox={name === "train" ? "0 0 440 272" : "0 0 100 100"}
                preserveAspectRatio="none"
              >
                {drawing}
                {scene === "contact" && name === "brick" && (
                  <path
                    d="M1 3 50 53 99 3M2 97l36-56m60 56L62 41"
                    stroke="#191915"
                    strokeWidth="2"
                    fill="none"
                  />
                )}
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function CuriosityArtwork() {
  const [index, select] = useState(0);
  const scene = scenes[index];
  const swipe = useRef(null);
  function startSwipe(event) {
    if (
      event.pointerType === "touch" &&
      event.isPrimary &&
      event.target.closest(".paper-scene")
    ) {
      swipe.current = event.clientX;
    }
  }
  function endSwipe(event) {
    if (swipe.current == null || !event.isPrimary) return;
    const distance = swipe.current - event.clientX;
    swipe.current = null;
    if (Math.abs(distance) > 50) {
      select((index + Math.sign(distance) + scenes.length) % scenes.length);
    }
  }
  return (
    <figure
      className="curiosity-artwork"
      onPointerDown={startSwipe}
      onPointerUp={endSwipe}
      onPointerCancel={() => {
        swipe.current = null;
      }}
    >
      <div className="curiosity-card paper-card" data-scene={scene.key}>
        <PaperScene scene={scene.key} />
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          <p className="scene-caption" key={scene.key}>
            <span className="sr-only">{scene.alt}. </span>
            {scene.line}
            <br />
            <strong>{scene.bold}</strong>
          </p>
        </div>
        <div className="artwork-bottom">
          <div
            className="scene-switch"
            role="group"
            aria-label="Choose an illustration"
            style={{ "--selected": index }}
          >
            {scenes.map(({ key, label }, i) => (
              <button
                type="button"
                key={key}
                aria-pressed={i === index}
                onClick={() => select(i)}
              >
                {label}
              </button>
            ))}
          </div>
          <button
            className="scene-next"
            type="button"
            onClick={() => select((index + 1) % scenes.length)}
            aria-label="Next illustration"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
      <figcaption aria-hidden="true">
        Try me!
        <svg
          viewBox="0 0 60 28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M56 2Q46 29 5 19m11-7L4 19l10 8" />
        </svg>
      </figcaption>
    </figure>
  );
}
