// Short 2 — "The double-click test" (P50 sensory gating) as ONE continuous scene. Vertical lab: a tall wall monitor with two
// trace rows (MOST PEOPLE / SOME BRAINS) above; below, a volunteer in headphones gets the EEG cap, a scientist at the desk,
// a shelf of the volunteer's creative work, and Bazi. Twist: Zabelina et al. 2015 — leakier gates went with more creative
// achievements (the shelf lights up). Only what the film says.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey } from "../../WhenYouDie/lib/camera";
import { DrWoman2, Guest, PAL } from "../lib/cast";
import { Chair, Desk, EegCap, Headphones, Laptop, O } from "../lib/places";
import { GOLD } from "../lib/ui";
import data from "./vo2.json";
import { END_TAG, K, OnFloor, SH, ShortShell, Stamp, SW, Txt, Word, headAt, makeBazi, makeCam, makeWords, World } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const T = {
  two: W.at("two clicks"),
  why: W.at("Why can't you stop"),
  put: W.at("Put on a cap"),
  cap: W.at("cap of electrodes"),
  click1: W.at("Click"),
  half: W.at("Half a second later"),
  click2: W.at("click again"),
  after: W.at("After each click"),
  wave: W.at("tiny electrical wave"),
  most: W.at("In most people"),
  smaller: W.at("much smaller"),
  down: W.at("turn it down"),
  but: W.at("But in some brains"),
  through: W.at("gets through"),
  twist: W.at("And here's the twist"),
  y2015: W.at("2015"),
  leakier: W.at("people with leakier gates"),
  creative: W.at("more creative achievements"),
};
export const S2_END = W.last + END_TAG;
const Bazi = makeBazi(WORDS);

// ---------- the set (world 1080 × 1920)
const DOWN = 1500;
const MON = { x0: 110, x1: 970, y0: 290, y1: 900 };
const ROWS = [
  { y: 590, label: "MOST PEOPLE", second: 0.3, at: T.most },
  { y: 835, label: "SOME BRAINS", second: 0.85, at: T.but },
];
const VOL = 430;
const SCI = 850;
const BAZI_X = 650;
const SHELF = { x0: 70, x1: 300, y: 1180 };
const head = headAt(VOL, DOWN, true);

const KEYS: readonly CamKey[] = [
  [0, 1, 540, 960], // the whole lab
  [T.why + 1.4, 1, 540, 960],
  [T.put + 0.3, 2.3, 500, 1200], // the volunteer gets the cap (Bazi beside her)
  [T.half + 1.0, 2.3, 500, 1200],
  [T.after + 0.6, 1.15, 540, 640], // up to the monitor (whole screen in shot)
  [T.through + 0.5, 1.15, 540, 640],
  [T.twist + 0.6, 1.9, 290, 1400], // the shelf of creative work + the volunteer, slow push-in
  [T.creative + 1.0, 2.15, 290, 1420],
  [S2_END - 0.2, 1, 540, 960], // pull back
  [S2_END, 1.05, 540, 980],
];
const { cam } = makeCam(KEYS);

/** One trace row: baseline with two waves (first full, second `second` × as tall), drawn in from `at`. */
const TraceRow: React.FC<{ readonly now: number; readonly y: number; readonly label: string; readonly second: number; readonly at: number; readonly on: boolean }> = ({ now, y, label, second, at, on }) => {
  if (!on) return null;
  const x0 = MON.x0 + 60;
  const x1 = MON.x1 - 60;
  const drawn = ramp(now, at, at + 1.2);
  const pts: string[] = [];
  const N = 120;
  for (let k = 0; k <= N * drawn; k++) {
    const u = k / N;
    const bump = (c: number, h: number) => h * Math.exp(-((u - c) ** 2) / 0.0009);
    const v = bump(0.3, 1) + bump(0.7, second);
    pts.push(`${(x0 + u * (x1 - x0)).toFixed(1)} ${(y - v * 130 + Math.sin(k * 1.9) * 3).toFixed(1)}`);
  }
  return (
    <g>
      <Txt x={(x0 + x1) / 2} y={y - 158} t={label} size={38} c={PAL.paper} />
      <path d={`M ${x0} ${y} L ${x1} ${y}`} stroke="#3e5a6e" strokeWidth={2} />
      {pts.length > 1 && <path d={`M ${pts.join(" L ")}`} fill="none" stroke={second > 0.5 ? PAL.orange : "#7fe0b0"} strokeWidth={6} strokeLinejoin="round" />}
      {drawn >= 1 && (
        <>
          <Txt x={x0 + 0.3 * (x1 - x0)} y={y + 44} t="CLICK 1" size={32} c="#cbd5e1" />
          <Txt x={x0 + 0.7 * (x1 - x0)} y={y + 44} t="CLICK 2" size={32} c="#cbd5e1" />
        </>
      )}
    </g>
  );
};

