// New props for "How To Trick Your Brain" part 1 (also reused by part 2).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Draw, HandText, Sparkle } from "../../ExtremeWealth/lib/draw";
import { Figure, FigureProps } from "../../ExtremeWealth/lib/Figure";
import { BLUE, FLOOR_Y, GOLD, GREEN, H, INK, RED, TITLE_FONT, WHITE, ramp } from "../../ExtremeWealth/lib/theme";
import { HERO_HAIR, HERO_SHIRT } from "../lib/cast";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;
const PAD = 80;

// ---------- Generic helpers ----------

// Vertical gradient wash for sets wider than one frame (x from `x0` to `x1`)
export const WideBg: React.FC<{ readonly id: string; readonly top: string; readonly bottom: string; readonly x0?: number; readonly x1: number }> = ({
  id,
  top,
  bottom,
  x0 = 0,
  x1,
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={x0 - PAD} y={-PAD} width={x1 - x0 + PAD * 2} height={H + PAD * 2} fill={`url(#${id})`} stroke="none" />
  </>
);

export const WideFloor: React.FC<{ readonly color: string; readonly stripe?: string; readonly x0?: number; readonly x1: number }> = ({ color, stripe, x0 = 0, x1 }) => (
  <g>
    <rect x={x0 - PAD} y={FLOOR_Y} width={x1 - x0 + PAD * 2} height={H - FLOOR_Y + PAD} fill={color} stroke="none" />
    {stripe && <rect x={x0 - PAD} y={FLOOR_Y + 34} width={x1 - x0 + PAD * 2} height={10} fill={stripe} stroke="none" />}
    <path d={`M ${x0 - PAD} ${FLOOR_Y} L ${x1 + PAD} ${FLOOR_Y}`} strokeWidth={6} />
  </g>
);

// "You" as a Figure, for costumes the Hero wrapper does not allow (top hat, caveman tunic)
export const HeroAs: React.FC<Omit<FigureProps, "hair" | "hairColor" | "glasses"> & { readonly shirt?: string }> = ({ shirt = HERO_SHIRT, ...p }) => (
  <Figure shirt={shirt} hair="short" hairColor={HERO_HAIR} glasses {...p} />
);

// Hand-drawn red ✗ that draws itself (centre x, y; half-size r)
export const RedX: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly progress: number; readonly width?: number }> = ({ x, y, r, progress, width = 22 }) =>
  progress <= 0 ? null : (
    <g>
      <Draw d={`M ${x - r} ${y - r} L ${x + r} ${y + r}`} progress={ramp(progress, 0, 0.5)} stroke={RED} strokeWidth={width} />
      <Draw d={`M ${x + r} ${y - r} L ${x - r} ${y + r}`} progress={ramp(progress, 0.5, 1)} stroke={RED} strokeWidth={width} />
    </g>
  );

// Green tick
export const Check: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <circle r={60} fill={GREEN} strokeWidth={6} />
      <path d="M -28 2 L -8 24 L 30 -22" stroke={WHITE} strokeWidth={14} />
    </g>
  );

// A puff of smoke that bursts at `at` and fades
export const Poof: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly at: number; readonly r?: number; readonly color?: string }> = ({
  x,
  y,
  now,
  at: t,
  r = 90,
  color = "#f1f1f1",
}) => {
  const k = ramp(now, t, t + 0.6);
  if (now < t || k >= 1) {
    return null;
  }
  return (
    <g opacity={1 - k * k}>
      {new Array(7).fill(true).map((_, i) => {
        const a = (i / 7) * Math.PI * 2;
        return <circle key={i} cx={x + Math.cos(a) * r * k} cy={y + Math.sin(a) * r * k * 0.8} r={r * (0.45 + 0.35 * k)} fill={color} strokeWidth={4} />;
      })}
    </g>
  );
};

