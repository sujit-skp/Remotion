// 07 Japan — YouTube thumbnails, after the user's references (Stories/07_Japan/media/images/Thumbnails/: ChatGPT layouts —
// a relief map with Japan glowing red on the diagonal, black title boxes top-left, a figure on the right). The references
// are AI images and put real people (Takaichi, Modi) in made-up scenes, so these use REAL photos only (Takaichi's
// official portrait, CC BY 4.0, and the film's archive prints): ai-content stays "no". Their "660 BC – 2027" is not in the
// film (it starts "at least thirty thousand years ago" and ends "at the end of 2026"), so the text follows the film.
//   JpTh1 — JAPAN · 30,000 YEARS: map + the official Takaichi portrait, framed
//   JpTh2 — HOW?: Saigō Takamori (1877 print) "1877" → Takaichi "2026"
//   JpTh3 — 19 YEARS: Hiroshima 1945 → Tokyo Olympics 1964
//   JpTh4 — JAPAN · REINVENTED 4 TIMES: map + the host pointing at it
// Maps: jp-japan (sharp) over jp-asia over a blurred, enlarged us-world, all linear in lon/lat, so one projection places
// them. Designed 1920×1080, rendered --scale=4 → 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import outl from "../../../public/maps/outline-jp.json";
import { Host } from "../../branding/HostV4";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const O = outl as unknown as Record<string, number[][][]>;

interface MapFile {
  file: string;
  lonW: number;
  lonE: number;
  latS: number;
  latN: number;
}
const JAPAN: MapFile = { file: "maps/jp-japan.jpg", lonW: 122, lonE: 150, latS: 24, latN: 46 };
const ASIA: MapFile = { file: "maps/jp-asia.jpg", lonW: 70, lonE: 160, latS: 0, latN: 60 };
const WORLD: MapFile = { file: "maps/us-world.jpg", lonW: -170, lonE: 190, latS: -56, latN: 76 };

type Pt = (lon: number, lat: number) => [number, number];
interface View {
  cx: number;
  cy: number;
  place: (m: MapFile) => { left: number; top: number; width: number; height: number };
  japan: string;
}
/** (138°E, 37.5°N) — the middle of Japan — lands at (cx, cy); k = px per degree of latitude; equirectangular, true at 37.5°N. */
const makeView = (cx: number, cy: number, k: number): View => {
  const kx = k * Math.cos((37.5 * Math.PI) / 180);
  const pt: Pt = (lon, lat) => [cx + (lon - 138) * kx, cy - (lat - 37.5) * k];
  const place = (m: MapFile) => {
    const [l, t] = pt(m.lonW, m.latN);
    const [r, b] = pt(m.lonE, m.latS);
    return { left: l, top: t, width: r - l, height: b - t };
  };
  const ringD = (r: number[][]) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";
  return { cx, cy, place, japan: O.japan.map(ringD).join(" ") };
};
// Japan from Kyushu (bottom-left) to Hokkaido (top-right) across the left two thirds, below the title boxes.
const V1 = makeView(700, 640, 54);
// Th4: Japan further right, the host on its left pointing at it.
const V4 = makeView(1200, 600, 50);

const EDGES = "linear-gradient(to right, transparent 0, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 6%, #000 94%, transparent 100%)";
// the sharp Japan map has a much darker sea than the Asia map: fade it in over a wide band so no seam shows
const SOFT = "linear-gradient(to right, transparent 0, #000 30%, #000 80%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 25%, #000 80%, transparent 100%)";
const masked = (v: View, m: MapFile, filter: string, edges = EDGES): React.CSSProperties => ({
  position: "absolute",
  ...v.place(m),
  filter,
  WebkitMaskImage: edges,
  maskImage: edges,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
});

const MapBg: React.FC<{ id: string; v?: View }> = ({ id, v = V1 }) => {
  const grade = "saturate(1.35) contrast(1.15)";
  const w = v.place(WORLD);
  const Z = 1.8;
  const base = { left: v.cx + (w.left - v.cx) * Z, top: v.cy + (w.top - v.cy) * Z, width: w.width * Z, height: w.height * Z };
  return (
    <>
      <Img src={staticFile(WORLD.file)} style={{ position: "absolute", ...base, filter: `${grade} blur(10px) brightness(0.85)` }} />
      <Img src={staticFile(WORLD.file)} style={masked(v, WORLD, `${grade} blur(1.5px)`)} />
      <Img src={staticFile(ASIA.file)} style={masked(v, ASIA, grade)} />
      <Img src={staticFile(JAPAN.file)} style={masked(v, JAPAN, grade, SOFT)} />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="20" />
          </filter>
          <radialGradient id={`${id}-vig`} cx="0.4" cy="0.55" r="0.8">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.4} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill={`url(#${id}-vig)`} />
        <path d={v.japan} fill="#ff2a1a" filter={`url(#${id}-glow)`} />
        <path d={v.japan} fill="none" stroke="#ff3a2a" strokeWidth={16} opacity={0.8} filter={`url(#${id}-glow)`} />
        <path d={v.japan} fill="#ec1c1c" fillOpacity={0.88} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
      </svg>
    </>
  );
};

