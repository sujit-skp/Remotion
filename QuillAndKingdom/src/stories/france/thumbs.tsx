// 02 France — YouTube thumbnails in the channel's thumbnail style (same as 01 Russia, after the user's reference):
// a flat map (blue sea, France red, neighbours tan with borders, paper texture), a red torn-paper panel top-left with
// big white lettering, and a cut-out of a real portrait bottom-right (public-domain paintings cut out with rembg:
// David's "Napoleon in His Study" and Rigaud's Louis XIV). Designed at 1920×1080, rendered --scale=4 → 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import land from "../../../public/maps/outline-land.json";
import franceRings from "../../../public/maps/outline-france.json";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const LAND = land as { rings: number[][][]; names: string[] };

// flat equirectangular map around France (standard parallel 46°), France centred left of middle
const LON0 = 1.5;
const LAT0 = 46.6;
const K = 80;
const COS = Math.cos((46 * Math.PI) / 180);
const px = (lon: number, lat: number) => [860 + (lon - LON0) * COS * K, 640 + (LAT0 - lat) * K];
const ringD = (r: number[][]) => r.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";
const FRANCE_D = LAND.rings.filter((_, i) => LAND.names[i] === "France").map(ringD).join(" ");
const OTHER_D = LAND.rings.filter((_, i) => LAND.names[i] !== "France").map(ringD).join(" ");

/** A torn edge: a jagged line between two points (seeded, so every render is the same). */
const torn = (x0: number, y0: number, x1: number, y1: number, seed: number) => {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const n = Math.round(Math.hypot(x1 - x0, y1 - y0) / 26);
  const nx = -(y1 - y0);
  const ny = x1 - x0;
  const nl = Math.hypot(nx, ny);
  const pts: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const j = i === 0 || i === n ? 0 : (rnd() - 0.5) * 34 + Math.sin(t * 9 + seed) * 10;
    pts.push(`${(x0 + (x1 - x0) * t + (nx / nl) * j).toFixed(1)} ${(y0 + (y1 - y0) * t + (ny / nl) * j).toFixed(1)}`);
  }
  return pts;
};

export interface ThumbProps {
  img: string;
  title: string;
  sub: string;
  /** cut-out height on screen (px) and how far its right edge sits from the frame's right edge */
  h: number;
  right?: number;
  titleSize?: number;
  /** where the torn edge meets the left side (y) and the top (x) */
  tearY?: number;
  tearX?: number;
  /** fade the cut-out's left edge (px) — for a portrait whose source cuts the shoulder off straight */
  fadeLeft?: number;
  /** push the cut-out below the frame bottom (px, negative = lower) */
  bottom?: number;
}

