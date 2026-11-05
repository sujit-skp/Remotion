// Cast for "What Happens to Your Brain Without Sleep" (Story 10).
// Ethan keeps the channel name but gets a NEW look (fresh-lead rule): warm amber shirt, messy dark-brown hair, wide face,
// charcoal trousers (Story 07 orange, 08 plum, 09 forest green). `tired` 0–1 draws lavender bags under his eyes as the
// hours go up. He is "you", the all-nighter, and the skit lead (DJ outfit in skit 5, 1960s sweater in skit 6).
// Real people are their own name-tagged figures (Tripp, Gardner, Dement, Ross, Kleitman …), real photo first where a free
// one exists (Gardner, Walker, Loftus, Tononi). The pink Brain runs the control room in Ethan's head; the host "Trump"
// (core Host) presents every scene. Every character gets a different hair style (user, 2026-10-29).
// Look sheet: Stories/10 WhatHappensToYourBrainWithoutSleep/media/images/preview/ (src/NoSleep/castSheet.tsx).
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, MindBrain, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export type { HairStyle };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Toon geometry (core/Toon.tsx, figure units): head centre y -318, r 44; eyes at x ±14 + facing*4, y -320.
const HEAD_Y = -318;
const HEAD_R = 44;

/** Headphones over a Toon head (figure units). */
const Phones: React.FC<{ readonly s: number; readonly c?: string }> = ({ s, c = PAL.navy }) => (
  <g>
    <path d={`M ${-HEAD_R - 4} ${HEAD_Y} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 26} 0 ${HEAD_Y - HEAD_R - 24} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 26} ${HEAD_R + 4} ${HEAD_Y}`} strokeWidth={6 / s + 4.4 / s} />
    <path d={`M ${-HEAD_R - 4} ${HEAD_Y} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 26} 0 ${HEAD_Y - HEAD_R - 24} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 26} ${HEAD_R + 4} ${HEAD_Y}`} strokeWidth={6 / s} stroke="#5c6672" />
    {[-1, 1].map((sd) => (
      <rect key={sd} x={sd * (HEAD_R + 4) - 11} y={HEAD_Y - 18} width={22} height={36} rx={9} fill={c} />
    ))}
  </g>
);

// ---------- the lead
export const ETHAN = {
  shirt: "#e39b3a",
  hair: "#3a2416",
  trousers: "#4a4e69",
  pajamas: "#a9c1e0",
  dj: "#8a5a3c", // 1959 DJ jacket (skit 5)
  sweater: PAL.teal, // 1964 den (skit 6)
} as const;
export type EthanOutfit = "shirt" | "pajamas" | "dj" | "sweater";
/** Ethan, Story 10 look. `tired` 0–1 = bags under the eyes; `headphones` for the DJ skit. */
export const Ethan: React.FC<Look & { readonly outfit?: EthanOutfit; readonly tired?: number; readonly headphones?: boolean }> = ({
  outfit = "shirt",
  tired = 0,
  headphones,
  ...p
}) => {
  const color = ETHAN[outfit];
  const trousers = outfit === "pajamas" ? ETHAN.pajamas : outfit === "dj" ? "#5a3e2b" : ETHAN.trousers;
  const s = p.scale ?? 1.5;
  const f = p.facing ?? 1;
  const es = p.hold ? f * 1.5 : f * 4;
  const closed = p.expression === "asleep" || p.expression === "blissful";
  return (
    <g>
      <Toon body="shirt" color={color} trousers={trousers} hair="messy" hairColor={ETHAN.hair} headShape="wide" {...p} />
      {(tired > 0 || headphones) && (
        <g transform={`translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${s})`} {...O} strokeWidth={2.2 / s} fill="none" opacity={p.opacity ?? 1}>
          {tired > 0 &&
            !closed &&
            [-14 + es, 14 + es].map((ex) => (
              <path key={ex} d={`M ${ex - 7} ${HEAD_Y + 6} Q ${ex} ${HEAD_Y + 11 + 3 * tired} ${ex + 7} ${HEAD_Y + 6}`} stroke="#8d6a9f" strokeWidth={(1.4 + 1.6 * tired) / s} opacity={0.35 + 0.6 * tired} />
            ))}
          {headphones && <Phones s={s} />}
        </g>
      )}
    </g>
  );
};

