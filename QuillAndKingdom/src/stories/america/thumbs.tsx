// 05 America — YouTube thumbnails, after the user's sample (Stories/05_America/media/images/Thumbnails/AmericaSampleTH.jpg):
// a relief map with the United States (Alaska too) glowing red, black title boxes top-left, Trump on the right.
//   Th1 — comic-style Trump (the sample's layout)   AMERICA · 1776 – 2026
//   Th2 — Trump in a navy suit (comic style)          NEARLY DIED · 5 TIMES
//   Th3 — the official Jan 2025 portrait, framed      AMERICA · 250 YEARS
//   Th4 — Washington (Gilbert Stuart, PD) "1776" + the official portrait "2026"   HOW?
//   Th5 — comic Biden (left) + comic Trump (right), the sample's layout          AMERICA · 1776 – 2026
// Th1, Th2 and Th5 give Trump the sample's red glowing left eye (user, 2026-11-24).
// Th1/Th2/Th5 use the user's AI-looking illustrations (ai-content: yes when chosen); Th3/Th4 use real portraits only.
// Images: public/stories/05_America/thumbs/ (hard links to media/images/Thumbnails), c00_washington.jpg (archive).
// Maps: us-conus (sharp CONUS) over us-na (North America) over a blurred, enlarged us-world, so no corner is ever empty;
// all three are linear in lon/lat, so one projection places them. Designed 1920×1080, rendered --scale=4 → 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import outl from "../../../public/maps/outline-us.json";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const O = outl as unknown as Record<string, number[][][]>;

interface MapFile {
  file: string;
  lonW: number;
  lonE: number;
  latS: number;
  latN: number;
}
const CONUS: MapFile = { file: "maps/us-conus.jpg", lonW: -128, lonE: -64, latS: 23, latN: 51 };
const NA: MapFile = { file: "maps/us-na.jpg", lonW: -170, lonE: -45, latS: 5, latN: 75 };
const WORLD: MapFile = { file: "maps/us-world.jpg", lonW: -170, lonE: 190, latS: -56, latN: 76 };

type Pt = (lon: number, lat: number) => [number, number];
interface View {
  cx: number;
  cy: number;
  pt: Pt;
  place: (m: MapFile) => { left: number; top: number; width: number; height: number };
  usa: string;
}
// Hawaii would sit cut off at the bottom-left edge, and the western Aleutians run off the left edge: leave both out
// (the sample does the same); everything else of the United States glows.
const offFrame = (r: number[][]) => r.every(([lo, la]) => (la < 25 && lo < -150) || lo < -168 || lo > 0);
const keepAll = (r: number[][]) => !offFrame(r);
/** Only the lower 48 (for layouts where Alaska would hide behind a portrait). */
const keep48 = (r: number[][]) => r.some(([lo, la]) => lo > -130 && lo < -60 && la > 24 && la < 50);
/** (−100°, 47°N) lands at (cx, cy); kx = px per degree of longitude; equirectangular, true at 45°N. */
const makeView = (cx: number, cy: number, kx: number, keep = keepAll): View => {
  const k = kx / Math.cos((45 * Math.PI) / 180);
  const pt: Pt = (lon, lat) => [cx + (lon + 100) * kx, cy - (lat - 47) * k];
  const place = (m: MapFile) => {
    const [l, t] = pt(m.lonW, m.latN);
    const [r, b] = pt(m.lonE, m.latS);
    return { left: l, top: t, width: r - l, height: b - t };
  };
  const ringD = (r: number[][]) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";
  return { cx, cy, pt, place, usa: O.usa.filter(keep).map(ringD).join(" ") };
};
// Maine's coast (−67°) near x = 1100, Alaska's west coast inside the left edge, Alaska's top below the title boxes.
const V1 = makeView(1100 - 33 * 10.4, 660, 10.4);
// Th5: the lower 48 centred between two portraits (its middle, −96° / 38°N, at about x 924, y 720).
const V5 = makeView(890, 612, 8.5, keep48);

