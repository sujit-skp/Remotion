// Story 17.3 · Part 2 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   RESULTS  2400-px world: the results board (two ticket bars), a wall clock (round gateway, "the oldest rules").
//   CAVE     sunset outside a cave: a campfire (round gateway), three cave people, Flow s10 (+ clip) on the rock.
//   COUNTER  2850-px world: a big balance scale (small gift vs huge ask), the LEVEL 2 door (gateway, off-screen at first).
//   SHOP     Ethan's room: a big browser listing card (gateway) with the jacket and the prices; Flow s11 → s12.
//   LAB74    3700-px world, 1974: Tversky (plain figure) + Kahneman's real photo + Flow s13 → the wheel station
//            (the drawn rigged wheel 10 / 65, the question card, Flow s14 globe).
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { FEET } from "./sets1";

const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string }> = ({ w, wall, floor }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L ${w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);

// ================================================================== RESULTS (2400)
export const RES = {
  w: 2400,
  board: { x: 880, y: 430, w: 980, h: 600 },
  clock: { x: 1650, y: 270, r: 92 },
  hostX: 250,
  subjX: 1640, // the 1971 subject, beside the board
} as const;
const resNeon = [
  rectProp("res-board", RES.board.x - RES.board.w / 2 - 28, RES.board.y - RES.board.h / 2 - 28, RES.board.w + 56, RES.board.h + 56, 26, NEO.gold),
  circleProp("res-clock", RES.clock.x, RES.clock.y, RES.clock.r + 30, NEO.cyan),
];
export const ResultsBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={RES.w} wall="#e6dcff" floor="#f3c9a0" />
      <Glow x={RES.board.x} y={RES.board.y} r={620} o={0.3} c="#ffffff" />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={RES.board.x - RES.board.w / 2 - 14} y={RES.board.y - RES.board.h / 2 - 14} width={RES.board.w + 28} height={RES.board.h + 28} rx={18} fill="#9aa3b5" />
        <rect x={RES.board.x - RES.board.w / 2} y={RES.board.y - RES.board.h / 2} width={RES.board.w} height={RES.board.h} rx={10} fill="#ffffff" />
        <path d={`M ${RES.board.x - 380} ${RES.board.y + 220} L ${RES.board.x + 380} ${RES.board.y + 220}`} strokeWidth={4} />
      </g>
    </L>
    <NeonGroup props={resNeon} />
  </g>
);
/** The wall clock; `spin` turns the hands (backwards in the dive: back in time). */
export const WallClock: React.FC<{ readonly spin: number }> = ({ spin }) => {
  const { x, y, r } = RES.clock;
  return (
    <L kind="props">
      <g {...O} strokeWidth={3}>
        <circle cx={x} cy={y} r={r} fill="#ffffff" />
        <circle cx={x} cy={y} r={r - 12} fill="#fff7e0" strokeWidth={2} />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <path key={i} d={`M ${x + Math.sin(a) * (r - 22)} ${y - Math.cos(a) * (r - 22)} L ${x + Math.sin(a) * (r - 32)} ${y - Math.cos(a) * (r - 32)}`} strokeWidth={4} />;
        })}
        <path d={`M ${x} ${y} L ${x + Math.sin(-spin * 0.08) * 42} ${y - Math.cos(-spin * 0.08) * 42}`} strokeWidth={7} />
        <path d={`M ${x} ${y} L ${x + Math.sin(-spin) * 64} ${y - Math.cos(-spin) * 64}`} strokeWidth={4} />
        <circle cx={x} cy={y} r={7} fill={INK} />
      </g>
    </L>
  );
};
/** One ticket stack bar on the board (bottom on the base line). `k` 0–1 grows it. */
export const TicketBar: React.FC<{ readonly x: number; readonly n: number; readonly k: number; readonly c: string }> = ({ x, n, k, c }) => {
  const base = RES.board.y + 220;
  const show = Math.round(n * Math.min(1, k));
  return (
    <L kind="props">
      {Array.from({ length: show }, (_, i) => (
        <g key={i} {...O} strokeWidth={2.2}>
          <rect x={x - 90} y={base - 46 * (i + 1)} width={180} height={40} rx={6} fill={c} />
          <path d={`M ${x - 54} ${base - 46 * (i + 1) + 4} L ${x - 54} ${base - 46 * i - 10}`} stroke="#ffffff" strokeWidth={2} strokeDasharray="4 4" />
        </g>
      ))}
    </L>
  );
};

