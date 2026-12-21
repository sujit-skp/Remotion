// 13 Boxer Rebellion — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG (Bean style, drawn in code).
//   BxTh1 — FROM SIEGE TO CAMPUS: Old Betsy firing behind silk sandbags (left) → the Tsinghua gate with a scholar (right)
//   BxTh2 — 1 TAEL EACH: a mountain of silver ingots, an ingot over every villager's head
//   BxTh3 — BULLETPROOF?: a Boxer in the spirit ring, bullets stopping short
//   BxTh4 — THE OTHER SIEGE: Beitang cathedral under fire at night, a nun and Bishop Favier
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { Cathedral, CxDefs, Defs, Flames, Ingot, IngotPile, INK, OldBetsy, Sandbags, Smoke, TsinghuaGate, look } from "./draw";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#111", fg = "#fff", rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, color: fg, fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.28}px`, transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
    {text}
  </div>
);
const Svg: React.FC<{ bg: string; children: React.ReactNode }> = ({ bg, children }) => (
  <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <Defs />
    <CxDefs />
    <rect width={1920} height={1080} fill={bg} />
    {children}
    <rect width={1920} height={1080} fill="url(#tpVig)" />
  </svg>
);

export const BxTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#3a2a2a">
      <rect width={960} height={1080} fill="url(#cxSmoke)" />
      <rect x={960} width={960} height={1080} fill="url(#cxDay)" />
      <rect y={860} width={960} height={220} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <rect x={960} y={860} width={960} height={220} fill="#8ac06a" stroke={INK} strokeWidth={5} />
      <Sandbags x0={-20} x1={940} y={900} rows={4} />
      <OldBetsy x={360} y={760} s={1.1} kick={0.6} flash={1} />
      <Bean x={150} y={1060} scale={0.9} {...look("mitchell")} mood="angry" leftArm={150} rightArm={130} />
      <TsinghuaGate x={1440} y={860} s={0.95} />
      <Bean x={1720} y={1070} scale={0.95} {...look("student2")} facing={-1} mood="happy" rightArm={40} />
      <rect x={954} y={0} width={12} height={1080} fill={P.gold} />
      <path d="M 880 540 L 1040 540 L 1040 500 L 1110 570 L 1040 640 L 1040 600 L 880 600 Z" fill={P.gold} stroke={INK} strokeWidth={6} />
    </Svg>
    <Box x={170} y={60} size={112} text="FROM SIEGE TO CAMPUS" bg="#dc3b33" rot={-2} />
  </AbsoluteFill>
);

export const BxTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#2a1e1a">
      <rect width={1920} height={1080} fill="url(#cxDusk)" />
      <rect y={880} width={1920} height={200} fill="#c9b88a" stroke={INK} strokeWidth={5} />
      <IngotPile x={460} y={900} s={1.9} rows={6} />
      {(["farmer", "farmWife", "boatman", "convertW"] as const).map((k, i) => (
        <g key={k}>
          <Bean x={1080 + i * 200} y={1080} scale={0.85} {...look(k)} mood="worried" rightArm={60} />
          <Ingot x={1080 + i * 200} y={720} s={0.8} />
        </g>
      ))}
    </Svg>
    <Box x={900} y={110} size={140} text="1 TAEL EACH" bg="#f7bd2f" fg="#111" rot={-3} />
    <Box x={960} y={320} size={70} text="× 450,000,000" bg="#111" fg="#fff" rot={-2} />
  </AbsoluteFill>
);

export const BxTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#1a1a3a">
      <rect width={1920} height={1080} fill="url(#cxNight)" />
      <circle cx={760} cy={560} r={430} fill="#ffd98a" opacity={0.25} />
      <circle cx={760} cy={600} r={380} fill="none" stroke={P.gold} strokeWidth={14} strokeDasharray="40 26" />
      <Bean x={760} y={1060} scale={1.9} {...look("boxer")} mood="angry" rightArm={150} leftArm={60} />
      {[[1500, 420], [1600, 620], [1450, 800]].map(([x, y], i) => (
        <g key={i}>
          <line x1={x + 200} y1={y} x2={x} y2={y} stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={0.6} />
          <ellipse cx={x - 20} cy={y} rx={30} ry={14} fill="#c9a23a" stroke={INK} strokeWidth={4} />
        </g>
      ))}
    </Svg>
    <Box x={1000} y={110} size={100} text="BULLETPROOF?" bg="#dc3b33" rot={-3} />
  </AbsoluteFill>
);

export const BxTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#1a1420">
      <rect width={1920} height={1080} fill="#2a1e2a" />
      <rect y={300} width={1920} height={560} fill="#c8602a" opacity={0.35} />
      <Cathedral x={1260} y={900} s={1.0} hit={1} />
      <Flames x={1500} y={520} s={0.9} sec={1} />
      <Smoke x={1450} y={300} s={1.2} sec={1} c="#3a3238" />
      <circle cx={1050} cy={360} r={60} fill="#ffe08a" opacity={0.85} />
      <rect y={900} width={1920} height={180} fill="#5a4434" stroke={INK} strokeWidth={5} />
      <Bean x={330} y={1080} scale={1.25} {...look("favier")} mood="stern" rightArm={60} />
      <Bean x={640} y={1080} scale={1.05} {...look("nun")} mood="worried" leftArm={40} />
    </Svg>
    <Box x={110} y={90} size={140} text="THE OTHER SIEGE" bg="#f7bd2f" fg="#111" rot={-2} />
  </AbsoluteFill>
);
