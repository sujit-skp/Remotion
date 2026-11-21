import { loadFont as loadHand } from "@remotion/google-fonts/PatrickHand";
import { loadFont as loadTitle } from "@remotion/google-fonts/LuckiestGuy";
import { createContext, useContext } from "react";
import { interpolate, spring, useCurrentFrame } from "remotion";

export const HAND_FONT = loadHand("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const TITLE_FONT = loadTitle("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;

export const FPS = 30;
export const W = 1920;
export const H = 1080;
export const FLOOR_Y = 950;

export const INK = "#1b1b1b";
export const WHITE = "#ffffff";
export const RED = "#e8372c";
export const BLUE = "#1f63c6";
export const SKY = "#4aa3ff";
export const GREEN = "#2f9e44";
export const PURPLE = "#7b4bd6";
export const GOLD = "#f5b700";
export const ORANGE = "#ff8a3d";
export const PINK = "#ff8fb1";
export const GREY = "#8a8a8a";
export const SUIT_GREY = "#5b6472";

// Every scene gets its absolute start/end time (in seconds of the voice track)
export interface SceneProps {
  readonly t0: number;
  readonly t1: number;
}

// Absolute time (seconds) of the current frame inside a scene
// Maps the timeline's time to the time the scenes were written for. Identity unless a story re-voiced
// after its scenes were built provides one (TrickBrain v2: src/TrickBrain/timemap.ts).
export const TimeWarp = createContext<(t: number) => number>((t) => t);

export const useNow = (t0: number) => useContext(TimeWarp)(t0 + useCurrentFrame() / FPS);

export const ramp = (x: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(x, [a, b], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Bouncy 0 → 1 spring starting at absolute time `at`
export const popAt = (now: number, at: number, damping = 12, stiffness = 170) =>
  spring({ frame: (now - at) * FPS, fps: FPS, config: { damping, stiffness } });

// Short decaying shake, useful right after an impact
export const shakeAt = (now: number, at: number, strength = 10, length = 0.4) =>
  now < at ? 0 : Math.sin(now * 90) * ramp(now, at, at + length, strength, 0);
