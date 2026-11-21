// Cast for "How Brainwashing Actually Works" (Story 07).
// Ethan is the stand-in test subject in every era, so his outfit changes per chapter; his look is new for this story
// (fresh-lead rule): warm orange shirt, short black hair, clean-shaven. The pink Brain lives in his head.
// New for this story: Baby Albert, lab dogs, the white rat, a pigeon, the camp Instructor (round glasses, teacup),
// the Experimenter (grey coat), Mr Wallace (the learner), a prison guard, Mrs Keech, name-tagged scientists.
// Look sheet: Stories/07 HowBrainwashingActuallyWorks/media/images/preview/ (src/Brainwash/castSheet.tsx).
import React from "react";
import { useCurrentFrame } from "remotion";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { Hand, MindBrain, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
const INK = PAL.ink;
const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const HEAD_Y = -318;

// Draws on top of a Toon in its own body space (feet at 0,0, head centre at 0,HEAD_Y), following sitting/walking.
const OnBody: React.FC<{ readonly p: Look; readonly children: React.ReactNode }> = ({ p, children }) => {
  const s = p.scale ?? 1.5;
  const dy = (p.sitting ? 70 : 0) + (p.walkPhase !== undefined ? -Math.abs(Math.sin(p.walkPhase)) * 5 : 0);
  if ((p.opacity ?? 1) <= 0) return null;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${dy})`} {...O} strokeWidth={2.2 / s} fill="none" opacity={p.opacity ?? 1}>
      {children}
    </g>
  );
};

export type Era = "today" | "subject" | "pow" | "civilian" | "student" | "teacher" | "prisoner" | "guard" | "believer" | "night";
const ERA_LOOK: Record<Era, { color: string; trousers: string; cap?: string }> = {
  today: { color: PAL.orange, trousers: PAL.navy },
  subject: { color: "#cfe3d6", trousers: "#cfe3d6" }, // hospital/test gown
  pow: { color: "#7d8a55", trousers: "#5f6b40", cap: "#6b7746" }, // padded winter uniform + cap
  civilian: { color: "#8fa3b8", trousers: "#6f8196" }, // 1950s prison clothes
  student: { color: PAL.teal, trousers: "#5c6672" }, // 1951 college sweater
  teacher: { color: "#b9824f", trousers: "#5a4a3c" }, // 1961 cardigan
  prisoner: { color: "#ece6d6", trousers: "#ece6d6" }, // Stanford smock
  guard: { color: "#c9ae7c", trousers: "#a8905f" }, // khaki
  believer: { color: PAL.lavender, trousers: "#4a4e69" }, // 1954 living room
  night: { color: "#9aa3ad", trousers: "#3d405b" }, // grey t-shirt, 3 a.m.
};

/** Ethan (Story 07 look). `era` picks the outfit; `number` puts a smock number on (Stanford); `shades` = mirrored glasses. */
export const Ethan: React.FC<Look & { readonly era?: Era; readonly number?: string; readonly shades?: boolean; readonly helmet?: boolean }> = ({
  era = "today",
  number,
  shades,
  helmet,
  ...p
}) => {
  const look = ERA_LOOK[era];
  return (
    <>
      <Toon body="shirt" color={look.color} trousers={look.trousers} cap={look.cap} hair="short" hairColor="#1f1a17" {...p} />
      {(number || shades || helmet) && (
        <OnBody p={p}>
          {number && (
            <g>
              <rect x={-26} y={-232} width={52} height={30} rx={4} fill={PAL.paper} />
              <text x={0} y={-209} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={INK} stroke="none">
                {number}
              </text>
            </g>
          )}
          {shades && <MirrorShades />}
          {helmet && <SpeakerHelmet />}
        </OnBody>
      )}
    </>
  );
};

// Mirrored aviator sunglasses (Stanford guards). Head-space drawing.
export const MirrorShades: React.FC = () => (
  <g>
    <path d={`M -36 ${HEAD_Y - 6} L 36 ${HEAD_Y - 6}`} />
    {[-1, 1].map((s) => (
      <g key={s}>
        <path d={`M ${s * 4} ${HEAD_Y - 6} L ${s * 34} ${HEAD_Y - 6} Q ${s * 36} ${HEAD_Y + 14} ${s * 22} ${HEAD_Y + 16} Q ${s * 6} ${HEAD_Y + 14} ${s * 4} ${HEAD_Y - 6} Z`} fill="#9fb8c8" />
        <path d={`M ${s * 10} ${HEAD_Y - 2} L ${s * 26} ${HEAD_Y + 8}`} stroke={PAL.paper} strokeWidth={3} />
      </g>
    ))}
  </g>
);

// Football helmet with two built-in speakers (psychic driving). Head-space drawing.
export const SpeakerHelmet: React.FC = () => (
  <g>
    <path d={`M -50 ${HEAD_Y + 6} Q -54 ${HEAD_Y - 58} 0 ${HEAD_Y - 60} Q 54 ${HEAD_Y - 58} 50 ${HEAD_Y + 6} L 38 ${HEAD_Y + 8} Q 36 ${HEAD_Y - 30} 0 ${HEAD_Y - 32} Q -36 ${HEAD_Y - 30} -38 ${HEAD_Y + 8} Z`} fill={PAL.coral} />
    <path d={`M 0 ${HEAD_Y - 60} L 0 ${HEAD_Y - 32}`} stroke={PAL.paper} strokeWidth={6} />
    {[-1, 1].map((s) => (
      <g key={s}>
        <circle cx={s * 50} cy={HEAD_Y + 4} r={14} fill={PAL.navy} />
        <circle cx={s * 50} cy={HEAD_Y + 4} r={6} fill="#5c6672" />
      </g>
    ))}
  </g>
);

// ---------- era characters ----------
// The camp Instructor (Korea, 1951): padded jacket, round glasses, calm and friendly.
export const Instructor: React.FC<Look> = (p) => (
  <Toon body="shirt" color="#5d7a8c" trousers="#3f5566" cap="#4f6b7c" hair="short" hairColor="#1a1512" glasses {...p} />
);
// The Experimenter (Yale, 1961): grey lab coat look (grey jacket over a white shirt), short hair.
export const Experimenter: React.FC<Look> = (p) => (
  <Toon body="shirt" color="#8d949c" trousers="#5c6672" hair="short" hairColor="#2b2420" {...p} />
);
// Mr Wallace, the learner (an actor): mild, middle-aged, tie.
export const Wallace: React.FC<Look> = (p) => (
  <>
    <Toon body="shirt" color="#d8c9a3" trousers="#6b5b45" hair="short" hairColor="#9a9a9a" glasses {...p} />
    <OnBody p={p}>
      <path d="M 0 -262 L -7 -250 L 0 -200 L 7 -250 Z" fill={PAL.plum} />
    </OnBody>
  </>
);
// A Stanford guard who isn't Ethan: khaki + mirrored shades.
export const Guard: React.FC<Look> = (p) => (
  <>
    <Toon body="shirt" color="#c9ae7c" trousers="#a8905f" hair="short" hairColor="#6b4a2e" {...p} />
    <OnBody p={p}>
      <MirrorShades />
    </OnBody>
  </>
);
// Mrs Keech (the name used in the 1956 book): 1954 day dress, low ponytail.
export const Keech: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.sage} hair="lowpony" hairColor="#6b4a2e" earrings={PAL.mustard} {...p} />
);
// Believers in her living room / prisoners in a group / students in Asch's row: varied ordinary adults.
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "beard">[] = [
  { body: "shirt", color: PAL.blue, trousers: PAL.navy, hair: "short", hairColor: "#5a4030" },
  { body: "dress", color: PAL.coral, hair: "bob", hairColor: "#2b1d18" },
  { body: "shirt", color: PAL.mustard, trousers: "#5c6672", hair: "short", hairColor: "#1f1a17", glasses: true },
  { body: "dress", color: PAL.plum, hair: "bun", hairColor: "#8a5a2b" },
  { body: "shirt", color: PAL.sage, trousers: "#4a4e69", hair: "none", hairColor: "#3a2a1e", beard: true },
  { body: "shirt", color: "#c08a5a", trousers: PAL.navy, hair: "short", hairColor: "#b3b3b3" },
  { body: "dress", color: PAL.teal, hair: "lowpony", hairColor: "#3b2a20" },
];
export const Person: React.FC<Look & { readonly n?: number; readonly men?: boolean; readonly uniform?: string }> = ({ n = 0, men, uniform, ...p }) => {
  const pool = men ? CROWD.filter((c) => c.body === "shirt") : CROWD;
  const c = pool[n % pool.length];
  return <Toon {...c} {...(uniform ? { color: uniform, trousers: uniform } : {})} {...p} />;
};

// ---------- scientists (real people: plain figures + a name tag drawn by the scene) ----------
export const DrOld: React.FC<Look> = (p) => (
  <Toon body="shirt" labcoat color={PAL.teal} trousers="#5c6672" hair="short" hairColor="#b3b3b3" glasses beard {...p} />
);
export const DrMid: React.FC<Look> = (p) => <Toon body="shirt" labcoat color={PAL.blue} trousers={PAL.navy} hair="short" hairColor="#3a2a1e" {...p} />;
export const DrSuit: React.FC<Look> = (p) => <Toon body="shirt" color="#4a4e69" trousers="#3d405b" hair="short" hairColor="#8a8a8a" glasses {...p} />;
export const DrWoman: React.FC<Look> = (p) => <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#6b3e22" {...p} />;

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

// ---------- non-human cast ----------
/** Baby Albert (~11 months), sitting. Feet/bottom at (x, y). `fear` 0–1 turns the smile into crying. */
export const Baby: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fear?: number; readonly reach?: number; readonly facing?: 1 | -1 }> = ({
  x,
  y,
  s = 1,
  fear = 0,
  reach = 0,
  facing = 1,
}) => {
  const frame = useCurrentFrame();
  const sob = fear > 0.5 ? Math.sin(frame / 3) * 2 : 0;
  // arm angle below the horizontal: resting 55°, reaching forward -10°
  const armA = ((55 - reach * 65) * Math.PI) / 180;
  const hand = { x: 10 + 54 * Math.cos(armA), y: -78 + 54 * Math.sin(armA) };
  return (
    <g transform={`translate(${x} ${y + sob}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
      {/* legs out in front */}
      <path d="M -30 -10 Q -10 0 40 -6 L 44 -24 Q 0 -28 -28 -30 Z" fill="#f4e6c8" />
      <circle cx={46} cy={-14} r={10} fill="#f6c9a5" />
      {/* body in a white romper */}
      <path d="M -40 -20 Q -46 -86 -6 -96 Q 34 -92 30 -20 Z" fill="#f4e6c8" />
      {/* arm (the reaching one in front) */}
      <path d={`M 10 -78 L ${hand.x} ${hand.y}`} stroke={INK} strokeWidth={14 / s + 4.4 / s} />
      <path d={`M 10 -78 L ${hand.x} ${hand.y}`} stroke="#f6c9a5" strokeWidth={14 / s} />
      <circle cx={hand.x} cy={hand.y} r={9} fill="#f6c9a5" />
      {/* head */}
      <circle cx={-4} cy={-128} r={38} fill="#f6c9a5" />
      <path d="M -30 -150 Q -6 -176 22 -152" stroke="#8a5a2b" strokeWidth={4 / s} />
      <circle cx={6} cy={-132} r={3.5} fill={INK} stroke="none" />
      <circle cx={-16} cy={-132} r={3.5} fill={INK} stroke="none" />
      {fear < 0.5 ? (
        <path d="M -14 -112 Q -4 -102 8 -112" />
      ) : (
        <>
          <ellipse cx={-4} cy={-108} rx={9} ry={7} fill="#7a2e2e" />
          <path d="M 10 -126 L 14 -112 M -20 -126 L -24 -112" stroke={PAL.sky} strokeWidth={3 / s} />
        </>
      )}
    </g>
  );
};

