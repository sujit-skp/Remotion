import React from "react";
import { useCurrentFrame } from "remotion";
import { Floor, Gradient } from "./backgrounds";
import { Draw, HandText } from "./draw";
import { FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE, ramp } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- Backgrounds ----------

export const Savanna: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="sav-bg" top="#ff9a5c" bottom="#ffd89a" />
    <circle cx={1500} cy={560} r={200} fill="#ffe6a8" stroke="none" opacity={0.9} />
    <path d={`M -80 ${FLOOR_Y - 120} Q 500 ${FLOOR_Y - 200} 1100 ${FLOOR_Y - 110} T 2000 ${FLOOR_Y - 140} L 2000 ${FLOOR_Y} L -80 ${FLOOR_Y} Z`} fill="#e0a45c" stroke="none" />
    {[260, 1640].map((x, i) => (
      <g key={x} transform={`translate(${x} ${FLOOR_Y - 20})`}>
        <path d="M 0 0 L 0 -260 M 0 -200 L -60 -280 M 0 -220 L 70 -300" strokeWidth={14} stroke="#6b4a2b" />
        <ellipse cx={0} cy={-310} rx={210} ry={50} fill="#5a8a3a" transform={`rotate(${Math.sin(now + i) * 1.5})`} />
      </g>
    ))}
    {new Array(14).fill(true).map((_, i) => (
      <path key={i} d={`M ${60 + i * 140} ${FLOOR_Y} q 10 -40 20 0 q 10 -50 20 0`} stroke="#b07a3a" strokeWidth={5} />
    ))}
    <Floor color="#d4a15a" stripe="#c38f4c" />
  </g>
);

export const Blueprint: React.FC = () => (
  <g>
    <Gradient id="bp-bg" top="#1f4f9e" bottom="#163a78" />
    <g stroke="#5b8be0" strokeWidth={2} opacity={0.55}>
      {new Array(21).fill(true).map((_, i) => (
        <path key={`v${i}`} d={`M ${i * 96} 0 L ${i * 96} 1080`} />
      ))}
      {new Array(12).fill(true).map((_, i) => (
        <path key={`h${i}`} d={`M 0 ${i * 96} L 1920 ${i * 96}`} />
      ))}
    </g>
  </g>
);

// ---------- Baboon ----------

export const Baboon: React.FC<Pos & { readonly crown?: boolean; readonly mood?: "calm" | "stressed" | "angry" | "paranoid"; readonly facing?: 1 | -1; readonly lookX?: number }> = ({
  x,
  y = FLOOR_Y,
  s = 1,
  crown = false,
  mood = "calm",
  facing = 1,
  lookX = 0,
}) => {
  const frame = useCurrentFrame();
  const shake = mood === "paranoid" ? Math.sin(frame * 1.7) * 4 : 0;
  const eyeR = mood === "paranoid" ? 11 : 8;
  const lx = lookX * 6;
  return (
    <g transform={`${at(x + shake, y, s)} scale(${facing} 1)`}>
      <path d="M 70 -80 Q 170 -120 150 -220 Q 140 -260 110 -250" strokeWidth={14} stroke="#8a5a34" />
      <path d="M -40 -40 L -60 0 M 40 -40 L 60 0" strokeWidth={14} stroke="#6b4a2b" />
      <ellipse cx={0} cy={-120} rx={90} ry={85} fill="#a8733f" />
      <path d="M -70 -150 L -110 -60 M 70 -150 L 110 -70" strokeWidth={14} stroke="#6b4a2b" />
      <circle cx={-70} cy={-265} r={22} fill="#e79a9a" />
      <circle cx={70} cy={-265} r={22} fill="#e79a9a" />
      <circle cx={0} cy={-250} r={78} fill="#a8733f" />
      <ellipse cx={10} cy={-230} rx={55} ry={48} fill="#f2b8a8" />
      <circle cx={-16 + lx} cy={-262} r={eyeR} fill={INK} stroke="none" />
      <circle cx={24 + lx} cy={-262} r={eyeR} fill={INK} stroke="none" />
      {mood === "angry" || mood === "paranoid" ? (
        <path d="M -34 -286 L -4 -276 M 42 -286 L 12 -276" strokeWidth={6} />
      ) : null}
      <ellipse cx={8} cy={-222} rx={22} ry={12} fill="#d98f80" strokeWidth={4} />
      {mood === "angry" ? (
        <path d="M -12 -200 L 30 -200 L 26 -190 L 20 -198 L 14 -190 L 8 -198 L 2 -190 L -4 -198 L -10 -190 Z" fill={WHITE} strokeWidth={3} />
      ) : mood === "stressed" ? (
        <path d="M -8 -196 Q 8 -206 26 -196" strokeWidth={5} />
      ) : (
        <path d="M -8 -202 Q 8 -190 26 -202" strokeWidth={5} />
      )}
      {crown && (
        <g transform="translate(0 -335)">
          <path d="M -50 20 L -58 -30 L -28 -4 L 0 -44 L 28 -4 L 58 -30 L 50 20 Z" fill={GOLD} strokeWidth={5} />
        </g>
      )}
    </g>
  );
};