// Sparkles around a point
export const SparkleRing: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly now: number; readonly n?: number; readonly color?: string; readonly size?: number; readonly opacity?: number }> = ({
  x,
  y,
  r,
  now,
  n = 5,
  color = GOLD,
  size = 26,
  opacity = 1,
}) =>
  opacity <= 0 ? null : (
    <g opacity={opacity}>
      {new Array(n).fill(true).map((_, i) => (
        <Sparkle key={i} x={x + Math.cos(i * 2.4 + now * 0.4) * r} y={y + Math.sin(i * 2.4 + now * 0.4) * r * 0.75} size={size} now={now} phase={i * 1.7} color={color} />
      ))}
    </g>
  );

// ---------- Office ----------

// A towering, slightly wobbly stack of paper. Bottom centre at (x, y); `sheets` can grow over time.
export const TaskTower: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly sheets: number; readonly sway?: number }> = ({ x, y, s = 1, sheets, sway = 0 }) => {
  const n = Math.max(0, Math.floor(sheets));
  return (
    <g transform={at(x, y, s)}>
      {new Array(n).fill(true).map((_, i) => {
        const off = Math.sin(i * 1.7) * 10 + sway * i * 0.6;
        return <rect key={i} x={-110 + off} y={-28 - i * 26} width={220} height={26} rx={4} fill={i % 3 === 0 ? "#fffdf4" : WHITE} strokeWidth={5} />;
      })}
    </g>
  );
};

// A big phone screen showing an old classmate's profile
export const ProfileCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly hearts?: number }> = ({ x, y, s, hearts = 0 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-170} y={-280} width={340} height={560} rx={40} fill="#2b2b2b" strokeWidth={7} />
      <rect x={-148} y={-250} width={296} height={500} rx={20} fill="#fdf6ec" strokeWidth={4} />
      <rect x={-148} y={-250} width={296} height={110} rx={20} fill="#9ed8ff" stroke="none" />
      {/* avatar: a kid with a bowl cut */}
      <circle cx={0} cy={-140} r={62} fill={WHITE} strokeWidth={6} />
      <path d="M -62 -150 Q -60 -214 0 -214 Q 60 -214 62 -150 L 40 -150 L 30 -170 L -36 -168 L -44 -150 Z" fill="#c8862f" strokeWidth={5} />
      <circle cx={-20} cy={-136} r={6} fill={INK} stroke="none" />
      <circle cx={20} cy={-136} r={6} fill={INK} stroke="none" />
      <path d="M -24 -112 Q 0 -94 24 -112" strokeWidth={5} />
      <text x={0} y={-30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={50} fill={INK} stroke="none">
        BOBBY
      </text>
      <HandText x={0} y={20} text="3rd grade" size={40} color={BLUE} />
      {[-90, 0, 90].map((tx, i) => (
        <rect key={tx} x={tx - 40} y={70} width={80} height={80} rx={10} fill={["#ffd166", "#7bd389", "#ff8fb1"][i]} strokeWidth={4} />
      ))}
      {[-90, 0, 90].map((tx) => (
        <rect key={`b${tx}`} x={tx - 40} y={164} width={80} height={60} rx={10} fill="#c9b8ff" strokeWidth={4} />
      ))}
      {hearts > 0 && (
        <g transform={`translate(110 -40) scale(${hearts})`}>
          <path d="M 0 14 C -36 -10 -22 -38 0 -20 C 22 -38 36 -10 0 14 Z" fill={RED} strokeWidth={4} />
        </g>
      )}
    </g>
  );

// Tally marks on a sticky note (groups of five)
export const Tally: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly count: number }> = ({ x, y, s = 1, count }) => (
  <g transform={`${at(x, y, s)} rotate(3)`}>
    <rect x={-170} y={-100} width={340} height={200} rx={6} fill="#fff27a" strokeWidth={6} />
    {new Array(Math.min(10, Math.floor(count))).fill(true).map((_, i) => {
      const group = Math.floor(i / 5);
      const k = i % 5;
      const gx = -130 + group * 150;
      return k < 4 ? (
        <path key={i} d={`M ${gx + k * 26} -55 L ${gx + k * 26 + 4} 55`} strokeWidth={9} />
      ) : (
        <path key={i} d={`M ${gx - 14} 40 L ${gx + 92} -40`} strokeWidth={9} stroke={RED} />
      );
    })}
  </g>
);

