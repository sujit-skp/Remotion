import { loadFont } from "@remotion/google-fonts/PatrickHand";
import { interpolate, spring } from "remotion";

const { fontFamily } = loadFont("normal", {
  weights: ["400"],
  subsets: ["latin"],
});

export const HAND_FONT = fontFamily;

// Marker-on-whiteboard palette
export const PAPER = "#fdfcf8";
export const INK = "#1b1b1b";
export const RED = "#e0342b";
export const BLUE = "#1f63c6";
export const GREEN = "#2f9e44";
export const PURPLE = "#7b4bd6";
export const GOLD = "#f2b705";
export const GREY = "#8a8a8a";

export const STROKE = 6;
export const GROUND_Y = 822;

export interface SceneProps {
  readonly duration: number;
}

// Clamped linear interpolation between two frames
export const ramp = (
  frame: number,
  start: number,
  end: number,
  from = 0,
  to = 1,
) =>
  interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// Bouncy pop-in (0 → 1 with a little overshoot)
export const pop = (frame: number, fps: number, delay = 0, damping = 12) =>
  spring({ frame: frame - delay, fps, config: { damping, stiffness: 170 } });
