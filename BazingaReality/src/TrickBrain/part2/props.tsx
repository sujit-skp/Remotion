// New props for "How To Trick Your Brain" part 2.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, ramp } from "../../ExtremeWealth/lib/theme";
import { TennisShoe } from "../../WhenYouDie/lib/props";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- The brain from the inside ----------

const OUTLINE =
  "M -170 30 Q -200 -40 -140 -80 Q -130 -140 -60 -130 Q -20 -170 40 -140 Q 100 -165 140 -110 Q 200 -90 185 -20 Q 210 40 160 80 Q 150 130 80 120 Q 30 150 -30 120 Q -90 140 -130 100 Q -190 90 -170 30 Z";
const FOLDS = [
  "M -140 -30 Q -110 -60 -80 -40",
  "M 90 -95 Q 120 -70 150 -60",
  "M 120 40 Q 150 60 140 90",
  "M -120 70 Q -95 50 -70 80",
  "M 5 -135 Q -5 -120 8 -100",
  "M -40 -90 Q -10 -70 -30 -40",
  "M 60 -40 Q 90 -20 70 10",
  "M -90 10 Q -60 30 -80 50",
];
// Salience-network hubs (local coordinates before scaling) and the amygdala spot
export const SALIENCE: readonly [number, number][] = [
  [-80, -50],
  [30, -85],
  [120, -20],
  [-10, 30],
];
export const AMYG: [number, number] = [45, 78];

// A huge brain cross-section; `lit` 0..1 lights the salience network, `alarm` 0..1 tints it red.
export const BigBrain: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly lit: number; readonly alarm?: number; readonly now: number; readonly spot?: number }> = ({
  x,
  y,
  s,
  lit,
  alarm = 0,
  now,
  spot = 0.9,
}) => (
  <g transform={at(x, y, s)} strokeWidth={6 / s}>
    <path d={OUTLINE} fill="#ff9ec0" strokeWidth={8 / s} />
    {alarm > 0 && <path d={OUTLINE} fill={RED} stroke="none" opacity={alarm * (0.25 + 0.15 * Math.sin(now * 12))} />}
    {FOLDS.map((d) => (
      <path key={d} d={d} stroke="#d9668f" strokeWidth={5 / s} />
    ))}
    {/* amygdala: a little almond near the base */}
    <ellipse cx={AMYG[0]} cy={AMYG[1]} rx={26} ry={16} fill="#ff6b6b" strokeWidth={4 / s} opacity={spot} />
    {lit > 0 && (
      <g opacity={lit}>
        {SALIENCE.map(([ax, ay], i) => {
          const [bx, by] = SALIENCE[(i + 1) % SALIENCE.length];
          return <path key={i} d={`M ${ax} ${ay} L ${bx} ${by}`} stroke={GOLD} strokeWidth={7 / s} strokeDasharray={`${14 / s} ${8 / s}`} strokeDashoffset={-now * 40} />;
        })}
        <path d={`M ${SALIENCE[3][0]} ${SALIENCE[3][1]} L ${AMYG[0]} ${AMYG[1]}`} stroke={GOLD} strokeWidth={7 / s} strokeDasharray={`${14 / s} ${8 / s}`} strokeDashoffset={-now * 40} />
        {SALIENCE.map(([ax, ay], i) => (
          <g key={`n${i}`}>
            <circle cx={ax} cy={ay} r={22 + 6 * Math.sin(now * 6 + i)} fill="#fff3a0" stroke="none" opacity={0.6} />
            <circle cx={ax} cy={ay} r={11} fill={GOLD} strokeWidth={3 / s} />
          </g>
        ))}
      </g>
    )}
  </g>
);

