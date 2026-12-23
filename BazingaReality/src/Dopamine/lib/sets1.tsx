// Story 17.1 · Part 1 sets (Claude, 2026-12-20). Every set is a 1920×1080 world, bright, 2–4 props, own neon tubes.
//   BEDROOM   11:45 pm — periwinkle wall, night window (neon cyan), pink headboard (neon pink), Flow frame (neon gold).
//   FEED      inside the phone — magenta/violet screen, a centre column of video cards that scrolls on every swipe.
//   CITY      2027 dusk skyline — billboard (Flow s3, neon cyan) + a big "2027" sign (neon pink), windows with phones.
//   MYTH      mint room — DETOX calendar (neon orange) left, the DOPAMINE board (neon blue) right, the host between.
//   SKULL     a giant head in profile with a seesaw inside, three numbered cards on the right (gateway: card 3).
//   DESK      Jan 2 morning — warm yellow wall, snowy window (neon cyan), Flow frame (neon gold), desk + drawer + chair.
import React from "react";
import { AlarmClock, Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, pathProp, rectProp } from "./neon";
import { clamp01, lerp } from "./kit";

export const FEET = 905;

// ================================================================== BEDROOM
export const BED = {
  mt: 690, // mattress top
  ex: 820, // Ethan's hips x
  s: 1.7,
  win: { x: 130, y: 140, w: 420, h: 360 },
  frame: { x: 1480, y: 290, w: 560, h: 315 }, // centre + size (Flow s1)
} as const;
export const ETHAN_BED_Y = BED.mt + 98 * BED.s;
/** The phone in Ethan's hands (Toon hold, seated): centre + its screen rect (world). */
export const BED_PHONE = { x: BED.ex, y: ETHAN_BED_Y - 148 * BED.s } as const;
export const BED_SCREEN = { x: BED_PHONE.x, y: BED_PHONE.y - 1 * BED.s, w: 24 * BED.s, h: 44 * BED.s } as const;

const bedNeon = [
  rectProp("bed-win", BED.win.x - 14, BED.win.y - 14, BED.win.w + 28, BED.win.h + 28, 16, NEO.cyan),
  rectProp("bed-head", 612, 422, 96, 456, 34, NEO.pink),
  rectProp("bed-frame", BED.frame.x - BED.frame.w / 2 - 26, BED.frame.y - BED.frame.h / 2 - 26, BED.frame.w + 52, BED.frame.h + 52, 26, NEO.gold),
];

