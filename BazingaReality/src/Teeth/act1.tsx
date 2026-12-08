// Story 15 v2 · ACT 1 "Cold open" (0 → "Let's start the clock.") — Claude, 2026-12-01 (v1 rejected by the user).
// Rule for v2: EVERY spoken line gets its own picture, on its words; scenes flow inside one wide world (camera glides),
// and the change of world happens through the "What if I just stopped?" thought cloud (it grows to fill the frame).
//  A  HOME (bathroom · bedroom · kitchen · corridor/elevator), day chip top-left:
//     Thu 11:30 PM in bed → "forgot to brush" (cloud: toothbrush + red NO sign + teeth) → 3-2-1 → cold bathroom floor →
//     blinding mirror light → "brush twice as long tomorrow" → morning: silent alarm, snoozes, 7:58 → clothes on →
//     coffee → elevator + mint, coworker leans away ("nobody can tell") → Friday night, too tired, skip again →
//     Saturday: dry toothbrush → "What if I just stopped?" (cloud grows → LAB).
//  B  LAB wall with host Trump: still showering/face/clothes/water/work ✓ → drop the 2-minute habit: brush/paste/
//     floss/mouthwash each crossed on its word → EVER AGAIN → comic "breath · yellow · cavity (real photo)" THE END →
//     stamp falls → DAYS (real calculus photo + teeth turning to stone) → MONTHS (smile, eyes, distance, judged) →
//     YEARS (gums → arteries → P. gingivalis → brain, real photos, a dot travels) → tongue on teeth + Duchenne's 1862
//     faces → host starts the stopwatch → camera dives into its face (paper) = Part 2's first frame.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Nina, O, Owen, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { HOME, HOME_W, HomeWorld, LAB, LAB_W, LabWall, MATTRESS, Cloud, DayChip, Mug, NoSign, Sparkle, T, TeethRow, Tile, ZZZ, fit, textW } from "./lib/home";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { Mint, Stopwatch, ToothpasteTube, Toothbrush } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { SvgImg } from "./lib/ui";
import { Travel, TravelShot, travelEnd } from "./lib/travel";
import { CamKey, useSid, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

export const ACT1_START = 0;

const T1 = {
  tap: at("taps you on"),
  forgot: at("forgot to brush"),
  three: at("three seconds"),
  floor: at("floor is cold"),
  light: at("light above the mirror"),
  blind: at("blinding"),
  neg: at("negotiate with yourself"),
  twice: at("twice as long"),
  except: at("Except tomorrow"),
  alarm: at("alarm doesnt go off"),
  snooze: at("hit snooze"),
  many: at("one too many times"),
  clothes: at("throw on clothes"),
  coffee: at("grab coffee"),
  mint: at("strong mint"),
  elev: at("in the elevator"),
  nobody: at("nobody can tell"),
  friday: at("Friday night"),
  exh: at("home exhausted"),
  skip: at("skip it again"),
  sat: at("Saturday afternoon"),
  staring: at("staring at your toothbrush"),
  dry: at("sitting dry"),
  strange: at("half serious thought"),
  stopped: at("What if I just stopped"),
  stoppedEnd: endOf("What if I just stopped"),
  shower: at("You still shower"),
  face: at("wash your face"),
  clean: at("wear clean clothes"),
  water: at("drink water"),
  work: at("go to work"),
  drop: at("drop one"),
  noBrush: at("No toothbrush"),
  noPaste: at("No toothpaste"),
  noFloss: at("No floss"),
  noWash: at("No mouthwash"),
  ever: at("Ever again"),
  surface: at("On the surface"),
  breath: at("breath gets bad"),
  yellow: at("teeth turn yellow"),
  cavity: at("get a cavity"),
  end: at("end of story"),
  close: at("isnt even close"),
  inside: at("stay inside your mouth"),
  days: at("Within days"),
  stone: at("literal stone"),
  months: at("Within months"),
  smile: at("how you smile"),
  look: at("where you look"),
  stand: at("how close you stand"),
  strangers: at("strangers assume"),
  running: at("keep running"),
  yr1: at("for a year"),
  yr2: at("two years"),
  yr5: at("five years"),
  bleeding: at("bleeding gums"),
  blood: at("enter your bloodstream"),
  arteries: at("reach your arteries"),
  bacterium: at("notorious gum bacterium"),
  brain: at("human brain"),
  tongue: at("run your tongue"),
  faces: at("read other peoples faces"),
  clock: at("start the clock"),
};
export const ACT1_END = mid("start the clock", "Here is the first thing", 0);
/** The stopwatch dive finishes ~1 s into Part 2 (the Lab scene spans the part edge; Part 2 opens on the paper face). */
export const DIVE_END = Math.max(ACT1_END + 0.9, at("start the clock") + 2.3);
/** Home → Lab: the cloud grows over the pause after "stopped?"; the Lab opens behind a fading paper sheet. */
const SWAP = (T1.stoppedEnd + T1.shower) / 2;

// ================================================================== shared pieces
const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

/** A real archive photo framed on the wall: white mat, slow zoom, small credit line under it. */
const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string; readonly zoom?: number }> = ({
  item,
  x,
  y,
  w,
  h,
  p,
  t,
  label,
  zoom = 1.12,
}) => {
  const id = `fr${useSid()}`;
  if (p <= 0.01) return null;
  const z = lerp(1, zoom, clamp01(t));
  const credit = `Image: ${item.credit}`;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={8} fill="#ffffff" {...O} strokeWidth={2.6} />
        <defs>
          <clipPath id={id}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <g transform={`scale(${z})`}>
            <SvgImg src={item.src} x={-w / 2} y={-h / 2} w={w} h={h} fit="slice" />
          </g>
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} strokeWidth={2} />
        {label && (
          <g>
            <rect x={-textW(label, 30) / 2 - 18} y={h / 2 - 20} width={textW(label, 30) + 36} height={46} rx={12} fill={PAL.paper} {...O} strokeWidth={2.4} />
            <T x={0} y={h / 2 + 13} t={label} size={30} c={PAL.navy} />
          </g>
        )}
        <T x={0} y={h / 2 + (label ? 52 : 38)} t={credit} size={fit(credit, w + 20, 17, "hand")} c="#5b6070" hand />
      </g>
    </L>
  );
};

