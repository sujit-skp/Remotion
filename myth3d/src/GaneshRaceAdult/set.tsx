import React from "react";
import { random } from "remotion";
import { ramp } from "../GaneshRace/theme";

// Gradients and filters for the dusk version
export const AdultDefs: React.FC = () => (
  <defs>
    <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0c0d2b" />
      <stop offset="0.35" stopColor="#2b1850" />
      <stop offset="0.6" stopColor="#8a3663" />
      <stop offset="0.8" stopColor="#f07b4f" />
      <stop offset="1" stopColor="#ffc27a" />
    </linearGradient>
    <linearGradient id="nightVeil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#05061a" stopOpacity="1" />
      <stop offset="0.7" stopColor="#05061a" stopOpacity="0.4" />
      <stop offset="1" stopColor="#05061a" stopOpacity="0" />
    </linearGradient>
    <linearGradient id="duskGround" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6a3a5e" />
      <stop offset="0.35" stopColor="#4a2848" />
      <stop offset="1" stopColor="#2c1832" />
    </linearGradient>
    <radialGradient id="sunDisc">
      <stop offset="0" stopColor="#fff4d6" />
      <stop offset="0.7" stopColor="#ffd58a" />
      <stop offset="1" stopColor="#ffb25e" />
    </radialGradient>
    <radialGradient id="sunHalo">
      <stop offset="0.3" stopColor="#ffb86b" stopOpacity="0.55" />
      <stop offset="1" stopColor="#ff7a50" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="holyGlow">
      <stop offset="0" stopColor="#fff2c8" stopOpacity="0.95" />
      <stop offset="0.45" stopColor="#ffcf7a" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ffb25e" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.75">
      <stop offset="0.55" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.4" />
    </radialGradient>
    {/* Backlit: true colours, dimmed and warmed by the sunset, with a golden rim of light (the sun is behind everyone) */}
    <filter id="silh" x="-25%" y="-25%" width="150%" height="150%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="2" result="d" />
      <feGaussianBlur in="d" stdDeviation="3.5" result="b" />
      <feFlood floodColor="#ffc47a" floodOpacity="0.95" />
      <feComposite in2="b" operator="in" result="rim" />
      <feColorMatrix in="SourceGraphic" type="matrix" values="0.72 0.1 0 0 0.04  0.05 0.6 0.05 0 0.02  0.04 0.05 0.64 0 0.05  0 0 0 1 0" result="sil" />
      <feMerge>
        <feMergeNode in="rim" />
        <feMergeNode in="sil" />
      </feMerge>
    </filter>
    <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="6" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="blur14">
      <feGaussianBlur stdDeviation="14" />
    </filter>
  </defs>
);

const STARS = new Array(140).fill(true).map((_, i) => ({
  x: random(`sx${i}`) * 2400 - 240,
  y: random(`sy${i}`) * 620 - 60,
  r: 1 + random(`sr${i}`) * 2.2,
  ph: random(`sp${i}`) * 6,
}));

export const Stars: React.FC<{ readonly t: number }> = ({ t }) => {
  const vis = 0.2 + 0.8 * ramp(t, 9, 27);
  return (
    <g>
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff6e6" opacity={vis * (1 - s.y / 700) * (0.55 + 0.45 * Math.sin(t * 2.4 + s.ph))} />
      ))}
    </g>
  );
};

// Huge low sun behind Kailash and the family
export const SunDisc: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`translate(960 ${590 + t * 1.6})`}>
    <circle r={720} fill="url(#sunHalo)" />
    <circle r={300} fill="url(#sunDisc)" />
  </g>
);

const ridge = (pts: [number, number][], base: number) => `M${pts[0][0]} ${base} ` + pts.map(([x, y]) => `L${x} ${y}`).join(" ") + ` L${pts[pts.length - 1][0]} ${base}Z`;

const FAR: [number, number][] = [
  [-300, 560],
  [-120, 470],
  [60, 540],
  [260, 430],
  [420, 520],
  [560, 480],
  [700, 560],
  [1220, 560],
  [1360, 470],
  [1520, 540],
  [1700, 420],
  [1880, 520],
  [2060, 450],
  [2240, 540],
];

export const FarRidge: React.FC = () => <path d={ridge(FAR, 800)} fill="#8a4474" opacity={0.85} />;

// Mount Kailash as a dark pyramid, lit along its left edge by the sun
export const KailashSil: React.FC = () => (
  <g>
    <path d="M430 800 L950 205 Q960 196 970 205 L1490 800Z" fill="#5a3068" />
    <path d="M960 200 L760 430 Q860 400 900 440 Q950 395 1010 430 Q1070 400 1150 430 Z" fill="#7a4b86" />
    <path d="M430 800 L950 205" stroke="#ffb38a" strokeWidth={3} opacity={0.55} />
    <path d="M960 200 L960 800" stroke="#2c1438" strokeWidth={2} opacity={0.6} />
  </g>
);

export const MidRidge: React.FC = () => (
  <path d="M-500 740 C-100 660 300 690 620 720 C900 745 1150 670 1500 700 C1800 725 2100 680 2450 715 L2450 950 L-500 950Z" fill="#4a2a57" />
);

export const Mist: React.FC<{ readonly t: number }> = ({ t }) => (
  <g filter="url(#blur14)" opacity={0.35}>
    <ellipse cx={400 + t * 8} cy={715} rx={620} ry={24} fill="#ff9e8a" />
    <ellipse cx={1500 - t * 6} cy={735} rx={700} ry={20} fill="#f7a58c" />
  </g>
);

export const Ground: React.FC = () => (
  <g>
    <path d="M-500 708 C0 698 500 716 960 704 C1400 694 1900 712 2450 706 L2450 1500 L-500 1500Z" fill="url(#duskGround)" />
    <path d="M-500 708 C0 698 500 716 960 704 C1400 694 1900 712 2450 706" stroke="#ff9f6e" strokeWidth={3} opacity={0.45} fill="none" />
  </g>
);

// A thin map of the cosmos: rings, turning planets and a ring of ticks. Centred on (0,0), outer radius 500.
const RINGS = [110, 185, 270, 370, 480];
export const Cosmos: React.FC<{ readonly t: number; readonly opacity: number }> = ({ t, opacity }) =>
  opacity <= 0.01 ? null : (
    <g opacity={opacity} stroke="#ffe2b0" fill="none">
      <g transform={`rotate(${t * 3})`}>
        {new Array(72).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 5})`} d={`M0 -500 L0 ${i % 6 === 0 ? -522 : -510}`} strokeWidth={2} opacity={0.6} />
        ))}
        {new Array(12).fill(true).map((_, i) => (
          <path key={`s${i}`} transform={`rotate(${i * 30})`} d="M0 -120 L0 -480" strokeWidth={1} opacity={0.18} />
        ))}
      </g>
      {RINGS.map((r, i) => {
        const a = t * (0.9 / (i + 1)) + i * 1.7;
        return (
          <g key={r}>
            <circle r={r} strokeWidth={i === 4 ? 2.5 : 1.6} opacity={0.5} strokeDasharray={i % 2 ? "6 10" : undefined} />
            <circle cx={Math.cos(a) * r} cy={Math.sin(a) * r} r={6 + i * 1.5} fill="#ffe2b0" stroke="none" opacity={0.9} />
          </g>
        );
      })}
      <circle r={40} fill="#ffe2b0" stroke="none" opacity={0.12} />
    </g>
  );
