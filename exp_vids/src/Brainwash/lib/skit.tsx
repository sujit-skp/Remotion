// Skit speech bubbles (voices only, no mouth movement): each skit line from voiceover.json `skitLines` pops as a bubble
// over its speaker while it's spoken and stays until the next line starts.
import React from "react";
import vo from "./voiceover.json";
import { Bubble } from "./props";

export interface SkitLine {
  readonly speaker: string;
  readonly text: string;
  readonly start: number;
  readonly end: number;
}
const DATA = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };

/** The span and lines of skit n (1-based). */
export const skit = (n: number) => {
  const s = DATA.skits.find((k) => k.skit === n);
  if (!s) throw new Error(`skit ${n} not in voiceover.json`);
  return { ...s, lines: DATA.skitLines.filter((l) => l.start >= s.start - 0.01 && l.end <= s.end + 0.01) };
};

const pop = (now: number, at: number) => Math.max(0, Math.min(1, (now - at) / 0.18));

/** Bubbles for a skit; `pos` gives each speaker's bubble centre and tail point. */
export const SkitBubbles: React.FC<{
  readonly now: number;
  readonly lines: readonly SkitLine[];
  readonly pos: Record<string, { readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly w: number }>;
}> = ({ now, lines, pos }) => (
  <>
    {lines.map((l, i) => {
      const at = pos[l.speaker];
      const words = l.text.split(" ");
      const rows: string[] = [];
      for (const w of words) {
        const cur = rows[rows.length - 1];
        if (cur && (cur + " " + w).length <= 24) rows[rows.length - 1] = cur + " " + w;
        else rows.push(w);
      }
      const next = lines[i + 1]?.start ?? l.end + 1.2;
      const p = pop(now, l.start) * (now > next ? 0 : 1);
      return <Bubble key={i} x={at.x} y={at.y} w={at.w} lines={rows} tx={at.tx} ty={at.ty} p={p} size={42} />;
    })}
  </>
);
