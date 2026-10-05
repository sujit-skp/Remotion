import React from "react";
import { Composition, Sequence } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { LAST_DROP_DURATION, LastDrop } from "./LastDrop";
import { KitPreviews } from "./preview/kit";
import { LastDropShort, SHORTS, shortFrames } from "./Shorts";
import { THUMBS, Thumb } from "./Thumbnails";
import { PINS, Pin } from "./Pins";
import { PIN_H, PIN_W } from "../brand/PinFrame";
import { POSTS, Post } from "./Community";
import { S } from "./timing";

// Studio entry for this story only:  npx remotion studio src/lastdrop.ts   (the main src/index.ts lists every video)
const LastDropW = withWatermark(LastDrop);
// A review part that starts mid-film: the film offset by `from` seconds
const Shifted: React.FC<{ readonly from: number; readonly end: number }> = ({ from, end }) => (
  <Sequence from={-Math.round(from * 30)} layout="none">
    <LastDrop end={end} />
  </Sequence>
);
const LastDropShifted = withWatermark(Shifted);
const LastDropShortW = withWatermark(LastDropShort);

export const LastDropRoot: React.FC = () => (
  <>
    {/* The Last Drop — ~24 min English kids' story about saving water (Cucu Adventures), with the watermark */}
    <Composition id="Last-Drop" component={LastDropW} durationInFrames={LAST_DROP_DURATION} fps={30} width={1920} height={1080} />
    {/* Review parts: scenes 1–5, 6–8, 9–11, 12–14, 15–17 */}
    {(
      [
        [1, 1, 5],
        [2, 6, 8],
        [3, 9, 11],
        [4, 12, 14],
        [5, 15, 17],
      ] as const
    ).map(([n, a, b]) => (
      <Composition key={n} id={`Last-Drop-Part${n}`} component={LastDropShifted} durationInFrames={Math.ceil((S(b).end - S(a).start) * 30)} fps={30} width={1920} height={1080} defaultProps={{ from: S(a).start, end: S(b).end }} />
    ))}
    {/* 5 shorts, 9:16, with the watermark */}
    {SHORTS.map((d, n) => (
      <Composition key={d.id} id={`Last-Drop-${d.id}`} component={LastDropShortW} durationInFrames={shortFrames(d)} fps={30} width={1080} height={1920} defaultProps={{ n }} />
    ))}
    {/* thumbnails (no watermark): npx remotion still src/lastdrop.ts Last-Drop-Thumb1-H out.png --scale=4 --frame=15 */}
    {THUMBS.map((n) => (
      <React.Fragment key={n}>
        <Composition id={`Last-Drop-Thumb${n}-H`} component={Thumb} durationInFrames={30} fps={30} width={1920} height={1080} defaultProps={{ n }} />
        <Composition id={`Last-Drop-Thumb${n}-V`} component={Thumb} durationInFrames={30} fps={30} width={1080} height={1920} defaultProps={{ n }} />
      </React.Fragment>
    ))}
    {/* community-post cards 1:1 (no watermark): render at --scale=2 --frame=15 */}
    {POSTS.map((n) => (
      <Composition key={n} id={`Last-Drop-Post${n}`} component={Post} durationInFrames={30} fps={30} width={1080} height={1080} defaultProps={{ n }} />
    ))}
    {/* Art checks of the shared kit, one page per second */}
    {KitPreviews.map(([id, C, pages]) => (
      <Composition key={id} id={`Last-Drop-Kit-${id}`} component={C} durationInFrames={Math.max(1, pages) * 30} fps={30} width={1920} height={1080} />
    ))}
    {/* Pinterest pins, 2:3, 1000×1500 PNG (no watermark): npx remotion still src/lastdrop.ts Last-Drop-Pin1 <out.png> --frame=15 */}
    {PINS.map((n) => (
      <Composition key={`pin${n}`} id={`Last-Drop-Pin${n}`} component={Pin} durationInFrames={30} fps={30} width={PIN_W} height={PIN_H} defaultProps={{ n }} />
    ))}
  </>
);
