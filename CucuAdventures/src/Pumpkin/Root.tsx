import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { EndBlack, PumpkinFilm } from "./Film";
import { DURATION_FRAMES, FPS, PARTS } from "./timing";
import { PumpkinShort, SHORTS, shortFrames } from "./Shorts";
import { SHORT_COVERS, THUMBS } from "./Thumbnails";
import { PINS, PIN_H, PIN_W, Pin } from "./Pins";

// Studio entry for this story only:  npx remotion studio src/pumpkin.ts   (the main src/index.ts lists every video)
const PumpkinWM = withWatermark(PumpkinFilm);
const PumpkinShortW = withWatermark(PumpkinShort);
// the watermarked film with the end fade on top, so the logo fades out with everything else
const PumpkinW: React.FC<{ from?: number; end?: number }> = (p) => (
  <AbsoluteFill>
    <PumpkinWM {...p} />
    <EndBlack {...p} />
  </AbsoluteFill>
);

export const PumpkinRoot: React.FC = () => (
  <>
    {/* Toby the Little Pumpkin Who Saved Halloween — the whole film */}
    <Composition id="Pumpkin" component={PumpkinW} durationInFrames={DURATION_FRAMES} fps={FPS} width={1920} height={1080} />
    {/* vertical Shorts (1080×1920 → render --scale=2 for 2160×3840); see Stories/5 the Little Pumpkin/shorts-plan.md */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Pumpkin-${d.id}`} component={PumpkinShortW} durationInFrames={shortFrames(d)} fps={FPS} width={1080} height={1920} defaultProps={{ n }} />
    ))}
    {/* Short covers, 8K PNG (no watermark):  npx remotion still src/pumpkin.ts Pumpkin-Short-1-Cover <out.png> --scale=4 --frame=15 */}
    {SHORT_COVERS.map((c, n) => (
      <Composition key={`cover${n}`} id={`Pumpkin-Short-${n + 1}-Cover`} component={c.C} durationInFrames={30} fps={FPS} width={1080} height={1920} />
    ))}
    {/* main-video thumbnails, 8K PNG (no watermark):  npx remotion still src/pumpkin.ts Pumpkin-Thumb1 <out.png> --scale=4 --frame=15 */}
    {THUMBS.map((th) => (
      <Composition key={`thumb${th.n}`} id={`Pumpkin-Thumb${th.n}`} component={th.C} durationInFrames={30} fps={FPS} width={1920} height={1080} />
    ))}
    {/* Pinterest pins, 2:3, exactly 1000×1500 PNG (no watermark):  npx remotion still src/pumpkin.ts Pumpkin-Pin1 <out.png> --frame=15 */}
    {PINS.map((n) => (
      <Composition key={`pin${n}`} id={`Pumpkin-Pin${n}`} component={Pin} durationInFrames={30} fps={FPS} width={PIN_W} height={PIN_H} defaultProps={{ n }} />
    ))}
    {/* review parts (≤ 2.5 min each) */}
    {PARTS.slice(1).map((end, i) => (
      <Composition key={i} id={`Pumpkin-Part${i + 1}`} component={PumpkinW} durationInFrames={Math.ceil((end - PARTS[i]) * FPS)} fps={FPS} width={1920} height={1080} defaultProps={{ from: PARTS[i], end }} />
    ))}
  </>
);