export const FranceThumb: React.FC<ThumbProps> = ({ img, title, sub, h, right = 20, titleSize = 190, tearY = 560, tearX = 1120, fadeLeft, bottom = 0 }) => {
  const edge = torn(0, tearY, tearX, 0, title.length * 7 + 3);
  const panel = `M 0 0 L ${tearX} 0 L ${edge.reverse().join(" L ")} Z`;
  const white = `M 0 0 L ${tearX + 26} 0 L ${torn(0, tearY + 26, tearX + 26, 0, title.length * 7 + 11).reverse().join(" L ")} Z`;
  return (
    <AbsoluteFill style={{ background: "#2d6fb6", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="fth-paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.55 0" />
          </filter>
          <linearGradient id="fth-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b8000c" />
            <stop offset="1" stopColor="#e3201b" />
          </linearGradient>
          <radialGradient id="fth-vig" cx="0.55" cy="0.5" r="0.8">
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.35} />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="#2f72bb" />
        <path d={OTHER_D} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={2.4} strokeLinejoin="round" />
        <path d={FRANCE_D} fill="#e8392e" stroke="#ffffff" strokeWidth={3.5} strokeLinejoin="round" />
        <rect width={1920} height={1080} filter="url(#fth-paper)" opacity={0.28} />
        <rect width={1920} height={1080} fill="url(#fth-vig)" />
        <path d={white} fill="#fdfbf5" />
        <path d={panel} fill="url(#fth-red)" />
        {/* the noise fills its whole bounding box, so clip it to the torn panel (else a faint rectangle shows on the map) */}
        <clipPath id="fth-panel-clip">
          <path d={panel} />
        </clipPath>
        <g clipPath="url(#fth-panel-clip)">
          <path d={panel} filter="url(#fth-paper)" opacity={0.25} />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 34,
          fontFamily: MONT,
          fontWeight: 900,
          fontSize: titleSize,
          lineHeight: 0.95,
          color: "#fff",
          letterSpacing: -2,
          textShadow: "0 8px 0 rgba(90,0,0,0.55), 0 14px 26px rgba(0,0,0,0.45)",
          whiteSpace: "pre",
        }}
      >
        {title}
        <div style={{ fontWeight: 800, fontSize: Math.max(66, Math.round(titleSize * 0.38)), letterSpacing: 1, marginTop: 18, textShadow: "0 5px 0 rgba(90,0,0,0.55), 0 8px 18px rgba(0,0,0,0.45)" }}>{sub}</div>
      </div>
      <Img
        src={staticFile(`stories/02_France/thumbs/${img}`)}
        style={{
          position: "absolute",
          right,
          bottom,
          height: h,
          filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 18px 30px rgba(0,0,0,0.55))",
          ...(fadeLeft
            ? {
                WebkitMaskImage: `linear-gradient(to right, transparent 0px, #000 ${fadeLeft}px)`,
                maskImage: `linear-gradient(to right, transparent 0px, #000 ${fadeLeft}px)`,
              }
            : {}),
        }}
      />
    </AbsoluteFill>
  );
};

export const FR_THUMBS: ThumbProps[] = [
  { img: "napoleon_study_top.png", title: "FRANCE", sub: "58 BC – TODAY", h: 1010, right: 40, tearY: 640, tearX: 1260 },
  { img: "louis_xiv.png", title: "FRANCE", sub: "58 BC – TODAY", h: 900, right: -60, tearY: 640, tearX: 1260 },
  { img: "napoleon_study_top.png", title: "FRANCE", sub: "IN 43 MINUTES", h: 1010, right: 40, tearY: 660, tearX: 1300 },
  { img: "napoleon_study_top.png", title: "WHY SO\nREBELLIOUS?", sub: "HISTORY OF FRANCE", h: 820, right: 20, titleSize: 140, tearY: 860, tearX: 1620 },
  // Thumb-5–7 (user, 2026-11-19): Thumb-1 with the user's Flow portraits of the president (watermark removed with
  // gemini-dewm --flow, rembg cut-outs cutouts/pres_a–c.png). A's hands held a desk that the cut-out drops, so A sits
  // lower and the frame cuts above the hands.
  { img: "pres_b.png", title: "FRANCE", sub: "58 BC – TODAY", h: 920, right: 20, tearY: 640, tearX: 1260 },
  { img: "pres_c.png", title: "FRANCE", sub: "58 BC – TODAY", h: 920, right: 20, tearY: 640, tearX: 1260 },
  { img: "pres_a.png", title: "FRANCE", sub: "58 BC – TODAY", h: 1200, right: 40, bottom: -180, tearY: 640, tearX: 1260 },
];
export const FrThumb1: React.FC = () => <FranceThumb {...FR_THUMBS[0]} />;
export const FrThumb2: React.FC = () => <FranceThumb {...FR_THUMBS[1]} />;
export const FrThumb3: React.FC = () => <FranceThumb {...FR_THUMBS[2]} />;
export const FrThumb4: React.FC = () => <FranceThumb {...FR_THUMBS[3]} />;
export const FrThumb5: React.FC = () => <FranceThumb {...FR_THUMBS[4]} />;
export const FrThumb6: React.FC = () => <FranceThumb {...FR_THUMBS[5]} />;
export const FrThumb7: React.FC = () => <FranceThumb {...FR_THUMBS[6]} />;

