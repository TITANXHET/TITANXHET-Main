// The sun's face is a shared piece. Its walking pose folds away as the
// same sun moves into the house, train or a new page.
function Shoe({ transform }) {
  return (
    <g transform={transform} strokeWidth="2.6">
      <path fill="#fffdf3" d="M12 0h22l-1 21-24-2Z" />
      <path d="M12 6h21m-22 5h22" stroke="#fc603d" strokeWidth="2" />
      <path
        fill="#365bf3"
        d="M8 15q9 6 24 4l2-4q4-2 9 4l8 11q33-4 31 22H3q-5-12 5-37Z"
      />
      <path fill="#fffdf3" d="M56 30q29-2 26 22H59q2-12-3-22Z" />
      <path
        d="m40 27 7-4m-2 9 7-4m-1 9 6-4"
        stroke="#fffdf3"
        strokeWidth="3.2"
      />
      <path fill="#fffdf3" d="M1 47q33 4 81-1 5 6 0 10-38 5-81 0-3-4 0-9Z" />
      <circle cx="20" cy="33" r="8" fill="#fffdf3" strokeWidth="1.7" />
      <path
        d="m20 27 1.5 4 4.5.5-3.5 3 1 4-3.5-2-3.5 2 1-4-3.5-3 4.5-.5Z"
        stroke="none"
      />
    </g>
  );
}

export function SunWalk() {
  return (
    <svg
      className="sun-walk"
      viewBox="0 0 440 345"
      stroke="#191915"
      fill="#191915"
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="212" cy="323" rx="127" ry="6" stroke="none" />
      <g fill="none" strokeWidth="11">
        <path d="M199 189Q197 259 139 268M235 185Q244 211 268 268" />
        <path
          d="M153 153Q98 207 83 134M285 137Q375 135 338 190"
          strokeWidth="8.5"
        />
      </g>
      <Shoe transform="translate(134 250) rotate(38) scale(.92 .92) translate(-21 -1)" />
      <Shoe transform="translate(265 260) rotate(-22) translate(-21 -1)" />
      <g className="wave-hand" fill="#fffdf3">
        <path d="M70 134c-10-5-14-15-11-26l-12-24c-4-10 6-15 12-7l13 19-3-26c-1-12 12-12 14-2l5 28c16 0 18 13 14 24q-3 9-11 12Z" />
        <path d="M60 109c0-8 8-12 12-7l7 11c3 6-3 10-8 6l-5-5M72 102q4-9 10-2l4 6" />
        <path d="M100 117c3-8 1-16-3-19q-6-4-16 1c-7 5-2 12 6 10-8 4-8 10-7 13" />
        <path d="M66 132q11-6 28-6 6 2 3 9-12 0-26 6-6-1-5-9Z" />
      </g>
      <g transform="rotate(14 305 188)">
        <path fill="#ff6945" d="M265 151h70v89h-70q-8 0-8-8v-72q0-9 8-9Z" />
        <path fill="#fffdf3" d="M265 151h70l-8 9h-62q-8 0-8-4 0-5 8-5Z" />
        <path fill="#ff6945" d="M266 160h69v80h-69Z" />
        <path
          d="M295 171v23m-12-12h24m-20-8 16 16m0-16-16 16"
          stroke="#fffdf3"
          strokeWidth="4"
        />
        <path
          fill="#fffdf3"
          d="M332 185c8-4 16 1 17 10 3 16-6 29-24 29l-20-1c-9-1-9-11-1-12-11 0-10-12-1-12-6-1-7-9 0-11l20-1c-5-8-1-14 5-12q5 2 4 10Z"
        />
        <path d="M303 199h13m-12 12h12" />
      </g>
    </svg>
  );
}
