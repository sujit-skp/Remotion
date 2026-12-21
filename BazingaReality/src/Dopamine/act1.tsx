// Story 17.1 · ACT 1 = PART 1 ("It is eleven forty-five at night." → "…waits for his legendary focus to kick in.")
// Claude, 2026-12-20. Story 15/17 pattern: every line its own picture on its words; places change through gateways.
//  A  BEDROOM 11:45 PM — Ethan propped up in bed, phone glow; Flow s1 (+ Veo clip) in the wall frame; cloud "ONE LAST
//     VIDEO" → phone face down + ZZZ; +30 SEC; swipe ↑ → camera pushes in → DIVE into the phone screen →
//  B  FEED (inside the phone) — cards scroll on every swipe; NOT ENJOYING / LAUGHING ✗ / LEARNING ✗; the last three
//     videos fog into "?" (0 / 3) → PULL BACK out of the screen →
//  A2 BEDROOM — the frame swaps to Flow s2 (phone face down) + lock cloud; the itch on the neck; SILENCE / STILLNESS;
//     swipe ↑ again → DIVE through the night window →
//  C  CITY 2027 — the 2027 sign, Flow s3 on the billboard, windows light up with phones (MILLIONS), three resolution
//     bubbles → DIVE into the billboard →
//  D  MYTH ROOM (host) — MY DETOX calendar: 1 ✓ 2 ✓ 3 cracks ✗; LAZY / WILLPOWER struck; the board: DOPAMINE flips
//     upside down (BACKWARDS) → molecule "PLEASURE?" stamped MYTH → "ZERO DOPAMINE = RESET?" → bed / walk / fork ✗ →
//     cold shower + 5:00 AM under a no-sign → a head on the board → DIVE into its brain →
//  F  SKULL — the seesaw rocking inside a giant head; cards 1 DAYS 1–10 FEEL WORSE · 2 30 MIN = LOST AFTERNOON ·
//     3 THE 30-DAY RESET → DIVE into card 3 →
//  E  DESK ROOM, JAN 2 — ETHAN; NEW YEAR, NEW ME; two apps deleted; phone into the drawer; sits; blank notebook;
//     Flow s4 in the frame; FOCUS LOADING…  (Part 2 continues here: "Four minutes pass.")
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, NameTag, O, PAL, Phone } from "./lib/cast";
import { Cloud, DayChip, NoSign, Sparkle, T, ZZZ } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, ToolCard, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import {
  AppIcon,
  BED,
  BED_PHONE,
  BED_SCREEN,
  BedroomBack,
  Blanket,
  CAL_DAYS,
  CITY,
  Cliches,
  CityBack,
  DESK,
  DeskBack,
  DeskFront,
  ETHAN_BED_Y,
  FEET,
  FeedBack,
  FeedColumn,
  MYTH,
  MiniSketch,
  MiniTile,
  Molecule,
  MythBack,
  Notebook,
  SKULL,
  SkullBack,
} from "./lib/sets1";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T1 = {
  night: at("eleven forty-five at night"),
  lying: at("You are lying in bed"),
  exhausted: at("exhausted"),
  eyes: at("eyes burning"),
  promising: at("promising yourself"),
  oneLast: at("one last short video"),
  faceDown: at("putting the phone face down"),
  sleep: at("going to sleep"),
  thirty: at("Thirty seconds later"),
  swipe1: at("your thumb swipes up again"),
  enjoying: at("You are not even enjoying"),
  laughing: at("You are not laughing"),
  learning: at("You are not learning anything"),
  inFact: at("In fact"),
  describe: at("describe the last three videos"),
  name: at("could not name a single one"),
  andYet: at("And yet"),
  locking: at("think about locking the screen"),
  strange: at("a strange restless itch"),
  neck: at("back of your neck"),
  silence: at("Silence feels too loud"),
  stillness: at("Stillness feels uncomfortable"),
  swipe2: at("So your thumb swipes up one more time"),
  nowIf: at("Now if you are watching"),
  y2027: at("twenty twenty-seven"),
  told: at("you have probably already told yourself"),
  millions: at("millions of other people"),
  focus: at("This is the year I fix my focus"),
  scrolling: at("This is the year I stop scrolling"),
  detox: at("This is the year I finally do a dopamine detox"),
  truth: at("And here is the uncomfortable truth"),
  most: at("most dopamine detoxes fall apart"),
  firstFew: at("within the first few days"),
  lazy: at("Not because you are lazy"),
  will: at("Not because you lack willpower"),
  fail: at("They fail because almost everything"),
  backwards: at("is backwards"),
  told2: at("You have been told that dopamine is the molecule of pleasure"),
  pleasure: at("molecule of pleasure"),
  itIsNot: at("It is not"),
  eliminate: at("You have been told that you need to eliminate"),
  actually: at("If you actually eliminated dopamine"),
  bed: at("get out of bed"),
  walkRoom: at("walk across the room"),
  fork: at("lift a fork to your mouth"),
  toReset: at("To actually reset your brain"),
  speech: at("motivational speech"),
  showers: at("cold showers"),
  five: at("waking up at five"),
  need: at("You need to understand"),
  seesaw: at("biological seesaw"),
  skull: at("inside your skull"),
  worse: at("why your brain is chemically wired"),
  tenDays: at("first ten days of quitting"),
  single: at("why a single thirty-minute scroll"),
  afternoon: at("rest of the afternoon"),
  happens: at("and what happens inside your neural circuits"),
  reset30: at("science-backed thirty-day reset"),
  picture: at("Picture Ethan"),
  jan: at("It is January second"),
  newMan: at("he is a new man"),
  deletes: at("He deletes two social media apps"),
  drawer: at("puts his phone in a drawer"),
  sits: at("sits down at his desk"),
  notebook: at("blank notebook"),
  waits: at("and waits for his legendary focus"),
};
export const ACT1_END = mid("to kick in", "Four minutes pass");

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: endOf("swipes up again") + 0.05, to: endOf("swipes up again") + 1.0 }; // dive into the phone
const R1 = { from: T1.andYet - 0.45, to: T1.andYet + 0.45 }; // pull back out of the phone
const D2 = { from: endOf("one more time") + 0.05, to: endOf("one more time") + 1.0 }; // dive through the window
const D3 = { from: T1.truth - 0.4, to: T1.truth + 0.55 }; // dive into the billboard
const D4 = { from: T1.skull - 0.1, to: T1.skull + 0.85 }; // dive into the head on the board
const D5 = { from: T1.picture - 0.55, to: T1.picture + 0.35 }; // dive into card 3

