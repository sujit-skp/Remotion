// 004 Kaliningrad — thumbnails (3) by tools/THUMBNAILS.md: one painted face, the small empty city region glowing, 2 to 3 heavy words.
// The faces are Google Flow pictures (prompts.txt), used as plain cutouts without any filter → ai-content: yes.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { SatMap, ringsPath } from "../../kit/SatMap";
import { Words } from "../cuba/thumbs-single";
import { ERAS, MAPS } from "./maps";
loadFont("normal", { weights: ["400"], subsets: ["latin"] });
const IMG = "stories/004_KaliningradWhereDidEveryoneGo";
const Arrow: React.FC<{ a: number[]; c?: string }> = ({ a: [a, b, c, d], c: col = "#fff" }) => {
  const L = Math.hypot(c - a, d - b), deg = (Math.atan2(d - b, c - a) * 180) / Math.PI;
  return <path d={`M0 -17 L${L - 64} -22 L${L - 64} -54 L${L} 0 L${L - 64} 54 L${L - 64} 22 L0 17 Z`} transform={`translate(${a} ${b}) rotate(${deg})`} fill={col} stroke="#000" strokeWidth={11} strokeLinejoin="round" paintOrder="stroke" />;
};
/** the empty city region, white and glowing, between muted neighbours on a deep blue sea; Russia far right in red */
const Bg: React.FC<{ sx?: number; sy?: number; z?: number; arrows?: number[][]; fade?: "r" | "both"; children?: React.ReactNode }> = ({ sx = 0, sy = 0, z = 2.6, arrows = [], fade = "r", children }) => (
  <AbsoluteFill style={{ background: "#c01a14" }}>
    <div style={{ position: "absolute", inset: 0, transform: `translate(${sx}px, ${sy}px)`, filter: "saturate(1.2) contrast(1.05)" }}>
      <SatMap name={MAPS.balt.name} meta={MAPS.balt.meta} center={[21.2, 54.72]} zoom={z}>{(p, k) => {
        const kg = ringsPath(ERAS.kgb, p), [lx, ly] = p(21.22, 54.55);
        return <g>
          <defs><filter id="kgG" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation={26 / k} /></filter></defs>
          <rect x={-4000} y={-4000} width={12000} height={12000} fill="#1668b8" opacity={0.62} />
          {["pol45", "lit", "blr", "lat", "rus"].map((r) => <path key={r} d={ringsPath(ERAS[r], p)} fillRule="evenodd" fill="#c41a14" fillOpacity={0.96} stroke="#ff9c86" strokeWidth={3 / k} />)}
          <path d={kg} fill="#ffe11a" stroke="#ffe11a" strokeWidth={44 / k} filter="url(#kgG)" /><path d={kg} transform={`translate(0 ${16 / k})`} fill="#1a0d02" stroke="#1a0d02" strokeWidth={12 / k} />
          <path d={kg} fill="#fffdf2" stroke="#1a0d02" strokeWidth={9 / k} strokeLinejoin="round" />
          <text x={lx} y={ly} textAnchor="middle" fontFamily="Anton" fontSize={104 / k} fill="#1a0d02">KALININGRAD</text>
        </g>;
      }}</SatMap>
    </div>
    <div style={{ position: "absolute", inset: 0, background: fade === "r" ? "linear-gradient(90deg, rgba(90,10,8,0) 50%, rgba(90,10,8,0.85) 74%, #3a0504 100%)" : undefined }} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><defs><linearGradient id="kgL" x1="0" y1="0" x2="0" y2="1"><stop offset="0.58" stopColor="#140302" stopOpacity={0} /><stop offset="1" stopColor="#140302" stopOpacity={0.85} /></linearGradient></defs><rect width={1920} height={1080} fill="url(#kgL)" />{arrows.map((a) => <Arrow key={a.join()} a={a} />)}</svg>
    {children}
  </AbsoluteFill>
);
const Face: React.FC<{ n: string; h: number; left: number; top: number; side?: number; flip?: boolean }> = ({ n, h, left, top, side = -14, flip }) => <Img src={staticFile(`${IMG}/thumbs/${n}-cut.png`)} style={{ position: "absolute", left, top, height: h, maxWidth: "none", transform: flip ? "scaleX(-1)" : undefined, filter: `contrast(1.08) saturate(1.12) brightness(1.05) drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(${flip ? -side : side}px 0 22px rgba(0,0,0,0.75))` }} />;
/** ALL GONE: the woman with the suitcase looks at the empty city region */
export const T1: React.FC = () => <Bg sx={-470} sy={-150} arrows={[]}><Face n="woman-case" h={1250} left={880} top={36} /><Words text="ALL GONE" size={262} left={44} top={764} /></Bg>;
/** EVERYONE OUT: Stalin against the woman, arrows out of the region */
export const T2: React.FC = () => <Bg sx={-20} sy={-150} z={2.1} fade="both" arrows={[[760, 610, 610, 720], [960, 640, 960, 800], [1150, 610, 1240, 720]]}><Face n="woman-case" h={1130} left={-235} top={96} side={14} flip /><Face n="stalin" h={1250} left={1180} top={70} /><Words text="EVERYONE OUT" size={172} left={478} top={866} /></Bg>;
/** LOST HER NAME: the wolf child looks at the viewer */
export const T3: React.FC = () => <Bg sx={-470} sy={-150} arrows={[[690, 270, 870, 120]]}><Face n="girl-front" h={1330} left={880} top={40} /><Words text="LOST HER NAME" size={186} left={44} top={850} /></Bg>;
export const THUMBS = [T1, T2, T3];