/** White lab rat. Centre-bottom at (x, y). */
export const Rat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -40 -6 Q -80 -4 -96 -22" stroke="#e8a9a9" strokeWidth={4 / s} />
    <path d="M -44 0 Q -50 -40 -6 -44 Q 30 -46 44 -20 Q 52 -6 40 0 Z" fill="#fbfaf6" />
    <circle cx={24} cy={-40} r={9} fill="#f4d4d4" />
    <circle cx={38} cy={-22} r={3} fill={INK} stroke="none" />
    <circle cx={50} cy={-12} r={3} fill="#e8a9a9" stroke="none" />
  </g>
);

/** A friendly lab dog (Pavlov). Feet at (x, y). `drool` 0–1 grows a drop. */
export const Dog: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly drool?: number; readonly color?: string; readonly facing?: 1 | -1 }> = ({
  x,
  y,
  s = 1,
  drool = 0,
  color = "#d9a066",
  facing = 1,
}) => {
  const frame = useCurrentFrame();
  const wag = Math.sin(frame / 4) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
      <path d={`M -86 -96 Q -110 ${-130 + wag} -104 ${-150 + wag}`} stroke={color} strokeWidth={10 / s} />
      {[-70, -40, 30, 58].map((lx) => (
        <path key={lx} d={`M ${lx} -70 L ${lx} 0`} stroke={color} strokeWidth={14 / s} />
      ))}
      <path d="M -94 -70 Q -100 -128 -40 -126 L 50 -128 Q 86 -126 84 -78 Q 80 -60 50 -62 L -60 -60 Q -90 -60 -94 -70 Z" fill={color} />
      <path d="M 56 -120 Q 70 -176 112 -170 Q 150 -160 146 -126 Q 140 -106 104 -108 Q 76 -104 56 -120 Z" fill={color} />
      <path d="M 80 -168 Q 64 -150 72 -128 Q 90 -140 92 -164 Z" fill="#8a5a2b" />
      <circle cx={146} cy={-130} r={7} fill={INK} stroke="none" />
      <circle cx={112} cy={-146} r={4} fill={INK} stroke="none" />
      {drool > 0 && <path d={`M 136 -112 Q 132 ${-112 + 30 * drool} 138 ${-104 + 34 * drool} Q 144 ${-112 + 30 * drool} 140 -112 Z`} fill={PAL.skyLight} />}
    </g>
  );
};

