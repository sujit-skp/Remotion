// 04 India — YouTube thumbnails (user, 2026-11-20), same style as 03 Israel's (src/stories/israel/thumbs.tsx): a relief
// map with India glowing red (Kashmir hatched as disputed — the film's rule), black title boxes, cut-out portraits.
//   Th1 — Modi + Rahul Gandhi (both)       INDIA · 2500 BC – 2026
//   Th2 — Modi, folded hands (single)       THE KHYBER PASS · 2,500 YEARS OF CONQUERORS   (NW map, the door pinned)
//   Th3 — Modi, folded hands (single)       THEY CAME. THEY STAYED.  (Greeks, Kushans, Turks, Mughals through the NW)
//   Th4 — Babur (archive, single)           CONQUERED? OR CHANGED?
// Portraits = the user's Flow/Gemini images (Stories/04_India/media/images/Thumbnails), cut out with rembg (CPU) →
// public/stories/04_India/thumbs/*-cut.png. Babur = archive c00_babur (British Museum portrait, public domain).
// Maps: in-sub.jpg (Blue Marble NG, 50–110°E, 3–40°N) over in-world.jpg (−12–125°E, −12–54°N) so the frame is always
// covered; both are linear in lon/lat, so one projection places both. Designed 1920×1080, rendered --scale=4 → 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import outl from "../../../public/maps/outline-in.json";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const O = outl as unknown as Record<string, number[][][]>;

interface MapFile {
  file: string;
  w: number;
  h: number;
  lonW: number;
  lonE: number;
  latS: number;
  latN: number;
}
const SUB: MapFile = { file: "maps/in-sub.jpg", w: 3840, h: 2545, lonW: 50, lonE: 110, latS: 3, latN: 40 };
const WORLD: MapFile = { file: "maps/in-world.jpg", w: 3840, h: 1982, lonW: -12, lonE: 125, latS: -12, latN: 54 };

type Pt = (lon: number, lat: number) => [number, number];
/** k = px per degree of latitude on screen; the lon scale keeps in-sub's own aspect (its parallel). (lon0, lat0) lands at (cx, cy). */
const view = (lon0: number, lat0: number, cx: number, cy: number, k: number) => {
  const kx = k * ((SUB.w / (SUB.lonE - SUB.lonW)) / (SUB.h / (SUB.latN - SUB.latS)));
  const pt: Pt = (lon, lat) => [cx + (lon - lon0) * kx, cy - (lat - lat0) * k];
  const place = (m: MapFile) => {
    const [l, t] = pt(m.lonW, m.latN);
    const [r, b] = pt(m.lonE, m.latS);
    return { left: l, top: t, width: r - l, height: b - t };
  };
  return { pt, place };
};
const ringD = (r: number[][], pt: Pt) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";

