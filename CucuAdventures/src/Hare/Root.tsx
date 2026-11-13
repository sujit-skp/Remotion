import React from "react";
import { Composition } from "remotion";
import { FILM_SEC, HareFilmW, PART_ENDS } from "./Film";
import { HareShort1, HareShort2, HareShort3, SH, SW, shortFrames } from "./Shorts";
import { COVERS, PIN_H, PIN_W, Pin, THUMBS } from "./Thumbs";
import { FPS } from "./timing";

// Story 9: The Tortoise and the Hare — 3 Naps and the Golden Berry Cup.  Studio for this story only: npx remotion studio src/hare.ts
// Parts are windows of one film (each ends in a quiet gap between lines; see PART_ENDS in Film.tsx):
//   node ../tools/render-parts.mjs HR-PartN "Stories/9 TheTortoiseAndTheHare/media/videos/PartN-4K.mp4" --4k --gpu   (user: straight to 4K, no 720p)
const bounds = [0, ...PART_ENDS, FILM_SEC];
export const HareRoot: React.FC = () => (
  <>
    <Composition id="HR-Film" component={HareFilmW} durationInFrames={Math.round(FILM_SEC * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: 0 }} />
    {bounds.slice(0, -1).map((a, i) => (
      <Composition
        key={i}
        id={`HR-Part${i + 1}`}
        component={HareFilmW}
        durationInFrames={Math.round(bounds[i + 1] * FPS) - Math.round(a * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ from: Math.round(a * FPS) / FPS }}
      />
    ))}
    {/* the three vertical Shorts (render --scale=2 → 2160×3840): Stories/9 TheTortoiseAndTheHare/shorts/make-shorts.sh */}
    <Composition id="HR-Short1" component={HareShort1} durationInFrames={shortFrames(1)} fps={FPS} width={SW} height={SH} />
    <Composition id="HR-Short2" component={HareShort2} durationInFrames={shortFrames(2)} fps={FPS} width={SW} height={SH} />
    <Composition id="HR-Short3" component={HareShort3} durationInFrames={shortFrames(3)} fps={FPS} width={SW} height={SH} />
    {/* thumbnails + Short covers (8K: --scale=4 --frame=0), Pinterest pins exactly 1000×1500 (--frame=0) */}
    {THUMBS.map((C, i) => <Composition key={`t${i}`} id={`HR-Thumb${i + 1}`} component={C} durationInFrames={1} fps={FPS} width={1920} height={1080} />)}
    {COVERS.map((C, i) => <Composition key={`c${i}`} id={`HR-Cover${i + 1}`} component={C} durationInFrames={1} fps={FPS} width={SW} height={SH} />)}
    {[1, 2, 3].map((n) => <Composition key={`p${n}`} id={`HR-Pin${n}`} component={() => <Pin n={n} />} durationInFrames={1} fps={FPS} width={PIN_W} height={PIN_H} />)}
  </>
);
