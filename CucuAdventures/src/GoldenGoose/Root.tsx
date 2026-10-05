import React from "react";
import { Composition, Sequence } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { GOLDEN_GOOSE_DURATION, GoldenGoose, partFrames } from "./GoldenGoose";
import { S } from "./timing";
import { KIT_FRAMES, KitPreview } from "./KitPreview";
import { GooseShort, SHORTS, shortFrames } from "./Shorts";
import { THUMBS, Thumb } from "./Thumbnails";
import { PINS, Pin } from "./Pins";
import { PIN_H, PIN_W } from "../brand/PinFrame";

// Studio entry for this story only:  npx remotion studio src/goose.ts   (the main src/index.ts still lists every video)
const GoldenGooseW = withWatermark(GoldenGoose);
// A review part that starts mid-film: the film offset by `from` seconds
const Shifted: React.FC<{ readonly from: number; readonly end: number }> = ({ from, end }) => (
  <Sequence from={-Math.round(from * 30)} layout="none">
    <GoldenGoose end={end} />
  </Sequence>
);
const GoldenGooseShifted = withWatermark(Shifted);
const GooseShortW = withWatermark(GooseShort);

export const GooseRoot: React.FC = () => (
  <>
    {/* The Goose with the Golden Eggs — built in parts for review. Part 1 = scenes 1–3 (hook, Jack's farm, the first golden egg). */}
    <Composition id="Golden-Goose" component={GoldenGooseW} durationInFrames={GOLDEN_GOOSE_DURATION} fps={30} width={1920} height={1080} />
    <Composition id="Golden-Goose-Part1" component={GoldenGooseW} durationInFrames={partFrames(3)} fps={30} width={1920} height={1080} defaultProps={{ end: partFrames(3) / 30 }} />
    {/* Review parts 2–6: scenes 4–6, 7–8, 9–10, 11–12, 13–14 (each starts at its first scene) */}
    {(
      [
        [2, 4, 6],
        [3, 7, 8],
        [4, 9, 10],
        [5, 11, 12],
        [6, 13, 14],
      ] as const
    ).map(([n, a, b]) => (
      <Composition key={n} id={`Golden-Goose-Part${n}`} component={GoldenGooseShifted} durationInFrames={Math.ceil((S(b).end - S(a).start) * 30)} fps={30} width={1920} height={1080} defaultProps={{ from: S(a).start, end: S(b).end }} />
    ))}
    {/* 5 shorts, 9:16, with the watermark */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Golden-Goose-${d.id}`} component={GooseShortW} durationInFrames={shortFrames(d)} fps={30} width={1080} height={1920} defaultProps={{ n }} />
    ))}
    {/* thumbnails (no watermark): npx remotion still src/goose.ts Golden-Goose-Thumb1-H out.png --scale=4 --frame=15 */}
    {THUMBS.map((n) => (
      <React.Fragment key={n}>
        <Composition id={`Golden-Goose-Thumb${n}-H`} component={Thumb} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ n }} />
        <Composition id={`Golden-Goose-Thumb${n}-V`} component={Thumb} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ n }} />
      </React.Fragment>
    ))}
    {/* Art check: the shared kit (people, sets, props), one set per second */}
    <Composition id="Golden-Goose-Kit" component={KitPreview} durationInFrames={KIT_FRAMES} fps={30} width={1920} height={1080} />
    {/* Pinterest pins, 2:3, 1000×1500 PNG (no watermark): npx remotion still src/goose.ts Golden-Goose-Pin1 <out.png> --frame=15 */}
    {PINS.map((n) => (
      <Composition key={`pin${n}`} id={`Golden-Goose-Pin${n}`} component={Pin} durationInFrames={30} fps={30} width={PIN_W} height={PIN_H} defaultProps={{ n }} />
    ))}
  </>
);
