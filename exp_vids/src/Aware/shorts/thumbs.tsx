// Story 08 Shorts thumbnails: vertical 1080×1920 → --scale=4 --frame=15 → 4320×7680 PNG in media/videos/shorts/ (next to the Shorts; user, 2026-10-26).
// Same look as Story 07's Shorts thumbnails (src/Brainwash/shorts/thumbs.tsx) and this story's long-form ones: the Flow photo
// (Gemini mark removed) behind, the person cut out (rembg) and brightened on top, a black label box + fact chip in the calm
// top band, the channel logo; nothing important in the bottom 20 %. Short 3 uses the full photo (its cutout loses the bed).
//   npx remotion bundle src/Aware/shorts/thumbs.tsx --out-dir=<tmp>  →  npx remotion still <tmp> AW-ShortThumb1 <out> --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Composition, Img, registerRoot, staticFile } from "remotion";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
// source images are 1536×2752 shown "cover" in 1080×1920
const K = 1920 / 2752;
const DX = (1080 - 1536 * K) / 2;
const TS = "aware/thumbsrc/";

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly bg?: string }> = ({ x, y, t, size, bg = "#000" }) => (
  <div style={{ position: "absolute", left: x, top: y, background: bg, padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff", letterSpacing: -1, whiteSpace: "nowrap" }}>{t}</span>
  </div>
);

/** A red glowing ring at source pixels (x, y), radii (rx, ry). */
const Ring: React.FC<{ readonly x: number; readonly y: number; readonly rx: number; readonly ry: number }> = ({ x, y, rx, ry }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <filter id="rg" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={8} result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    <ellipse cx={x * K + DX} cy={y * K} rx={rx * K} ry={ry * K} fill="rgba(255,30,30,0.12)" stroke="#ff2a2a" strokeWidth={10} filter="url(#rg)" />
    <ellipse cx={x * K + DX} cy={y * K} rx={rx * K} ry={ry * K} fill="none" stroke="#fff" strokeWidth={2.5} />
  </svg>
);

const ShortThumb: React.FC<{ readonly photo: string; readonly cut?: string; readonly label: string; readonly chip: string; readonly labelSize?: number; readonly children?: React.ReactNode }> = ({
  photo,
  cut,
  label,
  chip,
  labelSize = 120,
  children,
}) => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Img src={staticFile(photo)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: cut ? "blur(6px) brightness(0.55) saturate(1.3)" : "brightness(1.12) saturate(1.3) contrast(1.08)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 38%, rgba(0,0,0,0) 100%)" }} />
    {cut && <Img src={staticFile(cut)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.22) saturate(1.35) contrast(1.1) drop-shadow(0 0 24px rgba(0,0,0,0.9))" }} />}
    {children}
    <Img src={staticFile("branding/br-logo-transparent.png")} style={{ position: "absolute", left: 60, top: 60, width: 130, height: 130 }} />
    <Label x={60} y={230} t={label} size={labelSize} />
    <Label x={60} y={230 + labelSize * 1.32} t={chip} size={52} bg="#e0262b" />
  </AbsoluteFill>
);

export const ShortThumb1: React.FC = () => <ShortThumb photo={`${TS}thumb-s005-CLEAN.png`} cut={`${TS}cutout-s005.png`} label="TOO AWARE?" chip="NOTICES EVERYTHING" />;
export const ShortThumb2: React.FC = () => (
  <ShortThumb photo={`${TS}thumb-s006-CLEAN.png`} cut={`${TS}cutout-s006.png`} label="CAN'T TUNE OUT" chip="THE 2-CLICK TEST" labelSize={92}>
    <Ring x={1325} y={1575} rx={175} ry={120} />
  </ShortThumb>
);
export const ShortThumb3: React.FC = () => <ShortThumb photo={`${TS}thumb-s007-CLEAN.png`} label="CRASHED" chip="AFTER THE PARTY" labelSize={140} />;

export const SHORT_THUMBS = [
  { id: "AW-ShortThumb1", C: ShortThumb1, file: "Short1-RoomScan-V-8K.png" },
  { id: "AW-ShortThumb2", C: ShortThumb2, file: "Short2-DoubleClick-V-8K.png" },
  { id: "AW-ShortThumb3", C: ShortThumb3, file: "Short3-TiredLater-V-8K.png" },
] as const;

const Thumbs: React.FC = () => (
  <>
    {SHORT_THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1920} />
    ))}
  </>
);
registerRoot(Thumbs);
