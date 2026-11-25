// Story 13 sets — wide worlds (Story 03 way: the camera glides through them, no hard cuts). Each set draws its world and
// renders `children` on top; feet on y = FEET (905). Spot constants (x positions) are exported per set. Own setup for
// this story: Kai's flat, the Puppet Stage (the leash), Trump's Studio (screen + brain model + board), the Brain Map
// (low road / high road), the Gallery of fake calm (armour, hatch, locker room, glass), the Pier of hooks at dusk, the
// Dojo of the five laws, and the City (office, street, café). Calm: 2–4 props per area; light/mid backgrounds (the
// host's black lines need them); thin 2.2 px outlines; colours bright, never dull.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { Divider, FEET, Floor, O, Wall, Window } from "./places";
import { Txt } from "./ui";
import { useSid } from "./view";

type Kids = { readonly children?: React.ReactNode };
const INK = PAL.ink;

/** Soft light pool (radial gradient, no edge) centred at (x, y). */
export const Glow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly o?: number; readonly c?: string }> = ({ x, y, r, o = 0.5, c = "#fff1b8" }) => {
  const id = `glow${useSid()}`;
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0%" stopColor={c} stopOpacity={o} />
          <stop offset="55%" stopColor={c} stopOpacity={o * 0.45} />
          <stop offset="100%" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke="none" />
    </g>
  );
};

/** Night city in a window (lit windows), or day. */
const City: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly night?: boolean }> = ({ x, y, w, h, night = true }) => {
  const blocks = [
    [0, 0.62, 0.18],
    [0.17, 0.48, 0.16],
    [0.32, 0.7, 0.14],
    [0.45, 0.42, 0.2],
    [0.64, 0.58, 0.15],
    [0.78, 0.5, 0.22],
  ];
  return (
    <g>
      {night ? <circle cx={x + w * 0.76} cy={y + h * 0.22} r={24} fill="#f6f1d3" {...O} /> : <circle cx={x + w * 0.26} cy={y + h * 0.24} r={28} fill="#ffd75e" {...O} />}
      {blocks.map(([bx, by, bw], i) => (
        <g key={i}>
          <rect x={x + bx * w} y={y + by * h} width={bw * w} height={h * (1 - by)} fill={night ? "#2d3870" : "#9fb4c8"} stroke="none" />
          {night &&
            [0, 1, 2].map((r) => (
              <rect key={r} x={x + (bx + bw * 0.3) * w} y={y + (by + 0.08 + r * 0.1) * h} width={bw * w * 0.35} height={h * 0.04} fill={(i + r) % 2 ? "#ffd27a" : "#46528a"} stroke="none" />
            ))}
        </g>
      ))}
    </g>
  );
};

/** SEAT (core Toon): a seated figure's hips are 98 units × scale above the floor. */
export const seatTop = (s: number) => FEET - 98 * s;

// =================================================================== 1. KAI'S FLAT (Act I, Scenario 2, Act VIII)
/** World 3600: BEDROOM (0–1800: nightstand + lamp + phone at 430, bed 700–1350 (head left), window at 1560) ·
 *  HALL (1800–3600: front door at 2350, desk + laptop at 3050, a plant). `lamp` 0–1 (Act VIII turns it off). Night. */
