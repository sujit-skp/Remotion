// Compositions for Story 07 "How Brainwashing Actually Works" (registered in src/Root.tsx).
// 13 parts (Parts 1–2 ~5 min; from Part 3 small parts, 2.5–3 min from Part 7 — user, 2026-10-22); BW-Full = the whole film
// (used for the one continuous audio track at the join and for the whole-film stills check).
// Each part plays its window of the shared scene list, the rotated SFX, the voice and the ducked BGM.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { Music } from "./music";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { HOOK_SCENES, HOOK_SFX } from "./part1/hook";
import { CH2_SCENES, CH2_SFX, PART2_END, PART2_START } from "./part2/ch2";
import { P3_SCENES, P3_SFX, PART3_END, PART3_START } from "./part3/p3";
import { P4_SCENES, P4_SFX, PART4_END, PART4_START } from "./part4/p4";
import { P5_SCENES, P5_SFX, PART5_END, PART5_START } from "./part5/p5";
import { P6_SCENES, P6_SFX, PART6_END, PART6_START } from "./part6/p6";
import { P7_SCENES, P7_SFX, PART7_END, PART7_START } from "./part7/p7";
import { P8_SCENES, P8_SFX, PART8_END, PART8_START } from "./part8/p8";
import { P9_SCENES, P9_SFX, PART9_END, PART9_START } from "./part9/p9";
import { P10_SCENES, P10_SFX, PART10_END, PART10_START } from "./part10/p10";
import { P11_SCENES, P11_SFX, PART11_END, PART11_START } from "./part11/p11";
import { P12_SCENES, P12_SFX, PART12_END, PART12_START } from "./part12/p12";
import { P13_SCENES, P13_SFX, PART13_END, PART13_START } from "./part13/p13";
import { rotate07 } from "./sfx";
import { VOICE } from "./voice";

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...P3_SCENES, ...P4_SCENES, ...P5_SCENES, ...P6_SCENES, ...P7_SCENES, ...P8_SCENES, ...P9_SCENES, ...P10_SCENES, ...P11_SCENES, ...P12_SCENES, ...P13_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...P3_SFX, ...P4_SFX, ...P5_SFX, ...P6_SFX, ...P7_SFX, ...P8_SFX, ...P9_SFX, ...P10_SFX, ...P11_SFX, ...P12_SFX, ...P13_SFX];
const SFX = rotate07(ALL_SFX);

// The film's last 2 s fade to black (picture here; the join script fades the audio with it).
const FadeOut: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const o = interpolate(frame, [durationInFrames - 2 * fps, durationInFrames - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "#000", opacity: o }} />;
};

const part = (id: string, start: number, end: number, fade = false) => {
  const C: React.FC = () => (
    <AbsoluteFill>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
      <Music start={start} end={end} />
      {fade && <FadeOut />}
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const BW_COMPS = [part("BW-Part1", 0, PART1_END), part("BW-Part2", PART2_START, PART2_END), part("BW-Part3", PART3_START, PART3_END), part("BW-Part4", PART4_START, PART4_END), part("BW-Part5", PART5_START, PART5_END), part("BW-Part6", PART6_START, PART6_END), part("BW-Part7", PART7_START, PART7_END), part("BW-Part8", PART8_START, PART8_END), part("BW-Part9", PART9_START, PART9_END), part("BW-Part10", PART10_START, PART10_END), part("BW-Part11", PART11_START, PART11_END), part("BW-Part12", PART12_START, PART12_END), part("BW-Part13", PART13_START, PART13_END, true), part("BW-Full", 0, PART13_END, true)];