// The ever-dramatic amygdala: a red almond with a siren on its head. Feet at (x, y).
export const Amygdala: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly now: number;
  readonly siren?: boolean;
  readonly flag?: number;
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly walkPhase?: number;
  readonly lookX?: number;
}> = ({ x, y, s = 1, now, siren = false, flag = 0, leftArm = 30, rightArm = 30, walkPhase, lookX = 0 }) => {
  const frame = useCurrentFrame();
  if (s < 0.01) {
    return null;
  }
  const swing = walkPhase === undefined ? 0 : Math.sin(walkPhase) * 26;
  const bob = walkPhase === undefined ? Math.sin(frame * 0.3) * 3 : -Math.abs(Math.sin(walkPhase)) * 8;
  const arm = (side: 1 | -1, angle: number) => {
    const a = (angle * Math.PI) / 180;
    return { sx: side * 52, sy: -110, hx: side * 52 + side * Math.sin(a) * 60, hy: -110 + Math.cos(a) * 60 };
  };
  const L = arm(-1, leftArm);
  const R = arm(1, rightArm);
  const flash = siren && Math.floor(now * 6) % 2 === 0;
  return (
    <g transform={at(x, y, s)} strokeWidth={6 / s}>
      <path d={`M -18 -40 L ${-22 + swing} 0 M 18 -40 L ${22 - swing} 0`} />
      <g transform={`translate(0 ${bob})`}>
        <path d={`M ${L.sx} ${L.sy} L ${L.hx} ${L.hy} M ${R.sx} ${R.sy} L ${R.hx} ${R.hy}`} />
        {flag > 0 && (
          <g transform={`translate(${R.hx} ${R.hy}) scale(${flag})`}>
            <path d="M 0 0 L 0 -150" strokeWidth={6} stroke="#6b4a2b" />
            <path d="M 0 -150 L 130 -125 L 0 -95 Z" fill={RED} strokeWidth={5} />
            <text x={50} y={-118} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={WHITE} stroke="none">
              THREAT!
            </text>
          </g>
        )}
        <path d="M 0 -170 Q 62 -168 60 -100 Q 58 -40 0 -36 Q -58 -40 -60 -100 Q -62 -168 0 -170 Z" fill="#ff5c5c" />
        {/* dramatic eyes, raised brows, wailing mouth */}
        {[-1, 1].map((side) => (
          <g key={side}>
            <ellipse cx={side * 22} cy={-120} rx={16} ry={20} fill={WHITE} strokeWidth={4} />
            <circle cx={side * 22 + lookX * 5} cy={-116} r={7} fill={INK} stroke="none" />
            <path d={`M ${side * 36} -150 L ${side * 10} -144`} strokeWidth={5} />
          </g>
        ))}
        <ellipse cx={0} cy={-72} rx={14} ry={siren ? 14 : 8} fill="#5a1020" strokeWidth={4} />
        {/* siren */}
        <rect x={-20} y={-182} width={40} height={14} rx={4} fill="#5b6472" strokeWidth={4} />
        <path d="M -16 -182 Q -16 -214 0 -214 Q 16 -214 16 -182 Z" fill={flash ? "#ff2d2d" : "#4aa3ff"} strokeWidth={4} />
        {siren &&
          [-1, 1].map((side) => (
            <path key={side} d={`M ${side * 26} -206 L ${side * 54} -222 M ${side * 28} -194 L ${side * 58} -194`} stroke={flash ? RED : BLUE} strokeWidth={5} />
          ))}
      </g>
    </g>
  );
};

// A to-do card ("TASK"), centre (x, y)
export const TaskCard: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot?: number; readonly label?: string }> = ({ x, y, s, rot = 0, label = "TASK" }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-130} y={-90} width={260} height={180} rx={14} fill={WHITE} strokeWidth={7} />
      <text x={0} y={-30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={RED} stroke="none">
        {label}
      </text>
      {[15, 45].map((ly) => (
        <path key={ly} d={`M -90 ${ly} L 90 ${ly}`} stroke="#bdbdbd" strokeWidth={6} />
      ))}
      <rect x={-104} y={6} width={18} height={18} rx={3} fill={WHITE} strokeWidth={3} />
      <rect x={-104} y={36} width={18} height={18} rx={3} fill={WHITE} strokeWidth={3} />
    </g>
  );

// ---------- Escape ----------

