// Props for Part 5 (Trick #4: strategic laziness). Part 6 reuses a few of them (Mark, Pillow, geometry helpers).
import React from "react";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";

const BLUE_INK = "#1f3fa6";
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- Figure geometry helpers (match ExtremeWealth/lib/Figure.tsx and Brain.tsx) ----------
// Centre of a Figure's head
export const headOf = (x: number, y: number, s: number, sitting = false) => ({ x, y: y + (-270 + (sitting ? 42 : 0)) * s, r: 48 * s });
// Position of a Figure's hand; side -1 = leftArm (screen left), 1 = rightArm
export const handOf = (x: number, y: number, s: number, side: 1 | -1, angle: number, sitting = false) => {
  const a = (angle * Math.PI) / 180;
  return { x: x + side * (40 + Math.sin(a) * 95) * s, y: y + (-195 + (sitting ? 42 : 0) + Math.cos(a) * 95) * s };
};
// Position of the Brain mascot's hand
export const brainHand = (x: number, y: number, s: number, side: 1 | -1, angle: number) => {
  const a = (angle * Math.PI) / 180;
  return { x: x + side * (118 + Math.sin(a) * 85) * s, y: y + (-175 + Math.cos(a) * 85) * s };
};

// Big hand-drawn tick or cross
export const Mark: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly kind: "check" | "cross" }> = ({ x, y, s = 1, kind }) => {
  if (s < 0.01) {
    return null;
  }
  const d = kind === "check" ? "M -60 0 L -18 44 L 66 -58" : "M -52 -52 L 52 52 M 52 -52 L -52 52";
  return (
    <g transform={at(x, y, s)}>
      <path d={d} stroke={INK} strokeWidth={34} />
      <path d={d} stroke={kind === "check" ? GREEN : RED} strokeWidth={20} />
    </g>
  );
};

// Fluffy pillow
export const Pillow: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rotate?: number; readonly color?: string }> = ({
  x,
  y,
  s = 1,
  rotate = 0,
  color = "#fff3d6",
}) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(${rotate})`}>
      <path d="M -120 -58 Q 0 -84 120 -58 Q 142 0 120 58 Q 0 84 -120 58 Q -142 0 -120 -58 Z" fill={color} strokeWidth={7} />
      <path d="M -100 -40 Q 0 -60 100 -40 M -100 40 Q 0 60 100 40" stroke="#e2c99a" strokeWidth={5} strokeDasharray="10 12" />
    </g>
  );

// Megaphone held in a hand (origin = the hand); dir -1 points left
export const Megaphone: React.FC<{ readonly dir?: 1 | -1; readonly s?: number }> = ({ dir = 1, s = 1 }) => (
  <g transform={`scale(${dir * s} ${s})`}>
    <path d="M -6 0 L -6 34" strokeWidth={14} />
    <path d="M -10 -14 L 40 -26 L 130 -70 L 130 50 L 40 12 L -10 4 Z" fill="#ff5a3d" strokeWidth={7} />
    <ellipse cx={130} cy={-10} rx={16} ry={60} fill="#ffd36b" strokeWidth={6} />
  </g>
);

// Headband on a head (centre hx, hy, radius r)
export const Headband: React.FC<{ readonly hx: number; readonly hy: number; readonly r: number; readonly color?: string; readonly s?: number }> = ({ hx, hy, r, color = RED, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${hx} ${hy}) scale(${s})`}>
      <path d={`M ${-r * 1.02} ${-r * 0.42} Q 0 ${-r * 0.78} ${r * 1.02} ${-r * 0.42}`} stroke={INK} strokeWidth={r * 0.36} />
      <path d={`M ${-r * 1.02} ${-r * 0.42} Q 0 ${-r * 0.78} ${r * 1.02} ${-r * 0.42}`} stroke={color} strokeWidth={r * 0.24} />
      <path d={`M ${r * 0.95} ${-r * 0.45} L ${r * 1.45} ${-r * 0.1} M ${r * 0.95} ${-r * 0.45} L ${r * 1.5} ${-r * 0.55}`} stroke={color} strokeWidth={r * 0.14} />
    </g>
  );

