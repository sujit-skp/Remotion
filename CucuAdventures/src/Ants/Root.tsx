import React from "react";
import { Composition } from "remotion";
import { AntFilmW, FILM_SEC, PART1_END, PART2_END, PART3_END, PART4_END, PART5_END, PART6_END, PART7_END } from "./Film";
import { AntShort1, AntShort2, AntShort3, SH, SW, shortFrames } from "./Shorts";
import { COVERS, PIN_H, PIN_W, Pin, THUMBS } from "./Thumbs";
import { FPS } from "./timing";

// Story 8: The Ant and the Grasshopper — 100 Golden Berries.  Studio for this story only: npx remotion studio src/ants.ts
export const AntsRoot: React.FC = () => (
  <>
    {/* the whole film (render in parts: node ../tools/render-parts.mjs AN-Film <out> --720 --vo "Stories/8 TheAntAndTheGrasshopper/voiceover.json") */}
    <Composition id="AN-Film" component={AntFilmW} durationInFrames={Math.round(FILM_SEC * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: 0 }} />
    {/* part 1 on its own (voice 0:00 – 2:14) for review */}
    <Composition id="AN-Part1" component={AntFilmW} durationInFrames={Math.round(PART1_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: 0 }} />
    {/* part 2 on its own (voice 2:14 – 4:29); its frame 0 = part 1's last frame + 1 */}
    <Composition id="AN-Part2" component={AntFilmW} durationInFrames={Math.round(PART2_END * FPS) - Math.round(PART1_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART1_END * FPS) / FPS }} />
    {/* part 3 (voice 4:29 – 5:55) */}
    <Composition id="AN-Part3" component={AntFilmW} durationInFrames={Math.round(PART3_END * FPS) - Math.round(PART2_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART2_END * FPS) / FPS }} />
    {/* part 4 (voice 5:55 – 7:04) */}
    <Composition id="AN-Part4" component={AntFilmW} durationInFrames={Math.round(PART4_END * FPS) - Math.round(PART3_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART3_END * FPS) / FPS }} />
    {/* part 5 (voice 7:04 – 9:20): the Giant Honey-Berry Tree */}
    <Composition id="AN-Part5" component={AntFilmW} durationInFrames={Math.round(PART5_END * FPS) - Math.round(PART4_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART4_END * FPS) / FPS }} />
    {/* part 6 (voice 9:20 – 11:41): the super jump + Shiver Hill */}
    <Composition id="AN-Part6" component={AntFilmW} durationInFrames={Math.round(PART6_END * FPS) - Math.round(PART5_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART5_END * FPS) / FPS }} />
    {/* part 7 (voice 11:41 – 13:19): inside Cozy Hill — should Milo share? */}
    <Composition id="AN-Part7" component={AntFilmW} durationInFrames={Math.round(PART7_END * FPS) - Math.round(PART6_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART6_END * FPS) / FPS }} />
    {/* part 8 (voice 13:19 – the end + the 2 s fade) */}
    <Composition id="AN-Part8" component={AntFilmW} durationInFrames={Math.round(FILM_SEC * FPS) - Math.round(PART7_END * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: Math.round(PART7_END * FPS) / FPS }} />
    {/* the three vertical Shorts (render --scale=2 → 2160×3840): Stories/8 TheAntAndTheGrasshopper/shorts/make-shorts.sh */}
    <Composition id="AN-Short1" component={AntShort1} durationInFrames={shortFrames(1)} fps={FPS} width={SW} height={SH} />
    <Composition id="AN-Short2" component={AntShort2} durationInFrames={shortFrames(2)} fps={FPS} width={SW} height={SH} />
    <Composition id="AN-Short3" component={AntShort3} durationInFrames={shortFrames(3)} fps={FPS} width={SW} height={SH} />
    {/* thumbnails (8K: --scale=4 --frame=0) */}
    {/* Short covers 8K (--scale=4 --frame=COVER_FRAMES[n-1]) and Pinterest pins exactly 1000×1500 (--frame=0) */}
    {COVERS.map((C, i) => <Composition key={`c${i}`} id={`AN-Cover${i + 1}`} component={C} durationInFrames={shortFrames(i + 1)} fps={FPS} width={SW} height={SH} />)}
    {[1, 2, 3].map((n) => <Composition key={`p${n}`} id={`AN-Pin${n}`} component={() => <Pin n={n} />} durationInFrames={1} fps={FPS} width={PIN_W} height={PIN_H} />)}
    {THUMBS.map((C, i) => <Composition key={`t${i}`} id={`AN-Thumb${i + 1}`} component={C} durationInFrames={1} fps={FPS} width={1920} height={1080} />)}
  </>
);