export const Beanbag: React.FC<{ readonly x: number; readonly s?: number }> = ({ x, s = 1 }) => (
  <g transform={at(x, FLOOR_Y, s)}>
    <path d="M -170 0 Q -200 -110 -110 -170 Q 0 -230 110 -170 Q 200 -110 170 0 Z" fill="#ff922b" strokeWidth={7} />
    <path d="M -100 -140 Q -40 -110 20 -150 M 40 -60 Q 90 -80 130 -50" stroke="#e8590c" strokeWidth={5} />
  </g>
);

// A big phone showing an endless feed of short videos; `scroll` moves the tiles up
export const FeedPhone: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly scroll: number; readonly id: string }> = ({ x, y, s, scroll, id }) => {
  if (s < 0.01) {
    return null;
  }
  const colors = ["#ff8fb1", "#74c0fc", "#ffd43b", "#8ce99a", "#b197fc", "#ffa94d"];
  return (
    <g transform={at(x, y, s)}>
      <rect x={-160} y={-290} width={320} height={580} rx={40} fill="#2b2b2b" strokeWidth={7} />
      <defs>
        <clipPath id={id}>
          <rect x={-140} y={-260} width={280} height={520} rx={18} />
        </clipPath>
      </defs>
      <rect x={-140} y={-260} width={280} height={520} rx={18} fill="#111" stroke="none" />
      <g clipPath={`url(#${id})`}>
        {new Array(8).fill(true).map((_, i) => {
          const ty = -260 + ((((i * 260 - scroll) % 2080) + 2080) % 2080) - 260;
          return (
            <g key={i} transform={`translate(0 ${ty})`}>
              <rect x={-140} y={0} width={280} height={250} fill={colors[i % colors.length]} stroke="none" />
              <path d="M -26 90 L 34 125 L -26 160 Z" fill={WHITE} strokeWidth={4} />
              <circle cx={100} cy={60} r={14} fill={WHITE} stroke="none" opacity={0.8} />
              <path d="M 93 100 C 80 90 86 78 100 86 C 114 78 120 90 107 100 L 100 106 Z" fill={RED} stroke="none" />
            </g>
          );
        })}
      </g>
      <rect x={-140} y={-260} width={280} height={520} rx={18} fill="none" strokeWidth={4} />
    </g>
  );
};

// ---------- The wall ----------

// A brick wall standing on the floor at x, `h` tall (it grows from the floor). `ghost` makes it look imaginary.
export const BrickWall: React.FC<{ readonly x: number; readonly w: number; readonly h: number; readonly ghost?: number; readonly id: string }> = ({ x, w, h, ghost = 0, id }) => {
  if (h < 2) {
    return null;
  }
  const rows = Math.ceil(800 / 60);
  const top = FLOOR_Y - h;
  return (
    <g opacity={1 - ghost * 0.35}>
      <defs>
        <clipPath id={id}>
          <rect x={x - w / 2} y={top} width={w} height={h} />
        </clipPath>
      </defs>
      <rect x={x - w / 2} y={top} width={w} height={h} fill="#c0563b" stroke="none" />
      <g clipPath={`url(#${id})`} stroke="#f2d4c4" strokeWidth={5}>
        {new Array(rows).fill(true).map((_, r) => {
          const y = FLOOR_Y - r * 60;
          const off = r % 2 === 0 ? 0 : 60;
          return (
            <g key={r}>
              <path d={`M ${x - w / 2} ${y} L ${x + w / 2} ${y}`} />
              {new Array(Math.ceil(w / 120) + 2).fill(true).map((__, c) => {
                const bx = x - w / 2 - off + c * 120;
                return <path key={c} d={`M ${bx} ${y} L ${bx} ${y - 60}`} />;
              })}
            </g>
          );
        })}
      </g>
      <rect x={x - w / 2} y={top} width={w} height={h} fill="none" strokeWidth={7} strokeDasharray={ghost > 0.5 ? "26 18" : undefined} />
    </g>
  );
};

