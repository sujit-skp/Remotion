import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { S1Hook } from "./scenes/S1Hook";
import { S2Sunnyville } from "./scenes/S2Sunnyville";
import { S3Nothing } from "./scenes/S3Nothing";
import { S4Tank } from "./scenes/S4Tank";
import { S5Door } from "./scenes/S5Door";
import { S6Wally } from "./scenes/S6Wally";
import { S7LostLand } from "./scenes/S7LostLand";
import { S8Cycle } from "./scenes/S8Cycle";
import { S9Village } from "./scenes/S9Village";
import { S10Monster } from "./scenes/S10Monster";
import { S11Race } from "./scenes/S11Race";
import { S12Garden } from "./scenes/S12Garden";
import { S13Challenge } from "./scenes/S13Challenge";
import { S14LastDrop } from "./scenes/S14LastDrop";
import { S15Back } from "./scenes/S15Back";
import { S16Message } from "./scenes/S16Message";
import { S17Patrol } from "./scenes/S17Patrol";
import { GRADE_FILTER } from "./grade";
import { SubscribePops } from "./SubscribePop";
import { useView } from "./stage";
import { CUES, musicLevel } from "./sfx";
import { FPS, OUT, clamp01, ease, ramp } from "./theme";
import { DURATION_FRAMES, S, VO_DURATION } from "./timing";

// The Last Drop — ~22 min 2D kids' story about saving water (Cucu Adventures).
// Script, cast, voiceover and music: "Stories/3 save water for kids/" (media hard-linked into public/lastdrop/).
// Rebuild the voiceover:  node ../tools/cast.mjs "Stories/3 save water for kids/Story Script.txt"  (every scene re-syncs to it)
export const LAST_DROP_DURATION = DURATION_FRAMES;

type SceneC = React.FC<{ readonly t: number }>;
const SCENES: [number, SceneC][] = [
  [0, S1Hook],
  [S(2).start, S2Sunnyville],
  [S(3).start, S3Nothing],
  [S(4).start, S4Tank],
  [S(5).start, S5Door],
  [S(6).start, S6Wally],
  [S(7).start, S7LostLand],
  [S(8).start, S8Cycle],
  [S(9).start, S9Village],
  [S(10).start, S10Monster],
  [S(11).start, S11Race],
  [S(12).start, S12Garden],
  [S(13).start, S13Challenge],
  [S(14).start, S14LastDrop],
  [S(15).start, S15Back],
  [S(16).start, S16Message],
  [S(17).start, S17Patrol],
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

const Sfx: React.FC<{ readonly from?: number; readonly to?: number }> = ({ from = 0, to = 1e9 }) => (
  <>
    {CUES.filter((c) => c.at >= from - 4 && c.at <= to).map((cue, i) => {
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

// The scene that is on at time t, with the iris around scene changes
export const Film: React.FC<{ readonly t: number; readonly end?: number }> = ({ t, end = VO_DURATION }) => {
  let k = 0;
  for (let i = 0; i < SCENES.length; i++) if (t >= SCENES[i][0]) k = i;
  const Scene = SCENES[k][1];
  const next = Math.min(SCENES[k + 1]?.[0] ?? end, end);
  const r = k > 0 ? Math.min(ease(ramp(t, SCENES[k][0], SCENES[k][0] + IRIS)), 1 - ease(ramp(t, next - IRIS, next))) : 1 - ease(ramp(t, next - IRIS, next));
  return (
    <>
      <Scene t={t} />
      <Iris r={r} />
    </>
  );
};

// end: where this cut of the film stops (seconds) — the full film, or the end of a review part
// grade: an optional extra colour boost as a CSS filter (off by default: the palette is bright already)
// pops: the small subscribe reminder every ~3 min (off in the Shorts)
export const LastDrop: React.FC<{ readonly end?: number; readonly grade?: boolean; readonly pops?: boolean }> = ({ end = VO_DURATION, grade = false, pops = true }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const fullEnd = end >= VO_DURATION - 0.01;
  return (
    <AbsoluteFill style={{ backgroundColor: OUT }}>
      <AbsoluteFill style={{ filter: grade ? GRADE_FILTER : undefined }}>
        <Film t={t} end={end} />
      </AbsoluteFill>
      {pops && <SubscribePops t={t} />}
      <AbsoluteFill style={{ backgroundColor: "#f4fbff", opacity: 1 - ramp(t, 0, 0.5) + (fullEnd ? ramp(t, VO_DURATION - 1.2, VO_DURATION - 0.1) : 0) }} />
      <Html5Audio src={staticFile("lastdrop/voiceover.wav")} />
      <Html5Audio src={staticFile("lastdrop/music.mp3")} volume={(f) => musicLevel(f / FPS) * clamp01(1 - (f / FPS - (end - 3)) / 3)} />
      <Sfx />
    </AbsoluteFill>
  );
};
export const partFrames = (lastScene: number) => Math.ceil(S(lastScene).end * FPS);
