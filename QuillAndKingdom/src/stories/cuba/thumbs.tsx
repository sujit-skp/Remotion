// 001 Cuba — YouTube thumbnails after the user's sample (media/images/Thumbnails/AmericaSampleTH.jpg, 2026-12-28):
// a relief map, the country glowing red, black title boxes, Díaz-Canel and Trump next to each other, Trump's eye glowing red.
//   Th1 — CUBA · 1898 – 2026      both on the right, Cuba glowing on the left
//   Th2 — WHY CUBA?               one on each side, Cuba glowing between them
//   Th3 — WHAT WAS THE REASON?    layout of Th1, the straits crossed by a target ring on Havana
//   Th4 — 90 MILES                layout of Th2, a line from Key West to Cuba
// Portraits: the user's own Gemini images, cleaned (gemini-dewm + heal) and redrawn as comics by tools/comic_cutout.py, so they
// read as drawings, never as photographs of a real meeting → ai-content: yes for every one of these thumbnails.
// Designed 1920×1080, rendered --scale=4.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import outl from "../../../public/maps/outline-us.json";
import land from "../../../public/maps/outline-us-land.json";

const { fontFamily: MONT } = loadFont("normal", { weights: ["900"], subsets: ["latin"] });
type Ring = number[][];
const CUBA = (outl as unknown as Record<string, Ring[]>).cuba;
const LAND = (land as unknown as { rings: Ring[] }).rings.filter((r) => r.length > 12 && r.some(([lo, la]) => lo > -95 && lo < -58 && la > 10 && la < 34));
const IMG = "stories/001_WhyUsaAttackedCuba/thumbs";

/** (−79.5°, 21.8°N) lands at (cx, cy); kx = px per degree of longitude, true at 22°N */
const view = (cx: number, cy: number, kx: number) => {
  const ky = kx / Math.cos((22 * Math.PI) / 180);
  const pt = (lo: number, la: number): [number, number] => [cx + (lo + 79.5) * kx, cy - (la - 21.8) * ky];
  const d = (rs: Ring[]) => rs.map((r) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z").join(" ");
  return { pt, cuba: d(CUBA), land: d(LAND) };
};
type V = ReturnType<typeof view>;

const MapBg: React.FC<{ id: string; v: V; children?: React.ReactNode }> = ({ id, v, children }) => {
  const [l, t] = v.pt(-92, 31), [r, b] = v.pt(-60, 12), [L, T] = v.pt(-170, 75), [R, B] = v.pt(-45, 5);
  return (
    <>
      <Img src={staticFile("maps/us-na.jpg")} style={{ position: "absolute", left: L, top: T, width: R - L, height: B - T, filter: "saturate(1.5) contrast(1.05) brightness(1.5)" }} />
      <Img src={staticFile("maps/us-carib.jpg")} style={{ position: "absolute", left: l, top: t, width: r - l, height: b - t, maskImage: "linear-gradient(to bottom, transparent 0%, #000 22%), linear-gradient(to right, transparent 0%, #000 12%)", maskComposite: "intersect", filter: "saturate(1.5) contrast(1.05) brightness(1.5)" }} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`${id}-g`} x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="22" /></filter>
          <mask id={`${id}-sea`}><rect x={-400} y={-400} width={2800} height={1900} fill="#fff" /><path d={v.land} fill="#000" /></mask>
          <radialGradient id={`${id}-v`} cx="0.42" cy="0.6" r="0.85"><stop offset="0.5" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.45} /></radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#0a55c4" opacity={0.62} mask={`url(#${id}-sea)`} />
        <path d={v.land} fill="none" stroke="#8fd8ff" strokeWidth={10} opacity={0.35} filter={`url(#${id}-g)`} />
        <path d={v.land} fill="none" stroke="#e8f6ff" strokeWidth={1.6} opacity={0.55} />
        <rect width={1920} height={1080} fill={`url(#${id}-v)`} />
        <path d={v.cuba} fill="#ff2a1a" filter={`url(#${id}-g)`} /><path d={v.cuba} fill="none" stroke="#ff3a2a" strokeWidth={26} opacity={0.85} filter={`url(#${id}-g)`} />
        <path d={v.cuba} fill="#ec1c1c" fillOpacity={0.9} stroke="#fff" strokeWidth={5} strokeLinejoin="round" />
        {children}
      </svg>
    </>
  );
};