// Yellow-and-black speed bump on the floor (centre x)
export const SpeedBump: React.FC<{ readonly x: number; readonly s: number }> = ({ x, s }) =>
  s < 0.01 ? null : (
    <g transform={at(x, FLOOR_Y, s)}>
      <defs>
        <clipPath id="tb-bump">
          <path d="M -150 0 Q -120 -60 0 -62 Q 120 -60 150 0 Z" />
        </clipPath>
      </defs>
      <path d="M -150 0 Q -120 -60 0 -62 Q 120 -60 150 0 Z" fill={GOLD} stroke="none" />
      <g clipPath="url(#tb-bump)">
        {[-120, -60, 0, 60, 120].map((sx) => (
          <path key={sx} d={`M ${sx} 0 L ${sx + 30} -70 L ${sx + 55} -70 L ${sx + 25} 0 Z`} fill={INK} stroke="none" />
        ))}
      </g>
      <path d="M -150 0 Q -120 -60 0 -62 Q 120 -60 150 0" strokeWidth={6} />
    </g>
  );

// Hard hat (or security cap) for the Brain mascot standing at (x, y) with `scale`
export const BrainHat: React.FC<{ readonly x: number; readonly y: number; readonly scale: number; readonly kind: "hard" | "guard" }> = ({ x, y, scale, kind }) => {
  const frame = useCurrentFrame();
  const bob = Math.sin(frame * 0.12) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale}) translate(0 ${bob})`} strokeWidth={6 / scale}>
      {kind === "hard" ? (
        <>
          <path d="M -110 -268 Q -110 -360 0 -362 Q 110 -360 110 -268 Z" fill={GOLD} />
          <path d="M -140 -268 L 140 -268" strokeWidth={16} stroke="#d9a000" />
          <path d="M -140 -268 L 140 -268" strokeWidth={4} />
          <path d="M 0 -362 L 0 -270" strokeWidth={5} />
        </>
      ) : (
        <>
          <path d="M -100 -280 Q -100 -350 0 -352 Q 100 -350 100 -280 Z" fill="#1f3b73" />
          <path d="M -40 -280 L 150 -270 Q 150 -258 136 -256 L -40 -266 Z" fill="#162c58" />
          <circle cx={0} cy={-318} r={16} fill={GOLD} strokeWidth={4} />
        </>
      )}
    </g>
  );
};

// ---------- The swaps ----------

// A big card on an easel that flips from the huge task (front) to the tiny task (back). Easel feet at (x, FLOOR_Y).
export const SwapCard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly flip: number;
  readonly front: string;
  readonly back: string;
  readonly frontArt: React.ReactNode;
  readonly backArt: React.ReactNode;
}> = ({ x, y, s, flip, front, back, frontArt, backArt }) => {
  const showBack = flip >= 0.5;
  const sx = Math.max(0.02, Math.abs(Math.cos(flip * Math.PI)));
  return (
    <g>
      <path d={`M ${x - 150} ${y + 150} L ${x - 210} ${FLOOR_Y} M ${x + 150} ${y + 150} L ${x + 210} ${FLOOR_Y}`} strokeWidth={12} stroke="#6b4a2b" />
      {s > 0.01 && (
        <g transform={`translate(${x} ${y}) scale(${s * sx} ${s})`}>
          <rect x={-280} y={-220} width={560} height={440} rx={26} fill={showBack ? "#d3f9d8" : "#ffe3e3"} strokeWidth={8} />
          <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={showBack ? GREEN : RED} stroke="none">
            {showBack ? back : front}
          </text>
          <g transform="translate(0 50)">{showBack ? backArt : frontArt}</g>
        </g>
      )}
    </g>
  );
};

// Card art (drawn around 0, 0 inside a 500 x 300 area)
export const BookPileArt: React.FC = () => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => (
      <rect key={i} x={-150 + (i % 2) * 14} y={90 - i * 46} width={300} height={44} rx={6} fill={["#e8372c", "#1f63c6", "#2f9e44", "#f5b700", "#7b4bd6"][i]} strokeWidth={6} />
    ))}
  </g>
);
export const SentenceArt: React.FC<{ readonly progress: number }> = ({ progress }) => (
  <g>
    <rect x={-160} y={-110} width={320} height={230} rx={8} fill={WHITE} strokeWidth={6} />
    <defs>
      <clipPath id="tb-sentence">
        <rect x={-140} y={-80} width={280 * progress} height={60} />
      </clipPath>
    </defs>
    <g clipPath="url(#tb-sentence)">
      <HandText x={0} y={-50} text="Once upon a time…" size={40} color={BLUE} />
    </g>
    {[10, 50, 90].map((ly) => (
      <path key={ly} d={`M -130 ${ly} L 130 ${ly}`} stroke="#e3e3e3" strokeWidth={4} />
    ))}
  </g>
);
export const DishPileArt: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ellipse key={i} cx={-40 + Math.sin(i * 2.1) * 30} cy={110 - i * 34} rx={110} ry={24} fill={i % 2 ? "#f1f3f5" : WHITE} strokeWidth={6} transform={`rotate(${Math.sin(i * 1.3) * 10} 0 ${110 - i * 34})`} />
    ))}
    <path d="M 100 -60 L 150 40" stroke="#adb5bd" strokeWidth={10} />
    <ellipse cx={160} cy={60} rx={40} ry={30} fill="#ced4da" strokeWidth={5} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-80 + i * 60} ${-110} q 14 -20 0 -40 q -14 -20 0 -40`} stroke="#8a9a5a" strokeWidth={5} opacity={0.5 + 0.4 * Math.sin(now * 3 + i)} />
    ))}
  </g>
);
export const OneDishArt: React.FC<{ readonly drop: number }> = ({ drop }) => (
  <g>
    {/* dishwasher rack */}
    <rect x={-180} y={40} width={360} height={90} rx={10} fill="#dee2e6" strokeWidth={6} />
    {[-140, -100, -60, -20, 20, 60, 100, 140].map((rx) => (
      <path key={rx} d={`M ${rx} 40 L ${rx} 0`} stroke="#868e96" strokeWidth={5} />
    ))}
    <g transform={`translate(0 ${-120 + 120 * drop})`}>
      <ellipse cx={0} cy={0} rx={24} ry={80} fill={WHITE} strokeWidth={6} />
      <ellipse cx={0} cy={0} rx={12} ry={50} fill="#f1f3f5" strokeWidth={3} />
    </g>
  </g>
);
export const RoadArt: React.FC = () => (
  <g>
    <path d="M -60 130 L -10 -110 L 10 -110 L 60 130 Z" fill="#5b6472" strokeWidth={6} />
    <path d="M 0 120 L 0 80 M 0 50 L 0 20 M 0 -10 L 0 -30 M 0 -55 L 0 -70" stroke={WHITE} strokeWidth={6} />
    <path d="M 150 130 L 150 -20" strokeWidth={8} />
    <rect x={90} y={-90} width={140} height={70} rx={8} fill={GREEN} strokeWidth={5} />
    <text x={160} y={-44} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
      3 MI
    </text>
    <path d="M -200 130 Q -150 60 -120 130" fill="#7bc47f" strokeWidth={5} />
  </g>
);
export const ShoesArt: React.FC = () => (
  <g>
    <TennisShoe x={-90} y={80} s={0.85} />
    <TennisShoe x={110} y={110} s={0.85} rotate={-6} />
  </g>
);
export const StudyArt: React.FC = () => (
  <g>
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={-170 + (i % 2) * 20} y={90 - i * 52} width={340} height={50} rx={6} fill={["#1f63c6", "#e8372c", "#7b4bd6", "#2f9e44"][i]} strokeWidth={6} />
        <rect x={-120 + (i % 2) * 20} y={104 - i * 52} width={120} height={14} rx={4} fill={WHITE} stroke="none" opacity={0.8} />
      </g>
    ))}
    <text x={0} y={-150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={INK} stroke="none">
      EXAM
    </text>
  </g>
);
export const NotesArt: React.FC<{ readonly open: number }> = ({ open }) => (
  <g>
    <rect x={-200} y={-90} width={400} height={230} rx={10} fill="#ffe8a3" strokeWidth={6} />
    <g transform={`translate(0 0) scale(${Math.max(0.02, open)} 1)`}>
      <rect x={-190} y={-80} width={190} height={210} rx={6} fill={WHITE} strokeWidth={5} />
    </g>
    <rect x={0} y={-80} width={190} height={210} rx={6} fill={WHITE} strokeWidth={5} />
    {[-40, 0, 40, 80].map((ly) => (
      <g key={ly} opacity={open}>
        <path d={`M -170 ${ly} L -20 ${ly}`} stroke="#74c0fc" strokeWidth={4} />
        <path d={`M 20 ${ly} L 170 ${ly}`} stroke="#74c0fc" strokeWidth={4} />
      </g>
    ))}
  </g>
);

