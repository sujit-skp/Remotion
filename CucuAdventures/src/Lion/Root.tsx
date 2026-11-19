import React from "react";
import { Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { FILM_SEC, LionFilm, PART_ENDS } from "./Film";
import { LionSample, SAMPLE_SEC } from "./Sample";
import { FPS } from "./timing";

// Story 10: The Tiny Mouse Who Saved the King of the Jungle.  Studio for this story only: npx remotion studio src/lion.ts
// Parts are windows of one film (each ends in a quiet gap at a scene boundary; PART_ENDS in Film.tsx):
//   node ../tools/render-parts.mjs LM-PartN "Stories/10 TheTinyMouseWhoSavedtheKing/media/videos/PartN-4K.mp4" --4k --gpu
const LionFilmW = withWatermark(LionFilm);
const LionSampleW = withWatermark(LionSample);
const bounds = [0, ...PART_ENDS, FILM_SEC];
export const LionRoot: React.FC = () => (
  <>
    <Composition id="LM-Film" component={LionFilmW} durationInFrames={Math.round(FILM_SEC * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: 0 }} />
    {bounds.slice(0, -1).map((a, i) => (
      <Composition
        key={i}
        id={`LM-Part${i + 1}`}
        component={LionFilmW}
        durationInFrames={Math.round(bounds[i + 1] * FPS) - Math.round(a * FPS)}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{ from: Math.round(a * FPS) / FPS }}
      />
    ))}
    <Composition id="LM-Sample" component={LionSampleW} durationInFrames={Math.round(SAMPLE_SEC * FPS)} fps={FPS} width={1920} height={1080} />
  </>
);
