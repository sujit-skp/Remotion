import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Cue } from "./cues";
import { PART1_CUES, PART1_SHOTS } from "./scenes/Part1";
import { PART2_CUES, PART2_SHOTS } from "./scenes/Part2";
import { PART3_CUES, PART3_SHOTS } from "./scenes/Part3";
import { PART4_CUES, PART4_SHOTS } from "./scenes/Part4";
import { PART5_CUES, PART5_SHOTS } from "./scenes/Part5";
import { PART6_CUES, PART6_SHOTS } from "./scenes/Part6";
import { PART7_CUES, PART7_SHOTS } from "./scenes/Part7";
import { PART8_CUES, PART8_SHOTS } from "./scenes/Part8";
import { PART9_CUES, PART9_SHOTS } from "./scenes/Part9";
import { clamp01, ease, ramp } from "./theme";
import { FPS, LINES, S, SECTIONS, VO_DURATION } from "./timing";

// Toby the Little Pumpkin Who Saved Halloween — ~15 min 2D kids story (Cucu Adventures).
// Script, cast, voiceover and music: "Stories/5 the Little Pumpkin/" (media hard-linked into public/pumpkin/).
// Rebuild the voiceover:  node ../tools/cast.mjs "Stories/5 the Little Pumpkin/Story Script.txt"  (every shot re-syncs to it)
// Built and reviewed in parts (Pumpkin-Part1 …); the whole film is Pumpkin.

type ShotC = React.FC<{ t: number }>;
const SHOTS: [number, ShotC][] = [...PART1_SHOTS, ...PART2_SHOTS, ...PART3_SHOTS, ...PART4_SHOTS, ...PART5_SHOTS, ...PART6_SHOTS, ...PART7_SHOTS, ...PART8_SHOTS, ...PART9_SHOTS];
const CUES: Cue[] = [...PART1_CUES, ...PART2_CUES, ...PART3_CUES, ...PART4_CUES, ...PART5_CUES, ...PART6_CUES, ...PART7_CUES, ...PART8_CUES, ...PART9_CUES];

const XF = 0.4; // crossfade between shots inside a section
// The film's ending (user, 2026-10-15: "add fade out at the end"): after Toby's "Happy Halloween!" the picture fades to black
// and the voice, music and every sound effect fade out together on the same curve.
const FADE_OUT = 2.2;
const FADE_START = VO_DURATION - FADE_OUT;
const endFade = (abs: number) => 1 - ease(ramp(abs, FADE_START, VO_DURATION - 0.05));
const IRIS = 0.38; // iris close/open at each new section
const SECTION_STARTS = SECTIONS.slice(1).map((s) => s.start);
const isSectionStart = (t: number) => SECTION_STARTS.some((s) => Math.abs(s - t) < 0.01);

const Iris: React.FC<{ r: number }> = ({ r }) => {
  if (r >= 1) return null;
  const R = r * Math.hypot(1920, 1080) * 0.6;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <path d={`M-10 -10 H1930 V1090 H-10Z M${960 - R} 540 a${R} ${R} 0 1 0 ${R * 2} 0 a${R} ${R} 0 1 0 ${-R * 2} 0Z`} fill="#2a1a4a" fillRule="evenodd" />
      </svg>
    </AbsoluteFill>
  );
};