/** `morning` (Part 9+): a day sky in the window and a warmer room; default night (Parts 1–2 unchanged). */
export const BedroomBack: React.FC<{ readonly clock: string; readonly morning?: boolean }> = ({ clock, morning = false }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#7378cc" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#a487c4" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      {/* window: night sky, moon, stars */}
      <g {...O} strokeWidth={2.4}>
        <rect x={BED.win.x} y={BED.win.y} width={BED.win.w} height={BED.win.h} rx={10} fill="#2c3577" />
        <circle cx={BED.win.x + 300} cy={BED.win.y + 100} r={44} fill="#fff3c4" />
        <circle cx={BED.win.x + 318} cy={BED.win.y + 88} r={40} fill="#2c3577" stroke="none" />
      </g>
      {morning && (
        <g>
          <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#ffe0b8" stroke="none" />
          <rect x={-100} y={FEET} width={2120} height={300} fill="#d9a877" stroke={INK} strokeWidth={2.4} />
          <rect x={BED.win.x} y={BED.win.y} width={BED.win.w} height={BED.win.h} rx={10} fill="#bfe6ff" stroke={INK} strokeWidth={2.4} />
          <circle cx={BED.win.x + 300} cy={BED.win.y + 110} r={46} fill="#ffe27a" stroke={INK} strokeWidth={2.4} />
          <path d={`M ${BED.win.x} ${BED.win.y + 290} Q ${BED.win.x + 210} ${BED.win.y + 240} ${BED.win.x + BED.win.w} ${BED.win.y + 280} L ${BED.win.x + BED.win.w} ${BED.win.y + BED.win.h} L ${BED.win.x} ${BED.win.y + BED.win.h} Z`} fill="#8fd18b" stroke={INK} strokeWidth={2.4} />
        </g>
      )}
      {!morning && [[60, 60], [150, 120], [230, 50], [90, 230], [200, 270], [350, 230], [330, 310]].map(([dx, dy], i) => (
        <path key={i} d={`M ${BED.win.x + dx} ${BED.win.y + dy - 8} L ${BED.win.x + dx + 2} ${BED.win.y + dy - 2} L ${BED.win.x + dx + 8} ${BED.win.y + dy} L ${BED.win.x + dx + 2} ${BED.win.y + dy + 2} L ${BED.win.x + dx} ${BED.win.y + dy + 8} L ${BED.win.x + dx - 2} ${BED.win.y + dy + 2} L ${BED.win.x + dx - 8} ${BED.win.y + dy} L ${BED.win.x + dx - 2} ${BED.win.y + dy - 2} Z`} fill="#fff6c9" stroke="none" />
      ))}
      <g {...O} strokeWidth={2.4} fill="none">
        <rect x={BED.win.x} y={BED.win.y} width={BED.win.w} height={BED.win.h} rx={10} stroke="#fff3dc" strokeWidth={14} />
        <rect x={BED.win.x - 7} y={BED.win.y - 7} width={BED.win.w + 14} height={BED.win.h + 14} rx={14} />
        <path d={`M ${BED.win.x + BED.win.w / 2} ${BED.win.y} L ${BED.win.x + BED.win.w / 2} ${BED.win.y + BED.win.h} M ${BED.win.x} ${BED.win.y + BED.win.h / 2} L ${BED.win.x + BED.win.w} ${BED.win.y + BED.win.h / 2}`} stroke="#fff3dc" strokeWidth={10} />
      </g>
      {/* nightstand + lamp glow */}
      <Glow x={470} y={600} r={190} o={0.45} c="#ffe6a8" />
      <g {...O} strokeWidth={2.4}>
        <rect x={300} y={720} width={220} height={185} rx={10} fill="#c98b5c" />
        <path d="M 300 800 L 520 800" />
        <circle cx={410} cy={762} r={7} fill={INK} />
        <circle cx={410} cy={842} r={7} fill={INK} />
        <path d="M 490 720 L 490 640" strokeWidth={6} />
        <path d="M 455 640 L 525 640 L 510 590 L 470 590 Z" fill="#ffd77a" />
      </g>
      {/* bed: headboard, frame, mattress, pillow */}
      <g {...O} strokeWidth={2.4}>
        <rect x={620} y={430} width={80} height={440} rx={30} fill="#f08fb0" />
        <rect x={640} y={BED.mt} width={930} height={112} rx={14} fill="#f7f3ff" />
        <rect x={620} y={BED.mt + 108} width={970} height={62} rx={12} fill="#a8704b" />
        <rect x={640} y={BED.mt + 168} width={26} height={FEET - BED.mt - 168} fill="#7a5236" />
        <rect x={1540} y={BED.mt + 168} width={26} height={FEET - BED.mt - 168} fill="#7a5236" />
        <ellipse cx={765} cy={BED.mt - 40} rx={86} ry={56} fill="#ffffff" />
      </g>
    </L>
    <L kind="props">
      <AlarmClock x={410} y={690} t={clock} s={0.82} />
    </L>
    <NeonGroup props={bedNeon} />
  </g>
);

/** The blanket over Ethan's legs (drawn after him). */
export const Blanket: React.FC = () => (
  <L kind="bg">
    <g {...O} strokeWidth={2.4}>
      <path d={`M 772 ${BED.mt + 10} Q 860 ${BED.mt - 50} 975 ${BED.mt - 56} Q 1100 ${BED.mt - 50} 1250 ${BED.mt - 22} L 1580 ${BED.mt - 6} Q 1600 ${BED.mt + 80} 1592 ${BED.mt + 176} L 756 ${BED.mt + 176} Q 748 ${BED.mt + 80} 772 ${BED.mt + 10} Z`} fill="#3fb3a6" />
      <path d={`M 900 ${BED.mt - 40} Q 960 ${BED.mt + 20} 930 ${BED.mt + 120} M 1200 ${BED.mt - 26} Q 1250 ${BED.mt + 40} 1230 ${BED.mt + 124}`} fill="none" stroke="#2a8c81" strokeWidth={4} />
    </g>
  </L>
);

// ================================================================== FEED (inside the phone)
export const FEED = { col: { x: 650, y: 34, w: 620, h: 1012 }, cardH: 360, gap: 36 } as const;
const feedNeon = [rectProp("feed-col", FEED.col.x - 16, FEED.col.y - 14, FEED.col.w + 32, FEED.col.h + 28, 56, NEO.pink)];
const CARD_C = ["#ff8a65", "#4fc3b0", "#ffd35c", "#8ec5ff", "#c39bef", "#ff9fc6", "#9be27a", "#ffb347"];

