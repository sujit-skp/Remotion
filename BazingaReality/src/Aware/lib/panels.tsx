// Story 08 pieces that are new for this story: the four doors (Open Gate, Mirror, Old Alarm, Bill), the INSIDE/OUTSIDE
// panel (a needle, never invented heart-rate numbers), the RADAR dial, the radar sweep and the dashed target ring.
import React from "react";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { GOLD, Txt } from "./ui";

const INK = PAL.ink;
const O = {
  stroke: INK,
  strokeWidth: 2.2,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};

// ---------------------------------------------------------------- the spine: four doors
/** The four reasons a wide-open radar wears you out (named in the turn, lit chapter by chapter). */
export const DOORS = [
  { name: "OPEN GATE", color: PAL.sky },
  { name: "THE MIRROR", color: PAL.lavender },
  { name: "OLD ALARM", color: PAL.orange },
  { name: "THE BILL", color: PAL.mustard },
] as const;

/** Door icons: 0 a gate standing open, 1 a hand mirror, 2 a bell alarm clock, 3 a long receipt. Centre (x, y). */
export const DoorIcon: React.FC<{
  readonly i: number;
  readonly x: number;
  readonly y: number;
  readonly s?: number;
}> = ({ i, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} fill="none">
    {i === 0 && (
      <g>
        <path d="M -44 34 L -44 -34 M 44 34 L 44 -34" strokeWidth={5} />
        <path d="M -44 -26 L -8 -16 L -8 30 L -44 30 Z" fill={PAL.paper} />
        <path
          d="M -38 -18 L -38 26 M -26 -15 L -26 28 M -16 -13 L -16 29"
          strokeWidth={2}
        />
        {[-20, -2, 16].map((dy) => (
          <circle
            key={dy}
            cx={22}
            cy={dy}
            r={4}
            fill={PAL.mustard}
            strokeWidth={1.4}
          />
        ))}
      </g>
    )}
    {i === 1 && (
      <g>
        <path d="M 0 24 L 0 46" stroke={INK} strokeWidth={14} />
        <path d="M 0 24 L 0 46" stroke={GOLD} strokeWidth={9} />
        <ellipse cx={0} cy={-10} rx={28} ry={34} fill={GOLD} />
        <ellipse cx={0} cy={-10} rx={20} ry={26} fill={PAL.skyLight} />
        <path d="M -8 -24 L 6 -10" stroke={PAL.paper} strokeWidth={4} />
      </g>
    )}
    {i === 2 && (
      <g>
        <circle cx={-22} cy={-30} r={12} fill={PAL.mustard} />
        <circle cx={22} cy={-30} r={12} fill={PAL.mustard} />
        <path d="M -20 28 L -28 42 M 20 28 L 28 42" strokeWidth={4} />
        <circle cx={0} cy={0} r={32} fill={PAL.paper} />
        <path d="M 0 0 L 0 -20 M 0 0 L 14 6" strokeWidth={3} />
      </g>
    )}
    {i === 3 && (
      <g>
        <path
          d="M -24 -40 L 24 -40 L 24 34 L 16 40 L 8 34 L 0 40 L -8 34 L -16 40 L -24 34 Z"
          fill={PAL.paper}
        />
        {[-28, -16, -4, 8].map((ly) => (
          <path key={ly} d={`M -14 ${ly} L 14 ${ly}`} strokeWidth={2} />
        ))}
        <path d="M -14 22 L 14 22" strokeWidth={3.4} />
      </g>
    )}
  </g>
);

