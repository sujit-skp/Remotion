import type { StoryConfig } from "./types";

export const FPS = 30;
export const INTRO = 1.5; // s of quiet fade-in before the voiceover starts (picture from black, music + SFX swell in)
export const INTRO_FADE = 2.0; // s for the audio swell at the very start
export const TITLE_HOLD = 3.6; // s of silence after the title scene, for the title card
export const END_HOLD = 4.0; // s added after the voiceover's tail, for the end screen
export const FADE = 0.6; // s crossfade between scenes
export const CARD = { delay: 0.7, inDur: 0.9, hold: 3.0, outDur: 0.9 }; // name card timing (s)

export type TimedScene = {
  n: number;
  start: number; // video seconds
  end: number;
  voStart: number; // voiceover seconds of this scene's first line
};

export type Timeline = {
  scenes: TimedScene[];
  titleAt: number | null; // video seconds where the title hold begins
  voCut: number | null; // voiceover seconds where the voice pauses for the title (video = vo + INTRO before it)
  endAt: number; // video seconds where the end screen starts (after the last line)
  duration: number; // video seconds
  speech: [number, number][]; // video-time ranges with voice (for music ducking)
};

export const buildTimeline = (s: StoryConfig): Timeline => {
  const secs = s.vo.sections;
  const titleScene = s.scenes.scenes.find((x) => x.title);
  const voCut = titleScene ? secs[titleScene.n - 1].end : null;
  // keep in sync with tools/music_plan.py
  const toVideo = (t: number) => t + INTRO + (voCut !== null && t >= voCut - 1e-6 ? TITLE_HOLD : 0);

  const scenes: TimedScene[] = s.scenes.scenes.map((sc, i) => {
    const sec = secs[i];
    const start = i === 0 ? 0 : toVideo(sec.start);
    const next = secs[i + 1];
    // the title scene keeps the screen through the title hold
    const end = next ? toVideo(next.start) : toVideo(s.vo.duration);
    return { n: sc.n, start, end, voStart: sec.start };
  });
  const lastLine = s.vo.lines[s.vo.lines.length - 1];
  const endAt = toVideo(lastLine.end) + 0.6;
  const duration = toVideo(s.vo.duration) + END_HOLD;
  scenes[scenes.length - 1].end = duration;
  const speech = s.vo.lines.map((l) => [toVideo(l.start), toVideo(l.end)] as [number, number]);
  return { scenes, titleAt: voCut === null ? null : voCut + INTRO, voCut, endAt, duration, speech };
};