/** A simple icon per video kind (centre 0,0, ~200 px). */
const VideoIcon: React.FC<{ readonly k: number }> = ({ k }) => {
  switch (k % 6) {
    case 0: // cat on a skateboard
      return (
        <g {...O} strokeWidth={3}>
          <path d="M -60 10 L -70 -60 L -30 -30 L 30 -30 L 70 -60 L 60 10 Q 60 60 0 60 Q -60 60 -60 10 Z" fill="#f2f2f2" />
          <circle cx={-24} cy={4} r={6} fill={INK} />
          <circle cx={24} cy={4} r={6} fill={INK} />
          <path d="M -8 24 L 0 30 L 8 24" fill="none" />
          <rect x={-90} y={72} width={180} height={16} rx={8} fill="#5b4bd6" />
          <circle cx={-60} cy={96} r={10} fill={INK} />
          <circle cx={60} cy={96} r={10} fill={INK} />
        </g>
      );
    case 1: // cupcake
      return (
        <g {...O} strokeWidth={3}>
          <path d="M -60 0 L 60 0 L 44 90 L -44 90 Z" fill="#d9a066" />
          <path d="M -70 4 Q -70 -60 0 -70 Q 70 -60 70 4 Z" fill="#ff7eb3" />
          <circle cx={0} cy={-80} r={14} fill="#e53935" />
        </g>
      );
    case 2: // a dancer
      return (
        <g {...O} strokeWidth={5} fill="none">
          <circle cx={0} cy={-62} r={22} fill="#fff" strokeWidth={3} />
          <path d="M 0 -40 L 0 30 M 0 -20 L -50 -50 M 0 -20 L 50 -2 M 0 30 L -40 90 M 0 30 L 46 80" />
        </g>
      );
    case 3: // a car
      return (
        <g {...O} strokeWidth={3}>
          <path d="M -100 30 L -100 -10 L -50 -14 L -20 -56 L 50 -56 L 80 -14 L 100 -8 L 100 30 Z" fill="#e53935" />
          <path d="M -12 -48 L 40 -48 L 62 -16 L -34 -16 Z" fill="#cfefff" />
          <circle cx={-56} cy={34} r={22} fill={INK} />
          <circle cx={56} cy={34} r={22} fill={INK} />
        </g>
      );
    case 4: // a burger
      return (
        <g {...O} strokeWidth={3}>
          <path d="M -80 -10 Q -80 -76 0 -76 Q 80 -76 80 -10 Z" fill="#f0b45a" />
          <rect x={-86} y={-10} width={172} height={22} rx={8} fill="#6fbf4a" />
          <rect x={-82} y={12} width={164} height={26} rx={10} fill="#7a4a2a" />
          <path d="M -80 38 L 80 38 Q 80 70 0 70 Q -80 70 -80 38 Z" fill="#f0b45a" />
        </g>
      );
    default: // a star burst
      return (
        <g {...O} strokeWidth={3}>
          <path d="M 0 -80 L 22 -26 L 80 -26 L 34 8 L 50 66 L 0 32 L -50 66 L -34 8 L -80 -26 L -22 -26 Z" fill="#ffd23f" />
        </g>
      );
  }
};

/** The scrolling column of video cards. `scroll` = cards scrolled so far (float). `blur` 0–1 fades the faces of the cards. */
export const FeedColumn: React.FC<{ readonly scroll: number; readonly lock?: number }> = ({ scroll, lock = 0 }) => {
  const { col, cardH, gap } = FEED;
  const step = cardH + gap;
  const y0 = col.y + 40 - scroll * step;
  const first = Math.max(0, Math.floor(scroll) - 1);
  return (
    <g>
      <L kind="bg">
        <rect x={col.x} y={col.y} width={col.w} height={col.h} rx={48} fill="#191a33" stroke={INK} strokeWidth={2.4} />
      </L>
      <defs>
        <clipPath id="feedclip">
          <rect x={col.x + 6} y={col.y + 6} width={col.w - 12} height={col.h - 12} rx={44} />
        </clipPath>
      </defs>
      <L kind="props">
        <g clipPath="url(#feedclip)">
          {Array.from({ length: 5 }, (_, j) => {
            const i = first + j;
            const y = y0 + i * step;
            const cx = col.x + col.w / 2;
            return (
              <g key={i}>
                <rect x={col.x + 30} y={y} width={col.w - 60} height={cardH} rx={26} fill={CARD_C[i % CARD_C.length]} stroke={INK} strokeWidth={2.4} />
                <g transform={`translate(${cx - 40} ${y + cardH / 2 - 10})`}>
                  <VideoIcon k={i} />
                </g>
                {/* like / comment / share icons */}
                <g {...O} strokeWidth={2.2}>
                  <path d={`M ${col.x + col.w - 92} ${y + 110} c -14 -16 -34 -4 -20 14 l 20 18 l 20 -18 c 14 -18 -6 -30 -20 -14 Z`} fill="#ffffff" />
                  <rect x={col.x + col.w - 112} y={y + 160} width={40} height={30} rx={8} fill="#ffffff" />
                  <path d={`M ${col.x + col.w - 112} ${y + 236} L ${col.x + col.w - 72} ${y + 220} L ${col.x + col.w - 82} ${y + 256} Z`} fill="#ffffff" />
                </g>
                <rect x={col.x + 60} y={y + cardH - 26} width={col.w - 120} height={8} rx={4} fill="#ffffff" opacity={0.6} stroke="none" />
                <rect x={col.x + 60} y={y + cardH - 26} width={(col.w - 120) * ((i * 0.37) % 1)} height={8} rx={4} fill={INK} opacity={0.5} stroke="none" />
              </g>
            );
          })}
        </g>
      </L>
      {lock > 0.01 && (
        <L kind="props">
          <g transform={`translate(${col.x + col.w / 2} ${col.y + col.h / 2}) scale(${0.6 + 0.4 * clamp01(lock)})`} opacity={clamp01(lock * 1.5)} {...O} strokeWidth={4}>
            <circle r={120} fill="#191a33" opacity={0.85} stroke="none" />
            <path d="M -34 -10 L -34 -44 Q -34 -84 0 -84 Q 34 -84 34 -44 L 34 -10" fill="none" stroke="#ffffff" strokeWidth={14} />
            <rect x={-56} y={-14} width={112} height={92} rx={14} fill="#ffffff" />
          </g>
        </L>
      )}
      <NeonGroup props={feedNeon} />
    </g>
  );
};

