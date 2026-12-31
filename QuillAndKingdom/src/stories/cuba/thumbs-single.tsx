// 001 Cuba — "one idea" thumbnails for the title "Why America Can't Leave Cuba Alone" (docs/GROWTH-PLAN.md §3).
// One huge red Cuba, Florida at the top edge, one strike on Havana, one face, two or three words. Readable at 168×94.
//   S1 — WHY USA ATTACKED CUBA?   S2 — USA ATTACKED CUBA. AGAIN?   S3 — S1's words, no face
//   S4 — Trump + Díaz-Canel, USA BOMBS CUBA   S5 — the same + WHY?   (both faces, small text: user, 2026-12-28)
// Only ONE strike marker (Havana, 28 Dec 2026): nothing was struck in 1962, so never draw four.
// Trump is the drawn portrait of the America film with one red eye (user, 2026-12-28; a drawing, never a photo) → ai-content: yes for S1, S2.
// Own entry file: thumbs-single-entry.tsx. Designed 1920×1080, rendered --scale=2.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Anton";
import outl from "../../../public/maps/outline-us.json";
import land from "../../../public/maps/outline-us-land.json";

const { fontFamily: ANTON } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });
type Ring = number[][];
const CUBA = (outl as unknown as Record<string, Ring[]>).cuba;
const LAND = (land as unknown as { rings: Ring[] }).rings.filter((r) => r.length > 12 && r.some(([lo, la]) => lo > -95 && lo < -58 && la > 10 && la < 34));
const HAVANA: [number, number] = [-82.36, 23.13];