// ---------- Not lazy ----------

// A golden "GET OUT OF JAIL FREE" card
export const JailCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot?: number; readonly flip?: number }> = ({ x, y, s, rot = -6, flip = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * Math.max(0.02, flip)} ${s})`}>
      <rect x={-250} y={-150} width={500} height={300} rx={24} fill={GOLD} strokeWidth={8} />
      <rect x={-226} y={-126} width={452} height={252} rx={14} fill="#ffe066" strokeWidth={4} />
      <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none">
        GET OUT OF
      </text>
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={68} fill={RED} stroke="none">
        JAIL FREE
      </text>
      {/* little key */}
      <g transform="translate(0 82)">
        <circle cx={-50} cy={0} r={18} fill={WHITE} strokeWidth={5} />
        <path d="M -32 0 L 50 0 M 30 0 L 30 16 M 46 0 L 46 14" strokeWidth={6} />
      </g>
    </g>
  );

// A shield with a heart-beat cross ("survival instinct")
export const Shield: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M 0 -170 Q 90 -120 150 -130 Q 160 40 0 170 Q -160 40 -150 -130 Q -90 -120 0 -170 Z" fill="#4dabf7" strokeWidth={8} />
      <path d="M 0 -130 Q 66 -96 112 -100 Q 116 24 0 126 Z" fill="#74c0fc" stroke="none" />
      <path d="M -26 -60 L 26 -60 L 26 -16 L 70 -16 L 70 36 L 26 36 L 26 80 L -26 80 L -26 36 L -70 36 L -70 -16 L -26 -16 Z" fill={WHITE} strokeWidth={6} />
    </g>
  );

// Spiky purple monster ("HARD THINGS"). Feet at (x, y). `stomp` 0..1 lifts a foot.
export const HardThings: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly walkPhase?: number; readonly roar?: number }> = ({
  x,
  y,
  s = 1,
  now,
  walkPhase,
  roar = 0,
}) => {
  const n = 14;
  const pts = new Array(n * 2)
    .fill(true)
    .map((_, i) => {
      const a = (i / (n * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? 230 + Math.sin(now * 3 + i) * 6 : 170;
      return `${Math.cos(a) * r} ${-260 + Math.sin(a) * r * 0.95}`;
    })
    .join(" L ");
  const swing = walkPhase === undefined ? 0 : Math.sin(walkPhase) * 30;
  const bob = walkPhase === undefined ? Math.sin(now * 2) * 5 : -Math.abs(Math.sin(walkPhase)) * 14;
  return (
    <g transform={at(x, y, s)} strokeWidth={6 / s}>
      <path d={`M -70 -90 L ${-80 + swing} 0 M 70 -90 L ${80 - swing} 0`} strokeWidth={22} stroke="#4b2a7a" />
      <path d={`M ${-110 + swing} 0 L ${-50 + swing} 0 M ${50 - swing} 0 L ${110 - swing} 0`} strokeWidth={14} />
      <g transform={`translate(0 ${bob})`}>
        <path d={`M ${pts} Z`} fill="#8e44ad" strokeWidth={7} />
        <circle cx={0} cy={-260} r={160} fill="#9b59b6" stroke="none" />
        {/* angry eyes */}
        {[-1, 1].map((side) => (
          <g key={side}>
            <circle cx={side * 60} cy={-300} r={38} fill="#fff27a" strokeWidth={6} />
            <circle cx={side * 60 - 14} cy={-294} r={16} fill={INK} stroke="none" />
            <path d={`M ${side * 110} -360 L ${side * 22} -330`} strokeWidth={12} />
          </g>
        ))}
        {/* mouth with teeth */}
        <path d={`M -90 -200 Q 0 ${-150 + roar * 70} 90 -200 Q 0 ${-210 - roar * 10} -90 -200 Z`} fill="#3a1030" strokeWidth={6} />
        {[-60, -20, 20, 60].map((tx) => (
          <path key={tx} d={`M ${tx - 14} -198 L ${tx} ${-176 + roar * 6} L ${tx + 14} -198 Z`} fill={WHITE} strokeWidth={3} />
        ))}
        {/* claws */}
        <path d="M -200 -240 L -270 -180 M -200 -230 L -280 -210 M 200 -240 L 270 -180 M 200 -230 L 280 -210" strokeWidth={14} stroke="#4b2a7a" />
      </g>
    </g>
  );
};

// Bodyguard sunglasses and an earpiece for the Brain mascot standing at (x, y) with `scale`
export const BrainShades: React.FC<{ readonly x: number; readonly y: number; readonly scale: number; readonly opacity?: number }> = ({ x, y, scale, opacity = 1 }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.12) * 4;
  if (opacity <= 0) {
    return null;
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(0 ${bob})`} strokeWidth={6 / scale} opacity={opacity}>
      <rect x={-86} y={-232} width={76} height={50} rx={14} fill={INK} />
      <rect x={10} y={-232} width={76} height={50} rx={14} fill={INK} />
      <path d="M -10 -214 L 10 -214" strokeWidth={8} />
      <path d="M -70 -222 L -50 -222" stroke={WHITE} strokeWidth={5} opacity={0.6} />
      <circle cx={-128} cy={-178} r={9} fill={INK} stroke="none" />
      <path d="M -128 -170 Q -136 -150 -118 -132" strokeWidth={3} />
    </g>
  );
};