/** Little smile face for the MONTHS card. */
const Face: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly mouth: "open" | "closed" | "flat"; readonly look?: number; readonly fill?: string }> = ({ x, y, r = 52, mouth, look = 0, fill = "#ffd9c0" }) => (
  <g {...O} strokeWidth={2.4}>
    <circle cx={x} cy={y} r={r} fill={fill} />
    <circle cx={x - r * 0.34 + look * r * 0.18} cy={y - r * 0.12} r={r * 0.08} fill={INK} stroke="none" />
    <circle cx={x + r * 0.34 + look * r * 0.18} cy={y - r * 0.12} r={r * 0.08} fill={INK} stroke="none" />
    {mouth === "open" && <path d={`M ${x - r * 0.42} ${y + r * 0.22} Q ${x} ${y + r * 0.72} ${x + r * 0.42} ${y + r * 0.22} Z`} fill="#ffffff" />}
    {mouth === "closed" && <path d={`M ${x - r * 0.36} ${y + r * 0.32} Q ${x} ${y + r * 0.44} ${x + r * 0.36} ${y + r * 0.32}`} fill="none" />}
    {mouth === "flat" && <path d={`M ${x - r * 0.3} ${y + r * 0.36} L ${x + r * 0.3} ${y + r * 0.36}`} fill="none" />}
  </g>
);

/** Thin stick person (MONTHS "distance" icon). */
const Stick: React.FC<{ readonly x: number; readonly y: number; readonly c: string }> = ({ x, y, c }) => (
  <g {...O} strokeWidth={4}>
    <circle cx={x} cy={y - 74} r={18} fill="#ffd9c0" strokeWidth={2.4} />
    <path d={`M ${x} ${y - 56} L ${x} ${y - 14} M ${x} ${y - 14} L ${x - 14} ${y + 14} M ${x} ${y - 14} L ${x + 14} ${y + 14} M ${x - 18} ${y - 42} L ${x + 18} ${y - 42}`} fill="none" stroke={c} />
  </g>
);

/** Floss spool + mouthwash bottle (habit tiles). */
const Floss: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <rect x={-40} y={-34} width={80} height={68} rx={14} fill={PAL.sky} />
    <circle cx={0} cy={0} r={20} fill={PAL.paper} />
    <path d="M 26 -24 Q 54 -46 62 -12" fill="none" stroke={PAL.navy} strokeWidth={3} />
  </g>
);
const Mouthwash: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <rect x={-16} y={-62} width={32} height={20} rx={4} fill={PAL.coral} />
    <path d="M -34 -42 L 34 -42 L 40 56 Q 0 66 -40 56 Z" fill="#7fd6c4" />
    <rect x={-24} y={-6} width={48} height={34} rx={6} fill={PAL.paper} />
  </g>
);
const Shower: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <path d="M -50 -60 L 10 -60 L 10 -36" fill="none" strokeWidth={8} stroke="#8d97a3" />
    <path d="M -24 -36 L 44 -36 L 34 -16 L -14 -16 Z" fill="#c9d3dd" />
    {[-8, 10, 28].map((dx, i) => (
      <path key={i} d={`M ${dx} ${0 + i * 6} l 0 22`} stroke="#4aa8e0" strokeWidth={5} />
    ))}
  </g>
);
const Soap: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <rect x={-48} y={-18} width={96} height={52} rx={18} fill="#f7c8d8" />
    {[[-26, -36, 14], [6, -46, 18], [34, -30, 11]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill="#e8f6ff" />
    ))}
  </g>
);
const ShirtIcon: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <path d="M -20 -60 Q 0 -78 20 -60" fill="none" strokeWidth={4} />
    <path d="M -54 -40 L -20 -56 L 0 -44 L 20 -56 L 54 -40 L 44 -10 L 32 -16 L 32 52 L -32 52 L -32 -16 L -44 -10 Z" fill="#6ec4a7" />
  </g>
);
const Glass: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <path d="M -34 -56 L 34 -56 L 26 56 L -26 56 Z" fill="#eaf8ff" />
    <path d="M -30 -20 L 30 -20 L 26 52 L -26 52 Z" fill="#8fd3ff" stroke="none" />
  </g>
);
const Briefcase: React.FC = () => (
  <g {...O} strokeWidth={2.6}>
    <rect x={-22} y={-50} width={44} height={20} rx={6} fill="none" strokeWidth={6} />
    <rect x={-58} y={-34} width={116} height={82} rx={12} fill={PAL.wood} />
    <path d="M -58 0 L 58 0" />
  </g>
);

