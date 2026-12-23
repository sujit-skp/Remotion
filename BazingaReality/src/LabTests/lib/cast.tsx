// Cast for "5 Real Lab Tests Your Brain Fails Right Now" (Story 17.2). All invented.
//   ETHAN — the test-taker, around 30, teal shirt, curly black hair + short beard, dark trousers (the Flow stills show
//           the same man: curly black hair, beard, teal shirt). A new Ethan — not Story 17.1's hoodie Ethan.
//   BRAIN — the pink brain mascot (core MindBrain) inside his head, polishing its "Definitely Above Average" trophy.
// Real scientists appear as plain figures with name tags (real Commons photo first when one exists; none for Stroop). Every character is wrapped with `layered("cast", …)`. Hands: palm + 4 fingers + thumb; necks show.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, MindBrain, PAL, Toon as ToonCore, ToonProps } from "../../core";
import { L, layered } from "./qa";

export { Hand, PAL };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor" | "color">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A plain core Toon as one cast element. */
export const Toon = layered("cast", ToonCore);
export const Brain = layered("cast", MindBrain);

/** Story characters' standing scale. */
export const CAST_S = 1.85;
/** Host Trump's scale. */
export const HOST_S = 0.5;

export const SHIRT = "#12a39a";
export const ETHAN_HAIR = "#1f1a1c";

const Ethan0: React.FC<Look & { readonly color?: string }> = (p) => (
  <ToonCore body="shirt" color={SHIRT} trousers="#2f3b52" hair="curly" hairColor={ETHAN_HAIR} beard beardStyle="full" headShape="wide" shoes="#3b3b45" {...p} />
);
export const Ethan = layered("cast", Ethan0);

/** Lays a standing figure flat on its back (Story 16 helper). `floor` = the y of the surface; x = the hips;
 *  head = -1 puts the head to the left. `roll` tilts it a little. */
export const Lying: React.FC<{ readonly x: number; readonly floor: number; readonly scale: number; readonly head?: 1 | -1; readonly roll?: number; readonly children: (p: { x: number; y: number; scale: number }) => React.ReactNode }> = ({
  x,
  floor,
  scale,
  head = -1,
  roll = 0,
  children,
}) => {
  const lift = 46 * scale;
  return (
    <g transform={`translate(${x} ${floor - lift}) rotate(${(head === -1 ? -90 : 90) + roll}) translate(0 ${150 * scale})`}>
      {children({ x: 0, y: 0, scale })}
    </g>
  );
};

/** A smartphone (centre x, y; 32 × 56 at s = 1). `glow` lights the screen; `down` shows the back (face down). */
export const Phone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly glow?: number; readonly down?: boolean }> = ({ x, y, s = 1, rot = 0, glow = 1, down }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    {glow > 0.01 && !down && <circle cx={0} cy={0} r={46} fill="#9fe3ff" opacity={0.28 * glow} stroke="none" />}
    <rect x={-16} y={-28} width={32} height={56} rx={6} fill={PAL.navy} />
    {down ? (
      <circle cx={-6} cy={-18} r={4} fill="#5b6070" strokeWidth={1.2 / s} />
    ) : (
      <rect x={-12} y={-23} width={24} height={44} rx={3} fill={glow > 0.5 ? "#c9f1ff" : "#2d2f45"} />
    )}
  </g>
);

// ------------------------------------------------------------------ Name tag
const NameTag0: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number; readonly c?: string }> = ({ x, y, name, sub, w, c = INK }) => {
  const width = w ?? Math.max(160, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={c} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};
export const NameTag = layered("overlay", NameTag0);

export const CastG: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => <L kind="cast">{children}</L>;
