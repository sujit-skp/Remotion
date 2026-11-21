// Cast for "What Overthinking Does to Your Brain" (Story 12).
// NOAH is "you" — a NEW lead (fresh-lead rule; leads so far: 07 orange, 08 plum, 09 forest green, 10 amber, 11 Ethan):
// cobalt shirt, dark curly hair (no beard: it hid his chin up close), oval face, slate trousers; at night a lavender tee + navy plaid-free
// pyjama trousers. `tired` 0–1 draws bags under his eyes as the night goes on.
// LOOP is his brain (lavender LoopBrain) who runs the HEAD ROOM; gear: hard hat, clipboard, nightcap, flashlight.
// DANA is his boss (raspberry dress, bob, glasses). The GUARD is the little "ironic monitor" with a flashlight.
// Real people are name-tagged figures (real photo first where a free one exists: Dostoevsky). Every character gets a
// different hair style (user, 2026-10-29). The host "Trump" is core Host via lib/host HostLive.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, PAL, Toon, ToonProps } from "../../core";
import { LoopBrain } from "./LoopBrain";

export { Hand, LoopBrain, PAL, Toon };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Toon geometry (core/Toon.tsx, figure units): head centre y -318, r 44; eyes at x ±14 + facing*4, y -320.
const HEAD_Y = -318;

// ---------- the lead
export const NOAH = {
  shirt: "#3f72c9",
  hair: "#241a14",
  trousers: "#55607a",
  tee: "#b9addf",
  pyjamas: "#3d4a72",
} as const;
export type NoahOutfit = "shirt" | "night";
/** Noah, Story 12. `outfit` "night" = lavender tee + navy pyjama trousers; `tired` 0–1 = bags under the eyes. */
export const Noah: React.FC<Look & { readonly outfit?: NoahOutfit; readonly tired?: number }> = ({ outfit = "shirt", tired = 0, ...p }) => {
  const night = outfit === "night";
  const s = p.scale ?? 1.5;
  const f = p.facing ?? 1;
  const es = p.hold ? f * 1.5 : f * 4;
  const closed = p.expression === "asleep" || p.expression === "blissful";
  return (
    <g>
      <Toon
        body="shirt"
        color={night ? NOAH.tee : NOAH.shirt}
        trousers={night ? NOAH.pyjamas : NOAH.trousers}
        shoes={night ? "#d9d2ee" : undefined}
        hair="curly"
        hairColor={NOAH.hair}
        headShape="oval"
        {...p}
      />
      {tired > 0 && !closed && (
        <g transform={`translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${s})`} {...O} strokeWidth={2.2 / s} fill="none" opacity={p.opacity ?? 1}>
          {[-14 + es, 14 + es].map((ex) => (
            <path key={ex} d={`M ${ex - 7} ${HEAD_Y + 6} Q ${ex} ${HEAD_Y + 11 + 3 * tired} ${ex + 7} ${HEAD_Y + 6}`} stroke="#8d6a9f" strokeWidth={(1.4 + 1.6 * tired) / s} opacity={0.35 + 0.6 * tired} />
          ))}
        </g>
      )}
    </g>
  );
};

/** Dana, Noah's boss: raspberry dress, dark bob, glasses, square face. */
export const Dana: React.FC<Look> = (p) => <Toon body="dress" color="#c0496a" hair="bob" hairColor="#2b1d18" glasses headShape="square" earrings={PAL.mustard} {...p} />;

/** The ironic-process GUARD inside the head room: navy uniform + cap; `torch` adds a flashlight in the right hand. */
export const Guard: React.FC<Look & { readonly torch?: boolean; readonly torchLeft?: boolean }> = ({ torch = true, torchLeft = false, ...p }) => {
  const item = torch ? (
    <g {...O} strokeWidth={2.2}>
      <rect x={-9} y={-6} width={18} height={44} rx={5} fill="#5c6672" />
      <path d="M -13 38 L 13 38 L 18 56 L -18 56 Z" fill="#ffd75e" />
    </g>
  ) : undefined;
  return (

  <Toon
    body="shirt"
    color="#34507a"
    trousers="#2a3c5c"
    hair="short"
    hairColor="#6b4a2e"
    cap="#2a3c5c"
    headShape="wide"
    rightItem={torchLeft ? undefined : item}
    leftItem={torchLeft ? item : undefined}
    {...p}
  />
  );
};

