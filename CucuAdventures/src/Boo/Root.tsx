import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { BooFilm, EndBlack } from "./Film";
import { DURATION_FRAMES, FPS, PARTS } from "./timing";

// Studio entry for this story only:  npx remotion studio src/boo.ts   (the main src/index.ts lists every video)
const BooWM = withWatermark(BooFilm);
// the watermarked film with the end fade on top, so the logo fades out with everything else
const BooW: React.FC<{ from?: number; end?: number }> = (p) => (
  <AbsoluteFill>
    <BooWM {...p} />
    <EndBlack {...p} />
  </AbsoluteFill>
);

export const BooRoot: React.FC = () => (
  <>
    {/* Boo, the Little Ghost Who Was Afraid of the Dark — the whole film */}
    <Composition id="Boo" component={BooW} durationInFrames={DURATION_FRAMES} fps={FPS} width={1920} height={1080} />
    {/* parts (≤ 2.5 min each), rendered one by one in 4K */}
    {PARTS.slice(1).map((end, i) => (
      <Composition key={i} id={`Boo-Part${i + 1}`} component={BooW} durationInFrames={Math.ceil((end - PARTS[i]) * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: PARTS[i], end }} />
    ))}
  </>
);
