// 15 Persia — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG (Bean style, drawn in code, as 14).
//   PeTh1 — FORGOTTEN · 2,000 YEARS: Cyrus's tomb at dusk, a shepherd and sheep, Cyrus as a faint ghost above it
//   PeTh2 — WHO OWNS CYRUS?: the glowing cylinder in a case; the shah (left) and a cleric (right) both reach for it
//   PeTh3 — NEVER ERASED: a scribe keeps writing while conquerors (Alexander, an Arab, a Mongol, Timur) loom behind
//   PeTh4 — PERSIA → IRAN: the 1934 note, PERSIA struck out, IRAN in green
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { P } from "../../branding/art";
import { CxDefs, Cylinder, CyrusTomb, Defs, Fig, Plain, Sheep, Vitrine, INK, look } from "./draw";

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

export const PeTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#2a1a2a">
      <rect width={1920} height={1080} fill="url(#cxDusk)" />
      <circle cx={1180} cy={330} r={260} fill="url(#tpGlow)" opacity={0.7} />
      <Fig x={1180} y={560} scale={0.95} {...look("cyrus")} ghost="#fff2b0" holdR="none" leftArm={20} rightArm={20} />
      <Plain y={900} c="#c9a86a" hills="#9a7a4a" />
      <CyrusTomb x={1180} y={900} s={1.1} cols={1} />
      <Fig x={420} y={1060} scale={1.0} {...look("shepherd")} facing={1} mood="calm" rightArm={30} />
      <Sheep x={680} y={1020} s={1.1} facing={1} />
    </Svg>
    <Box x={70} y={80} size={140} text="FORGOTTEN" bg="#dc3b33" rot={-2} />
    <Box x={110} y={300} size={80} text="2,000 YEARS" bg="#f7bd2f" fg="#111" rot={-2} />
  </AbsoluteFill>
);

export const PeTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#23232e">
      <rect width={1920} height={1080} fill="#2a2a38" />
      <circle cx={960} cy={560} r={420} fill="url(#tpGlow)" opacity={0.65} />
      <rect y={940} width={1920} height={140} fill="#3a3530" stroke={INK} strokeWidth={5} />
      <Vitrine x={960} y={1020} s={1.25} glow={1} />
      <Fig x={430} y={1070} scale={1.05} {...look("shah")} facing={1} holdR="none" rightArm={95} leftArm={30} mood="smug" />
      <Fig x={1490} y={1070} scale={1.05} {...look("cleric")} facing={-1} holdR="none" rightArm={95} leftArm={30} mood="stern" />
    </Svg>
    <Box x={300} y={60} size={130} text="WHO OWNS CYRUS?" bg="#dc3b33" rot={-2} />
  </AbsoluteFill>
);

export const PeTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#3a1a1a">
      <rect width={1920} height={1080} fill="url(#cxSmoke)" />
      {/* conquerors loom as dark giants behind */}
      <g opacity={0.55}>
        {(["alexander", "arab", "mongol", "timur"] as const).map((k, i) => (
          <Fig key={k} x={330 + i * 420} y={900} scale={1.25} {...look(k)} facing={i < 2 ? 1 : -1} mood="angry" />
        ))}
      </g>
      <rect y={900} width={1920} height={180} fill="#8a5a2a" stroke={INK} strokeWidth={6} />
      <rect x={760} y={880} width={400} height={40} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      <g transform="translate(1080 850) scale(0.45)"><Cylinder x={0} y={0} glow={0.6} /></g>
      <Fig x={860} y={1070} scale={1.0} {...look("dabir")} facing={1} rightArm={80} mood="calm" />
    </Svg>
    <Box x={520} y={60} size={140} text="NEVER ERASED" bg="#f7bd2f" fg="#111" rot={-2} />
  </AbsoluteFill>
);

export const PeTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#2a3a4a">
      <rect width={1920} height={1080} fill="#2a3a4a" />
      <rect x={300} y={140} width={1100} height={820} rx={12} fill="#fbf3dc" stroke={INK} strokeWidth={8} transform="rotate(-3 850 550)" />
      <g transform="rotate(-3 850 550)">
        <text x={850} y={500} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={210} fill="#6a5a4a">PERSIA</text>
        <line x1={380} y1={430} x2={1320} y2={430} stroke={P.crimson} strokeWidth={30} strokeLinecap="round" />
        <text x={850} y={800} textAnchor="middle" fontFamily={MONT} fontWeight={900} fontSize={250} fill="#1f8a4a">IRAN</text>
      </g>
      <Fig x={1640} y={1060} scale={1.05} {...look("rezaShah")} facing={-1} holdR="papers" rightArm={80} mood="smug" />
    </Svg>
    <Box x={1240} y={70} size={90} text="WHY?" bg="#dc3b33" rot={3} />
  </AbsoluteFill>
);
