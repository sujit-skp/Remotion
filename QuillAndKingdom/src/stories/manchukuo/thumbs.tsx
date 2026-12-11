// 11 Manchukuo — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG. Drawn in the film's Bean style.
//   MkTh1 — NOT A REAL COUNTRY?: Puyi on the orchid throne, worked on strings by a khaki sleeve
//   MkTh2 — TRAPPED · AUGUST 1945: Puyi with his suitcases on the airfield, Soviet paratroopers out of the plane
//   MkTh3 — 5 FEET OF TRACK: the dynamite flash on the rail at night, 1931
//   MkTh4 — EMPEROR → GARDENER: the throne on one side, the greenhouse on the other
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { KHAKI } from "./cast";
import { Defs, INK, MkDefs, Plane, Rails, Sorghum, look } from "./draw";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#111", fg = "#fff", rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, color: fg, fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.28}px`, transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
    {text}
  </div>
);

const Svg: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <Defs />
    <MkDefs />
    <rect width={1920} height={1080} fill={bg} />
    {children}
    <rect width={1920} height={1080} fill="url(#tpVig)" />
  </svg>
);

/** the gold five-petal orchid crest */
const Orchid: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    {[0, 72, 144, 216, 288].map((a) => {
      const cx = Math.sin((a * Math.PI) / 180) * 36, cy = -Math.cos((a * Math.PI) / 180) * 36;
      return <ellipse key={a} cx={cx} cy={cy} rx={26} ry={40} fill={P.gold} transform={`rotate(${a} ${cx} ${cy})`} />;
    })}
    <circle r={18} fill={P.goldDeep} />
  </g>
);

export const MkTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#b8322b">
      {[120, 1800].map((x) => <rect key={x} x={x - 50} y={-40} width={100} height={1160} fill="#8f1f18" stroke={INK} strokeWidth={6} />)}
      <g stroke={INK} strokeWidth={8}>
        <path d="M 1020 1080 L 1020 520 Q 1020 450 1090 450 L 1510 450 Q 1580 450 1580 520 L 1580 1080 Z" fill="#d8a32a" />
      </g>
      {/* the strings and the khaki sleeve working them */}
      <g stroke={INK} strokeWidth={8}>
        <rect x={1220} y={-60} width={160} height={200} fill={KHAKI} />
        <rect x={1080} y={130} width={440} height={40} rx={10} fill="#7a5a3a" />
        <circle cx={1300} cy={150} r={56} fill="#fbfaf6" />
      </g>
      {[[1110, 700], [1490, 700], [1200, 460], [1400, 460]].map(([x, y], i) => <line key={i} x1={1110 + i * 110} y1={170} x2={x} y2={y} stroke="#f1ede2" strokeWidth={5} />)}
      <Bean x={1300} y={1240} scale={1.65} {...look("puyiKangde")} holdR="none" rightArm={110} leftArm={110} mood="worried" />
    </Svg>
    <Box x={70} y={300} size={150} text="NOT A REAL" bg="#111" rot={-3} />
    <Box x={90} y={510} size={150} text="COUNTRY?" bg="#f7bd2f" fg="#111" rot={-3} />
    <Box x={100} y={760} size={64} text="MANCHUKUO 1932–45" bg={P.crimson} rot={-2} />
  </AbsoluteFill>
);

export const MkTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#8ab0c8">
      <rect x={-40} y={-40} width={2000} height={600} fill="url(#mkStorm)" />
      <rect x={-40} y={700} width={2000} height={420} fill="#6a5a42" stroke={INK} strokeWidth={6} />
      <Plane x={1320} y={600} s={1.1} facing={-1} mark="su" gear />
      {[1180, 1500].map((x, i) => <Bean key={x} x={x} y={1000} scale={1.05} {...look("sovietPara")} rightArm={60} facing={-1} mood="stern" />)}
      <Bean x={480} y={1260} scale={1.75} {...look("puyiCoat")} rightArm={10} look={1} mood="surprised" />
      {[0, 1].map((i) => <rect key={i} x={760 + i * 120} y={900 - i * 60} width={160} height={110} rx={12} fill="#7a4a26" stroke={INK} strokeWidth={6} />)}
    </Svg>
    <Box x={80} y={70} size={130} text="TRAPPED" bg={P.crimson} rot={-3} />
    <Box x={100} y={260} size={84} text="AUGUST 1945" bg="#111" rot={-2} />
  </AbsoluteFill>
);

