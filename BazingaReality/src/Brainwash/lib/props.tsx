// Story 07 props: the wire board (the story's "Wire" picture), meters, Little Albert's test objects, a speech bubble,
// and a projector frame for the 1920 film clip. Thin ink outlines, core PAL colours, text with stroke="none".
import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { GOLD, Txt } from "./ui";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Two sockets on a dark board with a wire between them. `p` 0–1 = how far the wire is soldered; `fade` greys it out;
 *  `spark` 0–1 = sparks at the joint. Centre at (x, y). */
export const WireBoard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly from: string;
  readonly to: string;
  readonly p?: number;
  readonly fade?: number;
  readonly spark?: number;
  readonly title?: string;
  readonly color?: string;
  readonly s?: number;
}> = ({ x, y, from, to, p = 1, fade = 0, spark = 0, title, color = "#c87533", s = 1 }) => {
  const frame = useCurrentFrame();
  const x0 = -230;
  const x1 = 230;
  const xe = x0 + (x1 - x0) * p;
  const wire = `M ${x0} 0 C ${x0 + 120} -90 ${Math.min(xe, x1) - 120} 90 ${xe} 0`;
  const col = fade > 0 ? `rgba(160,160,170,${0.4 + 0.6 * fade})` : color;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-380} y={-150} width={760} height={300} rx={26} fill="#2d2f45" {...O} />
      {title && <Txt x={0} y={-108} t={title} size={30} color={PAL.mustard} />}
      {[
        [x0, from],
        [x1, to],
      ].map(([sx, label]) => (
        <g key={label as string}>
          <circle cx={sx as number} cy={0} r={34} fill="#9aa3ad" {...O} />
          <circle cx={sx as number} cy={0} r={14} fill="#3d405b" {...O} />
          <rect x={(sx as number) - 120} y={52} width={240} height={52} rx={12} fill={PAL.paper} {...O} />
          <Txt x={sx as number} y={88} t={label as string} size={(label as string).length > 12 ? 22 : 28} />
        </g>
      ))}
      {p > 0.01 && (
        <g opacity={1 - fade * 0.6}>
          <path d={wire} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d={wire} fill="none" stroke={col} strokeWidth={9} strokeLinecap="round" />
        </g>
      )}
      {spark > 0.01 &&
        Array.from({ length: 9 }, (_, k) => {
          const a = (k / 9) * Math.PI * 2 + frame * 0.3;
          const r = 20 + 40 * spark + ((frame * 7 + k * 13) % 20);
          return <path key={k} d={`M ${xe} 0 L ${xe + Math.cos(a) * r} ${Math.sin(a) * r}`} stroke={GOLD} strokeWidth={4} opacity={spark} />;
        })}
    </g>
  );
};

/** Vertical fear meter (0 calm → 1 terror) with a face. Bottom-centre at (x, y). */
export const FearMeter: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s?: number }> = ({ x, y, v, s = 1 }) => {
  const h = 260;
  const c = v < 0.35 ? PAL.blue : v < 0.7 ? PAL.mustard : PAL.orange;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-h} width={68} height={h} rx={34} fill={PAL.paper} {...O} />
      <rect x={-24} y={-10 - (h - 20) * v} width={48} height={(h - 20) * v} rx={22} fill={c} stroke="none" />
      <rect x={-34} y={-h} width={68} height={h} rx={34} fill="none" {...O} />
      <circle cx={0} cy={-h - 44} r={36} fill={c} {...O} />
      <circle cx={-12} cy={-h - 50} r={4} fill={INK} stroke="none" />
      <circle cx={12} cy={-h - 50} r={4} fill={INK} stroke="none" />
      <path d={v < 0.5 ? `M -14 ${-h - 32} Q 0 ${-h - 22} 14 ${-h - 32}` : `M -14 ${-h - 26} Q 0 ${-h - 38} 14 ${-h - 26}`} {...O} fill="none" />
      <Txt x={0} y={30} t="FEAR" size={26} />
    </g>
  );
};

/** Semicircle gauge with a needle (0–1); past 0.8 is the red zone. Centre-bottom at (x, y). */
export const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly label?: string; readonly s?: number }> = ({ x, y, v, label, s = 1 }) => {
  const a = Math.PI * (1 - Math.min(1.08, v));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -160 0 A 160 160 0 0 1 160 0 Z" fill={PAL.paper} {...O} />
      <path d={`M ${160 * Math.cos(Math.PI * 0.2)} ${-160 * Math.sin(Math.PI * 0.2)} A 160 160 0 0 1 160 0 L 120 0 A 120 120 0 0 0 ${120 * Math.cos(Math.PI * 0.2)} ${-120 * Math.sin(Math.PI * 0.2)} Z`} fill={PAL.orange} {...O} />
      <path d={`M 0 0 L ${135 * Math.cos(a)} ${-135 * Math.sin(a)}`} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={0} r={14} fill={INK} />
      {label && <Txt x={0} y={50} t={label} size={28} />}
    </g>
  );
};