export const HOME_W = 3600;
export const HOME = { stand: 430, bed: 1030, bedSit: 820, win: 1560, door: 2350, desk: 3050, chair: 2880 } as const;
export const Home: React.FC<Kids & { readonly lamp?: number; readonly clock?: string; readonly night?: boolean }> = ({ children, lamp = 1, clock = "10:42", night = true }) => {
  const mt = seatTop(1.5);
  return (
    <g>
      <Wall x={-80} w={1880} c={night ? "#b9c4ec" : "#dbe5f8"} />
      <Wall x={1800} w={1880} c={night ? "#c9bfe6" : "#e8e0f8"} />
      <Floor x={-80} w={HOME_W + 160} c="#c79f78" />
      <Divider x={1800} c="#efe4d2" />
      <Window x={HOME.win - 170} y={170} w={340} h={320} sky={night ? "#3b4a86" : "#bfe6f5"}>
        <City x={HOME.win - 170} y={170} w={340} h={320} night={night} />
      </Window>
      {/* bed: head on the left; mattress top at the seated-hip height so Kai can sit on its edge */}
      <g {...O}>
        <rect x={HOME.bed - 330} y={FEET - 300} width={36} height={300} rx={8} fill="#8a5a3c" />
        <rect x={HOME.bed - 300} y={mt + 4} width={630} height={FEET - mt - 40} rx={12} fill="#8a5a3c" />
        <rect x={HOME.bed - 300} y={mt - 30} width={630} height={52} rx={18} fill="#eef1fb" />
        <rect x={HOME.bed - 80} y={mt - 34} width={410} height={60} rx={20} fill="#7b8fd6" />
        <rect x={HOME.bed - 280} y={mt - 70} width={150} height={46} rx={20} fill={PAL.paper} />
        <rect x={HOME.bed - 290} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
        <rect x={HOME.bed + 300} y={FEET - 40} width={20} height={40} fill="#6b4a2e" />
        {/* nightstand + lamp + clock */}
        <rect x={HOME.stand - 90} y={FEET - 250} width={180} height={250} rx={8} fill={PAL.wood} />
        <path d={`M ${HOME.stand - 80} ${FEET - 140} L ${HOME.stand + 80} ${FEET - 140}`} />
        <circle cx={HOME.stand} cy={FEET - 110} r={6} fill={INK} />
        <path d={`M ${HOME.stand - 40} ${FEET - 252} L ${HOME.stand - 40} ${FEET - 300}`} strokeWidth={4} />
        <path d={`M ${HOME.stand - 90} ${FEET - 300} L ${HOME.stand - 70} ${FEET - 370} L ${HOME.stand - 10} ${FEET - 370} L ${HOME.stand + 10} ${FEET - 300} Z`} fill={lamp > 0.5 ? "#f6d28a" : "#d9cfb8"} />
        <rect x={HOME.stand + 20} y={FEET - 300} width={64} height={46} rx={8} fill={PAL.navy} />
        <rect x={HOME.stand + 26} y={FEET - 294} width={52} height={34} rx={5} fill="#1d2433" />
      </g>
      <Txt x={HOME.stand + 52} y={FEET - 268} t={clock} size={20} color="#ffb35e" />
      {lamp > 0.01 && <Glow x={HOME.stand - 40} y={FEET - 330} r={330} o={0.55 * lamp} />}
      {/* hall: door + desk */}
      <g {...O}>
        <rect x={HOME.door - 150} y={FEET - 560} width={300} height={560} rx={6} fill="#e9dcc4" />
        <rect x={HOME.door - 126} y={FEET - 536} width={252} height={536} rx={4} fill={PAL.teal} />
        <rect x={HOME.door - 96} y={FEET - 500} width={192} height={180} rx={6} fill="#33b0a1" />
        <rect x={HOME.door - 96} y={FEET - 290} width={192} height={230} rx={6} fill="#33b0a1" />
        <circle cx={HOME.door + 96} cy={FEET - 280} r={11} fill={PAL.mustard} />
        <rect x={HOME.door - 210} y={FEET - 12} width={420} height={12} rx={4} fill={PAL.coral} />
        <rect x={HOME.desk - 260} y={FEET - 270} width={520} height={30} rx={6} fill="#e7c9a0" />
        <rect x={HOME.desk - 240} y={FEET - 240} width={22} height={240} fill="#b98d62" />
        <rect x={HOME.desk + 218} y={FEET - 240} width={22} height={240} fill="#b98d62" />
        <path d={`M ${HOME.desk - 70} ${FEET - 272} L ${HOME.desk - 90} ${FEET - 400} L ${HOME.desk + 110} ${FEET - 400} L ${HOME.desk + 90} ${FEET - 272} Z`} fill="#5c6672" />
        <path d={`M ${HOME.desk - 78} ${FEET - 284} L ${HOME.desk - 94} ${FEET - 390} L ${HOME.desk + 104} ${FEET - 390} L ${HOME.desk + 84} ${FEET - 284} Z`} fill="#bfe3ef" />
        <rect x={HOME.desk + 160} y={FEET - 360} width={60} height={90} rx={8} fill={PAL.sage} />
        <path d={`M ${HOME.desk + 190} ${FEET - 360} Q ${HOME.desk + 150} ${FEET - 450} ${HOME.desk + 120} ${FEET - 470} M ${HOME.desk + 190} ${FEET - 360} Q ${HOME.desk + 220} ${FEET - 460} ${HOME.desk + 260} ${FEET - 480}`} stroke="#3f8f5f" strokeWidth={8} fill="none" />
      </g>
      {/* desk chair (seat at the seated-hip height, back behind the sitter facing right) */}
      <g {...O}>
        <rect x={HOME.chair - 70} y={mt - 230} width={22} height={230 + (FEET - mt)} rx={6} fill="#4a4e69" />
        <rect x={HOME.chair - 70} y={mt} width={150} height={20} rx={6} fill="#4a4e69" />
        <rect x={HOME.chair + 58} y={mt + 20} width={18} height={FEET - mt - 20} fill="#4a4e69" />
      </g>
      {children}
    </g>
  );
};

// =================================================================== 2. THE PUPPET STAGE (Act I leash, Act II remote, Act VII)
/** World 2400: a theatre stage. CATWALK across the top (feet at CAT_Y) where the button pressers stand with remotes;
 *  the STAGE floor below (Kai centre at 1800); red curtains at both ends; a warm spotlight on centre stage.
 *  `spot` 0–1 spotlight; `house` 0–1 lights the stalls (Act VII: a wide, quiet hall). */