// ---------- real people (plain figures + a name tag; the real photo comes first via PersonIntro where one is free)
/** Daniel Wegner (white-bear studies): tweed jacket, grey messy hair, beard, glasses. */
export const Wegner: React.FC<Look> = (p) => <Toon body="shirt" color="#9a7b5b" trousers="#4a4036" hair="messy" hairColor="#b8b2a7" beard glasses headShape="wide" {...p} />;
/** Susan Nolen-Hoeksema: sage blazer-dress, long dark-blonde hair. */
export const SusanNH: React.FC<Look> = (p) => <Toon body="dress" color={PAL.sage} hair="long" hairColor="#9c7a4a" headShape="oval" earrings={PAL.paper} {...p} />;
/** Marcus Raichle (default mode network): grey suit, bald, glasses. */
export const Raichle: React.FC<Look> = (p) => <Toon body="shirt" color="#8a94a6" trousers="#4a5262" hair="bald" hairColor="#c9c9c9" glasses headShape="square" {...p} />;
/** Generic scientists (Killingsworth, Gilbert, Wilson, Schooler, Masicampo, Borkovec, Scullin, Iyengar, Bratman …). */
export const DrMan: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.teal} trousers={PAL.navy} hair="swoop" hairColor="#5a4030" headShape="square" {...p} />;
export const DrGrey: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.blue} trousers="#5c6672" hair="spiky" hairColor="#c9c9c9" glasses headShape="oval" {...p} />;
export const DrWoman: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#3b2a20" headShape="wide" {...p} />;
export const DrWoman2: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.plum} hair="curlybob" hairColor="#c9a46a" glasses {...p} />;

/** Generic adults (volunteers, students, walkers). Each has its own hair. */
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard">[] = [
  { body: "shirt", color: PAL.orange, trousers: PAL.navy, hair: "spiky", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.sky, hair: "lowpony", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: PAL.mustard, trousers: "#5c6672", hair: "bald", hairColor: "#1f1a17", glasses: true, headShape: "wide" },
  { body: "dress", color: PAL.coral, hair: "bangs", hairColor: "#8a5a2b" },
  { body: "shirt", color: PAL.sage, trousers: "#4a4e69", hair: "swoop", hairColor: "#c9a46a", headShape: "oval" },
  { body: "dress", color: "#f2b5c4", hair: "curlybob", hairColor: "#1f1a17" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "messy", hairColor: "#3b2a20", headShape: "square", beard: true },
  { body: "dress", color: PAL.mustard, hair: "bun", hairColor: "#6b3e22", headShape: "wide" },
];
export const Person: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <Toon {...CROWD[n % CROWD.length]} {...p} />;

/** Name tag on a small paper card (centre at x, y). */
export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const width = w ?? Math.max(180, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={22} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};

// ---------- Loop's gear (drawn over a LoopBrain at the same x, y, scale). Blob top ≈ y -268, eyes at -182.
export type LoopKit = "hardhat" | "clipboard" | "nightcap" | "torch" | "tie";
export const LoopGear: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly kit: LoopKit }> = ({ x, y, scale = 1, kit }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={2.2 / scale} fill="none">
    {kit === "hardhat" && (
      <g>
        <path d="M -128 -214 Q -132 -334 6 -338 Q 146 -334 142 -214 Z" fill="#f2d14b" />
        <path d="M -150 -214 L 164 -214" strokeWidth={10 / scale} />
        <path d="M 6 -338 L 6 -230" strokeWidth={3 / scale} />
      </g>
    )}
    {kit === "clipboard" && (
      <g>
        <rect x={110} y={-230} width={84} height={110} rx={8} fill={PAL.wood} />
        <rect x={120} y={-218} width={64} height={90} fill={PAL.paper} />
        <path d="M 130 -200 L 174 -200 M 130 -184 L 170 -184 M 130 -168 L 166 -168" strokeWidth={2 / scale} />
      </g>
    )}
    {kit === "nightcap" && (
      // a floppy striped nightcap that covers the top of the blob, the bobble hanging on the right
      <g>
        <path d="M -124 -218 Q -120 -330 10 -336 Q 120 -334 170 -250 L 186 -190 Q 150 -230 120 -226 Q 20 -238 -124 -218 Z" fill="#7aa6e0" />
        <path d="M -60 -232 Q -50 -300 -20 -330 M 30 -236 Q 50 -300 70 -320 M 110 -232 Q 130 -270 150 -280" stroke={PAL.paper} strokeWidth={9 / scale} />
        <circle cx={190} cy={-184} r={18} fill={PAL.paper} />
        <path d="M -136 -214 Q 10 -246 132 -222" strokeWidth={9 / scale} stroke={PAL.paper} />
      </g>
    )}
    {kit === "torch" && (
      <g transform="rotate(-30 150 -150)">
        <rect x={136} y={-200} width={26} height={70} rx={7} fill="#5c6672" />
        <path d="M 130 -200 L 168 -200 L 176 -226 L 122 -226 Z" fill="#ffd75e" />
      </g>
    )}
    {kit === "tie" && <path d="M -10 -122 L 10 -122 L 16 -70 L 0 -54 L -16 -70 Z" fill={PAL.coral} />}
  </g>
);