export const Rabbit: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly facing?: 1 | -1 }> = ({ x, y, s = 1, facing = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} {...O}>
    <ellipse cx={-10} cy={-40} rx={52} ry={40} fill="#fbfaf6" />
    <circle cx={-60} cy={-50} r={14} fill="#fbfaf6" />
    <circle cx={38} cy={-70} r={30} fill="#fbfaf6" />
    <path d="M 30 -96 Q 18 -160 34 -164 Q 46 -150 44 -98 Z" fill="#fbfaf6" />
    <path d="M 46 -96 Q 52 -158 68 -156 Q 74 -136 58 -94 Z" fill="#fbfaf6" />
    <path d="M 34 -100 Q 30 -140 36 -150" stroke="#e8a9a9" strokeWidth={4} />
    <circle cx={48} cy={-74} r={3.5} fill={INK} stroke="none" />
    <circle cx={66} cy={-64} r={4} fill="#e8a9a9" stroke="none" />
  </g>
);
export const Monkey: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M 30 -30 Q 80 -40 70 -100" stroke="#8a5a2b" strokeWidth={8} fill="none" />
    <ellipse cx={0} cy={-40} rx={38} ry={42} fill="#a9744f" />
    <circle cx={0} cy={-104} r={34} fill="#a9744f" />
    <circle cx={-34} cy={-108} r={12} fill="#d9a066" />
    <circle cx={34} cy={-108} r={12} fill="#d9a066" />
    <ellipse cx={0} cy={-96} rx={22} ry={18} fill="#e6c08f" />
    <circle cx={-9} cy={-108} r={3.5} fill={INK} stroke="none" />
    <circle cx={9} cy={-108} r={3.5} fill={INK} stroke="none" />
    <path d="M -8 -90 Q 0 -84 8 -90" />
  </g>
);
/** Santa Claus mask with a fluffy white beard. Centre at (x, y). */
export const SantaMask: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -50 -20 Q -60 70 0 90 Q 60 70 50 -20 Z" fill="#fbfaf6" />
    {[-40, -20, 0, 20, 40].map((bx) => (
      <circle key={bx} cx={bx} cy={50 + Math.abs(bx) * -0.4} r={18} fill="#fbfaf6" />
    ))}
    <circle cx={0} cy={-20} r={44} fill="#f2c4a4" />
    <path d="M -46 -36 Q -22 -106 42 -90 Q 22 -68 46 -36 Z" fill={PAL.coral} />
    <rect x={-50} y={-40} width={100} height={18} rx={9} fill="#fbfaf6" />
    <circle cx={42} cy={-90} r={10} fill="#fbfaf6" />
    <circle cx={-14} cy={-14} r={4} fill={INK} stroke="none" />
    <circle cx={14} cy={-14} r={4} fill={INK} stroke="none" />
    <path d="M -24 12 Q 0 2 24 12" fill="#fbfaf6" />
  </g>
);
export const Cotton: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {[
      [-20, -20, 22],
      [8, -28, 24],
      [28, -14, 18],
      [0, -8, 20],
    ].map(([cx, cy, r]) => (
      <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} fill="#fbfaf6" />
    ))}
  </g>
);
export const FurCoat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -40 -150 L 40 -150 L 70 0 L -70 0 Z" fill="#6b5a4a" />
    <path d="M -40 -150 L -80 -60 L -62 -50 L -34 -110 M 40 -150 L 80 -60 L 62 -50 L 34 -110" fill="#6b5a4a" />
    <path d="M 0 -150 L 0 0" strokeWidth={1.4} />
    <path d="M -30 -150 Q 0 -120 30 -150" fill="#8a7764" />
  </g>
);
export const Bowl: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly food?: boolean }> = ({ x, y, s = 1, food = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {food && <path d="M -44 -22 Q 0 -60 44 -22 Z" fill="#b5651d" />}
    <path d="M -60 -24 L 60 -24 Q 50 10 0 10 Q -50 10 -60 -24 Z" fill={PAL.blue} />
  </g>
);
/** Tear-off calendar page. Centre at (x, y). */
export const Calendar: React.FC<{ readonly x: number; readonly y: number; readonly top: string; readonly big: string; readonly s?: number }> = ({ x, y, top, big, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-120} width={220} height={240} rx={16} fill={PAL.paper} {...O} />
    <path d="M -110 -66 L 110 -66 L 110 -104 Q 110 -120 94 -120 L -94 -120 Q -110 -120 -110 -104 Z" fill={PAL.orange} {...O} />
    <Txt x={0} y={-82} t={top} size={28} color={PAL.paper} />
    <Txt x={0} y={52} t={big} size={big.length > 4 ? 56 : 90} />
  </g>
);
/** Speech bubble (short quoted line). Tail points to (tx, ty). */
export const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly lines: readonly string[]; readonly tx: number; readonly ty: number; readonly p?: number; readonly size?: number }> = ({
  x,
  y,
  w,
  lines,
  tx,
  ty,
  p = 1,
  size = 40,
}) => {
  if (p <= 0.01) return null;
  const h = lines.length * size * 1.25 + 44;
  return (
    <g transform={`translate(${tx} ${ty}) scale(${p}) translate(${-tx} ${-ty})`}>
      <path d={`M ${x - 30} ${y + h / 2 - 4} L ${tx} ${ty} L ${x + 30} ${y + h / 2 - 4} Z`} fill={PAL.paper} {...O} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d={`M ${x - 28} ${y + h / 2 - 2} L ${x + 28} ${y + h / 2 - 2}`} stroke={PAL.paper} strokeWidth={6} />
      {lines.map((l, i) => (
        <text key={i} x={x} y={y - h / 2 + 22 + size * 1.05 + i * size * 1.25} textAnchor="middle" fontFamily={HAND_FONT} fontSize={size} fill={INK} stroke="none">
          {l}
        </text>
      ))}
    </g>
  );
};
/** A 1920s film projected on a screen (the real Watson film, public domain). Full-frame layer. */
export const ProjectorClip: React.FC<{ readonly src: string; readonly startFrom?: number; readonly credit?: string }> = ({ src, startFrom = 0, credit }) => (
  <AbsoluteFill style={{ background: "#1d1d1f", alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 1100, height: 830, border: `14px solid ${PAL.woodDark}`, borderRadius: 12, overflow: "hidden", background: "#000", boxShadow: "0 0 80px rgba(255,240,200,0.25)" }}>
      <OffthreadVideo src={staticFile(src)} trimBefore={startFrom} muted style={{ width: "100%", height: "100%", objectFit: "contain", filter: "sepia(0.35) contrast(1.1)" }} />
    </div>
    {credit && (
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Txt x={1860} y={1040} t={credit} size={22} color={PAL.paper} anchor="end" />
      </svg>
    )}
  </AbsoluteFill>
);