const MapBg: React.FC<{ lon0: number; lat0: number; cx: number; cy: number; k: number; id: string; children?: (pt: Pt) => React.ReactNode }> = ({
  lon0,
  lat0,
  cx,
  cy,
  k,
  id,
  children,
}) => {
  const { pt, place } = view(lon0, lat0, cx, cy, k);
  const india = O.india.map((r) => ringD(r, pt)).join(" ");
  const kash = O.kashmir.map((r) => ringD(r, pt)).join(" ");
  const grade = "saturate(1.3) contrast(1.15)";
  // a blurred, enlarged world map under everything, so no corner is ever empty (in-world ends at 125°E, which is on screen
  // at the top right when India sits left of centre)
  const w = place(WORLD);
  const Z = 1.8;
  const base = { left: cx + (w.left - cx) * Z, top: cy + (w.top - cy) * Z, width: w.width * Z, height: w.height * Z };
  return (
    <>
      <Img src={staticFile(WORLD.file)} style={{ position: "absolute", ...base, filter: `${grade} blur(10px) brightness(0.85)` }} />
      <Img
        src={staticFile(WORLD.file)}
        style={{
          position: "absolute",
          ...w,
          filter: grade,
          WebkitMaskImage: "linear-gradient(to right, #000 0, #000 94%, transparent 100%)",
          maskImage: "linear-gradient(to right, #000 0, #000 94%, transparent 100%)",
        }}
      />
      <Img
        src={staticFile(SUB.file)}
        style={{
          position: "absolute",
          ...place(SUB),
          filter: grade,
          WebkitMaskImage: "linear-gradient(to right, transparent 0, #000 4%, #000 96%, transparent 100%)",
          maskImage: "linear-gradient(to right, transparent 0, #000 4%, #000 96%, transparent 100%)",
        }}
      />
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <radialGradient id={`${id}-vig`} cx="0.45" cy="0.5" r="0.8">
            <stop offset="0.55" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.4} />
          </radialGradient>
          <pattern id={`${id}-hatch`} width={14} height={14} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width={14} height={14} fill="#ff8a7a" />
            <rect width={6} height={14} fill="#ffffff" />
          </pattern>
        </defs>
        <rect width={1920} height={1080} fill={`url(#${id}-vig)`} />
        <path d={india} fill="#ff2a1a" filter={`url(#${id}-glow)`} />
        <path d={india} fill="none" stroke="#ff3a2a" strokeWidth={18} opacity={0.8} filter={`url(#${id}-glow)`} />
        <path d={india} fill="#ec1c1c" fillOpacity={0.9} stroke="#fff" strokeWidth={4.5} strokeLinejoin="round" />
        <path d={kash} fill={`url(#${id}-hatch)`} fillOpacity={0.9} stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
        {children?.(pt)}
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

/** A cut-out by height; its left edge at `left`, its top at `top`. */
const Person: React.FC<{ img: string; h: number; left: number; top: number; front?: boolean }> = ({ img, h, left, top, front }) => (
  <Img
    src={staticFile(`stories/04_India/thumbs/${img}`)}
    style={{
      position: "absolute",
      left,
      top,
      height: h,
      filter: `${front ? "drop-shadow(-14px 0 16px rgba(0,0,0,0.75)) " : ""}drop-shadow(0 16px 28px rgba(0,0,0,0.6)) saturate(1.08) contrast(1.04)`,
    }}
  />
);

const arrowHead = (x1: number, y1: number, x2: number, y2: number, size = 34) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return [
    [x2, y2],
    [x2 - size * Math.cos(a - 0.5), y2 - size * Math.sin(a - 0.5)],
    [x2 - size * Math.cos(a + 0.5), y2 - size * Math.sin(a + 0.5)],
  ]
    .map((p) => p.map((v) => v.toFixed(1)).join(","))
    .join(" ");
};
const Arrow: React.FC<{ pts: [number, number][]; pt: Pt; color?: string }> = ({ pts, pt, color = "#ffd23a" }) => {
  const p = pts.map((q) => pt(...q));
  const [a, b, c] = p;
  const d = c ? `M ${a[0]} ${a[1]} Q ${b[0]} ${b[1]} ${c[0]} ${c[1]}` : `M ${a[0]} ${a[1]} L ${b[0]} ${b[1]}`;
  const tail = c ? b : a;
  const tip = c ?? b;
  return (
    <g>
      <path d={d} fill="none" stroke="#0b0b0b" strokeWidth={17} strokeLinecap="round" />
      <path d={d} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
      <polygon points={arrowHead(tail[0], tail[1], tip[0], tip[1], 38)} fill={color} stroke="#0b0b0b" strokeWidth={4} strokeLinejoin="round" />
    </g>
  );
};

const KHYBER: [number, number] = [71.2, 34.08];
const Star: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + Math.cos(a) * rr).toFixed(1)},${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
  return <polygon points={pts} fill="#ffd23a" stroke="#0b0b0b" strokeWidth={4} strokeLinejoin="round" />;
};