// ---------- real people (plain figures + a name tag; the real photo comes first via PersonIntro where one is free)
/** Peter Tripp, 1959 radio DJ: grey-brown suit, slicked swoop, optional headphones. */
export const Tripp: React.FC<Look & { readonly headphones?: boolean }> = ({ headphones, ...p }) => {
  const s = p.scale ?? 1.5;
  return (
    <g>
      <Toon body="shirt" color="#8c7b6b" trousers="#5f5246" hair="swoop" hairColor="#1f1a17" headShape="square" {...p} />
      {headphones && (
        <g transform={`translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${s})`} {...O} strokeWidth={2.2 / s} fill="none" opacity={p.opacity ?? 1}>
          <Phones s={s} c="#2b2b2b" />
        </g>
      )}
    </g>
  );
};
/** Randy Gardner, 17, 1964: blue cardigan, short spiky crew cut. */
export const Gardner: React.FC<Look> = (p) => <Toon body="shirt" color="#4f7cac" trousers="#c8b48a" hair="spiky" hairColor="#8a5a2b" headShape="round" {...p} />;
/** William Dement (sleep scientist): lab coat, dark curly hair, glasses. */
export const Dement: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.blue} trousers={PAL.navy} hair="curly" hairColor="#2b1d18" glasses headShape="oval" {...p} />;
/** LCDR John J. Ross (Navy doctor): navy uniform, short brown hair. */
export const Ross: React.FC<Look> = (p) => <Toon body="shirt" color="#2f3e5c" trousers="#2f3e5c" hair="short" hairColor="#5a4030" headShape="square" {...p} />;
/** Nathaniel Kleitman: grey suit, bald, glasses. */
export const Kleitman: React.FC<Look> = (p) => <Toon body="shirt" color="#8a94a6" trousers="#5c6672" hair="bald" hairColor="#b3b3b3" glasses headShape="wide" {...p} />;
/** Generic scientists (Dawson & Reid, Yoo, Vyazovskiy, Bellesi, Rogulja, Prather, Lugaresi, Nedergaard …). */
export const DrMan: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.sage} trousers={PAL.navy} hair="swoop" hairColor="#5a4030" headShape="square" {...p} />;
export const DrGrey: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.teal} trousers="#5c6672" hair="messy" hairColor="#c9c9c9" glasses headShape="oval" {...p} />;
export const DrWoman: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#6b3e22" headShape="wide" {...p} />;
export const DrWoman2: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.plum} hair="curlybob" hairColor="#c9a46a" glasses {...p} />;
/** The FFI patient (Ch 7): drawn soft (a pale gown, no distinct face detail beyond the Toon basics), always gentle. */
export const Patient: React.FC<Look> = (p) => <Toon body="shirt" color="#d7e3ea" trousers="#b8c6d0" hair="bald" hairColor="#9a8a7a" headShape="oval" {...p} />;
/** A generic adult (volunteers, neighbours, coworkers, night-shift workers). */
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape">[] = [
  { body: "shirt", color: PAL.blue, trousers: PAL.navy, hair: "curly", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.coral, hair: "bob", hairColor: "#2b1d18" },
  { body: "shirt", color: PAL.mustard, trousers: "#5c6672", hair: "bald", hairColor: "#1f1a17", glasses: true, headShape: "wide" },
  { body: "dress", color: PAL.sky, hair: "lowpony", hairColor: "#8a5a2b", headShape: "oval" },
  { body: "shirt", color: PAL.lavender, trousers: "#4a4e69", hair: "spiky", hairColor: "#c9a46a", headShape: "oval" },
  { body: "dress", color: PAL.sage, hair: "bangs", hairColor: "#1f1a17" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "short", hairColor: "#3b2a20", headShape: "square" },
  { body: "dress", color: PAL.orange, hair: "long", hairColor: "#3b2a20" },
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

