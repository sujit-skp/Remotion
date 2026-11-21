// 01 Russia — YouTube thumbnails, in the style of the user's reference (media/images/thumbnails/Sample_Th.jpg):
// a flat map (blue sea, Russia red, neighbours tan with borders, paper texture), a red torn-paper panel top-left with
// big white lettering, and a cut-out of Putin bottom-right (the user's royalty-free photos, cut out with rembg).
// Designed at 1920×1080, rendered with --scale=4 to 8K PNG.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";
import land from "../../../public/maps/outline-land.json";
import { RedEye } from "../israel/thumbs";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });
const LAND = land as { rings: number[][][]; names: string[] };

// flat equirectangular map, standard parallel 60° (like the film's overview map)
const LON0 = 108;
const LAT0 = 57;
const K = 19.5;
const px = (lon: number, lat: number) => [960 + (lon - LON0) * Math.cos((60 * Math.PI) / 180) * K, 470 + (LAT0 - lat) * K];
const ringD = (r: number[][]) => r.map(([lo, la], i) => `${i ? "L" : "M"}${px(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z";
const RUSSIA_D = LAND.rings.filter((_, i) => LAND.names[i] === "Russia").map(ringD).join(" ");
const OTHER_D = LAND.rings.filter((_, i) => LAND.names[i] !== "Russia").map(ringD).join(" ");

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
  /** the Israel-thumbnail red eye on the person's LEFT eye (viewer's right): pupil in 1920×1080 coords + size */
  eye?: [number, number];
  eyeK?: number;
}

export const RussiaThumb: React.FC<ThumbProps> = ({ img, title, sub, h, right = 20, titleSize = 190, tearY = 560, tearX = 1120, eye, eyeK = 0.5 }) => {
  const edge = torn(0, tearY, tearX, 0, title.length * 7 + 3);
  const panel = `M 0 0 L ${tearX} 0 L ${edge.reverse().join(" L ")} Z`;
  const white = `M 0 0 L ${tearX + 26} 0 L ${torn(0, tearY + 26, tearX + 26, 0, title.length * 7 + 11).reverse().join(" L ")} Z`;
  return (
    <AbsoluteFill style={{ background: "#2d6fb6", overflow: "hidden" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="th-paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} stitchTiles="stitch" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 0.55 0" />
          </filter>
          <linearGradient id="th-red" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#b8000c" />
            <stop offset="1" stopColor="#e3201b" />
          </linearGradient>
          <radialGradient id="th-vig" cx="0.55" cy="0.5" r="0.8">
            <stop offset="0.6" stopColor="#000" stopOpacity={0} />
            <stop offset="1" stopColor="#000" stopOpacity={0.35} />
          </radialGradient>
        </defs>
        {/* the map */}
        <rect width={1920} height={1080} fill="#2f72bb" />
        <path d={OTHER_D} fill="#f0c48a" stroke="#6b4a2a" strokeWidth={2.4} strokeLinejoin="round" />
        <path d={RUSSIA_D} fill="#e8392e" stroke="#ffffff" strokeWidth={3} strokeLinejoin="round" />
        <rect width={1920} height={1080} filter="url(#th-paper)" opacity={0.28} />
        <rect width={1920} height={1080} fill="url(#th-vig)" />
        {/* torn red panel with a white paper edge */}
        <path d={white} fill="#fdfbf5" />
        <path d={panel} fill="url(#th-red)" />
        <path d={panel} filter="url(#th-paper)" opacity={0.25} />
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
        src={staticFile(`stories/01_Russia/thumbs/${img}`)}
        style={{
          position: "absolute",
          right,
          bottom: 0,
          height: h,
          filter:
            "drop-shadow(5px 0 0 #fff) drop-shadow(-5px 0 0 #fff) drop-shadow(0 -5px 0 #fff) drop-shadow(0 18px 30px rgba(0,0,0,0.55))",
        }}
      />
      {eye ? (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <RedEye x={eye[0]} y={eye[1]} k={eyeK} />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};

export const THUMBS: ThumbProps[] = [
  { img: "putin3.png", title: "RUSSIA", sub: "862 – TODAY", h: 980, right: 10 },
  { img: "putin2.png", title: "WHY SO\nBIG?", sub: "HISTORY OF RUSSIA", h: 770, right: 0, titleSize: 170, tearY: 720, tearX: 1200 },
  { img: "putin1.png", title: "RUSSIA", sub: "IN 44 MINUTES", h: 820, right: 0 },
  { img: "putin4.png", title: "HOW IT GOT\nSO BIG", sub: "17,000,000 KM²", h: 840, right: 0, titleSize: 132, tearY: 720, tearX: 1340 },
  // 5: + the red glow on Putin's left eye (user, 2026-11-21)
  { img: "putin4.png", title: "RUSSIA", sub: "862 – TODAY", h: 860, right: 0, eye: [1339.5, 386.3] },
  // 6: the illustrated Putin cut out of the user's reference thumbnail (Sample_Th.jpg), upscaled ×4 — user's request
  { img: "putin5.png", title: "RUSSIA", sub: "862 – TODAY", h: 900, right: 0 },
];
export const Thumb1: React.FC = () => <RussiaThumb {...THUMBS[0]} />;
export const Thumb2: React.FC = () => <RussiaThumb {...THUMBS[1]} />;
export const Thumb3: React.FC = () => <RussiaThumb {...THUMBS[2]} />;
export const Thumb4: React.FC = () => <RussiaThumb {...THUMBS[3]} />;
export const Thumb5: React.FC = () => <RussiaThumb {...THUMBS[4]} />;
export const Thumb6: React.FC = () => <RussiaThumb {...THUMBS[5]} />;
