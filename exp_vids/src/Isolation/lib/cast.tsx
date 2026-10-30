// Cast for "What Total Isolation Actually Does to Your Brain" (Story 09).
// Ethan keeps the channel name but gets a NEW look (fresh-lead rule): forest-green shirt, auburn swoop hair, oval face (no beard: user, 2026-10-29),
// navy trousers (Story 07 orange, Story 08 plum). He is the viewer's stand-in: the McGill volunteer, the Air Force
// volunteer, the scanner volunteer, the 2 AM scroller, and the skits. Real people are their own name-tagged figures
// (Siffre, Follini, Hebb, Lilly, Byrd, Shackleton's party, Tomova …), with their real photo first where a free one exists.
// The pink Brain runs the control room in Ethan's head; the host "Trump" (core Host; user, 2026-10-29) presents every scene.
// Hair (user, 2026-10-29: "every character has similar hair … give some funny looking hair styles"): everyone gets a
// different style from core Toon (swoop, messy, spiky, curly, bald; women curlybob, bangs, bob, bun, pony).
// Polar people wear knitted beanies with a pom-pom (the fur hood read as a helmet).
// Look sheet: Stories/09 WhatTotalIsolationActuallyDoes/media/images/preview/ (src/Isolation/castSheet.tsx).
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, HairStyle, MindBrain, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
const INK = PAL.ink;
const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Toon geometry (core/Toon.tsx, figure units): head centre y -318, r 44; shoulders (±34, -252) for shirts; arm length 140.
const HEAD_Y = -318;
const HEAD_R = 44;
const armEnd = (side: 1 | -1, angle: number, k = 1) => {
  const a = (Math.max(angle, 8) * Math.PI) / 180;
  return { sx: side * 34, sy: -252, x: side * 34 + side * Math.sin(a) * 140 * k, y: -252 + Math.cos(a) * 140 * k };
};

// ---------- the lead
export const ETHAN = {
  shirt: "#3f8a5f",
  hair: "#7a3a1e",
  trousers: PAL.navy,
  sweater: PAL.mustard, // 1951 McGill volunteer
  flight: "#7d8f6a", // 1958 Air Force volunteer (olive flight suit)
  gown: "#cfe3ea", // scanner volunteer (light gown)
  pajamas: "#9aa3ad",
  parka: "#d9534f",
} as const;
export type EthanOutfit = "shirt" | "sweater" | "flight" | "gown" | "pajamas" | "parka";
/** Ethan, Story 09 look. `goggles` = the McGill frosted half-ping-pong-ball goggles; `cuffs` = cardboard tubes over the
 *  forearms (drawn over the arms at the same angles); `headphones` for the cubicle's hum. */
export const Ethan: React.FC<
  Look & { readonly outfit?: EthanOutfit; readonly goggles?: boolean; readonly cuffs?: boolean; readonly headphones?: boolean }