// ---------- Brain costumes (drawn over a MindBrain at the same x, y, scale). Blob top ≈ y -268, eyes at -182.
export type BrainKit = "hardhat" | "cone" | "headset" | "army" | "beret" | "raincoat" | "clipboard";
export const BrainGear: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly kit: BrainKit }> = ({ x, y, scale = 1, kit }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={2.2 / scale} fill="none">
    {kit === "hardhat" && (
      // Ch 1 furnace: yellow hard hat with a brim across the whole blob
      <g>
        <path d="M -128 -214 Q -132 -334 6 -338 Q 146 -334 142 -214 Z" fill="#f2d14b" />
        <path d="M -150 -214 L 164 -214" strokeWidth={10 / scale} />
        <path d="M 6 -338 L 6 -230" strokeWidth={3 / scale} />
      </g>
    )}
    {kit === "cone" && (
      // skit 1: a crooked traffic cone hat (orange + white band)
      <g transform="rotate(-14 0 -270)">
        <path d="M -60 -250 L 0 -400 L 60 -250 Z" fill={PAL.orange} />
        <path d="M -36 -310 L 36 -310 L 26 -336 L -26 -336 Z" fill={PAL.paper} />
        <rect x={-80} y={-262} width={160} height={18} rx={5} fill={PAL.orange} />
      </g>
    )}
    {kit === "headset" && (
      // Ch 2 brake desk: controller headset with a mic
      <g>
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={9 / scale} stroke={INK} />
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={5 / scale} stroke="#5c6672" />
        <rect x={-140} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
        <rect x={106} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
        <path d="M -124 -160 Q -100 -120 -40 -128" strokeWidth={4 / scale} />
        <circle cx={-36} cy={-128} r={8} fill={PAL.navy} />
      </g>
    )}
    {kit === "army" && (
      // skit 2: a toy army helmet (olive, round, spans the blob)
      <g>
        <path d="M -136 -200 Q -140 -330 4 -334 Q 148 -330 144 -200 Z" fill="#7d8f6a" />
        <path d="M -150 -200 L 158 -200" strokeWidth={8 / scale} />
        <path d="M -90 -260 L -70 -250 M -30 -300 L -10 -290 M 40 -290 L 60 -280" strokeWidth={2 / scale} />
      </g>
    )}
    {kit === "beret" && (
      // skit 5: painter's beret
      <g>
        <ellipse cx={-6} cy={-276} rx={88} ry={26} fill={PAL.plum} transform="rotate(-8 -6 -276)" />
        <path d="M -6 -300 L -2 -316" strokeWidth={4 / scale} />
      </g>
    )}
    {kit === "raincoat" && (
      // skit 8 / night wash: yellow rain hat (sou'wester) spanning the blob
      <g>
        <path d="M -126 -214 Q -128 -330 6 -334 Q 140 -330 138 -214 Z" fill="#f2d14b" />
        <path d="M -160 -206 Q 6 -236 172 -206 Q 6 -190 -160 -206 Z" fill="#f2d14b" />
      </g>
    )}
    {kit === "clipboard" && (
      // skit 4: a clipboard for the clean-up crew
      <g>
        <rect x={110} y={-230} width={84} height={110} rx={8} fill={PAL.wood} />
        <rect x={120} y={-218} width={64} height={90} fill={PAL.paper} />
        <path d="M 130 -200 L 174 -200 M 130 -184 L 170 -184 M 130 -168 L 166 -168" strokeWidth={2 / scale} />
      </g>
    )}
  </g>
);