/** A rubber stamp (screen-independent; world coords). */
const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string; readonly fall?: number }> = ({ x, y, t, size, p, rot = -7, c = "#d8342c", fall = 0 }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y + fall * fall * 900}) rotate(${rot + fall * 28}) scale(${k})`} opacity={clamp01(p * 2) * (1 - clamp01((fall - 0.6) * 2.5))}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.85} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};

// ================================================================== A · HOME
// Travel between rooms through a gateway prop (user, 2026-12-01: no sideways slides): the "forgot" thought cloud →
// bathroom; the blinding mirror light → bed; the 7:58 alarm clock → kitchen; the front door → elevator; the closing
// elevator doors → Friday-night bed; the "skip it again" cloud → Saturday's dry toothbrush.
const H_CLOUD1: Travel = { kind: "circle", start: T1.three + 1.33, dur: 1.3, x: 2430, y: 250, r: 92, rim: "#8fd3ff", flash: "#e8f7ff", innerBg: "#dff2fa", lines: true };
const H_LIGHT: Travel = { kind: "circle", start: T1.blind + 0.63, dur: 1.05, x: HOME.mirror, y: 181, r: 70, flash: "#ffffff", innerBg: "#fff8cf", fadeIn: [0.35, 0.8] };
const H_CLOCK: Travel = { kind: "rect", start: T1.clothes + 0.5, dur: 0.75, x: HOME.stand - 80, y: FEET - 352, w: 160, h: 90, rx: 16, fadeIn: [0.15, 0.5] };
const H_DOOR: Travel = { kind: "rect", start: T1.coffee + 0.72, dur: 0.75, x: HOME.door - 100, y: FEET - 540, w: 200, h: 540, rx: 4 };
const H_ELEV: Travel = { kind: "rect", start: T1.friday + 0.72, dur: 0.85, x: HOME.elev - 320, y: 216, w: 640, h: 689 };
const H_CLOUD2: Travel = { kind: "circle", start: T1.skip + 1.06, dur: 1.2, x: 2560, y: 262, r: 86, rim: "#8fd3ff", flash: "#fff7e0", innerBg: "#dff2fa", lines: true };
const HOME_TRAVELS = [H_CLOUD1, H_LIGHT, H_CLOCK, H_DOOR, H_ELEV, H_CLOUD2];
const HOME_KEYS: readonly CamKey[] = [
  [0, 1.0, 2300, 540],
  [T1.tap - 0.4, 1.12, 2260, 520],
  [H_CLOUD1.start, 1.12, 2260, 520],
  [travelEnd(H_CLOUD1), 1.04, 700, 540],
  [T1.blind + 0.4, 1.22, 660, 430],
  [H_LIGHT.start, 1.22, 660, 430],
  [travelEnd(H_LIGHT), 1.12, 2260, 520],
  [T1.except + 0.2, 1.12, 2160, 520],
  [T1.snooze + 0.1, 1.3, 2000, 560],
  [H_CLOCK.start, 1.2, 2100, 540],
  [travelEnd(H_CLOCK), 1.15, 3900, 540],
  [H_DOOR.start, 1.15, 3900, 540],
  [travelEnd(H_DOOR), 1.15, 5150, 540],
  [T1.friday, 1.12, 5100, 540],
  [H_ELEV.start, 1.12, 5100, 540],
  [travelEnd(H_ELEV), 1.12, 2260, 520],
  [H_CLOUD2.start, 1.15, 2260, 520],
  [travelEnd(H_CLOUD2), 1.08, 1050, 540],
  [T1.staring + 0.2, 1.3, 1080, 500],
  [T1.dry, 1.6, 1060, 470],
  [T1.strange + 0.4, 1.32, 960, 460],
  [T1.stoppedEnd, 1.32, 960, 460],
];

const PJ = { color: "#a8b6ea", trousers: "#7f8fcf" } as const;

const HomeBody: React.FC<{ readonly now: number }> = ({ now }) => {
  // lights & sky
  const day = now < T1.except ? 0 : now < T1.friday ? ease(now, T1.except, T1.except + 1.6) : now < T1.sat ? 1 - ease(now, T1.friday, T1.friday + 1.2) : ease(now, T1.sat - 0.3, T1.sat + 1.0);
  const bathLight = now < T1.light ? 0 : now < T1.neg ? ease(now, T1.light, T1.light + 0.25) : now < T1.sat ? 1 - ease(now, T1.neg, T1.neg + 0.3) : 0;
  const lamp = now < 1.2 ? 1 : 0;
  const elev = now < T1.coffee + 0.6 ? 0 : now < T1.friday ? ease(now, T1.coffee + 0.6, T1.coffee + 1.2) : 1 - ease(now, T1.friday, T1.friday + 0.7);
  const frost = now > T1.floor - 0.1 && now < T1.neg + 0.5 ? ease(now, T1.floor - 0.1, T1.floor + 0.8) * (1 - ease(now, T1.neg, T1.neg + 0.5)) : 0;
  const snoozes = [T1.snooze, T1.snooze + 0.45, T1.snooze + 0.9];
  const nSnooze = snoozes.filter((s) => now >= s).length;
  const clock = now < T1.except ? "11:30" : now < T1.many ? ["7:00", "7:20", "7:40", "7:52"][nSnooze] : now < T1.friday ? "7:58" : now < T1.sat ? "11:42" : "3:15";
  const clockRed = now >= T1.many && now < T1.friday;

  // Owen state at "state time" ts (= now, except during a gateway travel: see lib/travel.tsx). He jumps between rooms
  // only inside a travel (bed → kitchen in the sparkle, kitchen → elevator through the front door).
  const owenAt = (ts: number) => {
    const inBed = ts < T1.clothes;
    const morningStand = ts >= T1.clothes && ts < T1.friday + 0.75;
    const fridayBed = ts >= T1.friday + 0.75 && ts < T1.sat;
    const sat = ts >= T1.sat;
    let ox: number = HOME.owenBed;
    if (morningStand) ox = ts < H_CLOCK.start + H_CLOCK.dur / 2 ? 2300 : ts < H_DOOR.start + H_DOOR.dur / 2 ? 3600 : 5190;
    if (sat) ox = 1260;
    const expr = (() => {
      if (inBed) {
        if (ts < T1.tap) return "blissful" as const;
        if (ts < T1.forgot) return "neutral" as const;
        if (ts < T1.three) return "shock" as const;
        if (ts < T1.twice) return "worried" as const;
        if (ts < T1.except + 0.6) return "smug" as const;
        if (ts < T1.many) return "asleep" as const;
        return "shock" as const;
      }
      if (morningStand) {
        if (ts < T1.coffee) return "worried" as const;
        if (ts < T1.nobody) return "happy" as const;
        return "smug" as const;
      }
      if (fridayBed) return "tired" as const;
      return ts < T1.strange ? ("neutral" as const) : ("worried" as const);
    })();
    const sitting = inBed || fridayBed;
    return { inBed, morningStand, fridayBed, sat, ox, expr, sitting, headY: sitting ? FEET - CAST_S * 248 : FEET - CAST_S * 318 };
  };
  const me = owenAt(now);
  const { inBed, ox, headY } = me;
  const shirtOn = now >= T1.clothes + 0.25;
  const spin = Math.abs(Math.sin(clamp01((now - T1.clothes) / 0.5) * Math.PI));
  const reach = inBed && now > T1.snooze - 0.25 && now < T1.many + 0.3 ? 78 + 6 * Math.sin(now * 14) : undefined;
  const head = { x: ox, y: headY };

  // Nina in the elevator
  const ninaOn = now > T1.coffee + 0.6 && now < T1.friday + 0.7;
  const lean = ease(now, T1.nobody - 0.2, T1.nobody + 0.5);

  // Cloud content windows
  const cForgot = box(now, T1.forgot, travelEnd(H_CLOUD1) + 0.05);
  const cTwice = box(now, T1.twice - 0.2, T1.except + 0.4);
  const cNobody = box(now, T1.nobody, T1.friday + 0.2);
  const cSkip = box(now, T1.skip - 0.1, travelEnd(H_CLOUD2) + 0.05);
  const cWhat = now >= T1.strange ? pop(now, T1.strange) : 0;
  const grow = ease(now, T1.stoppedEnd + 0.05, SWAP + 0.02);
  const paper = ease(now, (T1.stoppedEnd + SWAP) / 2, SWAP);

  const dayLabel = now < T1.except ? "THU · 11:30 PM" : now < T1.friday ? "FRI · MORNING" : now < T1.sat ? "FRI · NIGHT" : "SAT · AFTERNOON";
  const dayKey = now < T1.except ? 0 : now < T1.friday ? T1.except : now < T1.sat ? T1.friday : T1.sat;
  const owenEl = (ts: number) => {
    const o = owenAt(ts);
    const mug = o.morningStand && ts >= T1.coffee + 0.25;
    return (
      <Owen
        x={o.ox}
        y={FEET}
        scale={CAST_S}
        sitting={o.sitting}
        expression={o.expr}
        facing={o.sat ? -1 : 1}
        {...(!shirtOn || o.inBed ? PJ : {})}
        leftArm={o.inBed ? reach : undefined}
        hold={mug ? <Mug x={0} y={-6} s={0.62} /> : undefined}
        holdSpan={mug ? 22 : undefined}
      />
    );
  };

  const world = (ts: number) => (
    <>
        <HomeWorld
          day={day}
          bathLight={bathLight}
          lamp={lamp}
          elev={elev}
          floorNo={now < T1.friday ? "12" : "1"}
          frost={frost}
          clock={clock}
          clockRed={clockRed}
          front={
            <>
              {/* toothbrush in the cup: bristles up, dusty on Saturday */}
              <L kind="props">
                <Toothbrush x={HOME.cup} y={FEET - 452} s={0.9} rot={80} />
                {now > T1.dry - 0.2 && (
                  <g opacity={ease(now, T1.dry - 0.2, T1.dry + 0.6)} stroke="#8a7f70" strokeWidth={1.6} fill="none">
                    <path d={`M ${HOME.cup - 30} ${FEET - 560} Q ${HOME.cup} ${FEET - 520} ${HOME.cup + 34} ${FEET - 552} M ${HOME.cup - 12} ${FEET - 566} L ${HOME.cup + 8} ${FEET - 520} M ${HOME.cup + 20} ${FEET - 568} L ${HOME.cup - 2} ${FEET - 522}`} />
                    {[[-20, -470], [14, -486], [-6, -500], [24, -456]].map(([dx, dy], i) => (
                      <circle key={i} cx={HOME.cup + dx} cy={FEET + dy} r={3} fill="#b9ab94" stroke="none" />
                    ))}
                  </g>
                )}
                <rect x={HOME.cup - 34} y={FEET - 412} width={68} height={78} rx={8} fill={PAL.sky} {...O} />
                <ToothpasteTube x={HOME.cup - 190} y={FEET - 360} s={0.62} />
              </L>
            </>
          }
        >
          {/* people: drawn as children = BEHIND the elevator doors (HomeWorld draws the doors after children) */}
          {ninaOn && <Nina x={HOME.elev + 150 + lean * 34} y={FEET} scale={CAST_S} facing={lean > 0.5 ? 1 : -1} expression={lean > 0.3 ? "worried" : "neutral"} />}
          {owenAt(ts).inBed ? (
            <g>
              <defs>
                <clipPath id="owen-bed-clip">
                  <rect x={1500} y={-200} width={1800} height={MATTRESS + 245} />
                </clipPath>
              </defs>
              <g clipPath="url(#owen-bed-clip)">{owenEl(ts)}</g>
            </g>
          ) : (
            owenEl(ts)
          )}
          {owenAt(ts).inBed && (
            <L kind="props">
              <path
                d={`M ${HOME.owenBed - 70} ${MATTRESS - 40} Q ${HOME.owenBed + 200} ${MATTRESS - 70} ${HOME.bedR + 14} ${MATTRESS - 20} L ${HOME.bedR + 14} ${FEET - 70} L ${HOME.owenBed - 90} ${FEET - 70} Z`}
                fill="#6ea6a0"
                {...O}
                strokeWidth={2.6}
              />
            </L>
          )}
          {/* tiny toothbrush tapping his shoulder */}
          {now > T1.tap - 0.1 && now < T1.forgot + 0.4 && (
            <g opacity={clamp01((now - T1.tap + 0.1) * 4) * (1 - clamp01((now - T1.forgot) * 3))}>
              <Toothbrush x={ox + 175} y={headY + 175 - Math.abs(Math.sin(now * 12)) * 16} s={0.75} rot={58 + Math.sin(now * 12) * 12} />
            </g>
          )}
          {/* 3-2-1 */}
          {[0, 1, 2].map((i) => {
            const t = T1.three + i * 0.42;
            const p = box(now, t, t + 0.4);
            return p > 0.01 ? <T key={i} x={ox - 160} y={headY - 70} t={`${3 - i}`} size={110 * Math.min(1.1, p)} c={PAL.coral} /> : null;
          })}
          {/* alarm: crossed bell over the clock (it "doesn't go off"), snooze hits */}
          {inBed && now > T1.alarm && now < T1.snooze && (
            <g>
              <g transform={`translate(${HOME.stand} ${FEET - 420})`} opacity={pop(now, T1.alarm)} {...O}>
                <path d="M -26 20 Q -28 -26 0 -30 Q 28 -26 26 20 Z" fill={PAL.mustard} />
                <circle cx={0} cy={28} r={8} fill={PAL.mustard} />
              </g>
              <NoSign x={HOME.stand} y={FEET - 415} r={52} p={pop(now, T1.alarm + 0.15)} />
            </g>
          )}
          {inBed && now > T1.snooze && now < T1.clothes && <ZZZ x={HOME.owenBed + 70} y={headY - 90} p={pop(now, T1.snooze) * (now < T1.many ? 1 : 0)} />}
          {/* clothes on: a quick spin flash */}
          {now > T1.clothes && now < T1.clothes + 0.6 && <Sparkle x={ox} y={FEET - 360} r={140 * spin} p={1} c="#fff7c2" />}
          {/* mint into the mouth */}
          {now > T1.mint - 0.1 && now < T1.mint + 0.9 && (
            <g transform={`translate(${lerp(5190 + 90, 5190 + 8, ease(now, T1.mint + 0.2, T1.mint + 0.7))} ${lerp(FEET - 560, FEET - 545, ease(now, T1.mint + 0.2, T1.mint + 0.7))}) scale(${1 - ease(now, T1.mint + 0.55, T1.mint + 0.8)})`}>
              <Mint x={0} y={0} s={1.1} />
            </g>
          )}
          {now > T1.mint + 0.6 && now < T1.nobody + 0.6 && (
            <>
              <Sparkle x={5190 + 70} y={FEET - 560} r={22} p={(now - T1.mint - 0.6) * 2.5} />
              <Sparkle x={5190 - 60} y={FEET - 600} r={16} p={(now - T1.mint - 0.75) * 2.5} />
            </>
          )}
        </HomeWorld>
        {/* ---------- thought clouds (sized to their content) */}
        <Cloud x={2560} y={250} w={640} h={330} p={cForgot} from={{ x: head.x + 60, y: head.y - 80 }}>
          <Toothbrush x={2430} y={250} s={0.95} rot={-25} />
          <NoSign x={2430} y={250} r={92} p={pop(now, T1.forgot + 0.35)} />
          <TeethRow x={2680} y={252} s={0.52} />
        </Cloud>
        <Cloud x={2580} y={250} w={620} h={320} p={cTwice} from={{ x: head.x + 60, y: head.y - 80 }}>
          <T x={2580} y={200} t="2× TOMORROW" size={fit("2× TOMORROW", 470, 52)} c={PAL.navy} />
          <Toothbrush x={2490} y={290} s={0.62} rot={-15} />
          <Toothbrush x={2670} y={290} s={0.62} rot={-15} />
        </Cloud>
        <Cloud x={4760} y={300} w={600} h={210} p={cNobody} from={{ x: 5150, y: FEET - 640 }}>
          <T x={4760} y={318} t="NOBODY CAN TELL" size={fit("NOBODY CAN TELL", 470, 46)} c={PAL.navy} />
        </Cloud>
        <Cloud x={2560} y={260} w={420} h={300} p={cSkip} from={{ x: head.x + 60, y: head.y - 80 }}>
          <Toothbrush x={2560} y={262} s={0.82} rot={-25} />
          <NoSign x={2560} y={262} r={86} p={pop(now, T1.skip + 0.2)} />
        </Cloud>
        {cWhat > 0.01 && (
          <g transform={`translate(760 290) scale(${1 + grow * 4.5}) translate(-760 -290)`}>
            <Cloud x={760} y={290} w={now < T1.stopped ? 260 : 700} h={now < T1.stopped ? 200 : 300} p={cWhat} from={{ x: 1190, y: FEET - 650 }}>
              {now < T1.stopped ? (
                <T x={760} y={324} t="?" size={110} c={PAL.coral} />
              ) : (
                <>
                  <T x={760} y={272} t="WHAT IF I" size={fit("WHAT IF I", 520, 64)} c={PAL.navy} o={1 - grow} />
                  <T x={760} y={348} t="JUST STOPPED?" size={fit("JUST STOPPED?", 560, 64)} c={PAL.coral} o={1 - grow} />
                </>
              )}
            </Cloud>
          </g>
        )}
    </>
  );

  return (
    <>
      <TravelShot now={now} keys={HOME_KEYS} worldW={HOME_W} shot="z1nor3" travels={HOME_TRAVELS} render={world} />
      <DayChip t={dayLabel} p={pop(now, dayKey) * (1 - paper)} />
      {paper > 0.01 && <AbsoluteFill style={{ background: PAL.paper, opacity: paper }} />}
    </>
  );
};

// ================================================================== B · LAB (host)
// Station to station through gateways / zoom-out-in hops (user, 2026-12-01): zoom through the habits board → the comic; the
// real cavity photo → DAYS (photo to photo); hop out-in DAYS → MONTHS → YEARS; the red route dot dives → tongue/faces;
// hop out-in → the stopwatch (its dive into Part 2 is unchanged).
const L_BOARD: Travel = { kind: "rect", start: T1.ever + 0.99, dur: 1.2, x: LAB.board - 600, y: 120, w: 1200, h: 700, rx: 22, fadeIn: [0.2, 0.6] };
const L_PHOTO: Travel = { kind: "rect", start: T1.days - 1.55, dur: 1.3, fadeIn: [0.3, 0.7], x: LAB.comic + 430 - 165, y: 400 - 125, w: 330, h: 250 };
const L_DOT: Travel = { kind: "circle", start: T1.brain + 1.0, dur: 1.3, x: LAB.years + 200, y: 630, r: 26, rim: "#d8342c", flash: "#ffe5ec", innerBg: "#f3e9fb", lines: true };
const LAB_TRAVELS = [L_BOARD, L_PHOTO, L_DOT];
const LAB_KEYS: readonly CamKey[] = [
  [SWAP, 1.0, 1080, 540],
  [L_BOARD.start, 1.0, 1080, 540],
  [travelEnd(L_BOARD), 1.12, LAB.comic, 440],
  [L_PHOTO.start, 1.12, LAB.comic, 440],
  [travelEnd(L_PHOTO), 1.25, LAB.days, 470],
  [T1.months - 0.45, 1.25, LAB.days, 470],
  [T1.months + 0.25, 1.0, (LAB.days + LAB.months) / 2, 540],
  [T1.months + 0.95, 1.25, LAB.months, 470],
  [T1.running - 0.3, 1.25, LAB.months, 470],
  [T1.running + 0.35, 1.0, (LAB.months + LAB.years) / 2, 540],
  [T1.yr1 + 0.2, 1.25, LAB.years, 470],
  [L_DOT.start, 1.25, LAB.years, 470],
  [travelEnd(L_DOT), 1.2, LAB.faces + 60, 480],
  [T1.clock - 0.6, 1.2, LAB.faces + 60, 480],
  [T1.clock - 0.05, 1.0, (LAB.faces + LAB.watch) / 2, 540],
  [T1.clock + 0.5, 1.3, LAB.watch, 520],
  [DIVE_END - 1.1, 1.3, LAB.watch, 520],
  [DIVE_END, 7.5, LAB.watch, 530],
];

const LabBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const sheet = 1 - ease(now, SWAP, SWAP + 0.7);
  const hostX = now < T1.surface + 0.3 ? 300 : now < T1.tongue - 0.2 ? walk(now, T1.close + 0.5, T1.days, LAB.hostMid, LAB.hostMid + 200).x : LAB.hostEnd;
  const hostIn = now < T1.surface ? pop(now, SWAP + 0.4) : now < T1.surface + 0.3 ? 1 - ease(now, T1.surface, T1.surface + 0.3) : now < T1.days + 0.2 ? pop(now, T1.surface + 0.5) : now < T1.days + 0.6 ? 1 - ease(now, T1.days + 0.2, T1.days + 0.6) : now < T1.tongue - 0.2 ? 0 : pop(now, T1.tongue - 0.2);
  const stoneP = ease(now, T1.stone - 0.3, T1.stone + 1.2);
  const fall = ease(now, T1.close, T1.close + 1.0);
  const routeP = now < T1.blood ? 0 : now < T1.arteries ? 0.33 * ease(now, T1.blood, T1.blood + 0.8) : now < T1.bacterium ? 0.33 + 0.33 * ease(now, T1.arteries, T1.arteries + 0.8) : 0.66 + 0.34 * ease(now, T1.brain - 0.6, T1.brain + 0.4);
  const ROUTE = [
    { x: LAB.years - 200, y: 420 },
    { x: LAB.years + 200, y: 420 },
    { x: LAB.years - 200, y: 630 },
    { x: LAB.years + 200, y: 630 },
  ];
  const seg = Math.min(2, Math.floor(routeP * 3));
  const segK = routeP * 3 - seg;
  const dot = { x: lerp(ROUTE[seg].x, ROUTE[seg + 1].x, segK), y: lerp(ROUTE[seg].y, ROUTE[seg + 1].y, segK) };
  const swipe = ease(now, T1.tongue + 0.2, T1.tongue + 1.4);

  const world = () => (
        <LabWall>
          {/* ---------- habits board */}
          <T x={LAB.board} y={196} t="YOU STILL..." size={58} c={PAL.navy} />
          <Tile x={LAB.board - 480} y={320} label="SHOWER" p={pop(now, T1.shower)}>
            <Shower />
          </Tile>
          <Tile x={LAB.board - 240} y={320} label="FACE" p={pop(now, T1.face)}>
            <Soap />
          </Tile>
          <Tile x={LAB.board} y={320} label="CLOTHES" p={pop(now, T1.clean)}>
            <ShirtIcon />
          </Tile>
          <Tile x={LAB.board + 240} y={320} label="WATER" p={pop(now, T1.water)}>
            <Glass />
          </Tile>
          <Tile x={LAB.board + 480} y={320} label="WORK" p={pop(now, T1.work)}>
            <Briefcase />
          </Tile>
          {[T1.shower, T1.face, T1.clean, T1.water, T1.work].map((t, i) =>
            now > t + 0.25 ? <Mark key={i} x={LAB.board - 480 + i * 240 + 74} y={244} kind="tick" r={30 * Math.min(1, pop(now, t + 0.25))} /> : null,
          )}
          {now > T1.drop - 0.1 && <T x={LAB.board} y={528} t="DROP ONE 2-MINUTE HABIT" size={fit("DROP ONE 2-MINUTE HABIT", 1100, 46)} c={PAL.coral} o={clamp01((now - T1.drop + 0.1) * 3)} />}
          {[
            { t: T1.noBrush, label: "BRUSH", el: <Toothbrush x={0} y={0} s={0.72} rot={-20} /> },
            { t: T1.noPaste, label: "PASTE", el: <ToothpasteTube x={10} y={0} s={0.82} rot={-10} /> },
            { t: T1.noFloss, label: "FLOSS", el: <Floss /> },
            { t: T1.noWash, label: "MOUTHWASH", el: <Mouthwash /> },
          ].map((h, i) => {
            const x = LAB.board - 360 + i * 240;
            return (
              <g key={i}>
                <Tile x={x} y={640} label={h.label} p={pop(now, h.t - 0.15)}>
                  {h.el}
                </Tile>
                <NoSign x={x} y={640} r={84} p={pop(now, h.t + 0.15)} />
              </g>
            );
          })}
          <Stamp x={LAB.board} y={640} t="EVER AGAIN" size={92} p={pop(now, T1.ever + 0.1)} rot={-6} />
          {/* Owen, clean and fine */}
          <Owen x={LAB.owen} y={FEET} scale={CAST_S} expression={now < T1.drop ? "happy" : "smug"} opacity={ease(now, SWAP + 0.3, SWAP + 0.9)} />

          {/* ---------- comic strip: the "obvious" story */}
          <T x={LAB.comic} y={180} t="THE OBVIOUS STORY" size={44} c={PAL.navy} o={ease(now, T1.surface, T1.surface + 0.4)} />
          {[0, 1, 2].map((i) => {
            const cx = LAB.comic - 430 + i * 430;
            const o = ease(now, T1.surface + i * 0.15, T1.surface + 0.4 + i * 0.15);
            return o > 0.01 ? (
              <g key={`e${i}`} opacity={o}>
                <rect x={cx - 190} y={260} width={380} height={300} rx={14} fill="#ffffff" stroke={INK} strokeWidth={3} strokeDasharray="14 10" />
                <T x={cx} y={440} t={`${i + 1}`} size={110} c="#e7dccb" />
              </g>
            ) : null;
          })}
          {[
            { t: T1.breath, label: "BAD BREATH" },
            { t: T1.yellow, label: "YELLOW TEETH" },
            { t: T1.cavity, label: "A CAVITY" },
          ].map((c, i) => {
            const cx = LAB.comic - 430 + i * 430;
            const p = pop(now, c.t - 0.1);
            if (p <= 0.01) return null;
            return (
              <g key={i} transform={`translate(${cx} 410) scale(${Math.min(1.06, p)}) translate(${-cx} -410)`} opacity={clamp01(p * 1.6)}>
                <rect x={cx - 190} y={260} width={380} height={300} rx={14} fill="#ffffff" {...O} strokeWidth={3} />
                {i === 0 && (
                  <g>
                    <TeethRow x={cx} y={450} s={0.7} />
                    {[-50, 0, 50].map((dx, k) => (
                      <path key={k} d={`M ${cx + dx} 370 q 16 -20 0 -40 q -16 -20 0 -40`} fill="none" stroke="#7fa23a" strokeWidth={7} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(now * 6 + k)} />
                    ))}
                  </g>
                )}
                {i === 1 && <TeethRow x={cx} y={410} s={0.86} tone="yellow" />}
                {i === 2 && <Framed item={ARCHIVE.dentalCaries} x={cx} y={400} w={330} h={250} p={1} t={(now - c.t) / 4} />}
                <T x={cx} y={605} t={c.label} size={fit(c.label, 360, 36)} c={PAL.navy} />
              </g>
            );
          })}
          <Stamp x={LAB.comic} y={410} t="THE END" size={120} p={pop(now, T1.end + 0.1)} fall={fall} />

          {/* ---------- timeline: DAYS / MONTHS / YEARS */}
          {[
            { x: LAB.days, t: "WITHIN DAYS", at: T1.days },
            { x: LAB.months, t: "WITHIN MONTHS", at: T1.months },
            { x: LAB.years, t: "YEARS", at: T1.yr1 },
          ].map((h, i) => (
            <T key={i} x={h.x} y={240} t={h.t} size={fit(h.t, i === 2 ? 700 : 520, 50)} c={PAL.coral} o={ease(now, h.at - 0.2, h.at + 0.2)} />
          ))}
          <Framed item={ARCHIVE.mandibularAnteriorCalculus} x={LAB.days} y={380} w={440} h={218} p={pop(now, T1.days + 0.3)} t={(now - T1.days) / 5} label="TARTAR (REAL)" />
          <g opacity={ease(now, T1.days, T1.days + 0.4)}>
            <TeethRow x={LAB.days} y={655} s={0.8} stone={stoneP} />
          </g>
          {now > T1.stone && <T x={LAB.days} y={772} t="PLAQUE → STONE" size={36} c={PAL.navy} o={ease(now, T1.stone, T1.stone + 0.4)} />}
          {/* dashed placeholder slots so no card sits empty while the line builds */}
          {[
            [-130, 360],
            [130, 360],
            [-130, 600],
            [130, 600],
          ].map(([dx, dy], i) => {
            const o = ease(now, T1.months + 0.2 + i * 0.1, T1.months + 0.6 + i * 0.1);
            return o > 0.01 ? <rect key={`m${i}`} x={LAB.months + dx - 115} y={dy - 95} width={230} height={190} rx={18} fill="none" stroke="#9fb3c8" strokeWidth={3} strokeDasharray="12 9" opacity={o} /> : null;
          })}
          {[
            [-200, 420],
            [200, 420],
            [-200, 630],
            [200, 630],
          ].map(([dx, dy], i) => {
            const o = ease(now, T1.yr1 + 0.2 + i * 0.1, T1.yr1 + 0.6 + i * 0.1);
            return o > 0.01 ? (
              <g key={`y${i}`} opacity={o}>
                <rect x={LAB.years + dx - 179} y={dy - 89} width={358} height={178} rx={10} fill="none" stroke="#9fb3c8" strokeWidth={3} strokeDasharray="12 9" />
                <T x={LAB.years + dx} y={dy + 22} t="?" size={64} c="#c7d3df" />
              </g>
            ) : null;
          })}
          {/* months: 2×2 icons on their words */}
          {(() => {
            const cells = [
              { t: T1.smile, label: "SMILE", dx: -130, dy: 360, el: <Face x={0} y={0} mouth="closed" /> },
              { t: T1.look, label: "EYES", dx: 130, dy: 360, el: <Face x={0} y={0} mouth="flat" look={-1} /> },
              { t: T1.stand, label: "DISTANCE", dx: -130, dy: 600, el: (
                <g>
                  <Stick x={-40} y={20} c={PAL.teal} />
                  <Stick x={46} y={20} c={PAL.coral} />
                  <path d="M -18 -20 L 22 -20 M -18 -20 l 10 -8 M -18 -20 l 10 8 M 22 -20 l -10 -8 M 22 -20 l -10 8" stroke={INK} strokeWidth={3} fill="none" />
                </g>
              ) },
              { t: T1.strangers, label: "JUDGED", dx: 130, dy: 600, el: (
                <g>
                  <Face x={0} y={0} mouth="flat" fill="#e8d1f0" />
                  <T x={44} y={-40} t="?" size={60} c={PAL.coral} />
                </g>
              ) },
            ];
            return cells.map((c, i) => {
              const p = pop(now, c.t);
              if (p <= 0.01) return null;
              return (
                <g key={i} transform={`translate(${LAB.months + c.dx} ${c.dy}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
                  <rect x={-115} y={-95} width={230} height={190} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
                  {c.el}
                  <T x={0} y={136} t={c.label} size={fit(c.label, 220, 32)} c={PAL.navy} />
                </g>
              );
            });
          })()}
          {/* years: 1 · 2 · 5 chips + the route through four real images */}
          {[
            { t: T1.yr1, s: "1 YEAR" },
            { t: T1.yr2, s: "2 YEARS" },
            { t: T1.yr5, s: "5 YEARS" },
          ].map((c, i) => {
            const p = pop(now, c.t);
            if (p <= 0.01) return null;
            const w = textW(c.s, 30) + 34;
            const x = LAB.years - 250 + i * 250;
            return (
              <g key={i} opacity={clamp01(p * 1.6)} transform={`translate(${x} 300) scale(${Math.min(1.06, p)})`}>
                <rect x={-w / 2} y={-26} width={w} height={48} rx={14} fill={PAL.mustard} {...O} strokeWidth={2.4} />
                <T x={0} y={10} t={c.s} size={30} c={INK} />
              </g>
            );
          })}
          {routeP > 0.01 && (
            <path
              d={`M ${ROUTE[0].x} ${ROUTE[0].y} L ${ROUTE[1].x} ${ROUTE[1].y} L ${ROUTE[2].x} ${ROUTE[2].y} L ${ROUTE[3].x} ${ROUTE[3].y}`}
              fill="none"
              stroke="#d8342c"
              strokeWidth={8}
              strokeDasharray="22 14"
              opacity={0.85}
            />
          )}
          <Framed item={ARCHIVE.periodontitisClinical} x={ROUTE[0].x} y={ROUTE[0].y} w={330} h={150} p={pop(now, T1.bleeding)} t={(now - T1.bleeding) / 5} label="BLEEDING GUMS" />
          <Framed item={ARCHIVE.atherosclerosisArteryCrossSection} x={ROUTE[1].x} y={ROUTE[1].y} w={330} h={150} p={pop(now, T1.arteries)} t={(now - T1.arteries) / 5} label="ARTERIES" />
          <Framed item={ARCHIVE.porphyromonasGingivalis} x={ROUTE[2].x} y={ROUTE[2].y} w={330} h={150} p={pop(now, T1.bacterium)} t={(now - T1.bacterium) / 5} label="GUM BACTERIUM" />
          <Framed item={ARCHIVE.amyloidPlaqueHistology} x={ROUTE[3].x} y={ROUTE[3].y} w={330} h={150} p={pop(now, T1.brain)} t={(now - T1.brain) / 5} label="BRAIN TISSUE" />
          {routeP > 0.01 && <circle cx={dot.x} cy={dot.y} r={20} fill="#d8342c" stroke={INK} strokeWidth={3} />}

          {/* ---------- tongue + faces */}
          <g opacity={pop(now, T1.tongue - 0.1) * (1 - ease(now, T1.clock, T1.clock + 0.5))}>
            <TeethRow x={LAB.faces - 170} y={420} s={0.95} />
            <path
              d={`M ${LAB.faces - 330 + swipe * 300} 470 q 40 -50 90 0 q -40 34 -90 0 Z`}
              fill="#f27a8a"
              {...O}
              strokeWidth={2.6}
              opacity={swipe > 0 && swipe < 1 ? 1 : 0}
            />
          </g>
          <Framed item={ARCHIVE.duchenneFacialExpressions1862} x={LAB.faces + 220} y={430} w={260} h={310} p={pop(now, T1.faces) * (1 - ease(now, T1.clock, T1.clock + 0.5))} t={(now - T1.faces) / 5} label="FACES, 1862" />
          {/* ---------- stopwatch */}
          <g opacity={ease(now, T1.clock - 0.6, T1.clock)}>
            <Stopwatch x={LAB.watch} y={520} s={1.6} now={now > T1.clock ? now - T1.clock : 0} running={now > T1.clock} />
          </g>
          {now > T1.clock && <T x={LAB.watch} y={330} t="DAY 0" size={56} c={PAL.navy} o={ease(now, T1.clock, T1.clock + 0.3)} />}
          {/* host */}
          {hostIn > 0.01 && (
            <g opacity={clamp01(hostIn * 1.5)}>
              <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} pose={now > T1.clock - 0.5 ? "free" : "rest"} rightArm={now > T1.clock - 0.5 ? 118 : undefined} pointer={now > T1.clock - 0.5 ? "point" : "up"} />
            </g>
          )}
        </LabWall>
  );
  return (
    <>
      <TravelShot now={now} keys={LAB_KEYS} worldW={LAB_W} shot="6g4syy" travels={LAB_TRAVELS} render={world} />
      {sheet > 0.01 && <AbsoluteFill style={{ background: PAL.paper, opacity: sheet }} />}
    </>
  );
};