const box = (text: string, size: number, top: number, left = 34): React.ReactNode => (
  <div
    style={{
      position: "absolute",
      left,
      top,
      padding: `${Math.round(size * 0.1)}px ${Math.round(size * 0.2)}px ${Math.round(size * 0.12)}px`,
      background: "#0b0b0b",
      boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
      fontFamily: MONT,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      color: "#fff",
      letterSpacing: 1,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

const Tag: React.FC<{ x: number; y: number; text: string; size?: number }> = ({ x, y, text, size = 40 }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translateX(-50%)",
      padding: "6px 18px 8px",
      background: "#fff",
      color: "#0b0b0b",
      fontFamily: MONT,
      fontWeight: 900,
      fontSize: size,
      letterSpacing: 1,
      lineHeight: 1,
      boxShadow: "0 8px 18px rgba(0,0,0,0.5)",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

/** A framed photo print (white border, shadow, slight tilt); `w` is the photo's width, its height follows `aspect` (h/w). */
const Print: React.FC<{ src: string; w: number; aspect: number; left: number; top: number; tilt: number; crop?: number }> = ({ src, w, aspect, left, top, tilt, crop = 1 }) => {
  const h = Math.round(w * aspect * crop);
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        padding: 16,
        background: "#fbf7ee",
        boxShadow: "0 22px 50px rgba(0,0,0,0.6), 0 0 0 3px rgba(0,0,0,0.25)",
        transform: `rotate(${tilt}deg)`,
      }}
    >
      <div style={{ width: w, height: h, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ display: "block", width: w, height: Math.round(w * aspect), filter: "saturate(1.08) contrast(1.05)" }} />
      </div>
    </div>
  );
};

const IMG = (f: string) => `stories/07_Japan/${f}`;
const TAKAICHI = IMG("c16_takaichi.jpg");
const TAKAICHI_ASPECT = 1484 / 1148;
const SAIGO = IMG("c11_satsuma.png");
const SAIGO_ASPECT = 1800 / 1195;
const HIROSHIMA = IMG("c14_hiroshima_cloud.jpg");
const HIROSHIMA_ASPECT = 2264 / 1920;
const OLYMPICS = IMG("c15_olympics.jpg");
const OLYMPICS_ASPECT = 1000 / 702;

/** Th1 — the references' layout: JAPAN · 30,000 YEARS, the official Takaichi portrait framed on the right. */
export const JpTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="jpth1" />
    <Print src={TAKAICHI} w={560} aspect={TAKAICHI_ASPECT} crop={0.88} left={1250} top={150} tilt={3} />
    {box("JAPAN", 150, 30)}
    {box("30,000 YEARS", 64, 222)}
  </AbsoluteFill>
);

/** Th2 — HOW?: the last samurai, 1877 → the first woman prime minister, 2026. */
export const JpTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="jpth2" />
    <Print src={SAIGO} w={330} aspect={SAIGO_ASPECT} crop={0.82} left={1120} top={230} tilt={-4} />
    <Print src={TAKAICHI} w={360} aspect={TAKAICHI_ASPECT} crop={0.88} left={1500} top={215} tilt={4} />
    <Tag x={1301} y={720} text="1877" size={64} />
    <Tag x={1696} y={720} text="2026" size={64} />
    {box("HOW?", 150, 30)}
  </AbsoluteFill>
);

/** Th3 — 19 YEARS: Hiroshima, 1945 → the Tokyo Olympics, 1964. */
export const JpTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="jpth3" />
    <Print src={HIROSHIMA} w={360} aspect={HIROSHIMA_ASPECT} crop={0.9} left={1100} top={250} tilt={-4} />
    <Print src={OLYMPICS} w={320} aspect={OLYMPICS_ASPECT} crop={0.85} left={1515} top={225} tilt={4} />
    <Tag x={1296} y={735} text="1945" size={64} />
    <Tag x={1691} y={735} text="1964" size={64} />
    {box("19 YEARS", 140, 30)}
  </AbsoluteFill>
);

/** Th4 — JAPAN · REINVENTED 4 TIMES, the channel's host pointing at the glowing islands. */
export const JpTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="jpth4" v={V4} />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Host x={260} y={1050} scale={0.95} mood="happy" point={88} />
    </svg>
    {box("JAPAN", 150, 30)}
    {box("REINVENTED 4×", 64, 222)}
  </AbsoluteFill>
);