// ---------- Why it works ----------

// Boom barrier with a sign; `open` 0..1 lifts the arm. Post at x.
export const Barrier: React.FC<{ readonly x: number; readonly open?: number; readonly label?: string }> = ({ x, open = 0, label = "RESISTANCE" }) => (
  <g>
    <rect x={x - 40} y={FLOOR_Y - 300} width={80} height={300} rx={10} fill="#5b6472" strokeWidth={7} />
    <g transform={`rotate(${-80 * open} ${x} ${FLOOR_Y - 260})`}>
      <rect x={x} y={FLOOR_Y - 280} width={560} height={40} rx={14} fill={WHITE} strokeWidth={7} />
      {[60, 180, 300, 420].map((dx) => (
        <rect key={dx} x={x + dx} y={FLOOR_Y - 280} width={60} height={40} fill={RED} stroke="none" />
      ))}
      <rect x={x} y={FLOOR_Y - 280} width={560} height={40} rx={14} fill="none" strokeWidth={7} />
    </g>
    <circle cx={x} cy={FLOOR_Y - 260} r={18} fill={GOLD} strokeWidth={5} />
    <g transform={`translate(${x} ${FLOOR_Y - 400}) rotate(-3)`}>
      <path d="M 0 60 L 0 100" strokeWidth={8} />
      <rect x={-170} y={-50} width={340} height={110} rx={14} fill={GOLD} strokeWidth={7} />
      <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={INK} stroke="none">
        {label}
      </text>
    </g>
  </g>
);

