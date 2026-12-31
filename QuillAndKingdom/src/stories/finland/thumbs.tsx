// 003 Finland — thumbnails (3): one big painted face, Finland as its own flag beside solid red, 2 to 3 heavy words (thumbnail-research.md).
// The faces are Google Flow pictures (prompts.txt), used as plain cutouts without any filter → ai-content: yes.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import { SatMap, ringsPath } from "../../kit/SatMap";
import { Words } from "../cuba/thumbs-single";
import { IMG } from "./kit";
import { ERAS, MAPS, solid } from "./maps";
import { PriceTag } from "./props";
loadFont("normal", { weights: ["400"], subsets: ["latin"] });

const Arrow: React.FC<{ a: number; b: number; c: number; d: number }> = ({ a, b, c, d }) => {
  const L = Math.hypot(c - a, d - b), deg = (Math.atan2(d - b, c - a) * 180) / Math.PI;
  return <path d={`M0 -15 L${L - 60} -20 L${L - 60} -50 L${L} 0 L${L - 60} 50 L${L - 60} 20 L0 15 Z`} transform={`translate(${a} ${b}) rotate(${deg})`} fill="#fff" stroke="#000" strokeWidth={10} strokeLinejoin="round" paintOrder="stroke" />;
};
const RED = "#d81410", SATS = ["pol45", "rom", "bul", "hun", "csr", "egermany"];
/** Finland as its own flag, everything around it red; `sx` shifts the picture (px), arrows are drawn in screen px */
const Bg: React.FC<{ sx?: number; z?: number; c?: [number, number]; arrows?: number[][]; children?: React.ReactNode }> = ({ sx = -470, z = 0.94, c = [25, 64.35], arrows = [], children }) => (
  <AbsoluteFill style={{ background: "#9c1613" }}>
    <div style={{ position: "absolute", inset: 0, transform: `translateX(${sx}px)`, filter: "saturate(1.25) contrast(1.06) brightness(1.15)" }}>
      <SatMap name={MAPS.pact.name} meta={MAPS.pact.meta} center={c} zoom={z}>{(p, k) => {
        const fin = ringsPath(solid("fin44"), p), [x0, y0] = p(19.2, 70.4), [x1, y1] = p(31.8, 59.6), w = x1 - x0, h = y1 - y0;
        return <g>
          <defs><clipPath id="fiT"><path d={fin} /></clipPath><filter id="fiG" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={24 / k} /></filter></defs>
          {["ussr45", ...SATS].map((r) => <path key={r} d={ringsPath(ERAS[r], p)} fillRule="evenodd" fill={RED} fillOpacity={0.8} stroke="#ffb0a0" strokeWidth={2.4 / k} />)}
          <path d={fin} fill="#8fd0ff" stroke="#8fd0ff" strokeWidth={34 / k} filter="url(#fiG)" opacity={0.95} /><path d={fin} transform={`translate(0 ${12 / k})`} fill="#04183c" stroke="#04183c" strokeWidth={8 / k} />
          <g clipPath="url(#fiT)"><rect x={x0} y={y0} width={w} height={h} fill="#fff" /><rect x={x0 + w * 0.42} y={y0} width={w * 0.2} height={h} fill="#0a4a9a" /><rect x={x0} y={y0 + h * 0.5} width={w} height={h * 0.145} fill="#0a4a9a" /></g><path d={fin} fill="none" stroke="#fff" strokeWidth={5 / k} strokeLinejoin="round" />
        </g>;
      }}</SatMap>
    </div>
    <div style={{ position: "absolute", inset: 0, background: sx < 0 ? "linear-gradient(90deg, rgba(156,22,19,0) 48%, #9c1613 66%, #5a0b0a 100%)" : undefined }} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}><defs><linearGradient id="fiL" x1="0" y1="0" x2="0" y2="1"><stop offset="0.5" stopColor="#02102b" stopOpacity={0} /><stop offset="1" stopColor="#02102b" stopOpacity={0.85} /></linearGradient></defs><rect width={1920} height={1080} fill="url(#fiL)" />{arrows.map(([a, b, x, d]) => <Arrow key={`${a}${b}`} a={a} b={b} c={x} d={d} />)}</svg>
    {children}
  </AbsoluteFill>
);
const glow = (side: number) => `drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(${side}px 0 22px rgba(0,0,0,0.75))`;
/** a painted cutout; `h` = height on the 1080 px picture */
const Face: React.FC<{ n: "stalin-stare" | "stalin-price" | "stalin-glare" | "soldier"; h: number; left: number; top: number; side?: number }> = ({ n, h, left, top, side = -14 }) => <Img src={staticFile(`${IMG}/thumbs/${n}-cut.png`)} style={{ position: "absolute", left, top, height: h, maxWidth: "none", filter: `contrast(1.08) saturate(1.1) ${glow(side)}` }} />;

const AR = [[1010, 330, 800, 300], [1030, 480, 830, 470], [1010, 640, 790, 640]];
/** NOT THIS ONE: Stalin stares at the one country he does not get */
export const T1: React.FC = () => <Bg arrows={AR}><Face n="stalin-stare" h={1500} left={880} top={24} /><Words text="NOT THIS ONE" size={188} left={44} top={858} /></Bg>;
/** TOO EXPENSIVE: Stalin studies the price tag on Finland */
export const T2: React.FC = () => <Bg><svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 14px 18px rgba(0,0,0,0.55))" }}><g transform="rotate(-7 700 240)"><PriceTag x={730} y={190} s={2.25} t="$$$" /></g></svg><Face n="stalin-price" h={1500} left={860} top={24} /><Words text="TOO EXPENSIVE" size={172} left={44} top={872} /></Bg>;
/** WHY STOP?: a Finnish ski soldier against Stalin, Finland between them */
export const T3: React.FC = () => <Bg sx={0} z={1} arrows={[[1345, 320, 1175, 312], [1350, 470, 1205, 470]]}><Face n="soldier" h={1290} left={-250} top={90} side={14} /><Face n="stalin-glare" h={1270} left={1040} top={96} /><Words text="WHY STOP?" size={186} left={574} top={862} /></Bg>;
export const THUMBS = [T1, T2, T3];
