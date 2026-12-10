// 10 Taiping — YouTube thumbnails, designed 1920×1080, rendered --scale=2 → 4K PNG (user, 2026-12-10).
//   TpTh1 — the user's own art "JESUS'S BROTHER?" (media/images/Thumbnails/thumb-A.jpg), as supplied
//   TpTh2 — the user's own art "TAIPING / 20 MILLION DEAD" (thumb-B.jpg), as supplied
//   TpTh3 — FAILED ×4: young Hong in the Bean style under four red FAILED stamps, a glow of his vision behind them
//   TpTh4 — 40,000 LB OF POWDER: the mine under Nanjing's wall, fuse burning
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { Defs, Fuse, INK, Kegs, Stamp, Tunnel, look } from "./draw";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

const Box: React.FC<{ x: number; y: number; size: number; text: string; bg?: string; fg?: string; rot?: number }> = ({ x, y, size, text, bg = "#111", fg = "#fff", rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, color: fg, fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, padding: `${size * 0.16}px ${size * 0.28}px`, transform: `rotate(${rot}deg)`, boxShadow: "0 10px 30px rgba(0,0,0,0.55)", whiteSpace: "nowrap" }}>
    {text}
  </div>
);

const Art: React.FC<{ file: string }> = ({ file }) => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Img src={staticFile(`stories/10_Taiping/${file}`)} style={{ width: 1920, height: 1080, objectFit: "cover" }} />
  </AbsoluteFill>
);

export const TpTh1: React.FC = () => <Art file="thumb-A.jpg" />;
export const TpTh2: React.FC = () => <Art file="thumb-B.jpg" />;

export const TpTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#141a3a" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <circle cx={1360} cy={420} r={620} fill="url(#tpGlow)" opacity={0.55} />
      <Bean x={620} y={1500} scale={3.1} {...look("hongYoung")} holdR="tracts" rightArm={70} nod={-8} look={1} mood="surprised" />
      {["1827", "1836", "1837", "1843"].map((y, i) => (
        <g key={y} transform={`translate(${1180 + (i % 2) * 380} ${170 + Math.floor(i / 2) * 170}) scale(1.25)`}>
          <Stamp x={0} y={0} year={y} text="FAILED" k={1} rot={i % 2 ? 6 : -8} />
        </g>
      ))}
    </svg>
    <Box x={980} y={720} size={140} text="FAILED ×4" bg={P.crimson} rot={-3} />
  </AbsoluteFill>
);

export const TpTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <Defs />
      <g transform="translate(-160 -120) scale(1.18)">
        <Tunnel sec={1.2} />
        <Kegs x={1330} y={900} n={4} />
        <Fuse x0={120} x1={1290} y={890} burn={0.78} sec={1.3} />
        <Bean x={520} y={900} scale={0.95} {...look("xiangSoldier")} holdR="torch" facing={-1} rightArm={70} leftArm={140} lean={12} mood="surprised" />
      </g>
      <rect width={1920} height={1080} fill="url(#tpVig)" />
      <rect x={0} y={0} width={1920} height={10} fill={INK} />
    </svg>
    <Box x={70} y={70} size={130} text="40,000 LB" bg="#f7bd2f" fg="#111" rot={-3} />
    <Box x={90} y={270} size={96} text="OF POWDER" bg="#111" />
    <Box x={1180} y={860} size={84} text="NANJING · 1864" bg={P.crimson} rot={2} />
  </AbsoluteFill>
);