// ---------- Props ----------

export const PuzzlePiece: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = "#51cf66" }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        d="M -100 -100 L -20 -100 Q -30 -150 0 -150 Q 30 -150 20 -100 L 100 -100 L 100 -20 Q 150 -30 150 0 Q 150 30 100 20 L 100 100 L 20 100 Q 30 50 0 50 Q -30 50 -20 100 L -100 100 L -100 20 Q -50 30 -50 0 Q -50 -30 -100 -20 Z"
        fill={color}
        strokeWidth={8}
      />
    </g>
  );

export const MapPin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M 0 0 C -60 -70 -60 -140 0 -140 C 60 -140 60 -70 0 0 Z" fill={RED} strokeWidth={6} />
      <circle cx={0} cy={-95} r={20} fill={WHITE} strokeWidth={4} />
      {label && <HandText x={0} y={40} text={label} size={44} />}
    </g>
  );

export const Thermometer: React.FC<{ readonly x: number; readonly y: number; readonly level: number; readonly s?: number; readonly label?: string }> = ({ x, y, level, s = 1, label }) => {
  const h = 380;
  const fill = level > 0.66 ? RED : level > 0.33 ? GOLD : GREEN;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={-h} width={68} height={h} rx={34} fill={WHITE} strokeWidth={7} />
      <rect x={-18} y={-h * level + 10} width={36} height={h * level - 10} rx={18} fill={fill} stroke="none" />
      <circle cx={0} cy={30} r={60} fill={fill} strokeWidth={7} />
      {[0.25, 0.5, 0.75].map((m) => (
        <path key={m} d={`M 34 ${-h * m} L 60 ${-h * m}`} strokeWidth={5} />
      ))}
      {label && <HandText x={0} y={130} text={label} size={44} />}
    </g>
  );
};

export const EgoBalloon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dent?: number }> = ({ x, y, s = 1, dent = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 150 Q -10 220 20 300" strokeWidth={4} />
    <path
      d={`M 0 -170 C 120 -170 150 -60 140 20 C 130 100 60 150 0 150 C -60 150 -130 100 -140 20 C -150 -60 ${-120 + dent * 80} ${-170 + dent * 60} 0 -170 Z`}
      fill="#ff8fb1"
      strokeWidth={7}
    />
    <text x={0} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={70} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
      EGO
    </text>
  </g>
);

export const Meteor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-60 - i * 10} ${-40 + i * 30} L ${-260 - i * 40} ${-200 + i * 30}`} stroke={["#ff6b3d", "#ffa94d", "#ffd43b"][i]} strokeWidth={26 - i * 6} />
    ))}
    <circle r={80} fill="#7a5a4a" strokeWidth={7} />
    <circle cx={-20} cy={-15} r={16} fill="#5a3f33" stroke="none" />
    <circle cx={25} cy={25} r={12} fill="#5a3f33" stroke="none" />
  </g>
);

// Circular feedback loop: nodes around a ring. `drawn` 0–1 draws the ring, `faded` hides nodes, `broken` snaps the ring
export const FeedbackLoop: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly labels: string[];
  readonly drawn: number;
  readonly faded?: number[];
  readonly broken?: number;
  readonly r?: number;
}> = ({ x, y, labels, drawn, faded = [], broken = 0, r = 300 }) => {
  const n = labels.length;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${broken * 40} ${broken * 10})`}>
        <Draw d={`M ${r} 0 A ${r} ${r} 0 0 1 ${-r} 0`} progress={Math.min(1, drawn * 2)} stroke="#8ce99a" strokeWidth={14} />
      </g>
      <g transform={`translate(${-broken * 40} ${-broken * 10})`}>
        <Draw d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0`} progress={Math.max(0, drawn * 2 - 1)} stroke="#8ce99a" strokeWidth={14} />
      </g>
      {labels.map((label, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        const f = faded[i] ?? 0;
        const show = ramp(drawn, i / n, i / n + 0.15);
        return (
          <g key={label} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r}) scale(${show})`} opacity={1 - f * 0.85}>
            <rect x={-150} y={-50} width={300} height={100} rx={20} fill={WHITE} strokeWidth={6} />
            <HandText x={0} y={2} text={label} size={44} />
          </g>
        );
      })}
    </g>
  );
};