// A closed book with a title on the cover (centre at x, y)
export const TitledBook: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly title: string; readonly color?: string; readonly rot?: number }> = ({
  x,
  y,
  s,
  title,
  color = RED,
  rot = 0,
}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-110} y={-140} width={220} height={280} rx={10} fill={color} strokeWidth={7} />
      <rect x={-110} y={-140} width={30} height={280} rx={6} fill="rgba(0,0,0,0.18)" stroke="none" />
      <rect x={-70} y={-90} width={160} height={110} rx={8} fill={WHITE} strokeWidth={4} />
      {title.split("\n").map((line, i, all) => (
        <text key={line} x={10} y={-35 + (i - (all.length - 1) / 2) * 40} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={34} fill={INK} stroke="none">
          {line}
        </text>
      ))}
    </g>
  );

// Red boxing glove, drawn at a hand
export const Glove: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -34 -10 Q -40 -56 0 -58 Q 44 -58 40 -14 Q 40 26 6 30 Q -36 32 -34 -10 Z" fill={RED} strokeWidth={5} />
    <path d="M -34 -14 Q -54 -20 -50 6 Q -46 22 -30 14" fill={RED} strokeWidth={5} />
    <rect x={-26} y={22} width={44} height={22} rx={6} fill={WHITE} strokeWidth={5} />
  </g>
);

// Magic wand with a twinkle at the tip
export const Wand: React.FC<{ readonly s?: number; readonly now: number }> = ({ s = 1, now }) => (
  <g transform={`scale(${s}) rotate(-35)`}>
    <rect x={-7} y={-120} width={14} height={130} rx={4} fill={INK} />
    <rect x={-7} y={-120} width={14} height={26} rx={4} fill={WHITE} strokeWidth={4} />
    <Sparkle x={0} y={-150} size={30} now={now} color={GOLD} />
  </g>
);