/** Th1 — both: Modi (left) + Rahul Gandhi (right) beside a glowing India. */
export const InTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg lon0={80} lat0={22} cx={600} cy={680} k={27} id="inth1" />
    <Person img="modi-cut.png" h={980} left={800} top={100} />
    <Person img="rahul-cut.png" h={1000} left={1270} top={110} front />
    {box("INDIA", 130, 30)}
    {box("2500 BC – 2026", 60, 200)}
  </AbsoluteFill>
);

/** Th2 — THE KHYBER PASS: the north-west door pinned on a closer map; Modi alone, folded hands. */
export const InTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg lon0={70} lat0={31} cx={520} cy={520} k={70} id="inth2">
      {(pt) => {
        const [x, y] = pt(...KHYBER);
        return (
          <g>
            <Arrow pts={[[63.2, 35.0], [67.0, 35.3], [70.7, 34.2]]} pt={pt} />
            <circle cx={x} cy={y} r={60} fill="none" stroke="#ffd23a" strokeWidth={6} opacity={0.9} />
            <Star x={x} y={y} />
          </g>
        );
      }}
    </MapBg>
    <Tag x={view(70, 31, 520, 520, 70).pt(...KHYBER)[0]} y={view(70, 31, 520, 520, 70).pt(...KHYBER)[1] + 72} text="THE DOOR" size={42} />
    <Person img="modi-namaste-cut.png" h={980} left={1000} top={100} />
    {box("THE KHYBER PASS", 104, 800)}
    {box("2,500 YEARS OF CONQUERORS", 54, 956)}
  </AbsoluteFill>
);

/** Th3 — THEY CAME. THEY STAYED.: four peoples' arrows through the north-west into India; Modi alone, folded hands. */
const PEOPLES: { name: string; pts: [number, number][]; ly: number }[] = [
  { name: "KUSHANS", pts: [[73.5, 39.3], [74.5, 35.0], [76.5, 29.5]], ly: -60 },
  { name: "TURKS", pts: [[63.5, 37.5], [69.0, 34.5], [77.5, 28.6]], ly: -60 },
  { name: "MUGHALS", pts: [[61.0, 34.0], [68.5, 33.0], [78.5, 27.4]], ly: -60 },
  { name: "GREEKS", pts: [[59.5, 30.3], [66.5, 30.5], [73.5, 28.3]], ly: 22 },
];
const TH3 = { lon0: 72, lat0: 27, cx: 560, cy: 600, k: 38 };
export const InTh3: React.FC = () => {
  const { pt } = view(TH3.lon0, TH3.lat0, TH3.cx, TH3.cy, TH3.k);
  return (
    <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
      <MapBg {...TH3} id="inth3">
        {(p) => PEOPLES.map((e) => <Arrow key={e.name} pts={e.pts} pt={p} />)}
      </MapBg>
      {PEOPLES.map((e) => {
        const [x, y] = pt(...e.pts[0]);
        return <Tag key={e.name} x={Math.max(110, x)} y={y + e.ly} text={e.name} size={36} />;
      })}
      <Person img="modi-namaste2-cut.png" h={980} left={1010} top={100} />
      {box("THEY CAME.", 104, 760)}
      {box("THEY STAYED.", 104, 900)}
    </AbsoluteFill>
  );
};

/** Th4 — CONQUERED? OR CHANGED?: Babur (archive portrait) beside India; he came through the Khyber in 1526. */
export const InTh4: React.FC = () => (
  <AbsoluteFill style={{ background: "#16447e", overflow: "hidden" }}>
    <MapBg lon0={80} lat0={22} cx={620} cy={680} k={27} id="inth4">
      {(pt) => {
        const [x, y] = pt(...KHYBER);
        return (
          <g>
            <Arrow pts={[[66.0, 35.2], [69.5, 35.0], [71.0, 34.3]]} pt={pt} />
            <Star x={x} y={y} r={20} />
          </g>
        );
      }}
    </MapBg>
    <Person img="babur-cut.png" h={1000} left={1080} top={80} />
    <Tag x={1480} y={1000} text="BABUR, 1526" size={44} />
    {box("CONQUERED?", 100, 30)}
    {box("OR CHANGED?", 100, 166)}
  </AbsoluteFill>
);
