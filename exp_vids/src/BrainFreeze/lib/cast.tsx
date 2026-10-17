// Cast for "Why Your Brain Freezes When Someone Compliments You" (Story 06).
// The user's spec names Ethan (the channel's recurring lead from Stories 04–05) and the pink Brain mascot; both keep
// their looks. New for this story: Rachel (Ethan's boss), Sam (his friend), coworkers Sarah + Mike, Young Ethan (age ~9),
// the name-tagged scientists, a tribe of Stone-Age figures, a parent and a friendly dog.
// Look sheet: Stories/06 WhyBrainFreezes/media/images/preview/ (src/BrainFreeze/castSheet.tsx).
import React from "react";
import { INK, WHITE } from "../../ExtremeWealth/lib/theme";
import { Hand, MindBrain, PAL, Toon, ToonProps } from "../../core";

export { Hand, PAL, Toon };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// Ethan: same look as Stories 04–05 (blue shirt, short brown hair) + an office lanyard badge for this story.
export const Ethan: React.FC<Look & { readonly badge?: boolean }> = ({ badge = true, ...p }) => {
  const s = p.scale ?? 1.5;
  const showBadge = badge && !p.crossedArms && !p.hold && (p.opacity ?? 1) > 0;
  const dy = (p.sitting ? 70 : 0) + (p.walkPhase !== undefined ? -Math.abs(Math.sin(p.walkPhase)) * 5 : 0);
  return (
    <>
      <Toon body="shirt" color={PAL.blue} trousers={PAL.navy} hair="short" hairColor="#5a4030" {...p} />
      {showBadge && (
        <g transform={`translate(${p.x} ${p.y}) scale(${s}) translate(0 ${dy})`} {...O} strokeWidth={1.6 / s} opacity={p.opacity ?? 1}>
          <path d="M -14 -262 L -2 -222 M 14 -262 L 2 -222" stroke={PAL.coral} strokeWidth={4 / s + 2} />
          <rect x={-14} y={-224} width={28} height={36} rx={4} fill={PAL.paper} />
          <rect x={-9} y={-218} width={18} height={10} rx={2} fill={PAL.coral} strokeWidth={1 / s} />
          <path d="M -8 -201 L 8 -201 M -8 -195 L 4 -195" strokeWidth={1.4 / s} />
        </g>
      )}
    </>
  );
};

// Rachel, Ethan's boss: plum fitted dress, dark bob, gold studs. Warm and direct.
export const Rachel: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.plum} hair="bob" hairColor="#2b1d18" earrings={PAL.mustard} shoes="#3d2b4a" {...p} />
);
// Sam, Ethan's friend: sage shirt, black hair, round glasses.
export const Sam: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.sage} trousers="#4a4e69" hair="short" hairColor="#1f1a17" glasses {...p} />
);
// Coworkers.
export const Sarah: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.orange} hair="lowpony" hairColor="#8a5a2b" earrings={PAL.teal} {...p} />
);
export const Mike: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.mustard} trousers="#5c6672" hair="none" hairColor="#3a2a1e" beard {...p} />
);

// ---------- scientists (real people: plain figures + a name tag drawn by the scene) ----------
// Older male researcher: lab coat over a teal shirt, grey hair, glasses (Swann).
export const DrOld: React.FC<Look> = (p) => (
  <Toon body="shirt" labcoat color={PAL.teal} trousers="#5c6672" hair="short" hairColor="#b3b3b3" glasses {...p} />
);
// Female researcher: lab coat over a coral dress, bun (Wood).
export const DrWoman: React.FC<Look> = (p) => (
  <Toon body="dress" labcoat color={PAL.coral} hair="bun" hairColor="#6b3e22" glasses {...p} />
);
// Younger male researcher: lavender shirt, dark hair, beard (Brummelman).
export const DrYoung: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.lavender} trousers={PAL.navy} hair="short" hairColor="#3a2a1e" beard {...p} />
);
// The parent in Young Ethan's flashback.
export const Parent: React.FC<Look> = (p) => (
  <Toon body="shirt" color="#c9a227" trousers="#5a4e7a" hair="short" hairColor="#4a3628" {...p} />
);
// Stone-Age group members (hide tops + trousers; men read as men).
export const TribeMan: React.FC<Look & { readonly tone?: number }> = ({ tone = 0, ...p }) => (
  <Toon body="hide" color={["#b07d4f", "#9c6b45", "#c08a5a"][tone % 3]} trousers="#6b4b33" hair="short" hairColor={["#2b1d14", "#3b2a20", "#4a3628"][tone % 3]} beard={tone % 2 === 0} {...p} />
);
export const TribeWoman: React.FC<Look & { readonly tone?: number }> = ({ tone = 0, ...p }) => (
  <Toon body="tunic" color={["#c08a5a", "#a87850"][tone % 2]} hair="long" hairColor={["#2b1d14", "#5a3a22"][tone % 2]} {...p} />
);

