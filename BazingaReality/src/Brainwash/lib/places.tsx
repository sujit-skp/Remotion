// Story 07 sets ("own setup"): one calm, bright place per era, drawn for this story only.
// Rules: 2–4 props a beat needs; thin black outlines (~2 px); core PAL colours (blue vs orange for good/bad).
// Each set draws its world in SVG units (1920×1080) and renders `children` on top. Feet on y = FEET unless noted.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { Dog, Pigeon, Rat } from "./cast";
import { FourDoors, GOLD, Txt } from "./ui";

export { Cam04, Stage04 } from "../../core";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;
export const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const Wall: React.FC<{ readonly c: string; readonly y?: number }> = ({ c, y = 780 }) => <rect x={0} y={0} width={1920} height={y} fill={c} stroke="none" />;
const Floor: React.FC<{ readonly y?: number; readonly c: string }> = ({ y = 780, c }) => (
  <>
    <rect x={0} y={y} width={1920} height={1080 - y} fill={c} stroke="none" />
    <path d={`M 0 ${y} L 1920 ${y}`} {...O} />
  </>
);
const Window: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly sky?: string; readonly frame?: string; readonly children?: React.ReactNode }> = ({
  x,
  y,
  w = 260,
  h = 300,
  sky = PAL.skyLight,
  frame = PAL.paper,
  children,
}) => (
  <g>
    <rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={8} fill={frame} {...O} />
    <rect x={x} y={y} width={w} height={h} fill={sky} {...O} />
    {children}
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} {...O} stroke={frame} strokeWidth={10} />
    <path d={`M ${x + w / 2} ${y} L ${x + w / 2} ${y + h} M ${x} ${y + h / 2} L ${x + w} ${y + h / 2}`} {...O} fill="none" strokeWidth={1.4} />
  </g>
);
const Sign: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly c?: string; readonly size?: number }> = ({ x, y, t, c = PAL.paper, size = 30 }) => {
  const w = t.length * size * 0.62 + 40;
  return (
    <g>
      <rect x={x - w / 2} y={y - size} width={w} height={size * 1.7} rx={10} fill={c} {...O} />
      <Txt x={x} y={y + size * 0.25} t={t} size={size} />
    </g>
  );
};