/** the America film's red eye: a halo the size of the eye socket, a bright iris, a white-hot point */
const EyeGlow: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const at = (w: number, h: number): React.CSSProperties => ({ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%" });
  return (
    <>
      <div style={{ ...at(150 * s, 108 * s), background: "radial-gradient(ellipse, rgba(255,0,0,0.8) 0%, rgba(235,0,0,0.5) 35%, rgba(220,0,0,0) 70%)" }} />
      <div style={{ ...at(62 * s, 48 * s), mixBlendMode: "screen", background: "radial-gradient(ellipse, rgba(255,90,70,1) 0%, rgba(255,20,10,0.85) 45%, rgba(255,0,0,0) 100%)" }} />
      <div style={{ ...at(15 * s, 13 * s), background: "radial-gradient(ellipse, #ffffff 0%, #fff2ee 40%, rgba(255,200,190,0) 100%)" }} />
    </>
  );
};
const SHADOW = "drop-shadow(-12px 0 16px rgba(0,0,0,0.7)) drop-shadow(0 16px 28px rgba(0,0,0,0.55))";
/** cut-outs by height; Trump is 1500 × 1970 with the eye on the viewer's right at (975, 383), Díaz-Canel 1559 × 2111 */
const Trump: React.FC<{ h: number; left: number; top: number }> = ({ h, left, top }) => (
  <><Img src={staticFile(`${IMG}/trump-comic.png`)} style={{ position: "absolute", left, top, height: h, filter: SHADOW }} /><EyeGlow x={left + (975 * h) / 1970} y={top + (383 * h) / 1970} s={h / 1060} /></>
);
const Canel: React.FC<{ h: number; left: number; top: number }> = ({ h, left, top }) => (
  <Img src={staticFile(`${IMG}/diaz-canel-comic.png`)} style={{ position: "absolute", left, top, height: h, filter: SHADOW }} />
);
const Box: React.FC<{ text: string; size: number; top: number; left?: number }> = ({ text, size, top, left }) => (
  <div style={{ position: "absolute", left: left ?? 0, right: left === undefined ? 0 : undefined, top, display: "flex", justifyContent: "center" }}>
    <div style={{ padding: `${size * 0.1}px ${size * 0.2}px ${size * 0.12}px`, background: "#0b0b0b", boxShadow: "0 10px 24px rgba(0,0,0,0.5)", fontFamily: MONT, fontWeight: 900, fontSize: size, lineHeight: 1, color: "#fff", letterSpacing: 1, whiteSpace: "nowrap" }}>{text}</div>
  </div>
);
const BG = "#0a3f96";
const V1 = view(445, 780, 70), V2 = view(952, 800, 54);

export const CuTh1: React.FC = () => (
  <AbsoluteFill style={{ background: BG, overflow: "hidden" }}><MapBg id="cu1" v={V1} /><Canel h={940} left={800} top={150} /><Trump h={1030} left={1130} top={60} /><Box text="CUBA" size={170} top={34} left={34} /><Box text="1898 – 2026" size={78} top={262} left={34} /></AbsoluteFill>
);
export const CuTh2: React.FC = () => (
  <AbsoluteFill style={{ background: BG, overflow: "hidden" }}><MapBg id="cu2" v={V2} /><Trump h={890} left={-60} top={200} /><Canel h={890} left={1263} top={200} /><Box text="WHY CUBA?" size={150} top={30} /></AbsoluteFill>
);
export const CuTh3: React.FC = () => {
  const [x, y] = V1.pt(-82.36, 23.13);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <MapBg id="cu3" v={V1}><g stroke="#ffe14a" strokeWidth={9} fill="none"><circle cx={x} cy={y} r={58} /><path d={`M ${x - 88} ${y} H ${x - 30} M ${x + 30} ${y} H ${x + 88} M ${x} ${y - 88} V ${y - 30} M ${x} ${y + 30} V ${y + 88}`} /></g></MapBg>
      <Canel h={940} left={800} top={150} /><Trump h={1030} left={1130} top={60} /><Box text="WHAT WAS" size={104} top={34} left={34} /><Box text="THE REASON?" size={104} top={176} left={34} />
    </AbsoluteFill>
  );
};
export const CuTh4: React.FC = () => {
  const [x0, y0] = V2.pt(-81.78, 24.5), [x1, y1] = V2.pt(-81.7, 23.25);
  return (
    <AbsoluteFill style={{ background: BG, overflow: "hidden" }}>
      <MapBg id="cu4" v={V2}><path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#0b0b0b" strokeWidth={22} strokeLinecap="round" /><path d={`M ${x0} ${y0} L ${x1} ${y1}`} stroke="#ffe14a" strokeWidth={13} strokeLinecap="round" /></MapBg>
      <Trump h={890} left={-60} top={200} /><Canel h={890} left={1263} top={200} /><Box text="90 MILES" size={160} top={30} />
    </AbsoluteFill>
  );
};
