import { useState } from "react";

// A piece keeps its own centre, angle and size across illustrations. Coordinates
// are in a 440-unit-wide frame. The same pieces travel between documents, too.
const poses = {
  grow: {
    sun: [362, 61, 96, 9],
    stem: [106, 178, 147, -2],
    flower: [103, 99, 169, -12],
    brick: [245, 215, 77],
    tile: [322, 215, 77],
    roof: [388, 221, 57, 0, 65],
    arch: [283, 127, 137, 0, 99],
    star: [213, 43, 45, 10],
    glint: [397, 151, 30, -5],
  },
  build: {
    sun: [374, 58, 96, -9],
    stem: [48, 214, 83, 0],
    flower: [47, 153, 89, 13],
    brick: [139, 197, 78, 0, 112],
    tile: [349, 197, 78, 0, 112],
    roof: [244, 87, 310, 0, 108],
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

function Face() {
  return (
    <g fill="none" stroke="#30253a" strokeWidth="3.5" strokeLinecap="round">
      <path d="M29 46q5 8 10 0m22 0q5 8 10 0M39 60q11 13 22 0" />
      <path stroke="#f79961" strokeWidth="6" d="M25 57h4m42 0h4" />
    </g>
  );
}

const pieces = {
  sun: (
    <>
      <circle cx="50" cy="50" r="48" fill="#f5ed69" />
      <Face />
    </>
  ),
  stem: (
    <g fill="#216450">
      <path
        d="M48 99Q52 52 46 1"
        stroke="#205746"
        strokeWidth="7"
        fill="none"
      />
      <path d="M49 87Q4 88 3 45Q48 45 49 87" />
      <path d="M49 70Q50 28 97 28Q96 68 49 70" fill="#368461" />
      <path
        d="M17 58 48 86M82 40 51 67"
        fill="none"
        stroke="#a0c674"
        strokeWidth="1.8"
      />
    </g>
  ),
  flower: (
    <>
      <g fill="#ff8966">
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx="50"
            cy="25"
            rx="14.5"
            ry="24.5"
            transform={`rotate(${i * 45} 50 50)`}
          />
        ))}
      </g>
      <circle cx="50" cy="50" r="20" fill="#fff6ce" />
      <g fill="#30253a">
        <ellipse cx="43" cy="47" rx="1.9" ry="2.8" />
        <ellipse cx="57" cy="47" rx="1.9" ry="2.8" />
        <path
          d="M44 55q6 7 12 0"
          stroke="#30253a"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      </g>
    </>
  ),
  brick: <rect width="100" height="100" rx="6" fill="#fff5da" />,
  tile: (
    <>
      <rect width="100" height="100" rx="6" fill="#e6ef6a" />
      <circle className="tile-window" cx="50" cy="50" r="27" fill="#EB9355" />
    </>
  ),
  roof: (
    <path
      d="M0 100 50 0 100 100Z"
      fill="#f67048"
      stroke="#f67048"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  ),
  arch: (
    <path
      d="M0 100V65a50 64 0 0 1 100 0v35H71V65a21 27 0 0 0-42 0v35Z"
      fill="#7351ae"
    />
  ),
  star: (
    <path
      d="M50 5v90M5 50h90M18 18l64 64M18 82l64-64"
      stroke="#362744"
      strokeWidth="11"
      strokeLinecap="round"
    />
  ),
  glint: (
    <path
      d="M50 0Q55 44 100 50Q55 56 50 100Q45 56 0 50Q45 44 50 0"
      fill="#fff9e2"
    />
  ),
  train: (
    <g>
      <path d="M346 152V98h36v54" fill="#344641" />
      <rect x="338" y="91" width="51" height="17" rx="6" fill="#344641" />
      <path
        d="M368 74q-24-10 0-21t-1-23"
        stroke="#fff5da"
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
    alt: "A flower growing beside a tower of blocks",
    line: "A little care.",
    bold: "A world of possibility.",
  },
  {
    key: "build",
    label: "Build",
    alt: "The blocks form a house with a violet doorway",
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
          <svg className="flight-path" viewBox="0 0 440 272">
            <path d="M8 175C40 37 218 176 242 88S122 103 247 66Q340 42 408 123" />
          </svg>
        )
      )}
      {Object.entries(pieces).map(([name, drawing]) => {
        const point = pose[name];
        if (!point && (scene === "about" || scene === "contact")) return null;
        // Keep the wheels mounted so a mid-animation direction change reverses smoothly.
        const [x, y, width, angle = 0, height = width] = point || [220, 205, 0];
        return (
          <span
            key={name}
            className={`paper-piece piece-${name}`}
            style={{
              "--piece-name": `paper-${name}`,
              "--pose": `translate(${x - 50}%, ${y - 50}%) rotate(${angle}deg) scale(${width / 100}, ${height / 100})`,
            }}
          >
            <svg
              viewBox={name === "train" ? "0 0 440 272" : "0 0 100 100"}
              preserveAspectRatio="none"
            >
              {drawing}
              {scene === "contact" && name === "brick" && (
                <path
                  d="M1 3 50 53 99 3M2 97l36-56m60 56L62 41"
                  stroke="#c5997e"
                  strokeWidth="2"
                  fill="none"
                />
              )}
            </svg>
          </span>
        );
      })}
    </div>
  );
}

export function CuriosityArtwork() {
  const [index, select] = useState(0);
  const scene = scenes[index];
  return (
    <figure className="curiosity-artwork">
      <div className="curiosity-card paper-card" data-scene={scene.key}>
        <div className="artwork-label">
          <span>Care + curiosity</span>
          <span aria-hidden="true">0{index + 1} / 03</span>
        </div>
        <PaperScene scene={scene.key} />
        <div className="paper-copy" aria-live="polite" aria-atomic="true">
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
      <figcaption>
        <span className="note-line" /> Growing as an educator. Staying curious.
      </figcaption>
    </figure>
  );
}