// Wall poster with a short slogan
export const Poster: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly color: string; readonly rotate?: number; readonly w?: number; readonly s?: number }> = ({
  x,
  y,
  text,
  color,
  rotate = 0,
  w = 300,
  s = 1,
}) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(${rotate})`}>
      <rect x={-w / 2} y={-70} width={w} height={140} rx={8} fill={color} strokeWidth={6} />
      <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
        {text}
      </text>
    </g>
  );

// Wooden crate (top at y - 130*s)
export const Crate: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number }> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-140} y={-130} width={280} height={130} rx={6} fill="#c98a4b" strokeWidth={7} />
    <path d="M -140 -130 L 140 0 M 140 -130 L -140 0" stroke="#8a5a3c" strokeWidth={6} />
  </g>
);

// Recipe card; `burn` 0–1 chars it from the bottom up
export const RecipeCard: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly burn?: number; readonly now: number }> = ({ x, y, s = 1, burn = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(-3)`}>
      <rect x={-220} y={-180} width={440} height={360} rx={12} fill="#fffaf0" strokeWidth={7} />
      <path d="M -220 -110 L 220 -110" stroke={RED} strokeWidth={4} />
      <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none">
        RECIPE
      </text>
      <HandText x={-190} y={-60} text="• work 24/7" size={44} anchor="start" />
      <HandText x={-190} y={0} text="• never rest" size={44} anchor="start" />
      <HandText x={-190} y={60} text="• skip sleep" size={44} anchor="start" />
      <HandText x={-190} y={120} text="• repeat" size={44} anchor="start" />
      {burn > 0 && <rect x={-222} y={180 - 362 * burn} width={444} height={362 * burn} rx={12} fill="#3a2a22" opacity={0.85} stroke="none" />}
      {burn > 0 && <path d={`M -220 ${180 - 362 * burn} Q -120 ${150 - 362 * burn} -40 ${185 - 362 * burn} T 120 ${170 - 362 * burn} T 220 ${180 - 362 * burn}`} stroke="#ff8a3d" strokeWidth={10} />}
    </g>
  );

// Open toolbox (sits on the floor at y)
export const Toolbox: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y = FLOOR_Y, s = 1, children }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {/* wrench and screwdriver sticking out */}
      <path d="M -120 -150 L -60 -250" strokeWidth={16} stroke="#9aa7b5" />
      <circle cx={-55} cy={-262} r={22} fill="#9aa7b5" strokeWidth={6} />
      <path d="M 130 -150 L 170 -260" strokeWidth={10} stroke="#5b6472" />
      <rect x={160} y={-300} width={22} height={52} rx={6} fill={GOLD} strokeWidth={5} transform="rotate(20 171 -274)" />
      {children}
      <path d="M -210 -150 L 210 -150 L 190 0 L -190 0 Z" fill={RED} strokeWidth={8} />
      <path d="M -60 -150 L -60 -185 L 60 -185 L 60 -150" strokeWidth={10} />
      <rect x={-30} y={-110} width={60} height={34} rx={6} fill="#c9c3b5" strokeWidth={5} />
    </g>
  );

// Sofa seen from the front (seat top at y - 120*s)
export const Couch: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly color?: string; readonly dark?: string }> = ({
  x,
  y = FLOOR_Y,
  s = 1,
  color = "#7a8fb5",
  dark = "#5f7299",
}) => (
  <g transform={at(x, y, s)}>
    <rect x={-300} y={-330} width={600} height={230} rx={50} fill={dark} strokeWidth={7} />
    <rect x={-250} y={-150} width={500} height={90} rx={26} fill={color} strokeWidth={7} />
    <rect x={-340} y={-230} width={110} height={190} rx={40} fill={dark} strokeWidth={7} />
    <rect x={230} y={-230} width={110} height={190} rx={40} fill={dark} strokeWidth={7} />
    <path d="M -260 -40 L -260 0 M 260 -40 L 260 0" strokeWidth={12} />
  </g>
);