// ---------------------------------------------------------------- props
export const Metronome: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tick?: boolean }> = ({ x, y, s = 1, tick = true }) => {
  const frame = useCurrentFrame();
  const a = tick ? Math.sin((frame / 30) * Math.PI * 1.6) * 28 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <path d="M -50 0 L -22 -150 L 22 -150 L 50 0 Z" fill={PAL.wood} />
      <path d="M -30 -20 L -14 -120 L 14 -120 L 30 -20 Z" fill="#f2dfb4" />
      <g transform={`rotate(${a} 0 -30)`}>
        <path d="M 0 -30 L 0 -150" strokeWidth={4} />
        <rect x={-10} y={-120} width={20} height={16} rx={3} fill={GOLD} />
      </g>
      <circle cx={0} cy={-30} r={6} fill={GOLD} />
    </g>
  );
};
export const SteelBar: React.FC<{ readonly x: number; readonly y: number; readonly ring?: number }> = ({ x, y, ring = 0 }) => (
  <g {...O}>
    <path d={`M ${x - 140} 0 L ${x - 140} ${y} M ${x + 140} 0 L ${x + 140} ${y}`} strokeWidth={1.6} />
    <rect x={x - 160} y={y} width={320} height={22} rx={8} fill="#aeb6bf" />
    {ring > 0 &&
      [1, 2, 3].map((k) => (
        <circle key={k} cx={x} cy={y + 11} r={40 * k * ring} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={1 - ring * 0.6} />
      ))}
  </g>
);
export const ReelToReel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly spin?: boolean }> = ({ x, y, s = 1, spin = true }) => {
  const frame = useCurrentFrame();
  const r = spin ? frame * 6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <rect x={-120} y={-160} width={240} height={160} rx={12} fill="#c9ccd3" />
      {[-55, 55].map((cx) => (
        <g key={cx} transform={`rotate(${r} ${cx} -95)`}>
          <circle cx={cx} cy={-95} r={42} fill="#7d8796" />
          <circle cx={cx} cy={-95} r={12} fill={PAL.paper} />
          {[0, 120, 240].map((a) => (
            <circle key={a} cx={cx + 26 * Math.cos((a * Math.PI) / 180)} cy={-95 + 26 * Math.sin((a * Math.PI) / 180)} r={7} fill="#c9ccd3" strokeWidth={1.4} />
          ))}
        </g>
      ))}
      <path d="M -55 -53 L 0 -30 L 55 -53" strokeWidth={1.6} />
      <rect x={-50} y={-28} width={100} height={18} rx={4} fill={PAL.navy} />
    </g>
  );
};
export const Bed: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly sheet?: string }> = ({ x, y, w = 520, sheet = PAL.paper }) => (
  <g {...O}>
    <path d={`M ${x - w / 2} ${y} L ${x - w / 2} ${y - 230} M ${x + w / 2} ${y} L ${x + w / 2} ${y - 150}`} strokeWidth={8} stroke="#b8bec7" />
    <rect x={x - w / 2} y={y - 120} width={w} height={40} rx={10} fill={sheet} />
    <rect x={x - w / 2 + 10} y={y - 156} width={120} height={40} rx={18} fill={PAL.paper} />
  </g>
);
export const Table: React.FC<{ readonly x: number; readonly top: number; readonly w?: number; readonly c?: string }> = ({ x, top, w = 420, c = PAL.wood }) => (
  <g {...O}>
    <rect x={x - w / 2} y={top} width={w} height={26} rx={6} fill={c} />
    <path d={`M ${x - w / 2 + 30} ${top + 26} L ${x - w / 2 + 30} ${FEET} M ${x + w / 2 - 30} ${top + 26} L ${x + w / 2 - 30} ${FEET}`} strokeWidth={10} stroke={PAL.woodDark} />
  </g>
);
export const Chair: React.FC<{ readonly x: number; readonly facing?: 1 | -1; readonly c?: string }> = ({ x, facing = 1, c = PAL.woodDark }) => (
  <g {...O}>
    <path d={`M ${x - 50} ${FEET - 165} L ${x + 50} ${FEET - 165}`} strokeWidth={12} stroke={c} />
    <path d={`M ${x - 50 * facing} ${FEET - 165} L ${x - 50 * facing} ${FEET - 330}`} strokeWidth={10} stroke={c} />
    <path d={`M ${x - 44} ${FEET - 160} L ${x - 44} ${FEET} M ${x + 44} ${FEET - 160} L ${x + 44} ${FEET}`} strokeWidth={8} stroke={c} />
  </g>
);
export const Teacup: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -26 -36 L 26 -36 Q 24 0 0 0 Q -24 0 -26 -36 Z" fill={PAL.paper} />
    <path d="M 26 -28 Q 42 -26 38 -14 Q 34 -6 22 -10" fill="none" />
    <path d="M -8 -48 Q -14 -60 -6 -70 M 8 -48 Q 2 -60 10 -70" stroke="#b8bec7" strokeWidth={2} />
  </g>
);

/** The 1961 shock generator: 30 switches, 15–450 V. `on` = how many switches are down. Centre-top at (x, y). */
export const SHOCK_LABELS = ["SLIGHT SHOCK", "MODERATE", "STRONG", "VERY STRONG", "INTENSE", "EXTREME", "DANGER: SEVERE", "XXX"];
export const ShockPanel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly on?: number; readonly glow?: number }> = ({ x, y, s = 1, on = 0, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-640} y={0} width={1280} height={300} rx={18} fill="#9aa3ad" />
    <rect x={-610} y={24} width={1220} height={60} rx={8} fill="#3d405b" />
    <Txt x={0} y={66} t="SHOCK GENERATOR · TYPE ZLB" size={30} color={PAL.paper} />
    {Array.from({ length: 30 }, (_, i) => {
      const sx = -580 + i * 40;
      const down = i < on;
      const last = i >= 28;
      return (
        <g key={i}>
          <Txt x={sx} y={120} t={String((i + 1) * 15)} size={14} />
          <rect x={sx - 12} y={132} width={24} height={44} rx={5} fill={last ? (glow > 0 ? PAL.orange : "#e0b8a8") : PAL.paper} strokeWidth={1.6} />
          <path d={down ? `M ${sx} 154 L ${sx} 196` : `M ${sx} 154 L ${sx} 112`} strokeWidth={5} />
          <circle cx={sx} cy={down ? 196 : 112} r={6} fill={down ? PAL.orange : "#c9ccd3"} strokeWidth={1.4} />
        </g>
      );
    })}
    {SHOCK_LABELS.map((t, k) => (
      <g key={t}>
        <rect x={-600 + k * 152} y={226} width={142} height={44} rx={6} fill={k === 7 ? "#e0b8a8" : PAL.paper} strokeWidth={1.6} />
        <Txt x={-529 + k * 152} y={256} t={t} size={t.length > 12 ? 13 : 16} />
      </g>
    ))}
    {glow > 0 && <rect x={-640} y={0} width={1280} height={300} rx={18} fill={PAL.orange} opacity={0.15 * glow} stroke="none" />}
  </g>
);

