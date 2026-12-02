// Story 16 · ACT 5 = PART 5 ("On a soft mattress…" → "…a zero-resistance cradle.") — Claude, 2026-12-02.
//  A  ANATOMY wall (continues Part 4's signal station, which fades) → hop → MOVES station: soft mattress = sunk, 2–3 h
//     still · floor, week one = 30, 40, 50 shifts · constant rolling: hip tendons + iliotibial band, never loaded,
//     mechanically sore = barefoot on gravel · THE QUESTION: a bed engineered to silence the warning nerves (mute) →
//     DIVE into the mute button →
//  B  HISTORY TIMELINE (chapter: THE COMFORT TRAP; host): no marshmallow for 99 % of history · Border Cave, 200,000 years
//     ago: grass over ash (Flow s20) · hop → hunter-gatherers: earth, hides, reeds, leaves · hop → raised frames (Egypt,
//     Rome, medieval Europe) to escape damp, drafts, pests — firm: rope lattice, straw tick, wool pad (Flow s21) · hop →
//     LATE 20TH CENTURY: NASA-funded foam for aircraft seats (Flow s22), 1990s luxury sleep, 14-inch pillow-tops → A
//     ZERO-RESISTANCE CRADLE.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT4_END, AnatBody } from "./act4";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, O, PAL } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { DayChip, NoSign, T, textW } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { ANAT, ANAT_W, AnatomyWorld } from "./lib/sets4";
import { ERA, GrassBed, Gravel, HIST_W, HistoryTimeline, ITBandLeg, MiniSleeper, MuteNerve, RopeFrame } from "./lib/sets5";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT4_END;
export const T5 = {
  soft: at("On a soft mattress", a0),
  hours: at("two or three hours motionless", a0),
  week1: at("During Week One on the floor", a0),
  tripwires: at("those tripwires fire relentlessly", a0),
  thirty: at("thirty forty even fifty times", a0),
  rolling: at("constant rolling feels exhausting", a0),
  tendons: at("hip tendons and iliotibial band", a0),
  floating: at("floating on foam", a0),
  unconditioned: at("Unconditioned for direct load", a0),
  sore: at("mechanically sore", a0),
  gravel: at("walking barefoot on gravel", a0),
  question: at("startling question about modern beds", a0),
  ifShift: at("If shifting forty times", a0),
  circulation: at("protect circulation", a0),
  joints: at("reset compressed joints", a0),
  silence: at("engineered to silence", a0),
  nerves: at("warning nerves", a0),
  answer: at("To see the answer", a0),
  skeleton: at("your skeleton every night", a0),
  ninety9: at("For ninety nine percent", a0),
  marshmallow: at("nobody slept in a marshmallow", a0),
  border: at("Border Cave", a0),
  y200k: at("200 000 years ago", a0),
  grass: at("grass bedding over ash", a0),
  insects: at("repel insects", a0),
  hunters: at("Hunter gatherers slept", a0),
  earth: at("packed earth", a0),
  hides: at("thin hides", a0),
  reeds: at("woven reeds", a0),
  leaves: at("or leaves", a0),
  egypt: at("ancient Egyptians", a0),
  romans: at("Romans", a0),
  medieval: at("medieval Europeans", a0),
  frames: at("raised wooden frames", a0),
  damp: at("damp dirt", a0),
  pests: at("and pests", a0),
  firm: at("remained firm", a0),
  rope: at("taut rope lattices", a0),
  straw: at("straw ticks", a0),
  wool: at("thin wool pads", a0),
  radical: at("The radical experiment", a0),
  nasa: at("NASA funded engineers", a0),
  foam: at("viscoelastic polyurethane foam", a0),
  seats: at("aircraft seats", a0),
  gforce: at("crash G forces", a0),
  y1990: at("By the 1990s", a0),
  luxury: at("sell it as luxury sleep", a0),
  pillowTops: at("fourteen inch pillow tops", a0),
  towering: at("towering fluffy pillows", a0),
  cradle: at("zero resistance cradle", a0),
};
export const ACT5_END = mid("zero resistance cradle", "In a showroom", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const MUTE = { x: ANAT.moves, y: 560 - 120, r: 74 };
const D_MUTE = { from: T5.skeleton - 0.6, to: T5.skeleton + 0.5 };

const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string }> = ({ x, y, t, size, p, rot = -6, c = "#d8342c" }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01(p * 2)}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.92} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};
const Tile: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly fill: string; readonly children?: React.ReactNode }> = ({ x, y, t, p, fill, children }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
      <rect x={-120} y={-110} width={240} height={220} rx={20} fill={fill} {...O} strokeWidth={2.6} />
      {children}
      <T x={0} y={150} t={t} size={34} c={PAL.navy} />
    </g>
  );

