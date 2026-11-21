// Story 07 thumbnails (1920×1080 → rendered --scale=4 --frame=15 to 8K PNG; wrapped in branded() = logo top-left).
// Style from the user's reference screenshots (media/images/thumbnails/ref1.png, ref2.png): a bright, punchy photo, one short
// all-caps word in a black box top-left, a small date chip under it, a white curved arrow, a red glow on the key subject.
//   npx remotion bundle src/Brainwash/thumbs-entry.tsx --out-dir=<tmp>
//   npx remotion still <tmp> BW-Thumb1 "Stories/07 HowBrainwashingActuallyWorks/media/images/thumbnails/Thumb1-Brainwashed-8K.png" --scale=4 --frame=15
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { mapXY } from "./lib/ui";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";

const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number }> = ({ x, y, t, size }) => (
  <div style={{ position: "absolute", left: x, top: y, background: "#000", padding: `${size * 0.06}px ${size * 0.22}px ${size * 0.1}px`, lineHeight: 1 }}>
    <span style={{ fontFamily: HEAVY, fontSize: size, color: "#fff", letterSpacing: -1 }}>{t}</span>
  </div>
);

// 1 — BRAINWASHED?: the Flow EEG-man photo (AI image), brightened; the scientist behind the glass ringed in red, a white arrow to him.
export const Thumb1: React.FC = () => (
  <AbsoluteFill style={{ background: "#0b0d14" }}>
    <Img
      src={staticFile("brainwash/flow/flow1-eeg-man-CLEAN.png")}
      style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.55) saturate(1.45) contrast(1.12)" }}
    />
    {/* a cool blue wash on the empty left so the label pops, like the references' blue seas */}
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(20,70,160,0.55) 0%, rgba(20,70,160,0.25) 35%, rgba(0,0,0,0) 55%)" }} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {/* red glow ring around the scientist watching through the glass */}
      <ellipse cx={1150} cy={470} rx={175} ry={330} fill="rgba(255,30,30,0.18)" stroke="#ff2a2a" strokeWidth={12} filter="url(#glow)" />
      <ellipse cx={1150} cy={470} rx={175} ry={330} fill="none" stroke="#fff" strokeWidth={4} />
      {/* white curved arrow from the label towards him */}
      <path d="M 300 380 Q 520 640 930 520" fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" />
      <path d="M 900 470 L 990 512 L 912 584" fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    <Label x={200} y={48} t="BRAINWASHED?" size={118} />
    <Label x={200} y={200} t="1904 – TODAY" size={46} />
  </AbsoluteFill>
);


// PREVIEW ONLY (user, 2026-10-22: "I don't want to use it, I just want to see"): the user's photo of two real politicians,
// cut out (rembg), over the story's NASA night map with the experiment pins, red glow on one eye like the reference. No text.
// Never part of the package. Output → media/images/preview/.
const PINS = [
  { lon: 30.3, lat: 59.9 }, { lon: -76.6, lat: 39.3 }, { lon: 127, lat: 40 }, { lon: -75.35, lat: 39.9 },
  { lon: -73.6, lat: 45.5 }, { lon: -87.6, lat: 41.9 }, { lon: -72.9, lat: 41.3 }, { lon: -122.1, lat: 37.4 },
];
const EyeGlow: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    <circle cx={x} cy={y} r={r * 9} fill="url(#eyeHalo)" />
    <ellipse cx={x} cy={y} rx={r * 14} ry={r * 0.9} fill="url(#eyeStreak)" />
    <circle cx={x} cy={y} r={r * 2.2} fill="#ff1a1a" filter="url(#eyeBlur)" />
    <circle cx={x} cy={y} r={r} fill="#ff3b30" />
    <circle cx={x} cy={y} r={r * 0.45} fill="#fff1e6" />
  </g>
);
const PoliticiansPreview: React.FC<{ readonly src: string; readonly w: number; readonly h: number; readonly s: number; readonly left: number; readonly eye: readonly [number, number]; readonly eyeR: number }> = ({ src, w, h, s, left, eye, eyeR }) => {
  const top = 1080 - h * s;
  return (
    <AbsoluteFill style={{ background: "#061230" }}>
      <Img src={staticFile("brainwash/archival/hook-night-map-4k.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.35) saturate(1.6) contrast(1.1)" }} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="pinGlow">
            <stop offset="0%" stopColor="#ff2a2a" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#ff2a2a" stopOpacity={0} />
          </radialGradient>
        </defs>
        {PINS.map((p) => {
          const { x, y } = mapXY(p.lon, p.lat);
          return (
            <g key={`${p.lon}`}>
              <circle cx={x} cy={y} r={46} fill="url(#pinGlow)" />
              <circle cx={x} cy={y} r={11} fill="#ff2a2a" stroke="#fff" strokeWidth={3} />
            </g>
          );
        })}
      </svg>
      <Img src={staticFile(src)} style={{ position: "absolute", left, top, width: w * s, height: h * s, filter: "brightness(1.08) saturate(1.35) contrast(1.12) drop-shadow(0 0 18px rgba(0,0,0,0.85))" }} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="eyeHalo">
            <stop offset="0%" stopColor="#ff2020" stopOpacity={0.85} />
            <stop offset="35%" stopColor="#ff2020" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
          </radialGradient>
          <radialGradient id="eyeStreak">
            <stop offset="0%" stopColor="#ff6a50" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
          </radialGradient>
          <filter id="eyeBlur" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={eyeR * 0.8} />
          </filter>
        </defs>
        <EyeGlow x={left + eye[0] * s} y={top + eye[1] * s} r={eyeR} />
      </svg>
    </AbsoluteFill>
  );
};
export const PreviewA: React.FC = () => <PoliticiansPreview src="brainwash/thumbsrc/cutout-th1.png" w={1672} h={941} s={0.9} left={570} eye={[1156, 184]} eyeR={7} />;
export const PreviewB: React.FC = () => <PoliticiansPreview src="brainwash/thumbsrc/cutout-test.png" w={4441} h={2961} s={0.285} left={640} eye={[3073, 535]} eyeR={7} />;