/** Asch's line card: standard line + A/B/C. `x,y` = top-left of the easel board. */
export const LineCard: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly hi?: "A" | "B" | "C" }> = ({ x, y, s = 1, hi }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M 60 300 L 20 520 M 400 300 L 440 520 M 230 300 L 230 520" strokeWidth={8} stroke={PAL.woodDark} />
    <rect x={0} y={0} width={460} height={300} rx={10} fill={PAL.paper} />
    <path d="M 70 60 L 70 250" strokeWidth={8} />
    {[
      ["A", 230, 150],
      ["B", 320, 230],
      ["C", 410, 190],
    ].map(([l, lx, len]) => (
      <g key={l as string}>
        <path d={`M ${lx} ${250 - (len as number)} L ${lx} 250`} strokeWidth={8} stroke={hi === l ? PAL.orange : INK} />
        <Txt x={lx as number} y={285} t={l as string} size={26} />
      </g>
    ))}
  </g>
);

// ---------------------------------------------------------------- sets
/** 1904 St Petersburg: Pavlov's lab. Pale green tiles, a dog stand, a metronome shelf, a tall window. */
export const PAVLOV = { stand: 1100, shelf: 520 };
export const PavlovLab: React.FC<Kids & { readonly water?: number; readonly drool?: number; readonly dogs?: boolean }> = ({ children, water = 0, drool = 0, dogs = true }) => (
  <g>
    <Wall c="#d6ead9" />
    <rect x={0} y={560} width={1920} height={220} fill="#c3e0ca" stroke="none" />
    {Array.from({ length: 16 }, (_, i) => (
      <path key={i} d={`M ${i * 120} 560 L ${i * 120} 780`} stroke="#a9cdb3" strokeWidth={1.4} />
    ))}
    <path d="M 0 670 L 1920 670" stroke="#a9cdb3" strokeWidth={1.4} />
    <path d="M 0 560 L 1920 560" {...O} />
    <Floor c="#b48a64" />
    <Window x={1440} y={130} sky="#bfe3f2" />
    {/* shelf + metronome */}
    <rect x={PAVLOV.shelf - 170} y={420} width={340} height={18} rx={4} fill={PAL.wood} {...O} />
    <Metronome x={PAVLOV.shelf} y={420} s={0.9} />
    {/* wooden dog stand */}
    <rect x={PAVLOV.stand - 230} y={700} width={460} height={34} rx={6} fill={PAL.wood} {...O} />
    <path d={`M ${PAVLOV.stand - 200} 734 L ${PAVLOV.stand - 200} ${FEET} M ${PAVLOV.stand + 200} 734 L ${PAVLOV.stand + 200} ${FEET} M ${PAVLOV.stand - 180} 420 L ${PAVLOV.stand - 180} 700 M ${PAVLOV.stand + 180} 420 L ${PAVLOV.stand + 180} 700 M ${PAVLOV.stand - 180} 420 L ${PAVLOV.stand + 180} 420`} {...O} strokeWidth={10} stroke={PAL.woodDark} />
    {dogs && <Dog x={PAVLOV.stand - 20} y={700} s={1.25} drool={drool} />}
    {water > 0 && (
      <g>
        <rect x={0} y={1080 - water * 800} width={1920} height={water * 800} fill="#3d6fa8" opacity={0.78} stroke="none" />
        <path d={`M 0 ${1080 - water * 800} Q 240 ${1060 - water * 800} 480 ${1080 - water * 800} T 960 ${1080 - water * 800} T 1440 ${1080 - water * 800} T 1920 ${1080 - water * 800}`} {...O} stroke={PAL.skyLight} strokeWidth={5} fill="none" />
      </g>
    )}
    {children}
  </g>
);