// ---------- Part 2 props (Madison Avenue, the Korean War camps)
export const Microphone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M 0 0 L 0 -160" strokeWidth={8} />
    <path d="M -60 0 L 60 0" strokeWidth={10} />
    <rect x={-34} y={-250} width={68} height={100} rx={34} fill="#9aa3ad" />
    {[-225, -205, -185].map((ly) => (
      <path key={ly} d={`M -30 ${ly} L 30 ${ly}`} strokeWidth={1.6} />
    ))}
    {label && (
      <g>
        <rect x={-95} y={-148} width={190} height={40} rx={8} fill={PAL.coral} />
        <Txt x={0} y={-119} t={label} size={22} color={PAL.paper} />
      </g>
    )}
  </g>
);
export const PaperSheet: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly title?: string; readonly lines?: number; readonly color?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  title,
  lines = 5,
  color = PAL.paper,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-120} width={180} height={240} rx={6} fill={color} {...O} />
    {title && <Txt x={0} y={-82} t={title} size={title.length > 12 ? 16 : 22} />}
    {Array.from({ length: lines }, (_, i) => (
      <path key={i} d={`M -66 ${-50 + i * 30} L ${i === lines - 1 ? 20 : 66} ${-50 + i * 30}`} stroke="#9aa3ad" strokeWidth={5} strokeLinecap="round" />
    ))}
  </g>
);
export const Rifle: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    <path d="M -120 6 L 140 6" strokeWidth={10} />
    <path d="M -150 -2 L -60 -10 L -40 22 L -150 30 Z" fill={PAL.woodDark} />
    <rect x={-60} y={-4} width={150} height={20} rx={4} fill="#7d8796" />
  </g>
);
export const Cigarette: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-30} y={-5} width={60} height={10} rx={3} fill={PAL.paper} />
    <rect x={18} y={-5} width={12} height={10} rx={2} fill={PAL.orange} />
    <path d="M 34 -8 Q 44 -24 36 -40" stroke="#b8bec7" strokeWidth={2} fill="none" />
  </g>
);
export const Plum: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <circle cx={0} cy={0} r={26} fill={PAL.plum} />
    <path d="M 0 -26 Q 4 -38 12 -42" strokeWidth={3} />
    <path d="M 4 -34 Q 22 -44 28 -30 Q 14 -26 4 -34 Z" fill={PAL.sage} />
  </g>
);
export const Newspaper: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly head: string; readonly mast?: string }> = ({ x, y, s = 1, rot = 0, head, mast = "CAMP NEWS" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-170} y={-200} width={340} height={400} fill={PAL.paper} {...O} />
    <Txt x={0} y={-160} t={mast} size={30} />
    <path d="M -150 -142 L 150 -142" {...O} />
    <Txt x={0} y={-100} t={head} size={head.length > 16 ? 24 : 30} />
    {[-60, -30, 0, 30, 60, 90, 120, 150].map((ly) => (
      <path key={ly} d={`M -150 ${ly} L 150 ${ly}`} stroke="#b8bec7" strokeWidth={6} />
    ))}
  </g>
);
export const Clock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly speed?: number }> = ({ x, y, s = 1, speed = 0 }) => {
  const frame = useCurrentFrame();
  const a = frame * speed;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <circle r={60} fill={PAL.paper} />
      <path d={`M 0 0 L ${42 * Math.sin((a * Math.PI) / 180)} ${-42 * Math.cos((a * Math.PI) / 180)}`} strokeWidth={5} />
      <path d={`M 0 0 L ${28 * Math.sin((a * Math.PI) / 2160)} ${-28 * Math.cos((a * Math.PI) / 2160)}`} strokeWidth={7} />
      <circle r={5} fill={INK} />
    </g>
  );
};
/** A robot outline with a spiral eye (the "brainwashing" myth). */
export const RobotIcon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <path d="M 0 -120 L 0 -150" strokeWidth={4} />
      <circle cx={0} cy={-156} r={8} fill={PAL.coral} />
      <rect x={-70} y={-120} width={140} height={110} rx={18} fill="#c9ccd3" />
      <rect x={-60} y={0} width={120} height={120} rx={14} fill="#c9ccd3" />
      {[-30, 30].map((ex) => (
        <g key={ex} transform={`rotate(${frame * 8} ${ex} -70)`}>
          <circle cx={ex} cy={-70} r={20} fill={PAL.paper} />
          <path d={`M ${ex} -70 m -12 0 a 12 12 0 1 1 12 12 a 8 8 0 1 1 -8 -8 a 4 4 0 1 1 4 4`} fill="none" strokeWidth={2.4} />
        </g>
      ))}
      <path d="M -24 -34 L 24 -34" strokeWidth={4} />
    </g>
  );
};
/** A balance scale: "WHAT I DO" vs "WHAT I BELIEVE"; tilt -1..1. */
export const Balance: React.FC<{ readonly x: number; readonly y: number; readonly tilt: number; readonly left: string; readonly right: string; readonly s?: number }> = ({ x, y, tilt, left, right, s = 1 }) => {
  const a = tilt * 14;
  const r = (a * Math.PI) / 180;
  const lx = -220 * Math.cos(r);
  const ly = -220 * Math.sin(r);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 L 0 220 M -90 220 L 90 220" stroke={INK} strokeWidth={8} />
      <path d={`M ${lx} ${ly} L ${-lx} ${-ly}`} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={0} r={12} fill={GOLD} {...O} />
      {[
        [lx, ly, left],
        [-lx, -ly, right],
      ].map(([px, py, t]) => (
        <g key={t as string} transform={`translate(${px} ${py})`}>
          <path d="M 0 0 L -70 80 M 0 0 L 70 80" stroke={INK} strokeWidth={2.4} />
          <path d="M -90 80 L 90 80 Q 80 116 0 116 Q -80 116 -90 80 Z" fill={PAL.sand} {...O} />
          <rect x={-110} y={128} width={220} height={52} rx={12} fill={PAL.paper} {...O} />
          <Txt x={0} y={164} t={t as string} size={24} />
        </g>
      ))}
    </g>
  );
};

/** A small pack of cigarettes held in a hand (origin = the hand). */
export const CigPack: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-12)`} {...O}>
    <rect x={-16} y={-46} width={32} height={46} rx={4} fill={PAL.paper} />
    <rect x={-16} y={-34} width={32} height={12} fill={PAL.coral} />
    <rect x={-10} y={-54} width={6} height={10} rx={2} fill="#f2dfb4" />
    <rect x={-2} y={-52} width={6} height={8} rx={2} fill="#f2dfb4" />
  </g>
);
