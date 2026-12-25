import { cast, type CharacterName } from "./cast";
import { Person } from "./person";

const people: { name: CharacterName; x: number; y: number; scale: number }[] = [
  { name: "bigBrother", x: 320, y: 412, scale: 1.12 },
  { name: "father", x: 172, y: 440, scale: 1.1 },
  { name: "mother", x: 468, y: 440, scale: 1.1 },
  { name: "girl", x: 238, y: 500, scale: 0.84 },
  { name: "boy", x: 402, y: 500, scale: 0.84 },
];

const stars = [
  [176, 178, 7],
  [252, 118, 5],
  [392, 128, 7],
  [474, 190, 6],
  [214, 150, 3],
  [452, 158, 3],
];

export function FamilyScene({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="50 -16 540 556"
      role="img"
      aria-label={label}
      className={className}
    >
      <defs>
        <linearGradient id="arch-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f5a61" />
          <stop offset="1" stopColor="#2b9a90" />
        </linearGradient>
        <clipPath id="arch-clip">
          <path d="M84 540V262C84 158 214 118 320 14C426 118 556 158 556 262V540Z" />
        </clipPath>
      </defs>
      <path
        d="M62 540V262C62 142 206 108 320 -14C434 108 578 142 578 262V540Z"
        fill="#ffc24b"
      />
      <g clipPath="url(#arch-clip)">
        <rect width="640" height="540" fill="url(#arch-sky)" />
        <path d="M0 540V398Q160 330 320 392T640 376V540Z" fill="#167069" />
        {stars.map(([x, y, r]) => (
          <path
            key={`${x}-${y}`}
            d={`M${x} ${y - r * 2}Q${x} ${y} ${x + r * 2} ${y}Q${x} ${y} ${x} ${y + r * 2}Q${x} ${y} ${x - r * 2} ${y}Q${x} ${y} ${x} ${y - r * 2}Z`}
            fill="#fff1cf"
          />
        ))}
        <path
          d="M344 62A30 30 0 1 0 344 116A24 24 0 1 1 344 62Z"
          fill="#fff1cf"
        />
        {people.map(({ name, x, y, scale }) => (
          <g key={name} transform={`translate(${x} ${y + 20}) scale(${scale})`}>
            <Person look={cast[name]} />
          </g>
        ))}
        <OpenBook />
      </g>
    </svg>
  );
}

function OpenBook() {
  return (
    <g transform="translate(320 520)">
      <path
        d="M-150 20L-128 -70Q-62 -94 0 -62Q62 -94 128 -70L150 20Z"
        fill="#a85a2c"
      />
      <path d="M-134 8L-114 -76Q-54 -96 0 -66V20Z" fill="#fffaf0" />
      <path d="M134 8L114 -76Q54 -96 0 -66V20Z" fill="#f1e6cf" />
      {[-54, -38, -22].map((y) => (
        <g
          key={y}
          fill="none"
          stroke="#1c7f7a"
          strokeWidth="5"
          strokeLinecap="round"
        >
          <path d={`M-98 ${y - 2}Q-56 ${y - 16} -18 ${y + 4}`} />
          <path d={`M98 ${y - 2}Q56 ${y - 16} 18 ${y + 4}`} />
        </g>
      ))}
    </g>
  );
}