export const FeedBack: React.FC = () => (
  <L kind="bg">
    <defs>
      <linearGradient id="feedbg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#6a4bd8" />
        <stop offset="100%" stopColor="#e0559b" />
      </linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={1280} fill="url(#feedbg)" />
    {[[180, 160, 70], [1700, 900, 90], [1760, 220, 50], [240, 900, 60]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" opacity={0.08} />
    ))}
  </L>
);

/** A small thumbnail tile (video k) — "the last three videos" list. `fog` 0–1 hides it behind a "?". */
export const MiniTile: React.FC<{ readonly x: number; readonly y: number; readonly k: number; readonly fog: number; readonly p: number }> = ({ x, y, k, fog, p }) => {
  if (p <= 0.01) return null;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-110} y={-66} width={220} height={132} rx={16} fill={CARD_C[k % CARD_C.length]} stroke={INK} strokeWidth={2.4} />
        <g transform="scale(0.42)" opacity={1 - fog}>
          <VideoIcon k={k} />
        </g>
        {fog > 0.01 && (
          <g opacity={fog}>
            <rect x={-110} y={-66} width={220} height={132} rx={16} fill="#d8d6ea" stroke={INK} strokeWidth={2.4} />
            <T x={0} y={26} t="?" size={80} c={PAL.navy} />
          </g>
        )}
      </g>
    </L>
  );
};

// ================================================================== CITY 2027
export const CITY = { bill: { x: 960, y: 300, w: 560, h: 315 }, sign: { x: 1560, y: 250 } } as const;
const cityNeon = [
  rectProp("city-bill", CITY.bill.x - CITY.bill.w / 2 - 28, CITY.bill.y - CITY.bill.h / 2 - 28, CITY.bill.w + 56, CITY.bill.h + 56, 22, NEO.cyan),
  rectProp("city-sign", CITY.sign.x - 190, CITY.sign.y - 80, 380, 160, 30, NEO.pink),
];
/** Lit windows of the skyline (x, y); `phones` 0–1 lights a phone glow in more and more of them. */
export const CITY_WINDOWS: readonly (readonly [number, number])[] = (() => {
  const out: [number, number][] = [];
  const blocks = [
    [60, 560, 3, 4],
    [380, 520, 3, 5],
    [1260, 600, 3, 4],
    [1600, 470, 3, 5],
  ];
  for (const [bx, by, cols, rows] of blocks)
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push([bx + 40 + c * 78, by + 50 + r * 96]);
  return out;
})();