// ================================================================== A · BEDROOM (two visits)
const BED_KEYS: readonly CamKey[] = [
  [0, 1, 960, 540],
  [T1.thirty, 1, 960, 540],
  [D1.from, 2.3, BED_PHONE.x, BED_PHONE.y - 20],
];
const BED2_KEYS: readonly CamKey[] = [
  [R1.to, 1.0, 960, 540],
  [T1.swipe2, 1.1, 960, 520],
  [D2.from - 0.6, 1.0, 960, 540],
];
export const FRAME_SHAPE = { kind: "rect" as const, x: BED.frame.x, y: BED.frame.y, w: BED.frame.w, h: BED.frame.h, rx: 14 };
export const CLOUD = { x: 945, y: 205, w: 420, h: 270 } as const;
export const HEAD = { x: BED.ex, y: ETHAN_BED_Y + BED.s * (-270 + 42) } as const;

/** Swipe-up arrow beside the phone (screen of the bed world), p 0–1 runs it once. */
const SwipeArrow: React.FC<{ readonly p: number }> = ({ p }) => {
  if (p <= 0.01 || p >= 1) return null;
  const y = lerp(BED_PHONE.y + 40, BED_PHONE.y - 90, ease(p, 0, 0.7));
  return (
    <L kind="overlay">
      <g opacity={Math.min(1, p * 4, (1 - p) * 4)} transform={`translate(${BED_PHONE.x + 92} ${y})`}>
        <path d="M 0 -34 L -22 -6 L -8 -6 L -8 30 L 8 30 L 8 -6 L 22 -6 Z" fill="#ffffff" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      </g>
    </L>
  );
};

export const EthanInBed: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const fidget = second && now > T1.stillness && now < T1.swipe2 ? 4 * Math.sin((now - T1.stillness) * 9) : 0;
  const glow = 1 + 0.25 * Math.sin(now * 2.2);
  const expr = second ? (now > T1.strange ? "worried" : "neutral") : now > T1.thirty ? "neutral" : "worried";
  return (
    <g transform={`translate(${fidget} 0)`}>
      <circle cx={BED_PHONE.x + 20} cy={BED_PHONE.y - 60} r={170} fill="#a9ecff" opacity={0.16 * glow} />
      <Ethan
        x={BED.ex}
        y={ETHAN_BED_Y}
        scale={BED.s}
        sitting
        facing={1}
        expression={expr}
        sweat={second && now > T1.neck ? clamp01((now - T1.neck) / 0.6) : 0}
        hold={<Phone x={0} y={0} s={1} glow={1} />}
      />
    </g>
  );
};

const Bedroom1: React.FC<{ readonly now: number }> = ({ now }) => {
  const cloudP = box(now, T1.promising + 0.1, T1.thirty - 0.2);
  const down = ease(now, T1.faceDown + 0.2, T1.faceDown + 0.7);
  return (
    <>
      <SafeShot now={now} keys={BED_KEYS} worldW={1920} shot="rd-bed1">
        <BedroomBack clock="11:45" />
        <FlowPic n={1} now={now} at={0.2} shape={FRAME_SHAPE} />
        <EthanInBed now={now} second={false} />
        <Blanket />
        <SwipeArrow p={(now - T1.swipe1) / 1.0} />
        <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={cloudP} from={{ x: HEAD.x + 30, y: HEAD.y - 80 }}>
          {down < 0.5 ? (
            <g opacity={1 - down * 2}>
              <T x={CLOUD.x} y={CLOUD.y - 34} t="ONE LAST" size={46} c={PAL.navy} />
              <T x={CLOUD.x} y={CLOUD.y + 24} t="VIDEO" size={46} c={PAL.navy} />
              <Phone x={CLOUD.x + 140} y={CLOUD.y - 6} s={1.1} glow={1} />
            </g>
          ) : (
            <g opacity={(down - 0.5) * 2}>
              <Phone x={CLOUD.x - 40} y={CLOUD.y + 30} s={1.4} rot={90} down glow={0} />
              <ZZZ x={CLOUD.x + 40} y={CLOUD.y - 6} p={box(now, T1.sleep)} />
            </g>
          )}
        </Cloud>
      </SafeShot>
      <Screen>
        <DayChip t="11:45 PM" p={box(now, T1.night - 0.05, T1.thirty + 0.4)} />
        <DayChip t="+ 30 SEC" p={box(now, T1.thirty + 0.1)} />
        <Pill x={560} y={1000} t="EXHAUSTED" p={box(now, T1.exhausted, T1.promising + 0.3)} size={38} />
        <Pill x={960} y={1000} t="EYES BURNING" p={box(now, T1.eyes, T1.promising + 0.3)} size={38} />
      </Screen>
    </>
  );
};