const Sfx: React.FC = () => (
  <>
    {CUES.map((cue, i) => {
      const frames = Math.max(6, Math.round((cue.len ?? 3) * FPS));
      const level = cue.vol ?? 1;
      return (
        <Sequence key={i} from={Math.max(0, Math.round(cue.at * FPS))} durationInFrames={frames} layout="none" name={`sfx ${cue.name}`}>
          <Html5Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={(f) => level * 0.8 * interpolate(f, [frames - 6, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * endFade(cue.at + f / FPS)} />
        </Sequence>
      );
    })}
  </>
);

// Music ducks under speech and rises a little in the gaps
const SPEAKING = LINES.map((l) => [l.start, l.end] as const);
const musicLevel = (t: number) => {
  let d = 9;
  for (const [a, b] of SPEAKING) {
    if (t >= a && t <= b) return 0.07;
    d = Math.min(d, t < a ? a - t : t - b);
  }
  return 0.07 + Math.min(1, d / 0.6) * 0.08;
};

// from: where this cut starts (seconds); end: where it stops — the whole film, or one review part
export const PumpkinFilm: React.FC<{ from?: number; end?: number }> = ({ from = 0, end = VO_DURATION }) => {
  const frame = useCurrentFrame();
  const t = from + frame / FPS;
  let k = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i][0]) k = i;
  const [start, Cur] = SHOTS[k];
  const next = Math.min(SHOTS[k + 1]?.[0] ?? end, end);
  const iris = isSectionStart(start);
  const nextIris = isSectionStart(next);
  const Prev = k > 0 && !iris && t < start + XF ? SHOTS[k - 1][1] : null;
  const r = Math.min(iris ? ease(ramp(t, start, start + IRIS)) : 1, nextIris ? 1 - ease(ramp(t, next - IRIS, next)) : 1);
  const fullEnd = end >= VO_DURATION - 0.01;
  return (
    <AbsoluteFill style={{ backgroundColor: "#2a1a4a" }}>
      {Prev && (
        <AbsoluteFill>
          <Prev t={t} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ opacity: Prev ? ease(ramp(t, start, start + XF)) : 1 }}>
        <Cur t={t} />
      </AbsoluteFill>
      <Iris r={r} />
      <AbsoluteFill style={{ backgroundColor: "#fff6e8", opacity: from === 0 ? 1 - ramp(t, 0, 0.5) : 0 }} />
      <Sequence from={-Math.round(from * FPS)} layout="none">
        <Html5Audio src={staticFile("pumpkin/voiceover.wav")} volume={(f) => endFade(f / FPS)} />
        <Html5Audio src={staticFile("pumpkin/music.mp3")} volume={(f) => musicLevel(f / FPS) * (fullEnd ? endFade(f / FPS) : clamp01(1 - (f / FPS - (end - 2.5)) / 2.5))} />
        <Sfx />
      </Sequence>
    </AbsoluteFill>
  );
};
export { S };

// ---------- pieces for the Shorts ----------

// The film's picture at film time t: the shot playing then (with the crossfade from the previous shot), no iris or fades
export const ShotAt: React.FC<{ t: number }> = ({ t }) => {
  let k = 0;
  for (let i = 0; i < SHOTS.length; i++) if (t >= SHOTS[i][0]) k = i;
  const [start, Cur] = SHOTS[k];
  const Prev = k > 0 && !isSectionStart(start) && t < start + XF ? SHOTS[k - 1][1] : null;
  return (
    <AbsoluteFill>
      {Prev && (
        <AbsoluteFill>
          <Prev t={t} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ opacity: Prev ? ease(ramp(t, start, start + XF)) : 1 }}>
        <Cur t={t} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// The film's sound from film time `from` for `dur` seconds (voice, music, SFX), with short fades at the edges so cuts
// never click. Place it inside a Sequence that starts where this span should play in the Short.
export const FilmAudio: React.FC<{ from: number; dur: number; voice?: boolean; sfx?: boolean; music?: boolean }> = ({ from, dur, voice = true, sfx = true, music = true }) => {
  // NB: Remotion's volume callback counts frames from where the audio starts playing (here: the start of this span),
  // not from the start of the file — so f / FPS is "seconds into this span" and the film time is from + f / FPS.
  const edge = (f: number) => {
    const lt = f / FPS;
    return clamp01(lt / 0.12) * clamp01((dur - lt) / 0.25);
  };
  return (
    <Sequence from={-Math.round(from * FPS)} layout="none">
      {voice && <Html5Audio src={staticFile("pumpkin/voiceover.wav")} volume={(f) => edge(f)} />}
      {music && <Html5Audio src={staticFile("pumpkin/music.mp3")} volume={(f) => musicLevel(from + f / FPS) * edge(f)} />}
      {sfx && <Sfx />}
    </Sequence>
  );
};

// The black fade-out, drawn above the watermark so the logo fades with the picture (Root layers it over the watermarked film)
export const EndBlack: React.FC<{ from?: number; end?: number }> = ({ from = 0, end = VO_DURATION }) => {
  const t = from + useCurrentFrame() / FPS;
  if (end < VO_DURATION - 0.01) return null;
  const o = 1 - endFade(t);
  return o > 0 ? <AbsoluteFill style={{ backgroundColor: "#000000", opacity: o }} /> : null;
};