export const MkTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#141a2e">
      <circle cx={1180} cy={640} r={520} fill="url(#tpGlow)" opacity={0.85} />
      <Sorghum y={760} n={30} night h={260} />
      <rect x={-40} y={760} width={2000} height={360} fill="#2a2420" />
      <Rails y={840} night />
      {/* the flash on the rail */}
      <g transform="translate(1180 820)">
        {Array.from({ length: 14 }, (_, i) => {
          const a = (i * Math.PI * 2) / 14;
          const r = i % 2 ? 260 : 420;
          return <line key={i} x1={0} y1={0} x2={Math.cos(a) * r} y2={Math.sin(a) * r * 0.7} stroke={i % 3 ? "#ffd84a" : "#f08a2a"} strokeWidth={22} strokeLinecap="round" />;
        })}
        <circle r={120} fill="#fff6c8" />
      </g>
      <Bean x={560} y={1120} scale={1.5} {...look("kawamoto")} pose="kneel" rightArm={70} lean={10} facing={1} mood="surprised" />
    </Svg>
    <Box x={70} y={70} size={140} text="5 FEET" bg="#f7bd2f" fg="#111" rot={-3} />
    <Box x={90} y={270} size={96} text="OF TRACK" bg="#111" rot={-2} />
    <Box x={1360} y={900} size={84} text="1931" bg={P.crimson} rot={2} />
  </AbsoluteFill>
);

export const MkTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#b8322b">
      <Orchid x={480} y={360} s={1.1} />
      <path d="M 260 1080 L 260 560 Q 260 500 320 500 L 640 500 Q 700 500 700 560 L 700 1080 Z" fill="#d8a32a" stroke={INK} strokeWidth={8} />
      <Bean x={480} y={1260} scale={1.5} {...look("puyiKangde")} holdR="none" rightArm={30} mood="smug" />
      {/* the greenhouse */}
      <path d="M 960 -40 L 1960 -40 L 1960 1120 L 960 1120 Z" fill="#a8d890" />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={960 + i * 200} y1={-40} x2={960 + i * 200} y2={1120} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />)}
      <line x1={960} y1={320} x2={1960} y2={320} stroke="#fbfaf6" strokeWidth={10} opacity={0.7} />
      <rect x={960} y={860} width={1000} height={260} fill="#7a5a3a" stroke={INK} strokeWidth={6} />
      {[1660, 1800].map((x) => <g key={x} stroke={INK} strokeWidth={5}><path d={`M ${x - 50} 860 L ${x + 50} 860 L ${x + 36} 760 L ${x - 36} 760 Z`} fill="#c8643a" /><path d={`M ${x} 760 q -40 -80 -10 -150 q 30 70 10 150 q 40 -90 70 -110 q 0 80 -70 110`} fill="#4f9a4a" /></g>)}
      <Bean x={1340} y={1260} scale={1.5} {...look("puyiGardener")} rightArm={60} facing={1} mood="happy" />
      <rect x={940} y={-40} width={40} height={1160} fill="#111" />
    </Svg>
    <Box x={60} y={60} size={96} text="EMPEROR" bg="#111" rot={-2} />
    <Box x={1100} y={60} size={96} text="GARDENER" bg="#f7bd2f" fg="#111" rot={2} />
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <path d="M 820 500 L 1010 500 L 1010 440 L 1120 540 L 1010 640 L 1010 580 L 820 580 Z" fill="#f7bd2f" stroke="#111" strokeWidth={10} strokeLinejoin="round" />
    </svg>
  </AbsoluteFill>
);