// ---------- creatures and characters of the metaphors
/** The white bear (Wegner / Dostoevsky): cute, round, sitting; `wave` 0–1 lifts a paw. Feet at (x, y). */
export const WhiteBear: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly wave?: number; readonly o?: number }> = ({ x, y, s = 1, wave = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s} opacity={o}>
    <ellipse cx={0} cy={-62} rx={64} ry={60} fill="#fbfbf7" />
    <ellipse cx={-30} cy={-6} rx={24} ry={12} fill="#fbfbf7" />
    <ellipse cx={30} cy={-6} rx={24} ry={12} fill="#fbfbf7" />
    <g transform={`rotate(${-70 * wave} 46 -80)`}>
      <ellipse cx={58} cy={-62} rx={14} ry={26} fill="#fbfbf7" />
    </g>
    <ellipse cx={-56} cy={-60} rx={14} ry={24} fill="#fbfbf7" />
    <circle cx={0} cy={-150} r={46} fill="#fbfbf7" />
    <circle cx={-34} cy={-186} r={13} fill="#fbfbf7" />
    <circle cx={34} cy={-186} r={13} fill="#fbfbf7" />
    <circle cx={-34} cy={-186} r={6} fill="#e8d9de" stroke="none" />
    <circle cx={34} cy={-186} r={6} fill="#e8d9de" stroke="none" />
    <ellipse cx={0} cy={-134} rx={18} ry={13} fill="#f0ebe2" />
    <ellipse cx={0} cy={-140} rx={7} ry={5} fill={INK} stroke="none" />
    <circle cx={-15} cy={-158} r={4.5} fill={INK} stroke="none" />
    <circle cx={15} cy={-158} r={4.5} fill={INK} stroke="none" />
    <path d="M -6 -127 Q 0 -122 6 -127" strokeWidth={2 / s} fill="none" />
  </g>
);

/** Noah's heart as a little office worker (Ch 3): a red heart with dot eyes, a tiny tie, stick arms. `beat` 0–1 swells it. */
export const HeartGuy: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly beat?: number; readonly worried?: boolean }> = ({ x, y, s = 1, beat = 0, worried = true }) => {
  const k = 1 + 0.08 * beat;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
      <path d="M -16 -34 L -26 30 M 16 -34 L 26 30" strokeWidth={6 / s} />
      <g transform={`scale(${k})`}>
        <path d="M 0 -20 C -70 -70 -90 -150 -40 -170 C -16 -180 0 -160 0 -140 C 0 -160 16 -180 40 -170 C 90 -150 70 -70 0 -20 Z" fill="#e2525c" />
        <path d="M -8 -118 L 8 -118 L 12 -80 L 0 -66 L -12 -80 Z" fill={PAL.navy} />
        <circle cx={-20} cy={-136} r={5} fill={INK} stroke="none" />
        <circle cx={20} cy={-136} r={5} fill={INK} stroke="none" />
        <path d={worried ? "M -30 -152 L -12 -146 M 30 -152 L 12 -146" : "M -30 -150 L -12 -150 M 30 -150 L 12 -150"} strokeWidth={2.4 / s} fill="none" />
      </g>
      <path d="M -60 -110 L -96 -70 M 60 -110 L 96 -70" strokeWidth={5 / s} />
    </g>
  );
};

/** Noah lying in bed (head on the pillow at hx, body line at y, feet to the right): the standing Toon rotated −90°
 *  about the feet, then a blanket over him up to the shoulders. `eyes` = the expression (open eyes stare at the ceiling). */
export const NoahLying: React.FC<{ readonly hx: number; readonly y: number; readonly scale?: number; readonly expression?: ToonProps["expression"]; readonly tired?: number; readonly blanket?: string; readonly arm?: number }> = ({
  hx,
  y,
  scale = 1.4,
  expression = "worried",
  tired = 0,
  blanket = "#8fa3e0",
  arm = 0,
}) => {
  const fx = hx + 318 * scale;
  return (
    <g>
      <g transform={`rotate(-90 ${fx} ${y})`}>
        <Noah x={fx} y={y} scale={scale} outfit="night" expression={expression} tired={tired} leftArm={10} rightArm={10 + arm} />
      </g>
      <g {...O} strokeWidth={2.2}>
        <path d={`M ${hx + 62 * scale} ${y - 80 * scale} Q ${hx + 140 * scale} ${y - 96 * scale} ${fx + 40} ${y - 70 * scale} L ${fx + 50} ${y + 66 * scale} L ${hx + 62 * scale} ${y + 66 * scale} Z`} fill={blanket} />
        <path d={`M ${hx + 62 * scale} ${y - 80 * scale} L ${hx + 62 * scale} ${y + 66 * scale}`} stroke={PAL.paper} strokeWidth={10} />
        <path d={`M ${hx + 62 * scale} ${y - 80 * scale} L ${hx + 62 * scale} ${y + 66 * scale}`} fill="none" />
      </g>
    </g>
  );
};
