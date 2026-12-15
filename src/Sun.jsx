// Short quadratic arcs round the tips and valleys of the sun's rays.
function sunburst() {
  const point = (radius, i) => {
    const angle = (i * Math.PI) / 14;
    return [50 + Math.sin(angle) * radius, 50 - Math.cos(angle) * radius]
      .map((n) => n.toFixed(2))
      .join(" ");
  };
  return (
    "M" +
    point(36, -0.27) +
    Array.from({ length: 14 }, (_, i) => {
      const ray = i * 2;
      return ` Q${point(33, ray)} ${point(36, ray + 0.27)} L${point(46, ray + 0.82)} Q${point(50, ray + 1)} ${point(46, ray + 1.18)} L${point(36, ray + 1.73)}`;
    }).join("") +
    "Z"
  );
}
const outline = sunburst();

export function Sun() {
  return (
    <svg aria-hidden="true" viewBox="0 0 100 100" fill="#191915">
      <path fill="#ffcf36" stroke="#191915" strokeWidth="1.65" d={outline} />
      <g className="sun-eyes">
        <ellipse cx="41" cy="45" rx="2.85" ry="6.25" />
        <ellipse cx="59" cy="45" rx="2.85" ry="6.25" />
      </g>
      <g fill="#ff8759">
        <ellipse cx="31" cy="55" rx="5.8" ry="3.9" />
        <ellipse cx="69" cy="55" rx="5.8" ry="3.9" />
      </g>
      <path
        d="M36 55c4 15 24 15 28 0M34 56l3-2M63 54l3 2"
        fill="none"
        stroke="#191915"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