// Floating "Z z z" above a sleeper
export const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly s?: number; readonly color?: string }> = ({ x, y, now, s = 1, color = WHITE }) =>
  s < 0.01 ? null : (
    <g>
      {[0, 1, 2].map((i) => {
        const k = (now * 0.7 + i / 3) % 1;
        return (
          <text
            key={i}
            x={x + k * 70 * s + i * 8}
            y={y - k * 140 * s}
            fontFamily={TITLE_FONT}
            fontSize={(34 + k * 30) * s}
            fill={color}
            stroke={INK}
            strokeWidth={5}
            paintOrder="stroke"
            opacity={Math.min(1, (1 - k) * 2.2)}
          >
            Z
          </text>
        );
      })}
    </g>
  );

// Weekly planner on the wall: x 820–1720, y 130–620. Columns MON..FRI start at x 820, 180 wide each.
const DAYS = ["MON", "TUE", "WED", "THU", "FRI"];
const BUSY: readonly [number, number, string, string][] = [
  [0, 0, "#9ec5ff", "meetings"],
  [1, 0, "#ffb3a7", "emails"],
  [1, 1, "#9ec5ff", "report"],
  [2, 0, "#ffd36b", "calls"],
  [3, 0, "#ffb3a7", "emails"],
  [3, 1, "#c7f0b0", "project"],
  [4, 0, "#9ec5ff", "meetings"],
  [4, 1, "#ffd36b", "review"],
  [0, 1, "#c7f0b0", "project"],
];
export const PLAN_BLOCK = { x: 1270, y: 470 };
export const WeekPlanner: React.FC<{ readonly block: number; readonly pinned: number }> = ({ block, pinned }) => (
  <g>
    <rect x={800} y={110} width={940} height={530} rx={16} fill={WHITE} strokeWidth={8} />
    <rect x={800} y={110} width={940} height={80} rx={16} fill="#7b4bd6" strokeWidth={8} />
    {DAYS.map((d, i) => (
      <g key={d}>
        <text x={910 + i * 180} y={166} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={WHITE} stroke="none">
          {d}
        </text>
        {i > 0 && <path d={`M ${820 + i * 180} 190 L ${820 + i * 180} 640`} stroke="#c9c3b5" strokeWidth={4} />}
      </g>
    ))}
    <path d="M 800 400 L 1740 400" stroke="#c9c3b5" strokeWidth={4} />
    {BUSY.map(([c, r, color, label]) => (
      <g key={`${c}${r}`}>
        <rect x={834 + c * 180} y={206 + r * 210} width={152} height={178} rx={12} fill={color} strokeWidth={5} />
        <HandText x={910 + c * 180} y={296 + r * 210} text={label} size={34} />
      </g>
    ))}
    {/* WED afternoon: the do-nothing block is drawn in */}
    {block > 0 && (
      <g>
        <defs>
          <clipPath id="tb5-block">
            <rect x={1194} y={416} width={152 * block} height={178} />
          </clipPath>
        </defs>
        <g clipPath="url(#tb5-block)">
          <rect x={1194} y={416} width={152} height={178} rx={12} fill="#ff8fb1" strokeWidth={6} />
          <text x={1270} y={490} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
            DO
          </text>
          <text x={1270} y={540} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
            NOTHING
          </text>
        </g>
      </g>
    )}
    {pinned > 0.01 && (
      <g transform={`translate(1270 424) scale(${pinned})`}>
        <circle r={16} fill={RED} strokeWidth={5} />
      </g>
    )}
  </g>
);