// ================================================================== A · MOVES station (anatomy wall)
const MOVES_KEYS: readonly CamKey[] = [
  [ACT4_END, 1.15, ANAT.signal, 520],
  [T5.soft + 0.1, 1.15, ANAT.signal, 520],
  [T5.soft + 0.7, 1.0, (ANAT.signal + ANAT.moves) / 2, 540],
  [T5.soft + 1.4, 1.1, ANAT.moves, 520],
  [D_MUTE.from - 1.6, 1.1, ANAT.moves, 520],
  [D_MUTE.from - 0.5, 1.9, MUTE.x, MUTE.y + 40],
  [D_MUTE.from, 1.9, MUTE.x, MUTE.y + 40],
];
const MovesBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT4_END, T5.soft + 0.3);
  const ph1 = box(now, T5.soft + 0.9, T5.rolling);
  const ph2 = box(now, T5.rolling, T5.question);
  const ph3 = box(now, T5.question, D_MUTE.to);
  const count = now < T5.thirty ? 0 : now < T5.thirty + 0.6 ? 30 : now < T5.thirty + 1.2 ? 40 : 50;
  const L0 = ANAT.moves - 360;
  const R0 = ANAT.moves + 360;
  return (
    <>
      <SafeShot now={now} keys={MOVES_KEYS} worldW={ANAT_W} shot="bd-moves">
        <AnatomyWorld>
          {/* phase 1: soft mattress vs floor */}
          <g opacity={ph1}>
            <T x={L0} y={230} t="SOFT MATTRESS" size={44} c={PAL.navy} />
            <rect x={L0 - 270} y={480} width={540} height={150} rx={50} fill="#f7f0ff" {...O} strokeWidth={2.8} />
            <MiniSleeper x={L0 + 20} y={500} s={1.4} sunk={1} />
            <T x={L0} y={720} t={now > T5.hours ? "2–3 HOURS, NOT MOVING" : ""} size={36} c={PAL.plum} />
            <T x={R0} y={230} t="FLOOR · WEEK ONE" size={44} c={PAL.navy} />
            <rect x={R0 - 270} y={600} width={540} height={26} rx={10} fill="#7fc8b6" {...O} strokeWidth={2.6} />
            <MiniSleeper x={R0 + 20} y={600} s={1.4} roll={now > T5.tripwires ? 8 * Math.sin(now * 6) : 0} />
            {count > 0 && <T x={R0} y={450} t={`${count} SHIFTS`} size={64} c="#e0601f" />}
          </g>
          {/* phase 2: tendons + IT band, gravel */}
          <g opacity={ph2}>
            <ITBandLeg x={L0} y={430} glow={ease(now, T5.tendons, T5.tendons + 0.6)} />
            <T x={L0 + 230} y={300} t={now > T5.tendons ? "ILIOTIBIAL BAND" : ""} size={36} c="#e0601f" />
            <T x={L0 + 230} y={360} t={now > T5.floating ? "DECADES ON FOAM" : ""} size={32} c={PAL.navy} />
            <T x={R0} y={300} t={now > T5.unconditioned ? "NOT USED TO THE LOAD" : ""} size={36} c={PAL.navy} />
            <T x={R0} y={370} t={now > T5.sore ? "MECHANICALLY SORE" : ""} size={36} c="#e0601f" />
            {now > T5.gravel - 0.2 && (
              <g opacity={ease(now, T5.gravel - 0.2, T5.gravel + 0.3)}>
                <Gravel x={R0} y={680} />
                <path d={`M ${R0 - 60} 640 Q ${R0 - 70} 560 ${R0 - 20} 520 L ${R0 + 30} 520 Q ${R0 + 40} 600 ${R0 + 90} 630 Q ${R0 + 100} 660 ${R0 - 60} 660 Z`} fill="#ffd9c0" stroke={INK} strokeWidth={3} />
                <T x={R0} y={780} t="BAREFOOT ON GRAVEL" size={34} c={PAL.navy} />
              </g>
            )}
          </g>
          {/* phase 3: the question */}
          <g opacity={ph3}>
            <T x={ANAT.moves} y={240} t="A STARTLING QUESTION" size={50} c={PAL.navy} o={1 - ease(now, D_MUTE.from - 2.2, D_MUTE.from - 1.8)} />
            <T x={ANAT.moves - 400} y={330} t={now > T5.circulation ? "PROTECT CIRCULATION" : ""} size={32} c={PAL.blue} o={1 - ease(now, D_MUTE.from - 2.2, D_MUTE.from - 1.8)} />
            <T x={ANAT.moves + 400} y={330} t={now > T5.joints ? "RESET THE JOINTS" : ""} size={32} c={PAL.blue} o={1 - ease(now, D_MUTE.from - 2.2, D_MUTE.from - 1.8)} />
            <MuteNerve x={ANAT.moves} y={560} mute={ease(now, T5.silence, T5.silence + 0.5)} now={now} />
            <T x={ANAT.moves} y={700} t={now > T5.nerves ? "WARNING NERVES: SILENCED?" : ""} size={40} c="#e0301e" />
          </g>
          {now > T5.soft + 1.4 && now < D_MUTE.from - 0.5 && (
            <g opacity={ease(now, T5.soft + 1.4, T5.soft + 1.8) * (1 - ease(now, D_MUTE.from - 0.9, D_MUTE.from - 0.5))}>
              <HostLive now={now} x={ANAT.moves - 755} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
            </g>
          )}
        </AnatomyWorld>
      </SafeShot>
      {lead > 0.01 && (
        <g opacity={lead}>
          <AnatBody now={ACT4_END} />
        </g>
      )}
      <Pill x={960} y={96} t="TRIPWIRES FIRE ALL NIGHT" p={box(now, T5.tripwires, T5.rolling)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="ROLLING = EXHAUSTING (AT FIRST)" p={box(now, T5.rolling, T5.tendons)} />
    </>
  );
};

