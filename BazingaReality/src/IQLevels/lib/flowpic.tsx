// Story 17.1: a Flow still in a set frame, with its Veo clip (if made) playing over it from `at` and fading back to
// the still before the 8-s clip runs out (so a frame never goes blank). Caption: "Illustration · AI image / AI video".
import React from "react";
import { MaskedClip } from "./clip";
import { FLOW } from "./flow";

const CLIP_LEN = 7.6;

type Shape = { readonly kind: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rx?: number };

export const FlowPic: React.FC<{
  readonly n: number;
  readonly now: number;
  readonly at: number;
  readonly shape: Shape;
  readonly p?: number;
  readonly rim?: string;
  readonly capScale?: number;
  readonly fallback?: React.ReactNode;
  /** false = still only */
  readonly clip?: boolean;
  readonly captionAt?: "below" | "above";
  /** Lens zoom of the still/clip inside the frame (MaskedClip default 1.12); ≈ 1.3 crops the faint inpaint smudge some
   *  cleaned Veo clips keep near their bottom-right corner (scenes 17, 26, 30, 32). */
  readonly zoom?: number;
}> = ({ n, now, at, shape, p = 1, rim = "#ffffff", capScale = 1.4, fallback, clip = true, captionAt = "below", zoom }) => {
  const still = FLOW[`s${n}`] ?? null;
  const vid = clip ? (FLOW[`s${n}c`] ?? null) : null;
  const k = vid ? Math.min(1, Math.max(0, (at + CLIP_LEN - now) / 0.5)) : 0;
  return (
    <g>
      <MaskedClip now={now} at={at} src={still} shape={shape} p={p} rim={rim} capScale={capScale} fallback={fallback} captionAt={captionAt} zoom={zoom} />
      {vid && now >= at && k > 0.001 && (
        <g opacity={k}>
          <MaskedClip now={now} at={at} src={vid} shape={shape} p={p} rim={rim} capScale={capScale} captionAt={captionAt} zoom={zoom} />
        </g>
      )}
    </g>
  );
};