// Fat marker held in a hand
export const Marker: React.FC<{ readonly color?: string }> = ({ color = "#ff3d8b" }) => (
  <g transform="rotate(-30)">
    <rect x={-12} y={-70} width={24} height={70} rx={6} fill={color} strokeWidth={5} />
    <path d="M -8 -70 L 0 -88 L 8 -70 Z" fill={INK} strokeWidth={3} />
  </g>
);

// Squashy beanbag (the sitter's hips at about y - 60*s)
export const Beanbag: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly squash?: number }> = ({ x, y = FLOOR_Y, s = 1, squash = 0 }) => (
  <g transform={`${at(x, y, s)} scale(${1 + squash * 0.08} ${1 - squash * 0.1})`}>
    <path d="M -190 0 Q -230 -120 -140 -190 Q -40 -250 60 -200 Q 210 -150 200 -40 Q 190 0 160 0 Z" fill="#ff8a3d" strokeWidth={7} />
    <path d="M -120 -150 Q -40 -120 40 -160" stroke="#d96a20" strokeWidth={5} />
  </g>
);

// Laptop (origin = bottom middle of the screen hinge)
export const Laptop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly glow?: number }> = ({ x, y, s = 1, glow = 0 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {glow > 0 && <ellipse cx={0} cy={-70} rx={170} ry={120} fill="#fff3a0" opacity={0.45 * glow} stroke="none" />}
      <path d="M -110 0 L -90 -150 L 110 -150 L 90 0 Z" fill="#5b6472" strokeWidth={6} />
      <path d="M -82 -16 L -68 -134 L 96 -134 L 80 -16 Z" fill="#9ed8ff" strokeWidth={4} />
      <path d="M -60 -100 L 50 -100 M -62 -76 L 30 -76 M -64 -52 L 60 -52" stroke={WHITE} strokeWidth={6} />
      <rect x={-130} y={0} width={260} height={18} rx={6} fill="#c9c3b5" strokeWidth={6} />
    </g>
  );

// Little thought puff with a doodle inside: 0 sheep, 1 star, 2 balloon
export const ThoughtPuff: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly kind: 0 | 1 | 2 }> = ({ x, y, s, kind }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {[
        [-40, 0, 48],
        [0, -26, 54],
        [42, -4, 46],
        [6, 22, 44],
      ].map(([cx, cy, r]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={r} fill={WHITE} />
      ))}
      {[
        [-40, 0, 45],
        [0, -26, 51],
        [42, -4, 43],
        [6, 22, 41],
      ].map(([cx, cy, r]) => (
        <circle key={`f${cx}${cy}`} cx={cx} cy={cy} r={r} fill={WHITE} stroke="none" />
      ))}
      {kind === 0 && (
        <g>
          <circle cx={-14} cy={-6} r={22} fill="#f2f2f2" strokeWidth={4} />
          <circle cx={10} cy={-10} r={22} fill="#f2f2f2" strokeWidth={4} />
          <circle cx={30} cy={-14} r={11} fill={INK} stroke="none" />
          <path d="M -16 14 L -16 28 M 12 14 L 12 28" strokeWidth={4} />
        </g>
      )}
      {kind === 1 && <path d="M 0 -40 L 11 -12 L 40 -12 L 17 6 L 26 34 L 0 17 L -26 34 L -17 6 L -40 -12 L -11 -12 Z" fill={GOLD} strokeWidth={4} />}
      {kind === 2 && (
        <g>
          <ellipse cx={0} cy={-12} rx={24} ry={30} fill={RED} strokeWidth={4} />
          <path d="M 0 18 Q 8 32 -4 44" strokeWidth={3} />
        </g>
      )}
    </g>
  );