/** Pigeon (Skinner). Feet at (x, y). `peck` 0–1 dips the head. */
export const Pigeon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly peck?: number; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, peck = 0, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O} strokeWidth={2.2 / s}>
    <path d="M -8 0 L -8 -24 M 10 0 L 10 -24" stroke="#d86a5a" strokeWidth={4 / s} />
    <path d="M -60 -50 Q -40 -90 10 -80 Q 46 -70 40 -40 Q 30 -18 -10 -22 Q -50 -24 -60 -50 Z" fill="#a9b4c2" />
    <path d="M -60 -50 L -90 -40 L -64 -34 Z" fill="#7d8796" />
    <path d="M -30 -66 Q 0 -74 20 -52" stroke="#7d8796" />
    <g transform={`rotate(${peck * 40} 30 -70)`}>
      <path d="M 24 -74 Q 26 -112 52 -110 Q 70 -106 66 -84 Q 60 -68 40 -70 Z" fill="#8fa0b4" />
      <path d="M 30 -80 Q 44 -70 60 -82" stroke="#5aa58a" strokeWidth={5 / s} />
      <circle cx={56} cy={-98} r={3.5} fill={INK} stroke="none" />
      <path d="M 66 -96 L 80 -92 L 66 -88 Z" fill="#e9c46a" />
    </g>
  </g>
);

/** Where a Toon's hand is (feet at x, y; side 1 = right arm; angle in degrees from straight down), e.g. to put a prop in it. */
export const toonHandAt = (x: number, y: number, scale: number, side: 1 | -1, angle: number, dress = false) => {
  const a = (Math.max(angle, dress ? 10 : 8) * Math.PI) / 180;
  const sx = side * (dress ? 26 : 34);
  return { x: x + scale * (sx + side * Math.sin(a) * 112), y: y + scale * (-252 + Math.cos(a) * 112) };
};