/** 1920 Johns Hopkins: a cream lab, a table with a mattress, the hanging steel bar. Baby sits on MATTRESS.top. */
export const MATTRESS = { x: 900, top: 640 };
export const WatsonLab: React.FC<Kids & { readonly ring?: number; readonly rat?: boolean }> = ({ children, ring = 0, rat = true }) => (
  <g>
    <Wall c="#f6e7c8" />
    <rect x={0} y={0} width={1920} height={110} fill="#efd9aa" stroke="none" />
    <Floor c="#9c7a5a" />
    <Window x={1460} y={170} w={240} h={280} sky="#cde9f5" />
    <Sign x={300} y={210} t="JOHNS HOPKINS · PSYCHOLOGY" size={26} />
    <Table x={MATTRESS.x} top={MATTRESS.top + 40} w={560} c="#b8875c" />
    <rect x={MATTRESS.x - 270} y={MATTRESS.top} width={540} height={42} rx={14} fill="#eef3f7" {...O} />
    <SteelBar x={MATTRESS.x - 260} y={330} ring={ring} />
    {rat && <Rat x={MATTRESS.x + 170} y={MATTRESS.top} s={0.9} facing={-1} />}
    {children}
  </g>
);

/** 1920s New York: the ad agency, a tall window with skyline, a poster easel. */
export const AdAgency: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#e9dcf3" />
    <Floor c="#6b5a7a" />
    <Window x={1180} y={110} w={560} h={520} sky="#ffd9a8" frame="#d2b48c">
      {[1200, 1290, 1380, 1480, 1580, 1660].map((bx, i) => (
        <rect key={bx} x={bx} y={630 - [300, 420, 260, 470, 330, 220][i]} width={70} height={[300, 420, 260, 470, 330, 220][i]} fill={["#8d6a9f", "#6b5a7a", "#a37fb7", "#5a4e7a", "#8d6a9f", "#b79acb"][i]} {...O} strokeWidth={1.4} />
      ))}
    </Window>
    <Sign x={480} y={220} t="J. WALTER THOMPSON CO." size={34} c={GOLD} />
    {children}
  </g>
);

/** 1950 newspaper press room. */
export const PressRoom: React.FC<Kids & { readonly headline?: string }> = ({ children, headline = "BRAIN-WASHING" }) => (
  <g>
    <Wall c="#dfe7ef" />
    <Floor c="#7d8796" />
    <g {...O}>
      <rect x={180} y={420} width={640} height={360} rx={20} fill="#5c6672" />
      {[300, 500, 700].map((cx) => (
        <circle key={cx} cx={cx} cy={600} r={70} fill="#9aa3ad" />
      ))}
    </g>
    <g transform="rotate(-4 1300 430)">
      <rect x={1000} y={200} width={600} height={460} fill={PAL.paper} {...O} />
      <Txt x={1300} y={262} t="MIAMI NEWS · SEPT 24, 1950" size={30} />
      <path d="M 1030 284 L 1570 284" {...O} />
      <Txt x={1300} y={360} t={headline} size={66} />
      {[420, 460, 500, 540, 580, 620].map((ly) => (
        <path key={ly} d={`M 1040 ${ly} L 1560 ${ly}`} stroke="#b8bec7" strokeWidth={6} />
      ))}
    </g>
    {children}
  </g>
);

/** Korea 1951: a POW camp in the snow (exterior). Feet on FEET. */
export const CampSnow: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={780} fill="#cfe0ee" stroke="none" />
    <path d="M 0 520 Q 300 380 620 500 Q 900 360 1240 480 Q 1560 380 1920 470 L 1920 780 L 0 780 Z" fill="#eef4f8" {...O} />
    <Floor c="#f7fafc" />
    {[260, 1520].map((hx) => (
      <g key={hx} {...O}>
        <rect x={hx - 170} y={560} width={340} height={220} fill="#9c7a5a" />
        <path d={`M ${hx - 200} 570 L ${hx} 460 L ${hx + 200} 570 Z`} fill="#eef4f8" />
        <rect x={hx - 40} y={660} width={80} height={120} fill="#6b4b33" />
      </g>
    ))}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => (
      <path key={k} d={`M ${560 + k * 90} 700 L ${560 + k * 90} 790`} {...O} strokeWidth={5} stroke="#7a5236" />
    ))}
    <path d="M 540 720 L 1440 720 M 540 760 L 1440 760" {...O} strokeWidth={1.6} />
    {children}
  </g>
);

