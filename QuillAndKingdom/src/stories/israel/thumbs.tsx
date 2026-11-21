// 03 Israel — YouTube thumbnails (user, 2026-11-20), after the user's sample (Stories/03_Israel/media/images/Thumbnail/
// IsrealSampleTh.jpg): a relief map of the region with Israel glowing red, black title boxes, and real-looking portraits
// with one glowing red eye (the PREVIEW-not-for-upload-th1 look).
//   Th1 — Netanyahu (left) + Gadi Eisenkot, Gadi's red left eye.
//   Th2–Th4 — one person each (user: "one has both, now two … with singles"); archive images allowed.
// Portraits = the user's Flow/Gemini images, cut out with rembg (CPU) → public/stories/03_Israel/thumbs/*-cut.png.
// Map = NASA Blue Marble NG il-mideast.jpg (the film's). Israel / West Bank / Gaza from outline-il.json.
// Designed at 1920×1080, rendered --scale=4 → 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import il from "../../../public/maps/outline-il.json";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const IL = il as unknown as Record<string, number[][][]>;

// map placement: il-mideast.jpg (NASA Blue Marble NG topo + bathy, the sample's relief look) is 3840×3232 for 40° lon
// (22–62°E) × 30° lat (12–42°N); shown at scale s with lon 35.0 / lat 31.4 (Israel) at (cx, cy)
const MAP = { file: "maps/il-mideast.jpg", w: 3840, h: 3232, lon0: 22, lat1: 42, kx: 96, ky: 107.73 };
type Pt = (lon: number, lat: number) => [number, number];
const proj = (cx: number, cy: number, s: number) => {
  const left = cx - (35.0 - MAP.lon0) * MAP.kx * s;
  const top = cy - (MAP.lat1 - 31.4) * MAP.ky * s;
  const pt: Pt = (lon, lat) => [left + (lon - MAP.lon0) * MAP.kx * s, top + (MAP.lat1 - lat) * MAP.ky * s];
  return { left, top, pt };
};
const ringD = (r: number[][], pt: Pt) => r.map(([lo, la], i) => `${i ? "L" : "M"}${pt(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";

/** The relief map with Israel glowing red (Israel solid red; West Bank and Gaza a lighter red with their own white lines). */
const MapBg: React.FC<{ cx: number; cy: number; s: number; id: string; children?: (pt: Pt) => React.ReactNode }> = ({ cx, cy, s, id, children }) => {
  const { left, top, pt } = proj(cx, cy, s);
  const isr = IL.israel.map((r) => ringD(r, pt)).join(" ");
  const terr = [...IL.westBank, ...IL.gaza].map((r) => ringD(r, pt)).join(" ");
  return (
    <>
      <Img
        src={staticFile(MAP.file)}
        style={{ position: "absolute", left, top, width: MAP.w * s, height: MAP.h * s, filter: "saturate(1.3) contrast(1.15)" }}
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
        </defs>
        <rect width={1920} height={1080} fill={`url(#${id}-vig)`} />
        <path d={`${isr} ${terr}`} fill="#ff2a1a" filter={`url(#${id}-glow)`} />
        <path d={`${isr} ${terr}`} fill="none" stroke="#ff3a2a" strokeWidth={18} opacity={0.8} filter={`url(#${id}-glow)`} />
        <path d={isr} fill="#ec1c1c" fillOpacity={0.9} stroke="#fff" strokeWidth={4.5} strokeLinejoin="round" />
        <path d={terr} fill="#ff6a5a" fillOpacity={0.88} stroke="#fff" strokeWidth={3.5} strokeLinejoin="round" />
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

/** A small white label (place names, who a statue is). x is its centre. */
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

/** A cut-out placed by its scale; children are drawn in the cut-out's own pixel space (for the eye glow). */
const Person: React.FC<{ img: string; w: number; h: number; left: number; top: number; scale: number; front?: boolean; children?: React.ReactNode }> = ({
  img,
  w,
  h,
  left,
  top,
  scale,
  front,
  children,
}) => (
  <div style={{ position: "absolute", left, top, width: w * scale, height: h * scale }}>
    <Img
      src={staticFile(`stories/03_Israel/thumbs/${img}`)}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        filter: `${front ? "drop-shadow(-14px 0 16px rgba(0,0,0,0.75)) " : ""}drop-shadow(0 16px 28px rgba(0,0,0,0.6)) saturate(1.08) contrast(1.04)`,
      }}
    />
    {children ? (
      <svg viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
        {children}
      </svg>
    ) : null}
  </div>
);

