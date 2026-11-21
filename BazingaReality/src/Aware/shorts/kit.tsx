// Story 08 Shorts kit (1080×1920, 30 fps; rendered --scale=2 → 2160×3840). Same rules as Story 07's Shorts v3
// (src/Brainwash/shorts/kit.tsx): ONE continuous vertical set per Short, opening on everything (zoom 1), the camera glides
// to each beat and pulls back at the end; no cuts, NO captions, short stamps in the top band only; safe zone x 80–920.
// People at scale K = 1.1 so the wide shot fits; the film's furniture (drawn for people at 1.5 on a floor at y 905) is
// shrunk onto each floor with <OnFloor>. Bazi lip-syncs to the Short's own voice.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { SfxCue, SfxTrack } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { makeWords, Word } from "../../WhyIgnoring/shorts/kit";
import { Host, HostProps } from "../../core/Host";
import { PAL } from "../lib/cast";
import { O } from "../lib/places";
import { rotate08 } from "../sfx";

export { makeWords };
export type { Word };
export const SW = 1080;
export const SH = 1920;
export const CX = 500;
export const K = 1.1;
export const END_TAG = 1.2;
const RED = "#EF4444";

/** Head centre of a standing (or seated) Toon drawn at scale K with its feet on `floor`. */
export const headAt = (x: number, floor: number, sitting = false) => ({ x, y: floor - 318 * K + (sitting ? 70 * K : 0), r: 54 * K });

/** Film furniture (made for a floor at y 905 and people at 1.5) shrunk onto this floor at scale K. */
export const OnFloor: React.FC<{ readonly x: number; readonly floor: number; readonly children: React.ReactNode }> = ({ x, floor, children }) => (
  <g transform={`translate(${x} ${floor}) scale(${K / 1.5}) translate(${-x} -905)`}>{children}</g>
);

/** Camera over a 1080×1920 world: keys [t, zoom, fx, fy]; world (fx, fy) lands at screen (CX, 960), clamped inside the set. */
export const makeCam = (input: readonly CamKey[]) => {
  // a held shot (two identical keys) becomes a slow push-in (+7 %), so the picture never freezes
  const keys: CamKey[] = input.map((k, i) => {
    const p = input[i - 1];
    return p && p[1] === k[1] && p[2] === k[2] && p[3] === k[3] ? [k[0], k[1] * 1.07, k[2], k[3]] : k;
  });
  const cam = (now: number) => {
    const [, z0, fx0, fy0] = camAt(now, keys);
    const z = Math.max(1, z0);
    const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
    return { z, fx: clamp(fx0, CX / z, SW - (SW - CX) / z), fy: clamp(fy0, 960 / z, SH - 960 / z) };
  };
  const toScreen = (now: number, x: number, y: number) => {
    const c = cam(now);
    return { x: CX + (x - c.fx) * c.z, y: 960 + (y - c.fy) * c.z, z: c.z };
  };
  return { cam, toScreen };
};

export const World: React.FC<{ readonly c: { readonly z: number; readonly fx: number; readonly fy: number }; readonly children: React.ReactNode }> = ({ c, children }) => (
  <g stroke="none" transform={`translate(${CX} 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>
    {children}
  </g>
);

export const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 44, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// Rubber stamp for the key words (the only on-screen text besides small labels in the set).
export const Stamp: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly s: number; readonly rot?: number; readonly size?: number; readonly color?: string }> = ({ x = CX, y, t, s, rot = -6, size = 80, color = RED }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.5 + 0.5 * Math.min(1, s)})`} opacity={Math.min(1, s * 1.5)}>
      <rect x={-t.length * size * 0.34 - 34} y={-size * 0.85} width={t.length * size * 0.68 + 68} height={size * 1.7} rx={14} fill="#fff" fillOpacity={0.92} stroke={color} strokeWidth={10} />
      <Txt y={size * 0.34} t={t} size={size} c={color} />
    </g>
  );

/** Speech bubble in world space, tail to (tx, ty) — words appear in the scene, nobody mouth-talks. */
export const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly t: string; readonly s: number; readonly w?: number; readonly size?: number }> = ({
  x,
  y,
  tx,
  ty,
  t,
  s,
  w = 420,
  size = 34,
}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1, s)}) translate(${-x} ${-y})`} opacity={Math.min(1, s * 1.5)}>
      <path d={`M ${x - 40} ${y + 30} L ${tx} ${ty} L ${x + 10} ${y + 30} Z`} fill="#fff" {...O} strokeWidth={3} />
      <rect x={x - w / 2} y={y - 48} width={w} height={90} rx={45} fill="#fff" {...O} strokeWidth={3} />
      <rect x={x - 48} y={y + 28} width={56} height={12} fill="#fff" stroke="none" />
      <Txt x={x} y={y + 12} t={t} size={size} hand c={PAL.navy} />
    </g>
  );

/** Bazi, mouth driven by this Short's narration (open inside words, closed in the gaps), blinking now and then. */
export const makeBazi = (words: readonly Word[]) => {
  const talkAt = (now: number) => {
    const w = words.find((x) => now >= x.start && now <= x.end + 0.04);
    return w ? 0.3 + 0.7 * Math.abs(Math.sin(((now - w.start) * Math.PI) / 0.22)) : 0;
  };
  const Bazi: React.FC<Omit<HostProps, "talk" | "blink"> & { readonly now: number }> = ({ now, ...p }) => {
    const frame = useCurrentFrame();
    return <Host {...p} talk={talkAt(now)} blink={frame % 113 < 4} />;
  };
  return Bazi;
};

export const ShortShell: React.FC<{ readonly voice: string; readonly cues: readonly SfxCue[]; readonly bg: string; readonly children: (now: number) => React.ReactNode }> = ({ voice, cues, bg, children }) => {
  const now = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {children(now)}
        </g>
      </svg>
      <Audio src={staticFile(voice)} />
      <SfxTrack cues={rotate08(cues)} offset={0} />
    </AbsoluteFill>
  );
};