// ── Th1–Th3 (user, 2026-11-19): the user's sample layout (FranceSampleTh.jpg) — full-bleed portrait art the user made,
// black year boxes with a thin white rim at the top, one huge white word with a black outline at the bottom (below the
// chins). Th3 has one portrait, so its left half is the flat map from the thumbnails above with France in red.
const yearBox = (x: number, y: number, text: string, size: number): React.ReactNode => (
  <div
    key={text + x}
    style={{
      position: "absolute",
      left: x,
      top: y,
      padding: `${Math.round(size * 0.06)}px ${Math.round(size * 0.22)}px ${Math.round(size * 0.1)}px`,
      background: "#0b0b0b",
      border: "4px solid #fff",
      boxShadow: "0 10px 24px rgba(0,0,0,0.55)",
      fontFamily: MONT,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      color: "#fff",
      letterSpacing: 1,
    }}
  >
    {text}
  </div>
);

const bigWord = (text: string, size: number, cx: number, bottom: number): React.ReactNode => (
  <div
    style={{
      position: "absolute",
      left: cx - 1000,
      width: 2000,
      bottom,
      textAlign: "center",
      fontFamily: MONT,
      fontWeight: 900,
      fontSize: size,
      lineHeight: 1,
      color: "#fff",
      letterSpacing: 2,
      WebkitTextStroke: `${Math.round(size * 0.11)}px #000`,
      paintOrder: "stroke fill",
      filter: "drop-shadow(0 12px 18px rgba(0,0,0,0.6))",
    }}
  >
    {text}
  </div>
);

interface SplitProps {
  img: string;
  boxes: { x: number; y: number; text: string }[];
  boxSize: number;
  word: string;
  wordSize: number;
  wordX?: number;
  wordBottom?: number;
}

export const FranceSplitThumb: React.FC<SplitProps> = ({ img, boxes, boxSize, word, wordSize, wordX = 960, wordBottom = 34 }) => (
  <AbsoluteFill style={{ background: "#111", overflow: "hidden" }}>
    <Img src={staticFile(`stories/02_France/thumbs/${img}`)} style={{ position: "absolute", inset: 0, width: 1920, height: 1080, objectFit: "cover" }} />
    {/* a soft dark floor so the word reads on any clothing */}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, background: "linear-gradient(to top, rgba(0,0,0,0.45), rgba(0,0,0,0))" }} />
    {boxes.map((b) => yearBox(b.x, b.y, b.text, boxSize))}
    {bigWord(word, wordSize, wordX, wordBottom)}
  </AbsoluteFill>
);