// ================================================================== CAVE (1920)
export const CAVE = {
  frame: { x: 960, y: 210, w: 440, h: 248 }, // Flow s10 (+ clip), on the rock between the two heads
  fire: { x: 960, y: 800 },
  aX: 640,
  bX: 1300,
  cX: 1720,
} as const;
const caveNeon = [rectProp("cave-frame", CAVE.frame.x - CAVE.frame.w / 2 - 24, CAVE.frame.y - CAVE.frame.h / 2 - 24, CAVE.frame.w + 48, CAVE.frame.h + 48, 20, NEO.orange), circleProp("cave-fire", CAVE.fire.x, CAVE.fire.y - 20, 120, NEO.gold)];
export const CaveBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#ffb877" />
      <rect x={-100} y={420} width={2120} height={600} fill="#ffd29a" />
      <circle cx={1500} cy={520} r={120} fill="#fff1b8" />
      <path d="M -100 640 Q 300 560 700 640 T 1500 620 T 2020 640 L 2020 905 L -100 905 Z" fill="#c98b5c" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#a8774f" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
    </L>
    <L kind="props">
      {/* the cave mouth: rock arch framing the scene */}
      <path d="M -100 -100 L 2020 -100 L 2020 905 L 1880 905 Q 1860 300 1700 120 Q 1300 -20 960 -10 Q 600 -20 240 110 Q 60 300 40 905 L -100 905 Z" fill="#8a6a55" stroke={INK} strokeWidth={2.6} />
      <path d="M 120 400 q 30 -20 60 0 M 1790 300 q 30 -20 50 10 M 1500 60 q 40 -10 70 10" fill="none" stroke="#6b4f3e" strokeWidth={6} strokeLinecap="round" />
    </L>
    <NeonGroup props={caveNeon} />
  </g>
);
/** The campfire (logs + flickering flames). */
export const Campfire: React.FC<{ readonly now: number }> = ({ now }) => {
  const { x, y } = CAVE.fire;
  const f = (k: number) => 1 + 0.08 * Math.sin(now * 11 + k) + 0.05 * Math.sin(now * 17 + k * 2);
  return (
    <L kind="props">
      <Glow x={x} y={y - 60} r={260} o={0.45} c="#ffe08a" />
      <g {...O} strokeWidth={2.6}>
        <rect x={x - 110} y={y + 60} width={220} height={30} rx={14} fill="#8a5434" transform={`rotate(12 ${x} ${y + 75})`} />
        <rect x={x - 110} y={y + 60} width={220} height={30} rx={14} fill="#a86b42" transform={`rotate(-12 ${x} ${y + 75})`} />
        <path d={`M ${x - 70} ${y + 70} Q ${x - 90} ${y - 10 * f(1)} ${x - 20} ${y - 120 * f(2)} Q ${x} ${y - 60} ${x + 20} ${y - 150 * f(3)} Q ${x + 90} ${y - 30 * f(4)} ${x + 70} ${y + 70} Z`} fill="#ff8a3d" />
        <path d={`M ${x - 36} ${y + 70} Q ${x - 40} ${y} ${x} ${y - 80 * f(5)} Q ${x + 44} ${y} ${x + 36} ${y + 70} Z`} fill="#ffd23f" strokeWidth={2} />
      </g>
    </L>
  );
};
/** A roasted drumstick, origin = centre (for a Toon `hold`). */
export const Meat: React.FC = () => (
  <g {...O} strokeWidth={2.2} transform="rotate(-30)">
    <rect x={10} y={-5} width={26} height={10} rx={5} fill="#fff7e0" />
    <circle cx={38} cy={-6} r={6} fill="#fff7e0" />
    <circle cx={38} cy={6} r={6} fill="#fff7e0" />
    <ellipse cx={-8} cy={0} rx={24} ry={17} fill="#b5532a" />
  </g>
);

