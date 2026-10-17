// Story 05 Shorts kit (1080×1920, 30 fps; rendered --scale=2 → 2160×3840). User's spec:
// safe zone x 80–920, y 220–1420 (right edge 930+ = YouTube buttons, y 1470+ = title/related-video UI);
// captions centred at y 1280, white + #0F172A outline, active word #FACC15; splits are TOP/BOTTOM (y 0–960 / 960–1920).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { SfxCue, SfxTrack } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, TITLE_FONT, popAt } from "../../ExtremeWealth/lib/theme";
import { captionChunks, makeWords, Word } from "../../WhyIgnoring/shorts/kit";
import { PAL } from "../lib/cast";
import { O } from "../lib/props";
import { rotate05 } from "../sfx";

export { captionChunks, makeWords };
export type { Word };
export const SW = 1080;
export const SH = 1920;
export const CX = 500; // centre of the safe zone (x 80–920)
export const FEET = 1300; // default feet line for a 1920×1080 set shown full-frame (its floor y 905 lands here)
export const CAPTION_Y = 1440; // in the free floor space below the characters (user, 2026-10-17)
export const END_TAG = 1.8;
const SLATE = "#0F172A";
const HIGHLIGHT = "#FACC15";

// Captions: 2–4 word chunks; the word being spoken is yellow.
export const Captions: React.FC<{ readonly now: number; readonly words: readonly Word[]; readonly chunks: ReturnType<typeof captionChunks>; readonly stopAt: number; readonly y?: number }> = ({ now, words, chunks, stopAt, y = CAPTION_Y }) => {
  if (now >= stopAt) return null;
  const c = chunks.find((k) => now >= k.start - 0.05 && now < k.end);
  if (!c) return null;
  const ws = words.filter((w) => w.start >= c.start - 1e-3 && w.start < c.end - 1e-3).slice(0, 6);
  const text = ws.map((w) => w.word.replace(/["“”]/g, "")).join(" ").toUpperCase();
  const s = popAt(now, c.start - 0.05, 14, 260);
  const size = Math.min(84, 800 / (text.length * 0.62 + 0.4));
  return (
    <g transform={`translate(${CX} ${y}) scale(${0.8 + 0.2 * s})`}>
      <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={size} stroke={SLATE} strokeWidth={size * 0.2} strokeLinejoin="round" paintOrder="stroke">
        {ws.map((w, i) => (
          <tspan key={i} fill={now >= w.start - 0.03 && now < w.end + 0.08 ? HIGHLIGHT : "#ffffff"}>
            {(i ? " " : "") + w.word.replace(/["“”]/g, "").toUpperCase()}
          </tspan>
        ))}
      </text>
    </g>
  );
};

// End pill at y 1360 with a bouncing arrow down to the Related Video link.
export const EndPill: React.FC<{ readonly now: number; readonly from: number; readonly text: string; readonly color?: string }> = ({ now, from, text, color = RED_ }) => {
  const s = popAt(now, from);
  if (s < 0.01) return null;
  const bob = Math.abs(Math.sin((now - from) * 6)) * 22;
  const w = text.length * 34 + 120;
  return (
    <g>
      <rect width={SW} height={SH} fill={SLATE} opacity={0.3 * Math.min(1, s)} stroke="none" />
      <g transform={`translate(${CX} 1330) scale(${s})`}>
        <rect x={-w / 2} y={-56} width={w} height={112} rx={56} fill="#fff" stroke={color} strokeWidth={8} />
        <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={color} stroke="none">
          {text}
        </text>
      </g>
      <g transform={`translate(${CX} ${1420 + bob})`} {...O} strokeWidth={4}>
        <path d="M -26 -30 L 26 -30 L 26 10 L 56 10 L 0 60 L -56 10 L -26 10 Z" fill={color} />
      </g>
    </g>
  );
};
const RED_ = "#EF4444";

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
      <SfxTrack cues={rotate05(cues)} offset={0} />
    </AbsoluteFill>
  );
};

// A 1920×1080 set shown in the vertical frame: its point `fx` lands at x = CX, its floor at FEET; `top` fills above it.
// The set group gets stroke="none" so its full-size background rect shows no outline (the "line at the top");
// sets, props and characters set their own strokes.
export const SetView: React.FC<{ readonly fx: number; readonly top: string; readonly floor?: string; readonly zoom?: number; readonly feet?: number; readonly children: React.ReactNode }> = ({ fx, top, floor, zoom = 1, feet = FEET, children }) => (
  <g>
    <rect width={SW} height={SH} fill={top} stroke="none" />
    {floor && <rect y={feet} width={SW} height={SH - feet} fill={floor} stroke="none" />}
    <g stroke="none" transform={`translate(${CX} ${feet}) scale(${zoom}) translate(${-fx} ${-905})`}>
      {children}
    </g>
  </g>
);

// Split layouts (TOP/BOTTOM): Maya on her sofa fills the top half; Ethan on his bed fills the bottom half
// with his head below the split line. Captions sit at SPLIT_CAPTION_Y (on the rug, above the split line).
export const SPLIT_CAPTION_Y = 880;
export const TopMaya: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <g stroke="none" transform="translate(500 800) scale(1.25) translate(-1000 -905)">
    {children}
  </g>
);
export const BottomEthan: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <g stroke="none" transform="translate(530 1570) scale(1.4) translate(-760 -905)">
    {children}
  </g>
);

// Clip one half of the frame (top: y 0–960, bottom: 960–1920) for the TOP/BOTTOM split.
export const Half: React.FC<{ readonly id: string; readonly top: boolean; readonly children: React.ReactNode }> = ({ id, top, children }) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={0} y={top ? 0 : 960} width={SW} height={960} />
      </clipPath>
    </defs>
    <g clipPath={`url(#${id})`}>{children}</g>
  </g>
);

export const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 44, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// Rectangular rubber stamp (e.g. COLD?).
export const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly s: number; readonly rot?: number; readonly size?: number; readonly color?: string }> = ({ x, y, t, s, rot = -10, size = 80, color = RED_ }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.5 + 0.5 * Math.min(1, s)})`} opacity={Math.min(1, s * 1.5)}>
      <rect x={-t.length * size * 0.34 - 34} y={-size * 0.85} width={t.length * size * 0.68 + 68} height={size * 1.7} rx={14} fill="#fff" fillOpacity={0.85} stroke={color} strokeWidth={10} />
      <Txt y={size * 0.34} t={t} size={size} c={color} />
    </g>
  );
