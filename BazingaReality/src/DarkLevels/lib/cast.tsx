// Story 17.3 (DarkLevels) cast — "Every Level of Dark Manipulation Used on You Daily". All invented except the named
// researchers (plain figures + name tags; a real Commons photo first when a free one exists — none for Dennis Regan).
//   ETHAN    — the everyday target, late twenties: wavy auburn hair (core "swoop"), mustard crew-neck sweater (core
//              "hoodie" body = ribbed round neck), dark-blue trousers, clean-shaven. The Flow stills show the same man
//              (wavy auburn hair, freckles, mustard crew-neck). A new Ethan — not 17.1's hoodie or 17.2's teal-shirt Ethan.
//   BRAIN    — the pink brain mascot (core MindBrain).
//   PROMOTER — the friendly sample-stand stranger (Level 1): pink dress, white apron, bun.
//   JOE      — Regan's actor (1971): tan shirt, messy dark hair.  SUBJECT — the 1971 volunteer: blue shirt, spiky fair hair.
// Every character is wrapped with `layered("cast", …)`. Hands: palm + 4 fingers + thumb; necks show.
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
/** Head top above the feet for a standing Toon (BazingaReality/CLAUDE.md: head top ≈ FEET − 362 × scale). */
export const HEAD_UP = 362;

export const SWEATER = "#e6a52a";
export const ETHAN_HAIR = "#a4471f";

const Ethan0: React.FC<Look & { readonly color?: string }> = (p) => (
  <ToonCore body="hoodie" color={SWEATER} trousers="#33415c" hair="swoop" hairColor={ETHAN_HAIR} headShape="oval" shoes="#4a3b33" {...p} />
);
export const Ethan = layered("cast", Ethan0);

const Promoter0: React.FC<Look> = (p) => (
  <ToonCore body="dress" color="#ff7fa8" apron="#fffaf0" hair="bun" hairColor="#5b3a29" headShape="round" earrings="#ffd23f" shoes="#7a3b52" {...p} />
);
export const Promoter = layered("cast", Promoter0);

const Joe0: React.FC<Look> = (p) => <ToonCore body="shirt" color="#d9a35f" trousers="#6b4b35" hair="messy" hairColor="#3b2a1e" headShape="square" shoes="#3b2a1e" {...p} />;
export const Joe = layered("cast", Joe0);

const Subject0: React.FC<Look> = (p) => <ToonCore body="shirt" color="#6aa8ff" trousers="#4a4e69" hair="spiky" hairColor="#d9b26f" headShape="wide" shoes="#3b3b45" {...p} />;
export const Subject = layered("cast", Subject0);

const Regan0: React.FC<Look> = (p) => <ToonCore body="shirt" color="#8d99ae" trousers="#4a4e69" hair="short" hairColor="#5b4636" glasses headShape="oval" shoes="#3b3b45" {...p} />;
export const Regan = layered("cast", Regan0);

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