// ================================================================== COUNTER (2850)
export const CTR = {
  w: 2850,
  scale: { x: 900, top: 300 },
  hostX: 250,
  ethanX: 1500,
  door: { x: 2150, top: 360, w: 260 },
} as const;
const ctrNeon = [
  rectProp("ctr-door", CTR.door.x - CTR.door.w / 2 - 34, CTR.door.top - 34, CTR.door.w + 68, FEET - CTR.door.top + 10, 18, NEO.gold),
  circleProp("ctr-pivot", CTR.scale.x, CTR.scale.top, 70, NEO.green),
];
export const CounterBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={CTR.w} wall="#d2f4e4" floor="#ffcf9e" />
      <Glow x={CTR.scale.x} y={420} r={560} o={0.35} c="#ffffff" />
    </L>
    <L kind="props">
      <g {...O} strokeWidth={2.6}>
        <rect x={CTR.door.x - CTR.door.w / 2 - 18} y={CTR.door.top - 18} width={CTR.door.w + 36} height={FEET - CTR.door.top + 18} rx={10} fill="#f8f3e6" />
        <rect x={CTR.door.x - CTR.door.w / 2} y={CTR.door.top} width={CTR.door.w} height={FEET - CTR.door.top} rx={6} fill="#ffc46b" />
        <rect x={CTR.door.x - 90} y={CTR.door.top + 36} width={180} height={84} rx={12} fill="#ffffff" />
        <circle cx={CTR.door.x - CTR.door.w / 2 + 36} cy={CTR.door.top + 320} r={13} fill={PAL.mustard} />
      </g>
      <T x={CTR.door.x} y={CTR.door.top + 94} t="LEVEL 2" size={36} c={PAL.navy} />
    </L>
    <NeonGroup props={ctrNeon} />
  </g>
);
export const CTR_DOOR = { x: CTR.door.x - CTR.door.w / 2, y: CTR.door.top, w: CTR.door.w, h: FEET - CTR.door.top } as const;
/** The balance scale: `tilt` degrees (+ = right pan down); `left` / `right` draw the pans' loads (origin = pan centre). */
export const Balance: React.FC<{ readonly tilt: number; readonly left?: React.ReactNode; readonly right?: React.ReactNode; readonly link?: number; readonly cut?: number }> = ({ tilt, left, right, link = 0, cut = 0 }) => {
  const { x, top } = CTR.scale;
  const arm = 330;
  const a = (tilt * Math.PI) / 180;
  const lx = x - Math.cos(a) * arm;
  const ly = top - Math.sin(a) * arm;
  const rx = x + Math.cos(a) * arm;
  const ry = top + Math.sin(a) * arm;
  const pan = (px: number, py: number, load: React.ReactNode) => (
    <g>
      <path d={`M ${px} ${py} L ${px - 110} ${py + 200} M ${px} ${py} L ${px + 110} ${py + 200}`} stroke="#4a4e69" strokeWidth={3} />
      <path d={`M ${px - 130} ${py + 200} Q ${px} ${py + 250} ${px + 130} ${py + 200} Z`} fill="#ffd23f" {...O} strokeWidth={2.6} />
      <g transform={`translate(${px} ${py + 196})`}>{load}</g>
    </g>
  );
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={x - 22} y={top} width={44} height={FEET - top - 60} fill="#9aa3b5" />
        <path d={`M ${x - 140} ${FEET - 24} L ${x + 140} ${FEET - 24} L ${x + 90} ${FEET - 70} L ${x - 90} ${FEET - 70} Z`} fill="#9aa3b5" />
        <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke="#4a4e69" strokeWidth={14} />
        <circle cx={x} cy={top} r={20} fill="#ffd23f" />
      </g>
      {pan(lx, ly, left)}
      {pan(rx, ry, right)}
      {link > 0.01 && (
        <g opacity={Math.min(1, link)}>
          {/* the string tying the gift to the ask; `cut` snaps it in the middle */}
          <path d={`M ${lx + 40} ${ly + 150} Q ${(lx + rx) / 2} ${(ly + ry) / 2 + 260 + cut * 60} ${(lx + rx) / 2 - 20 * cut} ${(ly + ry) / 2 + 210 + cut * 120}`} fill="none" stroke="#e0312b" strokeWidth={5} strokeDasharray="10 7" />
          <path d={`M ${rx - 40} ${ry + 150} Q ${(lx + rx) / 2} ${(ly + ry) / 2 + 260 + cut * 60} ${(lx + rx) / 2 + 20 * cut} ${(ly + ry) / 2 + 210 + cut * 120}`} fill="none" stroke="#e0312b" strokeWidth={5} strokeDasharray="10 7" />
        </g>
      )}
    </L>
  );
};
/** A small gift box (bottom centre 0,0). */
export const Gift: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...O} strokeWidth={2.4 / s}>
    <rect x={-34} y={-56} width={68} height={56} rx={6} fill="#ff6b9a" />
    <rect x={-6} y={-56} width={12} height={56} fill="#ffd23f" strokeWidth={1.6 / s} />
    <path d="M 0 -56 C -26 -80 -34 -58 0 -56 C 26 -80 34 -58 0 -56" fill="#ffd23f" />
  </g>
);
/** A huge money sack (bottom centre 0,0). */
export const Sack: React.FC = () => (
  <g {...O} strokeWidth={2.8}>
    <path d="M -90 0 Q -120 -90 -40 -150 L -50 -176 L 50 -176 L 40 -150 Q 120 -90 90 0 Z" fill="#c9a36a" />
    <path d="M -50 -160 L 50 -160" strokeWidth={8} stroke="#8a5434" />
  </g>
);