/** The red eye like Trump's in PREVIEW-not-for-upload-th1.png (user, 2026-11-20): an intense pure-red glow over the eye area
 *  (multiplied in, so the eye itself stays visible — user: "eye little visible"), a small white-hot dot with a red ring, and
 *  a thin red light streak across the face. Sizes are in the cut-out's pixels; k scales it to a bigger/smaller face. */
export const RedEye: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <defs>
      <radialGradient id="ilth-red">
        <stop offset="0" stopColor="#ff0000" stopOpacity={0.95} />
        <stop offset="0.45" stopColor="#ff0a0a" stopOpacity={0.75} />
        <stop offset="1" stopColor="#ff0000" stopOpacity={0} />
      </radialGradient>
      <filter id="ilth-soft" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation={6} />
      </filter>
      <filter id="ilth-streakblur" x="-10%" y="-400%" width="120%" height="900%">
        <feGaussianBlur stdDeviation="1.6 2.2" />
      </filter>
      <linearGradient id="ilth-streak" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ff0000" stopOpacity={0} />
        <stop offset="0.5" stopColor="#ff1010" stopOpacity={0.85} />
        <stop offset="1" stopColor="#ff0000" stopOpacity={0} />
      </linearGradient>
    </defs>
    <ellipse cx={0} cy={4} rx={78} ry={62} fill="url(#ilth-red)" style={{ mixBlendMode: "multiply" }} />
    <ellipse cx={0} cy={4} rx={70} ry={54} fill="url(#ilth-red)" opacity={0.35} style={{ mixBlendMode: "screen" }} />
    <ellipse cx={0} cy={0} rx={190} ry={4.5} fill="url(#ilth-streak)" filter="url(#ilth-streakblur)" />
    <circle cx={0} cy={0} r={11} fill="#ff2a2a" opacity={0.8} filter="url(#ilth-soft)" />
    <circle cx={0} cy={0} r={6} fill="#ff6a6a" />
    <circle cx={0} cy={0} r={4} fill="#fff" />
  </g>
);

// cut-out sizes (px) and the pupils the red eye sits on: always the LEFT eye (= viewer's right; user 2026-11-20)
const NET = { img: "netanyahu-cut.png", w: 1536, h: 1470, eye: [695, 432] as [number, number] };
const GADI = { img: "gadi-cut.png", w: 1199, h: 1459, eye: [625, 271] as [number, number] };
const GADI2 = { img: "gadi2-cut.png", w: 1308, h: 1455, eye: [632, 279] as [number, number] }; // office portrait
const THUT = { img: "thutmose-cut.png", w: 985, h: 2406 }; // Luxor Museum statue (archive c00_thutmose, CC BY-SA 4.0)

export const IlTh1: React.FC = () => (
  <AbsoluteFill style={{ background: "#1d5fa8", overflow: "hidden" }}>
    <MapBg cx={600} cy={540} s={1.15} id="ilth1" />
    <Person img={NET.img} w={NET.w} h={NET.h} scale={0.66} left={710} top={110} />
    <Person img={GADI.img} w={GADI.w} h={GADI.h} scale={0.99} left={1060} top={118} front>
      <RedEye x={GADI.eye[0]} y={GADI.eye[1]} />
    </Person>
    {box("ISRAEL", 150, 30)}
    {box("1457 BC – 2026", 66, 228)}
  </AbsoluteFill>
);

/** Th2 — ARMAGEDDON: the real aerial photo of Tel Megiddo (Har Megiddo → "Armageddon"), graded dark and hot; Gadi alone. */
export const IlTh2: React.FC = () => (
  <AbsoluteFill style={{ background: "#1a0a06", overflow: "hidden" }}>
    <Img
      src={staticFile("stories/03_Israel/thumbs/megiddo.jpg")}
      style={{ position: "absolute", left: -760, top: -250, width: 2700, filter: "brightness(0.62) contrast(1.25) saturate(1.25) sepia(0.35) hue-rotate(-12deg)" }}
    />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "linear-gradient(to top, rgba(150,10,0,0.55), rgba(150,10,0,0) 55%), radial-gradient(ellipse at 35% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)",
      }}
    />
    <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <ellipse cx={725} cy={578} rx={260} ry={100} fill="none" stroke="#ff2a1a" strokeWidth={9} />
    </svg>
    <Tag x={725} y={700} text="TEL MEGIDDO" />
    <Person img={GADI2.img} w={GADI2.w} h={GADI2.h} scale={0.86} left={975} top={86}>
      <RedEye x={GADI2.eye[0]} y={GADI2.eye[1]} k={1.1} />
    </Person>
    {box("ARMAGEDDON", 128, 30)}
    {box("34 BATTLES · ONE HILL", 60, 200)}
  </AbsoluteFill>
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

