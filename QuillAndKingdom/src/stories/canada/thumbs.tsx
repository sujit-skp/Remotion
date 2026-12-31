// 002 Canada — thumbnails in the look of Cuba S1 (red-eyed drawn Trump, one huge red country, a few clear words; user, 2026-12-29).
//   T1 — USA WANTS CANADA AGAIN   T2 — WHY CAN'T USA TAKE CANADA?   T3 — 1775 ✗ 1812 ✗ 1866 ✗ STILL TRYING   T4 — T1's words, Trump + Carney   T5, T6 — T4, T1 with the user's second Trump picture
// Carney: plain cutout of the user's picture, no filter (tools/plain_cutout.py) → ai-content: yes.
// Trump is the drawn portrait of the America film, never a photo. Map: tools/canada_thumb_map.py. Designed 1920×1080, rendered --scale=2.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import map from "../../../public/maps/ca-thumb.json";
import { Leaf } from "./props";
import { Trump, Words } from "../cuba/thumbs-single";
loadFont("normal", { weights: ["400"], subsets: ["latin"] });

/** a fat white arrow from the USA over the border */
const Arrow: React.FC<{ a: number; b: number; c: number; d: number }> = ({ a, b, c, d }) => {
  const L = Math.hypot(c - a, d - b), deg = (Math.atan2(d - b, c - a) * 180) / Math.PI;
  return <path d={`M0 -13 L${L - 52} -17 L${L - 52} -42 L${L} 0 L${L - 52} 42 L${L - 52} 17 L0 13 Z`} transform={`translate(${a} ${b}) rotate(${deg})`} fill="#fff" stroke="#000" strokeWidth={9} strokeLinejoin="round" paintOrder="stroke" />;
};
const Bg: React.FC<{ children?: React.ReactNode; leaf?: boolean; at?: string }> = ({ children, leaf = true, at = "translate(66px, 0px) scale(0.86)" }) => (
  <AbsoluteFill style={{ background: "#04204d" }}>
    <Img src={staticFile("maps/ca-thumb.jpg")} style={{ position: "absolute", left: 0, top: 0, transform: `${at} translate(-700px, -300px)`, transformOrigin: "0 0", width: 3120, height: 1680, maxWidth: "none", filter: "saturate(1.3) contrast(1.05) brightness(1.35)" }} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="gl" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26" /></filter>
        <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3b2e" /><stop offset="1" stopColor="#c90d12" /></linearGradient>
        <linearGradient id="low" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stopColor="#02102b" stopOpacity={0} /><stop offset="1" stopColor="#02102b" stopOpacity={0.75} /></linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="#06306e" opacity={0.45} />
      <g style={{ transform: at }}>
      <path d={map.usa} fill="#1f6bff" fillOpacity={0.82} stroke="#cfe9ff" strokeWidth={4} strokeLinejoin="round" />
      <path d={map.canada} fill="#ff2412" stroke="#ff2412" strokeWidth={30} filter="url(#gl)" opacity={0.85} />
      <path d={map.canada} transform="translate(0 12)" fill="#4a0205" stroke="#4a0205" strokeWidth={6} strokeLinejoin="round" />
      <path d={map.canada} fill="url(#red)" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      {leaf ? <Leaf x={520} y={420} h={210} c="#fff" /> : null}
      </g>
      <rect width={1920} height={1080} fill="url(#low)" />
      <g style={{ transform: at }}>{[[330, 706, 372, 560], [486, 738, 508, 596], [640, 760, 652, 636]].map(([a, b, c, d]) => <Arrow key={a} a={a} b={b} c={c} d={d} />)}</g>
    </svg>
    {children}
  </AbsoluteFill>
);
export const CaT1: React.FC = () => <Bg><Trump h={1210} left={1085} top={34} /><Words text="USA WANTS" size={168} left={44} top={704} color="#fff" /><Words text="CANADA AGAIN" size={168} left={44} top={885} /></Bg>;
export const CaT2: React.FC = () => <Bg><Trump h={1210} left={1085} top={34} /><Words text="WHY CAN'T USA" size={160} left={44} top={716} color="#fff" /><Words text="TAKE CANADA?" size={168} left={44} top={885} /></Bg>;