// A contract standing on the table (bottom edge at y). `unroll` 0–1, `highlight` lights the escape clause.
export const Contract: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly unroll: number; readonly highlight?: number; readonly sign?: number }> = ({
  x,
  y,
  s = 1,
  unroll,
  highlight = 0,
  sign = 0,
}) => {
  if (unroll <= 0.01) {
    return null;
  }
  const h = 400 * unroll;
  return (
    <g transform={`${at(x, y, s)} rotate(-2)`}>
      <rect x={-170} y={-h} width={340} height={h} fill="#fffaf0" strokeWidth={7} />
      <defs>
        <clipPath id="tb5-contract">
          <rect x={-170} y={-h} width={340} height={h} />
        </clipPath>
      </defs>
      <g clipPath="url(#tb5-contract)">
        <g transform={`translate(0 ${-400})`}>
          <text x={0} y={60} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill={INK} stroke="none">
            THE DEAL
          </text>
          {[100, 130, 160].map((ly) => (
            <path key={ly} d={`M -130 ${ly} L 130 ${ly}`} stroke="#b8b0a0" strokeWidth={6} />
          ))}
          <rect x={-150} y={185} width={300} height={100} rx={10} fill={GOLD} opacity={0.75 * highlight} stroke="none" />
          <HandText x={0} y={216} text="just 10 minutes" size={36} />
          <HandText x={0} y={262} text="then I MAY stop" size={36} color={RED} />
          <path d="M -130 360 L 40 360" strokeWidth={4} />
          {sign > 0 && <path d="M -120 350 q 20 -40 35 -5 q 15 30 30 -15 q 15 -30 30 10 q 10 20 30 -10" stroke={BLUE_INK} strokeWidth={5} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - sign} />}
        </g>
      </g>
      {/* scroll roll at the top */}
      <rect x={-185} y={-h - 18} width={370} height={34} rx={17} fill="#f1e3c4" strokeWidth={6} />
    </g>
  );
};

// Whiteboard on the wall
export const Whiteboard: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly children?: React.ReactNode }> = ({ x, y, w, h, children }) => (
  <g>
    <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 28} rx={14} fill="#b8bec8" strokeWidth={7} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={8} fill={WHITE} strokeWidth={5} />
    <rect x={x - 80} y={y + h / 2 + 14} width={160} height={16} rx={6} fill="#9aa7b5" strokeWidth={4} />
    {children}
  </g>
);

// ---------- The prison cell ----------
export const PrisonCell: React.FC = () => (
  <g>
    <rect x={-80} y={-80} width={1880} height={1240} fill="#9298a3" stroke="none" />
    <g stroke="#7d838f" strokeWidth={5}>
      {new Array(9).fill(true).map((_, r) => (
        <g key={r}>
          <path d={`M -80 ${r * 110} L 1640 ${r * 110}`} />
          {new Array(9).fill(true).map((__, c) => (
            <path key={c} d={`M ${c * 200 + (r % 2) * 100} ${r * 110} L ${c * 200 + (r % 2) * 100} ${r * 110 + 110}`} />
          ))}
        </g>
      ))}
    </g>
    {/* barred window high on the wall */}
    <rect x={300} y={150} width={220} height={150} rx={10} fill="#9ed8ff" strokeWidth={7} />
    {[355, 410, 465].map((bx) => (
      <path key={bx} d={`M ${bx} 150 L ${bx} 300`} strokeWidth={9} />
    ))}
    <rect x={-80} y={FLOOR_Y} width={1880} height={210} fill="#6f737c" stroke="none" />
    <path d={`M -80 ${FLOOR_Y} L 1800 ${FLOOR_Y}`} strokeWidth={6} />
    {/* right wall of the cell */}
    <rect x={1640} y={-90} width={160} height={1260} fill="#7d838f" strokeWidth={6} />
  </g>
);

// Front bars of the cell; `lift` 0–1 raises them out of frame
export const Bars: React.FC<{ readonly lift: number }> = ({ lift }) => (
  <g transform={`translate(0 ${-1150 * lift})`}>
    <path d="M 180 130 L 1360 130 M 180 880 L 1360 880" strokeWidth={22} stroke="#4a4f58" />
    {new Array(15).fill(true).map((_, i) => (
      <path key={i} d={`M ${200 + i * 82} 100 L ${200 + i * 82} 960`} strokeWidth={18} stroke="#4a4f58" />
    ))}
  </g>
);