/** Th3 — EVERY EMPIRE WANTED IT: a wider map, four empires' arrows converging on Israel; Netanyahu alone, red left eye. */
const EMPIRES: { name: string; from: [number, number]; via: [number, number]; to: [number, number]; ly: number }[] = [
  { name: "ROME", from: [25.4, 34.6], via: [30.5, 34.0], to: [34.4, 32.6], ly: -62 },
  { name: "OTTOMANS", from: [32.5, 37.4], via: [35.4, 35.8], to: [35.3, 33.2], ly: -55 },
  { name: "BRITAIN", from: [25.4, 32.3], via: [30.0, 31.9], to: [34.2, 31.6], ly: 18 },
  { name: "EGYPT", from: [30.6, 28.4], via: [32.4, 29.6], to: [34.3, 30.7], ly: 22 },
];
const TH3 = { cx: 640, cy: 470, s: 0.62 };
export const IlTh3: React.FC = () => {
  const { pt } = proj(TH3.cx, TH3.cy, TH3.s);
  return (
    <AbsoluteFill style={{ background: "#1d5fa8", overflow: "hidden" }}>
      <MapBg cx={TH3.cx} cy={TH3.cy} s={TH3.s} id="ilth3">
        {(p) =>
          EMPIRES.map((e) => {
            const [x0, y0] = p(...e.from);
            const [xv, yv] = p(...e.via);
            const [x1, y1] = p(...e.to);
            const d = `M ${x0} ${y0} Q ${xv} ${yv} ${x1} ${y1}`;
            return (
              <g key={e.name}>
                <path d={d} fill="none" stroke="#0b0b0b" strokeWidth={17} strokeLinecap="round" />
                <path d={d} fill="none" stroke="#ffd23a" strokeWidth={10} strokeLinecap="round" />
                <polygon points={arrowHead(xv, yv, x1, y1, 38)} fill="#ffd23a" stroke="#0b0b0b" strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          })
        }
      </MapBg>
      {EMPIRES.map((e) => {
        const [x, y] = pt(...e.from);
        return <Tag key={e.name} x={Math.max(120, x)} y={y + e.ly} text={e.name} size={38} />;
      })}
      <Person img={NET.img} w={NET.w} h={NET.h} scale={0.74} left={1010} top={40}>
        <RedEye x={NET.eye[0]} y={NET.eye[1]} k={1.45} />
      </Person>
      {box("EVERY EMPIRE", 104, 790)}
      {box("WANTED IT", 104, 925)}
    </AbsoluteFill>
  );
};

/** Th4 — 1457 BC → 2026: the Thutmose III statue (archive) beside a glowing Israel, Megiddo pinned. */
const TH4 = { cx: 760, cy: 560, s: 1.15 };
export const IlTh4: React.FC = () => {
  const [mx, my] = proj(TH4.cx, TH4.cy, TH4.s).pt(35.18, 32.58);
  return (
    <AbsoluteFill style={{ background: "#1d5fa8", overflow: "hidden" }}>
      <MapBg cx={TH4.cx} cy={TH4.cy} s={TH4.s} id="ilth4">
        {() => (
          <g>
            <circle cx={mx} cy={my} r={20} fill="#ffd23a" stroke="#0b0b0b" strokeWidth={5} />
            <circle cx={mx} cy={my} r={7} fill="#0b0b0b" />
          </g>
        )}
      </MapBg>
      <Tag x={mx - 150} y={my - 26} text="MEGIDDO" size={42} />
      <Person img={THUT.img} w={THUT.w} h={THUT.h} scale={0.5} left={1330} top={40} />
      <Tag x={1576} y={990} text="THUTMOSE III" size={44} />
      {box("1457 BC", 150, 30)}
      {box("→ 2026", 96, 230)}
    </AbsoluteFill>
  );
};