export const CityBack: React.FC<{ readonly now: number; readonly phones: number }> = ({ now, phones }) => (
  <g>
    <L kind="bg">
      <defs>
        <linearGradient id="citysky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a2f8f" />
          <stop offset="70%" stopColor="#d8618f" />
          <stop offset="100%" stopColor="#ffa77a" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1280} fill="url(#citysky)" />
      {[[160, 120], [420, 70], [700, 150], [1250, 90], [1820, 140], [1500, 60]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3 + (i % 2)} fill="#fff6c9" />
      ))}
      <g {...O} strokeWidth={2.4}>
        <rect x={40} y={560} width={280} height={600} fill="#2f9e9a" />
        <rect x={360} y={520} width={280} height={640} fill="#e0705a" />
        <rect x={660} y={520} width={600} height={640} fill="#6c5fc7" />
        <rect x={1240} y={600} width={280} height={560} fill="#e8b23c" />
        <rect x={1580} y={470} width={290} height={690} fill="#3c8dd6" />
        {/* billboard posts on the middle building */}
        <rect x={790} y={460} width={20} height={70} fill="#4a4e69" />
        <rect x={1110} y={460} width={20} height={70} fill="#4a4e69" />
        <rect x={1720} y={330} width={16} height={150} fill="#4a4e69" />
      </g>
    </L>
    <L kind="props">
      {CITY_WINDOWS.map(([x, y], i) => {
        const on = phones * CITY_WINDOWS.length > ((i * 7) % CITY_WINDOWS.length) + 0.5;
        return (
          <g key={i} {...O} strokeWidth={2}>
            <rect x={x - 26} y={y - 34} width={52} height={66} rx={6} fill={on ? "#ffe9a6" : "#ffd36b"} />
            {on && (
              <g>
                <circle cx={x} cy={y + 4} r={20} fill="#9fe3ff" opacity={0.45 + 0.15 * Math.sin(now * 3 + i)} stroke="none" />
                <rect x={x - 7} y={y - 8} width={14} height={24} rx={3} fill="#2d2f45" strokeWidth={1.4} />
                <rect x={x - 5} y={y - 6} width={10} height={18} rx={2} fill="#c9f1ff" stroke="none" />
              </g>
            )}
          </g>
        );
      })}
      {/* the 2027 sign */}
      <g {...O} strokeWidth={2.6}>
        <rect x={CITY.sign.x - 176} y={CITY.sign.y - 66} width={352} height={132} rx={24} fill="#2a1f4a" />
      </g>
      <T x={CITY.sign.x} y={CITY.sign.y + 36} t="2027" size={104} c="#ffd1ec" />
    </L>
    <NeonGroup props={cityNeon} />
  </g>
);

// ================================================================== MYTH ROOM
export const MYTH = {
  cal: { x: 140, y: 270, w: 600, h: 470 },
  board: { x: 1150, y: 250, w: 660, h: 500 },
  hostX: 945,
} as const;
const mythNeon = [
  rectProp("myth-cal", MYTH.cal.x - 16, MYTH.cal.y - 16, MYTH.cal.w + 32, MYTH.cal.h + 32, 26, NEO.orange),
  rectProp("myth-board", MYTH.board.x - 16, MYTH.board.y - 16, MYTH.board.w + 32, MYTH.board.h + 32, 26, NEO.blue),
];
/** Day squares of the DETOX calendar (centre x, y). */
export const CAL_DAYS: readonly (readonly [number, number])[] = Array.from({ length: 7 }, (_, i) => [MYTH.cal.x + 100 + (i % 4) * 133, MYTH.cal.y + 210 + Math.floor(i / 4) * 150] as const);

export const MythBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#bfe8de" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#ecd1a4" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <rect x={MYTH.cal.x} y={MYTH.cal.y} width={MYTH.cal.w} height={MYTH.cal.h} rx={18} fill="#fffaf0" />
        <rect x={MYTH.cal.x} y={MYTH.cal.y} width={MYTH.cal.w} height={96} rx={18} fill="#f4a261" />
        <rect x={MYTH.cal.x + 150} y={MYTH.cal.y - 26} width={20} height={50} rx={8} fill="#4a4e69" />
        <rect x={MYTH.cal.x + MYTH.cal.w - 170} y={MYTH.cal.y - 26} width={20} height={50} rx={8} fill="#4a4e69" />
      </g>
      <T x={MYTH.cal.x + MYTH.cal.w / 2} y={MYTH.cal.y + 68} t="MY DETOX" size={50} c="#ffffff" />
      {CAL_DAYS.map(([x, y], i) => (
        <g key={i}>
          <rect x={x - 54} y={y - 58} width={108} height={116} rx={12} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
          <T x={x - 30} y={y - 22} t={String(i + 1)} size={34} c={PAL.navy} />
        </g>
      ))}
      <g {...O} strokeWidth={2.6}>
        <rect x={MYTH.board.x} y={MYTH.board.y} width={MYTH.board.w} height={MYTH.board.h} rx={20} fill="#fffaf0" />
        <rect x={MYTH.board.x + MYTH.board.w / 2 - 60} y={MYTH.board.y + MYTH.board.h} width={22} height={FEET - MYTH.board.y - MYTH.board.h - 24} fill="#7a5236" />
        <rect x={MYTH.board.x + MYTH.board.w / 2 + 40} y={MYTH.board.y + MYTH.board.h} width={22} height={FEET - MYTH.board.y - MYTH.board.h - 24} fill="#7a5236" />
      </g>
    </L>
    <NeonGroup props={mythNeon} />
  </g>
);