// ================================================================== SHOP (1920)
export const SHOP = {
  card: { x: 1020, y: 470, w: 700, h: 440 }, // the listing (gateway into 1974)
  frame: { x: 1630, y: 250, w: 380, h: 214 }, // Flow s11 → s12 (its neon ≥ 60 px from the right edge, clear of the card's)
  ethanX: 280,
  hostX: 1660,
} as const;
const shopNeon = [
  rectProp("shop-card", SHOP.card.x - SHOP.card.w / 2 - 26, SHOP.card.y - SHOP.card.h / 2 - 26, SHOP.card.w + 52, SHOP.card.h + 52, 24, NEO.pink),
  rectProp("shop-frame", SHOP.frame.x - SHOP.frame.w / 2 - 24, SHOP.frame.y - SHOP.frame.h / 2 - 24, SHOP.frame.w + 48, SHOP.frame.h + 48, 20, NEO.cyan),
];
export const ShopBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={1920} wall="#fff0d6" floor="#b8d98f" />
      <Glow x={SHOP.card.x} y={SHOP.card.y} r={560} o={0.3} c="#ffffff" />
    </L>
    <NeonGroup props={shopNeon} />
  </g>
);
/** The browser listing card: jacket, the crossed-out $400 (`old` 0–1 shows it, `strike` 0–1 strikes it), the red $190
 *  (`sale`), and `q` turns the old price into a question. */
export const Listing: React.FC<{ readonly p: number; readonly old: number; readonly strike: number; readonly sale: number; readonly q: number }> = ({ p, old, strike, sale, q }) => {
  if (p <= 0.01) return null;
  const { x, y, w, h } = SHOP.card;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.04, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.5)}>
        <g {...O} strokeWidth={2.8}>
          <rect x={x0} y={y0} width={w} height={h} rx={18} fill="#ffffff" />
          <path d={`M ${x0} ${y0 + 54} L ${x0 + w} ${y0 + 54}`} />
          <rect x={x0} y={y0} width={w} height={54} rx={18} fill="#dfe8f5" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={x0 + 34 + i * 30} cy={y0 + 27} r={9} fill={["#ff6b6b", "#ffd23f", "#7ed957"][i]} strokeWidth={2} />
          ))}
          {/* the jacket */}
          <g transform={`translate(${x0 + 190} ${y0 + 250})`}>
            <path d="M -40 -110 L 40 -110 L 120 -70 L 150 90 L 100 100 L 80 0 L 80 120 L -80 120 L -80 0 L -100 100 L -150 90 L -120 -70 Z" fill="#7a4a2e" />
            <path d="M -40 -110 L 0 -40 L 40 -110 M 0 -40 L 0 120" fill="none" stroke="#4a2c1a" strokeWidth={4} />
            <circle cx={-14} cy={10} r={5} fill="#ffd23f" />
            <circle cx={-14} cy={50} r={5} fill="#ffd23f" />
          </g>
        </g>
        {old > 0.01 && (
          <g opacity={Math.min(1, old)}>
            <T x={x0 + 520} y={y0 + 190} t={q > 0.5 ? "$???" : "$400"} size={86} c={PAL.navy} />
            {strike > 0.01 && <path d={`M ${x0 + 400} ${y0 + 186} L ${x0 + 400 + 250 * Math.min(1, strike)} ${y0 + 150}`} stroke="#e0312b" strokeWidth={10} strokeLinecap="round" />}
          </g>
        )}
        {sale > 0.01 && (
          <g transform={`translate(${x0 + 520} ${y0 + 320}) scale(${Math.min(1.1, sale)})`} opacity={Math.min(1, sale)}>
            <T x={0} y={0} t="$190" size={110} c="#e0312b" />
          </g>
        )}
      </g>
    </L>
  );
};
export const SHOP_CARD = { x: SHOP.card.x - SHOP.card.w / 2, y: SHOP.card.y - SHOP.card.h / 2, w: SHOP.card.w, h: SHOP.card.h } as const;
/** A small open laptop, origin = between the hands (for a Toon `hold`); its screen faces the holder. */
export const Laptop: React.FC = () => (
  <g {...O} strokeWidth={2.2}>
    <path d="M -40 -6 L 40 -6 L 48 8 L -48 8 Z" fill="#c0c7d4" />
    <path d="M -36 -6 L -30 -56 L 30 -56 L 36 -6 Z" fill="#4a4e69" />
  </g>
);

