// Background music for v2 (as in CucuAdventures / DevKathaHQ): a soft ukulele + marimba bed that ducks
// under the voice. Music: `python tools/kidsmusic.py --seconds 645 --bpm 96 --key 2 --seed 11 --out
// "<story>/music.mp3"`, hard-linked to public/audio/trick-brain-music.mp3. speech.json = the voiceover's
// speech spans (words closer than 0.3 s merged), rebuilt with the voiceover.
import React from "react";
import { Audio, staticFile } from "remotion";
import { FPS } from "../../ExtremeWealth/lib/theme";
import speech from "./speech.json";

const SPANS = speech.spans as [number, number][];
const END = SPANS[SPANS.length - 1][1] + 3.5;

// 0.06 under speech, up to 0.12 in pauses (rising over 0.6 s), 1 s fade in, 3 s fade out at the end
export const musicLevel = (t: number) => {
  let d = 9;
  for (const [a, b] of SPANS) {
    if (t >= a && t <= b) {
      d = 0;
      break;
    }
    d = Math.min(d, t < a ? a - t : t - b);
  }
  const duck = 0.06 + Math.min(1, d / 0.6) * 0.06;
  const fade = Math.min(1, t / 1) * Math.max(0, Math.min(1, (END - t) / 3));
  return duck * fade;
};

const f = (sec: number) => Math.round(sec * FPS);

// The music for the window [start, end] of the film (same trimming as the voice in Timeline)
export const Music: React.FC<{ readonly start: number; readonly end: number }> = ({ start, end }) => (
  <Audio src={staticFile("audio/trick-brain-music.mp3")} trimBefore={f(start)} trimAfter={f(end)} volume={(fr) => musicLevel(start + fr / FPS)} />
);
