// Cast for "Why Some People Go Quiet When They're Hurt" (Story 05, sequel to Story 04).
// The user's spec reuses Ethan (lead) and Maya, the Brain mascot and Biscuit from Story 04 (src/WhyIgnoring/lib/cast.tsx).
// New here: Young Ethan, the babies, the name-tagged scientists, a fox, an opossum and a tarantula.
// Look sheet: Stories/05 WhySomePeopleGoQuite/preview/cast-sheet.png (src/GoQuiet/castSheet.tsx).
import React from "react";
import { INK, WHITE } from "../../ExtremeWealth/lib/theme";
import { Dog } from "../../WhyIgnoring/lib/cast";
import { PAL } from "../../WhyIgnoring/lib/palette";
import { MindBrain } from "./MindBrain";
import { Hand, Toon, ToonProps } from "./Toon";

export { Dog, Hand, PAL, Toon };
export const Brain = MindBrain;
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;

// Same looks as Story 04 (sequel), drawn with Story 05's Toon (hands with fingers, real seated pose).
export const Maya: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.coral} hair="long" hairColor="#3b2a20" clip={PAL.mustard} earrings={PAL.mustard} {...p} />
);
export const Ethan: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.blue} trousers={PAL.navy} hair="short" hairColor="#5a4030" {...p} />
);
const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------- scientists (real people: plain figures + a name tag drawn by the scene) ----------
// Older male researcher: lab coat over a sage shirt, grey hair, glasses (Gottman, van der Kolk, Porges).
export const DrOld: React.FC<Look> = (p) => (
  <Toon body="shirt" labcoat color={PAL.sage} trousers="#5c6672" hair="short" hairColor="#b3b3b3" glasses {...p} />
);
// Younger male researcher: mustard shirt, dark hair, beard (Levenson, Rauch, Gross, Lieberman, Sroufe).
export const DrYoung: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.mustard} trousers={PAL.navy} hair="short" hairColor="#3a2a1e" beard {...p} />
);
// Female researcher: lab coat over a teal dress, bun (Butler, Kircanski, technician).
export const DrWoman: React.FC<Look> = (p) => (
  <Toon body="dress" labcoat color={PAL.teal} hair="bun" hairColor="#6b3e22" glasses {...p} />
);
// Volunteers in the studies.
export const VolunteerA: React.FC<Look> = (p) => (
  <Toon body="shirt" color={PAL.orange} trousers="#5a4e7a" hair="short" hairColor="#2b1d14" {...p} />
);
export const VolunteerB: React.FC<Look> = (p) => (
  <Toon body="dress" color={PAL.lavender} hair="lowpony" hairColor="#8a5a2b" earrings={PAL.plum} {...p} />
);
// The adults of the childhood flashback (dark, faceless silhouettes).
export const Shadow: React.FC<Look & { readonly woman?: boolean }> = ({ woman = false, ...p }) =>
  woman ? (
    <Toon body="dress" color="#5d5470" hair="bun" hairColor="#3a3346" shoes="#3a3346" expression="neutral" {...p} />
  ) : (
    <Toon body="shirt" color="#4f5a6e" trousers="#3a3346" shoes="#3a3346" hair="short" hairColor="#3a3346" expression="angry" {...p} />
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

// ---------- Young Ethan (about 8): child proportions, striped tee, shorts, Ethan's hair ----------
export const YoungEthan: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly expression?: "happy" | "sad" | "worried" | "neutral" | "crying";
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly facing?: 1 | -1;
  /** Item held up in the right hand (origin = the hand). */
  readonly rightItem?: React.ReactNode;
  readonly opacity?: number;
}> = ({ x, y, scale = 1, expression = "neutral", leftArm = 15, rightArm = 15, facing = 1, rightItem, opacity = 1 }) => {
  if (scale < 0.01 || opacity <= 0) return null;
  const sw = 2.2 / scale;
  const arm = (side: 1 | -1, ang: number) => {
    const a = (Math.max(ang, 5) * Math.PI) / 180;
    const sx = side * 44;
    const sy = -206;
    return { d: `M ${sx} ${sy} L ${sx + side * Math.sin(a) * 82} ${sy + Math.cos(a) * 82}`, sx, sy, hx: sx + side * Math.sin(a) * 82, hy: sy + Math.cos(a) * 82 };
  };
  const arms = [arm(-1, leftArm), arm(1, rightArm)];
  const mouth =
    expression === "happy" ? "M -12 -268 Q 0 -256 12 -268" : expression === "neutral" ? "M -8 -264 L 8 -264" : "M -11 -258 Q 0 -268 11 -258";
  const brow = expression === "sad" || expression === "worried" || expression === "crying" ? -5 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`} {...O} strokeWidth={sw} fill="none" opacity={opacity}>
      {/* legs + shoes */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * 16} -110 L ${s * 18} -12`} strokeWidth={9 + 2 * sw} />
          <path d={`M ${s * 16} -110 L ${s * 18} -12`} stroke={WHITE} strokeWidth={9} />
          <ellipse cx={s * 18 + 8} cy={-4} rx={18} ry={9} fill="#c94f3d" />
        </g>
      ))}
      <path d="M -40 -150 L 40 -150 L 44 -100 L -44 -100 Z" fill="#3d6e8f" />
      {/* striped tee */}
      <path d="M -46 -222 Q 0 -232 46 -222 L 44 -146 L -44 -146 Z" fill={PAL.mustard} />
      {[-200, -180, -160].map((sy) => (
        <path key={sy} d={`M -45 ${sy} L 45 ${sy}`} stroke={PAL.coral} strokeWidth={7} />
      ))}
      <path d="M -46 -222 Q 0 -232 46 -222 L 44 -146 L -44 -146 Z" />
      {/* the held item sits behind the hand, so the fingers grip its lower edge */}
      {rightItem && <g transform={`translate(${arms[1].hx} ${arms[1].hy})`}>{rightItem}</g>}
      {arms.map((A, i) => (
        <g key={i}>
          <path d={A.d} strokeWidth={10 + 2 * sw} />
          <path d={A.d} stroke={WHITE} strokeWidth={10} />
          <Hand x={A.hx} y={A.hy} dir={(Math.atan2(A.hx - A.sx, A.hy - A.sy) * 180) / Math.PI} side={i ? 1 : -1} k={0.95} sw={sw} />
        </g>
      ))}
      {/* short sleeves over the shoulder joints: the arms come out from under them */}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 26} -227 Q ${s * 56} -229 ${s * 60} -198 Q ${s * 55} -186 ${s * 40} -191 Z`} fill={PAL.mustard} />
      ))}
      {/* neck */}
      <path d="M 0 -240 L 0 -224" strokeWidth={11 + 2 * sw} />
      <path d="M 0 -240 L 0 -222" stroke={WHITE} strokeWidth={11} />
      {/* head (bigger in proportion: a child) */}
      <circle cx={0} cy={-285} r={50} fill={WHITE} />
      <path d="M -50 -292 Q -46 -342 0 -338 Q 46 -342 52 -296 Q 30 -318 4 -312 Q -24 -320 -50 -292 Z" fill="#5a4030" />
      <circle cx={-16} cy={-284} r={4.5} fill={INK} stroke="none" />
      <circle cx={16} cy={-284} r={4.5} fill={INK} stroke="none" />
      <path d={`M -26 -298 L -8 ${-298 + brow} M 26 -298 L 8 ${-298 + brow}`} strokeWidth={2 / scale} />
      <path d={mouth} />
      {expression === "crying" && <path d="M -18 -276 q -6 14 0 22 q 6 -8 0 -22 z" fill={PAL.sky} strokeWidth={1.4 / scale} />}
    </g>
  );
};

// ---------- Baby (sitting on the floor, onesie) for the 1977 study ----------
export const Baby: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly color?: string;
  readonly crying?: boolean;
  readonly look?: -1 | 0 | 1;
}> = ({ x, y, scale = 1, color = PAL.sky, crying = false, look = 0 }) => {
  const sw = 2.2 / scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={sw}>
      <ellipse cx={0} cy={-60} rx={56} ry={62} fill={color} />
      <ellipse cx={-38} cy={-8} rx={30} ry={14} fill={color} />
      <ellipse cx={38} cy={-8} rx={30} ry={14} fill={color} />
      {[-1, 1].map((s) => {
        const [ax, ay, bx, by] = crying ? [s * 40, -90, s * 74, -144] : [s * 44, -80, s * 68, -44];
        return (
          <g key={s}>
            <path d={`M ${ax} ${ay} L ${bx} ${by}`} strokeWidth={10 + 2 * sw} stroke={INK} />
            <path d={`M ${ax} ${ay} L ${bx} ${by}`} strokeWidth={10} stroke={WHITE} />
            <Hand x={bx} y={by} dir={(Math.atan2(bx - ax, by - ay) * 180) / Math.PI} side={s as 1 | -1} k={0.75} sw={sw} />
          </g>
        );
      })}
      <circle cx={0} cy={-160} r={46} fill={WHITE} />
      <path d="M -6 -206 q 10 -14 18 -4" fill="none" />
      {crying ? (
        <>
          <path d="M -24 -164 L -10 -160 M 24 -164 L 10 -160" />
          <ellipse cx={0} cy={-138} rx={12} ry={9} fill={INK} stroke="none" />
          <path d="M -20 -156 q -6 14 0 22 q 6 -8 0 -22 z M 20 -156 q -6 14 0 22 q 6 -8 0 -22 z" fill={PAL.sky} strokeWidth={1.4 / scale} />
        </>
      ) : (
        <>
          <circle cx={-15 + look * 8} cy={-162} r={4.5} fill={INK} stroke="none" />
          <circle cx={15 + look * 8} cy={-162} r={4.5} fill={INK} stroke="none" />
          <path d={`M ${-8 + look * 6} -140 L ${8 + look * 6} -140`} />
        </>
      )}
    </g>
  );
};

// ---------- animals for the freeze section ----------
// Fox, feet at (x, y), faces left by default.
export const Fox: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly facing?: 1 | -1; readonly sniff?: number }> = ({ x, y, scale = 1, facing = -1, sniff = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale * -facing} ${scale})`} {...O} strokeWidth={2.2 / scale}>
    <path d="M 60 -60 Q 150 -90 160 -20 Q 120 -40 70 -40 Z" fill={PAL.orange} />
    <path d="M 150 -40 Q 162 -26 160 -20 Q 148 -26 140 -34 Z" fill={WHITE} />
    {[-40, -15, 30, 55].map((lx) => (
      <rect key={lx} x={lx - 7} y={-40} width={14} height={40} rx={7} fill="#c96a2c" />
    ))}
    <ellipse cx={10} cy={-58} rx={70} ry={28} fill={PAL.orange} />
    <g transform={`translate(-62 ${-82 + sniff * 30}) rotate(${sniff * 25})`}>
      <path d="M -10 -30 L 4 -62 L 18 -26 Z M 22 -28 L 40 -58 L 46 -20 Z" fill={PAL.orange} />
      <path d="M 30 -10 Q 0 -44 -30 -10 L -64 4 Q -30 26 30 14 Z" fill={PAL.orange} />
      <path d="M -40 2 L -64 4 Q -40 18 -10 14 Z" fill={WHITE} />
      <circle cx={-64} cy={4} r={6} fill={INK} stroke="none" />
      <circle cx={-6} cy={-8} r={4} fill={INK} stroke="none" />
    </g>
  </g>
);