/** Korea 1951: the warm study hut. A small table with a teacup. */
export const STUDY_TABLE = { x: 960, top: 690 };
export const StudyHut: React.FC<Kids & { readonly cup?: boolean; readonly table?: boolean }> = ({ children, cup = true, table = true }) => (
  <g>
    <Wall c="#e7c9a0" />
    {[200, 480, 760, 1040, 1320, 1600].map((px) => (
      <path key={px} d={`M ${px} 0 L ${px} 780`} stroke="#cfa978" strokeWidth={3} />
    ))}
    <Floor c="#8a6a4a" />
    <Window x={820} y={150} w={280} h={220} sky="#dfeaf2" frame="#a9744f" />
    <g {...O}>
      <path d="M 960 0 L 960 90" strokeWidth={1.6} />
      <path d="M 920 90 L 1000 90 L 980 130 L 940 130 Z" fill={GOLD} />
    </g>
    {table && <Table x={STUDY_TABLE.x} top={STUDY_TABLE.top} w={440} />}
    {table && cup && <Teacup x={STUDY_TABLE.x + 110} y={STUDY_TABLE.top} />}
    {children}
  </g>
);

/** 1950s thought-reform cell: bare blue-grey walls, one high barred window, a bench. */
export const Cell: React.FC<Kids & { readonly warm?: number }> = ({ children, warm = 0 }) => (
  <g>
    <Wall c="#b9c6d6" />
    <Floor c="#8a98aa" />
    <rect x={860} y={110} width={200} height={130} fill="#e8f1f8" {...O} />
    {[900, 940, 980, 1020].map((bx) => (
      <path key={bx} d={`M ${bx} 110 L ${bx} 240`} {...O} strokeWidth={5} />
    ))}
    <rect x={160} y={700} width={420} height={30} rx={6} fill="#7d8796" {...O} />
    {warm > 0 && <rect x={0} y={0} width={1920} height={1080} fill={GOLD} opacity={0.25 * warm} stroke="none" />}
    {children}
  </g>
);

/** 1953 ship deck going home: sea, railing, sky. */
export const ShipDeck: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={600} fill="#bfe3f2" stroke="none" />
    <rect x={0} y={520} width={1920} height={260} fill="#4f8fbf" stroke="none" />
    <path d="M 0 520 L 1920 520" {...O} />
    <Floor c="#c9a77c" />
    <path d="M 0 640 L 1920 640" {...O} strokeWidth={8} stroke={PAL.paper} />
    {Array.from({ length: 17 }, (_, k) => (
      <path key={k} d={`M ${k * 120} 640 L ${k * 120} 780`} {...O} strokeWidth={6} stroke={PAL.paper} />
    ))}
    <circle cx={1650} cy={160} r={70} fill="#ffe8a3" {...O} />
    {children}
  </g>
);

/** CIA office / records room: filing cabinets, a desk lamp, a stamped file. */
export const CiaOffice: React.FC<Kids & { readonly file?: string }> = ({ children, file = "MKULTRA" }) => (
  <g>
    <Wall c="#d5dbe6" />
    <Floor c="#5c6672" />
    {[180, 400].map((cx) => (
      <g key={cx} {...O}>
        <rect x={cx - 90} y={380} width={180} height={400} fill="#9aa3ad" />
        {[420, 520, 620, 720].map((dy) => (
          <g key={dy}>
            <rect x={cx - 74} y={dy - 30} width={148} height={80} rx={4} fill="#b8bec7" />
            <rect x={cx - 24} y={dy} width={48} height={12} rx={4} fill="#5c6672" />
          </g>
        ))}
      </g>
    ))}
    <Table x={1220} top={660} w={640} c="#6b4b33" />
    <g {...O}>
      <path d="M 1450 660 L 1430 560 L 1500 520" strokeWidth={6} />
      <path d="M 1480 500 L 1560 520 L 1530 560 Z" fill={PAL.sage} />
    </g>
    <g {...O}>
      <rect x={1060} y={600} width={260} height={60} rx={6} fill="#e9d29a" />
      <Txt x={1190} y={642} t={file} size={file.length > 8 ? 28 : 34} color="#a03a2a" />
    </g>
    {children}
  </g>
);