// ================================================================== B · HISTORY TIMELINE
export const HIST_KEYS: readonly CamKey[] = [
  [D_MUTE.to, 1.2, ERA.cave - 20, 500],
  [T5.hunters - 0.5, 1.2, ERA.cave - 20, 500],
  [T5.hunters + 0.2, 1.0, (ERA.cave + ERA.hunter) / 2, 540],
  [T5.hunters + 0.9, 1.2, ERA.hunter + 10, 500],
  [T5.egypt - 0.6, 1.2, ERA.hunter + 10, 500],
  [T5.egypt + 0.1, 1.0, (ERA.hunter + ERA.frames) / 2, 540],
  [T5.egypt + 0.8, 1.1, ERA.frames, 520],
  [T5.radical - 0.4, 1.1, ERA.frames, 520],
  [T5.radical + 0.3, 1.0, (ERA.frames + ERA.modern) / 2, 540],
  [T5.radical + 1.0, 1.1, ERA.modern, 520],
  [ACT5_END, 1.1, ERA.modern, 520],
];
export const HistBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s20 = FLOW.s20;
  const s21 = FLOW.s21;
  const s22 = FLOW.s22;
  const ribbon = ease(now, D_MUTE.to, ACT5_END);
  const hostX = now < T5.hunters ? ERA.cave + 520 : now < T5.egypt ? ERA.hunter + 520 : now < T5.radical ? ERA.frames + 520 : ERA.modern + 625;
  const seg = (a: number, b: number) => ease(now, a + 0.4, a + 0.8) * (1 - ease(now, b - 0.6, b - 0.2));
  const hostO = now < T5.hunters ? seg(D_MUTE.to - 0.4, T5.hunters) : now < T5.egypt ? seg(T5.hunters + 0.5, T5.egypt) : now < T5.radical ? seg(T5.egypt + 0.4, T5.radical) : ease(now, T5.radical + 1.0, T5.radical + 1.4);
  return (
    <>
      <SafeShot now={now} keys={HIST_KEYS} worldW={HIST_W} shot="bd-hist5">
        <HistoryTimeline ribbon={ribbon}>
          {/* CAVE */}
          <T x={ERA.cave} y={220} t={now > T5.border ? "BORDER CAVE · 200,000 YEARS AGO" : "99% OF HUMAN HISTORY"} size={44} c={PAL.navy} />
          {now > T5.marshmallow - 0.2 && now < T5.border + 0.4 && (
            <g opacity={ease(now, T5.marshmallow - 0.2, T5.marshmallow + 0.3) * (1 - ease(now, T5.border, T5.border + 0.4))} transform={`translate(${ERA.cave} 480)`}>
              <rect x={-110} y={-90} width={220} height={180} rx={60} fill="#fff6fb" stroke={INK} strokeWidth={3} />
              <NoSign x={0} y={0} r={130} p={pop(now, T5.marshmallow + 0.4)} />
              <T x={0} y={190} t="NO MARSHMALLOWS" size={36} c={PAL.navy} />
            </g>
          )}
          <GrassBed x={ERA.cave - 160} y={620} p={pop(now, T5.grass)} now={now} />
          {now > T5.insects && (
            <g opacity={ease(now, T5.insects, T5.insects + 0.3)} transform={`translate(${ERA.cave + 420} 400)`}>
              <ellipse cx={0} cy={0} rx={24} ry={16} fill="#3b2a20" />
              <path d="M -14 -10 L -26 -26 M 0 -14 L 0 -30 M 14 -10 L 26 -26" stroke={INK} strokeWidth={3} />
              <Mark x={30} y={-30} kind="cross" r={22} />
            </g>
          )}
          {s20 && now > T5.y200k - 0.2 && now < T5.hunters + 0.3 && <MaskedClip now={now} at={T5.y200k} src={s20} p={box(now, T5.y200k - 0.2, T5.hunters)} shape={{ kind: "rect", x: ERA.cave - 200, y: 380, w: 400, h: 225, rx: 12 }} rim={PAL.paper} />}
          {/* HUNTER-GATHERERS */}
          <T x={ERA.hunter} y={220} t="HUNTER-GATHERERS" size={46} c={PAL.navy} o={ease(now, T5.hunters, T5.hunters + 0.4)} />
          <Tile x={ERA.hunter - 400} y={430} t="EARTH" p={pop(now, T5.earth)} fill="#d8b48a" />
          <Tile x={ERA.hunter - 135} y={430} t="HIDES" p={pop(now, T5.hides)} fill="#c49a6c">
            <path d="M -70 -50 Q 0 -80 70 -50 Q 90 0 70 50 Q 0 80 -70 50 Q -90 0 -70 -50 Z" fill="#a8794c" stroke={INK} strokeWidth={2.4} />
          </Tile>
          <Tile x={ERA.hunter + 135} y={430} t="REEDS" p={pop(now, T5.reeds)} fill="#e6efc8">
            {[-40, -15, 10, 35].map((dx) => (
              <path key={dx} d={`M ${dx} 70 L ${dx + 6} -70`} stroke="#8fa23a" strokeWidth={10} strokeLinecap="round" />
            ))}
          </Tile>
          <Tile x={ERA.hunter + 400} y={430} t="LEAVES" p={pop(now, T5.leaves)} fill="#dff0d0">
            <path d="M 0 -60 Q 60 0 0 60 Q -60 0 0 -60 Z" fill="#6fb07f" stroke={INK} strokeWidth={2.4} />
          </Tile>
          {/* RAISED FRAMES */}
          <T x={ERA.frames} y={220} t="RAISED FRAMES · FIRM SURFACES" size={44} c={PAL.navy} o={ease(now, T5.frames, T5.frames + 0.4)} />
          {[
            { t: T5.egypt, s: "EGYPT" },
            { t: T5.romans, s: "ROME" },
            { t: T5.medieval, s: "MEDIEVAL EUROPE" },
          ].map((e, i) => (
            <T key={e.s} x={ERA.frames - 400 + i * 400} y={300} t={e.s} size={34} c={PAL.plum} o={ease(now, e.t, e.t + 0.3)} />
          ))}
          <RopeFrame x={ERA.frames} y={560} p={pop(now, T5.frames)} pad={ease(now, T5.wool, T5.wool + 0.4)} />
          {[
            { t: T5.damp, s: "DAMP" },
            { t: T5.damp + 0.6, s: "DRAFTS" },
            { t: T5.pests, s: "PESTS" },
          ].map((e, i) => (
            <g key={e.s} opacity={box(now, e.t, T5.firm)}>
              <T x={ERA.frames - 300 + i * 300} y={420} t={e.s} size={34} c="#e0301e" />
              <path d={`M ${ERA.frames - 360 + i * 300} 432 L ${ERA.frames - 240 + i * 300} 396`} stroke="#e0301e" strokeWidth={6} />
            </g>
          ))}
          {[
            { t: T5.rope, s: "ROPE LATTICE" },
            { t: T5.straw, s: "STRAW TICK" },
            { t: T5.wool, s: "WOOL PAD" },
          ].map((e, i) => (
            <T key={e.s} x={ERA.frames - 380 + i * 380} y={760} t={e.s} size={32} c={PAL.navy} o={ease(now, e.t, e.t + 0.3)} />
          ))}
          {s21 && now > T5.firm - 0.2 && now < T5.radical + 0.2 && <MaskedClip now={now} at={T5.firm} src={s21} p={box(now, T5.firm - 0.2, T5.radical - 0.3)} shape={{ kind: "rect", x: ERA.frames, y: 420, w: 300, h: 169, rx: 12 }} rim={PAL.paper} />}
          {/* LATE 20TH CENTURY */}
          <T x={ERA.modern} y={220} t="THE LATE 20TH CENTURY" size={46} c={PAL.navy} o={ease(now, T5.radical, T5.radical + 0.4)} />
          {now > T5.foam - 0.2 && (
            <g opacity={ease(now, T5.foam - 0.2, T5.foam + 0.3)} transform={`translate(${ERA.modern - 380} 520)`}>
              <rect x={-150} y={-90} width={300} height={180} rx={24} fill="#ffe08a" stroke={INK} strokeWidth={3} />
              <path d="M -40 -40 q 10 40 0 70 M -10 -50 q 8 50 0 90 M 20 -46 q 8 46 0 84" stroke="#e8c35a" strokeWidth={10} fill="none" strokeLinecap="round" />
              <T x={0} y={140} t="VISCOELASTIC FOAM" size={30} c={PAL.navy} />
            </g>
          )}
          {s22 && now > T5.nasa - 0.2 && now < T5.y1990 + 0.2 && <MaskedClip now={now} at={T5.nasa} src={s22} p={box(now, T5.nasa - 0.2, T5.y1990 - 0.3)} shape={{ kind: "rect", x: ERA.modern + 280, y: 465, w: 390, h: 220, rx: 12 }} rim={PAL.paper} />}
          <T x={ERA.modern + 280} y={330} t={now > T5.nasa && now < T5.y1990 ? "1960s–70s · NASA-FUNDED" : ""} size={32} c={PAL.blue} />
          <T x={ERA.modern + 280} y={660} t={now > T5.gforce && now < T5.y1990 ? "FOR CRASH G-FORCES" : ""} size={32} c="#e0301e" />
          {now > T5.y1990 && (
            <g opacity={ease(now, T5.y1990, T5.y1990 + 0.3)}>
              <T x={ERA.modern + 280} y={330} t={now < T5.towering ? "1990s · LUXURY SLEEP" : ""} size={36} c={PAL.plum} />
              <g transform={`translate(${ERA.modern + 280} 560)`} {...O} strokeWidth={3}>
                {[0, 1, 2, 3].map((i) => (
                  <rect key={i} x={-230} y={-20 - i * 52 * ease(now, T5.pillowTops + i * 0.2, T5.pillowTops + 0.4 + i * 0.2)} width={460} height={50} rx={22} fill={["#eef1fb", "#f7f0ff", "#ffe08a", "#f7f0ff"][i]} />
                ))}
                {[0, 1, 2].map((i) => (
                  <rect key={`p${i}`} x={-200 + i * 140} y={-260 - 10 * i} width={120} height={56} rx={26} fill={PAL.paper} opacity={ease(now, T5.towering + i * 0.2, T5.towering + 0.4 + i * 0.2)} />
                ))}
              </g>
              <T x={ERA.modern + 240} y={765} t={now > T5.pillowTops ? "14-INCH PILLOW-TOPS" : ""} size={30} c={PAL.navy} />
            </g>
          )}
          {hostO > 0.01 && (
            <g opacity={hostO}>
              <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
            </g>
          )}
        </HistoryTimeline>
      </SafeShot>
      <DayChip t="THE COMFORT TRAP" p={box(now, D_MUTE.to, T5.border + 1.0)} />
      <Pill x={960} y={1000} t="TO REPEL INSECTS" p={box(now, T5.insects, T5.hunters)} />
      <Pill x={960} y={1000} t="THE SURFACE STAYED FIRM" p={box(now, T5.firm, T5.radical)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="THE RADICAL EXPERIMENT" p={box(now, T5.radical, T5.nasa)} fill="#ffe1dc" />
      <Stamp x={1000} y={960} t="A ZERO-RESISTANCE CRADLE" size={50} p={pop(now, T5.cradle + 0.2)} rot={-4} c="#7b3fa0" />
    </>
  );
};

