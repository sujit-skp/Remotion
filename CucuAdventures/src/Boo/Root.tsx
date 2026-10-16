import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { BooFilm, EndBlack } from "./Film";
import { DURATION_FRAMES, FPS, PARTS } from "./timing";
import { BooShort, SHORTS, shortFrames } from "./Shorts";
import { PINS, PIN_H, PIN_W, Pin, SHORT_COVERS, THUMBS } from "./Thumbnails";

// Studio entry for this story only:  npx remotion studio src/boo.ts   (the main src/index.ts lists every video)
const BooWM = withWatermark(BooFilm);
const BooShortW = withWatermark(BooShort);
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
    {/* vertical Shorts (1080×1920 → render --scale=2 for 2160×3840); see Stories/6 TheLittleGhost/shorts-plan.md */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Boo-${d.id}`} component={BooShortW} durationInFrames={shortFrames(d)} fps={FPS} width={1080} height={1920} defaultProps={{ n }} />
    ))}
    {/* Short covers, 8K PNG (no watermark):  npx remotion still src/boo.ts Boo-Short-1-Cover <out.png> --scale=4 --frame=15 */}
    {SHORT_COVERS.map((C, n) => (
      <Composition key={`cover${n}`} id={`Boo-Short-${n + 1}-Cover`} component={C} durationInFrames={30} fps={FPS} width={1080} height={1920} />
    ))}
    {/* main thumbnails, 8K PNG (no watermark):  npx remotion still src/boo.ts Boo-Thumb1 <out.png> --scale=4 --frame=15 */}
    {THUMBS.map((th) => (
      <Composition key={`thumb${th.n}`} id={`Boo-Thumb${th.n}`} component={th.C} durationInFrames={30} fps={FPS} width={1920} height={1080} />
    ))}
    {/* Pinterest pins, exactly 1000×1500 PNG (no watermark) */}
    {PINS.map((n) => (
      <Composition key={`pin${n}`} id={`Boo-Pin${n}`} component={Pin} durationInFrames={30} fps={FPS} width={PIN_W} height={PIN_H} defaultProps={{ n }} />
    ))}
    {/* parts (≤ 2.5 min each), rendered one by one in 4K */}
    {PARTS.slice(1).map((end, i) => (
      <Composition key={i} id={`Boo-Part${i + 1}`} component={BooW} durationInFrames={Math.ceil((end - PARTS[i]) * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: PARTS[i], end }} />
    ))}
  </>
);
