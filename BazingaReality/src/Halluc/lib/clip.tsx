// Story 18.3 (from 18.2) (Dreaming) copy of Story 17.3 src/DarkLevels — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of src/Aware/lib/clip.tsx. A Flow still or a muted Veo clip shown INSIDE a shape drawn in the set (round lens, or a rounded-rect
// screen/frame/window), so it moves with the SafeShot camera. Story 16: stills + a few clips (user, 2026-12-02, on trial).
// Caption "Illustration · AI image / AI video". With `src` null the `fallback` 2D drawing fills the same shape (same rim).
// A src ending in .png/.jpg is a still; anything else plays as a muted video.
import React from "react";
import { OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { PAL } from "../../core";
import { SvgImg, Txt } from "./ui";
import { useSid } from "./view";

const INK = PAL.ink;
const FPS = 30;
const isStill = (src: string) => /\.(png|jpe?g|webp)$/i.test(src);

type Shape =
  | { readonly kind: "circle"; readonly x: number; readonly y: number; readonly r: number }
  | { readonly kind: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rx?: number };

/** `now` = voice time; the clip's first frame plays at `at` (+ `trim` s into the file). `p` 0–1 scales the lens in.
 *  The video is cover-fitted to the shape's box; `zoom` > 1 crops further in (hides the Veo corner mark). */
export const MaskedClip: React.FC<{
  readonly now: number;
  readonly at: number;
  readonly shape: Shape;
  readonly src?: string | null;
  readonly trim?: number;
  readonly zoom?: number;
  readonly p?: number;
  readonly rim?: string;
  readonly fallback?: React.ReactNode;
  readonly caption?: boolean;
  /** where the caption sits: under the frame (default) or above it */
  readonly captionAt?: "below" | "above";
  /** caption size factor (1 = 16 px text; Part 2 on uses 1.4 = 22 px like the window captions) */
  readonly capScale?: number;
}> = ({ now, at, shape, src, trim = 0, zoom = 1.12, p = 1, rim = PAL.navy, fallback, caption = true, captionAt = "below", capScale = 1 }) => {
  const frame = useCurrentFrame();
  const id = useSid();
  if (p <= 0.01) return null;
  const box =
    shape.kind === "circle"
      ? { x: shape.x - shape.r, y: shape.y - shape.r, w: shape.r * 2, h: shape.r * 2 }
      : { x: shape.x - shape.w / 2, y: shape.y - shape.h / 2, w: shape.w, h: shape.h };
  const cx = box.x + box.w / 2;
  const cy = box.y + box.h / 2;
  const outline =
    shape.kind === "circle" ? (
      <circle cx={cx} cy={cy} r={shape.r} />
    ) : (
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx={shape.rx ?? 18} />
    );
  // the clip's own frame 0 lands at voice time `at` (constant offset inside this scene's Sequence)
  const startFrame = frame - Math.round((now - at) * FPS);
  const k = capScale;
  const capY = captionAt === "above" ? box.y - 26 - 30 * k : box.y + box.h + 24;
  const s = p < 1 ? 0.6 + 0.4 * p * p * (3 - 2 * p) : 1;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-cx} ${-cy})`} opacity={Math.min(1, p * 1.4)}>
      <defs>
        <clipPath id={`mc${id}`}>{outline}</clipPath>
      </defs>
      {/* rim */}
      <g fill={rim} stroke={INK} strokeWidth={2.4}>
        {shape.kind === "circle" ? (
          <circle cx={cx} cy={cy} r={shape.r + 14} />
        ) : (
          <rect x={box.x - 14} y={box.y - 14} width={box.w + 28} height={box.h + 28} rx={(shape.rx ?? 18) + 10} />
        )}
      </g>
      <g clipPath={`url(#mc${id})`}>
        {src && isStill(src) ? (
          <g transform={`translate(${cx} ${cy}) scale(${zoom}) translate(${-cx} ${-cy})`}>
            <SvgImg key={src /* a new still = a new mount, so the render waits for it (18.3 Part 1: stale picture on swap) */} src={src} x={box.x} y={box.y} w={box.w} h={box.h} fit="slice" />
          </g>
        ) : src ? (
          <foreignObject x={box.x} y={box.y} width={box.w} height={box.h}>
            <Sequence from={startFrame} layout="none">
              <OffthreadVideo
                src={staticFile(src)}
                muted
                trimBefore={Math.round(trim * FPS)}
                style={{ width: box.w, height: box.h, objectFit: "cover", transform: `scale(${zoom})` }}
              />
            </Sequence>
          </foreignObject>
        ) : (
          fallback
        )}
      </g>
      <g fill="none" stroke={INK} strokeWidth={2.4}>
        {outline}
      </g>
      {src && caption && (
        <g>
          <rect x={cx - 110 * k} y={capY} width={220 * k} height={30 * k} rx={8} fill={INK} opacity={k > 1 ? 0.75 : 0.55} stroke="none" />
          <Txt x={cx} y={capY + 21 * k} t={isStill(src) ? "Illustration · AI image" : "Illustration · AI video"} size={16 * k} color={PAL.paper} />
        </g>
      )}
    </g>
  );
};