// ================================================================== scenes
export const ACT5_SCENES = [
  mkScene("B5-Moves", ACT4_END, D_MUTE.from, MovesBody),
  crossScene("B5-MuteDive", D_MUTE.from, D_MUTE.to, {
    outer: MovesBody,
    inner: HistBody,
    portal: gateCircle(MOVES_KEYS, D_MUTE.from, ANAT_W, MUTE.x, MUTE.y, MUTE.r),
    rim: "#9B4DFF",
    flash: "#fff3e2",
    innerBg: "#f7e8d0",
    lines: true,
  }),
  mkScene("B5-History", D_MUTE.to, ACT5_END, HistBody),
];

export const ACT5_SFX: SfxCue[] = [
  cue(T5.soft + 0.7, "whoosh-soft"),
  cue(T5.hours, "clock-tick"),
  cue(T5.tripwires, "neuron-zap", 0.4),
  cue(T5.thirty, "pop-small"),
  cue(T5.thirty + 0.6, "pop-small"),
  cue(T5.thirty + 1.2, "pop"),
  cue(T5.rolling, "swipe"),
  cue(T5.tendons, "pop-small"),
  cue(T5.sore, "boing"),
  cue(T5.gravel, "stone-grind", 0.4),
  cue(T5.question, "ding"),
  cue(T5.circulation, "pop-small"),
  cue(T5.joints, "pop-small"),
  cue(T5.silence, "power-down", 0.5),
  cue(D_MUTE.from + 0.05, "whoosh"),
  cue(T5.marshmallow + 0.4, "slam", 0.35),
  cue(T5.border, "ding"),
  cue(T5.grass, "swipe"),
  cue(T5.insects, "click"),
  cue(T5.hunters + 0.2, "whoosh-soft"),
  cue(T5.earth, "pop-small"),
  cue(T5.hides, "pop-small"),
  cue(T5.reeds, "pop-small"),
  cue(T5.leaves, "pop-small"),
  cue(T5.egypt + 0.1, "whoosh-soft"),
  cue(T5.frames, "clank", 0.5),
  cue(T5.damp, "drip"),
  cue(T5.pests, "click"),
  cue(T5.rope, "pop-small"),
  cue(T5.straw, "pop-small"),
  cue(T5.wool, "pop-small"),
  cue(T5.radical + 0.3, "whoosh"),
  cue(T5.foam, "boing"),
  cue(T5.gforce, "whoosh-soft"),
  cue(T5.y1990, "ding"),
  cue(T5.luxury, "sparkle-twinkle"),
  cue(T5.pillowTops, "pop"),
  cue(T5.towering, "pop-small"),
  cue(T5.cradle + 0.2, "slam", 0.35),
];
