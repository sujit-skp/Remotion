// Story 17.3 (Dark Levels) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film's script.
//  1 8 LEVELS (the ladder of tactics) · 2 A FREE 10¢ COKE → 2× THE RAFFLE TICKETS (Regan 1971) ·
//  3 SAME MAN: 33% → 89% IN A UNIFORM (Bickman 1974) · 4 SLOW IT DOWN · NAME THE TACTIC + "Full video on the channel now ▶".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Ethan, INK, PAL } from "./lib/cast";
import { STEP_C } from "./lib/sets1";
import { TACTICS } from "./lib/sets8";

const Frame: React.FC<{ readonly bg: string; readonly n: number; readonly title: string; readonly title2?: string; readonly caption: string; readonly numColor?: string; readonly children: React.ReactNode }> = ({ bg, n, title, title2, caption, numColor = "#fff", children }) => {
  const capSize = caption.length > 64 ? 26 : caption.length > 52 ? 30 : 34;
  return (
    <div style={{ position: "absolute", inset: 0, background: bg }}>
      <svg viewBox="0 0 1080 1080" width={1080} height={1080}>
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          {children}
          <text x={540} y={140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={80} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">
            {title}
          </text>
          {title2 && (
            <text x={540} y={232} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={60} fill="#ffd34e" stroke={INK} strokeWidth={16} paintOrder="stroke">
              {title2}
            </text>
          )}
          <rect x={60} y={900} width={960} height={86} rx={22} fill="#fbf4e2" />
          <text x={540} y={954} textAnchor="middle" fontFamily={HAND_FONT} fontSize={capSize} fill={PAL.navy} stroke="none">
            {caption}
          </text>
          <rect x={60} y={1006} width={330} height={50} rx={14} fill={PAL.navy} stroke="none" />
          <text x={225} y={1041} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#fff" stroke="none">
            BAZINGA REALITY
          </text>
          <text x={1010} y={1044} textAnchor="end" fontFamily={TITLE_FONT} fontSize={34} fill={numColor} stroke="none">
            {n}/4
          </text>
        </g>
      </svg>
    </div>
  );
};
const Txt: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, size = 34, c = PAL.navy, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

// 1 · hook: the eight levels as a ladder (the film's tactics, bottom = Level 1)
export const Post1: React.FC = () => (
  <Frame bg="#5b4fb0" n={1} title="8 LEVELS" title2="OF DARK MANIPULATION" caption="From a free soda to doubting your own memory.">
    <rect x={150} y={270} width={16} height={600} fill="#c98b5c" stroke={INK} strokeWidth={4} />
    <rect x={250} y={270} width={16} height={600} fill="#c98b5c" stroke={INK} strokeWidth={4} />
    {TACTICS.map((t, i) => {
      const y = 830 - i * 72;
      return (
        <g key={t}>
          <rect x={158} y={y - 9} width={100} height={18} rx={5} fill={STEP_C[i]} stroke={INK} strokeWidth={3} />
          <rect x={300} y={y - 27} width={64 + (t.length + 4) * 17.6} height={54} rx={14} fill="#fbf4e2" stroke={INK} strokeWidth={3} />
          <circle cx={324} cy={y} r={13} fill={STEP_C[i]} stroke={INK} strokeWidth={2.5} />
          <Txt x={346} y={y + 10} t={`${i + 1} · ${t}`} size={27} anchor="start" />
        </g>
      );
    })}
    <Ethan x={905} y={870} scale={1.2} facing={-1} expression="worried" />
  </Frame>
);

// 2 · Level 1: Regan (1971) — a free 10¢ Coke, twice as many raffle tickets
const Bottle: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={3}>
    <path d="M -14 -150 L 14 -150 L 16 -100 Q 46 -70 46 -20 L 46 120 Q 46 140 26 140 L -26 140 Q -46 140 -46 120 L -46 -20 Q -46 -70 -16 -100 Z" fill="#5b2e1c" />
    <rect x={-18} y={-166} width={36} height={18} rx={4} fill="#e5383b" />
    <rect x={-46} y={0} width={92} height={56} fill="#e5383b" />
    <path d="M -30 -110 Q -36 -60 -34 -10" fill="none" stroke="#ffffff" strokeWidth={6} opacity={0.5} />
  </g>
);
const Ticket: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={10} fill="#ffd34e" stroke={INK} strokeWidth={4} />
    <path d="M -46 -40 L -46 40" stroke={INK} strokeWidth={3} strokeDasharray="8 8" />
    <Txt x={18} y={12} t="25¢" size={36} />
  </g>
);
export const Post2: React.FC = () => (
  <Frame bg="#e0663a" n={2} title="A FREE 10¢ COKE" title2="2× THE RAFFLE TICKETS" caption="Regan, 1971. Counter-move: separate the gift from the ask.">
    <Bottle x={250} y={560} s={1.5} />
    <rect x={150} y={790} width={200} height={60} rx={14} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
    <Txt x={250} y={832} t="FREE" size={36} />
    <path d="M 410 560 L 520 560" stroke="#fff" strokeWidth={10} />
    <path d="M 505 535 L 540 560 L 505 585 Z" fill="#fff" stroke="none" />
    <Ticket x={680} y={420} r={-8} />
    <Ticket x={860} y={470} r={6} />
    <Ticket x={690} y={560} r={4} />
    <Ticket x={870} y={620} r={-6} />
    <rect x={620} y={700} width={330} height={66} rx={18} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
    <Txt x={785} y={746} t="TWICE AS MANY" size={36} />
  </Frame>
);