/** The dopamine molecule (skeletal sketch), centre (x, y). */
export const Molecule: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly o?: number }> = ({ x, y, s = 1, o = 1 }) => {
  if (o <= 0.01) return null;
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 6;
    return [Math.cos(a) * 70, Math.sin(a) * 70] as const;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
      <path d={`M ${hex.map((p) => p.join(" ")).join(" L ")} Z`} />
      <path d={`M ${hex[1][0] * 0.78} ${hex[1][1] * 0.78} L ${hex[2][0] * 0.78} ${hex[2][1] * 0.78} M ${hex[3][0] * 0.78} ${hex[3][1] * 0.78} L ${hex[4][0] * 0.78} ${hex[4][1] * 0.78} M ${hex[5][0] * 0.78} ${hex[5][1] * 0.78} L ${hex[0][0] * 0.78} ${hex[0][1] * 0.78}`} />
      <path d={`M ${hex[0][0]} ${hex[0][1]} L ${hex[0][0] + 60} ${hex[0][1] - 35} L ${hex[0][0] + 120} ${hex[0][1]} L ${hex[0][0] + 180} ${hex[0][1] - 35}`} />
      <path d={`M ${hex[4][0]} ${hex[4][1]} L ${hex[4][0] - 40} ${hex[4][1] - 60} M ${hex[3][0]} ${hex[3][1]} L ${hex[3][0] - 70} ${hex[3][1]}`} />
      <text x={hex[0][0] + 192} y={hex[0][1] - 32} fontFamily="Luckiest Guy" fontSize={34} fill={PAL.blue} stroke="none">NH₂</text>
      <text x={hex[4][0] - 92} y={hex[4][1] - 64} fontFamily="Luckiest Guy" fontSize={34} fill={PAL.coral} stroke="none">HO</text>
      <text x={hex[3][0] - 156} y={hex[3][1] + 12} fontFamily="Luckiest Guy" fontSize={34} fill={PAL.coral} stroke="none">HO</text>
    </g>
  );
};

/** Tiny board sketches for "get out of bed / walk across the room / lift a fork" (centre 0,0, ~150 px). */
export const MiniSketch: React.FC<{ readonly k: 0 | 1 | 2 }> = ({ k }) => (
  <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round">
    {k === 0 && (
      <g>
        <rect x={-70} y={10} width={140} height={34} rx={8} fill="#cfe3f5" />
        <rect x={-76} y={-30} width={16} height={74} rx={6} fill="#f08fb0" />
        <circle cx={-38} cy={-4} r={16} fill="#ffffff" />
        <path d="M -20 4 L 60 4" />
        <path d="M 66 -50 L 62 -20 M 46 -50 L 50 -22" stroke={PAL.navy} />
      </g>
    )}
    {k === 1 && (
      <g>
        <circle cx={-10} cy={-56} r={16} fill="#ffffff" />
        <path d="M -10 -40 L -10 10 M -10 -24 L -36 0 M -10 -24 L 16 0 M -10 10 L -30 52 M -10 10 L 12 52" />
        <path d="M 40 40 L 70 40 M 46 24 L 76 24" stroke={PAL.navy} strokeDasharray="6 8" />
      </g>
    )}
    {k === 2 && (
      <g>
        <path d="M -60 50 L 20 -30" strokeWidth={6} />
        <path d="M 20 -30 L 40 -60 M 28 -24 L 50 -52 M 36 -18 L 58 -44" />
        <ellipse cx={-10} cy={56} rx={66} ry={14} fill="#ffffff" />
      </g>
    )}
  </g>
);