// 2–5 — the professor series (Flow images, Gemini mark removed by scripts/remove-gemini-wm.py): the lab photo brightened like the
// references, a blue wash on the empty left, the label + chip top-left, and a red glow on the PROFESSOR's eye.
// Eye positions are in source pixels (2752×1536); "cover" maps them by ×0.7031 and −7.6 px in x.
const SRC_K = 1080 / 1536;
const SRC_DX = (2752 * SRC_K - 1920) / 2;
type Bg = { readonly kind: "map" } | { readonly kind: "photo"; readonly src: string; readonly pos?: string; readonly dim?: number };
const ProfThumb: React.FC<{ readonly src: string; readonly bg: Bg; readonly label: string; readonly chip: string; readonly labelSize?: number; readonly eye: readonly [number, number]; readonly eyeR: number }> = ({ src, bg, label, chip, labelSize = 118, eye, eyeR }) => (
  <AbsoluteFill style={{ background: "#061230" }}>
    {/* a calm, story-related background (user: NASA night, a darkish lab or similar, not too noisy) */}
    {bg.kind === "map" ? (
      <>
        <Img src={staticFile("brainwash/archival/hook-night-map-4k.jpg")} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.2) saturate(1.5) contrast(1.1)" }} />
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <radialGradient id="pinGlow2">
              <stop offset="0%" stopColor="#ff2a2a" stopOpacity={0.95} />
              <stop offset="100%" stopColor="#ff2a2a" stopOpacity={0} />
            </radialGradient>
          </defs>
          {PINS.map((pp) => {
            const { x, y } = mapXY(pp.lon, pp.lat);
            return (
              <g key={`${pp.lon}`}>
                <circle cx={x} cy={y} r={46} fill="url(#pinGlow2)" />
                <circle cx={x} cy={y} r={11} fill="#ff2a2a" stroke="#fff" strokeWidth={3} />
              </g>
            );
          })}
        </svg>
      </>
    ) : (
      <>
        <Img src={staticFile(bg.src)} style={{ position: "absolute", left: -40, top: -40, width: 2000, height: 1160, objectFit: "cover", objectPosition: bg.pos ?? "50% 50%", filter: `blur(7px) brightness(${bg.dim ?? 0.5}) saturate(1.25)` }} />
        <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(10,40,110,0.55) 0%, rgba(10,30,80,0.35) 60%, rgba(0,0,0,0.2) 100%)" }} />
      </>
    )}
    <AbsoluteFill style={{ background: "linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 40%)" }} />
    <Img src={staticFile(src)} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.3) saturate(1.4) contrast(1.12) drop-shadow(0 0 22px rgba(0,0,0,0.9))" }} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="eyeHalo">
          <stop offset="0%" stopColor="#ff2020" stopOpacity={0.85} />
          <stop offset="35%" stopColor="#ff2020" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="eyeStreak">
          <stop offset="0%" stopColor="#ff6a50" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#ff2020" stopOpacity={0} />
        </radialGradient>
        <filter id="eyeBlur" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation={eyeR * 0.8} />
        </filter>
      </defs>
      <EyeGlow x={eye[0] * SRC_K - SRC_DX} y={eye[1] * SRC_K} r={eyeR * SRC_K} />
    </svg>
    <Label x={200} y={48} t={label} size={labelSize} />
    <Label x={200} y={48 + labelSize * 1.3} t={chip} size={46} />
  </AbsoluteFill>
);
export const Thumb2: React.FC = () => <ProfThumb src="brainwash/thumbsrc/cutout-professor-hand.png" bg={{ kind: "photo", src: "brainwash/archival/hook-mkultra-lsd.jpg", pos: "50% 30%", dim: 0.28 }} label="MKULTRA" chip="DECLASSIFIED" eye={[1940, 341]} eyeR={10} />;
export const Thumb3: React.FC = () => <ProfThumb src="brainwash/thumbsrc/cutout-professor-watch.png" bg={{ kind: "map" }} label="MIND CONTROL?" chip="65% OBEYED" labelSize={104} eye={[1678, 510]} eyeR={16} />;
export const Thumb4: React.FC = () => <ProfThumb src="brainwash/thumbsrc/cutout-professor-puppet.png" bg={{ kind: "photo", src: "brainwash/flow/flow6-1950s-lab-CLEAN.png" }} label="CONTROLLED" chip="1951 – 1971" eye={[2070, 244]} eyeR={9} />;
export const Thumb5: React.FC = () => <ProfThumb src="brainwash/thumbsrc/cutout-professor-whisper.png" bg={{ kind: "photo", src: "brainwash/archival/ch3-ect-machine.jpg" }} label="WIPED" chip="MONTREAL" eye={[2122, 467]} eyeR={14} />;

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "BW-Thumb1", C: Thumb1 },
  { id: "BW-Thumb2", C: Thumb2 },
  { id: "BW-Thumb3", C: Thumb3 },
  { id: "BW-Thumb4", C: Thumb4 },
  { id: "BW-Thumb5", C: Thumb5 },
  { id: "BW-Preview-th1", C: PreviewA },
  { id: "BW-Preview-test", C: PreviewB },
];
