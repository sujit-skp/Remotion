// Story 17 (Witness) thumbnails — drawn from the film's own street, cast and studies. 1920×1080 → --scale=4 → 8K PNG.
// Logo top-left via branded() (thumbs-entry.tsx): it covers x 24–168 / y 16–160, so nothing sits there; nothing important
// bottom-right (YouTube's timestamp, x > 1680 / y > 960).
//  TW-Thumb1 "SAME CRASH?"   — Bea and Vic in front of the street, two clouds: CRASH! vs a phone with "?" (what each believes).
//  TW-Thumb2 "ONE WORD"      — two speedometers: HIT ≈ 32 mph vs SMASHED ≈ 41 mph (Loftus & Palmer 1974, as in the film).
//  TW-Thumb3 "HIS HANDS?"    — the cab window close-up: the driver's silhouette, everything below the window edge = "?".
//  TW-Thumb4 "BROKEN GLASS?" — the film's car: no glass anywhere; a witness's memory cloud full of shattered glass.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bea, INK, Vic } from "./lib/cast";
import { AFTER, CAR, Street, Y } from "./lib/street";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Scene: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);
/** Heavy headline: thick black outline + shadow. */
const Big: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly c?: string; readonly anchor?: "start" | "middle" | "end"; readonly stroke?: number }> = ({ x, y, t, size, c = "#ffffff", anchor = "middle", stroke = 22 }) => (
  <g>
    <text x={x + 7} y={y + 9} textAnchor={anchor} fontFamily={HEAVY} fontWeight={900} fontSize={size} letterSpacing={-1} fill="#000" stroke="#000" strokeWidth={stroke + 2} strokeLinejoin="round" paintOrder="stroke" opacity={0.7}>
      {t}
    </text>
    <text x={x} y={y} textAnchor={anchor} fontFamily={HEAVY} fontWeight={900} fontSize={size} letterSpacing={-1} fill={c} stroke="#000" strokeWidth={stroke} strokeLinejoin="round" paintOrder="stroke">
      {t}
    </text>
  </g>
);
const Lbl: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly c?: string }> = ({ x, y, t, size, c = "#111" }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);
/** A thought cloud (centre x, y; size w × h) with a trail of puffs down to (tx, ty). */
export const Thought: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly children?: React.ReactNode }> = ({ x, y, w, h, tx, ty, children }) => {
  const puffs = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return { cx: x + Math.cos(a) * w * 0.42, cy: y + Math.sin(a) * h * 0.38, r: Math.min(w, h) * 0.26 };
  });
  return (
    <g>
      {[0.35, 0.6, 0.8].map((k, i) => (
        <circle key={i} cx={tx + (x - tx) * k} cy={ty + (y + h * 0.4 - ty) * k} r={10 + i * 9} fill="#ffffff" stroke={INK} strokeWidth={4} />
      ))}
      {puffs.map((p, i) => (
        <circle key={i} cx={p.cx} cy={p.cy} r={p.r} fill="#ffffff" stroke={INK} strokeWidth={5} />
      ))}
      <ellipse cx={x} cy={y} rx={w * 0.46} ry={h * 0.42} fill="#ffffff" stroke="none" />
      {children}
    </g>
  );
};
export const Burst: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly c: string }> = ({ x, y, r, c }) => {
  const pts = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const rr = i % 2 === 0 ? r : r * 0.66;
    return `${x + Math.cos(a) * rr},${y + Math.sin(a) * rr * 0.8}`;
  }).join(" ");
  return <polygon points={pts} fill={c} stroke={INK} strokeWidth={5} />;
};
export const PhoneIcon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-48} y={-86} width={96} height={172} rx={16} fill="#2b2d33" stroke={INK} strokeWidth={4} />
    <rect x={-38} y={-70} width={76} height={128} rx={6} fill="#8fd0f2" stroke="none" />
    <circle cx={0} cy={70} r={7} fill="#5b5f6b" stroke="none" />
  </g>
);