/** A shower head + water lines and a "5:00 AM" alarm (the motivational-speech clichés), centre (x, y). */
export const Cliches: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`}>
      <g fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round">
        <path d="M -230 -100 L -230 -130 L -150 -130 L -150 -110" strokeWidth={8} />
        <path d="M -190 -110 L -110 -110 L -120 -86 L -180 -86 Z" fill="#a8dadc" />
        {[-170, -150, -130].map((xx, i) => (
          <path key={i} d={`M ${xx} -70 L ${xx - 8} 10`} stroke="#457b9d" strokeDasharray="10 10" />
        ))}
      </g>
      <AlarmClock x={150} y={-40} t="5:00" red s={1.2} />
      <T x={150} y={60} t="AM" size={40} c={PAL.navy} />
    </g>
  );

// ================================================================== SKULL (seesaw inside the head)
export const SKULL = { brain: { x: 560, y: 470 }, page: { x: 1420, y: 900, w: 320, h: 180 } } as const;
const HEAD_D =
  "M 300 1010 L 300 860 Q 150 800 130 620 Q 110 380 300 230 Q 470 110 700 140 Q 940 180 1010 400 Q 1040 500 1010 560 L 1080 680 Q 1088 700 1060 708 L 1016 716 L 1030 790 Q 1032 820 1000 826 L 1012 870 Q 1010 920 940 920 L 820 916 L 800 1010 Z";
const skullNeon = [pathProp("skull-head", HEAD_D, [130, 140, 1088, 1010], 3000, NEO.pink, 5), circleProp("skull-pivot", SKULL.brain.x, SKULL.brain.y + 120, 26, NEO.gold)];

/** The giant head in profile (facing right) with the brain and a seesaw inside. `tilt` degrees (+ = right end down). */
export const SkullBack: React.FC<{ readonly tilt: number; readonly glow: number }> = ({ tilt, glow }) => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1280} fill="#ffe7cf" />
      {[[1700, 140, 120], [1250, 80, 70], [1820, 560, 80]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#ffd2a8" opacity={0.6} />
      ))}
      <path d={HEAD_D} fill="#f6c7a6" stroke={INK} strokeWidth={3} />
      <path d="M 250 520 Q 240 330 420 240 Q 600 170 780 250 Q 920 330 900 500 Q 880 620 720 630 Q 560 650 400 640 Q 260 630 250 520 Z" fill="#f7b8cc" stroke={INK} strokeWidth={2.6} />
      {["M 330 400 Q 380 360 420 420", "M 480 300 Q 520 350 480 400", "M 640 290 Q 610 350 670 380", "M 780 360 Q 740 420 800 460", "M 360 560 Q 450 520 520 580", "M 620 560 Q 700 520 780 570"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#d98aa4" strokeWidth={4} strokeLinecap="round" />
      ))}
      {glow > 0.01 && <circle cx={SKULL.brain.x} cy={SKULL.brain.y} r={260} fill="#fff4b0" opacity={0.35 * glow} />}
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <path d={`M ${SKULL.brain.x - 46} ${SKULL.brain.y + 150} L ${SKULL.brain.x} ${SKULL.brain.y + 104} L ${SKULL.brain.x + 46} ${SKULL.brain.y + 150} Z`} fill="#4a4e69" />
        <g transform={`rotate(${tilt} ${SKULL.brain.x} ${SKULL.brain.y + 100})`}>
          <rect x={SKULL.brain.x - 230} y={SKULL.brain.y + 86} width={460} height={24} rx={10} fill="#e63946" />
          <rect x={SKULL.brain.x - 238} y={SKULL.brain.y + 50} width={58} height={40} rx={10} fill="#457b9d" />
          <rect x={SKULL.brain.x + 180} y={SKULL.brain.y + 50} width={58} height={40} rx={10} fill="#457b9d" />
        </g>
      </g>
    </L>
    <NeonGroup props={skullNeon} />
  </g>
);

// ================================================================== DESK ROOM (Jan 2)
export const DESK = {
  win: { x: 1380, y: 140, w: 400, h: 380 },
  frame: { x: 880, y: 300, w: 480, h: 270 },
  top: 650,
  x0: 600,
  x1: 1220,
  drawer: { x: 990, y: 676, w: 200, h: 110 },
  chairX: 460,
} as const;
const deskNeon = [
  rectProp("desk-win", DESK.win.x - 14, DESK.win.y - 14, DESK.win.w + 28, DESK.win.h + 28, 16, NEO.cyan),
  rectProp("desk-frame", DESK.frame.x - DESK.frame.w / 2 - 26, DESK.frame.y - DESK.frame.h / 2 - 26, DESK.frame.w + 52, DESK.frame.h + 52, 24, NEO.gold),
];

export const DeskBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#fbe3a6" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#d9a877" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      {/* winter window: light sky, snowy hill, two pines */}
      <g {...O} strokeWidth={2.4}>
        <rect x={DESK.win.x} y={DESK.win.y} width={DESK.win.w} height={DESK.win.h} rx={10} fill="#bfe6ff" />
        <path d={`M ${DESK.win.x} ${DESK.win.y + 290} Q ${DESK.win.x + 200} ${DESK.win.y + 230} ${DESK.win.x + DESK.win.w} ${DESK.win.y + 280} L ${DESK.win.x + DESK.win.w} ${DESK.win.y + DESK.win.h} L ${DESK.win.x} ${DESK.win.y + DESK.win.h} Z`} fill="#ffffff" />
        <path d={`M ${DESK.win.x + 110} ${DESK.win.y + 150} L ${DESK.win.x + 160} ${DESK.win.y + 270} L ${DESK.win.x + 60} ${DESK.win.y + 270} Z`} fill="#3a9d6c" />
        <path d={`M ${DESK.win.x + 290} ${DESK.win.y + 120} L ${DESK.win.x + 350} ${DESK.win.y + 260} L ${DESK.win.x + 230} ${DESK.win.y + 260} Z`} fill="#3a9d6c" />
        <circle cx={DESK.win.x + 320} cy={DESK.win.y + 70} r={34} fill="#fff1a8" />
      </g>
      <g fill="none" stroke="#fffaf0" strokeWidth={12}>
        <rect x={DESK.win.x} y={DESK.win.y} width={DESK.win.w} height={DESK.win.h} rx={10} />
        <path d={`M ${DESK.win.x + DESK.win.w / 2} ${DESK.win.y} L ${DESK.win.x + DESK.win.w / 2} ${DESK.win.y + DESK.win.h}`} />
      </g>
      <rect x={DESK.win.x - 7} y={DESK.win.y - 7} width={DESK.win.w + 14} height={DESK.win.h + 14} rx={14} fill="none" stroke={INK} strokeWidth={2.4} />
      <Glow x={DESK.win.x + 200} y={DESK.win.y + 200} r={360} o={0.35} c="#fff7d6" />
      {/* chair */}
      <g {...O} strokeWidth={2.2}>
        <rect x={DESK.chairX - 80} y={FEET - 98 * 1.85 - 130} width={22} height={98 * 1.85 + 130} rx={6} fill="#4a7bb7" />
        <rect x={DESK.chairX - 80} y={FEET - 98 * 1.85} width={150} height={20} rx={6} fill="#4a7bb7" />
        <rect x={DESK.chairX + 50} y={FEET - 98 * 1.85 + 20} width={18} height={98 * 1.85 - 20} fill="#4a7bb7" />
      </g>
    </L>
  </g>
);

/** Desk + drawer (drawn in front of the seated Ethan's legs). `drawerOpen` 0–1 slides the drawer out to the right. */
export const DeskFront: React.FC<{ readonly drawerOpen: number }> = ({ drawerOpen }) => {
  const dx = lerp(0, 110, clamp01(drawerOpen));
  return (
    <g>
      <L kind="bg">
        <g {...O} strokeWidth={2.4}>
          <rect x={DESK.x0} y={DESK.top} width={DESK.x1 - DESK.x0} height={28} rx={8} fill="#c98b5c" />
          <rect x={DESK.x0 + 20} y={DESK.top + 28} width={24} height={FEET - DESK.top - 28} fill="#9a6440" />
          <rect x={DESK.drawer.x - 10} y={DESK.top + 28} width={DESK.drawer.w + 30} height={FEET - DESK.top - 28} fill="#b57a50" />
          <rect x={DESK.drawer.x + dx} y={DESK.drawer.y} width={DESK.drawer.w} height={DESK.drawer.h} rx={8} fill="#d9a06c" />
          <rect x={DESK.drawer.x + dx + DESK.drawer.w / 2 - 28} y={DESK.drawer.y + DESK.drawer.h / 2 - 7} width={56} height={14} rx={7} fill="#4a4e69" />
        </g>
      </L>
      <NeonGroup props={deskNeon} />
    </g>
  );
};

/** Open blank notebook on the desk, centre-bottom (x, y). */
export const Notebook: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
        <path d="M -130 0 L -120 -46 L 0 -40 L 0 0 Z" fill="#ffffff" />
        <path d="M 130 0 L 120 -46 L 0 -40 L 0 0 Z" fill="#ffffff" />
        <path d="M -136 2 L 136 2" strokeWidth={5} stroke="#e07a5f" />
        <path d="M -104 -30 L -18 -27 M -106 -18 L -18 -15 M 18 -27 L 104 -30 M 18 -15 L 106 -18" stroke="#b9c7d6" strokeWidth={2} />
      </g>
    </L>
  );

/** A rounded app icon (k = 0 pink "heart" app, 1 blue "play" app), centre (x, y). */
export const AppIcon: React.FC<{ readonly x: number; readonly y: number; readonly k: 0 | 1; readonly s?: number; readonly o?: number }> = ({ x, y, k, s = 1, o = 1 }) =>
  o <= 0.01 || s <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...O} strokeWidth={2.4 / s}>
        <rect x={-44} y={-44} width={88} height={88} rx={22} fill={k === 0 ? "#ff4f8b" : "#3f7cff"} />
        {k === 0 ? (
          <path d="M 0 22 C -30 0 -22 -26 0 -12 C 22 -26 30 0 0 22 Z" fill="#ffffff" />
        ) : (
          <path d="M -12 -20 L 20 0 L -12 20 Z" fill="#ffffff" />
        )}
      </g>
    </L>
  );