// Th3: one portrait, so the left side is the portrait's own painted sky + palace (source x≈700–1024, y≈20–360: the sky with the gold France),
// enlarged ×3.95 so it reaches x≈1280 (past the portrait's 960–1220 fade; ending at 960 left a dark band — user 2026-11-19),
// blurred and darkened; the sharp portrait sits on the right and fades into it.
// Th4 (user, 2026-11-19): same as Th3 but France itself clearly visible — Natural Earth 1:50m mainland + Corsica, gold
// painted fill with a thick red outline, between the year boxes and the word.
const FR_K = 60;
const frPx = (lon: number, lat: number) => [520 + (lon - 1.71) * COS * FR_K, 190 + (51.1 - lat) * FR_K];
const FR_MAP_D = (franceRings as { rings: number[][][] }).rings
  .slice(0, 2)
  .map((r) => r.map(([lo, la], i) => `${i ? "L" : "M"}${frPx(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z")
  .join(" ");

const CrispFrance: React.FC = () => (
  <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="fth4-gold" x1="0" y1="0" x2="0.6" y2="1">
        <stop offset="0" stopColor="#f6cf6e" />
        <stop offset="1" stopColor="#d99a2e" />
      </linearGradient>
      <filter id="fth4-paint" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035 0.12" numOctaves={3} seed={7} />
        <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.25  0 0 0 0 0.05  0 0 0 0.9 -0.25" />
        <feComposite in2="SourceGraphic" operator="in" />
      </filter>
      <filter id="fth4-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#000" floodOpacity="0.55" />
      </filter>
    </defs>
    <path d={FR_MAP_D} fill="url(#fth4-gold)" stroke="#e3201b" strokeWidth={11} strokeLinejoin="round" filter="url(#fth4-shadow)" />
    <path d={FR_MAP_D} fill="#000" filter="url(#fth4-paint)" opacity={0.5} />
    <path d={FR_MAP_D} fill="none" stroke="#e3201b" strokeWidth={11} strokeLinejoin="round" />
  </svg>
);

export const FranceMapPortraitThumb: React.FC<{ img: string; years: [string, string]; word: string; map?: boolean; cut?: string }> = ({
  img,
  years,
  word,
  map,
  cut,
}) => (
  <AbsoluteFill style={{ background: "#14234a", overflow: "hidden" }}>
    {cut ? (
      // with a cut-out the painted sky (source x≈700–1024) fills the whole frame, enlarged ×5.9 and blurred
      <Img
        src={staticFile(`stories/02_France/thumbs/${img}`)}
        style={{ position: "absolute", left: -4150, top: -140, width: 6070, filter: "blur(18px) brightness(0.68) saturate(1.15)" }}
      />
    ) : (
      <>
        <Img
          src={staticFile(`stories/02_France/thumbs/${img}`)}
          style={{ position: "absolute", left: -2770, top: -90, width: 4050, filter: map ? "blur(16px) brightness(0.5) saturate(1.1)" : "blur(12px) brightness(0.72) saturate(1.15)" }}
        />
        <Img
          src={staticFile(`stories/02_France/thumbs/${img}`)}
          style={{
            position: "absolute",
            left: 960,
            top: -40,
            width: 960,
            WebkitMaskImage: "linear-gradient(to right, transparent 0px, #000 260px)",
            maskImage: "linear-gradient(to right, transparent 0px, #000 260px)",
          }}
        />
      </>
    )}
    {map ? <CrispFrance /> : null}
    {cut ? (
      <Img
        src={staticFile(`stories/02_France/thumbs/${cut}`)}
        style={{
          position: "absolute",
          right: 16,
          bottom: 0,
          height: 1000,
          filter: "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 18px 30px rgba(0,0,0,0.55))",
        }}
      />
    ) : null}
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 360, background: "linear-gradient(to top, rgba(0,0,0,0.4), rgba(0,0,0,0))" }} />
    {yearBox(70, 28, years[0], 118)}
    {yearBox(560, 28, years[1], 118)}
    {bigWord(word, 240, 560, 40)}
  </AbsoluteFill>
);

export const FrTh1: React.FC = () => (
  <FranceSplitThumb img="pair_royal.png" boxSize={96} boxes={[{ x: 650, y: 16, text: "1789" }, { x: 982, y: 16, text: "1804" }]} word="KING → EMPEROR" wordSize={170} />
);
export const FrTh2: React.FC = () => (
  <FranceSplitThumb img="pair_rivals.png" boxSize={96} boxes={[{ x: 24, y: 16, text: "1792" }, { x: 1610, y: 16, text: "1815" }]} word="OVERTHROWN!" wordSize={200} />
);
export const FrTh3: React.FC = () => <FranceMapPortraitThumb img="president.png" years={["1789", "2027"]} word="NEXT?" />;
// Th4 (user, 2026-11-19): the president is the Flow portrait C cut-out (cutouts/pres_c.png) instead of the old painting
export const FrTh4: React.FC = () => <FranceMapPortraitThumb img="president.png" cut="pres_c.png" years={["1789", "2027"]} word="NEXT?" map />;