// ---------- animals (cute, healthy-looking; nothing distressing)
/** A lab rat, side view, standing on all fours; feet at (x, y). `reach` lifts a front paw. */
export const Rat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1; readonly reach?: number; readonly c?: string; readonly asleep?: boolean }> = ({
  x,
  y,
  s = 1,
  facing = 1,
  reach = 0,
  c = "#f1ece6",
  asleep = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -70 -24 Q -130 -30 -150 -6" fill="none" stroke="#e8a7a0" strokeWidth={6 / s} />
    <path d="M -76 -6 Q -86 -70 -10 -76 Q 46 -78 62 -40 Q 70 -10 40 -4 Z" fill={c} />
    <path d="M -46 -10 L -52 0 L -40 0 M 18 -10 L 14 0 L 26 0" strokeWidth={4 / s} stroke="#e8a7a0" fill="none" />
    <path d={`M 40 -8 L ${50 + reach * 20} ${-8 - reach * 40}`} strokeWidth={4 / s} stroke="#e8a7a0" />
    <path d="M 40 -60 Q 70 -76 100 -40 Q 80 -26 46 -30 Z" fill={c} />
    <circle cx={102} cy={-40} r={5} fill="#e8a7a0" />
    <ellipse cx={44} cy={-66} rx={14} ry={18} fill="#f4c4c0" />
    {asleep ? <path d="M 64 -50 Q 70 -46 76 -50" /> : <circle cx={70} cy={-50} r={4} fill={INK} stroke="none" />}
  </g>
);
/** Bottlenose dolphin, side view, centre (x, y). `leftEye`/`rightEye` aren't both visible; `eyeOpen` for the near eye. */
export const Dolphin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1; readonly eyeOpen?: boolean }> = ({ x, y, s = 1, facing = 1, eyeOpen = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -190 0 L -240 -36 L -232 0 L -240 36 Z" fill="#7d93a8" />
    <path d="M -200 0 Q -120 -70 40 -64 Q 150 -60 190 -18 Q 230 -14 238 0 Q 200 10 170 12 Q 60 50 -60 30 Q -150 20 -200 0 Z" fill="#8fa6bb" />
    <path d="M -40 30 Q 40 46 150 14 Q 60 14 -40 30 Z" fill="#dfe8ef" stroke="none" />
    <path d="M -10 -60 Q 10 -120 40 -110 Q 30 -86 50 -62 Z" fill="#7d93a8" />
    <path d="M 40 18 Q 20 60 -10 70 Q 30 40 60 18 Z" fill="#7d93a8" />
    {eyeOpen ? <circle cx={150} cy={-14} r={5} fill={INK} stroke="none" /> : <path d="M 143 -14 Q 150 -9 157 -14" />}
    <path d="M 196 -4 Q 214 0 230 -2" />
  </g>
);
/** Great frigatebird in flight (long angled wings, forked tail, red throat pouch), centre (x, y). */
export const Frigatebird: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly flap?: number; readonly asleep?: boolean }> = ({ x, y, s = 1, flap = 0, asleep = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <path d={`M -10 -6 L -120 ${-60 - flap * 30} L -230 ${-20 - flap * 40} L -110 ${-24 - flap * 10} Z`} fill="#2b2f3a" />
    <path d={`M 10 -6 L 120 ${-60 - flap * 30} L 230 ${-20 - flap * 40} L 110 ${-24 - flap * 10} Z`} fill="#2b2f3a" />
    <path d="M -50 0 Q 0 -24 50 -4 Q 30 14 -40 10 Z" fill="#2b2f3a" />
    <path d="M -50 4 L -100 -10 M -50 6 L -96 24" strokeWidth={5 / s} />
    <ellipse cx={30} cy={10} rx={16} ry={13} fill="#e05a4f" />
    <circle cx={48} cy={-8} r={12} fill="#2b2f3a" />
    <path d="M 58 -8 L 92 -2 L 58 -2" fill="#9aa3ad" />
    {asleep ? <path d="M 46 -11 Q 50 -8 54 -11" stroke="#ffffff" /> : <circle cx={51} cy={-11} r={2.6} fill="#ffffff" stroke="none" />}
  </g>
);
/** A friendly cartoon fruit fly, centre (x, y); `gut` 0–1 = glowing orange sparks in its belly. */
export const Fly: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly gut?: number; readonly wing?: number }> = ({ x, y, s = 1, gut = 0, wing = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    <ellipse cx={-40} cy={-70 - wing * 10} rx={60} ry={26} fill="#e8f3fa" opacity={0.9} transform={`rotate(${-20 - wing * 15} -40 -70)`} />
    <ellipse cx={40} cy={-70 - wing * 10} rx={60} ry={26} fill="#e8f3fa" opacity={0.9} transform={`rotate(${20 + wing * 15} 40 -70)`} />
    <ellipse cx={0} cy={0} rx={70} ry={52} fill="#c9a46a" />
    {[-30, 0, 30].map((sx) => (
      <path key={sx} d={`M ${sx} -44 Q ${sx + 10} 0 ${sx} 46`} stroke="#8a6a3a" strokeWidth={4 / s} fill="none" />
    ))}
    {gut > 0 &&
      [
        [-20, 10],
        [10, -6],
        [24, 20],
        [-4, 24],
      ].map(([gx, gy], i) => <circle key={i} cx={gx} cy={gy} r={7 + 3 * gut} fill={PAL.orange} stroke="none" opacity={gut} />)}
    <circle cx={0} cy={-74} r={34} fill="#c9a46a" />
    <circle cx={-16} cy={-80} r={14} fill="#c0392b" />
    <circle cx={16} cy={-80} r={14} fill="#c0392b" />
    <circle cx={-12} cy={-84} r={4} fill="#ffffff" stroke="none" />
    <circle cx={20} cy={-84} r={4} fill="#ffffff" stroke="none" />
    <path d="M -8 -56 Q 0 -50 8 -56" />
    {[-1, 1].map((sd) => (
      <path key={sd} d={`M ${sd * 50} 30 L ${sd * 74} 70 M ${sd * 60} 10 L ${sd * 92} 40`} strokeWidth={3 / s} />
    ))}
  </g>
);

// ---------- brain cells (Ch 4 + 8)
/** Astrocyte: a star-shaped helper cell in janitor overalls, standing; feet at (x, y). */
export const Astrocyte: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly munch?: number; readonly broom?: boolean }> = ({ x, y, s = 1, munch = 0, broom = false }) => {
  const arms = [-165, -128, -92, -56, -20, 16, 164];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
      {arms.map((a) => {
        const r = (a * Math.PI) / 180;
        return <path key={a} d={`M 0 -110 Q ${Math.cos(r) * 60} ${-110 + Math.sin(r) * 60} ${Math.cos(r) * 100} ${-110 + Math.sin(r) * 100}`} stroke={INK} strokeWidth={14 / s} fill="none" />;
      })}
      {arms.map((a) => {
        const r = (a * Math.PI) / 180;
        return <path key={`c${a}`} d={`M 0 -110 Q ${Math.cos(r) * 60} ${-110 + Math.sin(r) * 60} ${Math.cos(r) * 100} ${-110 + Math.sin(r) * 100}`} stroke="#b9a7e0" strokeWidth={10 / s} fill="none" />;
      })}
      <circle cx={0} cy={-90} r={50} fill="#b9a7e0" />
      {/* overalls bib + straps */}
      <path d="M -40 -70 L 40 -70 L 44 -10 Q 0 6 -44 -10 Z" fill="#5f87b6" />
      <path d="M -40 -70 L -30 -124 M 40 -70 L 30 -124" stroke="#5f87b6" strokeWidth={6 / s} />
      <path d="M -24 -10 L -24 0 M 24 -10 L 24 0" strokeWidth={8 / s} />
      <circle cx={-14} cy={-104} r={4} fill={INK} stroke="none" />
      <circle cx={14} cy={-104} r={4} fill={INK} stroke="none" />
      {munch > 0 ? <ellipse cx={0} cy={-84} rx={10} ry={6 + 4 * munch} fill="#7a3a3a" /> : <path d="M -8 -88 Q 0 -82 8 -88" />}
      {broom && (
        <g>
          <path d="M 50 -60 L 90 20" stroke={PAL.woodDark} strokeWidth={5 / s} />
          <path d="M 76 14 L 104 14 L 112 34 L 72 34 Z" fill={PAL.mustard} />
        </g>
      )}
    </g>
  );
};
/** Microglia: a small round immune cell in a security cap; `alert` turns its cap lamp on. Feet at (x, y). */
export const Microglia: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly alert?: number }> = ({ x, y, s = 1, alert = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
    {[-1, 1].map((sd) => (
      <path key={sd} d={`M ${sd * 20} -6 L ${sd * 22} 0`} strokeWidth={8 / s} />
    ))}
    <path d="M -46 -50 Q -60 -20 -36 -8 Q 0 4 36 -8 Q 60 -20 46 -50 Q 40 -96 0 -96 Q -40 -96 -46 -50 Z" fill="#8fc7a8" />
    {[-60, 60].map((ax) => (
      <path key={ax} d={`M ${ax * 0.7} -50 Q ${ax} -60 ${ax * 1.15} -40`} strokeWidth={5 / s} fill="none" />
    ))}
    <path d="M -40 -84 Q -36 -116 0 -118 Q 36 -116 40 -84 Z" fill={PAL.navy} />
    <path d="M 20 -86 L 58 -82" strokeWidth={6 / s} />
    <circle cx={0} cy={-104} r={7} fill={alert > 0 ? PAL.orange : "#5c6672"} />
    {alert > 0 && <circle cx={0} cy={-104} r={16} fill={PAL.orange} stroke="none" opacity={0.35 * alert} />}
    <circle cx={-12} cy={-64} r={4} fill={INK} stroke="none" />
    <circle cx={12} cy={-64} r={4} fill={INK} stroke="none" />
    <path d="M -6 -48 Q 0 -44 6 -48" />
  </g>
);