export const ParkingMeter: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M 0 0 L 0 -300" strokeWidth={16} stroke="#6b7078" />
    <rect x={-70} y={-460} width={140} height={170} rx={40} fill="#9aa7b5" />
    <rect x={-48} y={-430} width={96} height={60} rx={10} fill="#dff4ff" strokeWidth={5} />
    <path d="M -20 -400 L 20 -410" stroke={RED} strokeWidth={6} />
    <rect x={-10} y={-350} width={20} height={36} rx={4} fill={INK} />
  </g>
);

export const Ticket: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly title?: string; readonly amount?: string }> = ({
  x,
  y,
  s = 1,
  rot = -6,
  title = "TICKET",
  amount = "$50",
}) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-110} y={-80} width={220} height={160} rx={8} fill="#fff4b0" strokeWidth={6} />
      <text x={0} y={-30} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={RED} stroke="none">
        {title}
      </text>
      <text x={0} y={40} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={52} fill={INK} stroke="none">
        {amount}
      </text>
    </g>
  );

export const BankStatement: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly highlight?: number }> = ({ x, y, s = 1, highlight = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(3) scale(${s})`}>
    <rect x={-260} y={-300} width={520} height={600} rx={12} fill={WHITE} strokeWidth={7} />
    <text x={-220} y={-230} fontFamily={TITLE_FONT} fontSize={40} fill="#1f63c6" stroke="none">
      BANK STATEMENT
    </text>
    {["Groceries   -$62", "Rent      -$900", "Coffee      -$4"].map((row, i) => (
      <text key={row} x={-220} y={-140 + i * 70} fontFamily={TITLE_FONT} fontSize={34} fill={INK} stroke="none">
        {row}
      </text>
    ))}
    <rect x={-240} y={90} width={480} height={80} rx={10} fill="#ffe3e3" stroke={RED} strokeWidth={6} opacity={0.3 + highlight * 0.7} />
    <text x={-220} y={145} fontFamily={TITLE_FONT} fontSize={38} fill={RED} stroke="none">
      OVERDRAFT FEE -$35
    </text>
  </g>
);

export const SpeedCamera: React.FC<Pos & { readonly flash?: boolean }> = ({ x, y = FLOOR_Y, s = 1, flash = false }) => (
  <g transform={at(x, y, s)}>
    <path d="M 0 0 L 0 -380" strokeWidth={16} stroke="#6b7078" />
    <rect x={-90} y={-470} width={180} height={110} rx={14} fill="#ffcc00" />
    <circle cx={-40} cy={-415} r={30} fill="#1b1b1b" strokeWidth={5} />
    {flash && <circle cx={-40} cy={-415} r={120} fill={WHITE} stroke="none" opacity={0.85} />}
  </g>
);

// Power cable plugged into a socket; `unplug` 0 → 1 pulls the plug out
export const Cable: React.FC<{ readonly x: number; readonly y: number; readonly unplug: number; readonly label?: string }> = ({ x, y, unplug, label = "SIGNAL" }) => {
  const off = unplug * 180;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-60} y={-80} width={120} height={160} rx={16} fill={WHITE} strokeWidth={7} />
      <rect x={-22} y={-40} width={10} height={30} fill={INK} stroke="none" />
      <rect x={12} y={-40} width={10} height={30} fill={INK} stroke="none" />
      <g transform={`translate(${off} ${-off * 0.4}) rotate(${unplug * 25})`}>
        <rect x={60} y={-50} width={110} height={100} rx={16} fill="#3a3a44" />
        <path d="M 170 0 Q 320 -40 420 60 Q 520 160 700 120" stroke="#3a3a44" strokeWidth={22} />
        <HandText x={400} y={-10} text={label} size={40} color={GOLD} />
      </g>
      {unplug > 0.2 && unplug < 1 &&
        [0, 1, 2].map((i) => <path key={i} d={`M 70 ${-30 + i * 30} l 30 ${-14 + i * 14}`} stroke={GOLD} strokeWidth={6} />)}
    </g>
  );
};

export const Threads: React.FC<{ readonly x: number; readonly y: number; readonly pull: number; readonly anchors: [number, number][] }> = ({ x, y, pull, anchors }) => (
  <g>
    {anchors.map(([ax, ay], i) => {
      const mx = ax + (x - ax) * 0.5 + Math.sin(i) * 120 * (1 - pull);
      const my = ay + (y - ay) * 0.5 + Math.cos(i) * 120 * (1 - pull);
      return <path key={i} d={`M ${ax} ${ay} Q ${mx} ${my} ${x} ${y}`} stroke={["#ff6b6b", "#ffd43b", "#51cf66", "#4dabf7", "#cc5de8"][i % 5]} strokeWidth={8} />;
    })}
  </g>
);
