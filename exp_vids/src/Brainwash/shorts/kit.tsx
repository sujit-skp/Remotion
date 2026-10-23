// Story 07 Shorts kit (1080×1920, 30 fps; rendered --scale=2 → 2160×3840). User (2026-10-22): BIG characters, no empty space,
// NO captions — the picture fills the frame; only short stamps for key words. Safe zone x 80–920 (right 930+ = YouTube buttons),
// nothing important below y 1470 except the end tag. Characters fill the lower ~55%; stamps go in the top band (y 150–760).
import React from "react";
import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SfxCue, SfxTrack } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, TITLE_FONT, popAt } from "../../ExtremeWealth/lib/theme";
import { makeWords, Word } from "../../WhyIgnoring/shorts/kit";
import { PAL } from "../lib/cast";
import { O } from "../lib/places";
import { rotate07 } from "../sfx";

export { makeWords };
export type { Word };
export const SW = 1080;
export const SH = 1920;
export const CX = 500;
export const FEET = 1860; // a set's floor (y 905) lands here: the people fill the frame
export const ZOOM = 1.9;
export const END_TAG = 1.8;
const SLATE = "#0F172A";
const RED = "#EF4444";

// A 1920×1080 set filling the vertical frame: its point `fx` lands at x = CX, its floor at FEET.
export const SetView: React.FC<{ readonly fx: number; readonly zoom?: number; readonly feet?: number; readonly bg?: string; readonly children: React.ReactNode }> = ({ fx, zoom = ZOOM, feet = FEET, bg = "#2d2f45", children }) => (
  <g>
    <rect width={SW} height={SH} fill={bg} stroke="none" />
    <g stroke="none" transform={`translate(${CX} ${feet}) scale(${zoom}) translate(${-fx} ${-905})`}>
      {children}
    </g>
  </g>
);

export const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 44, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// Rubber stamp for the key words (the only on-screen text besides labels).
export const Stamp: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly s: number; readonly rot?: number; readonly size?: number; readonly color?: string }> = ({ x = CX, y, t, s, rot = -8, size = 80, color = RED }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.5 + 0.5 * Math.min(1, s)})`} opacity={Math.min(1, s * 1.5)}>
      <rect x={-t.length * size * 0.34 - 34} y={-size * 0.85} width={t.length * size * 0.68 + 68} height={size * 1.7} rx={14} fill="#fff" fillOpacity={0.92} stroke={color} strokeWidth={10} />
      <Txt y={size * 0.34} t={t} size={size} c={color} />
    </g>
  );

// Real photo first (a real person's first mention): a framed photo card with name + credit.
export const PhotoCard: React.FC<{ readonly now: number; readonly at: number; readonly dur?: number; readonly src: string; readonly name: string; readonly credit: string }> = ({ now, at, dur = 2.6, src, name, credit }) => {
  if (now < at || now > at + dur) return null;
  const s = popAt(now, at);
  return (
    <g>
      <rect width={SW} height={SH} fill={SLATE} opacity={0.55} stroke="none" />
      <g transform={`translate(${CX} 760) rotate(-3) scale(${s})`}>
        <rect x={-300} y={-380} width={600} height={800} rx={14} fill={PAL.paper} {...O} strokeWidth={4} />
        <foreignObject x={-270} y={-350} width={540} height={620}>
          <Img src={staticFile(src)} style={{ width: 540, height: 620, objectFit: "cover", filter: "contrast(1.08)" }} />
        </foreignObject>
        <Txt y={350} t={name} size={54} />
      </g>
      <Txt x={CX} y={1260} t={credit} size={24} c={PAL.paper} />
    </g>
  );
};

// Hybrid shot (user, 2026-10-22: some photos, some drawings): a photo filling the vertical frame with a slow zoom,
// a small credit at the bottom. `pos` = which part of a landscape photo to keep (CSS object-position).
export const PhotoShot: React.FC<{ readonly now: number; readonly from: number; readonly to: number; readonly src: string; readonly pos?: string; readonly credit: string }> = ({ now, from, to, src, pos = "50% 50%", credit }) => {
  const k = Math.max(0, Math.min(1, (now - from) / Math.max(0.1, to - from)));
  return (
    <g>
      <foreignObject x={0} y={0} width={SW} height={SH}>
        <Img src={staticFile(src)} style={{ width: SW, height: SH, objectFit: "cover", objectPosition: pos, transform: `scale(${1.04 + 0.1 * k})`, filter: "contrast(1.08) saturate(1.15)" }} />
      </foreignObject>
      <rect x={0} y={SH - 70} width={SW} height={70} fill={SLATE} opacity={0.5} stroke="none" />
      <Txt x={CX} y={SH - 26} t={credit} size={22} c={PAL.paper} />
    </g>
  );
};

// Real archive footage filling the vertical frame (muted), from `from` to `to` seconds of the Short, starting at `startAt` s of the clip.
export const VideoShot: React.FC<{ readonly now: number; readonly from: number; readonly to: number; readonly src: string; readonly startAt: number; readonly pos?: string; readonly credit: string }> = ({ now, from, to, src, startAt, pos = "50% 50%", credit }) =>
  now < from || now >= to ? null : (
    <g>
      <foreignObject x={0} y={0} width={SW} height={SH}>
        <Sequence from={Math.round(from * 30)} durationInFrames={Math.max(1, Math.round((to - from) * 30))} layout="none">
          <OffthreadVideo src={staticFile(src)} muted startFrom={Math.round(startAt * 30)} style={{ width: SW, height: SH, objectFit: "cover", objectPosition: pos, filter: "contrast(1.1)" }} />
        </Sequence>
      </foreignObject>
      <rect x={0} y={SH - 70} width={SW} height={70} fill={SLATE} opacity={0.5} stroke="none" />
      <Txt x={CX} y={SH - 26} t={credit} size={22} c={PAL.paper} />
    </g>
  );

// End pill + bouncing arrow down to the Related Video link.
export const EndPill: React.FC<{ readonly now: number; readonly from: number; readonly text: string }> = ({ now, from, text }) => {
  const s = popAt(now, from);
  if (s < 0.01) return null;
  const bob = Math.abs(Math.sin((now - from) * 6)) * 22;
  const w = text.length * 34 + 120;
  return (
    <g>
      <rect width={SW} height={SH} fill={SLATE} opacity={0.35 * Math.min(1, s)} stroke="none" />
      <g transform={`translate(${CX} 1330) scale(${s})`}>
        <rect x={-w / 2} y={-56} width={w} height={112} rx={56} fill="#fff" stroke={RED} strokeWidth={8} />
        <Txt y={20} t={text} size={56} c={RED} />
      </g>
      <g transform={`translate(${CX} ${1420 + bob})`} {...O} strokeWidth={4}>
        <path d="M -26 -30 L 26 -30 L 26 10 L 56 10 L 0 60 L -56 10 L -26 10 Z" fill={RED} />
      </g>
    </g>
  );
};

export const ShortShell: React.FC<{ readonly voice: string; readonly cues: readonly SfxCue[]; readonly children: (now: number) => React.ReactNode }> = ({ voice, cues, children }) => {
  const now = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {children(now)}
        </g>
      </svg>
      <Audio src={staticFile(voice)} />
      <SfxTrack cues={rotate07(cues)} offset={0} />
    </AbsoluteFill>
  );
};

// A white flash on a scene change.
export const flashAt = (now: number, cuts: readonly number[]) => Math.max(0, ...cuts.map((c) => 1 - Math.abs(now - c) / 0.16)) * 0.75;
