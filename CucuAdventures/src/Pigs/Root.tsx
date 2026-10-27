import React from "react";
import { Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { PART1_FRAMES, Part1W } from "./Part1";
import { PART2_FRAMES, Part2W } from "./Part2";
import { PART3_FRAMES, Part3W } from "./Part3";
import { SAMPLE_FROM, SAMPLE_TO, Sample } from "./Sample";
import { Short1, Short2, Short3, shortFrames } from "./Shorts";
import { COVERS, PIN_H, PIN_W, Pin, THUMBS } from "./Thumbs";
import { FPS } from "./timing";

// Studio entry for this story only:  npx remotion studio src/pigs.ts
const SampleW = withWatermark(Sample);

export const PigsRoot: React.FC = () => (
  <>
    {/* motion sample: straw field → twig woods (voice 405–445 s), for the user's look/motion OK */}
    <Composition id="PG-Sample" component={SampleW} durationInFrames={Math.round((SAMPLE_TO - SAMPLE_FROM) * FPS)} fps={FPS} width={1920} height={1080} />
    {/* part 1 (voice 0:00–5:23), Antigravity's build corrected; render in pieces: Stories/7 ThreeLittlePig/render-part1.sh */}
    <Composition id="PG-Part1" component={Part1W} durationInFrames={PART1_FRAMES} fps={FPS} width={1920} height={1080} />
    {/* part 2 (voice 5:22.7–10:35.3) and part 3 (10:35.3–the end): render with Stories/7 ThreeLittlePig/render-part.sh 2|3 */}
    <Composition id="PG-Part2" component={Part2W} durationInFrames={PART2_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="PG-Part3" component={Part3W} durationInFrames={PART3_FRAMES} fps={FPS} width={1920} height={1080} />
    {/* the three vertical Shorts (≤ 30 s each), render --scale=2 → 2160×3840: Stories/7 ThreeLittlePig/shorts/make-shorts.sh */}
    <Composition id="PG-Short1" component={Short1} durationInFrames={shortFrames(1)} fps={FPS} width={1080} height={1920} />
    <Composition id="PG-Short2" component={Short2} durationInFrames={shortFrames(2)} fps={FPS} width={1080} height={1920} />
    <Composition id="PG-Short3" component={Short3} durationInFrames={shortFrames(3)} fps={FPS} width={1080} height={1920} />
    {/* thumbnails + Short covers, 8K PNG (--scale=4, no watermark); pins 1000×1500 PNG */}
    {THUMBS.map((C, i) => <Composition key={`t${i}`} id={`PG-Thumb${i + 1}`} component={C} durationInFrames={1} fps={FPS} width={1920} height={1080} />)}
    {COVERS.map((C, i) => <Composition key={`c${i}`} id={`PG-Cover${i + 1}`} component={C} durationInFrames={shortFrames(i + 1)} fps={FPS} width={1080} height={1920} />)}
    {[1, 2, 3].map((n) => <Composition key={`p${n}`} id={`PG-Pin${n}`} component={Pin} durationInFrames={1} fps={FPS} width={PIN_W} height={PIN_H} defaultProps={{ n }} />)}
  </>
);