/** The four doors in a row (centre-bottom at x, y). `lit` 0–1 per door glows it; `open` 0–1 swings the leaf. */
export const FourDoors: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly lit?: readonly number[];
  readonly open?: readonly number[];
  readonly s?: number;
}> = ({ x = 960, y = 820, lit = [1, 1, 1, 1], open = [0, 0, 0, 0], s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {DOORS.map((d, i) => {
      const dx = (i - 1.5) * 330;
      const l = lit[i] ?? 0;
      const o = open[i] ?? 0;
      const leaf = 208 * (1 - 0.8 * o);
      return (
        <g key={d.name}>
          <rect
            x={dx - 130}
            y={-470}
            width={260}
            height={490}
            rx={30}
            fill={d.color}
            opacity={0.4 * l}
            stroke="none"
          />
          <rect
            x={dx - 110}
            y={-450}
            width={220}
            height={450}
            rx={16}
            fill="#2d2f45"
            {...O}
          />
          <rect
            x={dx - 104}
            y={-444}
            width={leaf}
            height={438}
            rx={12}
            fill={l > 0.05 ? d.color : "#b8bccb"}
            {...O}
          />
          <circle
            cx={dx - 104 + leaf - 26}
            cy={-220}
            r={9}
            fill={GOLD}
            {...O}
          />
          <g opacity={0.35 + 0.65 * l}>
            <DoorIcon i={i} x={dx - 104 + leaf / 2} y={-330} s={1 - 0.6 * o} />
          </g>
          <rect
            x={dx - 120}
            y={-520}
            width={240}
            height={52}
            rx={12}
            fill={PAL.paper}
            {...O}
          />
          <Txt x={dx} y={-483} t={d.name} size={30} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- INSIDE / OUTSIDE panel
/** Docked card (top-left corner at x, y; 440 × 250): OUTSIDE = a calm face + one word; INSIDE = a heart over a needle
 *  from calm to alarm. `inside` 0–1 = needle; `beat` 0–1 pulses the heart. No numbers (Ethan is fictional). */
export const InsidePanel: React.FC<{
  readonly x?: number;
  readonly y?: number;
  readonly outside?: string;
  readonly inside: number;
  readonly beat?: number;
  readonly s?: number;
}> = ({ x = 1420, y = 60, outside = "CALM", inside, beat = 0, s = 1 }) => {
  const v = Math.max(0, Math.min(1, inside));
  const a = ((-90 + 180 * v) * Math.PI) / 180; // -90° = calm (left) … +90° = alarm (right)
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect
        x={8}
        y={8}
        width={440}
        height={250}
        rx={24}
        fill={INK}
        opacity={0.15}
        stroke="none"
      />
      <rect
        x={0}
        y={0}
        width={440}
        height={250}
        rx={24}
        fill={PAL.paper}
        {...O}
      />
      <path
        d="M 220 16 L 220 234"
        {...O}
        strokeWidth={1.6}
        strokeDasharray="6 8"
      />
      <Txt x={110} y={44} t="OUTSIDE" size={26} color={PAL.navy} />
      <g {...O}>
        <circle cx={110} cy={118} r={44} fill={PAL.sand} />
        <circle cx={96} cy={110} r={4} fill={INK} stroke="none" />
        <circle cx={124} cy={110} r={4} fill={INK} stroke="none" />
        <path d="M 92 132 Q 110 146 128 132" fill="none" />
      </g>
      <Txt
        x={110}
        y={208}
        t={outside}
        size={outside.length > 9 ? 24 : 30}
        color={PAL.blue}
      />
      <Txt x={330} y={44} t="INSIDE" size={26} color={PAL.navy} />
      <g transform="translate(330 176)" {...O}>
        <path
          d="M -78 0 A 78 78 0 0 1 24.1 -74.2"
          fill="none"
          stroke={PAL.sky}
          strokeWidth={14}
          strokeLinecap="butt"
        />
        <path
          d="M 24.1 -74.2 A 78 78 0 0 1 78 0"
          fill="none"
          stroke={PAL.bad}
          strokeWidth={14}
          strokeLinecap="butt"
        />
        <path
          d={`M 0 0 L ${66 * Math.sin(a)} ${-66 * Math.cos(a)}`}
          stroke={INK}
          strokeWidth={5}
        />
        <circle cx={0} cy={0} r={8} fill={INK} />
        <g transform={`translate(0 42) scale(${1 + 0.18 * beat})`}>
          <path
            d="M 0 10 C -24 -6 -13 -27 0 -16 C 13 -27 24 -6 0 10 Z"
            fill={v > 0.6 ? PAL.bad : PAL.coral}
          />
        </g>
      </g>
      <Txt
        x={262}
        y={208}
        t="calm"
        size={22}
        color={PAL.blue}
        font={HAND_FONT}
      />
      <Txt
        x={398}
        y={208}
        t="alarm"
        size={22}
        color={PAL.bad}
        font={HAND_FONT}
      />
    </g>
  );
};

// ---------------------------------------------------------------- RADAR dial (turn → Ch 1 lock → Ch 8 knob)
/** A big dial from LOW to MAX; `v` 0–1 = pointer; `lock` 0–1 drops a padlock on it (Ch 1). Centre (x, y). */
export const RadarDial: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly v: number;
  readonly lock?: number;
  readonly s?: number;
}> = ({ x, y, v, lock = 0, s = 1 }) => {
  const a = -135 + 270 * Math.max(0, Math.min(1, v));
  const l = Math.max(0, Math.min(1, lock));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <circle cx={0} cy={0} r={150} fill={PAL.navy} />
      <circle cx={0} cy={0} r={128} fill={PAL.paper} />
      {Array.from({ length: 11 }, (_, k) => {
        const t = ((-135 + k * 27) * Math.PI) / 180;
        return (
          <path
            key={k}
            d={`M ${Math.sin(t) * 104} ${-Math.cos(t) * 104} L ${Math.sin(t) * 120} ${-Math.cos(t) * 120}`}
            strokeWidth={k % 5 ? 2 : 4}
          />
        );
      })}
      <Txt x={-44} y={92} t="LOW" size={24} color={PAL.blue} />
      <Txt x={44} y={92} t="MAX" size={24} color={PAL.bad} />
      <Txt x={0} y={120} t="RADAR" size={24} color={PAL.navy} />
      <g transform={`rotate(${a})`}>
        <path d="M -10 0 L 0 -70 L 10 0 Z" fill={PAL.coral} />
      </g>
      <circle cx={0} cy={0} r={22} fill={PAL.mustard} />
      {l > 0 && (
        <g opacity={l} transform={`translate(70 ${70 - 30 * l})`}>
          <path
            d="M -24 0 L -24 -20 Q -24 -46 0 -46 Q 24 -46 24 -20 L 24 0"
            fill="none"
            strokeWidth={9}
          />
          <path
            d="M -24 0 L -24 -20 Q -24 -46 0 -46 Q 24 -46 24 -20 L 24 0"
            fill="none"
            strokeWidth={5}
            stroke="#b8bccb"
          />
          <rect x={-38} y={-6} width={76} height={58} rx={10} fill={GOLD} />
          <circle cx={0} cy={20} r={7} fill={INK} stroke="none" />
        </g>
      )}
    </g>
  );
};

/** Dotted radar sweep circling a point (e.g. Ethan's head). `p` 0–1 = sweep progress (one turn). */
export const RadarSweep: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly p: number;
  readonly color?: string;
}> = ({ x, y, r, p, color = PAL.teal }) => (
  <g>
    <circle
      cx={x}
      cy={y}
      r={r}
      fill="none"
      stroke={color}
      strokeWidth={4}
      strokeDasharray="4 14"
      strokeLinecap="round"
      opacity={0.75}
    />
    <g transform={`rotate(${p * 360} ${x} ${y})`}>
      <path
        d={`M ${x} ${y} L ${x} ${y - r} A ${r} ${r} 0 0 0 ${x - r * Math.sin(0.6)} ${y - r * Math.cos(0.6)} Z`}
        fill={color}
        opacity={0.2}
        stroke="none"
      />
      <path
        d={`M ${x} ${y} L ${x} ${y - r}`}
        stroke={color}
        strokeWidth={5}
        strokeLinecap="round"
      />
    </g>
  </g>
);

/** The dashed target ring (the bible's strokeDasharray "18 14"), drawn on by `p` 0–1, slowly spinning by `spin` degrees. */
export const TargetRing: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly r: number;
  readonly p: number;
  readonly spin?: number;
  readonly color?: string;
  readonly label?: string;
}> = ({ x, y, r, p, spin = 0, color = PAL.orange, label }) => (
  <g>
    <g transform={`rotate(${spin} ${x} ${y})`}>
      {p > 0.001 && (
        <circle
          cx={x}
          cy={y}
          r={r * (1.3 - 0.3 * Math.min(1, p))}
          fill="none"
          stroke={color}
          strokeWidth={7}
          strokeDasharray="18 14"
          opacity={Math.min(1, p * 1.6)}
        />
      )}
    </g>
    {label && p >= 1 && (
      <g>
        <rect
          x={x - label.length * 10 - 24}
          y={y + r + 16}
          width={label.length * 20 + 48}
          height={54}
          rx={14}
          fill={PAL.paper}
          {...O}
        />
        <Txt x={x} y={y + r + 54} t={label} size={30} />
      </g>
    )}
  </g>
);
