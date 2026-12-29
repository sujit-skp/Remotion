// Dashed "still to come" slots and small wall icons, so a board or wall is never empty while the voice builds up to its card.
import React from "react";
import { O } from "./cast";
import { T } from "./common";
import { L } from "./qa";

type SlotP = { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly on: boolean; readonly c?: string; readonly f?: string; readonly s?: number };
/** dashed box with a "?" (centre x/y); shown while `on` */
export const Slot: React.FC<SlotP> = ({ x, y, w, h, on, c = "#a9b3cf", f = "#f4f6fd", s = 60 }) =>
  on ? (
    <L kind="props">
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={f} stroke={c} strokeWidth={4} strokeDasharray="18 13" />
      <T x={x} y={y + s * 0.36} t="?" size={s} c={c} />
    </L>
  ) : null;

/** lightbulb over a crescent moon: an idea from a dream (centre origin, about 260 × 300) */
export const DreamIdea: React.FC = () => (
  <g {...O} strokeWidth={3}>
    <path d="M 70 -120 A 130 130 0 1 0 128 66 A 104 104 0 1 1 70 -120 Z" fill="#cdbcff" />
    <g transform="translate(34 -6)"><path d="M -46 10 Q -72 -70 0 -84 Q 72 -70 46 10 Q 34 26 34 44 L -34 44 Q -34 26 -46 10 Z" fill="#ffe27a" /><path d="M -30 56 L 30 56 M -24 72 L 24 72" strokeWidth={9} /><path d="M -14 4 L 0 -24 L 14 4" fill="none" strokeWidth={5} /></g>
  </g>
);

/** four-leaf clover (centre origin, about 260 × 320) */
export const Clover: React.FC = () => (
  <g {...O} strokeWidth={3}>
    <path d="M 4 20 Q 10 110 60 160" fill="none" strokeWidth={17} /><path d="M 4 20 Q 10 110 60 160" fill="none" stroke="#3f9d5a" strokeWidth={11} />
    {[45, 135, 225, 315].map((a) => <path key={a} d="M 0 0 C -78 -36 -70 -118 0 -92 C 70 -118 78 -36 0 0 Z" fill="#5fd08a" transform={`rotate(${a})`} />)}
    <circle r={9} fill="#3f9d5a" />
  </g>
);

/** a person nobody has named yet, with a medal (centre origin, about 280 × 360) */
export const MysteryWinner: React.FC = () => (
  <g {...O} strokeWidth={3}>
    <rect x={-145} y={-190} width={290} height={380} rx={18} fill="#fff6dc" />
    <path d="M -108 156 Q -108 34 0 34 Q 108 34 108 156 Z" fill="#8a94b8" /><circle cy={-40} r={68} fill="#8a94b8" /><T x={0} y={-12} t="?" size={82} c="#ffffff" />
    <path d="M -34 62 L 0 104 L 34 62" fill="none" stroke="#ff6b6b" strokeWidth={11} /><circle cy={122} r={25} fill="#ffd23f" />
  </g>
);
