// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Teeth, originally src/SelfControl/lib — stories never import another story's folder.
// Bazi ("Trump"), live: the core Host drawing driven by the voiceover — his mouth opens only while the NARRATOR is speaking
// (skit voices excluded), with a syllable-like flutter; he blinks every few seconds.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Host, HostProps } from "../../core/Host";
import { layered } from "./qa";
import data from "./voiceover.json";

type W = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
  readonly speaker?: string;
};
const NARR: readonly W[] = (data as { words: W[] }).words.filter(
  (w) => !w.speaker || w.speaker === "NARRATOR",
);

/** 0–1 mouth opening at voice time `now`: open during a narrator word, closed in the gaps. */
export const talkAt = (now: number): number => {
  let lo = 0;
  let hi = NARR.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (NARR[mid].start <= now) lo = mid;
    else hi = mid - 1;
  }
  const w = NARR[lo];
  if (!w || now < w.start || now > w.end + 0.04) return 0;
  // ~4.5 syllables a second; never fully shut inside a word
  const k = Math.abs(Math.sin(((now - w.start) * Math.PI) / 0.22));
  return 0.3 + 0.7 * k;
};

const HostLive0: React.FC<
  Omit<HostProps, "talk" | "blink"> & {
    readonly now: number;
    readonly mute?: boolean;
    /** Pale outline around him, for dark sets (his black lines vanish on navy/maroon). */
    readonly rim?: boolean;
  }
> = ({ now, mute, rim, ...p }) => {
  const frame = useCurrentFrame();
  // No wink, ever (user 2026-12-21: one eye shut for seconds looks broken); blinks stay 4 frames.
  const host = <Host {...p} mood={p.mood === "wink" ? "happy" : p.mood} talk={mute ? 0 : talkAt(now)} blink={frame % 113 < 4} />;
  if (!rim) return host;
  return (
    <g>
      <defs>
        <filter id="host-rim" x="-30%" y="-15%" width="160%" height="130%">
          <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="d" />
          <feFlood floodColor="#eef2fa" floodOpacity={0.95} />
          <feComposite in2="d" operator="in" result="rim" />
          <feMerge>
            <feMergeNode in="rim" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#host-rim)">{host}</g>
    </g>
  );
};

/** The host is one cast element for the layout QA. */
export const HostLive = layered("cast", HostLive0);