// Opossum: standing, or `dead` (on its back, X eyes, tongue out). Feet at (x, y).
export const Opossum: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number; readonly dead?: number; readonly peek?: boolean }> = ({ x, y, scale = 1, dead = 0, peek = false }) => {
  const sw = 2.2 / scale;
  const d = dead > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={sw}>
      <g transform={d ? "translate(0 -82) scale(1 -1)" : ""}>
        <path d="M 60 -40 Q 120 -40 130 -90" fill="none" stroke="#e8b4b8" strokeWidth={8} />
        {[-36, -12, 24, 46].map((lx) => (
          <rect key={lx} x={lx - 6} y={-30} width={12} height={30} rx={6} fill="#6d6875" />
        ))}
        <ellipse cx={8} cy={-50} rx={64} ry={32} fill="#b8b3be" />
        <ellipse cx={-62} cy={-58} rx={30} ry={24} fill={WHITE} />
        <path d="M -86 -56 L -112 -46 L -84 -44 Z" fill={WHITE} />
        <circle cx={-112} cy={-46} r={5} fill="#e8b4b8" />
        <circle cx={-52} cy={-80} r={11} fill="#3a3346" />
      </g>
      {d ? (
        <>
          {peek ? (
            <circle cx={-66} cy={-18} r={4.5} fill={INK} stroke="none" />
          ) : (
            <path d="M -73 -25 L -59 -11 M -59 -25 L -73 -11" />
          )}
          <path d="M -104 -30 q -6 16 4 20 q 8 -4 4 -20" fill="#e86f8a" strokeWidth={1.6 / scale} />
        </>
      ) : (
        <circle cx={-66} cy={-64} r={4.5} fill={INK} stroke="none" />
      )}
    </g>
  );
};

// A friendly cartoon tarantula (fuzzy, round eyes). Centre at (x, y).
export const Tarantula: React.FC<{ readonly x: number; readonly y: number; readonly scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} {...O} strokeWidth={2.2 / scale}>
    {[-1, 1].map((s) =>
      [0, 1, 2, 3].map((i) => (
        <path key={`${s}${i}`} d={`M ${s * 20} ${-10 + i * 8} Q ${s * (60 + i * 6)} ${-50 + i * 14} ${s * (80 + i * 8)} ${10 + i * 6}`} fill="none" strokeWidth={7} stroke="#5b4636" />
      )),
    )}
    <ellipse cx={0} cy={18} rx={34} ry={30} fill="#7a5c45" />
    <circle cx={0} cy={-18} r={26} fill="#8d6b52" />
    <circle cx={-9} cy={-22} r={6} fill={WHITE} />
    <circle cx={9} cy={-22} r={6} fill={WHITE} />
    <circle cx={-9} cy={-21} r={3} fill={INK} stroke="none" />
    <circle cx={9} cy={-21} r={3} fill={INK} stroke="none" />
  </g>
);