// A tiny "2 MIN" task card on little legs, tiptoeing. Feet at (x, y).
export const TinyTask: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly walkPhase?: number }> = ({ x, y, s = 1, walkPhase }) => {
  const swing = walkPhase === undefined ? 0 : Math.sin(walkPhase) * 18;
  const lift = walkPhase === undefined ? 0 : Math.abs(Math.sin(walkPhase)) * 10;
  return (
    <g transform={at(x, y, s)} strokeWidth={5 / s}>
      <path d={`M -20 -60 L ${-24 + swing} ${-lift} M 20 -60 L ${24 - swing} 0`} strokeWidth={6} />
      <g transform={`translate(0 ${-lift * 0.5})`}>
        <rect x={-60} y={-170} width={120} height={110} rx={10} fill={WHITE} strokeWidth={6} />
        <text x={0} y={-118} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={GREEN} stroke="none">
          2 MIN
        </text>
        <circle cx={-18} cy={-90} r={5} fill={INK} stroke="none" />
        <circle cx={18} cy={-90} r={5} fill={INK} stroke="none" />
        <path d="M -12 -76 Q 0 -68 12 -76" strokeWidth={4} />
        <path d="M -60 -120 L -90 -140 M 60 -120 L 90 -140" strokeWidth={6} />
      </g>
    </g>
  );
};