// Chalkboard menu on an easel. Bottom of the legs at (x, FLOOR_Y); `lines` pop in by their own scale.
export const MenuBoard: React.FC<{
  readonly x: number;
  readonly s?: number;
  readonly special: number;
  readonly easy: number;
  readonly reward: number;
  readonly glow?: number;
}> = ({ x, s = 1, special, easy, reward, glow = 0 }) => (
  <g transform={at(x, FLOOR_Y, s)}>
    <path d="M -150 -300 L -200 0 M 150 -300 L 200 0 M 0 -320 L 0 0" strokeWidth={12} stroke="#6b4a2b" />
    {glow > 0 && <rect x={-250} y={-760} width={500} height={500} rx={30} fill="#fff1a8" stroke="none" opacity={0.35 * glow} />}
    <rect x={-230} y={-740} width={460} height={460} rx={16} fill="#2f4b3a" stroke="#8a5a3c" strokeWidth={18} />
    <text x={0} y={-670} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill="#ffe8a3" stroke="none">
      TODAY&apos;S SPECIAL
    </text>
    <path d="M -150 -640 L 150 -640" stroke="#ffe8a3" strokeWidth={3} strokeDasharray="10 8" />
    <g transform={`translate(0 -575) scale(${special})`}>
      <text x={0} y={0} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={50} fill={WHITE} stroke="none">
        PRODUCTIVITY
      </text>
    </g>
    <HandText x={-180} y={-480} text="★ easiest" size={46} color="#ffe8a3" anchor="start" scale={easy} />
    <HandText x={-180} y={-400} text="★ most rewarding" size={46} color="#ffe8a3" anchor="start" scale={reward} />
  </g>
);

// ---------- Congratulations ----------

// Coin purse with a drawstring, held close (centre at x, y)
export const CoinPurse: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -70 -40 Q -110 40 -60 80 Q 0 110 60 80 Q 110 40 70 -40 Z" fill="#b5703a" strokeWidth={6} />
    <path d="M -70 -40 Q 0 -20 70 -40 L 50 -62 Q 0 -48 -50 -62 Z" fill="#9a5a2b" strokeWidth={5} />
    <path d="M -40 -50 Q -60 -90 -30 -96 M 40 -50 Q 60 -90 30 -96" strokeWidth={5} />
    <circle cx={0} cy={30} r={30} fill={GOLD} strokeWidth={5} />
    <text x={0} y={42} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={INK} stroke="none">
      ¢
    </text>
  </g>
);

// ---------- Energy hoarder ----------