export const STAGE_W = 2400;
export const CAT_Y = 380;
export const STAGE = { kai: 1200, cat: [450, 750, 1050, 1350, 1650, 1950] as readonly number[] } as const;
export const PuppetStage: React.FC<Kids & { readonly spot?: number; readonly dim?: number }> = ({ children, spot = 1, dim = 0 }) => (
  <g>
    <rect x={-80} y={-80} width={STAGE_W + 160} height={1240} fill="#f3c98b" stroke="none" />
    {/* back wall panels */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={160 + i * 540} y={480} width={460} height={330} rx={14} fill="#f7d9a8" {...O} strokeWidth={2} />
    ))}
    {/* catwalk */}
    <g {...O}>
      <rect x={-80} y={CAT_Y} width={STAGE_W + 160} height={34} fill="#8a5a3c" />
      <path d={`M -80 ${CAT_Y - 70} L ${STAGE_W + 80} ${CAT_Y - 70}`} strokeWidth={6} stroke="#5c3d28" />
      {Array.from({ length: 13 }, (_, i) => (
        <path key={i} d={`M ${i * 200} ${CAT_Y - 70} L ${i * 200} ${CAT_Y}`} strokeWidth={5} stroke="#5c3d28" />
      ))}
    </g>
    {/* stage floor */}
    <rect x={-80} y={FEET} width={STAGE_W + 160} height={260} fill="#b5703e" {...O} />
    <path d={`M -80 ${FEET + 40} L ${STAGE_W + 80} ${FEET + 40}`} stroke="#8a5a3c" strokeWidth={3} />
    {/* curtains */}
    {[-1, 1].map((k) => {
      const x0 = k < 0 ? -80 : STAGE_W - 150;
      return (
        <g key={k} {...O}>
          <rect x={x0} y={-80} width={230} height={FEET + 80} fill="#d1495b" />
          {[50, 110, 170].map((dx) => (
            <path key={dx} d={`M ${x0 + dx} -80 Q ${x0 + dx + 14} ${FEET / 2} ${x0 + dx} ${FEET}`} stroke="#a8323f" strokeWidth={4} fill="none" />
          ))}
        </g>
      );
    })}
    <rect x={-80} y={-80} width={STAGE_W + 160} height={110} fill="#d1495b" {...O} />
    {spot > 0.01 && <Glow x={STAGE.kai} y={FEET - 260} r={520} o={0.55 * spot} c="#fff6d6" />}
    {children}
    {dim > 0.01 && <rect x={-80} y={-80} width={STAGE_W + 160} height={1240} fill="#2d3142" opacity={dim * 0.35} stroke="none" />}
  </g>
);

// =================================================================== 3. TRUMP'S STUDIO (science beats)
/** World 3600: SCREEN (big framed screen x 250–1450, y 110–770 → scenes draw inside SCREEN) · BRAIN MODEL on a pedestal
 *  at 1900 · BOARD (2300–3400, y 120–700) for lists. Teal-green walls, wooden floor. Trump spots ~1600 and ~3450. */
export const STUDIO_W = 3600;
export const STUDIO = { model: 1900, hostL: 1640, hostR: 3460 } as const;
export const SCREEN = { x: 250, y: 110, w: 1200, h: 660 } as const;
export const BOARD = { x: 2300, y: 120, w: 1100, h: 590 } as const;
export const Studio: React.FC<Kids & { readonly screenOn?: boolean; readonly model?: boolean }> = ({ children, screenOn = true, model = true }) => (
  <g>
    <Wall x={-80} w={STUDIO_W + 160} c="#bfe3d6" />
    <Floor x={-80} w={STUDIO_W + 160} c="#d6a36f" />
    {[700, 1900, 2850].map((x) => (
      <path key={x} d={`M ${x} 780 L ${x} 790`} stroke="none" />
    ))}
    <g {...O}>
      <rect x={SCREEN.x - 24} y={SCREEN.y - 24} width={SCREEN.w + 48} height={SCREEN.h + 48} rx={18} fill="#2d3142" />
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={6} fill={screenOn ? "#f8f3e6" : "#3d405b"} />
      <rect x={SCREEN.x + SCREEN.w / 2 - 60} y={SCREEN.y + SCREEN.h + 24} width={120} height={FEET - SCREEN.y - SCREEN.h - 24} fill="#5c6672" />
      <rect x={SCREEN.x + SCREEN.w / 2 - 160} y={FEET - 20} width={320} height={20} rx={6} fill="#5c6672" />
      {/* board */}
      <rect x={BOARD.x - 18} y={BOARD.y - 18} width={BOARD.w + 36} height={BOARD.h + 36} rx={12} fill={PAL.wood} />
      <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={6} fill="#2f5d50" />
      <rect x={BOARD.x + 60} y={BOARD.y + BOARD.h + 18} width={BOARD.w - 120} height={16} rx={4} fill={PAL.woodDark} />
    </g>
    {model && (
      <g {...O}>
        <rect x={STUDIO.model - 90} y={FEET - 300} width={180} height={300} rx={10} fill="#e9dcc4" />
        <rect x={STUDIO.model - 110} y={FEET - 320} width={220} height={30} rx={8} fill="#d8c8aa" />
        {/* brain model (side view, front left) */}
        <path d={`M ${STUDIO.model - 130} ${FEET - 400} Q ${STUDIO.model - 140} ${FEET - 500} ${STUDIO.model - 40} ${FEET - 520} Q ${STUDIO.model + 60} ${FEET - 540} ${STUDIO.model + 120} ${FEET - 470} Q ${STUDIO.model + 150} ${FEET - 400} ${STUDIO.model + 90} ${FEET - 360} Q ${STUDIO.model} ${FEET - 330} ${STUDIO.model - 90} ${FEET - 350} Q ${STUDIO.model - 130} ${FEET - 360} ${STUDIO.model - 130} ${FEET - 400} Z`} fill="#f2b5c4" />
        {["M -90 -470 Q -60 -450 -80 -420", "M -20 -510 Q -30 -470 0 -450", "M 60 -490 Q 40 -460 70 -430", "M -40 -390 Q 0 -410 30 -380"].map((d) => (
          <path key={d} d={d.replace(/(-?\d+) (-?\d+)/g, (_, a, b) => `${STUDIO.model + Number(a)} ${FEET + Number(b)}`)} fill="none" stroke="#c97b8e" strokeWidth={3} />
        ))}
        <path d={`M ${STUDIO.model + 40} ${FEET - 352} L ${STUDIO.model + 50} ${FEET - 322}`} strokeWidth={14} stroke="#c97b8e" />
      </g>
    )}
    {children}
  </g>
);

