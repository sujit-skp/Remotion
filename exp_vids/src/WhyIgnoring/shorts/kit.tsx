// Shared kit for Story 04's vertical Shorts (1080×1920, 30 fps; rendered --scale=2 → 2160×3840).
// Layout: action in y 180–1250, captions at y 1380, nothing important below ~1500 (Shorts title/subscribe UI).
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame } from "remotion";
import { SfxCue, SfxTrack } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, TITLE_FONT, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../lib/palette";
import { rotate04 } from "../sfx";

export const SW = 1080;
export const SH = 1920;
export const FLOOR_Y = 1200; // feet line for standing characters
export const CAPTION_Y = 1380;
export const END_TAG = 1.6; // seconds held after the last word for the end tag

export interface Word {
  readonly word: string;
  readonly start: number;
  readonly end: number;
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’'`]/g, "")
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// Phrase → start/end time lookups for one Short's own voiceover.
export const makeWords = (words: readonly Word[]) => {
  const tokens = words.flatMap((w, i) => norm(w.word).map((t) => ({ t, i })));
  const find = (phrase: string, after = 0) => {
    const want = norm(phrase);
    for (let k = 0; k + want.length <= tokens.length; k++) {
      if (words[tokens[k].i].start < after - 1e-4) continue;
      if (want.every((x, j) => tokens[k + j].t === x)) return [words[tokens[k].i].start, words[tokens[k + want.length - 1].i].end] as const;
    }
    throw new Error(`short words: "${phrase}" not found after ${after}`);
  };
  return {
    at: (p: string, after = 0) => find(p, after)[0],
    endOf: (p: string, after = 0) => find(p, after)[1],
    last: words[words.length - 1].end,
  };
};

// 2–4 word caption chunks: break on punctuation, or after 4 words (3 if the words are long).
export const captionChunks = (words: readonly Word[]) => {
  const chunks: { text: string; start: number; end: number }[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (!cur.length) return;
    chunks.push({ text: cur.map((w) => w.word).join(" ").replace(/["“”]/g, ""), start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  const small = /^(a|an|the|to|of|in|on|and|or|but|that|is|was|for|with|by|at|your|their|it|its|as)$/i;
  for (const w of words) {
    // hard width limit: start a new caption before it would pass ~20 characters
    if (cur.length && (cur.map((x) => x.word).join(" ") + " " + w.word).length > 20) flush();
    cur.push(w);
    const chars = cur.map((x) => x.word).join(" ").length;
    const ends = /[.?!]["”]?$/.test(w.word);
    if (ends) flush(); // never let a caption run across a sentence break
    else if (/[,:;]$/.test(w.word) && cur.length >= 2) flush();
    else if ((cur.length >= 4 || chars > 22) && !small.test(w.word.replace(/[^a-z']/gi, ""))) flush();
    else if (cur.length >= 5) flush();
  }
  flush();
  // a chunk stays on screen until the next one starts
  return chunks.map((c, i) => ({ ...c, end: i + 1 < chunks.length ? chunks[i + 1].start : c.end + 0.4 }));
};

export const Captions: React.FC<{ readonly now: number; readonly chunks: ReturnType<typeof captionChunks>; readonly stopAt: number }> = ({ now, chunks, stopAt }) => {
  if (now >= stopAt) return null;
  const c = chunks.find((k) => now >= k.start - 0.05 && now < k.end);
  if (!c) return null;
  const s = popAt(now, c.start - 0.05, 14, 260);
  // fit inside 920 px (80 px margin each side): Luckiest Guy caps ≈ 0.62 em per character, plus the outline
  const size = Math.min(86, 920 / (c.text.length * 0.62 + 0.4));
  return (
    <g transform={`translate(540 ${CAPTION_Y}) scale(${0.75 + 0.25 * s})`}>
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontSize={size}
        fill="#fff"
        stroke={PAL.ink}
        strokeWidth={16}
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {c.text.toUpperCase()}
      </text>
    </g>
  );
};

// End tag: a card + bouncing arrow pointing down at the Related Video link area.
export const EndTag: React.FC<{ readonly now: number; readonly from: number; readonly line1: string; readonly line2: string }> = ({ now, from, line1, line2 }) => {
  const s = popAt(now, from);
  if (s < 0.01) return null;
  const bob = Math.sin((now - from) * 7) * 14;
  return (
    <g>
      <rect width={SW} height={SH} fill={PAL.navy} opacity={0.55 * Math.min(1, s)} />
      <g transform={`translate(540 760) scale(${s})`} stroke={PAL.ink} strokeWidth={3}>
        <rect x={-460} y={-170} width={920} height={340} rx={40} fill={PAL.paper} />
        <text x={0} y={-40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill={PAL.navy} stroke="none">
          {line1}
        </text>
        <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={66} fill={PAL.coral} stroke="none">
          {line2}
        </text>
      </g>
      <g transform={`translate(540 ${1060 + bob})`} stroke={PAL.ink} strokeWidth={4}>
        <path d="M -40 -90 L 40 -90 L 40 10 L 90 10 L 0 110 L -90 10 L -40 10 Z" fill={PAL.mustard} />
      </g>
    </g>
  );
};

// Frame shell: SVG stage + voice + SFX.
export const ShortShell: React.FC<{
  readonly voice: string;
  readonly cues: readonly SfxCue[];
  readonly bg: string;
  readonly children: (now: number) => React.ReactNode;
}> = ({ voice, cues, bg, children }) => {
  const now = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ background: bg }}>
      <svg viewBox={`0 0 ${SW} ${SH}`} width={SW} height={SH} style={{ position: "absolute", inset: 0 }}>
        <g stroke={PAL.ink} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {children(now)}
        </g>
      </svg>
      <Audio src={staticFile(voice)} />
      <SfxTrack cues={rotate04(cues)} offset={0} />
    </AbsoluteFill>
  );
};

// ---------- small shared drawings ----------
export const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 44, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

export const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly fill?: string; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, w, h, s, fill = PAL.paper, rot = 0, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={PAL.ink} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={fill} />
      {children}
    </g>
  );

export const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly s: number; readonly rot?: number; readonly size?: number }> = ({ x, y, t, s, rot = -8, size = 64 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * s})`} opacity={Math.min(1, s * 1.4)}>
      <rect x={-t.length * size * 0.33 - 30} y={-size * 0.85} width={t.length * size * 0.66 + 60} height={size * 1.7} rx={18} fill={PAL.paper} stroke={PAL.bad} strokeWidth={8} />
      <Txt y={size * 0.34} t={t} size={size} c={PAL.bad} />
    </g>
  );

export const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6}>
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

export const BigPhone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot?: number; readonly children?: React.ReactNode }> = ({ x, y, s, rot = 0, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={PAL.ink} strokeWidth={3}>
      <rect x={-200} y={-340} width={400} height={680} rx={52} fill={PAL.navy} />
      <rect x={-174} y={-300} width={348} height={600} rx={30} fill={PAL.paper} />
      {children}
    </g>
  );

// A plain vertical room: wall, a floor line at FLOOR_Y, optional skirting colour.
export const Room: React.FC<{ readonly wall: string; readonly floor: string; readonly children?: React.ReactNode }> = ({ wall, floor, children }) => (
  <g>
    <rect width={SW} height={SH} fill={wall} stroke="none" />
    <rect x={0} y={FLOOR_Y - 10} width={SW} height={SH - FLOOR_Y + 10} fill={floor} stroke="none" />
    <path d={`M 0 ${FLOOR_Y - 10} L ${SW} ${FLOOR_Y - 10}`} />
    {children}
  </g>
);

export const fade = (now: number, a: number, b: number) => ramp(now, a, b);
export const ease = (k: number) => k * k * (3 - 2 * k);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