// ------------------------------------------------------------------ 1 · SAME CRASH?
export const Thumb1: React.FC = () => (
  <Scene bg="#bfe3f5">
    <g opacity={0.85}>
      <Street s={AFTER} now={0} o={{ bea: false, vic: null }} />
    </g>
    <Thought x={520} y={440} w={540} h={300} tx={460} ty={640}>
      <Burst x={520} y={440} r={150} c="#ffd23f" />
      <Lbl x={520} y={466} t="CRASH!" size={66} c="#d62828" />
    </Thought>
    <Thought x={1380} y={440} w={500} h={300} tx={1440} ty={640}>
      <PhoneIcon x={1320} y={440} s={0.95} />
      <Lbl x={1450} y={475} t="?" size={140} c="#d62828" />
    </Thought>
    <Bea x={440} y={1050} scale={1.2} facing={1} expression="shock" />
    <Vic x={1440} y={1050} scale={1.2} facing={-1} expression="angry" />
    <Big x={960} y={190} t="SAME CRASH?" size={150} c="#ffd23f" />
  </Scene>
);

// ------------------------------------------------------------------ 2 · ONE WORD (HIT 32 vs SMASHED 41 mph)
export const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly mph: number; readonly word: string; readonly c: string; readonly big?: boolean }> = ({ x, y, mph, word, c, big }) => {
  const R = 250;
  const a = Math.PI * (1 - mph / 60); // 0..60 mph across the half dial
  const nx = x + Math.cos(a) * (R - 40);
  const ny = y - Math.sin(a) * (R - 40);
  return (
    <g>
      <path d={`M ${x - R} ${y} A ${R} ${R} 0 0 1 ${x + R} ${y} Z`} fill="#ffffff" stroke={INK} strokeWidth={8} />
      {[0, 10, 20, 30, 40, 50, 60].map((m) => {
        const b = Math.PI * (1 - m / 60);
        return <path key={m} d={`M ${x + Math.cos(b) * (R - 8)} ${y - Math.sin(b) * (R - 8)} L ${x + Math.cos(b) * (R - 40)} ${y - Math.sin(b) * (R - 40)}`} stroke={INK} strokeWidth={6} />;
      })}
      <path d={`M ${x} ${y} L ${nx} ${ny}`} stroke={c} strokeWidth={16} />
      <circle cx={x} cy={y} r={24} fill={INK} stroke="none" />
      <Lbl x={x} y={y - R - 28} t={`${mph} MPH`} size={big ? 72 : 60} c={INK} />
      <rect x={x - (big ? 290 : 230)} y={y + 34} width={big ? 580 : 460} height={big ? 130 : 110} rx={20} fill={c} stroke={INK} strokeWidth={6} />
      <Lbl x={x} y={y + (big ? 124 : 112)} t={word} size={big ? 84 : 76} c="#ffffff" />
    </g>
  );
};
export const Thumb2: React.FC = () => (
  <Scene bg="#ffe9b8">
    <Gauge x={520} y={640} mph={32} word="HIT" c="#5b8fd6" />
    <Gauge x={1360} y={640} mph={41} word="SMASHED" c="#d62828" big />
    <Big x={940} y={672} t="≠" size={150} c="#ffffff" stroke={16} />
    <Big x={960} y={200} t="ONE WORD" size={170} c="#ffd23f" />
  </Scene>
);