// Escape hatch in the back wall (bottom at FLOOR_Y); `open` 0–1
export const Hatch: React.FC<{ readonly x: number; readonly s?: number; readonly open: number }> = ({ x, s = 1, open }) =>
  s < 0.01 ? null : (
    <g transform={at(x, FLOOR_Y, s)}>
      <path d="M -130 0 L -130 -260 Q 0 -380 130 -260 L 130 0 Z" fill="#fff1a8" strokeWidth={8} />
      {open > 0 && (
        <g opacity={open}>
          <path d="M -100 0 L -100 -250 Q 0 -340 100 -250 L 100 0 Z" fill="#ffe066" stroke="none" />
          <circle cx={30} cy={-200} r={40} fill="#fff8c8" stroke="none" />
          <path d="M -100 -40 Q 0 -90 100 -50 L 100 0 L -100 0 Z" fill="#7bc47f" stroke="none" />
        </g>
      )}
      <g transform={`translate(-130 0) scale(${1 - open * 0.85} 1) translate(130 0)`}>
        <path d="M -130 0 L -130 -260 Q 0 -380 130 -260 L 130 0 Z" fill="#8a5a3c" strokeWidth={8} />
        <path d="M -130 -120 L 130 -120 M -130 -230 L 130 -230" stroke="#5e3b24" strokeWidth={8} />
        <circle cx={90} cy={-140} r={12} fill={GOLD} strokeWidth={4} />
      </g>
      <rect x={-90} y={-430} width={180} height={56} rx={10} fill={GREEN} strokeWidth={6} />
      <text x={0} y={-390} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={40} fill={WHITE} stroke="none">
        EXIT
      </text>
    </g>
  );

// Ball and chain labelled TASK, chained to an ankle at (ax, ay); `broken` 0–1 snaps the chain
export const BallChain: React.FC<{ readonly ax: number; readonly ay: number; readonly broken: number }> = ({ ax, ay, broken }) => (
  <g>
    <path d={`M ${ax} ${ay} Q ${ax + 70} ${ay + 30 + broken * 20} ${ax + 140 - broken * 30} ${ay - 10 + broken * 40}`} strokeWidth={8} strokeDasharray="14 8" opacity={1 - broken} />
    <circle cx={ax + 190} cy={FLOOR_Y - 60} r={60} fill="#3a3a44" strokeWidth={7} />
    <text x={ax + 190} y={FLOOR_Y - 48} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={WHITE} stroke="none">
      TASK
    </text>
  </g>
);