/** McGill 1951: Hebb's isolation cubicle. Bed, fan, an observer window. */
export const HebbCubicle: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#e6eef5" />
    <Floor c="#b8c4cf" />
    <rect x={1300} y={170} width={420} height={260} rx={10} fill="#9fb8c8" {...O} />
    <Txt x={1510} y={470} t="OBSERVATION" size={26} color={PAL.navy} />
    <Bed x={760} y={FEET} w={620} sheet="#dfe8ef" />
    <g transform="translate(260 300)" {...O}>
      <circle cx={0} cy={0} r={70} fill={PAL.paper} />
      <path d="M 0 0 L 0 -60 M 0 0 L 52 30 M 0 0 L -52 30" strokeWidth={6} />
      <path d="M 0 70 L 0 480" strokeWidth={8} />
    </g>
    {children}
  </g>
);

/** Montreal 1957: Cameron's ward. A tall arched window, a hospital bed, a reel-to-reel on a trolley. */
export const Ward: React.FC<Kids & { readonly spin?: boolean }> = ({ children, spin = true }) => (
  <g>
    <Wall c="#dbeadf" />
    <Floor c="#a9b7a8" />
    <g {...O}>
      <path d="M 260 600 L 260 260 Q 260 140 380 140 Q 500 140 500 260 L 500 600 Z" fill="#cfe7f2" />
      <path d="M 380 140 L 380 600 M 260 380 L 500 380" strokeWidth={6} stroke={PAL.paper} />
    </g>
    <Bed x={960} y={FEET} w={560} sheet="#f1f4f7" />
    <g {...O}>
      <rect x={1380} y={640} width={260} height={20} rx={4} fill="#b8bec7" />
      <path d="M 1400 660 L 1400 880 M 1620 660 L 1620 880" strokeWidth={6} />
      <circle cx={1400} cy={895} r={12} fill="#5c6672" />
      <circle cx={1620} cy={895} r={12} fill="#5c6672" />
    </g>
    <ReelToReel x={1510} y={640} s={0.95} spin={spin} />
    {children}
  </g>
);

/** Swarthmore 1951: Asch's classroom. Chalkboard, the line-card easel, a row of desks (characters sit behind). */
export const Classroom: React.FC<Kids & { readonly hi?: "A" | "B" | "C"; readonly board?: string; readonly easel?: boolean; readonly chalk?: React.ReactNode }> = ({ children, hi, board = "VISUAL JUDGMENT", easel = true, chalk }) => (
  <g>
    <Wall c="#f3e6cf" />
    <Floor c="#a9744f" />
    <rect x={140} y={120} width={760} height={360} rx={10} fill="#3f6b5a" {...O} />
    <Txt x={520} y={board.length > 22 ? 190 : 300} t={board} size={board.length > 22 ? 40 : 48} color={PAL.paper} font={HAND_FONT} />
    {chalk}
    {easel && <LineCard x={1300} y={150} s={0.85} hi={hi} />}
    {children}
  </g>
);

/** Emory 2005: MRI room. A scanner ring and a sliding bed. */
export const MriRoom: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#e3f0f7" />
    <Floor c="#c9d6df" />
    <g {...O}>
      <rect x={760} y={260} width={620} height={560} rx={140} fill={PAL.paper} />
      <circle cx={1070} cy={560} r={170} fill="#2d2f45" />
      <circle cx={1070} cy={560} r={130} fill="#3d405b" />
      <rect x={300} y={600} width={780} height={60} rx={20} fill="#c9ccd3" />
      <path d="M 420 660 L 420 900 M 940 660 L 940 900" strokeWidth={10} />
    </g>
    {children}
  </g>
);

