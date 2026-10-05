import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { S1Hook } from "./scenes/S1Hook";
import { S2Farm } from "./scenes/S2Farm";
import { S3Shiny } from "./scenes/S3Shiny";
import { S4Goldsmith } from "./scenes/S4Goldsmith";
import { S5ThankYou } from "./scenes/S5ThankYou";
import { S6Again } from "./scenes/S6Again";
import { S7Special } from "./scenes/S7Special";
import { S8More } from "./scenes/S8More";
import { S9AppleTree } from "./scenes/S9AppleTree";
import { S10Night } from "./scenes/S10Night";
import { S11Empty } from "./scenes/S11Empty";
import { S12Lesson } from "./scenes/S12Lesson";
import { S13Grateful } from "./scenes/S13Grateful";
import { S14Treasure } from "./scenes/S14Treasure";
import { GRADE_FILTER } from "./grade";
import { useView } from "./stage";
import { CUES, musicLevel } from "./sfx";
import { FPS, OUT, clamp01, ease, ramp } from "./theme";
import { DURATION_FRAMES, S, VO_DURATION } from "./timing";

// The Goose with the Golden Eggs — ~17 min 2D kids story in the Red Hen house style (Cucu Adventures).
// Script, cast, voiceover and music: "Stories/2 The Goose With The Golden Eggs/" (media hard-linked into public/goose/).
// Rebuild the voiceover:  node ../tools/cast.mjs "Stories/2 The Goose With The Golden Eggs/Story Script.txt"  (every scene re-syncs to it)
// Built in parts for review (Golden-Goose-Part1 …); the whole film is Golden-Goose.
export const GOLDEN_GOOSE_DURATION = DURATION_FRAMES;
export const partFrames = (lastScene: number) => Math.ceil(S(lastScene).end * FPS);

type SceneC = React.FC<{ readonly t: number }>;
const SCENES: [number, SceneC][] = [
  [0, S1Hook],
  [S(2).start, S2Farm],
  [S(3).start, S3Shiny],
  [S(4).start, S4Goldsmith],
  [S(5).start, S5ThankYou],
  [S(6).start, S6Again],
  [S(7).start, S7Special],
  [S(8).start, S8More],
  [S(9).start, S9AppleTree],
  [S(10).start, S10Night],
  [S(11).start, S11Empty],
  [S(12).start, S12Lesson],
  [S(13).start, S13Grateful],
  [S(14).start, S14Treasure],
];
const IRIS = 0.38; // seconds to close (and to open) around each scene change

// A cartoon iris: a dark screen with a closing / opening round hole
const Iris: React.FC<{ readonly r: number }> = ({ r }) => {
  const v = useView();
  if (r >= 1) return null;
  const R = r * Math.hypot(v.w, v.h) * 0.6;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%">
        <path d={`M-10 -10 H${v.w + 10} V${v.h + 10} H-10Z M${v.w / 2 - R} ${v.h / 2} a${R} ${R} 0 1 0 ${R * 2} 0 a${R} ${R} 0 1 0 ${-R * 2} 0Z`} fill={OUT} fillRule="evenodd" />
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
          <Html5Audio src={staticFile(`sfx/${cue.name}.mp3`)} volume={(f) => level * 0.8 * interpolate(f, [frames - 6, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        </Sequence>
      );
    })}
  </>
);

// end: where this cut of the film stops (seconds) — the full film, or the end of a review part
// grade: the brighter colour grade as a CSS filter (off when the renderer applies the identical ffmpeg grade instead)
export const GoldenGoose: React.FC<{ readonly end?: number; readonly grade?: boolean }> = ({ end = VO_DURATION, grade = true }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let k = 0;
  for (let i = 0; i < SCENES.length; i++) if (t >= SCENES[i][0]) k = i;
  const Scene = SCENES[k][1];
  const next = Math.min(SCENES[k + 1]?.[0] ?? end, end);
  const r = k > 0 ? Math.min(ease(ramp(t, SCENES[k][0], SCENES[k][0] + IRIS)), 1 - ease(ramp(t, next - IRIS, next))) : 1 - ease(ramp(t, next - IRIS, next));
  const fullEnd = end >= VO_DURATION - 0.01;

  return (
    <AbsoluteFill style={{ backgroundColor: OUT }}>
      <AbsoluteFill style={{ filter: grade ? GRADE_FILTER : undefined }}>
        <Scene t={t} />
      </AbsoluteFill>
      <Iris r={r} />
      <AbsoluteFill style={{ backgroundColor: "#fffaf0", opacity: 1 - ramp(t, 0, 0.5) + (fullEnd ? ramp(t, VO_DURATION - 1.2, VO_DURATION - 0.1) : 0) }} />
      <Html5Audio src={staticFile("goose/voiceover.wav")} />
      <Html5Audio src={staticFile("goose/music.mp3")} volume={(f) => musicLevel(f / FPS) * clamp01(1 - (f / FPS - (end - 3)) / 3)} />
      <Sfx />
    </AbsoluteFill>
  );
};
