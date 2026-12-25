import type { Zone } from "@/content/alphabet/letters";

/** Où poser le repère sur le dessin, en coordonnées du viewBox. */
const spots: Record<Zone, [x: number, y: number]> = {
  lips: [52, 163],
  betweenTeeth: [80, 164],
  tongueTeeth: [90, 172],
  tongueTip: [98, 143],
  tongueSide: [128, 146],
  tongueMiddle: [152, 124],
  tongueBack: [196, 130],
  topThroat: [226, 172],
  midThroat: [230, 214],
  deepThroat: [234, 258],
};

/** Un visage de profil, sans yeux, ouvert pour montrer la langue et la gorge. */
export function MouthDiagram({
  zone,
  label,
  className,
}: {
  zone: Zone;
  label: string;
  className?: string;
}) {
  const [x, y] = spots[zone];

  return (
    <svg
      viewBox="0 0 320 300"
      role="img"
      aria-label={label}
      className={className}
    >
      <path
        d="M112 6C186 -10 300 10 304 118C306 176 282 206 284 300H150C150 280 146 266 128 262C96 258 66 262 62 236C60 224 66 216 62 206C58 196 46 194 48 182C50 174 56 170 56 164C54 158 42 156 44 146C46 136 58 134 56 124C52 114 26 114 24 102C24 92 54 66 58 44C62 24 82 12 112 6Z"
        fill="#c98f65"
      />
      <path
        d="M60 156C74 152 78 138 92 128C120 104 176 98 206 122C228 138 242 160 246 196C250 232 254 262 254 300H214C214 268 212 246 200 232C180 214 130 214 92 206C80 200 76 178 60 172Z"
        fill="#7c2d34"
      />
      <path
        d="M212 300C214 262 210 244 214 222C218 190 220 152 194 140C168 128 138 134 118 148C104 158 94 164 90 176C88 192 104 204 132 208C166 212 190 222 196 244C200 262 200 280 200 300Z"
        fill="#ef8a7a"
      />
      <path
        d="M206 122C218 128 222 142 219 156C214 154 208 146 200 138Z"
        fill="#e06f62"
      />
      <path d="M72 132H88L84 156Q80 160 76 156Z" fill="#fff" />
      <path d="M74 200H89L86 178Q82 174 78 178Z" fill="#fff" />
      <circle cx={x} cy={y} r="19" fill="#ffc24b" opacity=".45" />
      <circle
        cx={x}
        cy={y}
        r="10"
        fill="#ffc24b"
        stroke="#10264a"
        strokeWidth="4"
      />
    </svg>
  );
}