const Bedroom2: React.FC<{ readonly now: number }> = ({ now }) => {
  const s2 = ease(now, T1.locking - 0.2, T1.locking + 0.4);
  const cloudP = box(now, T1.locking + 0.1, T1.strange + 0.2);
  const itch = clamp01((now - T1.strange) / 0.4) * (1 - clamp01((now - T1.silence) / 0.4));
  const waves = box(now, T1.silence, T1.stillness - 0.1);
  return (
    <>
      <SafeShot now={now} keys={BED2_KEYS} worldW={1920} shot="rd-bed2">
        <BedroomBack clock="11:46" />
        {/* the wall frame: s1 → s2 (the phone face down — what he THINKS about doing) */}
        <g opacity={1 - s2}>
          <FlowPic n={1} now={now} at={-100} shape={FRAME_SHAPE} clip={false} />
        </g>
        {s2 > 0.01 && (
          <g opacity={s2}>
            <FlowPic n={2} now={now} at={T1.locking} shape={FRAME_SHAPE} />
          </g>
        )}
        <EthanInBed now={now} second />
        <Blanket />
        {/* the itch creeping up the back of his neck */}
        {itch > 0.01 && (
          <L kind="overlay">
            <g opacity={itch} fill="none" stroke="#e63946" strokeWidth={5} strokeLinecap="round">
              {[0, 1, 2].map((i) => {
                const y = HEAD.y + 120 - i * 34 - ((now * 40) % 34);
                return <path key={i} d={`M ${HEAD.x - 110} ${y} q 10 -12 20 0 q 10 12 20 0 q 10 -12 20 0`} />;
              })}
            </g>
          </L>
        )}
        {/* silence too loud: sound rings around his head */}
        {waves > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(waves)} fill="none" stroke={PAL.navy} strokeWidth={5} strokeLinecap="round">
              {[0, 1, 2].map((i) => {
                const r = 120 + ((now - T1.silence) * 70 + i * 40) % 120;
                const o = 1 - (r - 120) / 120;
                return (
                  <g key={i} opacity={o}>
                    <path d={`M ${HEAD.x - r * 0.5} ${HEAD.y - r * 0.87} A ${r} ${r} 0 0 0 ${HEAD.x - r * 0.5} ${HEAD.y + r * 0.6}`} />
                    <path d={`M ${HEAD.x + r * 0.5} ${HEAD.y - r * 0.87} A ${r} ${r} 0 0 1 ${HEAD.x + r * 0.5} ${HEAD.y + r * 0.6}`} />
                  </g>
                );
              })}
            </g>
          </L>
        )}
        <SwipeArrow p={(now - T1.swipe2 - 0.6) / 1.0} />
        <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={cloudP} from={{ x: HEAD.x + 30, y: HEAD.y - 80 }}>
          <g transform={`translate(${CLOUD.x} ${CLOUD.y}) scale(1.4)`} {...O} strokeWidth={3}>
            <path d="M -26 -8 L -26 -34 Q -26 -62 0 -62 Q 26 -62 26 -34 L 26 -8" fill="none" strokeWidth={10} stroke={PAL.navy} />
            <rect x={-42} y={-12} width={84} height={70} rx={12} fill={PAL.mustard} />
          </g>
        </Cloud>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="SILENCE: TOO LOUD" p={box(now, T1.silence + 0.1, T1.stillness - 0.05)} size={40} />
        <Pill x={960} y={1000} t="STILLNESS: UNCOMFORTABLE" p={box(now, T1.stillness + 0.05, T1.swipe2 + 0.3)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== B · FEED (inside the phone)
const SWIPES = [D1.to - 0.6, T1.laughing, T1.learning, T1.inFact + 0.1, T1.name + 0.2];
const scrollAt = (now: number) => SWIPES.reduce((s, t) => s + ease(now, t, t + 0.45), 0);
const ROWS = [
  { t: "ENJOYING IT?", at: T1.enjoying + 0.3, x: T1.enjoying + 1.6 },
  { t: "LAUGHING?", at: T1.laughing + 0.05, x: T1.laughing + 0.6 },
  { t: "LEARNING?", at: T1.learning + 0.05, x: T1.learning + 0.7 },
];

const Feed: React.FC<{ readonly now: number }> = ({ now }) => {
  const fog = ease(now, T1.name + 0.1, T1.name + 0.7);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-feed">
        <FeedBack />
        <FeedColumn scroll={scrollAt(now)} />
      </SafeShot>
      <Screen>
        {ROWS.map((r, i) => {
          const p = box(now, r.at);
          if (p <= 0.01) return null;
          return (
            <g key={r.t}>
              <Pill x={330} y={300 + i * 150} t={r.t} p={p} size={42} />
              {now > r.x && <Mark x={330 + r.t.length * 14 + 64} y={300 + i * 150 - 30} kind="cross" r={30 * Math.min(1, pop(now, r.x))} />}
            </g>
          );
        })}
        <L kind="overlay">
          <T x={1590} y={190} t="LAST 3 VIDEOS" size={42} c="#ffffff" o={ease(now, T1.describe, T1.describe + 0.3)} />
        </L>
        {[0, 1, 2].map((k) => (
          <MiniTile key={k} x={1590} y={320 + k * 190} k={k + 1} fog={fog} p={box(now, T1.describe + 0.6 + k * 0.35)} />
        ))}
        <Pill x={1590} y={940} t="NAMED: 0 / 3" p={box(now, T1.name + 0.8)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · CITY 2027
const BUBBLES = [
  { at: T1.focus, x: 330, y: 400, tx: 300, ty: 600, lines: ["THIS YEAR I FIX", "MY FOCUS!"] },
  { at: T1.scrolling, x: 1640, y: 400, tx: 1700, ty: 560, lines: ["THIS YEAR I", "STOP SCROLLING!"] },
  { at: T1.detox, x: 960, y: 610, tx: 940, ty: 720, lines: ["THIS YEAR I DO A", "DOPAMINE DETOX!"] },
];
const CITY_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [D3.from, 1.08, 960, 520],
];
const City: React.FC<{ readonly now: number }> = ({ now }) => {
  const phones = ease(now, T1.told, T1.millions + 1.4);
  const sign = pop(now, T1.y2027);
  return (
    <>
      <SafeShot now={now} keys={CITY_KEYS} worldW={1920} shot="rd-city">
        <CityBack now={now} phones={phones} />
        <FlowPic n={3} now={now} at={D2.to} shape={{ kind: "rect", x: CITY.bill.x, y: CITY.bill.y, w: CITY.bill.w, h: CITY.bill.h, rx: 12 }} />
        {sign > 0.01 && now < T1.y2027 + 1.2 && (
          <L kind="overlay">
            <circle cx={CITY.sign.x} cy={CITY.sign.y} r={220 * Math.min(1.2, sign)} fill="none" stroke="#ffd1ec" strokeWidth={6} opacity={clamp01(1.4 - sign)} />
          </L>
        )}
        {BUBBLES.map((b, i) => (
          <Speech key={i} x={b.x} y={b.y} lines={b.lines} tx={b.tx} ty={b.ty} p={box(now, b.at + 0.1, i < 2 ? BUBBLES[i + 1].at + 1.6 : 1e9)} size={34} />
        ))}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="MILLIONS OF US" p={box(now, T1.millions + 0.2, T1.focus - 0.2)} size={42} />
      </Screen>
    </>
  );
};
const CITY_BILL = (t: number) => gateRect(CITY_KEYS, t, 1920, CITY.bill.x - CITY.bill.w / 2, CITY.bill.y - CITY.bill.h / 2, CITY.bill.w, CITY.bill.h, 12);

// ================================================================== D · MYTH ROOM
const BX = MYTH.board.x + MYTH.board.w / 2;
const BY = MYTH.board.y + MYTH.board.h / 2;
const BOARD_HEAD = { x: BX + 10, y: BY + 30, r: 120 } as const; // the brain circle of the head sketch (gateway)
const MYTH_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T1.told2 - 0.9, 1.0, 960, 540],
  [T1.told2 - 0.1, 1.6, 1400, 500],
  [T1.need - 0.3, 1.6, 1400, 500],
  [D4.from, 1.6, BOARD_HEAD.x, BOARD_HEAD.y],
];
/** Board phases. */
const phase = (now: number) => (now < T1.fail - 0.25 ? "truth" : now < T1.told2 - 0.3 ? "flip" : now < T1.eliminate - 0.2 ? "mol" : now < T1.toReset - 0.2 ? "zero" : now < T1.need - 0.2 ? "cliche" : "head");