export const ACT1_SCENES = [mkScene("A1-Home", ACT1_START, SWAP, HomeBody), mkScene("A1-Lab", SWAP, DIVE_END, LabBody)];

export const ACT1_SFX: SfxCue[] = [
  cue(0.15, "clock-tick"),
  cue(1.2, "click"),
  cue(T1.tap, "knock", 0.5),
  cue(T1.forgot, "pop"),
  cue(T1.forgot + 0.35, "slam", 0.45),
  cue(T1.three, "clock-tick"),
  cue(T1.three + 0.42, "clock-tick"),
  cue(T1.three + 0.84, "clock-tick"),
  cue(H_CLOUD1.start + 0.05, "whoosh-soft"),
  cue(T1.floor + 0.2, "sparkle-twinkle"),
  cue(T1.light, "click"),
  cue(T1.blind, "heavenly-shimmer", 0.6),
  cue(H_LIGHT.start + 0.1, "whoosh-soft"),
  cue(T1.twice, "pop-small"),
  cue(T1.except, "ding"),
  cue(T1.alarm + 0.15, "pop-small"),
  cue(T1.snooze, "deskbell", 0.6),
  cue(T1.snooze + 0.45, "deskbell", 0.6),
  cue(T1.snooze + 0.9, "deskbell", 0.6),
  cue(T1.many, "boing"),
  cue(T1.clothes, "whoosh"),
  cue(T1.coffee, "pour", 0.12),
  cue(T1.coffee + 0.6, "whoosh"),
  cue(T1.coffee + 0.95, "dingdong", 0.08),
  cue(T1.mint, "pop-small"),
  cue(T1.mint + 0.6, "sparkle-twinkle"),
  cue(T1.nobody, "pop"),
  cue(H_ELEV.start, "whoosh"),
  cue(T1.exh + 0.2, "squeak", 0.5),
  cue(T1.skip, "pop"),
  cue(H_CLOUD2.start + 0.05, "whoosh-soft"),
  cue(T1.dry, "sparkle-twinkle"),
  cue(T1.strange, "pop-small"),
  cue(T1.stopped, "pop"),
  cue(T1.stoppedEnd + 0.05, "whoosh"),
  cue(T1.shower, "pop-small"),
  cue(T1.face, "pop-small"),
  cue(T1.clean, "pop-small"),
  cue(T1.water, "pop-small"),
  cue(T1.work, "pop-small"),
  cue(T1.drop, "swipe"),
  cue(T1.noBrush + 0.15, "click"),
  cue(T1.noPaste + 0.15, "click"),
  cue(T1.noFloss + 0.15, "click"),
  cue(T1.noWash + 0.15, "click"),
  cue(T1.ever + 0.1, "slam", 0.5),
  cue(L_BOARD.start + 0.05, "whoosh-soft"),
  cue(T1.breath, "pop"),
  cue(T1.yellow, "pop"),
  cue(T1.cavity, "pop"),
  cue(T1.end + 0.1, "camera-shutter"),
  cue(T1.close, "whoosh"),
  cue(L_PHOTO.start + 0.05, "whoosh-soft"),
  cue(T1.days, "swipe"),
  cue(T1.stone, "stone-grind", 0.6),
  cue(T1.months, "swipe"),
  cue(T1.smile, "pop-small"),
  cue(T1.look, "pop-small"),
  cue(T1.stand, "pop-small"),
  cue(T1.strangers, "pop-small"),
  cue(T1.yr1, "ding"),
  cue(T1.yr2, "ding"),
  cue(T1.yr5, "ding"),
  cue(T1.bleeding, "camera-shutter"),
  cue(T1.blood, "drip"),
  cue(T1.arteries, "camera-shutter"),
  cue(T1.bacterium, "camera-shutter"),
  cue(T1.brain, "neuron-zap", 0.6),
  cue(L_DOT.start + 0.05, "whoosh"),
  cue(T1.tongue, "swipe"),
  cue(T1.faces, "camera-shutter"),
  cue(T1.clock, "clock-tick"),
  cue(T1.clock + 0.5, "whoosh"),
];