// Name tag on a small paper card (centre at x, y).
export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly font: string; readonly w?: number }> = ({ x, y, name, font, w }) => {
  const width = w ?? Math.max(160, name.length * 19 + 40);
  return (
    <g>
      <rect x={x - width / 2} y={y - 26} width={width} height={52} rx={12} fill={PAL.paper} stroke={INK} strokeWidth={2.2} />
      <text x={x} y={y + 11} textAnchor="middle" fontFamily={font} fontSize={30} fill={PAL.navy} stroke="none">
        {name}
      </text>
    </g>
  );
};

// ---------- Young Ethan (about 9): child proportions, striped tee, shorts, Ethan's hair ----------
export const YoungEthan: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly expression?: "happy" | "sad" | "worried" | "neutral";
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly facing?: 1 | -1;
  readonly walkPhase?: number;
  /** Item held up in the right hand (origin = the hand). */
  readonly rightItem?: React.ReactNode;
  readonly opacity?: number;
}> = ({ x, y, scale = 1, expression = "neutral", leftArm = 15, rightArm = 15, facing = 1, walkPhase, rightItem, opacity = 1 }) => {
  if (scale < 0.01 || opacity <= 0) return null;
  const sw = 2.2 / scale;
  const swing = walkPhase !== undefined ? Math.sin(walkPhase) : 0;
  const arm = (side: 1 | -1, ang: number) => {
    const a = ((Math.max(ang, 5) + side * swing * 14) * Math.PI) / 180;
    const sx = side * 44;
    const sy = -206;
    return { d: `M ${sx} ${sy} L ${sx + side * Math.sin(a) * 82} ${sy + Math.cos(a) * 82}`, sx, sy, hx: sx + side * Math.sin(a) * 82, hy: sy + Math.cos(a) * 82 };
  };
  const arms = [arm(-1, leftArm), arm(1, rightArm)];
  const mouth =
    expression === "happy" ? "M -12 -268 Q 0 -256 12 -268" : expression === "neutral" ? "M -8 -264 L 8 -264" : "M -11 -258 Q 0 -268 11 -258";
  const brow = expression === "sad" || expression === "worried" ? -5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} {...O} strokeWidth={sw} fill="none" opacity={opacity}>
      {[-1, 1].map((s, i) => {
        const fx = s * 18 + Math.sin((i ? -1 : 1) * swing * 0.35) * 90;
        return (
          <g key={s}>
            <path d={`M ${s * 16} -110 L ${fx} -12`} strokeWidth={9 + 2 * sw} />
            <path d={`M ${s * 16} -110 L ${fx} -12`} stroke={WHITE} strokeWidth={9} />
            <ellipse cx={fx + 8} cy={-4} rx={18} ry={9} fill="#c94f3d" />
          </g>
        );
      })}
      <path d="M -40 -150 L 40 -150 L 44 -100 L -44 -100 Z" fill="#3d6e8f" />
      <path d="M -46 -222 Q 0 -232 46 -222 L 44 -146 L -44 -146 Z" fill={PAL.sky} />
      {[-200, -180, -160].map((sy) => (
        <path key={sy} d={`M -45 ${sy} L 45 ${sy}`} stroke={PAL.blue} strokeWidth={7} />
      ))}
      <path d="M -46 -222 Q 0 -232 46 -222 L 44 -146 L -44 -146 Z" />
      {rightItem && <g transform={`translate(${arms[1].hx} ${arms[1].hy})`}>{rightItem}</g>}
      {arms.map((A, i) => (
        <g key={i}>
          <path d={A.d} strokeWidth={10 + 2 * sw} />
          <path d={A.d} stroke={WHITE} strokeWidth={10} />
          <Hand x={A.hx} y={A.hy} dir={(Math.atan2(A.hx - A.sx, A.hy - A.sy) * 180) / Math.PI} side={i ? 1 : -1} k={0.95} sw={sw} />
        </g>
      ))}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 26} -227 Q ${s * 56} -229 ${s * 60} -198 Q ${s * 55} -186 ${s * 40} -191 Z`} fill={PAL.sky} />
      ))}
      <path d="M 0 -240 L 0 -224" strokeWidth={11 + 2 * sw} />
      <path d="M 0 -240 L 0 -222" stroke={WHITE} strokeWidth={11} />
      <circle cx={0} cy={-285} r={50} fill={WHITE} />
      <path d="M -50 -292 Q -46 -342 0 -338 Q 46 -342 52 -296 Q 30 -318 4 -312 Q -24 -320 -50 -292 Z" fill="#5a4030" />
      <circle cx={-16} cy={-284} r={4.5} fill={INK} stroke="none" />
      <circle cx={16} cy={-284} r={4.5} fill={INK} stroke="none" />
      <path d={`M -26 -298 L -8 ${-298 + brow} M 26 -298 L 8 ${-298 + brow}`} strokeWidth={2 / scale} />
      <path d={mouth} />
    </g>
  );
};

// ---------- a friendly dog (golden, floppy ears); `roll` 0→1 rolls it onto its back (appeasement) ----------
export const Pup: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly roll?: number; readonly facing?: 1 | -1; readonly wag?: number }> = ({
  x,
  y,
  scale = 1,
  roll = 0,
  facing = 1,
  wag = 0,
}) => {
  const sw = 2.2 / scale;
  const back = roll > 0.5;
  const tail = Math.sin(wag) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} {...O} strokeWidth={sw}>
      {back ? (
        <>
          {/* on its back: belly up, paws in the air, happy face */}
          <path d={`M 80 -40 Q 120 ${-60 - tail} 140 -54`} fill="none" stroke={INK} strokeWidth={14} />
          <path d={`M 80 -40 Q 120 ${-60 - tail} 140 -54`} fill="none" stroke="#e0b062" strokeWidth={10} />
          {[-40, -15, 30, 55].map((lx, i) => (
            <path key={lx} d={`M ${lx} -60 L ${lx + (i % 2 ? 6 : -6)} -104`} strokeWidth={14} stroke={INK} />
          ))}
          {[-40, -15, 30, 55].map((lx, i) => (
            <path key={`f${lx}`} d={`M ${lx} -60 L ${lx + (i % 2 ? 6 : -6)} -104`} strokeWidth={10} stroke="#e0b062" />
          ))}
          <ellipse cx={10} cy={-36} rx={78} ry={34} fill="#e0b062" />
          <ellipse cx={10} cy={-46} rx={46} ry={16} fill="#f6e3bd" strokeWidth={sw * 0.7} />
          <circle cx={-82} cy={-30} r={34} fill="#e0b062" />
          <path d="M -98 -6 Q -122 10 -112 30 Q -96 22 -90 0 Z" fill="#b9863f" />
          <path d="M -100 -40 Q -104 -50 -96 -50" fill="none" />
          <path d="M -76 -40 Q -80 -50 -72 -50" fill="none" />
          <path d="M -98 -18 Q -86 -6 -72 -18" fill="none" />
          <path d="M -90 -12 q 4 12 10 4" fill="#e86f8a" strokeWidth={sw * 0.7} />
        </>
      ) : (
        <>
          <path d={`M 70 -70 Q 110 ${-110 - tail} 120 -100`} fill="none" stroke={INK} strokeWidth={14} />
          <path d={`M 70 -70 Q 110 ${-110 - tail} 120 -100`} fill="none" stroke="#e0b062" strokeWidth={10} />
          {[-40, -15, 30, 55].map((lx) => (
            <rect key={lx} x={lx - 8} y={-50} width={16} height={50} rx={8} fill="#d29f52" />
          ))}
          <ellipse cx={10} cy={-66} rx={74} ry={32} fill="#e0b062" />
          <circle cx={-70} cy={-110} r={36} fill="#e0b062" />
          <path d="M -92 -128 Q -122 -110 -110 -70 Q -94 -86 -86 -112 Z" fill="#b9863f" />
          <ellipse cx={-102} cy={-100} rx={14} ry={10} fill="#f6e3bd" strokeWidth={sw * 0.7} />
          <circle cx={-112} cy={-104} r={5} fill={INK} stroke="none" />
          <circle cx={-72} cy={-118} r={4.5} fill={INK} stroke="none" />
          <path d="M -104 -90 Q -96 -82 -86 -90" fill="none" />
        </>
      )}
    </g>
  );
};

// Where the Brain's hand is (scene coords), for props it holds. Same maths as MindBrain's arms (no walk swing).
export const brainHand = (x: number, y: number, scale: number, side: 1 | -1, angle: number) => {
  const a = (Math.max(angle, 5) * Math.PI) / 180;
  return { x: x + scale * (side * 104 + side * Math.sin(a) * 80), y: y + scale * (-170 + Math.cos(a) * 80) };
};
// Where a Toon's hand is (standing, not walking): shoulder (±34 shirt / ±26 dress, -252), arm 112.
export const toonHand = (x: number, y: number, scale: number, side: 1 | -1, angle: number, dress = false) => {
  const a = (Math.max(angle, dress ? 10 : 8) * Math.PI) / 180;
  const sx = side * (dress ? 26 : 34);
  return { x: x + scale * (sx + side * Math.sin(a) * 112), y: y + scale * (-252 + Math.cos(a) * 112) };
};