// =================================================================== 4. THE BRAIN MAP (inside Kai's head)
/** World 1920 (all in one frame; zoom in for details): a pink-lavender landscape inside the head. THALAMUS relay station
 *  (left, x 250); the LOW ROAD — a short straight red track at ground level to AMY's alarm tower (x 820); the HIGH ROAD —
 *  a winding blue road climbing the hill to PAT's glass office on top (x 1560, y ~330). `low` / `high` 0–1 light the roads. */
export const MAP_W = 1920;
export const MAP = { thal: 250, amy: 820, amyStand: 960, pat: 1560, patY: 330, ground: FEET } as const;
export const HIGH_ROAD = `M 360 ${FEET - 150} C 560 ${FEET - 200} 900 ${FEET - 420} 1080 ${FEET - 400} S 1300 ${FEET - 500} 1380 ${FEET - 540} S 1470 400 1480 ${MAP.patY + 10}`;
export const LOW_ROAD = `M 380 ${FEET - 60} L 740 ${FEET - 60}`;
export const BrainMap: React.FC<Kids & { readonly low?: number; readonly high?: number }> = ({ children, low = 0, high = 0 }) => (
  <g>
    <rect x={-80} y={-80} width={MAP_W + 160} height={1240} fill="#efd3e6" stroke="none" />
    {Array.from({ length: 16 }, (_, i) => (
      <circle key={i} cx={(i * 257) % MAP_W} cy={60 + ((i * 173) % 300)} r={6 + (i % 3) * 3} fill="#e3b6d3" stroke="none" />
    ))}
    {/* hill for the high road */}
    <path d={`M 700 ${FEET} Q 1100 ${FEET - 380} 1400 ${FEET - 540} Q 1560 ${FEET - 620} 1760 ${FEET - 540} Q 1900 ${FEET - 480} ${MAP_W + 80} ${FEET - 420} L ${MAP_W + 80} ${FEET} Z`} fill="#d9b8e8" {...O} />
    <rect x={-80} y={FEET} width={MAP_W + 160} height={260} fill="#c79ad6" {...O} />
    {/* roads */}
    <path d={HIGH_ROAD} fill="none" stroke="#9fb4d9" strokeWidth={40} strokeLinecap="round" />
    <path d={HIGH_ROAD} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="24 20" opacity={0.8} />
    {high > 0.01 && <path d={HIGH_ROAD} fill="none" stroke="#3a7bd5" strokeWidth={40} strokeLinecap="round" pathLength={1} strokeDasharray={`${high} 1`} opacity={0.9} />}
    <path d={LOW_ROAD} fill="none" stroke="#e9a090" strokeWidth={40} strokeLinecap="round" />
    {low > 0.01 && <path d={LOW_ROAD} fill="none" stroke="#e63c2a" strokeWidth={40} strokeLinecap="round" pathLength={1} strokeDasharray={`${low} 1`} />}
    <g {...O}>
      {/* thalamus relay station */}
      <ellipse cx={MAP.thal} cy={FEET - 120} rx={140} ry={115} fill="#f7c59f" />
      <ellipse cx={MAP.thal} cy={FEET - 160} rx={84} ry={46} fill="#ffe1c4" />
      <path d={`M ${MAP.thal} ${FEET - 235} L ${MAP.thal} ${FEET - 320}`} strokeWidth={6} />
      <circle cx={MAP.thal} cy={FEET - 330} r={16} fill={PAL.mustard} />
      {/* Amy's alarm tower */}
      <rect x={MAP.amy - 60} y={FEET - 280} width={120} height={280} rx={10} fill="#f4a09a" />
      <path d={`M ${MAP.amy - 80} ${FEET - 280} L ${MAP.amy} ${FEET - 340} L ${MAP.amy + 80} ${FEET - 280} Z`} fill="#e76f51" />
      {/* Pat's glass office on the hill */}
      <rect x={MAP.pat - 140} y={MAP.patY - 190} width={280} height={190} rx={10} fill="#d7eef0" />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${MAP.pat - 140 + (i + 1) * 70} ${MAP.patY - 190} L ${MAP.pat - 140 + (i + 1) * 70} ${MAP.patY}`} strokeWidth={2} />
      ))}
      <path d={`M ${MAP.pat - 160} ${MAP.patY - 190} L ${MAP.pat + 160} ${MAP.patY - 190}`} strokeWidth={8} stroke="#3d405b" />
    </g>
    <Txt x={MAP.thal} y={FEET + 70} t="THALAMUS" size={34} color={INK} />
    <Txt x={MAP.amy} y={FEET + 70} t="AMYGDALA" size={34} color="#a32a1c" />
    <Txt x={MAP.pat} y={MAP.patY + 50} t="PREFRONTAL CORTEX" size={30} color="#2a5a9a" />
    {children}
  </g>
);

// =================================================================== 5. THE GALLERY OF FAKE CALM (Act III)
/** World 5400: a bright museum hall with four exhibits, each with a plaque: ARMOUR (x 700) · SUBMARINE HATCH (x 1950) ·
 *  LOCKER ROOM (x 3200) · GLASS WALL with rain outside (x 4450). `spray` 0–1 water spraying through the hatch seams;
 *  `rain` = time for the rain streaks. Scenes place figures on FEET in front of each exhibit. */
export const GAL_W = 5400;
export const GAL = { armor: 700, hatch: 1950, locker: 3200, glass: 4450 } as const;
export const Gallery: React.FC<Kids & { readonly spray?: number; readonly rain?: number; readonly plaques?: readonly number[] }> = ({ children, spray = 0, rain = 0, plaques = [1, 1, 1, 1] }) => (
  <g>
    <Wall x={-80} w={GAL_W + 160} c="#f6e7cf" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={80 + i * 1250} y={90} width={1140} height={690} rx={16} fill={["#d7eef0", "#cfd8ee", "#f3d8c8", "#d9cbe6"][i]} {...O} strokeWidth={2} />
    ))}
    <Floor x={-80} w={GAL_W + 160} c="#cfae86" />
    {/* hatch bulkhead (steel wall with a round hatch) */}
    <g {...O}>
      <rect x={GAL.hatch - 330} y={150} width={660} height={630} rx={12} fill="#9aa5b8" />
      {[200, 330, 460, 590, 720].map((y) => (
        <path key={y} d={`M ${GAL.hatch - 330} ${y} L ${GAL.hatch + 330} ${y}`} strokeWidth={1.6} />
      ))}
      <circle cx={GAL.hatch} cy={430} r={170} fill="#6f7c92" />
      <circle cx={GAL.hatch} cy={430} r={138} fill="#8995aa" />
      <path d={`M ${GAL.hatch - 100} 430 L ${GAL.hatch + 100} 430 M ${GAL.hatch} 330 L ${GAL.hatch} 530`} strokeWidth={14} stroke="#4f596b" />
      <circle cx={GAL.hatch} cy={430} r={30} fill="#c7ced9" />
    </g>
    {spray > 0.01 &&
      [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        const x0 = GAL.hatch + Math.cos(a) * 168;
        const y0 = 430 + Math.sin(a) * 168;
        return <path key={i} d={`M ${x0} ${y0} q ${Math.cos(a) * 60 * spray} ${Math.sin(a) * 60 * spray + 30} ${Math.cos(a) * 90 * spray} ${Math.sin(a) * 50 * spray + 90}`} stroke="#5aa9e6" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.85} />;
      })}
    {/* locker room door + two lockers */}
    <g {...O}>
      {[-260, -150].map((dx) => (
        <g key={dx}>
          <rect x={GAL.locker + dx} y={FEET - 420} width={100} height={420} rx={6} fill="#7fb3d5" />
          <path d={`M ${GAL.locker + dx + 20} ${FEET - 380} L ${GAL.locker + dx + 80} ${FEET - 380} M ${GAL.locker + dx + 20} ${FEET - 366} L ${GAL.locker + dx + 80} ${FEET - 366}`} strokeWidth={2} />
        </g>
      ))}
      <rect x={GAL.locker + 20} y={FEET - 520} width={260} height={520} rx={6} fill="#e9dcc4" />
      <rect x={GAL.locker + 40} y={FEET - 500} width={220} height={500} rx={4} fill="#b5703e" />
      <circle cx={GAL.locker + 230} cy={FEET - 250} r={10} fill={PAL.mustard} />
      <rect x={GAL.locker + 60} y={FEET - 470} width={180} height={50} rx={8} fill={PAL.paper} />
    </g>
    <Txt x={GAL.locker + 150} y={FEET - 436} t="LOCKER ROOM" size={26} color={INK} />
    {/* glass wall with rain outside */}
    <g {...O}>
      <rect x={GAL.glass - 360} y={140} width={720} height={FEET - 140} rx={8} fill="#5d6fae" />
      <rect x={GAL.glass - 340} y={160} width={680} height={FEET - 160} fill="#8fa3d6" />
    </g>
    {Array.from({ length: 34 }, (_, i) => {
      const x = GAL.glass - 330 + ((i * 97) % 660);
      const y = 170 + (((i * 131 + rain * 600) % (FEET - 200)));
      return <path key={i} d={`M ${x} ${y} l -8 34`} stroke="#e8f1ff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
    })}
    <path d={`M ${GAL.glass - 340} 160 L ${GAL.glass - 200} 160 L ${GAL.glass - 340} 360 Z`} fill="#ffffff" opacity={0.25} stroke="none" />
    <rect x={GAL.glass - 360} y={140} width={720} height={FEET - 140} rx={8} fill="none" {...O} strokeWidth={8} stroke="#3d405b" />
    {/* plaques */}
    {[
      [GAL.armor, "FAKE CALM"],
      [GAL.hatch, "SUPPRESSION"],
      [GAL.locker, "AVOIDANCE"],
      [GAL.glass, "DETACHMENT"],
    ].map(([x, t], i) =>
      (plaques[i] ?? 1) > 0.01 ? (
        <g key={String(t)} opacity={plaques[i] ?? 1}>
          <rect x={Number(x) - 150} y={FEET + 30} width={300} height={56} rx={10} fill="#e9c46a" {...O} />
          <Txt x={Number(x)} y={FEET + 69} t={String(t)} size={30} color={INK} />
        </g>
      ) : null,
    )}
    {children}
  </g>
);

/** The armoured doppelgänger: a suit of iron armour (feet at x, y, ~ figure scale 1.5 size) with magma boiling behind
 *  the visor and in the cracks. `boil` = time (animates the glow), `cracks` 0–1. */
export const Armour: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly boil?: number; readonly cracks?: number }> = ({ x, y, s = 1.5, boil = 0, cracks = 1 }) => {
  const g = 0.6 + 0.4 * Math.sin(boil * 5);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
      {[-1, 1].map((k) => (
        <rect key={k} x={k * 22 - 14} y={-150} width={28} height={146} rx={8} fill="#7d8597" />
      ))}
      {[-1, 1].map((k) => (
        <rect key={`b${k}`} x={k * 26 - 20} y={-12} width={40} height={14} rx={5} fill="#5c6672" />
      ))}
      <path d="M -52 -270 Q 0 -290 52 -270 L 46 -150 Q 0 -138 -46 -150 Z" fill="#8a94a6" />
      {[-1, 1].map((k) => (
        <g key={`a${k}`}>
          <rect x={k * 62 - 15} y={-262} width={30} height={112} rx={10} fill="#7d8597" />
          <circle cx={k * 62} cy={-266} r={22} fill="#9aa5b8" />
        </g>
      ))}
      <path d="M -40 -296 Q -46 -370 0 -374 Q 46 -370 40 -296 Q 0 -284 -40 -296 Z" fill="#9aa5b8" />
      <rect x={-30} y={-342} width={60} height={14} rx={5} fill="#ff6b35" opacity={g} />
      <rect x={-30} y={-342} width={60} height={14} rx={5} fill="none" />
      {cracks > 0.01 && (
        <g opacity={cracks}>
          <path d="M -10 -262 L 4 -236 L -6 -214 L 10 -190" stroke="#ff6b35" strokeWidth={4 + 2 * g} fill="none" />
          <path d="M 30 -250 L 20 -230 L 32 -208" stroke="#ffb35e" strokeWidth={3} fill="none" />
          <circle cx={0} cy={-220} r={26 * g} fill="#ff6b35" opacity={0.25} stroke="none" />
        </g>
      )}
    </g>
  );
};

// =================================================================== 6. THE PIER OF HOOKS (Act IV)
/** World 7200 at dusk: peach → lavender sky, sea, a wooden dock (feet on FEET). A long gantry beam across the top
 *  holds the four hooks (HOOKS x) over four stations: 1 APPROVAL TAX booth · 2 the MUD PIT (tug-of-war) · 3 the WATER
 *  STEPS (the drowning friend + rope post) · 4 the GLASS PEDESTAL. Lamp posts between. */
export const PIER_W = 7200;
export const HOOKS = [900, 2700, 4500, 6300] as const;
export const BEAM_Y = 70;
export const Pier: React.FC<Kids & { readonly t?: number }> = ({ children, t = 0 }) => {
  const sid = useSid();
  return (
    <g>
      <defs>
        <linearGradient id={`sky${sid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c7b6ea" />
          <stop offset="0.6" stopColor="#f7c59f" />
          <stop offset="1" stopColor="#ffd9a8" />
        </linearGradient>
      </defs>
      <rect x={-80} y={-80} width={PIER_W + 160} height={760} fill={`url(#sky${sid})`} stroke="none" />
      <circle cx={3600} cy={600} r={120} fill="#ffb35e" opacity={0.9} stroke="none" />
      <rect x={-80} y={640} width={PIER_W + 160} height={600} fill="#5aa9c9" stroke="none" />
      {Array.from({ length: 30 }, (_, i) => (
        <path key={i} d={`M ${(i * 251 + t * 30) % (PIER_W + 200) - 100} ${680 + (i % 4) * 40} q 30 -10 60 0`} stroke="#8fd0e6" strokeWidth={4} fill="none" strokeLinecap="round" />
      ))}
      {/* gantry beam + posts */}
      <g {...O}>
        <rect x={-80} y={BEAM_Y - 22} width={PIER_W + 160} height={44} fill="#8a5a3c" />
        {[0, 1800, 3600, 5400, 7200].map((x) => (
          <rect key={x} x={x - 18} y={BEAM_Y} width={36} height={FEET - BEAM_Y} fill="#7a4e32" />
        ))}
      </g>
      {/* dock */}
      <g {...O}>
        <rect x={-80} y={FEET} width={PIER_W + 160} height={60} fill="#b98d62" />
        {Array.from({ length: 40 }, (_, i) => (
          <path key={i} d={`M ${i * 190} ${FEET} L ${i * 190} ${FEET + 60}`} strokeWidth={1.6} />
        ))}
        {Array.from({ length: 16 }, (_, i) => (
          <rect key={`p${i}`} x={i * 470 + 60} y={FEET + 60} width={26} height={140} fill="#7a4e32" />
        ))}
      </g>
      {/* station 1: tax booth */}
      <g {...O}>
        <rect x={HOOKS[0] + 220} y={FEET - 420} width={360} height={420} rx={10} fill="#f2dfb4" />
        <rect x={HOOKS[0] + 200} y={FEET - 470} width={400} height={60} rx={10} fill={PAL.teal} />
        <rect x={HOOKS[0] + 260} y={FEET - 380} width={280} height={150} rx={8} fill="#d7eef0" />
        <rect x={HOOKS[0] + 240} y={FEET - 230} width={320} height={26} rx={6} fill={PAL.woodDark} />
      </g>
      <Txt x={HOOKS[0] + 400} y={FEET - 428} t="APPROVAL TAX" size={34} color="#fff" />
      {/* station 2: mud pit */}
      <g {...O}>
        <ellipse cx={HOOKS[1]} cy={FEET + 8} rx={330} ry={30} fill="#8a6a4a" />
        <ellipse cx={HOOKS[1] - 80} cy={FEET + 2} rx={60} ry={10} fill="#6f523a" stroke="none" />
        <ellipse cx={HOOKS[1] + 120} cy={FEET + 6} rx={40} ry={8} fill="#6f523a" stroke="none" />
      </g>
      {/* station 3: water steps + rope post at the dock edge */}
      <g {...O}>
        <rect x={HOOKS[2] + 160} y={FEET - 120} width={36} height={180} rx={6} fill="#7a4e32" />
        <ellipse cx={HOOKS[2] + 178} cy={FEET - 120} rx={22} ry={8} fill="#9a6e48" />
        <circle cx={HOOKS[2] + 178} cy={FEET - 70} r={30} fill="none" stroke="#e76f51" strokeWidth={10} />
      </g>
      {/* station 4: glass pedestal */}
      <g {...O}>
        <rect x={HOOKS[3] - 90} y={FEET - 300} width={180} height={300} rx={8} fill="#e8f4fb" opacity={0.9} />
        <rect x={HOOKS[3] - 110} y={FEET - 320} width={220} height={26} rx={6} fill="#c7e2f0" />
        <path d={`M ${HOOKS[3] - 70} ${FEET - 280} L ${HOOKS[3] - 30} ${FEET - 40}`} stroke="#ffffff" strokeWidth={5} opacity={0.8} />
      </g>
      {/* lamp posts between stations */}
      {[1800, 3600, 5400].map((x) => (
        <g key={x} {...O}>
          <rect x={x + 60} y={FEET - 360} width={14} height={360} fill="#3d405b" />
          <circle cx={x + 67} cy={FEET - 380} r={24} fill="#ffe08a" />
        </g>
      ))}
      {[1800, 3600, 5400].map((x) => (
        <Glow key={`g${x}`} x={x + 67} y={FEET - 380} r={140} o={0.5} c="#ffe08a" />
      ))}
      {children}
    </g>
  );
};

