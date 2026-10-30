// Story 09 thumbnails: 4 long-form (1920×1080 → --scale=4 → 7680×4320 PNG) + 3 Shorts (1080×1920 → --scale=4 → 4320×7680),
// Story 07 style: the Flow photo full-bleed and brightened, a black label box (1–2 words) on its calm side, the channel logo
// top-left (branded()). Labels from Package.md (each linted with its title by title.py, no shared words).
// Flow images (Gemini mark removed) are hard-linked from media/images/flow/thumb-s00N-CLEAN.png to public/isolation/thumbs/.
//   npx remotion bundle src/Isolation/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> TI-Thumb1 "Stories/09 WhatTotalIsolationActuallyDoes/media/images/thumbnails/thumb1-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly center?: boolean }> = ({ x, y, t, size, center }) => (
  <div style={{ position: "absolute", left: center ? 0 : x, right: center ? 0 : undefined, top: y, display: "flex", justifyContent: center ? "center" : "flex-start" }}>
    <div style={{ background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
      <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff", letterSpacing: -1 }}>{t}</span>
    </div>
  </div>
);

const Photo: React.FC<{ readonly src: string; readonly filter: string; readonly pos?: string }> = ({ src, filter, pos }) => (
  <Img src={staticFile(`isolation/thumbs/${src}`)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", objectPosition: pos ?? "50% 50%", filter }} />
);

const GlowRing: React.FC<{ readonly cx: number; readonly cy: number; readonly rx: number; readonly ry: number; readonly w: number; readonly h: number }> = ({ cx, cy, rx, ry, w, h }) => (
  <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <filter id="ringGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="10" result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#ff2a2a" strokeWidth={12} filter="url(#ringGlow)" />
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#fff" strokeWidth={4} />
  </svg>
);

// 1 — NO CLOCK. NO SUN.: the chalk-tally cave (s008); the man fills the right, the dark rock on the left holds the label.
export const Thumb1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s008.png" filter="brightness(1.45) saturate(1.35) contrast(1.1)" />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,60,150,0.5) 0%, rgba(20,60,150,0.2) 35%, rgba(0,0,0,0) 55%)" }} />
    <Label x={60} y={300} t="NO CLOCK." size={124} />
    <Label x={60} y={470} t="NO SUN." size={124} />
  </AbsoluteFill>
);

// 2 — SEEING THINGS: the McGill cubicle (s006), goggles up, cardboard tubes; the pale wall on the left holds the label.
export const Thumb2: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s006.png" filter="brightness(1.08) saturate(1.35) contrast(1.12)" />
    <Label x={90} y={300} t="SEEING" size={160} />
    <Label x={90} y={510} t="THINGS" size={160} />
  </AbsoluteFill>
);

// 3 — WHO'S BEHIND?: the man against the wall (s007) with a shadow figure that isn't his; red ring + white arrow on the shadow.
export const Thumb3: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s007.png" filter="brightness(1.6) saturate(1.4) contrast(1.12)" />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,60,150,0.45) 0%, rgba(20,60,150,0.15) 35%, rgba(0,0,0,0) 50%)" }} />
    <GlowRing cx={1100} cy={420} rx={170} ry={330} w={1920} h={1080} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <path d="M 300 720 Q 520 930 900 700" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" />
      <path d="M 836 672 L 912 694 L 870 760" fill="none" stroke="#fff" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <Label x={90} y={290} t="WHO'S" size={150} />
    <Label x={90} y={490} t="BEHIND?" size={150} />
  </AbsoluteFill>
);

// 4 — WHAT DAY?: the caver under the ice (s005), head-lamp lit; the dark ice on the left holds the label.
export const Thumb4: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s005.png" filter="brightness(1.4) saturate(1.35) contrast(1.1)" pos="50% 40%" />
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,60,150,0.45) 0%, rgba(20,60,150,0.15) 35%, rgba(0,0,0,0) 50%)" }} />
    <Label x={90} y={290} t="WHAT" size={170} />
    <Label x={90} y={520} t="DAY?" size={170} />
  </AbsoluteFill>
);

// Shorts (vertical): the label in the calm top band, under the logo.
export const Short1Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s009.png" filter="brightness(1.4) saturate(1.35) contrast(1.1)" />
    <Label x={0} y={250} t="WHAT" size={160} center />
    <Label x={0} y={465} t="DATE?" size={160} center />
  </AbsoluteFill>
);
export const Short2Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s010.png" filter="brightness(1.05) saturate(1.35) contrast(1.12)" />
    <Label x={0} y={250} t="SEEING" size={160} center />
    <Label x={0} y={470} t="THINGS" size={160} center />
  </AbsoluteFill>
);
export const Short3Thumb: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Photo src="thumb-s011.png" filter="brightness(1.5) saturate(1.35) contrast(1.1)" />
    <GlowRing cx={346} cy={1050} rx={80} ry={130} w={1080} h={1920} />
    <Label x={0} y={300} t="WHO'S" size={160} center />
    <Label x={0} y={520} t="THERE?" size={160} center />
  </AbsoluteFill>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC; readonly vertical?: boolean }[] = [
  { id: "TI-Thumb1", C: Thumb1 },
  { id: "TI-Thumb2", C: Thumb2 },
  { id: "TI-Thumb3", C: Thumb3 },
  { id: "TI-Thumb4", C: Thumb4 },
  { id: "TI-ShortThumb1", C: Short1Thumb, vertical: true },
  { id: "TI-ShortThumb2", C: Short2Thumb, vertical: true },
  { id: "TI-ShortThumb3", C: Short3Thumb, vertical: true },
];