/** Yale 1961: the teacher's room (left) and the learner's room (right), split by a wall at x = WALL_X. */
export const MILGRAM = { wall: 1240, panel: 620 };
export const MilgramLab: React.FC<Kids & { readonly on?: number; readonly thump?: number; readonly glow?: number }> = ({ children, on = 0, thump = 0, glow = 0 }) => (
  <g>
    <Wall c="#e8e1d2" />
    <rect x={MILGRAM.wall} y={0} width={1920 - MILGRAM.wall} height={780} fill="#d9e2ea" stroke="none" />
    <Floor c="#8d8173" />
    <g transform={`translate(${thump * Math.sin(thump * 40) * 6} 0)`}>
      <rect x={MILGRAM.wall - 20} y={0} width={40} height={FEET} fill="#c9bfae" {...O} />
    </g>
    <Table x={MILGRAM.panel} top={680} w={760} c="#7a6a58" />
    <ShockPanel x={MILGRAM.panel} y={380} s={0.55} on={on} glow={glow} />
    {/* learner's chair with straps */}
    <Chair x={1600} facing={1} c="#5c4a38" />
    <path d={`M 1556 ${FEET - 165} L 1644 ${FEET - 165}`} {...O} strokeWidth={4} stroke={PAL.coral} />
    {children}
  </g>
);

/** Stanford 1971: the basement corridor "yard" with cell doors and the hand-made sign. */
export const Corridor: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#efe4c8" />
    <Floor c="#9c8f78" />
    {[260, 760, 1260].map((dx, i) => (
      <g key={dx} {...O}>
        <rect x={dx} y={300} width={220} height={480} fill="#6b5b45" />
        {[0, 1, 2, 3, 4].map((k) => (
          <path key={k} d={`M ${dx + 30 + k * 40} 380 L ${dx + 30 + k * 40} 560`} strokeWidth={6} stroke="#c9bfae" />
        ))}
        <rect x={dx + 50} y={330} width={120} height={36} rx={4} fill={PAL.paper} />
        <Txt x={dx + 110} y={358} t={`CELL ${i + 1}`} size={22} />
      </g>
    ))}
    <g transform="rotate(-3 1640 200)">
      <rect x={1520} y={150} width={260} height={110} fill={PAL.paper} {...O} />
      <Txt x={1650} y={196} t="STANFORD" size={28} />
      <Txt x={1650} y={236} t="COUNTY JAIL" size={28} />
    </g>
    {children}
  </g>
);

/** Seattle 1976: a front porch on Halloween night with the candy bowl. */
export const Porch: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={780} fill="#3d405b" stroke="none" />
    <circle cx={1650} cy={150} r={60} fill="#ffe8a3" {...O} />
    <rect x={200} y={180} width={900} height={600} fill="#c08a5a" {...O} />
    <rect x={560} y={400} width={180} height={380} fill="#7a5236" {...O} />
    <Window x={280} y={300} w={200} h={180} sky="#ffd27a" frame="#7a5236" />
    <Floor c="#8a6a4a" />
    <Table x={980} top={700} w={240} c="#a9744f" />
    <g {...O}>
      <path d="M 900 700 Q 980 640 1060 700 Z" fill={PAL.orange} />
      <Sign x={980} y={620} t="TAKE ONE" size={24} />
    </g>
    {children}
  </g>
);

/** 1954 Oak Park: Mrs Keech's living room at night. A big window on the night sky, a sofa, a wall clock. */
export const LivingRoom54: React.FC<Kids & { readonly clock?: number; readonly saucer?: number }> = ({ children, clock = 0, saucer = 0 }) => {
  const a = clock * 360;
  return (
    <g>
      <Wall c="#f2d6c2" />
      <Floor c="#8d6a5a" />
      <Window x={1180} y={130} w={520} h={380} sky="#2d2f45" frame="#d2b48c">
        {[[1240, 180], [1420, 230], [1600, 170], [1320, 330], [1660, 400]].map(([sx, sy]) => (
          <circle key={sx} cx={sx} cy={sy} r={4} fill="#ffe8a3" stroke="none" />
        ))}
        {saucer > 0 && (
          <g opacity={saucer} {...O}>
            <ellipse cx={1440} cy={300} rx={90} ry={22} fill="#c9ccd3" />
            <path d="M 1390 290 Q 1440 230 1490 290 Z" fill={PAL.skyLight} />
          </g>
        )}
      </Window>
      <g {...O}>
        <circle cx={700} cy={240} r={70} fill={PAL.paper} />
        <path d={`M 700 240 L ${700 + 50 * Math.sin((a * Math.PI) / 180)} ${240 - 50 * Math.cos((a * Math.PI) / 180)}`} strokeWidth={5} />
        <path d="M 700 240 L 700 205" strokeWidth={6} />
      </g>
      <g {...O}>
        <rect x={260} y={640} width={700} height={140} rx={30} fill={PAL.teal} />
        <rect x={240} y={560} width={740} height={110} rx={40} fill="#3d8a7e" />
      </g>
      {children}
    </g>
  );
};