const EDGES = "linear-gradient(to right, transparent 0, #000 5%, #000 95%, transparent 100%), linear-gradient(to bottom, transparent 0, #000 6%, #000 94%, transparent 100%)";
const masked = (v: View, m: MapFile, filter: string): React.CSSProperties => ({
  position: "absolute",
  ...v.place(m),
  filter,
  WebkitMaskImage: EDGES,
  maskImage: EDGES,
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
      <Img src={staticFile(NA.file)} style={masked(v, NA, grade)} />
      <Img src={staticFile(CONUS.file)} style={masked(v, CONUS, grade)} />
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
        <path d={v.usa} fill="#ff2a1a" filter={`url(#${id}-glow)`} />
        <path d={v.usa} fill="none" stroke="#ff3a2a" strokeWidth={16} opacity={0.8} filter={`url(#${id}-glow)`} />
        <path d={v.usa} fill="#ec1c1c" fillOpacity={0.88} stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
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

/** The cut-out images: file, natural height, and (for Trump) the centre of his left eye — the viewer's right — in image px. */
interface Portrait {
  img: string;
  natH: number;
  eye?: [number, number];
}
const TRUMP_COMIC: Portrait = { img: "trump-comic.png", natH: 1370, eye: [692, 345] };
const TRUMP_NAVY: Portrait = { img: "trump-navy.png", natH: 1370, eye: [700, 339] };
const BIDEN_COMIC: Portrait = { img: "biden-comic.png", natH: 1402 };

/** A red glowing eye like the user's sample: a tight saturated red halo about the size of the eye socket, a brighter red
 * glow on the iris and a small white-hot pinpoint, centred on (x, y); s = 1 at a 1060-px-tall portrait. */
const EyeGlow: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => {
  const at = (w: number, h: number): React.CSSProperties => ({ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%" });
  return (
    <>
      <div style={{ ...at(132 * s, 96 * s), background: "radial-gradient(ellipse, rgba(255,0,0,0.78) 0%, rgba(235,0,0,0.5) 35%, rgba(220,0,0,0) 70%)" }} />
      <div style={{ ...at(54 * s, 42 * s), mixBlendMode: "screen", background: "radial-gradient(ellipse, rgba(255,90,70,1) 0%, rgba(255,20,10,0.85) 45%, rgba(255,0,0,0) 100%)" }} />
      <div style={{ ...at(13 * s, 11 * s), background: "radial-gradient(ellipse, #ffffff 0%, #fff2ee 40%, rgba(255,200,190,0) 100%)" }} />
    </>
  );
};

/** A transparent cut-out by height; its left edge at `left`, its top at `top`; `glow` lights the portrait's eye. */
const Cutout: React.FC<{ p: Portrait; h: number; left: number; top: number; glow?: boolean }> = ({ p, h, left, top, glow }) => {
  const s = h / p.natH;
  return (
    <>
      <Img
        src={staticFile(`stories/05_America/thumbs/${p.img}`)}
        style={{
          position: "absolute",
          left,
          top,
          height: h,
          filter: "drop-shadow(-12px 0 16px rgba(0,0,0,0.7)) drop-shadow(0 16px 28px rgba(0,0,0,0.6))",
        }}
      />
      {glow && p.eye && <EyeGlow x={left + p.eye[0] * s} y={top + p.eye[1] * s} s={h / 1060} />}
    </>
  );
};

/** A row of black title boxes centred on the frame. */
const centreBox = (text: string, size: number, top: number): React.ReactNode => (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center" }}>
    <div
      style={{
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

const OFFICIAL = "stories/05_America/thumbs/trump-official.jpg";
const OFFICIAL_ASPECT = 3300 / 2550;
const WASHINGTON = "stories/05_America/c00_washington.jpg";
const WASHINGTON_ASPECT = 2331 / 1920;

/** Th1 — the sample's layout: AMERICA · 1776 – 2026, comic-style Trump. */
export const UsTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="usth1" />
    <Cutout p={TRUMP_COMIC} h={1060} left={1040} top={50} glow />
    {box("AMERICA", 130, 30)}
    {box("1776 – 2026", 60, 200)}
  </AbsoluteFill>
);

/** Th2 — NEARLY DIED · 5 TIMES, Trump in a navy suit. */
export const UsTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="usth2" />
    <Cutout p={TRUMP_NAVY} h={1060} left={1040} top={50} glow />
    {box("NEARLY DIED", 104, 30)}
    {box("5 TIMES", 104, 170)}
  </AbsoluteFill>
);

/** Th3 — AMERICA · 250 YEARS, the official portrait framed. */
export const UsTh3: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="usth3" />
    <Print src={OFFICIAL} w={600} aspect={OFFICIAL_ASPECT} crop={0.92} left={1220} top={130} tilt={3} />
    {box("AMERICA", 130, 30)}
    {box("250 YEARS", 60, 200)}
  </AbsoluteFill>
);

/** Th4 — HOW?: Washington, 1776 → Trump, 2026. */
export const UsTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="usth4" />
    <Print src={WASHINGTON} w={330} aspect={WASHINGTON_ASPECT} crop={0.95} left={1125} top={240} tilt={-4} />
    <Print src={OFFICIAL} w={330} aspect={OFFICIAL_ASPECT} crop={0.9} left={1515} top={225} tilt={4} />
    <Tag x={1306} y={720} text="1776" size={64} />
    <Tag x={1696} y={720} text="2026" size={64} />
    {box("HOW?", 150, 30)}
  </AbsoluteFill>
);

/** Th5 — AMERICA · 1776 – 2026: Biden (left) and Trump with the glowing eye (right), the lower 48 glowing between them. */
export const UsTh5: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg id="usth5" v={V5} />
    <Cutout p={BIDEN_COMIC} h={880} left={-40} top={250} />
    <Cutout p={TRUMP_COMIC} h={920} left={1169} top={210} glow />
    {centreBox("AMERICA", 116, 30)}
    {centreBox("1776 – 2026", 54, 192)}
  </AbsoluteFill>
);