// =================================================================== 7. THE DOJO OF THE FIVE LAWS (Act V)
/** World 7200: a bright training hall — pale wood floor, paper-screen walls, a numbered floor ring per station:
 *  1 the big TIMER (x 900) · 2 the INSTRUMENT PANEL (x 2300) · 3 the ARGUMENT CORNER (a small room box seen from its
 *  ceiling corner, x 3700) · 4 the BOUNCE ZONE (open floor, x 5100) · 5 the THERMOSTAT WALL (x 6500). `lit` = rings lit. */
export const DOJO_W = 7200;
export const LAWS = [900, 2300, 3700, 5100, 6500] as const;
export const Dojo: React.FC<Kids & { readonly lit?: number }> = ({ children, lit = 0 }) => (
  <g>
    <Wall x={-80} w={DOJO_W + 160} c="#f7ecd6" />
    {Array.from({ length: 13 }, (_, i) => (
      <g key={i} {...O} strokeWidth={2}>
        <rect x={i * 560 + 40} y={110} width={480} height={560} rx={4} fill="#fffaf0" />
        <path d={`M ${i * 560 + 200} 110 L ${i * 560 + 200} 670 M ${i * 560 + 360} 110 L ${i * 560 + 360} 670 M ${i * 560 + 40} 300 L ${i * 560 + 520} 300 M ${i * 560 + 40} 490 L ${i * 560 + 520} 490`} stroke="#d8c8aa" strokeWidth={3} />
      </g>
    ))}
    <rect x={-80} y={670} width={DOJO_W + 160} height={110} fill="#c99a62" {...O} />
    <Floor x={-80} w={DOJO_W + 160} y={780} c="#ecd2a6" />
    {LAWS.map((x, i) => (
      <g key={x}>
        <ellipse cx={x} cy={FEET + 6} rx={260} ry={40} fill="none" stroke={i < lit ? "#3fc7dd" : "#d8b88a"} strokeWidth={i < lit ? 8 : 5} />
        <circle cx={x - 300} cy={FEET + 70} r={26} fill={i < lit ? "#3fc7dd" : "#e9c46a"} {...O} />
        <text x={x - 300} y={FEET + 80} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={28} fill={INK} stroke="none">
          {i + 1}
        </text>
      </g>
    ))}
    {children}
  </g>
);