// Laptop on a small table; `doc` 0..1 opens a document on the screen. Table feet at (x, FLOOR_Y).
export const LaptopDesk: React.FC<{ readonly x: number; readonly doc: number }> = ({ x, doc }) => (
  <g>
    <rect x={x - 200} y={FLOOR_Y - 380} width={400} height={30} rx={8} fill="#b06a3b" strokeWidth={7} />
    <path d={`M ${x - 160} ${FLOOR_Y - 350} L ${x - 160} ${FLOOR_Y} M ${x + 160} ${FLOOR_Y - 350} L ${x + 160} ${FLOOR_Y}`} strokeWidth={12} />
    <path d={`M ${x - 150} ${FLOOR_Y - 380} L ${x + 150} ${FLOOR_Y - 380} L ${x + 130} ${FLOOR_Y - 400} L ${x - 130} ${FLOOR_Y - 400} Z`} fill="#adb5bd" strokeWidth={6} />
    <rect x={x - 130} y={FLOOR_Y - 590} width={260} height={190} rx={12} fill="#343a40" strokeWidth={6} />
    <rect x={x - 115} y={FLOOR_Y - 575} width={230} height={160} rx={6} fill={doc > 0 ? WHITE : "#1d3b6e"} strokeWidth={3} />
    {doc > 0 && (
      <g opacity={doc}>
        <rect x={x - 115} y={FLOOR_Y - 575} width={230} height={26} fill="#4dabf7" stroke="none" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M ${x - 95} ${FLOOR_Y - 520 + i * 26} L ${x + (i === 3 ? 20 : 95)} ${FLOOR_Y - 520 + i * 26}`} stroke="#ced4da" strokeWidth={6} />
        ))}
        <path d={`M ${x - 95} ${FLOOR_Y - 524} L ${x - 95} ${FLOOR_Y - 508}`} stroke={INK} strokeWidth={3} opacity={Math.sin(doc * 30) > 0 ? 1 : 0} />
      </g>
    )}
  </g>
);

// ---------- In motion ----------

export const Skateboard: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly spin: number }> = ({ x, y = FLOOR_Y, s = 1, spin }) => (
  <g transform={at(x, y, s)}>
    <path d="M -130 -46 Q -150 -46 -146 -62 L 146 -62 Q 150 -46 130 -46 Z" fill="#e8590c" strokeWidth={6} />
    {[-90, 90].map((wx) => (
      <g key={wx} transform={`translate(${wx} -22) rotate(${spin})`}>
        <circle r={22} fill="#ffd43b" strokeWidth={5} />
        <path d="M -12 0 L 12 0" strokeWidth={4} />
      </g>
    ))}
  </g>
);

// Glowing archway labelled on top. Feet at (x, FLOOR_Y).
export const Archway: React.FC<{ readonly x: number; readonly glow: number; readonly label: string }> = ({ x, glow, label }) => (
  <g>
    <path d={`M ${x - 200} ${FLOOR_Y} L ${x - 200} ${FLOOR_Y - 420} Q ${x} ${FLOOR_Y - 640} ${x + 200} ${FLOOR_Y - 420} L ${x + 200} ${FLOOR_Y}`} fill="#fff3bf" strokeWidth={0} opacity={0.4 + 0.5 * glow} stroke="none" />
    <path d={`M ${x - 230} ${FLOOR_Y} L ${x - 230} ${FLOOR_Y - 420} Q ${x} ${FLOOR_Y - 680} ${x + 230} ${FLOOR_Y - 420} L ${x + 230} ${FLOOR_Y}`} stroke="#8a5a3c" strokeWidth={50} />
    <path d={`M ${x - 230} ${FLOOR_Y} L ${x - 230} ${FLOOR_Y - 420} Q ${x} ${FLOOR_Y - 680} ${x + 230} ${FLOOR_Y - 420} L ${x + 230} ${FLOOR_Y}`} strokeWidth={6} />
    <g transform={`translate(${x} ${FLOOR_Y - 640}) rotate(-2)`}>
      <rect x={-210} y={-46} width={420} height={92} rx={16} fill={GREEN} strokeWidth={7} />
      <text x={0} y={18} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={WHITE} stroke="none">
        {label}
      </text>
    </g>
  </g>
);

// Speed lines trailing behind a moving thing at (x, y)
export const SpeedLines: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly opacity?: number }> = ({ x, y, now, opacity = 1 }) =>
  opacity <= 0 ? null : (
    <g opacity={opacity} stroke={WHITE} strokeWidth={8}>
      {[0, 1, 2, 3].map((i) => {
        const len = 80 + ((now * 300 + i * 70) % 120);
        return <path key={i} d={`M ${x - 40 - i * 10} ${y - 300 + i * 80} L ${x - 40 - i * 10 - len} ${y - 300 + i * 80}`} />;
      })}
    </g>
  );

export const fadeBetween = (now: number, a: number, b: number, d = 0.3) => ramp(now, a, a + d) * ramp(now, b, b + d, 1, 0);
