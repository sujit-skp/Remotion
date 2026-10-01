import React from "react";
import { loadFont as loadYatra } from "@remotion/google-fonts/YatraOne";
import { loadFont as loadTiro } from "@remotion/google-fonts/TiroDevanagariHindi";
import { AbsoluteFill, Easing, Html5Audio, Sequence, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { KAILASH, KAILASH_SHADE, KAILASH_SNOW, Mandala, Trishul, ridgePath } from "./parts";
import { MahadevColor } from "./MahadevColor";

// 30 s sample made only of code-drawn SVG: night sky, Kailash parallax, a self-drawing
// Shri Yantra, Mahadev in dhyana, trishul, embers, marigold petals and a gold title.

const TITLE_FONT = loadYatra("normal", { weights: ["400"], subsets: ["devanagari"] }).fontFamily;
const TEXT_FONT = loadTiro("normal", { weights: ["400"], subsets: ["devanagari"] }).fontFamily;

export const VECTOR_SAMPLE_DURATION = 900;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const r = (f: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing: Easing.inOut(Easing.cubic) });

// One continuous camera: starts on the moon, widens, pushes into Mahadev, pulls back for the title
const CAM = [
  { f: 0, s: 1.45, x: 1250, y: 330 },
  { f: 210, s: 1.0, x: 960, y: 540 },
  { f: 270, s: 1.0, x: 960, y: 540 },
  { f: 480, s: 1.7, x: 960, y: 330 },
  { f: 590, s: 3.4, x: 960, y: 300 },
  { f: 660, s: 3.55, x: 960, y: 302 },
  { f: 810, s: 1.0, x: 960, y: 540 },
  { f: 900, s: 1.04, x: 960, y: 534 },
];
const camAt = (f: number) => {
  const i = Math.max(0, CAM.findIndex((k, j) => j < CAM.length - 1 && f < CAM[j + 1].f));
  const a = CAM[i];
  const b = CAM[Math.min(i + 1, CAM.length - 1)];
  const t = r(f, a.f, b.f);
  return { s: a.s + (b.s - a.s) * t, x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
};

const STARS = Array.from({ length: 170 }, (_, i) => ({
  x: -300 + random(`sx${i}`) * 2520,
  y: -250 + random(`sy${i}`) * 900,
  r: 0.6 + random(`sr${i}`) ** 3 * 2.4,
  sp: 0.05 + random(`sp${i}`) * 0.12,
  ph: random(`ph${i}`) * 6.28,
}));

const FAR = ridgePath("far", 600, 70, 36);
const MID = ridgePath("mid", 735, 55, 44);
const NEAR = ridgePath("near", 880, 45, 30);
const FORE = ridgePath("fore", 1010, 38, 24);

const SFX: readonly [number, string][] = [
  [0, "tunnel-wind"], [50, "whoosh-soft"], [120, "whoosh-soft"], [200, "tunnel-wind"], [270, "heavenly-shimmer"],
  [330, "heavenly-shimmer1"], [390, "tension-riser"], [460, "boom"], [600, "ding"], [560, "heavenly-shimmer2"],
  [620, "tunnel-wind"], [660, "whoosh-soft"], [690, "ding"], [720, "heavenly-shimmer1"], [750, "heavenly-shimmer"],
  [800, "ding"], [860, "whoosh-soft"],
];

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#4a6cc4" />
      <stop offset="0.4" stopColor="#8a9be0" />
      <stop offset="0.7" stopColor="#e4a9c8" />
      <stop offset="1" stopColor="#ffd2a0" />
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#fff1b8" />
      <stop offset="0.5" stopColor="#f2b945" />
      <stop offset="1" stopColor="#c98a1e" />
    </linearGradient>
    <linearGradient id="goldText" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#fff6cf" />
      <stop offset="0.55" stopColor="#f6c04e" />
      <stop offset="1" stopColor="#b8741a" />
    </linearGradient>
    <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ffffff" />
      <stop offset="1" stopColor="#9aa6d8" />
    </linearGradient>
    <linearGradient id="kailash" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#7e79cf" />
      <stop offset="0.5" stopColor="#56509f" />
      <stop offset="1" stopColor="#35306e" />
    </linearGradient>
    <radialGradient id="halo">
      <stop offset="0" stopColor="#ffe6a0" stopOpacity="0.95" />
      <stop offset="0.35" stopColor="#f5a742" stopOpacity="0.45" />
      <stop offset="1" stopColor="#f5a742" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="moonGlow">
      <stop offset="0" stopColor="#dfe6ff" stopOpacity="0.5" />
      <stop offset="1" stopColor="#dfe6ff" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="ray" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="scale(950)">
      <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="vignette">
      <stop offset="0.55" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity="0.3" />
    </radialGradient>
    <linearGradient id="bottomShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity="0" />
      <stop offset="1" stopColor="#0b0826" stopOpacity="0.6" />
    </linearGradient>
    <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="5" result="b" />
      <feMerge>
        <feMergeNode in="b" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="rim" x="-30%" y="-30%" width="160%" height="160%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="d" />
      <feFlood floodColor="#ffd27a" />
      <feComposite in2="d" operator="in" result="o" />
      <feGaussianBlur in="o" stdDeviation="4" result="g" />
      <feMerge>
        <feMergeNode in="g" />
        <feMergeNode in="o" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="mist" x="-20%" y="-100%" width="140%" height="300%">
      <feGaussianBlur stdDeviation="28" />
    </filter>
    <filter id="textGlow" x="-20%" y="-50%" width="140%" height="200%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="b" />
      <feFlood floodColor="#ff9a2a" floodOpacity="0.7" />
      <feComposite in2="b" operator="in" result="g" />
      <feMerge>
        <feMergeNode in="g" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

export const VectorSample: React.FC = () => {
  const f = useCurrentFrame();
  const cam = camAt(f);
  // parallax: depth 1 = Kailash plane; smaller = farther
  const par = (depth: number, rise = 0) => `translate(${(cam.x - 960) * (1 - depth)},${(cam.y - 540) * (1 - depth) * 0.6 + rise})`;
  const rise = (a: number, b: number, dist: number) => r(f, a, b, dist, 0);

  const halo = r(f, 240, 440) * (0.85 + 0.15 * Math.sin(f * 0.07));
  const shiva = r(f, 390, 470);
  const embersOn = r(f, 300, 380);

  return (
    <AbsoluteFill style={{ backgroundColor: "#4a6cc4" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <Defs />
        <g transform={`translate(960,540) scale(${cam.s}) translate(${-cam.x},${-cam.y})`}>
          <rect x={-600} y={-500} width={3120} height={2100} fill="url(#sky)" />

          <g transform={par(0.15)}>
            {STARS.map((s, i) => (
              <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" opacity={(0.35 + 0.65 * Math.abs(Math.sin(f * s.sp + s.ph))) * r(f, 0, 40)} />
            ))}
          </g>

          <g transform={par(0.25)} opacity={r(f, 15, 70)}>
            <circle cx={1500} cy={200} r={210} fill="url(#moonGlow)" />
            <path d="M1455,140 A78,78 0 1,0 1560,250 A62,62 0 1,1 1455,140 Z" fill="#f4f1ff" filter="url(#goldGlow)" />
          </g>

          {/* divine light behind the peak */}
          <g transform="translate(960,290)" opacity={halo}>
            <circle r={620} fill="url(#halo)" />
            <g transform={`rotate(${f * 0.05})`} opacity={r(f, 470, 560) * 0.22}>
              {Array.from({ length: 28 }, (_, i) => (
                <path key={i} d="M0,0 L-26,-950 L26,-950 Z" fill="url(#ray)" transform={`rotate(${i * (360 / 28)})`} />
              ))}
            </g>
          </g>

          <g transform="translate(960,290) scale(0.8)">
            <Mandala f={f} />
          </g>

          <path d={FAR} transform={par(0.6, rise(60, 190, 380))} fill="#8e82c9" opacity={0.95} />

          <g transform={par(1, rise(75, 205, 460))}>
            <path d={KAILASH} fill="url(#kailash)" />
            <path d={KAILASH_SHADE} fill="#1b1650" opacity={0.25} />
            <path d={KAILASH_SNOW} fill="url(#snow)" opacity={0.92} />
            <g transform={`translate(960,482) translate(0,${(1 - shiva) * 30})`} opacity={shiva}>
              <g transform="translate(172,0)">
                <Trishul p={r(f, 450, 540)} fill={r(f, 520, 560)} />
              </g>
              <g filter="url(#rim)">
                <g transform="scale(0.3)">
                  <MahadevColor eye={r(f, 600, 625)} pulse={r(f, 600, 670)} breathe={Math.sin(f * 0.06)} />
                </g>
              </g>
            </g>
          </g>

          {/* drifting mist */}
          <g filter="url(#mist)" opacity={r(f, 150, 260) * 0.55}>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse
                key={i}
                cx={((i * 520 + f * (0.6 + i * 0.25)) % 2800) - 440}
                cy={640 + i * 38}
                rx={420}
                ry={34}
                fill="#ffffff"
                opacity={0.25}
              />
            ))}
          </g>

          <path d={MID} transform={par(1.1, rise(90, 215, 520))} fill="#4a4390" />
          <path d={NEAR} transform={par(1.25, rise(100, 225, 600))} fill="#342e70" />
          <path d={FORE} transform={par(1.45, rise(110, 235, 700))} fill="#1f1a4a" />
        </g>

        {/* rising embers (screen space) */}
        <g opacity={embersOn}>
          {Array.from({ length: 70 }, (_, i) => {
            const sp = 0.8 + random(`es${i}`) * 1.6;
            const y = 1120 - ((f * sp + random(`eo${i}`) * 1300) % 1300);
            const x = random(`ex${i}`) * 1920 + Math.sin(f * 0.03 + i) * 24;
            const tw = 0.5 + 0.5 * Math.sin(f * 0.2 + i * 1.7);
            return <circle key={i} cx={x} cy={y} r={1.4 + random(`er${i}`) * 2.6} fill="#ffc15a" opacity={0.35 + tw * 0.5} filter="url(#goldGlow)" />;
          })}
        </g>

        {/* marigold petals falling for the finale */}
        <g opacity={r(f, 650, 700)}>
          {Array.from({ length: 34 }, (_, i) => {
            const start = 650 + random(`ps${i}`) * 170;
            const t = f - start;
            if (t < 0) return null;
            const x = random(`px${i}`) * 1920 + Math.sin(t * 0.04 + i) * 60;
            const y = -40 + t * (2.4 + random(`pv${i}`) * 1.8);
            const col = i % 3 === 0 ? "#ff5a1f" : "#ffa21a";
            return (
              <path
                key={i}
                d="M0,-11 C8,-6 8,6 0,11 C-8,6 -8,-6 0,-11 Z"
                fill={col}
                transform={`translate(${x},${y}) rotate(${t * (3 + i % 4)}) scale(${1 + (i % 3) * 0.35}, ${0.6 + 0.4 * Math.sin(t * 0.15 + i)})`}
              />
            );
          })}
        </g>

        <rect width={1920} height={1080} fill="url(#vignette)" />
        <rect y={640} width={1920} height={440} fill="url(#bottomShade)" opacity={r(f, 660, 740)} />

        {/* title */}
        <g filter="url(#textGlow)">
          <text x={960} y={935} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={132} fill="url(#goldText)" stroke="#5a2a05" strokeWidth={2}>
            {["ॐ", "नमः", "शिवाय"].map((w, i) => {
              const o = r(f, 690 + i * 30, 715 + i * 30);
              return (
                <tspan key={w} fillOpacity={o} strokeOpacity={o} dx={i === 0 ? 0 : 34}>
                  {w}
                </tspan>
              );
            })}
          </text>
        </g>
        <text
          x={960}
          y={1012}
          textAnchor="middle"
          fontFamily={TEXT_FONT}
          fontSize={46}
          fill="#f3dca0"
          letterSpacing={4}
          opacity={r(f, 800, 840)}
          transform={`translate(0,${r(f, 800, 840, 16, 0)})`}
        >
          — हर हर महादेव —
        </text>

        <rect width={1920} height={1080} fill="#000" opacity={Math.max(r(f, 0, 30, 1, 0), r(f, 870, 899))} />
      </svg>

      {SFX.map(([at, name]) => (
        <Sequence key={`${at}${name}`} from={at} layout="none">
          <Html5Audio src={staticFile(`vec/${name}.mp3`)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