// Caveman club, drawn at a hand
export const Club: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-30)`}>
    <path d="M -10 20 L -16 -60 Q -34 -130 0 -140 Q 34 -130 18 -60 L 10 20 Z" fill="#a0673a" strokeWidth={5} />
    <circle cx={-4} cy={-100} r={5} fill="#7a4a24" stroke="none" />
    <circle cx={8} cy={-80} r={4} fill="#7a4a24" stroke="none" />
  </g>
);

// One red berry ("1 calorie"), drawn at a hand
export const Berry: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={-22} r={22} fill={RED} strokeWidth={5} />
    <path d="M 0 -44 Q 6 -58 18 -60" stroke={GREEN} strokeWidth={5} />
    <circle cx={-7} cy={-29} r={5} fill={WHITE} stroke="none" opacity={0.8} />
  </g>
);

// Saber-toothed tiger running right (or sitting). Feet at (x, y).
export const SaberTiger: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly run?: number; readonly sit?: boolean; readonly roar?: number }> = ({
  x,
  y,
  s = 1,
  run,
  sit = false,
  roar = 0,
}) => {
  const ph = run ?? 0;
  const a = Math.sin(ph) * 28;
  const bob = run === undefined ? 0 : -Math.abs(Math.sin(ph)) * 14;
  const leg = (lx: number, ang: number) => (
    <path d={`M ${lx} -110 L ${lx + Math.sin((ang * Math.PI) / 180) * 110} ${-110 + Math.cos((ang * Math.PI) / 180) * 110}`} strokeWidth={26} stroke="#c96a16" />
  );
  return (
    <g transform={at(x, y, s)} strokeWidth={6 / s}>
      {sit ? (
        <>
          <path d="M -90 -20 L -40 0 M 60 -110 L 70 0" strokeWidth={26} stroke="#c96a16" />
        </>
      ) : (
        <>
          {leg(-110, a)}
          {leg(90, -a)}
          {leg(-80, -a)}
          {leg(120, a)}
        </>
      )}
      <g transform={`translate(0 ${bob}) rotate(${sit ? -18 : 0} 0 -150)`}>
        <path d={`M -150 -160 Q -230 ${-230 + Math.sin(ph * 2) * 20} -260 -170`} strokeWidth={18} stroke="#e8822a" />
        <ellipse cx={0} cy={-160} rx={170} ry={70} fill="#f08c2e" strokeWidth={7} />
        {[-90, -40, 10, 60].map((sx) => (
          <path key={sx} d={`M ${sx} -226 Q ${sx + 14} -190 ${sx} -160`} stroke={INK} strokeWidth={9} />
        ))}
        {/* head */}
        <g transform="translate(170 -210)">
          <path d="M -40 -70 L -20 -100 L 0 -70 M 30 -70 L 50 -98 L 62 -64" fill="#f08c2e" strokeWidth={6} />
          <ellipse cx={10} cy={-20} rx={80} ry={66} fill="#f6a04d" strokeWidth={7} />
          <circle cx={30} cy={-40} r={10} fill={INK} stroke="none" />
          <path d="M 14 -60 L 46 -52" strokeWidth={6} />
          <ellipse cx={80} cy={-6} rx={14} ry={10} fill={INK} stroke="none" />
          <path d={`M 20 ${20 + roar * 8} Q 60 ${40 + roar * 30} 90 18`} fill="#7a1020" strokeWidth={5} />
          <path d="M 44 22 L 50 80 L 60 26 Z M 70 20 L 78 78 L 86 22 Z" fill={WHITE} strokeWidth={4} />
        </g>
      </g>
    </g>
  );
};

// A tax return form with angry eyes, teeth and little legs. Feet at (x, y).
export const TaxMonster: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly walkPhase?: number; readonly roar?: number; readonly flip?: boolean }> = ({
  x,
  y,
  s = 1,
  now,
  walkPhase,
  roar = 0,
  flip = false,
}) => {
  const swing = walkPhase === undefined ? 0 : Math.sin(walkPhase) * 40;
  const bob = walkPhase === undefined ? Math.sin(now * 3) * 4 : -Math.abs(Math.sin(walkPhase)) * 12;
  const wob = Math.sin(now * 7) * (2 + roar * 4);
  return (
    <g transform={`${at(x, y, s)} scale(${flip ? -1 : 1} 1)`} strokeWidth={6 / s}>
      <path d={`M -50 -80 L ${-60 + swing} 0 M 50 -80 L ${60 - swing} 0`} strokeWidth={10} />
      <g transform={`translate(0 ${bob}) rotate(${wob} 0 -250)`}>
        <path d="M -150 -440 L 110 -440 L 150 -400 L 150 -80 L -150 -80 Z" fill={WHITE} strokeWidth={7} />
        <path d="M 110 -440 L 110 -400 L 150 -400" strokeWidth={5} />
        <text x={0} y={-395} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={RED} stroke="none">
          TAX RETURN
        </text>
        {[-345, -320].map((ly) => (
          <path key={ly} d={`M -120 ${ly} L 120 ${ly}`} stroke="#bdbdbd" strokeWidth={5} />
        ))}
        {[-1, 1].map((side) => (
          <g key={side}>
            <circle cx={side * 55} cy={-262} r={30} fill="#fff27a" strokeWidth={5} />
            <circle cx={side * 55 + 10} cy={-258} r={13} fill={INK} stroke="none" />
            <path d={`M ${side * 98} -310 L ${side * 22} -282`} strokeWidth={10} />
          </g>
        ))}
        <path d={`M -100 -190 Q 0 ${-150 + roar * 60} 100 -190 Q 0 -206 -100 -190 Z`} fill="#3a1030" strokeWidth={6} />
        {[-70, -35, 0, 35, 70].map((tx) => (
          <path key={tx} d={`M ${tx - 13} -194 L ${tx} -170 L ${tx + 13} -194 Z`} fill={WHITE} strokeWidth={3} />
        ))}
        {[-70, -30, 10, 50].map((tx) => (
          <path key={`l${tx}`} d={`M ${tx} -110 L ${tx + 30} -110`} stroke="#bdbdbd" strokeWidth={5} />
        ))}
      </g>
    </g>
  );
};

// Modern living room filling x0..x0+2000: blue wall, window, lamp, couch, rug
export const LivingRoom: React.FC<{ readonly x0: number }> = ({ x0 }) => (
  <g>
    <defs>
      <linearGradient id="tb-living" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c5e3ff" />
        <stop offset="100%" stopColor="#8fc4f2" />
      </linearGradient>
    </defs>
    <rect x={x0} y={-PAD} width={2000 + PAD} height={H + PAD * 2} fill="url(#tb-living)" stroke="none" />
    {/* framed picture and window */}
    <rect x={x0 + 300} y={200} width={300} height={220} rx={10} fill="#fff7e0" strokeWidth={8} />
    <path d={`M ${x0 + 330} 390 L ${x0 + 410} 290 L ${x0 + 470} 350 L ${x0 + 520} 300 L ${x0 + 570} 390 Z`} fill="#7bc47f" strokeWidth={5} />
    <rect x={x0 + 1500} y={160} width={340} height={300} rx={12} fill="#ffe8a3" strokeWidth={8} />
    <path d={`M ${x0 + 1670} 160 L ${x0 + 1670} 460 M ${x0 + 1500} 310 L ${x0 + 1840} 310`} strokeWidth={7} />
    {/* floor lamp */}
    <path d={`M ${x0 + 820} ${FLOOR_Y} L ${x0 + 820} 420`} strokeWidth={9} />
    <path d={`M ${x0 + 760} 420 L ${x0 + 880} 420 L ${x0 + 850} 330 L ${x0 + 790} 330 Z`} fill={GOLD} strokeWidth={6} />
    <rect x={x0} y={FLOOR_Y} width={2000 + PAD} height={H - FLOOR_Y + PAD} fill="#b98b64" stroke="none" />
    <rect x={x0} y={FLOOR_Y + 34} width={2000 + PAD} height={10} fill="#a77b56" stroke="none" />
    <path d={`M ${x0} ${FLOOR_Y} L ${x0 + 2000 + PAD} ${FLOOR_Y}`} strokeWidth={6} />
    <ellipse cx={x0 + 1250} cy={FLOOR_Y + 40} rx={360} ry={34} fill="#e8590c" strokeWidth={5} opacity={0.85} />
    {/* couch */}
    <g transform={`translate(${x0 + 1560} ${FLOOR_Y})`}>
      <rect x={-260} y={-300} width={520} height={190} rx={40} fill="#e76f51" strokeWidth={7} />
      <rect x={-300} y={-200} width={90} height={190} rx={30} fill="#d8573a" strokeWidth={7} />
      <rect x={210} y={-200} width={90} height={190} rx={30} fill="#d8573a" strokeWidth={7} />
      <rect x={-215} y={-150} width={430} height={110} rx={24} fill="#f08a6c" strokeWidth={6} />
      <path d="M -240 -10 L -250 0 M 240 -10 L 250 0" strokeWidth={10} />
    </g>
  </g>
);

// Door frame between two eras (centre x); open doorway, 520 tall
export const Doorway: React.FC<{ readonly x: number; readonly color?: string }> = ({ x, color = "#8a5a3c" }) => (
  <g>
    <rect x={x - 40} y={-PAD} width={80} height={FLOOR_Y + PAD} fill="#f4e3c3" stroke="none" />
    <path d={`M ${x - 40} -${PAD} L ${x - 40} ${FLOOR_Y} M ${x + 40} -${PAD} L ${x + 40} ${FLOOR_Y}`} strokeWidth={8} />
    <rect x={x - 54} y={380} width={108} height={30} rx={6} fill={color} strokeWidth={6} />
  </g>
);

// ---------- Negotiation ----------

export const Plate: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    <ellipse cx={0} cy={0} rx={170} ry={40} fill={WHITE} strokeWidth={6} />
    <ellipse cx={0} cy={-4} rx={120} ry={24} fill="#f1f3f5" strokeWidth={3} />
    {children}
  </g>
);

// A slice of cake (sits on a plate at 0, 0)
export const CakeSlice: React.FC<{ readonly glow?: number; readonly now: number }> = ({ glow = 0, now }) => (
  <g>
    {glow > 0 && <circle cx={0} cy={-80} r={150} fill="#fff1a8" stroke="none" opacity={0.45 * glow} />}
    <path d="M -110 -10 L -110 -110 L 100 -150 L 110 -60 L 110 -10 Z" fill="#ffd8a8" strokeWidth={6} />
    <path d="M -110 -110 L 100 -150 L 110 -60" fill="none" strokeWidth={6} />
    <path d="M -110 -64 L 110 -80" stroke="#c2185b" strokeWidth={14} />
    <path d="M -116 -110 Q -60 -96 -20 -128 Q 30 -110 100 -152 L 106 -168 L -112 -128 Z" fill="#ff8fb1" strokeWidth={5} />
    <circle cx={60} cy={-176} r={20} fill={RED} strokeWidth={5} />
    <path d="M 60 -196 q 6 -14 18 -16" stroke={GREEN} strokeWidth={4} />
    {glow > 0 && <Sparkle x={-80} y={-190} size={24} now={now} color={GOLD} />}
    {glow > 0 && <Sparkle x={130} y={-130} size={20} now={now} phase={2} color={GOLD} />}
  </g>
);

// Soggy, drooping broccoli (sits on a plate at 0, 0)
export const SoggyBroccoli: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ellipse cx={0} cy={-6} rx={110} ry={18} fill="#c7d89a" stroke="none" opacity={0.8} />
    {[-50, 10, 60].map((bx, i) => {
      const droop = Math.sin(now * 1.5 + i) * 3;
      return (
        <g key={bx} transform={`translate(${bx} -10) rotate(${(i - 1) * 30 + droop})`}>
          <path d="M -10 0 Q -14 -40 0 -60 L 12 -60 Q 10 -30 10 0 Z" fill="#a8b86a" strokeWidth={5} />
          <circle cx={-14} cy={-74} r={26} fill="#7d9a3a" strokeWidth={5} />
          <circle cx={18} cy={-76} r={24} fill="#7d9a3a" strokeWidth={5} />
          <circle cx={2} cy={-96} r={24} fill="#869f45" strokeWidth={5} />
        </g>
      );
    })}
    {/* stink lines */}
    {[-60, 0, 60].map((sx, i) => (
      <path key={sx} d={`M ${sx} ${-150 - i * 6} q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#8a9a5a" strokeWidth={5} opacity={0.5 + 0.4 * Math.sin(now * 3 + i)} />
    ))}
  </g>
);

// Name plate on a table (centre x, y)
export const NamePlate: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number }> = ({ x, y, text, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -150 0 L -130 -70 L 130 -70 L 150 0 Z" fill="#3a3a44" strokeWidth={6} />
    <text x={0} y={-24} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={GOLD} stroke="none">
      {text}
    </text>
  </g>
);

// Teacher's pointer stick, drawn at a hand
export const Pointer: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-60)`}>
    <path d="M 0 0 L 0 -170" strokeWidth={8} stroke="#8a5a3c" />
    <circle cx={0} cy={-172} r={8} fill={RED} strokeWidth={3} />
  </g>
);