> = ({ outfit = "shirt", goggles, cuffs, headphones, ...p }) => {
  const color = outfit === "shirt" ? ETHAN.shirt : ETHAN[outfit];
  const trousers = outfit === "flight" ? ETHAN.flight : outfit === "gown" ? ETHAN.gown : outfit === "pajamas" ? "#7d8792" : ETHAN.trousers;
  const s = p.scale ?? 1.5;
  const f = p.facing ?? 1;
  const extras = goggles || cuffs || headphones;
  return (
    <g>
      <Toon body="shirt" color={color} trousers={trousers} hair="swoop" hairColor={ETHAN.hair} headShape="oval" {...p} />
      {extras && !p.sitting && (
        <g transform={`translate(${p.x} ${p.y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
          {cuffs &&
            ([-1, 1] as const).map((sd) => {
              const A = armEnd(sd, sd === -1 ? (p.leftArm ?? 12) : (p.rightArm ?? 12));
              // a cardboard tube from mid upper arm to past the fingertips
              const mx = A.sx + (A.x - A.sx) * 0.42;
              const my = A.sy + (A.y - A.sy) * 0.42;
              const ex = A.sx + (A.x - A.sx) * 1.22;
              const ey = A.sy + (A.y - A.sy) * 1.22;
              return (
                <g key={sd}>
                  <path d={`M ${mx} ${my} L ${ex} ${ey}`} strokeWidth={34 + 4.4 / s} stroke={INK} />
                  <path d={`M ${mx} ${my} L ${ex} ${ey}`} strokeWidth={34} stroke="#c9a46a" />
                  <path d={`M ${mx + (ex - mx) * 0.5 - 10} ${my + (ey - my) * 0.5} l 20 0`} strokeWidth={1.6 / s} stroke="#8a6a3a" />
                </g>
              );
            })}
          {headphones && (
            <g>
              <path d={`M ${-HEAD_R - 4} ${HEAD_Y} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 26} 0 ${HEAD_Y - HEAD_R - 24} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 26} ${HEAD_R + 4} ${HEAD_Y}`} strokeWidth={6 / s + 4.4 / s} />
              <path d={`M ${-HEAD_R - 4} ${HEAD_Y} Q ${-HEAD_R} ${HEAD_Y - HEAD_R - 26} 0 ${HEAD_Y - HEAD_R - 24} Q ${HEAD_R} ${HEAD_Y - HEAD_R - 26} ${HEAD_R + 4} ${HEAD_Y}`} strokeWidth={6 / s} stroke="#5c6672" />
              {[-1, 1].map((sd) => (
                <rect key={sd} x={sd * (HEAD_R + 4) - 11} y={HEAD_Y - 18} width={22} height={36} rx={9} fill={PAL.navy} />
              ))}
            </g>
          )}
          {goggles && (
            <g transform={`translate(${4 * f} 0)`}>
              {[-1, 1].map((sd) => (
                <ellipse key={sd} cx={sd * 16} cy={HEAD_Y - 2} rx={17} ry={14} fill="#f4f7fb" opacity={0.96} />
              ))}
              <path d={`M -33 ${HEAD_Y - 2} L ${-HEAD_R} ${HEAD_Y - 6} M 33 ${HEAD_Y - 2} L ${HEAD_R} ${HEAD_Y - 6}`} strokeWidth={4 / s} />
              <path d={`M -1 ${HEAD_Y - 3} L 1 ${HEAD_Y - 3}`} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};

// ---------- real people (plain figures + a name tag; the real photo comes first via PersonIntro where one is free)
/** Michel Siffre, 1962: orange caving overalls, helmet with a lamp, dark hair. */
export const Siffre: React.FC<Look & { readonly lamp?: number }> = ({ lamp = 1, ...p }) => {
  const s = p.scale ?? 1.5;
  const f = p.facing ?? 1;
  return (
    <g>
      <Toon body="shirt" color="#e8833a" trousers="#d9732e" hair="short" hairColor="#2b1d18" headShape="square" {...p} />
      <g transform={`translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${s})`} {...O} strokeWidth={2.2 / s} opacity={p.opacity ?? 1}>
        {/* helmet */}
        <path d={`M ${-HEAD_R - 4} ${HEAD_Y - 6} Q ${-HEAD_R - 4} ${HEAD_Y - HEAD_R - 22} 0 ${HEAD_Y - HEAD_R - 22} Q ${HEAD_R + 4} ${HEAD_Y - HEAD_R - 22} ${HEAD_R + 4} ${HEAD_Y - 6} Z`} fill="#f2d14b" />
        <path d={`M ${-HEAD_R - 10} ${HEAD_Y - 6} L ${HEAD_R + 10} ${HEAD_Y - 6}`} strokeWidth={6 / s} />
        {/* lamp on the front of the helmet */}
        <rect x={f * 22 - 9} y={HEAD_Y - HEAD_R - 14} width={18} height={14} rx={4} fill="#c9c9c9" />
        {lamp > 0 && <circle cx={f * 22} cy={HEAD_Y - HEAD_R - 7} r={5} fill="#fff4c2" stroke="none" opacity={lamp} />}
      </g>
    </g>
  );
};
/** Stefania Follini, 1989: teal jumper dress, dark bob. */
export const Follini: React.FC<Look> = (p) => <Toon body="dress" color={PAL.teal} hair="curlybob" hairColor="#24170f" earrings={PAL.mustard} headShape="oval" {...p} />;
/** Donald Hebb (McGill): grey suit, grey hair, glasses. */
export const Hebb: React.FC<Look> = (p) => <Toon body="shirt" color="#8a94a6" trousers="#5c6672" hair="bald" hairColor="#b3b3b3" glasses headShape="wide" {...p} />;
/** McGill research assistants (Bexton / Heron): lab coats. */
export const DrMan: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.blue} trousers={PAL.navy} hair="curly" hairColor="#3a2a1e" headShape="square" {...p} />;
export const DrGrey: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.teal} trousers="#5c6672" hair="spiky" hairColor="#c9c9c9" glasses headShape="oval" {...p} />;
export const DrWoman: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#6b3e22" headShape="wide" {...p} />;
export const DrWoman2: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.plum} hair="bob" hairColor="#24170f" glasses {...p} />;
/** John C. Lilly (NIMH 1954): white shirt, dark hair (in the tank only his masked head shows). */
export const Lilly: React.FC<Look> = (p) => <Toon body="shirt" color="#e9edf2" trousers="#4a4e69" hair="spiky" hairColor="#3a2a1e" headShape="oval" {...p} />;
/** Polar figure: heavy parka + an optional knitted beanie with a pom-pom (`beanie` = its colour, false = bare head with
 *  `hairStyle`). Byrd 1934 navy coat; Shackleton's party brown/grey; station crew red. */
export const Parka: React.FC<Look & { readonly coat?: string; readonly beanie?: string | false; readonly face?: "round" | "oval" | "wide" | "square"; readonly hairStyle?: HairStyle; readonly hairTone?: string }> = ({
  coat = PAL.navy,
  beanie = PAL.mustard,
  face = "round",
  hairStyle = "curly",
  hairTone = "#3a2a1e",
  ...p
}) => {
  const s = p.scale ?? 1.5;
  return (
    <g>
      <Toon body="shirt" color={coat} trousers="#4a4e69" hair={beanie ? "none" : hairStyle} hairColor={hairTone} headShape={face === "square" ? "square" : face === "wide" ? "wide" : face === "oval" ? "oval" : "round"} {...p} />
      {beanie && (
        <g transform={`translate(${p.x} ${p.y + (p.sitting ? 70 * s : 0)}) scale(${s})`} {...O} strokeWidth={2.2 / s} opacity={p.opacity ?? 1}>
          {/* knitted beanie: dome, ribbed band over the forehead, pom-pom; the face stays clear */}
          <path d={`M ${-HEAD_R - 3} ${HEAD_Y - 14} Q ${-HEAD_R - 2} ${HEAD_Y - HEAD_R - 22} 0 ${HEAD_Y - HEAD_R - 24} Q ${HEAD_R + 2} ${HEAD_Y - HEAD_R - 22} ${HEAD_R + 3} ${HEAD_Y - 14} Z`} fill={beanie} />
          <rect x={-HEAD_R - 5} y={HEAD_Y - 24} width={2 * HEAD_R + 10} height={16} rx={7} fill={beanie} />
          {[-36, -24, -12, 0, 12, 24, 36].map((rx) => (
            <path key={rx} d={`M ${rx} ${HEAD_Y - 21} L ${rx} ${HEAD_Y - 11}`} strokeWidth={1.4 / s} />
          ))}
          <circle cx={0} cy={HEAD_Y - HEAD_R - 30} r={12} fill={PAL.paper} />
        </g>
      )}
    </g>
  );
};
/** A generic adult (volunteers, surface team, crew, prisoners, café people). */
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape">[] = [
  { body: "shirt", color: PAL.blue, trousers: PAL.navy, hair: "spiky", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.coral, hair: "bob", hairColor: "#2b1d18" },
  { body: "shirt", color: PAL.mustard, trousers: "#5c6672", hair: "messy", hairColor: "#1f1a17", glasses: true, headShape: "wide" },
  { body: "dress", color: PAL.sky, hair: "bun", hairColor: "#8a5a2b", headShape: "oval" },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "bald", hairColor: "#b3b3b3", headShape: "oval" },
  { body: "dress", color: PAL.sage, hair: "long", hairColor: "#1f1a17" },
  { body: "shirt", color: PAL.lavender, trousers: "#4a4e69", hair: "swoop", hairColor: "#c9a46a", headShape: "square" },
  { body: "dress", color: PAL.orange, hair: "lowpony", hairColor: "#3b2a20" },
];
export const Person: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <Toon {...CROWD[n % CROWD.length]} {...p} />;
/** Biosphere 2 crew: everyone in the same navy jumpsuit (two hair/sex variants alternate). */
export const Crew: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => {
  const v = [
    { hair: "spiky" as const, hairColor: "#3a2a1e", headShape: "oval" as const },
    { hair: "bangs" as const, hairColor: "#8a5a2b", headShape: "round" as const },
    { hair: "bald" as const, hairColor: "#c9a46a", headShape: "wide" as const },
    { hair: "lowpony" as const, hairColor: "#24170f", headShape: "oval" as const },
  ][n % 4];
  return <Toon body="shirt" color="#3b5b8c" trousers="#3b5b8c" {...v} {...p} />;
};
/** Inmate (1972 study volunteer): plain grey shirt and trousers. */
export const Inmate: React.FC<Look> = (p) => <Toon body="shirt" color="#a7adb5" trousers="#7d8792" hair="curly" hairColor="#3a2a1e" headShape="wide" {...p} />;
/** The barista (Ch 8): mustard apron over a blue shirt. */
export const Barista: React.FC<Look> = (p) => <Toon body="dress" color={PAL.blue} apron={PAL.mustard} hair="bun" hairColor="#24170f" headShape="oval" {...p} />;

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

/** The "shadow person" (Ch 4): a see-through copy of a figure, slightly behind and offset. Pass the figure as children. */
export const Shadow: React.FC<{ readonly dx: number; readonly dy?: number; readonly o?: number; readonly children: React.ReactNode }> = ({ dx, dy = 0, o = 0.35, children }) => (
  <g transform={`translate(${dx} ${dy})`} opacity={o} style={{ filter: "grayscale(1) brightness(0.55)" }}>
    {children}
  </g>
);

// ---------- Brain costumes for the skits (drawn over a MindBrain at the same x, y, scale)
export type BrainKit = "miner" | "beret" | "hazmat" | "radar" | "tray" | "alarm" | "clipboard" | "phone";
/** Accessories that sit on the Brain (its blob top is ~y -268, eyes at -182, in Brain units). */
export const BrainGear: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly kit: BrainKit }> = ({ x, y, scale = 1, kit }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={2.2 / scale} fill="none">
    {kit === "miner" && (
      // skit 1: tiny yellow miner's helmet with a lamp
      <g>
        <path d="M -128 -214 Q -132 -334 6 -338 Q 146 -334 142 -214 Z" fill="#f2d14b" />
        <path d="M -150 -214 L 164 -214" strokeWidth={10 / scale} />
        <rect x={-14} y={-326} width={40} height={30} rx={7} fill="#c9c9c9" />
        <circle cx={6} cy={-311} r={10} fill="#fff4c2" stroke="none" />
      </g>
    )}
    {kit === "beret" && (
      // skit 2: film director's beret
      <g>
        <ellipse cx={-6} cy={-276} rx={88} ry={26} fill="#c0392b" transform="rotate(-8 -6 -276)" />
        <path d="M -6 -300 L -2 -316" strokeWidth={4 / scale} />
      </g>
    )}
    {kit === "hazmat" && (
      // skit 3: yellow hazmat hood with a visor
      <g>
        <path
          d="M -138 -120 Q -150 -310 0 -312 Q 150 -310 138 -120 Z M -64 -196 Q -64 -226 -34 -226 L 34 -226 Q 64 -226 64 -196 L 64 -152 Q 64 -122 34 -122 L -34 -122 Q -64 -122 -64 -152 Z"
          fill="#f2d14b"
          fillRule="evenodd"
        />
        <rect x={-64} y={-226} width={128} height={104} rx={30} fill={PAL.skyLight} opacity={0.18} />
        <path d="M -44 -210 L -24 -210" stroke="#ffffff" strokeWidth={5 / scale} opacity={0.8} />
      </g>
    )}
    {kit === "radar" && (
      // skit 4: a body-map radar headset
      <g>
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={9 / scale} stroke={INK} />
        <path d="M -118 -186 Q -120 -300 0 -296 Q 120 -300 118 -186" strokeWidth={5 / scale} stroke="#5c6672" />
        <rect x={-140} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
        <rect x={106} y={-210} width={34} height={58} rx={12} fill={PAL.navy} />
      </g>
    )}
    {kit === "tray" && (
      // skit 5: holds a metal tray + spoon (banging for attention)
      <g>
        <rect x={110} y={-170} width={90} height={56} rx={8} fill="#c9ced6" />
        <path d="M -150 -190 L -110 -150" strokeWidth={6 / scale} stroke="#9aa3ad" />
      </g>
    )}
    {kit === "alarm" && (
      // skit 6: a red fire-alarm pull box beside it
      <g>
        <rect x={130} y={-250} width={60} height={80} rx={8} fill="#d9534f" />
        <rect x={146} y={-226} width={28} height={20} rx={3} fill={PAL.paper} />
      </g>
    )}
    {kit === "clipboard" && (
      // skit 7: a clipboard ("THE LIST")
      <g>
        <rect x={110} y={-230} width={84} height={110} rx={8} fill={PAL.wood} />
        <rect x={120} y={-218} width={64} height={90} fill={PAL.paper} />
        <path d="M 130 -200 L 174 -200 M 130 -184 L 170 -184 M 130 -168 L 166 -168" strokeWidth={2 / scale} />
      </g>
    )}
    {kit === "phone" && (
      // skit 8: holds a big phone
      <g>
        <rect x={110} y={-250} width={60} height={110} rx={12} fill={PAL.navy} />
        <rect x={117} y={-240} width={46} height={86} rx={6} fill="#bfe3f2" />
      </g>
    )}
  </g>
);

// ---------- animals
/** A young rhesus monkey (Harlow, Ch 6), sitting; kept gentle (no cages drawn on it). Seat at (x, y). */
export const Monkey: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1; readonly hug?: boolean }> = ({ x, y, s = 1, facing = 1, hug = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -40 -4 Q -60 -10 -70 -40" fill="none" stroke="#8a6a4a" strokeWidth={8 / s} />
    <path d="M -44 0 Q -56 -110 0 -124 Q 50 -116 44 0 Z" fill="#b08a62" />
    {hug ? (
      // arms wrapped around its own knees/body
      <g>
        <path d="M -36 -80 Q 0 -50 36 -80" fill="none" stroke="#8a6a4a" strokeWidth={12 / s} />
        <circle cx={-8} cy={-64} r={9} fill="#e8c3a8" />
        <circle cx={10} cy={-64} r={9} fill="#e8c3a8" />
      </g>
    ) : (
      <path d="M 30 -98 L 58 -40" stroke="#8a6a4a" strokeWidth={12 / s} />
    )}
    <circle cx={0} cy={-160} r={44} fill="#b08a62" />
    <ellipse cx={6} cy={-150} rx={30} ry={28} fill="#e8c3a8" />
    <circle cx={-6} cy={-160} r={4} fill={INK} stroke="none" />
    <circle cx={18} cy={-160} r={4} fill={INK} stroke="none" />
    <path d={hug ? "M -2 -136 Q 6 -142 14 -136" : "M -2 -138 Q 6 -132 14 -138"} />
    <circle cx={-40} cy={-170} r={12} fill="#e8c3a8" />
  </g>
);