// Monitor screens (monitor-local coordinates, screen is x −380..380, y −245..195)
export const SpreadsheetScreen: React.FC = () => (
  <g>
    <rect x={-380} y={-245} width={760} height={440} rx={16} fill="#eafbea" stroke="none" />
    <rect x={-380} y={-245} width={760} height={60} fill="#2f9e44" stroke="none" />
    {new Array(7).fill(true).map((_, r) => (
      <path key={`r${r}`} d={`M -380 ${-185 + r * 54} L 380 ${-185 + r * 54}`} stroke="#9bd3a5" strokeWidth={4} />
    ))}
    {new Array(5).fill(true).map((_, c) => (
      <path key={`c${c}`} d={`M ${-380 + (c + 1) * 152} -185 L ${-380 + (c + 1) * 152} 195`} stroke="#9bd3a5" strokeWidth={4} />
    ))}
    {new Array(6).fill(true).map((_, r) =>
      new Array(5).fill(true).map((__, c) => (
        <text key={`${r}${c}`} x={-304 + c * 152} y={-146 + r * 54} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#3a5a40" stroke="none">
          {String(((r * 7 + c * 13) % 90) + 10)}
        </text>
      )),
    )}
  </g>
);
export const FeedScreen: React.FC<{ readonly scroll: number }> = ({ scroll }) => (
  <g>
    <defs>
      <clipPath id="tb5-feed">
        <rect x={-380} y={-245} width={760} height={440} rx={16} />
      </clipPath>
    </defs>
    <rect x={-380} y={-245} width={760} height={440} rx={16} fill="#ffe3f0" stroke="none" />
    <g clipPath="url(#tb5-feed)">
      <g transform={`translate(0 ${-((scroll * 300) % 300)})`}>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${-150 + i * 300})`}>
            <rect x={-250} y={-120} width={500} height={250} rx={18} fill={WHITE} strokeWidth={5} />
            <circle cx={-200} cy={-80} r={24} fill={["#ff8fb1", "#4aa3ff", "#ffd36b", "#7bd389"][i]} strokeWidth={4} />
            <rect x={-150} y={-60} width={360} height={130} rx={10} fill={["#ffd6a5", "#c7e3ff", "#d8f5c8", "#f3d1ff"][i]} stroke="none" />
            <path d="M -210 100 C -230 80 -220 64 -206 72 C -192 64 -182 80 -206 102 Z" fill={RED} stroke="none" transform="translate(0 0)" />
          </g>
        ))}
      </g>
    </g>
  </g>
);

// ---------- The park (wide set, 0 – PARK_W) ----------
export const PARK_W = 2900;
export const Park: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <defs>
      <linearGradient id="tb5-park-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6cc4ff" />
        <stop offset="100%" stopColor="#e6f7ff" />
      </linearGradient>
    </defs>
    <rect x={-80} y={-80} width={PARK_W + 160} height={1240} fill="url(#tb5-park-sky)" stroke="none" />
    <circle cx={1500} cy={170} r={80} fill="#fff1a8" stroke="none" />
    {[300, 1100, 1900, 2600].map((cx, i) => (
      <g key={cx} transform={`translate(${cx + ((now * 12 + i * 90) % 200) - 100} ${120 + (i % 2) * 70})`}>
        <ellipse rx={110} ry={38} fill={WHITE} stroke="none" opacity={0.9} />
        <ellipse cx={50} cy={-24} rx={60} ry={34} fill={WHITE} stroke="none" opacity={0.9} />
      </g>
    ))}
    <path d={`M -80 760 Q 500 640 1100 740 T 2200 720 T ${PARK_W + 80} 730 L ${PARK_W + 80} 960 L -80 960 Z`} fill="#a8dc8c" stroke="none" />
    {/* trees */}
    {[1180, 2620].map((tx) => (
      <g key={tx}>
        <rect x={tx - 26} y={560} width={52} height={390} fill="#8a5a3c" strokeWidth={6} />
        <circle cx={tx} cy={500} r={150} fill="#4caf50" strokeWidth={7} />
        <circle cx={tx - 90} cy={570} r={90} fill="#43a047" strokeWidth={6} />
        <circle cx={tx + 95} cy={575} r={85} fill="#43a047" strokeWidth={6} />
      </g>
    ))}
    <rect x={-80} y={FLOOR_Y} width={PARK_W + 160} height={210} fill="#7cc36a" stroke="none" />
    <rect x={-80} y={FLOOR_Y + 34} width={PARK_W + 160} height={10} fill="#6bb35a" stroke="none" />
    <path d={`M -80 ${FLOOR_Y} L ${PARK_W + 80} ${FLOOR_Y}`} strokeWidth={6} />
    {/* office building at the left edge */}
    <rect x={-80} y={180} width={640} height={FLOOR_Y - 180} fill="#b8c4d6" strokeWidth={7} />
    {[0, 1, 2].map((r) =>
      [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={0 + c * 170} y={240 + r * 150} width={110} height={100} rx={8} fill="#dff1ff" strokeWidth={5} />),
    )}
    <rect x={150} y={110} width={280} height={80} rx={10} fill="#5b6472" strokeWidth={6} />
    <text x={290} y={166} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={WHITE} stroke="none">
      OFFICE
    </text>
  </g>
);