const Year: React.FC<{ y: string; top: number; left: number }> = ({ y, top, left }) => (
  <>
    <Words text={y} size={150} left={left} top={top} color="#fff" />
    <svg viewBox="0 0 320 170" style={{ position: "absolute", left: left - 18, top: top - 4, width: 340, height: 180, overflow: "visible" }}>
      <g fill="none" strokeLinecap="round"><path d="M 0 122 L 306 46" stroke="#000" strokeWidth={28} /><path d="M 0 122 L 306 46" stroke="#ff2a1c" strokeWidth={16} /></g>
    </svg>
  </>
);
export const CaT3: React.FC = () => (
  <Bg leaf={false}><Trump h={1210} left={1085} top={34} />
    {["1775", "1812", "1866"].map((y, i) => <Year key={y} y={y} left={52 + i * 372} top={690} />)}
    <Words text="STILL TRYING" size={168} left={44} top={885} />
  </Bg>
);

/** the user's second Trump picture, plain cutout, no filter (1500 × 1970, the eye on the viewer's right at (978, 383)), one eye glowing red */
const Trump2: React.FC<{ h: number; left: number; top: number }> = ({ h, left, top }) => {
  const k = h / 1970, x = left + 978 * k, y = top + 383 * k, g = k * 1.2;
  const at = (w: number, hh: number): React.CSSProperties => ({ position: "absolute", left: x - (w * g) / 2, top: y - (hh * g) / 2, width: w * g, height: hh * g, borderRadius: "50%" });
  return (
    <>
      <Img src={staticFile("stories/002_AmericaTriedToTakeCanada/thumbs/trump2-cut.png")} style={{ position: "absolute", left, top, height: h, maxWidth: "none", filter: "drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(-14px 0 22px rgba(0,0,0,0.75))" }} />
      <div style={{ ...at(230, 170), background: "radial-gradient(ellipse, rgba(255,0,0,0.85) 0%, rgba(240,0,0,0.5) 38%, rgba(220,0,0,0) 70%)" }} />
      <div style={{ ...at(330, 26), background: "radial-gradient(ellipse, rgba(255,120,100,0.95) 0%, rgba(255,30,20,0.55) 35%, rgba(255,0,0,0) 72%)" }} />
      <div style={{ ...at(84, 62), mixBlendMode: "screen", background: "radial-gradient(ellipse, #ff6a50 0%, rgba(255,20,10,0.9) 45%, rgba(255,0,0,0) 100%)" }} />
      <div style={{ ...at(24, 22), background: "radial-gradient(ellipse, #fff 0%, #fff2ee 45%, rgba(255,200,190,0) 100%)" }} />
    </>
  );
};
/** both leaders with Canada between them */
const Both: React.FC<{ t2?: boolean }> = ({ t2 }) => {
  const mid = (size: number, top: number, kids: React.ReactNode) => <div style={{ position: "absolute", left: 190, width: 1500, top, display: "flex", justifyContent: "center", gap: size * 0.24 }}>{kids}</div>;
  const w = (text: string, size: number, color: string) => <div style={{ position: "relative", height: size }}><div style={{ visibility: "hidden", fontFamily: "Anton", fontSize: size, lineHeight: 1, letterSpacing: 2, whiteSpace: "nowrap" }}>{text}</div><Words text={text} size={size} left={0} top={0} color={color} /></div>;
  return (
    <Bg at="translate(396px, 200px) scale(0.78)">
      <Img src={staticFile("stories/002_AmericaTriedToTakeCanada/thumbs/carney-cut.png")} style={{ position: "absolute", left: -276, top: 56, height: 1286, filter: "drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(14px 0 22px rgba(0,0,0,0.75))" }} />
      {t2 ? <Trump2 h={1350} left={1092} top={48} /> : <Trump h={1150} left={1140} top={40} />}
      {mid(132, 44, <>{w("USA WANTS", 132, "#fff")}{w("CANADA", 132, "#ffe11a")}</>)}
      <Words text="AGAIN" size={180} left={t2 ? 686 : 702} top={872} />
    </Bg>
  );
};
export const CaT4: React.FC = () => <Both />;
export const CaT5: React.FC = () => <Both t2 />;
export const CaT6: React.FC = () => <Bg><Trump2 h={1458} left={1050} top={34} /><Words text="USA WANTS" size={168} left={44} top={704} color="#fff" /><Words text="CANADA AGAIN" size={168} left={44} top={885} /></Bg>;