// ================================================================== LAB 1974 (3700)
export const LAB74 = {
  w: 3700,
  tverskyX: 300,
  photo: { x: 880, y: 330, w: 280, h: 333 }, // Kahneman (real photo), centre + size — clear of Tversky's tag
  frame: { x: 1420, y: 330, w: 560, h: 315 }, // Flow s13 (+ clip), clear of the photo's label
  hostX: 1760,
  wheel: { x: 2250, y: 470, r: 230 },
  card: { x: 3050, y: 300, w: 620, h: 260 }, // the question / the two results
  globe: { x: 3050, y: 700, w: 400, h: 225 }, // Flow s14
} as const;
const lab74Neon = [
  rectProp("lab74-frame", LAB74.frame.x - LAB74.frame.w / 2 - 26, LAB74.frame.y - LAB74.frame.h / 2 - 26, LAB74.frame.w + 52, LAB74.frame.h + 52, 22, NEO.purple),
  circleProp("lab74-wheel", LAB74.wheel.x, LAB74.wheel.y, LAB74.wheel.r + 36, NEO.pink),
  rectProp("lab74-globe", LAB74.globe.x - LAB74.globe.w / 2 - 24, LAB74.globe.y - LAB74.globe.h / 2 - 24, LAB74.globe.w + 48, LAB74.globe.h + 48, 20, NEO.cyan),
];
export const Lab74Back: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={LAB74.w} wall="#dff3ff" floor="#e8a35f" />
      {Array.from({ length: 20 }, (_, i) => (
        <path key={i} d={`M ${-100 + i * 200} 0 L ${-100 + i * 200} ${FEET - 24}`} stroke="#c6e6f7" strokeWidth={4} />
      ))}
    </L>
    <L kind="props">
      {/* wheel stand */}
      <g {...O} strokeWidth={2.6}>
        <rect x={LAB74.wheel.x - 22} y={LAB74.wheel.y} width={44} height={FEET - LAB74.wheel.y - 50} fill="#a86b42" />
        <rect x={LAB74.wheel.x - 130} y={FEET - 60} width={260} height={36} rx={10} fill="#a86b42" />
      </g>
    </L>
    <NeonGroup props={lab74Neon} />
  </g>
);
const WHEEL_N = [10, 65, 10, 65, 10, 65, 10, 65] as const;
const WHEEL_C = ["#ff6b6b", "#ffd23f", "#4fc3b0", "#6aa8ff", "#ff9f6b", "#c39bef", "#7ed957", "#ff8fa3"] as const;
/** The rigged wheel: eight segments that read only 10 or 65. `rot` degrees; the pointer is at the top. */
export const RiggedWheel: React.FC<{ readonly rot: number }> = ({ rot }) => {
  const { x, y, r } = LAB74.wheel;
  const seg = 360 / WHEEL_N.length;
  return (
    <L kind="props">
      <g transform={`rotate(${rot} ${x} ${y})`}>
        {WHEEL_N.map((_, i) => {
          const a0 = ((i * seg - 90 - seg / 2) * Math.PI) / 180;
          const a1 = (((i + 1) * seg - 90 - seg / 2) * Math.PI) / 180;
          return <path key={i} d={`M ${x} ${y} L ${x + Math.cos(a0) * r} ${y + Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${x + Math.cos(a1) * r} ${y + Math.sin(a1) * r} Z`} fill={WHEEL_C[i]} {...O} strokeWidth={2.4} />;
        })}
        <circle cx={x} cy={y} r={r} fill="none" {...O} strokeWidth={3} />
      </g>
      {/* numbers stay UPRIGHT (a turned "65" read as "59", a turned "10" as "01") */}
      {WHEEL_N.map((n, i) => {
        const am = ((i * seg - 90 + rot) * Math.PI) / 180;
        return <T key={`n${i}`} x={x + Math.cos(am) * r * 0.66} y={y + Math.sin(am) * r * 0.66 + 16} t={String(n)} size={44} c={PAL.navy} />;
      })}
      <circle cx={x} cy={y} r={24} fill="#ffffff" {...O} strokeWidth={2.6} />
      <path d={`M ${x - 22} ${y - r - 44} L ${x + 22} ${y - r - 44} L ${x} ${y - r + 12} Z`} fill="#e0312b" {...O} strokeWidth={2.6} />
    </L>
  );
};
/** Wheel angle that puts segment `i` (0 = a "10", 1 = a "65") under the top pointer, after `turns` full turns. */
export const wheelAt = (i: number, turns: number) => -(i * (360 / WHEEL_N.length)) - 360 * turns;