// ------------------------------------------------------------------ 3 · HIS HANDS? (cab window close-up)
const CAB_FX = CAR.rear; // AFTER: the van's front rests on the car's rear
const WIN_B = Y.lane - 340 + 166; // the cab window's lower edge
export const Thumb3: React.FC = () => {
  const fx = CAB_FX - 230;
  const fy = WIN_B - 90;
  const z = 1.8;
  return (
    <Scene bg="#bfe3f5">
      <g transform={`translate(760 560) scale(${z}) translate(${-fx} ${-fy})`}>
        <Street s={AFTER} now={0} o={{ vic: null }} />
        <path d={`M ${CAB_FX - 165} ${WIN_B} L ${CAB_FX - 25} ${WIN_B}`} stroke="#d62828" strokeWidth={4} strokeDasharray="9 6" />
        <rect x={CAB_FX - 160} y={WIN_B + 6} width={128} height={70} rx={6} fill="#1d2b55" opacity={0.55} stroke="none" />
        <text x={CAB_FX - 96} y={WIN_B + 62} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={56} fill="#ffd23f" stroke="#000" strokeWidth={4} paintOrder="stroke">
          ?
        </text>
      </g>
      <Big x={1450} y={250} t="HIS" size={170} c="#ffffff" />
      <Big x={1450} y={430} t="HANDS?" size={170} c="#ffd23f" />
    </Scene>
  );
};

// ------------------------------------------------------------------ 4 · BROKEN GLASS? (memory vs the film)
const Shards: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g>
    {[
      [-120, -40, -60, -90, -20, -10],
      [-20, -10, 60, -100, 90, 0],
      [90, 0, 140, 60, 40, 60],
      [-120, -40, -20, -10, -90, 60],
      [-90, 60, -20, -10, 40, 60],
    ].map((p, i) => (
      <polygon key={i} points={`${x + p[0]},${y + p[1]} ${x + p[2]},${y + p[3]} ${x + p[4]},${y + p[5]}`} fill="#cfefff" stroke={INK} strokeWidth={5} />
    ))}
    {[
      [-170, 90, -140, 70, -150, 110],
      [160, 100, 190, 80, 200, 115],
      [10, 110, 40, 95, 30, 125],
    ].map((p, i) => (
      <polygon key={`s${i}`} points={`${x + p[0]},${y + p[1]} ${x + p[2]},${y + p[3]} ${x + p[4]},${y + p[5]}`} fill="#cfefff" stroke={INK} strokeWidth={4} />
    ))}
  </g>
);
export const Thumb4: React.FC = () => (
  <Scene bg="#e9f4dc">
    {/* the film's car, untouched: no glass anywhere */}
    <g transform="translate(300 700) scale(1.5)">
      <path d="M 0 120 L 0 60 Q 10 40 60 36 L 120 0 L 300 0 L 380 40 Q 440 48 450 80 L 450 120 Z" fill="#c9ccd2" stroke={INK} strokeWidth={4} />
      <path d="M 135 12 L 290 12 L 350 44 L 110 44 Z" fill="#a9d6ef" stroke={INK} strokeWidth={3} />
      <circle cx={95} cy={122} r={34} fill="#2b2d33" stroke={INK} strokeWidth={3} />
      <circle cx={360} cy={122} r={34} fill="#2b2d33" stroke={INK} strokeWidth={3} />
      <circle cx={95} cy={122} r={14} fill="#c9ccd2" stroke="none" />
      <circle cx={360} cy={122} r={14} fill="#c9ccd2" stroke="none" />
    </g>
    <rect x={430} y={960} width={420} height={70} rx={14} fill="#ffffff" stroke={INK} strokeWidth={4} />
    <Lbl x={640} y={1010} t="THE FILM" size={46} c="#2f6f3f" />
    <Thought x={1200} y={430} w={640} h={420} tx={1420} ty={640}>
      <Shards x={1200} y={420} />
    </Thought>
    <Vic x={1480} y={1040} scale={1.4} facing={-1} expression="shock" />
    <Big x={960} y={190} t="BROKEN GLASS?" size={140} c="#ffd23f" />
  </Scene>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "TW-Thumb1", C: Thumb1 },
  { id: "TW-Thumb2", C: Thumb2 },
  { id: "TW-Thumb3", C: Thumb3 },
  { id: "TW-Thumb4", C: Thumb4 },
];
