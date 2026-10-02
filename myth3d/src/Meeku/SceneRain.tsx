import React from "react";
import { random } from "remotion";
import { Cam, Cloud, Hearts, KID_FONT, Rain, back, camAt, lin, r, talkAt, walkPhase } from "./kit";
import type { Key } from "./kit";
import { Kitten } from "./Kitten";
import { Riya } from "./Riya";

// Scene 1 (0 - 31.4 s): rainy balcony. Kitten shivers by the railing, Riya steps out of the door,
// picks it up, wraps it in a towel, names it, and Mum calls them in.

const KIT = { x: 520, y: 900, s: 0.62 };
const RIYA_Y = 985;
const RIYA_S = 0.92;

const CAM: readonly Key[] = [
  { t: 0, s: 1.5, x: 960, y: 250 },
  { t: 3.6, s: 1, x: 960, y: 540 },
  { t: 5.2, s: 1, x: 960, y: 540 },
  { t: 8.2, s: 1.9, x: 540, y: 760 },
  { t: 9.6, s: 1.9, x: 540, y: 760 },
  { t: 11.0, s: 1.12, x: 880, y: 560 },
  { t: 16.2, s: 1.12, x: 860, y: 560 },
  { t: 17.1, s: 2.0, x: 520, y: 780 },
  { t: 18.3, s: 2.0, x: 520, y: 760 },
  { t: 19.2, s: 1.45, x: 1080, y: 520 },
  { t: 21.6, s: 1.45, x: 1080, y: 520 },
  { t: 23.2, s: 1.9, x: 1120, y: 470 },
  { t: 26.6, s: 1.9, x: 1120, y: 470 },
  { t: 27.9, s: 1.15, x: 1260, y: 560 },
  { t: 31.4, s: 1.2, x: 1340, y: 560 },
];

const BUILDINGS = Array.from({ length: 14 }, (_, i) => ({
  x: -500 + i * 230 + random(`bx${i}`) * 60,
  w: 150 + random(`bw${i}`) * 110,
  h: 260 + random(`bh${i}`) * 330,
  near: i % 2 === 0,
}));

const Building: React.FC<{ readonly x: number; readonly w: number; readonly h: number; readonly near: boolean }> = ({ x, w, h, near }) => (
  <g>
    <rect x={x} y={700 - h} width={w} height={h + 200} fill={near ? "#c9e2ea" : "#b5d4df"} />
    {Array.from({ length: Math.floor(h / 70) }, (_, j) => (
      <rect key={j} x={x + 18} y={700 - h + 30 + j * 70} width={w - 36} height={26} rx={4} fill={near ? "#e2f1f5" : "#cde4ec"} />
    ))}
  </g>
);

const Arm: React.FC<{ readonly hx: number; readonly hy: number; readonly dx: number }> = ({ hx, hy, dx }) => (
  <g strokeLinecap="round">
    <line x1={hx + dx} y1={hy - 420} x2={hx} y2={hy} stroke="#43262a" strokeWidth={36} />
    <line x1={hx + dx} y1={hy - 420} x2={hx} y2={hy} stroke="#f8caa6" strokeWidth={29} />
    <line x1={hx + dx} y1={hy - 420} x2={hx + dx * 0.7} y2={hy - 300} stroke="#43262a" strokeWidth={50} />
    <line x1={hx + dx} y1={hy - 420} x2={hx + dx * 0.7} y2={hy - 300} stroke="#ff4f8b" strokeWidth={43} />
    <ellipse cx={hx} cy={hy} rx={21} ry={23} fill="#f8caa6" stroke="#43262a" strokeWidth={3.5} />
  </g>
);

const Bundle: React.FC<{ readonly t: number }> = ({ t }) => {
  const wrap = back(t, 19.15, 19.75);
  const wet = 1 - lin(t, 19.6, 21.2, 0, 0.9);
  const meow = t > 25.6 && t < 26.3 ? Math.sin(((t - 25.6) / 0.7) * Math.PI) : 0;
  const mood = t < 20.4 ? "sad" : t > 25.0 && t < 26.6 ? "joy" : "happy";
  return (
    <g>
      <ellipse cx={0} cy={10} rx={78} ry={52} fill="#9aa0a8" />
      <g opacity={wrap}>
        <path d="M-118,-40 C-90,-80 90,-80 118,-40 L112,40 L-112,40 Z" fill="#ec8fb8" stroke="#43262a" strokeWidth={3.5} />
      </g>
      <g transform="translate(0 -58) scale(0.78)">
        <Kitten t={t} pose="held" mood={mood} wet={wet} shiver={wet > 0.5 ? 0.6 : 0} meow={meow} lookY={t < 21 ? -0.6 : 0.2} lookX={t > 21.6 && t < 25 ? 0.3 : 0} tilt={Math.sin(t * 1.4) * 5} />
      </g>
      <g transform={`translate(0 0) scale(${wrap})`}>
        <path d="M-115,-22 C-60,-2 60,-2 115,-22 C122,30 80,78 0,80 C-80,78 -122,30 -115,-22 Z" fill="#f6a8c9" stroke="#43262a" strokeWidth={3.5} />
        <path d="M-80,10 Q-40,24 -10,14 M30,22 Q60,30 90,8" stroke="#e98bb2" strokeWidth={5} fill="none" strokeLinecap="round" />
        <ellipse cx={-26} cy={-10} rx={20} ry={12} fill="#f3f3f4" />
        <ellipse cx={26} cy={-10} rx={20} ry={12} fill="#f3f3f4" />
      </g>
    </g>
  );
};