/** (−79.5°, 21.8°N) lands at (cx, cy); kx = px per degree of longitude, true at 22°N */
const view = (cx: number, cy: number, kx: number) => {
  const ky = kx / Math.cos((22 * Math.PI) / 180);
  const pt = (lo: number, la: number): [number, number] => [cx + (lo + 79.5) * kx, cy - (la - 21.8) * ky];
  const d = (rs: Ring[]) => rs.map((r) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z").join(" ");
  return { pt, cuba: d(CUBA), land: d(LAND) };
};
type V = ReturnType<typeof view>;

const Burst: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => {
  const star = (n: number, a: number, b: number, off = 0) => Array.from({ length: n * 2 }, (_, i) => {
    const rad = (i % 2 ? b : a) * (i % 4 === 0 ? 1.12 : 1), t = (i * Math.PI) / n + off;
    return `${i ? "L" : "M"}${(x + rad * Math.cos(t)).toFixed(1)} ${(y + rad * Math.sin(t)).toFixed(1)}`;
  }).join(" ") + " Z";
  return (
    <g>
      <circle cx={x} cy={y} r={r * 2.3} fill="url(#fire)" />
      <path d={star(11, r * 1.3, r * 0.72, 0.1)} fill="#ff7a00" stroke="#1a0500" strokeWidth={r * 0.07} strokeLinejoin="round" />
      <path d={star(10, r * 0.95, r * 0.52, 0.35)} fill="#ffd21f" />
      <path d={star(9, r * 0.55, r * 0.3)} fill="#fff" />
    </g>
  );
};

const Map: React.FC<{ v: V; children?: React.ReactNode }> = ({ v, children }) => {
  const [l, t] = v.pt(-92, 31), [r, b] = v.pt(-60, 12);
  return (
    <>
      <Img src={staticFile("maps/us-carib.jpg")} style={{ position: "absolute", left: l, top: t, width: r - l, height: b - t, filter: "saturate(1.25) contrast(1.05) brightness(1.55)", WebkitMaskImage: "linear-gradient(90deg, transparent 0, #000 9%)" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="gl" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="34" /></filter>
          <mask id="sea"><rect x={-400} y={-400} width={2800} height={1900} fill="#fff" /><path d={v.land} fill="#000" /></mask>
          <radialGradient id="fire"><stop offset="0" stopColor="#ffb300" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ff5a00" stopOpacity={0.45} /><stop offset="1" stopColor="#ff3000" stopOpacity={0} /></radialGradient>
          <linearGradient id="red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff3b2e" /><stop offset="1" stopColor="#c90d12" /></linearGradient>
          <radialGradient id="vig" cx="0.42" cy="0.6" r="0.85"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.6} /></radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#06306e" opacity={0.72} mask="url(#sea)" />
        <path d={v.land} fill="none" stroke="#cfe9ff" strokeWidth={3} opacity={0.6} />
        <rect width={1920} height={1080} fill="url(#vig)" />
        <path d={v.cuba} fill="#ff2412" stroke="#ff2412" strokeWidth={44} filter="url(#gl)" opacity={0.9} />
        <path d={v.cuba} transform="translate(0 16)" fill="#4a0205" stroke="#4a0205" strokeWidth={9} strokeLinejoin="round" />
        <path d={v.cuba} fill="url(#red)" stroke="#fff" strokeWidth={8} strokeLinejoin="round" />
        {children}
      </svg>
    </>
  );
};

export const Words: React.FC<{ text: string; size: number; left: number; top: number; color?: string }> = ({ text, size, left, top, color = "#ffe11a" }) => (
  <div style={{ position: "absolute", left, top, fontFamily: ANTON, fontSize: size, lineHeight: 1, color, letterSpacing: 2, whiteSpace: "nowrap", WebkitTextStroke: `${size * 0.075}px #000`, paintOrder: "stroke fill", filter: "drop-shadow(0 12px 10px rgba(0,0,0,0.75))" }}>{text}</div>
);
/** the drawn portrait of the America film (1148 × 1370, the eye on the viewer's right at (700, 339)), one eye glowing red */
export const Trump: React.FC<{ h: number; left: number; top: number }> = ({ h, left, top }) => {
  const k = h / 1370, x = left + 700 * k, y = top + 339 * k;
  const at = (w: number, hh: number): React.CSSProperties => ({ position: "absolute", left: x - (w * k) / 2, top: y - (hh * k) / 2, width: w * k, height: hh * k, borderRadius: "50%" });
  return (
    <>
      <Img src={staticFile("stories/05_America/thumbs/trump-navy.png")} style={{ position: "absolute", left, top, height: h, filter: "drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(-14px 0 22px rgba(0,0,0,0.75))" }} />
      <div style={{ ...at(230, 170), background: "radial-gradient(ellipse, rgba(255,0,0,0.85) 0%, rgba(240,0,0,0.5) 38%, rgba(220,0,0,0) 70%)" }} />
      <div style={{ ...at(330, 26), background: "radial-gradient(ellipse, rgba(255,120,100,0.95) 0%, rgba(255,30,20,0.55) 35%, rgba(255,0,0,0) 72%)" }} />
      <div style={{ ...at(84, 62), mixBlendMode: "screen", background: "radial-gradient(ellipse, #ff6a50 0%, rgba(255,20,10,0.9) 45%, rgba(255,0,0,0) 100%)" }} />
      <div style={{ ...at(24, 22), background: "radial-gradient(ellipse, #fff 0%, #fff2ee 45%, rgba(255,200,190,0) 100%)" }} />
    </>
  );
};
const BG = "#04204d";

/** the whole island left of the face, two clear lines of text below (YouTube's time badge sits bottom right) */
const Two: React.FC<{ a: string; b: string; size: number; top: number }> = ({ a, b, size, top }) => (
  <><Words text={a} size={size} left={44} top={top} color="#fff" /><Words text={b} size={size} left={44} top={top + size * 1.08} /></>
);
const Face: React.FC<{ a: string; b: string }> = ({ a, b }) => {
  const v = view(590, 478, 96), [x, y] = v.pt(...HAVANA);
  return <AbsoluteFill style={{ background: BG, overflow: "hidden" }}><Map v={v}><Burst x={x} y={y} r={90} /></Map><Trump h={1210} left={1085} top={34} /><Two a={a} b={b} size={168} top={704} /></AbsoluteFill>;
};
export const CuS1: React.FC = () => <Face a="WHY USA" b="ATTACKED CUBA?" />;
export const CuS2: React.FC = () => <Face a="USA ATTACKED" b="CUBA. AGAIN?" />;
export const CuS3: React.FC = () => {
  const v = view(965, 440, 150), [x, y] = v.pt(...HAVANA);
  return <AbsoluteFill style={{ background: BG, overflow: "hidden" }}><Map v={v}><Burst x={x} y={y} r={125} /></Map><Two a="WHY USA" b="ATTACKED CUBA?" size={180} top={676} /></AbsoluteFill>;
};

/** both presidents, the island and the strike between them. Díaz-Canel: painted from the user's portrait, expression unchanged */
const Both: React.FC<{ why?: boolean }> = ({ why }) => {
  const v = view(900, 520, 58), [x, y] = v.pt(...HAVANA);
  const mid = (size: number, top: number, kids: React.ReactNode) => (
    <div style={{ position: "absolute", left: 912 - 700, width: 1400, top, textAlign: "center", fontFamily: ANTON, fontSize: size, lineHeight: 1, letterSpacing: 2, whiteSpace: "nowrap", color: "#fff", WebkitTextStroke: `${size * 0.075}px #000`, paintOrder: "stroke fill", filter: "drop-shadow(0 10px 9px rgba(0,0,0,0.75))" }}>{kids}</div>
  );
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <Map v={v}><Burst x={x} y={y} r={80} /></Map>
      <Img src={staticFile("stories/001_WhyUsaAttackedCuba/thumbs/diaz-canel-drawn.png")} style={{ position: "absolute", left: -190, top: 46, height: 1150, filter: "drop-shadow(0 0 4px #fff) drop-shadow(0 0 5px #fff) drop-shadow(14px 0 22px rgba(0,0,0,0.75))" }} />
      <Trump h={1150} left={1140} top={40} />
      {mid(150, 52, <>USA BOMBS <span style={{ color: "#ffe11a" }}>CUBA</span></>)}
      {why ? mid(196, 826, <span style={{ color: "#ffe11a" }}>WHY?</span>) : null}
    </AbsoluteFill>
  );
};
export const CuS4: React.FC = () => <Both />;
export const CuS5: React.FC = () => <Both why />;