/** Harvard 1950s: Skinner's box (side cut-away) with a pigeon and a key. */
export const SkinnerLab: React.FC<Kids & { readonly peck?: number; readonly grain?: number }> = ({ children, peck = 0, grain = 0 }) => (
  <g>
    <Wall c="#e3ecd8" />
    <Floor c="#a9b79a" />
    <Table x={960} top={760} w={900} c="#8a6a4a" />
    <g {...O}>
      <rect x={640} y={330} width={640} height={430} rx={10} fill="#f4f1e6" />
      <rect x={1180} y={480} width={40} height={40} rx={6} fill={PAL.orange} />
      <rect x={1150} y={640} width={90} height={50} rx={6} fill="#c9ccd3" />
    </g>
    <Pigeon x={950} y={760} s={2} peck={peck} />
    {grain > 0 && <circle cx={1195} cy={630 + grain * 40} r={8} fill={GOLD} {...O} />}
    {children}
  </g>
);

/** Today, 3:14 a.m.: Ethan's bedroom, lit by the phone. */
export const Bedroom: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall c="#34385a" />
    <Floor c="#2a2d45" />
    <Window x={1340} y={160} w={360} h={300} sky="#1f2238" frame="#4a4e69">
      {[[1400, 400], [1460, 360], [1560, 420], [1620, 380]].map(([bx, by]) => (
        <rect key={bx} x={bx} y={by} width={40} height={460 - by} fill="#4a4e69" stroke="none" />
      ))}
    </Window>
    <Bed x={820} y={FEET} w={760} sheet="#5b7fb8" />
    <g {...O}>
      <rect x={1240} y={720} width={160} height={180} fill="#4a4e69" />
      <rect x={1262} y={690} width={116} height={40} rx={6} fill="#2d2f45" />
      <Txt x={1320} y={720} t="3:14" size={28} color="#ff9b6a" />
    </g>
    {children}
  </g>
);

/** The flat grey skit set (deadpan two-shot). */
export const SkitSet: React.FC<Kids> = ({ children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#c9ccd3" stroke="none" />
    <rect x={0} y={780} width={1920} height={300} fill="#b8bec7" stroke="none" />
    <path d="M 0 780 L 1920 780" {...O} strokeWidth={1.6} />
    {children}
  </g>
);

/** Inside Ethan's head: the control room with the four doors. */
export const DoorRoom: React.FC<Kids & { readonly lit?: readonly number[]; readonly open?: readonly number[] }> = ({ children, lit, open }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#ffe1ef" stroke="none" />
    <path d="M 0 0 Q 960 120 1920 0 L 1920 140 Q 960 260 0 140 Z" fill="#f7c4dc" stroke="none" />
    <rect x={0} y={880} width={1920} height={200} fill="#f2b5d1" stroke="none" />
    <path d="M 0 880 L 1920 880" {...O} />
    <FourDoors x={960} y={870} lit={lit} open={open} s={1.05} />
    {children}
  </g>
);

export const PLACES = [
  "PavlovLab",
  "Flood",
  "WatsonLab",
  "AdAgency",
  "PressRoom",
  "CampSnow",
  "StudyHut",
  "Cell",
  "ShipDeck",
  "CiaOffice",
  "HebbCubicle",
  "Ward",
  "Classroom",
  "MriRoom",
  "MilgramLab",
  "Corridor",
  "Porch",
  "LivingRoom54",
  "SkinnerLab",
  "Bedroom",
  "SkitSet",
  "DoorRoom",
] as const;
