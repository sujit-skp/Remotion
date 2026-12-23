// 14 Ottoman Empire — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG (Bean style, drawn in code).
//   OtTh1 — WHOSE BUILDING?: Hagia Sophia at dusk; a Byzantine emperor (left) and a worshipper on a prayer rug (right)
//   OtTh2 — 36 SULTANS · 600 YEARS: Osman's frontier tent (left) → Mehmed VI with a suitcase at the water (right)
//   OtTh3 — SHIPS OVER A HILL: galleys sliding over a green hill on logs, 1453
//   OtTh4 — THE LAST SULTAN: night, Mehmed VI walks to a grey warship with his suitcase
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { P } from "../../branding/art";
import { CxDefs, Defs, Fig, HagiaSophia, Moon, PrayerRug, Ship, Tent, INK, look } from "./draw";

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

// a grey steel warship (HMS Malaya, simplified)
const Warship: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
    <path d="M -520 -60 L 520 -60 L 470 40 L -470 40 Z" fill="#6a6e76" stroke={INK} strokeWidth={6} />
    <rect x={-260} y={-150} width={420} height={90} fill="#8a8e96" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-260} width={140} height={110} fill="#8a8e96" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={-360} width={50} height={100} fill="#5a5e66" stroke={INK} strokeWidth={4} />
    <rect x={60} y={-330} width={50} height={80} fill="#5a5e66" stroke={INK} strokeWidth={4} />
    <line x1={-360} y1={-100} x2={-200} y2={-120} stroke="#4a4e56" strokeWidth={14} />
    <line x1={220} y1={-100} x2={380} y2={-120} stroke="#4a4e56" strokeWidth={14} />
    {[-200, -100, 0, 100].map((dx) => <circle key={dx} cx={dx} cy={-105} r={10} fill="#f7d878" />)}
  </g>
);

export const OtTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#2a1a2a">
      <rect width={1920} height={1080} fill="url(#cxDusk)" />
      <HagiaSophia x={960} y={900} s={1.35} minarets={4} />
      <rect y={900} width={1920} height={180} fill="#c8b48e" stroke={INK} strokeWidth={5} />
      <Fig x={260} y={1070} scale={1.0} {...look("byzEmperor")} mood="worried" rightArm={70} leftArm={40} />
      <PrayerRug x={1660} y={1010} w={260} />
      <Fig x={1660} y={1050} scale={0.95} {...look("worshipper")} facing={-1} pose="kneel" mood="calm" rightArm={100} leftArm={100} />
    </Svg>
    <Box x={380} y={60} size={130} text="WHOSE BUILDING?" bg="#dc3b33" rot={-2} />
  </AbsoluteFill>
);

export const OtTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#2a1e1a">
      <rect width={960} height={1080} fill="url(#cxDay)" />
      <rect x={960} width={960} height={1080} fill="url(#cxNight)" />
      <rect y={860} width={960} height={220} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      <Tent x={400} y={870} s={1.1} c="#c8302a" />
      <Fig x={720} y={1070} scale={0.95} {...look("osman")} mood="happy" rightArm={130} leftArm={40} />
      <rect x={960} y={860} width={960} height={220} fill="#1f3a5a" stroke={INK} strokeWidth={5} />
      <Fig x={1300} y={1070} scale={0.95} {...look("mehmed6")} facing={1} mood="worried" holdR="suitcase" rightArm={10} />
      <rect x={954} y={0} width={12} height={1080} fill={P.gold} />
      <path d="M 880 540 L 1040 540 L 1040 500 L 1110 570 L 1040 640 L 1040 600 L 880 600 Z" fill={P.gold} stroke={INK} strokeWidth={6} />
    </Svg>
    <Box x={140} y={70} size={110} text="36 SULTANS" bg="#f7bd2f" fg="#111" rot={-2} />
    <Box x={1080} y={90} size={110} text="600 YEARS" bg="#dc3b33" rot={2} />
  </AbsoluteFill>
);

export const OtTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#1a2a3a">
      <rect width={1920} height={1080} fill="url(#cxDay)" />
      <path d="M -60 1080 L -60 760 Q 700 300 1300 640 Q 1650 820 1980 760 L 1980 1080 Z" fill="#8ab86a" stroke={INK} strokeWidth={6} />
      <g transform="rotate(-14 560 520)"><Ship x={560} y={560} s={0.9} sec={0} flag={P.crimson} oars /></g>
      <g transform="rotate(12 1180 520)"><Ship x={1180} y={560} s={0.8} sec={1} flag={P.crimson} oars /></g>
      <Fig x={1650} y={1060} scale={0.95} {...look("janissary")} facing={-1} mood="happy" holdR="none" rightArm={130} leftArm={120} />
    </Svg>
    <Box x={120} y={80} size={120} text="SHIPS OVER A HILL" bg="#dc3b33" rot={-2} />
    <Box x={200} y={260} size={70} text="1453" bg="#111" fg="#f7bd2f" rot={-2} />
  </AbsoluteFill>
);

export const OtTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Svg bg="#101828">
      <rect width={1920} height={1080} fill="url(#cxNight)" />
      <Moon x={1700} y={200} r={70} />
      <rect y={820} width={1920} height={260} fill="#1f3a5a" stroke={INK} strokeWidth={5} />
      <Warship x={1240} y={830} s={1.0} />
      <rect y={900} width={760} height={180} fill="#5a5a62" stroke={INK} strokeWidth={5} />
      <Fig x={460} y={1070} scale={1.25} {...look("mehmed6")} facing={1} mood="worried" holdR="suitcase" rightArm={10} lean={6} />
    </Svg>
    <Box x={120} y={90} size={140} text="THE LAST SULTAN" bg="#f7bd2f" fg="#111" rot={-2} />
    <Box x={160} y={300} size={64} text="17 NOV 1922" bg="#111" fg="#fff" rot={-2} />
  </AbsoluteFill>
);