// =================================================================== 8. THE CITY (Act VI scenarios)
/** World 5400: OFFICE meeting room (0–1800: table at 900, whiteboard, window) · STREET (1800–3600: shop fronts, lamp,
 *  bench at 2700) · CAFÉ (3600–5400: counter at 4900, two tables at 4000 and 4500 under pendant lamps). Daylight. */
export const CITY_W = 5400;
export const CITY = { table: 900, board: 450, bench: 2700, cafeT1: 4000, cafeT2: 4520, counter: 5000 } as const;
export const CityStrip: React.FC<Kids> = ({ children }) => (
  <g>
    <Wall x={-80} w={1880} c="#dbe8f7" />
    <rect x={1800} y={-80} width={1800} height={860} fill="#bfe6f5" stroke="none" />
    <Wall x={3600} w={1880} c="#f8e2c8" />
    <Floor x={-80} w={1880} c="#b7bfd0" />
    <Floor x={1800} w={1800} c="#c9c3b8" />
    <Floor x={3600} w={1880} c="#c99a62" />
    <Divider x={1800} c="#eef2fa" />
    <Divider x={3600} c="#f3e6d4" />
    {/* office */}
    <Window x={1180} y={140} w={480} h={360} sky="#bfe6f5">
      <City x={1180} y={140} w={480} h={360} night={false} />
    </Window>
    <g {...O}>
      <rect x={CITY.board - 260} y={160} width={520} height={330} rx={10} fill="#fffaf0" />
      <path d={`M ${CITY.board - 200} 240 L ${CITY.board + 120} 240 M ${CITY.board - 200} 300 L ${CITY.board + 40} 300 M ${CITY.board - 200} 360 L ${CITY.board + 160} 360`} stroke="#7fb3d5" strokeWidth={8} />
      <rect x={CITY.table - 330} y={FEET - 270} width={660} height={34} rx={8} fill="#e7ddcc" />
      <rect x={CITY.table - 300} y={FEET - 236} width={24} height={236} fill="#a9a29a" />
      <rect x={CITY.table + 276} y={FEET - 236} width={24} height={236} fill="#a9a29a" />
    </g>
    {/* street */}
    <g {...O}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={1880 + i * 560} y={180} width={500} height={600} rx={8} fill={[PAL.mustard, "#f2b5c4", PAL.sage][i]} />
          <rect x={1940 + i * 560} y={420} width={380} height={240} rx={6} fill="#d7eef0" />
          <rect x={1900 + i * 560} y={200} width={460} height={70} rx={8} fill={PAL.paper} />
        </g>
      ))}
      <rect x={CITY.bench - 160} y={FEET - 130} width={320} height={24} rx={8} fill={PAL.wood} />
      <rect x={CITY.bench - 150} y={FEET - 106} width={18} height={106} fill="#5c6672" />
      <rect x={CITY.bench + 132} y={FEET - 106} width={18} height={106} fill="#5c6672" />
      <rect x={3460} y={FEET - 520} width={16} height={520} fill="#3d405b" />
      <circle cx={3468} cy={FEET - 540} r={28} fill="#ffe08a" />
    </g>
    <Txt x={2130} y={248} t="BOOKS" size={34} color={INK} />
    <Txt x={2690} y={248} t="FLOWERS" size={34} color={INK} />
    <Txt x={3250} y={248} t="BAKERY" size={34} color={INK} />
    {/* café */}
    <g {...O}>
      {[CITY.cafeT1, CITY.cafeT2].map((x) => (
        <g key={x}>
          <path d={`M ${x} -80 L ${x} 150`} />
          <path d={`M ${x - 60} 200 Q ${x} 130 ${x + 60} 200 Z`} fill={PAL.coral} />
          <ellipse cx={x} cy={FEET - 250} rx={120} ry={18} fill="#fffaf0" />
          <rect x={x - 10} y={FEET - 240} width={20} height={240} fill="#5c6672" />
          <ellipse cx={x} cy={FEET - 4} rx={60} ry={10} fill="#5c6672" />
        </g>
      ))}
      {[CITY.cafeT1, CITY.cafeT2].flatMap((x) => [-1, 1].map((k) => {
        const st = seatTop(1.45);
        const cx = x + k * 205;
        return (
          <g key={`${x}${k}`}>
            <rect x={cx + k * 52 - 11} y={st - 210} width={22} height={210 + (FEET - st)} rx={6} fill="#7a5236" />
            <rect x={cx - 64} y={st} width={128} height={20} rx={6} fill="#7a5236" />
            <rect x={cx - k * 52 - 9} y={st + 20} width={18} height={FEET - st - 20} fill="#7a5236" />
          </g>
        );
      }))}
      <rect x={CITY.counter - 200} y={FEET - 330} width={480} height={330} rx={10} fill="#a9744f" />
      <rect x={CITY.counter - 220} y={FEET - 350} width={520} height={30} rx={8} fill="#7a5236" />
      <rect x={CITY.counter - 80} y={FEET - 470} width={110} height={120} rx={14} fill="#5c6672" />
      <rect x={CITY.counter + 120} y={340} width={240} height={150} rx={10} fill="#2f5d50" />
    </g>
    <Txt x={CITY.counter + 240} y={400} t="MENU" size={30} color="#fdf6e3" />
    <Txt x={CITY.counter + 240} y={444} t="coffee · tea" size={24} color="#fdf6e3" />
    {[CITY.cafeT1, CITY.cafeT2].map((x) => (
      <Glow key={x} x={x} y={230} r={260} o={0.45} />
    ))}
    {children}
  </g>
);
