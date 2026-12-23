// Story 17.1 (Dopamine) community-post cards — 1080×1080 → --scale=2 → 2160×2160 PNG. Facts only from the film's script.
//  1 DOPAMINE ≠ PLEASURE (hook: wanting vs liking, Berridge) · 2 THE SEESAW (gremlins on the pain side, Lembke) ·
//  3 ABOUT 4 WEEKS, NOT 24 HOURS (Lembke; the four phases) · 4 THREE RULES + "Full video on the channel now ▶".
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Ethan, INK, PAL, Phone } from "./lib/cast";
import { Gremlin, SAW, Seesaw, beamAt } from "./lib/sets6";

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
const Label: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number; readonly anchor?: "start" | "middle" | "end" }> = ({ x, y, t, c = PAL.navy, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={TITLE_FONT} fontSize={size} fill={c} stroke="#fff" strokeWidth={8} paintOrder="stroke">
    {t}
  </text>
);

// 1 · hook: wanting vs liking (the 2-hour scroll: liking checked out, wanting still floored)
const Meter: React.FC<{ readonly x: number; readonly label: string; readonly level: number; readonly c: string }> = ({ x, label, level, c }) => {
  const top = 330;
  const h = 440;
  return (
    <g>
      <rect x={x - 70} y={top} width={140} height={h} rx={20} fill="#ffffff" stroke={INK} strokeWidth={5} />
      <rect x={x - 58} y={top + 12 + (h - 24) * (1 - level)} width={116} height={(h - 24) * level} rx={12} fill={c} stroke="none" />
      <Label x={x} y={top + h + 56} t={label} size={40} />
    </g>
  );
};
export const Post1: React.FC = () => (
  <Frame bg="#3f6fb5" n={1} title="DOPAMINE ≠ PLEASURE" title2="IT'S THE WANTING" caption="Dopamine drives craving and pursuit, not the good feeling itself.">
    <Meter x={600} label="WANTING" level={0.95} c={PAL.orange} />
    <Meter x={860} label="LIKING" level={0.12} c={PAL.blue} />
    <Ethan x={270} y={860} scale={1.25} facing={1} expression="worried" hold={<Phone x={0} y={0} s={1} glow={1} />} />
  </Frame>
);

// 2 · the seesaw (Lembke): gremlins piled on the pain side, tilted toward pain
const TILT = 14;
const SAW_K = 0.8;
const SAW_TX = 540 - SAW.pivot.x * SAW_K;
const SAW_TY = 600 - SAW.pivot.y * SAW_K;
export const Post2: React.FC = () => {
  // [distance from the pivot, lift above the beam]: four on the beam, one stacked on top
  const spots: readonly (readonly [number, number])[] = [[270, 40], [360, 40], [450, 40], [535, 40], [405, 150]];
  return (
    <Frame bg="#bfe3f5" n={2} numColor={PAL.navy} title="THE BRAIN SEESAW" title2="TILTED TOWARD PAIN" caption="Too many cheap spikes, and the brain piles weight onto the pain side.">
      <g transform={`translate(${SAW_TX} ${SAW_TY}) scale(${SAW_K})`}>
        <Seesaw tilt={TILT} labels={1} />
        {spots.map(([d, lift], i) => {
          const p = beamAt(d, TILT, lift);
          return <Gremlin key={i} x={p.x} y={p.y} s={0.85} facing={i % 2 === 0 ? -1 : 1} />;
        })}
      </g>
      <Label x={540} y={860} t="DR. ANNA LEMBKE · DOPAMINE NATION" size={30} />
    </Frame>
  );
};

// 3 · about four weeks, not 24 hours: the 30-day calendar coloured by the film's four phases
const PHASES = [
  { from: 1, to: 10, c: "#f4a261", name: "DIP" },
  { from: 11, to: 20, c: "#ffd34e", name: "FLATLINE" },
  { from: 21, to: 30, c: "#7cc4e8", name: "LEVEL" },
] as const;
export const Post3: React.FC = () => {
  const x0 = 110;
  const y0 = 300;
  const cw = 92;
  const ch = 84;
  return (
    <Frame bg="#2a9d8f" n={3} title="ABOUT 4 WEEKS" title2="NOT 24 HOURS" caption="Survive the first ten days and the hardest part is behind you.">
      <rect x={x0 - 24} y={y0 - 24} width={cw * 6 + 48} height={ch * 5 + 48} rx={20} fill="#ffffff" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 30 }, (_, i) => {
        const d = i + 1;
        const ph = PHASES.find((p) => d >= p.from && d <= p.to) ?? PHASES[0];
        const x = x0 + (i % 6) * cw;
        const y = y0 + Math.floor(i / 6) * ch;
        return (
          <g key={d}>
            <rect x={x + 4} y={y + 4} width={cw - 8} height={ch - 8} rx={10} fill={ph.c} stroke={INK} strokeWidth={3} />
            <text x={x + cw / 2} y={y + ch / 2 + 14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={38} fill={INK} stroke="none">
              {d}
            </text>
          </g>
        );
      })}
      {PHASES.map((p, k) => (
        <g key={p.name}>
          <rect x={x0 + [0, 210, 460][k]} y={y0 + ch * 5 + 44} width={36} height={36} rx={8} fill={p.c} stroke={INK} strokeWidth={3} />
          <Label x={x0 + [0, 210, 460][k] + 48} y={y0 + ch * 5 + 74} t={`${p.from}–${p.to} ${p.name}`} size={26} anchor="start" />
        </g>
      ))}
      <Ethan x={880} y={860} scale={1.15} facing={-1} expression="happy" rightArm={-40} />
    </Frame>
  );
};

// 4 · the three rules + the full video
export const Post4: React.FC = () => (
  <Frame bg="#7b4fb0" n={4} title="AFTER DAY 30" title2="KEEP 3 RULES" caption="Full video on the channel now ▶">
    <g transform="rotate(-2 470 560)">
      <rect x={90} y={300} width={720} height={520} rx={18} fill="#fbf4e2" stroke={INK} strokeWidth={5} />
      {[
        ["1", "Protect the first", "60 minutes of your morning"],
        ["2", "One thing at a time", "no video with lunch"],
        ["3", "Effort first,", "then the reward"],
      ].map(([n, a, b], k) => (
        <g key={n}>
          <circle cx={160} cy={390 + k * 150} r={38} fill={PAL.orange} stroke={INK} strokeWidth={4} />
          <text x={160} y={404 + k * 150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={44} fill="#fff" stroke="none">
            {n}
          </text>
          <text x={220} y={388 + k * 150} fontFamily={HAND_FONT} fontSize={44} fill={PAL.navy} stroke="none">
            {a}
          </text>
          <text x={220} y={438 + k * 150} fontFamily={HAND_FONT} fontSize={36} fill="#5b6070" stroke="none">
            {b}
          </text>
        </g>
      ))}
    </g>
    <Ethan x={930} y={860} scale={1.1} facing={-1} expression="grin" rightArm={-120} />
  </Frame>
);

export const POSTS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "RD-Post1", C: Post1 },
  { id: "RD-Post2", C: Post2 },
  { id: "RD-Post3", C: Post3 },
  { id: "RD-Post4", C: Post4 },
];
