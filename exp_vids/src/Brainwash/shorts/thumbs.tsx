// Story 07 Shorts thumbnails: vertical 1080×1920 → --scale=4 --frame=15 → 4320×7680 PNG. Same look as the long-form thumbnails:
// a Flow photo (Gemini mark removed), figures cut out (rembg birefnet-general-lite) on a calm story background, a red glow on the
// eye of the person in control, a black label box + fact chip in the calm top band, the channel logo.
//   npx remotion bundle src/Brainwash/shorts/thumbs.tsx --out-dir=<tmp>  →  npx remotion still <tmp> BW-ShortThumb1 <out> --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "remotion";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
// source images are 1536×2752 shown "cover" in 1080×1920
const K = 1920 / 2752;
const DX = (1080 - 1536 * K) / 2;

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number }> = ({ x, y, t, size }) => (
  <div style={{ position: "absolute", left: x, top: y, background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff", letterSpacing: -1 }}>{t}</span>
  </div>
);
const EyeGlow: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="sHalo">
        <stop offset="0%" stopColor="#ff2020" stopOpacity={0.85} />
        <stop offset="35%" stopColor="#ff2020" stopOpacity={0.35} />
        <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
      </radialGradient>
      <radialGradient id="sStreak">
        <stop offset="0%" stopColor="#ff6a50" stopOpacity={0.9} />
        <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
      </radialGradient>
      <filter id="sBlur" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation={r * 0.8} />
      </filter>
    </defs>
    <circle cx={x} cy={y} r={r * 9} fill="url(#sHalo)" />
    <ellipse cx={x} cy={y} rx={r * 14} ry={r * 0.9} fill="url(#sStreak)" />
    <circle cx={x} cy={y} r={r * 2.2} fill="#ff1a1a" filter="url(#sBlur)" />
    <circle cx={x} cy={y} r={r} fill="#ff3b30" />
    <circle cx={x} cy={y} r={r * 0.45} fill="#fff1e6" />
  </svg>
);

type Bg = { readonly src: string; readonly dim: number; readonly blur: number; readonly pos?: string };
const ShortThumb: React.FC<{ readonly cut: string; readonly bg: Bg; readonly label: string; readonly chip: string; readonly labelSize?: number; readonly eye: readonly [number, number]; readonly eyeR: number; readonly children?: React.ReactNode }> = ({ cut, bg, label, chip, labelSize = 110, eye, eyeR, children }) => (
  <AbsoluteFill style={{ background: "#061230" }}>
    <Img src={staticFile(bg.src)} style={{ position: "absolute", left: -40, top: -40, width: 1160, height: 2000, objectFit: "cover", objectPosition: bg.pos ?? "50% 50%", filter: `blur(${bg.blur}px) brightness(${bg.dim}) saturate(1.4)` }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,30,90,0.55) 0%, rgba(10,30,90,0.15) 45%, rgba(0,0,0,0.1) 100%)" }} />
    <Img src={staticFile(cut)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.25) saturate(1.4) contrast(1.12) drop-shadow(0 0 24px rgba(0,0,0,0.9))" }} />
    <EyeGlow x={eye[0] * K + DX} y={eye[1] * K} r={eyeR * K} />
    {children}
    {/* the label + chip in the calm top band; the logo top-left above it */}
    <Img src={staticFile("branding/br-logo-transparent.png")} style={{ position: "absolute", left: 60, top: 60, width: 130, height: 130 }} />
    <Label x={60} y={230} t={label} size={labelSize} />
    <Label x={60} y={230 + labelSize * 1.32} t={chip} size={52} />
  </AbsoluteFill>
);

export const ShortThumb1: React.FC = () => (
  <ShortThumb cut="brainwash/thumbsrc/cutout-short-obey.png" bg={{ src: "brainwash/flow/flow6-1950s-lab-CLEAN.png", dim: 0.45, blur: 8 }} label="OBEY?" chip="65% WENT ALL THE WAY" labelSize={130} eye={[764, 1063]} eyeR={13} />
);
// the real 1920 photo (public domain) pinned beside the Flow scientist; Flow refuses images of a distressed child
const PinnedPhoto: React.FC<{ readonly src: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rot: number }> = ({ src, x, y, w, h, rot }) => (
  <div style={{ position: "absolute", left: x, top: y, width: w, background: "#f8f4ea", padding: "14px 14px 40px", transform: `rotate(${rot}deg)`, boxShadow: "0 12px 40px rgba(0,0,0,0.75)" }}>
    <Img src={staticFile(src)} style={{ width: w - 28, height: h, objectFit: "cover", objectPosition: "50% 15%", display: "block", filter: "contrast(1.1)" }} />
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 8, textAlign: "center", fontFamily: HEAVY, fontSize: 22, color: "#333" }}>REAL PHOTO · 1920</div>
  </div>
);
export const ShortThumb2: React.FC = () => (
  <ShortThumb cut="brainwash/thumbsrc/cutout-short-albert.png" bg={{ src: "brainwash/flow/thumb-albert-scientist-CLEAN.png", dim: 0.4, blur: 14 }} label="TAUGHT FEAR" chip="TO A BABY, 1920" eye={[695, 1369]} eyeR={11}>
    <PinnedPhoto src="brainwash/archival/ch1-little-albert.jpg" x={755} y={500} w={290} h={260} rot={5} />
  </ShortThumb>
);
export const ShortThumb3: React.FC = () => (
  <ShortThumb cut="brainwash/thumbsrc/cutout-short-prophecy.png" bg={{ src: "brainwash/archival/hook-night-map-4k.jpg", dim: 1.1, blur: 0, pos: "30% 40%" }} label="DOOMSDAY?" chip="THEY BELIEVED HARDER" eye={[1275, 1421]} eyeR={12} />
);

export const SHORT_THUMBS = [
  { id: "BW-ShortThumb1", C: ShortThumb1, file: "Short1-Obey-V-8K.png" },
  { id: "BW-ShortThumb2", C: ShortThumb2, file: "Short2-BabyAndRat-V-8K.png" },
  { id: "BW-ShortThumb3", C: ShortThumb3, file: "Short3-Doomsday-V-8K.png" },
] as const;

const Thumbs: React.FC = () => (
  <>
    {SHORT_THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1920} />
    ))}
  </>
);
registerRoot(Thumbs);