// 3 · Level 5: Bickman (1974) — the same man, 33% vs 89%
export const Post3: React.FC = () => {
  const base = 820;
  const bar = (x: number, v: number, c: string, top: string, label: string) => (
    <g>
      <rect x={x} y={base - v * 4.6} width={220} height={v * 4.6} rx={14} fill={c} stroke={INK} strokeWidth={4} />
      <Txt x={x + 110} y={base - v * 4.6 - 24} t={top} size={60} c="#fff" />
      <rect x={x - 20} y={base + 14} width={260} height={56} rx={14} fill="#fbf4e2" stroke={INK} strokeWidth={4} />
      <Txt x={x + 110} y={base + 54} t={label} size={30} />
    </g>
  );
  return (
    <Frame bg="#2f6f9f" n={3} title="SAME MAN" title2="33% → 89% IN A UNIFORM" caption="Bickman, 1974. Counter-move: strip away the uniform, judge the logic.">
      {bar(160, 33, "#2563eb", "33%", "JACKET + TIE")}
      {bar(520, 89, "#f08a24", "89%", "GUARD'S UNIFORM")}
      <path d={`M 120 ${base} L 800 ${base}`} stroke="#fff" strokeWidth={5} />
      <Ethan x={960} y={870} scale={1.0} facing={-1} expression="shock" />
    </Frame>
  );
};

// 4 · the finale: speed control, name the tactic and the strings fall
export const Post4: React.FC = () => {
  const x = 420;
  const y = 560;
  const r = 110;
  return (
    <Frame bg="#3f8f6a" n={4} title="SLOW IT DOWN" title2="NAME THE TACTIC" caption="Full video on the channel now ▶">
      {[-60, 0, 60].map((d) => (
        <g key={d} transform={`translate(0 70) rotate(${d > 0 ? 14 : d < 0 ? -14 : 4} ${x + d} ${y - 80})`} opacity={0.55}>
          <path d={`M ${x + d * 0.6} 270 L ${x + d} ${y - r * 0.55 - 40}`} stroke="#ff2e88" strokeWidth={12} opacity={0.4} />
          <path d={`M ${x + d * 0.6} 270 L ${x + d} ${y - r * 0.55 - 40}`} stroke={INK} strokeWidth={4} strokeDasharray="14 10" />
        </g>
      ))}
      <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}>
        <path d={`M 0 ${r * 0.9} C ${-r * 1.6} ${-r * 0.1} ${-r * 0.7} ${-r * 1.15} 0 ${-r * 0.42} C ${r * 0.7} ${-r * 1.15} ${r * 1.6} ${-r * 0.1} 0 ${r * 0.9} Z`} fill="#ff5d7a" />
        <path d={`M ${-r * 0.55} ${-r * 0.4} q 14 -18 34 -16`} fill="none" stroke="#ffffff" strokeWidth={9} />
      </g>
      <rect x={250} y={770} width={340} height={66} rx={18} fill="#fff2a8" stroke={INK} strokeWidth={4} />
      <Txt x={420} y={815} t="NAMED: DARVO" size={36} />
      <Ethan x={850} y={870} scale={1.2} facing={-1} expression="happy" />
    </Frame>
  );
};

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "DL-Post1", C: Post1 },
  { id: "DL-Post2", C: Post2 },
  { id: "DL-Post3", C: Post3 },
  { id: "DL-Post4", C: Post4 },
];