/** One gold halo behind a shelf item (centre x, y), `p` 0–1 with a little pop. */
const Halo: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly p: number }> = ({ x, y, r, p }) =>
  p <= 0.01 ? null : <circle cx={x} cy={y} r={r * (0.6 + 0.4 * Math.min(1, p))} fill={GOLD} opacity={0.45 * Math.min(1, p)} stroke="none" />;

/** Creative work on the shelf: a small painting, two books, a trophy; each lights up gold on its word; sparkles rise. */
const Shelf: React.FC<{ readonly now: number; readonly g: readonly [number, number, number]; readonly glow: number }> = ({ now, g, glow }) => (
  <g {...O}>
    <Halo x={SHELF.x0 + 62} y={SHELF.y - 62} r={86} p={g[0]} />
    <Halo x={SHELF.x0 + 157} y={SHELF.y - 46} r={62} p={g[1]} />
    <Halo x={SHELF.x0 + 225} y={SHELF.y - 52} r={64} p={g[2]} />
    {glow > 0 &&
      Array.from({ length: 9 }, (_, k) => {
        const ph = (now * 0.55 + k / 9) % 1;
        const x = SHELF.x0 + 16 + ((k * 61) % 220);
        const y = SHELF.y - 70 - ph * 230;
        const r = 9 + (k % 3) * 3;
        return (
          <path
            key={k}
            d={`M ${x} ${y - r} Q ${x} ${y} ${x + r} ${y} Q ${x} ${y} ${x} ${y + r} Q ${x} ${y} ${x - r} ${y} Q ${x} ${y} ${x} ${y - r} Z`}
            fill={GOLD}
            opacity={Math.sin(ph * Math.PI) * glow}
            stroke="none"
          />
        );
      })}
    <rect x={SHELF.x0} y={SHELF.y} width={SHELF.x1 - SHELF.x0} height={16} fill={PAL.wood} />
    <rect x={SHELF.x0 + 14} y={SHELF.y - 120} width={96} height={118} fill={PAL.paper} strokeWidth={3} />
    <path d={`M ${SHELF.x0 + 22} ${SHELF.y - 20} L ${SHELF.x0 + 52} ${SHELF.y - 70} L ${SHELF.x0 + 72} ${SHELF.y - 40} L ${SHELF.x0 + 102} ${SHELF.y - 90}`} stroke={PAL.teal} strokeWidth={5} fill="none" />
    <circle cx={SHELF.x0 + 88} cy={SHELF.y - 98} r={9} fill={PAL.mustard} />
    <rect x={SHELF.x0 + 126} y={SHELF.y - 92} width={34} height={92} fill={PAL.coral} />
    <rect x={SHELF.x0 + 162} y={SHELF.y - 80} width={26} height={80} fill={PAL.blue} />
    <path d={`M ${SHELF.x0 + 206} ${SHELF.y - 84} L ${SHELF.x0 + 244} ${SHELF.y - 84} Q ${SHELF.x0 + 240} ${SHELF.y - 44} ${SHELF.x0 + 225} ${SHELF.y - 40} Q ${SHELF.x0 + 210} ${SHELF.y - 44} ${SHELF.x0 + 206} ${SHELF.y - 84} Z`} fill={g[2] > 0.5 ? GOLD : "#d8c58a"} />
    <rect x={SHELF.x0 + 216} y={SHELF.y - 40} width={18} height={22} fill={PAL.woodDark} />
    <rect x={SHELF.x0 + 204} y={SHELF.y - 18} width={42} height={18} fill={PAL.woodDark} />
  </g>
);

