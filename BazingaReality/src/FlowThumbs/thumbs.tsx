// Flow photo thumbnails for Stories 14 (Self-Control), 15 (Teeth) and 16 (Bed) — Story 07/10 style (user, 2026-12-03).
// Flow stills (watermark removed) are hard-linked from Stories/<story>/media/images/flow-thumbs/sceneN.png to
// public/flowthumbs/<14|15|16>/sceneN.png. Black label boxes on the empty left 40 %, an optional fact chip, the logo
// (branded()). Every label/chip states only what that film says; pairs linted with title.py (see each Package.md).
//   npx remotion bundle src/FlowThumbs/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> FT14-1 "Stories/14 …/media/images/thumbnails/flow1-not-weak-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const RED = "#ff4b3e";
const YELLOW = "#ffd34e";
const BLUE = "#5fd3ff";

type Line = { readonly t: string; readonly color?: string };
type Spec = {
  readonly id: string; // composition id
  readonly file: string; // output name (without -8K.png)
  readonly src: string; // public/flowthumbs/...
  readonly lines: readonly Line[];
  readonly size: number;
  readonly chip?: string;
  readonly filter?: string;
  readonly shade?: "dark" | "light" | "none";
  readonly top?: number;
};

const Label: React.FC<{ readonly y: number; readonly t: string; readonly size: number; readonly color: string }> = ({ y, t, size, color }) => (
  <div style={{ position: "absolute", left: 70, top: y, background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color, letterSpacing: -1, whiteSpace: "nowrap" }}>{t}</span>
  </div>
);

const Chip: React.FC<{ readonly y: number; readonly t: string }> = ({ y, t }) => (
  <div style={{ position: "absolute", left: 70, top: y, background: YELLOW, padding: "10px 22px 12px", borderRadius: 10, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: 48, color: "#111", whiteSpace: "nowrap" }}>{t}</span>
  </div>
);

const SHADES = {
  dark: "linear-gradient(90deg, rgba(10,20,60,0.65) 0%, rgba(10,20,60,0.25) 38%, rgba(0,0,0,0) 55%)",
  light: "linear-gradient(90deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)",
  none: "none",
};

const makeThumb = (s: Spec): React.FC => {
  const top = s.top ?? 250;
  const step = s.size * 1.32;
  const C: React.FC = () => (
    <AbsoluteFill style={{ background: "#0b0d14" }}>
      <Img src={staticFile(s.src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: s.filter ?? "brightness(1.2) saturate(1.25) contrast(1.08)" }} />
      <AbsoluteFill style={{ background: SHADES[s.shade ?? "dark"] }} />
      {s.lines.map((l, k) => (
        <Label key={l.t} y={top + k * step} t={l.t} size={s.size} color={l.color ?? "#fff"} />
      ))}
      {s.chip ? <Chip y={top + s.lines.length * step + 18} t={s.chip} /> : null}
    </AbsoluteFill>
  );
  C.displayName = s.id;
  return C;
};

const BRIGHT = "brightness(1.05) saturate(1.2) contrast(1.06)";

export const SPECS: readonly Spec[] = [
  // Story 14 — The Psychology of Self-Control
  { id: "FT14-1", file: "flow1-not-weak", src: "flowthumbs/14/scene1.png", lines: [{ t: "NOT" }, { t: "WEAK", color: RED }], size: 160, chip: "11:42 PM" },
  { id: "FT14-2", file: "flow2-its-physics", src: "flowthumbs/14/scene2.png", lines: [{ t: "IT'S" }, { t: "PHYSICS", color: YELLOW }], size: 140 },
  { id: "FT14-3", file: "flow3-which-door", src: "flowthumbs/14/scene3.png", lines: [{ t: "WHICH" }, { t: "DOOR?", color: YELLOW }], size: 150 },
  { id: "FT14-4", file: "flow4-fight-less", src: "flowthumbs/14/scene4.png", lines: [{ t: "FIGHT" }, { t: "LESS", color: BLUE }], size: 160, filter: BRIGHT, shade: "light" },
  { id: "FT14-5", file: "flow5-no-decision", src: "flowthumbs/14/scene5.png", lines: [{ t: "NO" }, { t: "DECISION", color: RED }], size: 125 },
  { id: "FT14-6", file: "flow6-not-grit", src: "flowthumbs/14/scene6.png", lines: [{ t: "NOT" }, { t: "GRIT", color: YELLOW }], size: 160, filter: BRIGHT, shade: "light" },
  // Story 15 — What Happens If You Never Brush Your Teeth Again
  { id: "FT15-1", file: "flow1-14-days-stone", src: "flowthumbs/15/scene1.png", lines: [{ t: "14 DAYS" }, { t: "= STONE", color: YELLOW }], size: 130 },
  { id: "FT15-2", file: "flow2-21-days-unbrushed", src: "flowthumbs/15/scene2.png", lines: [{ t: "21 DAYS" }, { t: "UNBRUSHED", color: RED }], size: 100, filter: BRIGHT, shade: "light" },
  { id: "FT15-3", file: "flow3-in-the-brain", src: "flowthumbs/15/scene3.png", lines: [{ t: "IN THE" }, { t: "BRAIN?", color: RED }], size: 150, chip: "GUM BACTERIA" },
  { id: "FT15-4", file: "flow4-they-notice", src: "flowthumbs/15/scene4.png", lines: [{ t: "THEY" }, { t: "NOTICE", color: YELLOW }], size: 140, filter: BRIGHT, shade: "light" },
  { id: "FT15-5", file: "flow5-bleeding", src: "flowthumbs/15/scene5.png", lines: [{ t: "BLEEDING?", color: RED }], size: 120, chip: "37–39 cm² OF WOUND", filter: BRIGHT, shade: "light" },
  { id: "FT15-6", file: "flow6-i-just-stopped", src: "flowthumbs/15/scene6.png", lines: [{ t: "I JUST" }, { t: "STOPPED", color: YELLOW }], size: 130, filter: "brightness(1.35) saturate(1.25) contrast(1.08)" },
  // Story 16 — What Happens If You Never Sleep in a Bed Again
  { id: "FT16-1", file: "flow1-half-awake", src: "flowthumbs/16/scene1.png", lines: [{ t: "HALF" }, { t: "AWAKE", color: YELLOW }], size: 150, filter: "brightness(1.3) saturate(1.25) contrast(1.08)" },
  { id: "FT16-2", file: "flow2-week-1-hurts", src: "flowthumbs/16/scene2.png", lines: [{ t: "WEEK 1" }, { t: "HURTS", color: RED }], size: 140, filter: BRIGHT, shade: "light" },
  { id: "FT16-3", file: "flow3-too-hot", src: "flowthumbs/16/scene3.png", lines: [{ t: "TOO" }, { t: "HOT", color: RED }], size: 170 },
  { id: "FT16-4", file: "flow4-hips-sink", src: "flowthumbs/16/scene4.png", lines: [{ t: "HIPS" }, { t: "SINK", color: RED }], size: 120, top: 210 },
  { id: "FT16-5", file: "flow5-1-year-later", src: "flowthumbs/16/scene5.png", lines: [{ t: "1 YEAR" }, { t: "LATER?", color: YELLOW }], size: 140, filter: BRIGHT, shade: "light" },
];

export const THUMBS: readonly { readonly id: string; readonly file: string; readonly C: React.FC }[] = SPECS.map((s) => ({ id: s.id, file: s.file, C: makeThumb(s) }));
