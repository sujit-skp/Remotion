import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { SfxCue, SfxTrack } from "./lib/sfx";
import { FPS, SceneProps, TimeWarp } from "./lib/theme";

export interface SceneDef {
  // Absolute start/end in the voice track (seconds)
  readonly from: number;
  readonly to: number;
  readonly C: React.FC<SceneProps>;
}

const f = (sec: number) => Math.round(sec * FPS);

// Plays a window [start, end] of the story: the scenes, the voice and the sound effects.
// Scene boundaries are rounded to whole frames so consecutive scenes tile with no gaps.
export const Timeline: React.FC<{
  readonly scenes: readonly SceneDef[];
  readonly sfx: readonly SfxCue[];
  readonly start: number;
  readonly end: number;
  // Voice track in public/ (each story has its own)
  readonly voice?: string;
  // Optional time map (see TimeWarp in lib/theme)
  readonly warp?: (t: number) => number;
}> = ({ scenes, sfx, start, end, voice = "audio/extreme-wealth-voice.wav", warp = (t) => t }) => (
  <TimeWarp.Provider value={warp}>
  <AbsoluteFill style={{ backgroundColor: "#1b1b1b" }}>
    {scenes
      .filter((s) => s.to > start && s.from < end)
      .map(({ from, to, C }) => (
        <Sequence key={from} from={f(from) - f(start)} durationInFrames={f(to) - f(from)} name={`${C.displayName ?? C.name} @${from}s`}>
          <C t0={f(from) / FPS} t1={f(to) / FPS} />
        </Sequence>
      ))}
    <Audio src={staticFile(voice)} trimBefore={f(start)} trimAfter={f(end)} />
    <SfxTrack cues={sfx.filter((c) => c.at < end)} offset={start} />
  </AbsoluteFill>
  </TimeWarp.Provider>
);

export const framesFor = (start: number, end: number) => f(end) - f(start);