export const Short2: React.FC = () => (
  <ShortShell voice="audio/aw-short2.wav" cues={S2_SFX} bg="#e3eef6">
    {(now) => {
      const c = cam(now);
      const capOn = popAt(now, T.cap);
      const ring = (t: number) => (now >= t && now < t + 0.8 ? (now - t) / 0.8 : -1);
      const rings = [ring(T.click1), ring(T.click2), ring(T.two), ring(T.two + 0.45)].filter((r) => r >= 0);
      const glow = ramp(now, T.leakier, T.leakier + 0.6);
      const g: [number, number, number] = [popAt(now, T.y2015 + 0.2), popAt(now, T.leakier), popAt(now, T.creative)];
      const twoRows = now >= T.but - 0.2;
      return (
        <>
          <World c={c}>
            {/* lab walls + floor */}
            <rect x={0} y={0} width={SW} height={DOWN} fill="#e3eef6" />
            <rect x={0} y={DOWN} width={SW} height={SH - DOWN} fill="#b9c6d2" {...O} />
            <rect x={0} y={0} width={SW} height={90} fill="#cfdde8" />
            {/* the wall monitor */}
            <rect x={MON.x0 - 18} y={MON.y0 - 18} width={MON.x1 - MON.x0 + 36} height={MON.y1 - MON.y0 + 36} rx={20} fill="#5c6672" {...O} />
            <rect x={MON.x0} y={MON.y0} width={MON.x1 - MON.x0} height={MON.y1 - MON.y0} rx={8} fill="#1f2b3a" />
            <Txt x={540} y={MON.y0 + 56} t="BRAIN WAVE AFTER EACH CLICK" size={36} c={PAL.mustard} />
            <TraceRow now={now} {...ROWS[0]} at={T.after + 0.3} on={now >= T.after + 0.3} />
            <TraceRow now={now} {...ROWS[1]} on={twoRows} />
            {/* the cable from the cap to the monitor */}
            {capOn > 0.5 && <path d={`M ${VOL + 60} ${head.y - 30} Q ${VOL + 260} ${head.y - 260} ${MON.x0 + 520} ${MON.y1 + 18}`} stroke={PAL.navy} strokeWidth={4} fill="none" />}
            <Shelf now={now} g={g} glow={glow} />
            {/* desk + scientist */}
            <OnFloor x={SCI + 30} floor={DOWN}>
              <Desk x={SCI + 30} w={360} />
            </OnFloor>
            <g transform={`translate(${SCI + 80} ${DOWN - 300 * (K / 1.5)}) scale(0.62)`}>
              <Laptop x={0} y={0} lines={2} />
            </g>
            <DrWoman2 x={SCI - 10} y={DOWN} scale={K} facing={-1} expression="neutral" leftArm={14} rightArm={14} />
            {/* the volunteer */}
            <OnFloor x={VOL} floor={DOWN}>
              <Chair x={VOL} facing={1} />
            </OnFloor>
            <Guest n={2} x={VOL} y={DOWN} scale={K} sitting facing={1} expression={now >= T.leakier ? "happy" : "neutral"} leftArm={10} rightArm={10} />
            <Headphones hx={head.x} hy={head.y} r={head.r} />
            {capOn > 0.01 && (
              <g opacity={Math.min(1, capOn)}>
                <EegCap hx={head.x} hy={head.y} r={head.r} />
              </g>
            )}
            {rings.map((r, k) => (
              <circle key={k} cx={head.x - head.r - 4} cy={head.y} r={20 + 90 * r} fill="none" stroke={PAL.coral} strokeWidth={5} opacity={1 - r} />
            ))}
            <Bazi now={now} x={BAZI_X} y={DOWN} scale={0.5} mood={now >= T.twist ? "surprised" : "happy"} pose="free" leftArm={30} rightArm={60} pointer="up" facing={-1} />
          </World>

          {/* key words, top band */}
          {now >= T.two && now < T.put - 0.1 && <Stamp y={150} t="CLICK · CLICK" s={popAt(now, T.two)} size={76} color={PAL.blue} />}
          {now >= T.click1 && now < T.after - 0.1 && <Stamp y={150} t={now >= T.click2 ? "CLICK 2" : "CLICK 1"} s={popAt(now, now >= T.click2 ? T.click2 : T.click1)} size={76} color={PAL.blue} />}
          {now >= T.down && now < T.but - 0.1 && <Stamp y={150} t="TURNED DOWN" s={popAt(now, T.down)} size={76} color={PAL.teal} />}
          {now >= T.through - 0.3 && now < T.twist - 0.1 && <Stamp y={150} t="LEAKY GATE" s={popAt(now, T.through - 0.3)} size={76} />}
          {now >= T.y2015 && now < T.creative && <Stamp y={150} t="2015 STUDY" s={popAt(now, T.y2015)} size={76} color={PAL.blue} />}
          {now >= T.creative && now < T.creative + 1.0 && <Stamp y={150} t="MORE CREATIVE" s={popAt(now, T.creative)} size={76} color="#c98a00" rot={4} />}
        </>
      );
    }}
  </ShortShell>
);

export const S2_SFX: SfxCue[] = [
  { at: T.two, name: "click" },
  { at: T.two + 0.45, name: "click" },
  { at: T.why + 1.4, name: "whoosh-soft" },
  { at: T.cap, name: "pop" },
  { at: T.click1, name: "click" },
  { at: T.click2, name: "click" },
  { at: T.after + 0.2, name: "whoosh" },
  { at: T.after + 0.4, name: "ding" },
  { at: T.down, name: "pop-small" },
  { at: T.but, name: "whoosh-soft" },
  { at: T.through - 0.3, name: "pop" },
  { at: T.twist + 0.2, name: "whoosh" },
  { at: T.y2015, name: "pop-small" },
  { at: T.leakier, name: "ding" },
  { at: T.creative, name: "sparkle-twinkle" },
];
