import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { S1Hook } from "./scenes/S1Hook";
import { S2Morning } from "./scenes/S2Morning";
import { S3WhoWillHelp } from "./scenes/S3WhoWillHelp";
import { S4Seeds } from "./scenes/S4Seeds";
import { S5Harvest } from "./scenes/S5Harvest";
import { S6Wind } from "./scenes/S6Wind";
import { S7Windmill } from "./scenes/S7Windmill";
import { S8Baking } from "./scenes/S8Baking";
import { S9Question } from "./scenes/S9Question";
import { S10Together, S10_START } from "./scenes/S10Together";
import { S11Lesson } from "./scenes/S11Lesson";
import { LineCtx, LineStyle } from "./cast";
import { useView } from "./stage";
import { CUES, musicLevel } from "./sfx";
import { FPS, OUT, clamp01, ease, ramp } from "./theme";
import { DURATION_FRAMES, S, VO_DURATION } from "./timing";

// The Little Red Hen and the Golden Wheat — ~10 min 2D kids story in the Ganesh-Race style.
// Script, cast, voiceover, music and sfx: Stories/1 THE LITTLE RED HEN/ (media hard-linked into public/redhen/).
// Rebuild the voiceover:  node ../tools/cast.mjs "Stories/1 THE LITTLE RED HEN/Story Script.txt"  (every scene re-syncs to it)
export const RED_HEN_DURATION = DURATION_FRAMES;

type SceneC = React.FC<{ readonly t: number }>;
const SCENES: [number, SceneC][] = [
  [0, S1Hook],
  [S(2).start, S2Morning],
  [S(3).start, S3WhoWillHelp],
  [S(4).start, S4Seeds],
  [S(5).start, S5Harvest],
  [S(6).start, S6Wind],
  [S(7).start, S7Windmill],
  [S(8).start, S8Baking],
  [S(9).start, S9Question],
  [S10_START, S10Together],
  [S(11).start, S11Lesson],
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
      const file = cue.name.startsWith("rh-") ? `redhen/${cue.name}.mp3` : `sfx/${cue.name}.mp3`;
      return (
        <Sequence key={i} from={Math.max(0, Math.round(cue.at * FPS))} durationInFrames={frames} layout="none" name={`sfx ${cue.name}`}>
          <Html5Audio src={staticFile(file)} volume={(f) => level * 0.8 * interpolate(f, [frames - 6, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        </Sequence>
      );
    })}
  </>
);

// line: the characters' outline — "ink" (brown), "none", or "self" (thin, a deeper shade of each colour)
export const RedHen: React.FC<{ readonly line?: LineStyle }> = ({ line = "ink" }) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  let k = 0;
  for (let i = 0; i < SCENES.length; i++) if (t >= SCENES[i][0]) k = i;
  const Scene = SCENES[k][1];
  const next = SCENES[k + 1]?.[0] ?? VO_DURATION + 60; // the last scene never closes (Infinity made the iris NaN → a solid screen)
  const r = k > 0 ? Math.min(ease(ramp(t, SCENES[k][0], SCENES[k][0] + IRIS)), 1 - ease(ramp(t, next - IRIS, next))) : 1 - ease(ramp(t, next - IRIS, next));

  return (
    <AbsoluteFill style={{ backgroundColor: OUT }}>
      <LineCtx.Provider value={line}>
        <Scene t={t} />
      </LineCtx.Provider>
      <Iris r={r} />
      <AbsoluteFill style={{ backgroundColor: "#fffaf0", opacity: 1 - ramp(t, 0, 0.5) + ramp(t, VO_DURATION - 1.2, VO_DURATION - 0.1) }} />
      <Html5Audio src={staticFile("redhen/voiceover.wav")} />
      <Html5Audio src={staticFile("redhen/music.mp3")} volume={(f) => musicLevel(f / FPS) * clamp01(1 - (f / FPS - (VO_DURATION - 3)) / 3)} />
      <Sfx />
    </AbsoluteFill>
  );
};