const MythBoard: React.FC<{ readonly now: number }> = ({ now }) => {
  const ph = phase(now);
  const flip = ease(now, T1.backwards - 0.1, T1.backwards + 0.6);
  const strike = ease(now, T1.itIsNot + 0.05, T1.itIsNot + 0.35);
  const rows = [
    { t: "LAZY", at: T1.lazy + 0.1, x: T1.lazy + 0.75 },
    { t: "WILLPOWER", at: T1.will + 0.1, x: T1.will + 0.85 },
  ];
  return (
    <L kind="props">
      {ph === "truth" && now > T1.truth + 0.3 && (
        <g opacity={ease(now, T1.truth + 0.3, T1.truth + 0.7)}>
          <T x={BX} y={MYTH.board.y + 90} t="THE UNCOMFORTABLE TRUTH" size={44} c={PAL.navy} />
          <g opacity={ease(now, T1.most - 0.1, T1.most + 0.3)}>
            <T x={BX} y={MYTH.board.y + 175} t="MOST DETOXES FALL APART" size={42} c={PAL.coral} />
            <T x={BX} y={MYTH.board.y + 230} t="IN THE FIRST FEW DAYS" size={38} c={PAL.coral} />
          </g>
          {rows.map((r, i) => {
            const k = ease(now, r.at, r.at + 0.3);
            if (k <= 0.01) return null;
            const y = MYTH.board.y + 330 + i * 80;
            return (
              <g key={r.t} opacity={k}>
                <T x={BX - 40} y={y} t={`NOT ${r.t}`} size={42} c={PAL.navy} />
                {now > r.x && <Mark x={BX + 150 + (i ? 70 : 0)} y={y - 14} kind="tick" r={28 * Math.min(1, pop(now, r.x))} />}
              </g>
            );
          })}
        </g>
      )}
      {ph === "flip" && now > T1.fail - 0.2 && (
        <g opacity={ease(now, T1.fail - 0.2, T1.fail + 0.2)}>
          <g transform={`translate(${BX} ${BY - 30}) rotate(${180 * flip})`}>
            <T x={0} y={36} t="DOPAMINE" size={104} c={PAL.navy} />
          </g>
          <T x={BX} y={BY + 170} t="WHAT YOU WERE TOLD" size={40} c={PAL.blue} o={1 - flip} />
          <T x={BX} y={BY + 170} t="BACKWARDS!" size={52} c={PAL.coral} o={flip} />
        </g>
      )}
      {ph === "mol" && (
        <g opacity={ease(now, T1.told2 - 0.3, T1.told2 + 0.2)}>
          <Molecule x={BX - 60} y={BY - 40} s={1.15} />
          <T x={BX} y={BY + 170} t="THE PLEASURE MOLECULE?" size={42} c={PAL.navy} o={1 - ease(now, T1.itIsNot + 0.5, T1.itIsNot + 0.8)} />
          {strike > 0.01 && now < T1.itIsNot + 0.8 && <path d={`M ${BX - 270} ${BY + 158} L ${BX - 270 + 540 * strike} ${BY + 158}`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />}
          <T x={BX} y={BY + 170} t="NOT PLEASURE!" size={48} c={PAL.coral} o={ease(now, T1.itIsNot + 0.6, T1.itIsNot + 0.9)} />
        </g>
      )}
      {ph === "zero" && (
        <g opacity={ease(now, T1.eliminate - 0.2, T1.eliminate + 0.2)}>
          <T x={BX} y={MYTH.board.y + 90} t="ZERO DOPAMINE = RESET?" size={46} c={PAL.navy} />
          {now < T1.actually + 0.3 && (
            <g opacity={1 - ease(now, T1.actually, T1.actually + 0.3)}>
              <rect x={BX - 250} y={BY - 30} width={500} height={70} rx={20} fill="#eef1f6" stroke={INK} strokeWidth={2.6} />
              <rect x={BX - 250} y={BY - 30} width={500 * (1 - ease(now, T1.eliminate + 0.6, T1.actually - 0.2))} height={70} rx={20} fill={PAL.mustard} stroke={INK} strokeWidth={2.6} />
              <T x={BX} y={BY + 110} t={`DOPAMINE ${Math.round(100 * (1 - ease(now, T1.eliminate + 0.6, T1.actually - 0.2)))}%`} size={44} c={PAL.navy} />
            </g>
          )}
          {([0, 1, 2] as const).map((k) => {
            const t = [T1.bed, T1.walkRoom, T1.fork][k];
            const p = box(now, T1.actually + 0.3 + k * 0.25);
            if (p <= 0.01) return null;
            const x = MYTH.board.x + 120 + k * 210;
            return (
              <g key={k} opacity={clamp01(p * 1.6)}>
                <rect x={x - 90} y={BY - 70} width={180} height={190} rx={16} fill="#eef6ff" stroke={INK} strokeWidth={2.4} />
                <g transform={`translate(${x} ${BY + 20}) scale(0.9)`}>
                  <MiniSketch k={k} />
                </g>
                {now > t && <Mark x={x + 70} y={BY - 60} kind="cross" r={32 * Math.min(1, pop(now, t + 0.15))} />}
              </g>
            );
          })}
          <T x={BX} y={MYTH.board.y + MYTH.board.h - 40} t="YOU COULDN'T EVEN MOVE" size={40} c={PAL.coral} o={ease(now, T1.fork + 0.4, T1.fork + 0.8)} />
        </g>
      )}
      {ph === "cliche" && (
        <g opacity={ease(now, T1.toReset - 0.2, T1.toReset + 0.2)}>
          <T x={BX} y={MYTH.board.y + 90} t={now < T1.speech - 0.1 ? "RESET IN 2027?" : "MORE MOTIVATION?"} size={48} c={PAL.navy} />
          {now < T1.speech && (
            <g opacity={1 - ease(now, T1.speech - 0.3, T1.speech)}>
              <path d={`M ${BX + 55} ${BY - 75} A 110 110 0 1 1 ${BX - 55} ${BY - 75}`} fill="none" stroke={PAL.teal} strokeWidth={18} strokeLinecap="round" />
              <path d={`M ${BX - 27} ${BY - 91} L ${BX - 41} ${BY - 54} L ${BX - 69} ${BY - 96} Z`} fill={PAL.teal} stroke={PAL.teal} strokeWidth={8} strokeLinejoin="round" />
            </g>
          )}
          {now < T1.showers - 0.2 && (
            <g opacity={box(now, T1.speech - 0.1, T1.showers - 0.45)} transform={`translate(${BX} ${BY + 40})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
              <path d="M -120 -40 L 40 -110 L 40 110 L -120 40 Z" fill={PAL.coral} />
              <rect x={-170} y={-44} width={56} height={88} rx={12} fill="#4a4e69" />
              <path d="M 80 -70 Q 120 0 80 70 M 120 -100 Q 175 0 120 100" fill="none" strokeWidth={6} strokeLinecap="round" />
            </g>
          )}
          <Cliches x={BX + 20} y={BY + 70} p={box(now, T1.showers - 0.2)} />
          <NoSign x={BX - 155} y={BY + 20} r={120} p={box(now, T1.showers + 0.5)} />
          <NoSign x={BX + 170} y={BY + 20} r={120} p={box(now, T1.five + 0.4)} />
        </g>
      )}
      {ph === "head" && (
        <g opacity={ease(now, T1.need - 0.2, T1.need + 0.2)}>
          <path d={`M ${BX - 150} ${BY + 210} L ${BX - 150} ${BY + 140} Q ${BX - 220} ${BY + 90} ${BX - 220} ${BY} Q ${BX - 220} ${BY - 150} ${BX} ${BY - 160} Q ${BX + 180} ${BY - 150} ${BX + 190} ${BY - 10} L ${BX + 230} ${BY + 60} L ${BX + 190} ${BY + 70} L ${BX + 190} ${BY + 130} Q ${BX + 150} ${BY + 150} ${BX + 80} ${BY + 140} L ${BX + 70} ${BY + 210}`} fill="#f6c7a6" stroke={INK} strokeWidth={3} />
          <circle cx={BOARD_HEAD.x} cy={BOARD_HEAD.y - 40} r={BOARD_HEAD.r - 10} fill="#f7b8cc" stroke={INK} strokeWidth={2.6} />
          <path d={`M ${BOARD_HEAD.x - 70} ${BOARD_HEAD.y - 30} L ${BOARD_HEAD.x + 70} ${BOARD_HEAD.y - 50} M ${BOARD_HEAD.x - 12} ${BOARD_HEAD.y - 10} L ${BOARD_HEAD.x} ${BOARD_HEAD.y - 40} L ${BOARD_HEAD.x + 12} ${BOARD_HEAD.y - 10} Z`} stroke="#e63946" strokeWidth={6} strokeLinecap="round" fill="#4a4e69" />
          <T x={BX} y={MYTH.board.y + 50} t="THE SEESAW INSIDE" size={40} c={PAL.navy} o={ease(now, T1.seesaw - 0.2, T1.seesaw + 0.3)} />
        </g>
      )}
    </L>
  );
};

const MythCalendar: React.FC<{ readonly now: number }> = ({ now }) => {
  const crack = ease(now, T1.firstFew - 0.1, T1.firstFew + 0.4);
  return (
    <L kind="props">
      {CAL_DAYS.map(([x, y], i) => {
        if (i < 2) {
          const t = T1.most + 0.4 + i * 0.55;
          return now > t ? <Mark key={i} x={x + 10} y={y + 14} kind="tick" r={34 * Math.min(1, pop(now, t))} /> : null;
        }
        if (i === 2)
          return crack > 0.01 ? (
            <g key={i}>
              <path d={`M ${x - 40} ${y - 50} L ${x - 6} ${y - 10} L ${x - 22} ${y + 10} L ${x + 20} ${y + 52}`} fill="none" stroke={INK} strokeWidth={4} strokeDasharray={`${180 * crack} 400`} />
              {crack > 0.8 && <Mark x={x + 22} y={y - 24} kind="cross" r={34 * Math.min(1, pop(now, T1.firstFew + 0.35))} />}
            </g>
          ) : null;
        return crack > 0.5 ? <rect key={i} x={x - 54} y={y - 58} width={108} height={116} rx={12} fill="#b9b4ab" opacity={0.55 * crack} /> : null;
      })}
    </L>
  );
};

const Myth: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = ease(now, D3.to, D3.to + 0.4) * (1 - ease(now, T1.told2 - 1.0, T1.told2 - 0.6));
  const pointBoard = now > T1.fail - 0.3;
  return (
    <>
      <SafeShot now={now} keys={MYTH_KEYS} worldW={1920} shot="rd-myth">
        <MythBack />
        <MythCalendar now={now} />
        <MythBoard now={now} />
        {hostO > 0.01 && (
          <HostLive
            now={now}
            x={MYTH.hostX}
            y={FEET}
            scale={HOST_S}
            facing={pointBoard ? 1 : -1}
            pose="free"
            rightArm={112}
            leftArm={22}
            pointer="point"
            mood={now > T1.lazy && now < T1.fail ? "wink" : now > T1.truth + 1 && now < T1.lazy ? "worried" : "happy"}
            opacity={hostO}
          />
        )}
      </SafeShot>
      <Screen>
        <Pill x={440} y={1000} t="DAY 3: GAME OVER" p={box(now, T1.firstFew + 0.4, T1.fail - 0.3)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== F · SKULL
const CARDS = [
  { n: 1, t: "DAYS 1–10 FEEL WORSE", at: T1.worse + 0.3, y: 250 },
  { n: 2, t: "30 MIN = LOST AFTERNOON", at: T1.single + 0.3, y: 470 },
  { n: 3, t: "THE 30-DAY RESET", at: T1.happens + 0.4, y: 700 },
];
const CARD_X = 1420;
const SKULL_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const PG = SKULL.page;
const CalPage: React.FC<{ readonly p: number }> = ({ p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${PG.x} ${PG.y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
        <rect x={-PG.w / 2} y={-PG.h / 2} width={PG.w} height={PG.h} rx={16} fill="#ffffff" />
        <rect x={-PG.w / 2} y={-PG.h / 2} width={PG.w} height={52} rx={16} fill="#e63946" />
        <T x={0} y={-PG.h / 2 + 40} t="JANUARY" size={34} c="#ffffff" />
        <T x={0} y={PG.h / 2 - 34} t="DAY 1" size={64} c={PAL.navy} />
      </g>
    </L>
  );
const tiltAt = (now: number) => {
  const rock = 12 * Math.sin((now - D4.to) * 1.6);
  const worse = ease(now, T1.tenDays - 0.3, T1.tenDays + 0.5) * (1 - ease(now, T1.single - 0.2, T1.single + 0.4));
  return lerp(rock, 18, worse);
};
const Skull: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={SKULL_KEYS} worldW={1920} shot="rd-skull">
    <g transform="translate(-80 0)">
      <SkullBack tilt={tiltAt(now)} glow={ease(now, D4.to, D4.to + 0.6)} />
      <L kind="overlay">
        <T x={SKULL.brain.x - 170} y={SKULL.brain.y + 205} t="PLEASURE" size={36} c={PAL.blue} o={ease(now, T1.worse, T1.worse + 0.4)} />
        <T x={SKULL.brain.x + 190} y={SKULL.brain.y + 205} t="PAIN" size={36} c={PAL.coral} o={ease(now, T1.worse, T1.worse + 0.4)} />
      </L>
    </g>
    {CARDS.map((c) => (
      <ToolCard key={c.n} x={CARD_X} y={c.y} n={c.n} t={c.t} p={box(now, c.at)} />
    ))}
    {/* day 1 of the reset: a calendar page under card 3 (the gateway to Jan 2) */}
    <CalPage p={box(now, T1.reset30 + 0.3)} />
  </SafeShot>
);

// ================================================================== E · DESK ROOM (Jan 2)
const ETHAN_X0 = 240;
const SIT = T1.sits + 0.45;
const PHONE_HAND = { x: ETHAN_X0, y: FEET - 218 * CAST_S } as const;
const APP_X = ETHAN_X0 + 200;
const APP_Y = 420;
const PHONE_DRAWER = { x: DESK.drawer.x + 100 + 110, y: DESK.drawer.y + 20 } as const;
export const Desk: React.FC<{ readonly now: number }> = ({ now }) => {
  const fly = ease(now, T1.drawer + 0.35, T1.drawer + 1.05);
  const drawerOpen = ease(now, T1.drawer - 0.05, T1.drawer + 0.3) * (1 - ease(now, T1.drawer + 1.1, T1.drawer + 1.4));
  const holding = now < T1.drawer + 0.35;
  const w = walk(now, T1.sits - 0.35, SIT, ETHAN_X0, DESK.chairX);
  const seated = now > SIT;
  const sitK = ease(now, SIT - 0.05, SIT + 0.25);
  const deleted = ease(now, T1.deletes + 1.0, T1.deletes + 1.45);
  const happy = now > T1.newMan && now < T1.deletes + 1.5;
  const load = ease(now, T1.waits + 0.6, ACT1_END + 2) * 0.14;
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-desk">
        <DeskBack />
        <FlowPic n={4} now={now} at={D5.to} shape={{ kind: "rect", x: DESK.frame.x, y: DESK.frame.y, w: DESK.frame.w, h: DESK.frame.h, rx: 12 }} />
        {!seated || sitK < 1 ? (
          <g opacity={seated ? 1 - sitK : 1}>
            <Ethan
              x={w.x}
              y={FEET}
              scale={CAST_S}
              facing={1}
              walkPhase={w.walkPhase}
              expression={happy ? "happy" : "neutral"}
              hold={holding ? <Phone x={0} y={0} s={1} glow={1} /> : undefined}
            />
          </g>
        ) : null}
        {seated && (
          <g opacity={sitK}>
            <Ethan x={DESK.chairX} y={FEET} scale={CAST_S} facing={1} sitting expression={now > T1.waits + 1.2 ? "neutral" : "happy"} rightArm={-50} leftArm={20} />
          </g>
        )}
        <DeskFront drawerOpen={drawerOpen} />
        <Notebook x={860} y={DESK.top + 2} p={box(now, T1.notebook - 0.1)} />
        {/* the phone flying into the drawer */}
        {!holding && fly < 1 && (
          <L kind="props">
            <Phone x={lerp(PHONE_HAND.x, PHONE_DRAWER.x, fly)} y={lerp(PHONE_HAND.y, PHONE_DRAWER.y, fly) - Math.sin(fly * Math.PI) * 160} s={CAST_S} rot={fly * 200} glow={1 - fly} />
          </L>
        )}
        {/* two social apps, deleted */}
        {([0, 1] as const).map((k) => (
          <AppIcon key={k} x={APP_X + k * 130} y={APP_Y} k={k} s={pop(now, T1.deletes + 0.1 + k * 0.2) * (1 - deleted)} o={1 - deleted} />
        ))}
        {deleted > 0.01 && deleted < 1 && (
          <L kind="overlay">
            {[0, 1].map((k) => (
              <g key={k} opacity={1 - deleted}>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <circle key={a} cx={APP_X + k * 130 + Math.cos((a * Math.PI) / 180) * 60 * deleted} cy={APP_Y + Math.sin((a * Math.PI) / 180) * 60 * deleted} r={8} fill="#fff2a8" stroke={INK} strokeWidth={1.6} />
                ))}
              </g>
            ))}
          </L>
        )}
        {happy &&
          [0, 1, 2, 3].map((k) => (
            <Sparkle key={k} x={ETHAN_X0 + [-120, 120, -90, 130][k]} y={[360, 330, 560, 600][k]} r={22} p={pop(now, T1.newMan + 0.1 + k * 0.12)} c="#ffd23f" />
          ))}
        {now < T1.deletes && <NameTag x={ETHAN_X0} y={196} name="ETHAN" sub="THE NEW MAN" />}
      </SafeShot>
      <Screen>
        <DayChip t="JAN 2" p={box(now, T1.jan)} />
        <Pill x={880} y={70} t="NEW YEAR, NEW ME" p={box(now, T1.newMan + 0.1, T1.deletes - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={880} y={70} t="APPS DELETED: 2" p={box(now, T1.deletes + 1.2, T1.drawer + 0.6)} size={42} />
        {now > T1.waits + 0.2 && (
          <L kind="overlay">
            <g opacity={ease(now, T1.waits + 0.2, T1.waits + 0.6)} transform="translate(880 72)">
              <rect x={-300} y={-50} width={600} height={100} rx={20} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={0} y={-6} t="LEGENDARY FOCUS" size={38} c={PAL.navy} />
              <rect x={-240} y={14} width={480} height={22} rx={11} fill="#eef1f6" stroke={INK} strokeWidth={2} />
              <rect x={-240} y={14} width={480 * load} height={22} rx={11} fill={PAL.teal} stroke={INK} strokeWidth={2} />
            </g>
          </L>
        )}
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const phonePortal = gateRect(BED_KEYS, D1.from, 1920, BED_SCREEN.x - BED_SCREEN.w / 2, BED_SCREEN.y - BED_SCREEN.h / 2, BED_SCREEN.w, BED_SCREEN.h, 4);
const phonePortalBack = gateRect([[0, 1.0, 960, 540]], R1.to, 1920, BED_SCREEN.x - BED_SCREEN.w / 2, BED_SCREEN.y - BED_SCREEN.h / 2, BED_SCREEN.w, BED_SCREEN.h, 4);
const windowPortal = gateRect(BED2_KEYS, D2.from, 1920, BED.win.x, BED.win.y, BED.win.w, BED.win.h, 10);
const headPortal = gateCircle(MYTH_KEYS, D4.from, 1920, BOARD_HEAD.x, BOARD_HEAD.y - 40, BOARD_HEAD.r - 10);
const card3Portal = gateRect(SKULL_KEYS, D5.from, 1920, PG.x - PG.w / 2, PG.y - PG.h / 2, PG.w, PG.h, 16);

export const ACT1_SCENES = [
  mkScene("rd-bed1", 0, D1.from, Bedroom1),
  crossScene("rd-dive-phone", D1.from, D1.to, { outer: Bedroom1, inner: Feed, portal: phonePortal }),
  mkScene("rd-feed", D1.to, R1.from, Feed),
  crossScene("rd-pull-phone", R1.from, R1.to, { outer: Bedroom2, inner: Feed, portal: phonePortalBack, reverse: true }),
  mkScene("rd-bed2", R1.to, D2.from, Bedroom2),
  crossScene("rd-dive-window", D2.from, D2.to, { outer: Bedroom2, inner: City, portal: windowPortal }),
  mkScene("rd-city", D2.to, D3.from, City),
  crossScene("rd-dive-bill", D3.from, D3.to, { outer: City, inner: Myth, portal: CITY_BILL(D3.from) }),
  mkScene("rd-myth", D3.to, D4.from, Myth),
  crossScene("rd-dive-head", D4.from, D4.to, { outer: Myth, inner: Skull, portal: headPortal, innerBg: "#ffe7cf" }),
  mkScene("rd-skull", D4.to, D5.from, Skull),
  crossScene("rd-dive-card", D5.from, D5.to, { outer: Skull, inner: Desk, portal: card3Portal }),
  mkScene("rd-desk", D5.to, ACT1_END, Desk),
];

export const ACT1_SFX: SfxCue[] = [
  cue(T1.night, "clock-tick", 0.7),
  cue(T1.exhausted, "pop-small"),
  cue(T1.eyes, "pop-small"),
  cue(T1.promising + 0.1, "pop"),
  cue(T1.faceDown + 0.2, "swipe"),
  cue(T1.sleep + 0.1, "sparkle-twinkle", 0.6),
  cue(T1.thirty + 0.1, "clock-tick", 0.7),
  cue(T1.swipe1 + 0.1, "swipe"),
  cue(D1.from + 0.05, "whoosh"),
  cue(T1.laughing, "swipe"),
  cue(ROWS[0].x, "click"),
  cue(T1.learning, "swipe"),
  cue(ROWS[1].x, "click"),
  cue(ROWS[2].x, "click"),
  cue(T1.inFact + 0.1, "swipe"),
  cue(T1.describe + 0.6, "pop-small"),
  cue(T1.name + 0.2, "swipe"),
  cue(T1.name + 0.8, "ding", 0.7),
  cue(R1.from + 0.05, "whoosh-soft"),
  cue(T1.locking + 0.1, "pop"),
  cue(T1.strange + 0.2, "squeak", 0.5),
  cue(T1.silence + 0.1, "heartbeat", 0.45),
  cue(T1.stillness + 0.05, "pop-small"),
  cue(T1.swipe2 + 0.6, "swipe"),
  cue(D2.from + 0.05, "whoosh"),
  cue(T1.y2027, "sparkle-twinkle", 0.65),
  cue(T1.millions + 0.2, "notification", 0.7),
  cue(T1.focus + 0.1, "pop"),
  cue(T1.scrolling + 0.1, "pop"),
  cue(T1.detox + 0.1, "pop"),
  cue(D3.from + 0.05, "whoosh-soft"),
  cue(T1.most + 0.4, "marker"),
  cue(T1.most + 0.95, "marker"),
  cue(T1.firstFew, "stone-grind", 0.6),
  cue(T1.lazy + 0.1, "pop-small"),
  cue(T1.lazy + 0.7, "marker"),
  cue(T1.will + 0.1, "pop-small"),
  cue(T1.will + 0.8, "marker"),
  cue(T1.backwards - 0.1, "boing", 0.7),
  cue(T1.told2 - 0.9, "whoosh-soft"),
  cue(T1.itIsNot + 0.1, "slam", 0.6),
  cue(T1.bed + 0.15, "click"),
  cue(T1.walkRoom + 0.15, "click"),
  cue(T1.fork + 0.15, "click"),
  cue(T1.showers - 0.2, "splash", 0.5),
  cue(T1.five + 0.4, "pop"),
  cue(D4.from + 0.05, "whoosh"),
  cue(T1.worse + 0.3, "pop"),
  cue(T1.single + 0.3, "pop"),
  cue(T1.happens + 0.4, "pop"),
  cue(D5.from + 0.05, "whoosh-soft"),
  cue(T1.jan, "ding", 0.7),
  cue(T1.newMan + 0.1, "sparkle-twinkle", 0.6),
  cue(T1.deletes + 0.1, "pop-small"),
  cue(T1.deletes + 1.0, "pop"),
  cue(T1.drawer + 0.35, "whoosh-soft"),
  cue(T1.drawer + 1.1, "clank", 0.5),
  cue(T1.sits - 0.35, "footsteps", 0.6),
  cue(T1.notebook - 0.1, "pop-small"),
  cue(T1.waits + 0.2, "click"),
];