export const SceneRain: React.FC<{ readonly t: number }> = ({ t }) => {
  const c = camAt(CAM, t);
  const px = (c.x - 960) * 0.35;
  const py = (c.y - 540) * 0.3;

  // Riya: out of the door 9.3-10.9, leans in 13.2, holds the kitten from 16.9, walks to the door 29.9-31.4
  const holding = t >= 16.9;
  const walkIn = t >= 9.3 && t < 10.9;
  const walkOut = t >= 29.9;
  const rx = t < 29.9 ? r(t, 9.3, 10.9, 1700, 1120) : r(t, 29.9, 31.4, 1120, 1640);
  const riyaPhase = walkIn ? walkPhase(t, 9.3, 10.9) : walkPhase(t, 29.9, 31.4);
  const lean = holding ? 0 : -6 * r(t, 13.1, 13.8) * (1 - r(t, 15.8, 16.4));
  const surprise = t > 10.55 && t < 12.2;
  const lookMum = r(t, 26.9, 27.4) * (1 - r(t, 29.6, 30.0));
  const face = surprise ? "surprise" : t > 22.0 && t < 23.4 ? "joy" : "smile";

  // Kitten on the floor: lifted out of frame at 18.05-18.6
  const lift = r(t, 18.05, 18.6, 0, -720);
  const grab = t < 18.05 ? r(t, 17.2, 17.9, -280, 0) : lift;
  const kitMeow = (t > 8.6 && t < 9.3 ? Math.sin(((t - 8.6) / 0.7) * Math.PI) : 0) + (t > 15.5 && t < 16.1 ? Math.sin(((t - 15.5) / 0.6) * Math.PI) * 0.7 : 0);
  const lookUp = r(t, 10.8, 11.4) * 0.9;
  const doorGlow = 0.85 + 0.15 * Math.sin(t * 2);

  return (
    <g>
      <Cam c={c}>
        <defs>
          <linearGradient id="rainSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#6fa7b2" />
            <stop offset="1" stopColor="#a6cfd3" />
          </linearGradient>
          <radialGradient id="doorLight">
            <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x={-600} y={-500} width={3200} height={1700} fill="url(#rainSky)" />
        <g transform={`translate(${px} ${py})`}>
          <Cloud x={260 + t * 6} y={170} s={1.0} />
          <Cloud x={1120 + t * 4} y={110} s={1.3} />
          <Cloud x={700 + t * 5} y={380} s={0.8} />
          <Cloud x={1600 + t * 3} y={300} s={0.9} />
          {BUILDINGS.filter((b) => !b.near).map((b, i) => <Building key={i} {...b} />)}
          <Cloud x={-80 + t * 7} y={520} s={1.2} />
          {BUILDINGS.filter((b) => b.near).map((b, i) => <Building key={i} {...b} h={b.h * 0.7} />)}
        </g>
        {/* balcony floor */}
        <rect x={-600} y={850} width={3200} height={700} fill="#9eaabb" />
        <rect x={-600} y={850} width={3200} height={18} fill="#7f8b9e" />
        {Array.from({ length: 22 }, (_, i) => (
          <line key={i} x1={-600 + i * 150} y1={868} x2={-900 + i * 190} y2={1200} stroke="#8d99ab" strokeWidth={4} />
        ))}
        <line x1={-600} y1={960} x2={2600} y2={960} stroke="#8d99ab" strokeWidth={4} />
        {/* railing */}
        <g>
          {Array.from({ length: 20 }, (_, i) => (
            <rect key={i} x={-480 + i * 100} y={650} width={16} height={205} fill="#8b93a6" />
          ))}
          <rect x={-600} y={636} width={2120} height={22} rx={6} fill="#7a8296" />
          <rect x={-600} y={638} width={2120} height={7} fill="#a9b0c2" />
          <rect x={-600} y={830} width={2120} height={14} fill="#7a8296" />
        </g>
        {/* wall + glowing door */}
        <rect x={1460} y={-500} width={1200} height={1355} fill="#e9d4b6" />
        <rect x={1460} y={-500} width={22} height={1355} fill="#d1b994" />
        <ellipse cx={1710} cy={600} rx={420} ry={360} fill="url(#doorLight)" opacity={0.5 * doorGlow} />
        <rect x={1555} y={360} width={310} height={500} rx={8} fill="#b9773f" />
        <rect x={1577} y={382} width={266} height={478} fill="#ffe39a" opacity={doorGlow} />
        <rect x={1577} y={382} width={60} height={478} fill="#f4a7c8" opacity={0.8} />
        <line x1={1710} y1={382} x2={1710} y2={860} stroke="#b9773f" strokeWidth={10} />
        <path d="M1577,860 L1843,860 L1990,1200 L1430,1200 Z" fill="#ffe39a" opacity={0.22 * doorGlow} />
        <g transform="translate(1930 860)">
          <path d="M-45,0 L45,0 L36,-90 L-36,-90 Z" fill="#d9744f" />
          {[-30, -12, 6, 24].map((a, i) => (
            <path key={i} d={`M0,-88 Q${a},-170 ${a * 1.6},-210`} stroke="#4f9a3a" strokeWidth={14} strokeLinecap="round" fill="none" />
          ))}
        </g>
        {/* puddle + splashes */}
        <ellipse cx={KIT.x} cy={KIT.y + 6} rx={170} ry={22} fill="#8fb4ca" opacity={0.8} />
        {Array.from({ length: 10 }, (_, i) => {
          const p = (t * 1.3 + random(`sp${i}`)) % 1;
          return (
            <ellipse
              key={i}
              cx={-300 + random(`spx${i}`) * 2100}
              cy={880 + random(`spy${i}`) * 250}
              rx={6 + p * 34}
              ry={2 + p * 8}
              fill="none"
              stroke="#d8e6ef"
              strokeWidth={3}
              opacity={1 - p}
            />
          );
        })}
        {/* kitten on the floor */}
        {t < 18.65 ? (
          <g transform={`translate(${KIT.x} ${KIT.y + Math.min(0, lift)}) scale(${KIT.s})`}>
            <Kitten t={t} mood="sad" wet={1} shiver={t < 17.9 ? 1 : 0.3} meow={kitMeow} lookY={-lookUp} lookX={lookUp * 0.8} tilt={lookUp * -10} tail={0.5} />
          </g>
        ) : null}
        {/* Riya's hands reaching down for the pick-up */}
        {t > 17.1 && t < 18.7 ? (
          <g>
            <Arm hx={KIT.x - 62} hy={KIT.y - 70 + grab} dx={260} />
            <Arm hx={KIT.x + 78} hy={KIT.y - 70 + grab} dx={330} />
          </g>
        ) : null}
        {/* Riya */}
        {t >= 9.3 ? (
          <g transform={`translate(${rx} ${RIYA_Y}) scale(${RIYA_S})`}>
            <Riya
              t={t}
              pose={holding ? "hold" : "stand"}
              moving={walkIn || walkOut}
              walk={riyaPhase}
              lean={lean}
              tilt={holding ? lookMum * 8 + Math.sin(t * 1.3) * 2 : lean * 1.6}
              lookX={holding ? lookMum * 1 - (1 - lookMum) * 0.2 : -0.9}
              lookY={holding ? (1 - lookMum) * 0.9 : 0.4 + lean * -0.08}
              face={face}
              talk={talkAt(t, "RIYA")}
              bundle={t >= 18.6 ? <Bundle t={t} /> : null}
            />
          </g>
        ) : null}
        <Hearts t={t} t0={25.2} x={1120} y={380} n={5} />
        {/* name tag */}
        {t > 25.1 ? (
          <g transform={`translate(1120 255) scale(${back(t, 25.1, 25.5) * (1 - r(t, 26.6, 27.0))})`}>
            <rect x={-150} y={-52} width={300} height={104} rx={52} fill="#fff6d6" stroke="#ff4f8b" strokeWidth={6} />
            <text x={0} y={22} textAnchor="middle" fontSize={64} fontWeight={800} fill="#ff4f8b" fontFamily={KID_FONT}>
              Meeku!
            </text>
          </g>
        ) : null}
      </Cam>
      <Rain t={t} o={1 - lin(t, 26.5, 31.4, 0, 0.5)} />
    </g>
  );
};
