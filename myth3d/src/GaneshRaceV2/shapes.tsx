import React from "react";
import { C, OUT, Pt, ink } from "./theme";

// A rounded limb along 2 or 3 points (3 = quadratic curve), drawn as an outline stroke under a colour stroke
export const Limb: React.FC<{
  readonly pts: Pt[];
  readonly w: number;
  readonly color: string;
  readonly o?: number;
}> = ({ pts, w, color, o = 5 }) => {
  const [a, b, c] = pts;
  const d = c
    ? `M${a[0]} ${a[1]} Q${b[0]} ${b[1]} ${c[0]} ${c[1]}`
    : `M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  return (
    <>
      <path
        d={d}
        stroke={ink(color)}
        strokeWidth={w + o * 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={d}
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  );
};

// Cartoon eye. open: 1 open → 0 closed line. happy: draws a ^ arc instead. look: pupil offset (-1..1)
export const Eye: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly open?: number;
  readonly look?: Pt;
  readonly happy?: boolean;
  readonly wide?: number;
}> = ({ x, y, r, open = 1, look = [0, 0], happy = false, wide = 0 }) => {
  if (happy) {
    return (
      <path
        d={`M${x - r} ${y + r * 0.2} Q${x} ${y - r * 1.1} ${x + r} ${y + r * 0.2}`}
        stroke={OUT}
        strokeWidth={r * 0.42}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  const ry = r * (1.2 + wide * 0.25) * Math.max(open, 0.08);
  const rx = r * (1 + wide * 0.15);
  if (open < 0.2) {
    return (
      <path
        d={`M${x - r} ${y} Q${x} ${y + r * 0.5} ${x + r} ${y}`}
        stroke={OUT}
        strokeWidth={r * 0.38}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  const px = x + look[0] * r * 0.38;
  const py = y + look[1] * r * 0.4;
  const pr = r * 0.62 * (1 - wide * 0.15);
  return (
    <g>
      <ellipse
        cx={x}
        cy={y}
        rx={rx}
        ry={ry}
        fill={C.white}
        stroke={ink(C.white)}
        strokeWidth={r * 0.28}
      />
      <ellipse
        cx={px}
        cy={py}
        rx={pr}
        ry={Math.min(pr, ry * 0.85)}
        fill={OUT}
      />
      <circle
        cx={px - pr * 0.35}
        cy={py - pr * 0.4}
        r={pr * 0.32}
        fill={C.white}
      />
    </g>
  );
};

export const Sparkle: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly color?: string;
  readonly rot?: number;
  readonly opacity?: number;
}> = ({ x, y, s, color = "#fff6b0", rot = 0, opacity = 1 }) =>
  s <= 0.01 ? null : (
    <path
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      d="M0 -20 Q3 -3 20 0 Q3 3 0 20 Q-3 3 -20 0 Q-3 -3 0 -20Z"
      fill={color}
      opacity={opacity}
    />
  );

export const Heart: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly opacity?: number;
  readonly color?: string;
}> = ({ x, y, s, opacity = 1, color = "#ff4f7b" }) =>
  s <= 0.01 ? null : (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 12 C-26 -6 -18 -26 0 -14 C18 -26 26 -6 0 12Z"
      fill={color}
      stroke={ink(color)}
      strokeWidth={3.5}
      strokeLinejoin="round"
      opacity={opacity}
    />
  );

// The magic mango, centred on (0,0), about 90 px tall
export const MangoArt: React.FC<{ readonly glow?: number }> = ({
  glow = 0,
}) => (
  <g>
    {glow > 0 && <circle r={95} fill="url(#mangoGlow)" opacity={glow} />}
    <path
      d="M4 -46 C40 -46 50 -6 36 22 C24 46 -14 52 -32 30 C-50 8 -36 -30 -10 -42 C-4 -45 0 -46 4 -46Z"
      fill="url(#mangoFill)"
      stroke={ink("url(#mangoFill)")}
      strokeWidth={5}
    />
    <path
      d="M-18 -28 C-28 -16 -30 0 -24 10"
      stroke="#fff4c2"
      strokeWidth={7}
      strokeLinecap="round"
      fill="none"
      opacity={0.8}
    />
    <path
      d="M4 -46 C4 -54 6 -58 10 -62"
      stroke="#6b4423"
      strokeWidth={5}
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M8 -58 C22 -76 46 -70 50 -60 C36 -50 20 -52 8 -58Z"
      fill="#4caf50"
      stroke={ink("#4caf50")}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path
      d="M12 -58 C24 -62 36 -62 46 -60"
      stroke="#2e7d32"
      strokeWidth={2.5}
      fill="none"
    />
  </g>
);

// Gradients shared by the whole picture
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#62b8f7" />
      <stop offset="0.55" stopColor="#aee0ff" />
      <stop offset="1" stopColor="#fff0d2" />
    </linearGradient>
    <radialGradient id="sunGlow">
      <stop offset="0" stopColor="#fff7c2" stopOpacity="0.9" />
      <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#8edb5f" />
      <stop offset="1" stopColor="#4fae3a" />
    </linearGradient>
    <linearGradient id="hillA" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#b3e57f" />
      <stop offset="1" stopColor="#8fd16a" />
    </linearGradient>
    <linearGradient id="kailash" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#9aa6ea" />
      <stop offset="0.5" stopColor="#8894de" />
      <stop offset="0.5" stopColor="#7481cf" />
      <stop offset="1" stopColor="#6c78c6" />
    </linearGradient>
    <radialGradient id="mangoFill" cx="0.35" cy="0.3" r="0.8">
      <stop offset="0" stopColor="#ffe066" />
      <stop offset="0.6" stopColor="#ffb52e" />
      <stop offset="1" stopColor="#f47c20" />
    </radialGradient>
    <radialGradient id="mangoGlow">
      <stop offset="0" stopColor="#fff3a3" stopOpacity="0.95" />
      <stop offset="0.5" stopColor="#ffd84d" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ffd84d" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="aura">
      <stop offset="0" stopColor="#fff3b0" stopOpacity="0.85" />
      <stop offset="0.7" stopColor="#ffe07a" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ffe07a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="bulb" cx="0.4" cy="0.35">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="0.5" stopColor="#fff38a" />
      <stop offset="1" stopColor="#ffd23f" />
    </radialGradient>
    <radialGradient id="earth" cx="0.35" cy="0.3">
      <stop offset="0" stopColor="#7fd3ff" />
      <stop offset="1" stopColor="#2f7fd8" />
    </radialGradient>
  </defs>
);
