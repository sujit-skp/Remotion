// Story 17.1 · ACT 7 = PART 7 ("But what happens if you do not wait it out?" → "…Go get a hit!") Claude, 2026-12-21.
// Part 6 ends on the seesaw (act6 `Saw`, everything level, the 3 gremlins on the ground, host left); this part opens on
// that same frame (same set, same Flow s19, same host spot, the last caption fading), then:
//  A  THE SEESAW, continued: "starts to tip" (pain +6) → PHONE · GAME · FAST FOOD · VIDEO icons, drops on the pleasure
//     seat (−14); "chronic emergency" — a red beacon on the HOMEOSTASIS sign; "hour after hour, day after day" — drops
//     keep falling; "piling more and more gremlins": the 3 hop on, 9 more drop in (12 in a pile) → level; a D2-receptor
//     panel (receptors pulled inside the membrane); "Now look at Ethan's seesaw" — the slamming stops, it tips hard to
//     PAIN (+16), Flow s20; scrolling just to feel normal: one drop → level for "thirty seconds" → stops → SLAM (+18);
//     a book, then an exam, land on the high pleasure seat and cannot lift it (Flow s21); UNMOTIVATED / BROKEN struck;
//     a BASELINE line, the water rises over it ("dragged underwater"); 24-hour detox; Flow s22 (phone into a drawer)
//     → DIVE through the frame →
//  B  DESK ROOM, JAN 2 (act1/act2 set): the phone goes into the drawer, a padlock; the wall frame shows Ethan's seesaw
//     (a drawn mini seesaw: 12 gremlins, the pleasure seat empty) — the camera moves in on it: the gremlins pick up
//     suitcases … "No." stamp … they stay, HEAVY AS LEAD; back out: DAY 1 · 2 · 3, Flow s23; ENLIGHTENED / CLEAR-HEADED
//     struck; IRRITABLE · FOGGY · ANXIOUS · EXHAUSTED · DEEPLY BORED; fog round his head; a red flare goes up:
//     "WE ARE IN DEFICIT!" "GO GET A HIT!"
// Host: left (act6 spot) until "a state of dopamine deficit", then he steps out (the water); none in the desk room.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, BEAM_D, BEAM_LIFT, FRAME6, GROUND_X, G_S, HOST_X6, IconArt, IconKind, T6 } from "./act6";
import { Pill, Screen } from "./lib/actui";
import { Speech, ThoughtCloud } from "./lib/bits";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, O, PAL, Phone } from "./lib/cast";
import { DayChip, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { DESK, DeskBack, DeskFront, FEET, Notebook } from "./lib/sets1";
import { Drops, Gremlin, SAW, Seesaw, SeesawBack, beamAt } from "./lib/sets6";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT6_END;
const pk = at("pack their bags and leave", a0);
const d1 = at("So on day one", a0);
export const T7 = {
  whatIf: at("But what happens if you do not wait it out", a0),
  tip: at("starts to tip toward boredom", a0),
  grabs: at("immediately grabs his phone", a0),
  game: at("opens a game", a0),
  food: at("orders fast food", a0),
  video: at("clicks another video", a0),
  emergency: at("faces a chronic emergency", a0),
  slammed: at("being slammed hour after hour", a0),
  dayAfter: at("day after day", a0),
  piling: at("piling more and more gremlins", a0),
  permanently: at("permanently onto the pain side", a0),
  down: at("It literally downregulates", a0),
  pulling: at("pulling them back inside", a0),
  lessSens: at("less sensitive to dopamine", a0),
  lowers: at("lowers your baseline production", a0),
  look: at("Now look at Ethan's seesaw", a0),
  camped: at("camped out on the pain side", a0),
  tragedy: at("here is the tragedy", a0),
  noLonger: at("Ethan is no longer scrolling", a0),
  justPush: at("He is scrolling just to push", a0),
  thirty: at("thirty seconds", a0),
  stops: at("The moment he stops scrolling", a0),
  slams: at("slams the seesaw", a0),
  unbearable: at("ordinary life suddenly feels unbearable", a0),
  book: at("Reading a book cannot lift", a0),
  fifty: at("fifty gremlins", a0),
  exam: at("Studying for an exam", a0),
  quiet: at("Sitting in a quiet room", a0),
  notUnmot: at("You are not actually", a0),
  deficit: at("a state of dopamine deficit", a0),
  underwater: at("dragged underwater", a0),
  brings: at("And this brings us", a0),
  detox: at("twenty four hour dopamine detoxes", a0),
  quit: at("quit by day three", a0),
  think: at("Think about what happens", a0),
  drawer: at("locks his phone in a drawer", a0),
  jan2: at("on January second", a0),
  first: at("For the first twenty four", a0),
  nothingPush: at("nothing is pushing down", a0),
  pack: at("Do the gremlins immediately pack", a0),
  no: at("No", pk),
  still: at("They are still sitting", a0),
  lead: at("heavy as lead", a0),
  day1: d1,
  day2: at("day two", d1),
  day3: at("day three", d1),
  enlight: at("enlightened", d1),
  clear: at("clear headed", d1),
  irritable: at("irritable", d1),
  foggy: at("foggy", d1),
  anxious: at("anxious", d1),
  exhausted: at("exhausted", d1),
  bored: at("deeply bored", d1),
  every10: at("Every ten minutes", d1),
  flare: at("emergency flare", d1),
  weAre: at("We are in deficit", d1),
  goGet: at("Go get a hit", d1),
};
export const ACT7_END = mid("Go get a hit", "If Ethan did not know about the seesaw", a0);
/** Part 8 opens in this same desk room (Desk7 keeps playing): the cave on day three. */
export const T8A = {
  know: at("If Ethan did not know about the seesaw", a0),
  depressed: at("making him depressed", a0),
  broken: at("broken attention span", a0),
  caves: at("So he caves on day three", a0),
  relief: at("massive relief hit", a0),
  reinforces: at("reinforces the exact cycle", a0),
  clinical: at("In clinical practice", a0),
};

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel: through the Flow frame (s22) into the desk room
const D7 = { from: T7.jan2 - 0.3, to: T7.jan2 + 0.7 };

// ------------------------------------------------------------------ the seesaw's tilt (degrees, + = PAIN end down)
const PILE_T0 = T7.piling + 0.2; // the 3 originals hop on; 9 more drop in after them
const ORIG_HOP = 0.5;
const ORIG_STAGGER = 0.3;
const DROP_T0 = PILE_T0 + 1.2;
const DROP_STEP = 0.55;
const DROP_DUR = 0.45;
const N_PILE = 12;
const TILT: readonly (readonly [number, number])[] = [
  [a0, 0],
  [T7.tip, 0],
  [T7.tip + 0.8, 6], // "starts to tip toward boredom or discomfort"
  [T7.grabs + 0.4, 6],
  [T7.grabs + 1.1, -14], // the phone (and then game, food, video) press the pleasure side down
  [PILE_T0, -14],
  [DROP_T0 + (N_PILE - 4) * DROP_STEP + DROP_DUR, 0], // the pile brings it back to level while the slamming goes on
  [T7.look + 0.3, 0],
  [T7.look + 1.4, 16], // the slamming stops: permanently tilted toward pain
  [T7.justPush + 0.5, 16],
  [T7.justPush + 1.5, 0], // one more scroll → level, "just to feel normal"
  [T7.slams - 0.1, 0],
  [T7.slams + 0.3, 18], // SLAM
];
const tiltAt = (now: number) => {
  let v = TILT[TILT.length - 1][1];
  for (let i = 0; i < TILT.length - 1; i++) {
    const [ta, va] = TILT[i];
    const [tb, vb] = TILT[i + 1];
    if (now < ta) {
      v = va;
      break;
    }
    if (now < tb) {
      v = lerp(va, vb, ease(now, ta, tb));
      break;
    }
  }
  // a book / an exam land on the raised pleasure seat: a tiny wobble, then nothing
  for (const t of [T7.book + 0.55, T7.exam + 0.55]) {
    const u = (now - t) / 0.9;
    if (u > 0 && u < 1) v -= 2.2 * Math.sin(u * Math.PI * 3) * (1 - u);
  }
  return v;
};

// ------------------------------------------------------------------ the gremlin pile (12)
// Slots on the PAIN half: distance from the pivot + lift above the beam axis. 0–2 = the 3 originals (act6 spots).
export const SLOTS: readonly { readonly d: number; readonly lift: number }[] = [
  { d: BEAM_D[0], lift: BEAM_LIFT[0] },
  { d: BEAM_D[1], lift: BEAM_LIFT[1] },
  { d: BEAM_D[2], lift: BEAM_LIFT[2] },
  { d: 100, lift: 14 },
  { d: 185, lift: 14 },
  { d: 255, lift: 14 },
  { d: 140, lift: 106 },
  { d: 220, lift: 106 },
  { d: 300, lift: 106 },
  { d: 494, lift: 132 },
  { d: 180, lift: 198 },
  { d: 262, lift: 198 },
];
/** draw order: bottom row first */
export const ORDER = [3, 4, 5, 0, 1, 2, 6, 7, 8, 9, 10, 11] as const;
type GPos = { readonly x: number; readonly y: number; readonly rot: number; readonly on: number; readonly o: number };
const gremAt = (now: number, i: number, tilt: number): GPos => {
  const s = SLOTS[i];
  const b = beamAt(s.d, tilt, s.lift);
  if (i < 3) {
    const t0 = PILE_T0 + i * ORIG_STAGGER;
    const k = ease(now, t0, t0 + ORIG_HOP);
    return { x: lerp(GROUND_X[i], b.x, k), y: lerp(FEET, b.y, k) - Math.sin(k * Math.PI) * 100, rot: tilt * k, on: k, o: 1 };
  }
  const t0 = DROP_T0 + (i - 3) * DROP_STEP;
  if (now < t0) return { x: b.x, y: -200, rot: 0, on: 0, o: 0 };
  const u = clamp01((now - t0) / DROP_DUR);
  return { x: b.x, y: lerp(-180, b.y, u * u), rot: tilt * u, on: u, o: 1 };
};
const Pile: React.FC<{ readonly now: number; readonly tilt: number }> = ({ now, tilt }) => (
  <>
    {ORDER.map((i) => {
      const g = gremAt(now, i, tilt);
      if (g.o <= 0.01) return null;
      return (
        <g key={i} transform={`rotate(${g.rot} ${g.x} ${g.y})`}>
          <Gremlin x={g.x} y={g.y} s={G_S} facing={-1} o={g.o} mood={g.on > 0.5 ? "grin" : "calm"} />
        </g>
      );
    })}
  </>
);

// ------------------------------------------------------------------ icons (two slots, top left; act6 look)
type Icon7Kind = IconKind | "game" | "burger" | "play";
const Art7: React.FC<{ readonly k: Icon7Kind; readonly now: number }> = ({ k, now }) => {
  switch (k) {
    case "game":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -50 -18 Q -50 -30 -36 -30 L 36 -30 Q 50 -30 50 -18 L 56 22 Q 58 36 44 36 Q 34 36 26 22 L -26 22 Q -34 36 -44 36 Q -58 36 -56 22 Z" fill="#6c63ff" />
          <path d="M -32 -10 L -32 10 M -42 0 L -22 0" stroke="#ffffff" strokeWidth={6} />
          <circle cx={26} cy={-6} r={7} fill="#ffd23f" />
          <circle cx={40} cy={6} r={7} fill="#ff6b6b" />
        </g>
      );
    case "burger":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -46 -6 Q -46 -42 0 -42 Q 46 -42 46 -6 Z" fill="#f2a541" />
          <rect x={-50} y={-6} width={100} height={12} rx={6} fill="#5bc06b" />
          <rect x={-48} y={6} width={96} height={16} rx={8} fill="#8a4b2a" />
          <path d="M -46 22 L 46 22 Q 46 38 30 38 L -30 38 Q -46 38 -46 22 Z" fill="#f2a541" />
          {[-20, 0, 20].map((x) => (
            <circle key={x} cx={x} cy={-28} r={3} fill="#fffaf0" strokeWidth={1.2} />
          ))}
        </g>
      );
    case "play":
      return (
        <g {...O} strokeWidth={2.4}>
          <rect x={-50} y={-34} width={100} height={68} rx={18} fill="#ff3b5c" />
          <path d="M -12 -18 L 20 0 L -12 18 Z" fill="#ffffff" />
        </g>
      );
    default:
      return <IconArt k={k} now={now} />;
  }
};
const ICON_Y = 390;
const SLOT_X = [330, 565] as const;
const Icon7: React.FC<{ readonly k: Icon7Kind; readonly slot: 0 | 1; readonly lines: readonly string[]; readonly p: number; readonly now: number }> = ({ k, slot, lines, p, now }) => {
  if (p <= 0.01) return null;
  return (
    <L kind="overlay">
      <g transform={`translate(${SLOT_X[slot]} ${ICON_Y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        <circle cx={0} cy={0} r={74} fill="#ffffff" {...O} strokeWidth={2.6} />
        <Art7 k={k} now={now} />
        {lines.map((t, i) => (
          <T key={t} x={0} y={118 + i * 36} t={t} size={30} c={PAL.navy} />
        ))}
      </g>
    </L>
  );
};

// ------------------------------------------------------------------ the red beacon on the HOMEOSTASIS sign
const Beacon: React.FC<{ readonly now: number; readonly p: number; readonly on: boolean }> = ({ now, p, on }) => {
  if (p <= 0.01) return null;
  const x = SAW.sign.x + 320;
  const y = SAW.sign.y - 6;
  const flash = on ? 0.5 + 0.5 * Math.sin(now * 12) : 0;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        {flash > 0.05 && <circle cx={0} cy={-14} r={70} fill="#ff4d4d" opacity={0.35 * flash} stroke="none" />}
        <g {...O} strokeWidth={2.4}>
          <rect x={-30} y={14} width={60} height={20} rx={6} fill="#4a4e69" />
          <path d="M -24 14 L -24 -12 Q -24 -40 0 -40 Q 24 -40 24 -12 L 24 14 Z" fill={flash > 0.5 ? "#ff4d4d" : "#d63a3a"} />
          <path d="M -10 -24 Q -8 -32 0 -32" fill="none" stroke="#ffffff" strokeWidth={4} />
        </g>
      </g>
    </L>
  );
};

// ------------------------------------------------------------------ D2 receptors pulled inside the membrane
const Receptors: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  // left half of the sky (the pile sits on the right; the sign is top centre)
  const cx = 620;
  const top = 205;
  const mem = 382;
  const pulled = ease(now, T7.pulling, T7.pulling + 1.4);
  const xs = [420, 520, 620, 720, 820];
  return (
    <L kind="overlay">
      <g transform={`translate(${cx} 340) scale(${Math.min(1.04, p)}) translate(${-cx} -340)`} opacity={clamp01(p * 1.6)}>
        <rect x={cx - 300} y={top} width={600} height={285} rx={22} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <T x={cx} y={top + 48} t="D2 RECEPTORS" size={34} c={PAL.navy} />
        {/* inside the cell */}
        <rect x={cx - 288} y={mem + 6} width={576} height={88} rx={12} fill="#fde2e8" stroke="none" />
        {/* the membrane: two rows of little heads */}
        {Array.from({ length: 24 }, (_, i) => (
          <g key={i}>
            <circle cx={cx - 274 + i * 24} cy={mem - 8} r={8} fill="#f4b6c2" stroke={INK} strokeWidth={1.4} />
            <circle cx={cx - 274 + i * 24} cy={mem + 8} r={8} fill="#f4b6c2" stroke={INK} strokeWidth={1.4} />
          </g>
        ))}
        {xs.map((x, i) => {
          const keep = i === 1 || i === 3;
          const dy = keep ? 0 : 92 * pulled * (0.8 + 0.1 * i);
          return (
            <g key={x} transform={`translate(${x} ${mem - 16 + dy})`} opacity={keep ? 1 : 1 - 0.45 * pulled}>
              <path d="M -6 0 L -6 -40 L -22 -66 M 6 0 L 6 -40 L 22 -66" fill="none" stroke="#2a9d8f" strokeWidth={8} strokeLinecap="round" />
              <path d="M -6 0 L -6 -40 L -22 -66 M 6 0 L 6 -40 L 22 -66" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
            </g>
          );
        })}
        {/* dopamine drops floating above */}
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={cx - 240 + i * 150 + Math.sin(now * 1.4 + i) * 20} cy={292 + Math.cos(now * 1.7 + i) * 10} r={11} fill="#ffd23f" stroke={INK} strokeWidth={1.8} />
        ))}
      </g>
    </L>
  );
};

// ------------------------------------------------------------------ a book / an exam on the raised pleasure seat
const SeatLoad: React.FC<{ readonly now: number; readonly tilt: number }> = ({ now, tilt }) => {
  const items = [
    { t: T7.book + 0.15, kind: "book" as const, lift: 40 },
    { t: T7.exam + 0.15, kind: "exam" as const, lift: 76 },
  ];
  return (
    <>
      {items.map((it) => {
        if (now < it.t) return null;
        const u = clamp01((now - it.t) / 0.4);
        const b = beamAt(-SAW.seat + 10, tilt, it.lift);
        const y = lerp(b.y - 420, b.y, u * u);
        return (
          <L kind="props" key={it.kind}>
            <g transform={`rotate(${tilt} ${b.x} ${y})`} {...O} strokeWidth={2.4}>
              {it.kind === "book" ? (
                <g>
                  <rect x={b.x - 62} y={y - 36} width={124} height={36} rx={5} fill="#3d7dd8" />
                  <rect x={b.x - 56} y={y - 30} width={112} height={8} fill="#fffaf0" strokeWidth={1.2} />
                </g>
              ) : (
                <g>
                  <rect x={b.x - 50} y={y - 14} width={100} height={14} rx={3} fill="#ffffff" />
                  <T x={b.x} y={y - 22} t="EXAM" size={26} c={PAL.bad} />
                </g>
              )}
            </g>
          </L>
        );
      })}
    </>
  );
};

// ------------------------------------------------------------------ baseline line + the rising water
const BASE_Y = 820;
const Water: React.FC<{ readonly now: number; readonly line: number; readonly rise: number }> = ({ now, line, rise }) => (
  <>
    {line > 0.01 && (
      <L kind="props">
        <g opacity={clamp01(line)}>
          <path d={`M 250 ${BASE_Y} L 1880 ${BASE_Y}`} stroke={PAL.navy} strokeWidth={5} strokeDasharray="22 14" />
          <rect x={1600} y={BASE_Y - 62} width={250} height={50} rx={12} fill="#fffaf0" {...O} strokeWidth={2.2} />
          <T x={1725} y={BASE_Y - 26} t="BASELINE" size={32} c={PAL.navy} />
        </g>
      </L>
    )}
    {rise > 0.01 && (
      <L kind="overlay">
        {(() => {
          const top = lerp(1140, 700, rise);
          const wv = Array.from({ length: 22 }, (_, i) => `L ${-100 + i * 100} ${top + Math.sin(now * 2.2 + i * 0.9) * 8}`).join(" ");
          return <path d={`M -100 ${top} ${wv} L 2020 1200 L -100 1200 Z`} fill="#4cc3f0" opacity={0.74} stroke={INK} strokeWidth={2} />;
        })()}
      </L>
    )}
  </>
);

// ================================================================== A · the seesaw, continued
const SAW_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const Saw7: React.FC<{ readonly now: number }> = ({ now }) => {
  const tilt = tiltAt(now);
  const pl = beamAt(-SAW.seat, tilt, 40);
  const s20 = ease(now, T7.look, T7.look + 0.4);
  const s21 = ease(now, T7.book, T7.book + 0.4);
  const s22 = ease(now, T7.drawer, T7.drawer + 0.4);
  const hostO = 1 - ease(now, T7.deficit - 0.2, T7.deficit + 0.3);
  const mood = now > T7.emergency && now < T7.piling ? "surprised" : now > T7.tragedy && now < T7.deficit ? "worried" : now > T7.whatIf - 0.2 && now < T7.grabs ? "thinking" : "happy";
  const slamWindow = now > T7.slammed - 0.2 && now < T7.down;
  const dropTimes = [T7.grabs, T7.game, T7.food, T7.video, T7.justPush + 0.2];
  const dropAt = slamWindow ? T7.slammed + Math.floor((now - T7.slammed + 0.2) / 1.3) * 1.3 - 0.2 : dropTimes.find((t) => now >= t && now < t + 1.3);
  return (
    <>
      <SafeShot now={now} keys={SAW_KEYS} worldW={1920} shot={now < T7.look ? "rd-saw-d" : "rd-saw-e"}>
        <SeesawBack sign={1} />
        <Beacon now={now} p={box(now, T7.emergency - 0.1)} on={now > T7.emergency && now < T7.piling} />
        <g opacity={1 - s20}>
          <FlowPic n={19} now={now} at={T6.gremlins} shape={FRAME6} />
        </g>
        {s20 > 0.01 && (
          <g opacity={s20 * (1 - s21)}>
            <FlowPic n={20} now={now} at={T7.look} shape={FRAME6} />
          </g>
        )}
        {s21 > 0.01 && (
          <g opacity={s21 * (1 - s22)}>
            <FlowPic n={21} now={now} at={T7.book} shape={FRAME6} />
          </g>
        )}
        {s22 > 0.01 && (
          <g opacity={s22}>
            <FlowPic n={22} now={now} at={T7.drawer} shape={FRAME6} />
          </g>
        )}
        <Water now={now} line={ease(now, T7.deficit, T7.deficit + 0.4)} rise={ease(now, T7.underwater - 0.2, T7.underwater + 1.6)} />
        <Receptors now={now} p={box(now, T7.down, T7.look - 0.2)} />
        <Icon7 k="phone" slot={0} lines={["GRAB", "THE PHONE"]} p={box(now, T7.grabs, T7.food - 0.3)} now={now} />
        <Icon7 k="game" slot={1} lines={["OPEN", "A GAME"]} p={box(now, T7.game, T7.food - 0.3)} now={now} />
        <Icon7 k="burger" slot={0} lines={["FAST", "FOOD"]} p={box(now, T7.food, T7.emergency - 0.3)} now={now} />
        <Icon7 k="play" slot={1} lines={["ANOTHER", "VIDEO"]} p={box(now, T7.video, T7.emergency - 0.3)} now={now} />
        <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
        <SeatLoad now={now} tilt={tilt} />
        {dropAt !== undefined && now - dropAt < 1.3 && now >= dropAt && <Drops x={pl.x} y={pl.y} p={(now - dropAt) / 1.3} />}
        <Pile now={now} tilt={tilt} />
        <Pill x={1130} y={395} t="50 GREMLINS" p={box(now, T7.fifty, T7.notUnmot - 0.2)} size={40} fill="#fff2a8" />
        {hostO > 0.01 && <HostLive now={now} x={HOST_X6} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={mood} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="WAIT IT OUT → BACK TO NORMAL" p={box(now, a0 - 10, a0)} size={38} />
        <Pill x={960} y={1005} t="WHAT IF YOU DON'T WAIT IT OUT?" p={box(now, T7.whatIf + 0.1, T7.grabs - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="A CHRONIC EMERGENCY" p={box(now, T7.emergency, T7.slammed - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="HOUR AFTER HOUR · DAY AFTER DAY" p={box(now, T7.slammed, T7.piling - 0.1)} size={38} />
        <Pill x={960} y={1005} t="MORE GREMLINS · PERMANENTLY" p={box(now, T7.piling, T7.down - 0.1)} size={38} />
        <Pill x={960} y={1005} t="DOWNREGULATION" p={box(now, T7.down, T7.pulling - 0.1)} size={40} />
        <Pill x={960} y={1005} t="D2 RECEPTORS PULLED INSIDE" p={box(now, T7.pulling, T7.lessSens - 0.1)} size={38} />
        <Pill x={960} y={1005} t="LESS SENSITIVE · LESS DOPAMINE MADE" p={box(now, T7.lessSens, T7.look - 0.1)} size={36} />
        <Pill x={960} y={1005} t="PERMANENTLY TILTED TOWARD PAIN" p={box(now, T7.camped, T7.tragedy - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="NO LONGER SCROLLING TO FEEL GOOD" p={box(now, T7.noLonger, T7.justPush - 0.1)} size={38} />
        <Pill x={960} y={1005} t="SCROLLING JUST TO FEEL NORMAL" p={box(now, T7.justPush, T7.thirty - 0.1)} size={38} />
        <Pill x={960} y={1005} t="NORMAL FOR 30 SECONDS" p={box(now, T7.thirty, T7.slams - 0.1)} size={40} />
        <Pill x={960} y={1005} t="STOP SCROLLING → SLAM" p={box(now, T7.slams, T7.unbearable - 0.1)} size={40} />
        <Pill x={960} y={1005} t="ORDINARY LIFE FEELS UNBEARABLE" p={box(now, T7.unbearable, T7.book - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="A BOOK CAN'T LIFT IT" p={box(now, T7.book, T7.exam - 0.1)} size={40} />
        <Pill x={960} y={1005} t="AN EXAM CAN'T LIFT IT" p={box(now, T7.exam, T7.quiet - 0.1)} size={40} />
        <Pill x={960} y={1005} t="A QUIET ROOM FEELS LIKE TORTURE" p={box(now, T7.quiet, T7.notUnmot - 0.1)} size={38} />
        <Pill x={760} y={1005} t="UNMOTIVATED" p={box(now, T7.notUnmot + 0.3, T7.deficit - 0.1)} size={40} strike={now > T7.notUnmot + 1.0} />
        <Pill x={1160} y={1005} t="BROKEN" p={box(now, T7.notUnmot + 1.5, T7.deficit - 0.1)} size={40} strike={now > T7.notUnmot + 2.4} />
        <Pill x={960} y={1005} t="A STATE OF DOPAMINE DEFICIT" p={box(now, T7.deficit, T7.underwater - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="BASELINE: UNDERWATER" p={box(now, T7.underwater, T7.brings - 0.1)} size={40} />
        <Pill x={960} y={1005} t="24-HOUR DETOX → ALMOST NOTHING" p={box(now, T7.detox, T7.quit - 0.1)} size={38} />
        <Pill x={960} y={1005} t="MANY QUIT BY DAY 3" p={box(now, T7.quit, D7.from)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== B · DESK ROOM, JAN 2 (day 1–3)
/** Ethan's seesaw as a drawing in the wall frame: 12 gremlins on the PAIN side, the pleasure seat empty. */
export const MINI_TILT = 18;
type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const WALL_PIC: Box = { x: DESK.frame.x - DESK.frame.w / 2, y: DESK.frame.y - DESK.frame.h / 2, w: DESK.frame.w, h: DESK.frame.h };
/** "Do the gremlins pack their bags?": the same picture as a big card over the wall (a zoom cut Ethan's head). */
const CARD: Box = { x: 700, y: 40, w: 960, h: 540 };
const MiniSaw: React.FC<{ readonly now: number; readonly bags: number; readonly f?: Box }> = ({ now, bags, f = WALL_PIC }) => {
  return (
    <svg x={f.x} y={f.y} width={f.w} height={f.h} viewBox="260 300 1360 765" preserveAspectRatio="xMidYMid slice" overflow="hidden">
      <rect x={0} y={0} width={1920} height={1080} fill="#bfe6ff" />
      <path d={`M -100 ${FEET - 40} Q 200 600 600 640 Q 900 560 1200 630 Q 1600 600 2020 ${FEET - 60} L 2020 1200 L -100 1200 Z`} fill="#f7b8cc" stroke={INK} strokeWidth={4} />
      <Seesaw tilt={MINI_TILT} labels={1} plDrop={(MINI_TILT - 6) * 5} />
      {ORDER.map((i) => {
        const s = SLOTS[i];
        const b = beamAt(s.d, MINI_TILT, s.lift);
        const lift = bags > 0.01 ? Math.abs(Math.sin(now * 6 + i)) * 10 * bags : 0;
        return (
          <g key={i} transform={`rotate(${MINI_TILT} ${b.x} ${b.y})`}>
            <Gremlin x={b.x} y={b.y - lift} s={G_S} facing={-1} mood="grin" />
            {bags > 0.01 && (
              <g opacity={clamp01(bags)} {...O} strokeWidth={2.6}>
                <rect x={b.x - 86} y={b.y - 70 - lift} width={36} height={28} rx={5} fill="#a0522d" />
                <path d={`M ${b.x - 76} ${b.y - 70 - lift} L ${b.x - 76} ${b.y - 80 - lift} L ${b.x - 60} ${b.y - 80 - lift} L ${b.x - 60} ${b.y - 70 - lift}`} fill="none" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

const DESK_FRAME = { kind: "rect" as const, x: DESK.frame.x, y: DESK.frame.y, w: DESK.frame.w, h: DESK.frame.h, rx: 12 };
const DESK_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const DR = D7.to + 0.3; // the phone goes into the drawer
const PHONE_SEAT = { x: DESK.chairX, y: FEET + CAST_S * (70 - 218) } as const;
const PHONE_DRAWER = { x: DESK.drawer.x + 100 + 110, y: DESK.drawer.y + 20 } as const;
const HEAD = { x: DESK.chairX, y: FEET + CAST_S * (-270 + 42) } as const;
const FEELS = [
  { t: "IRRITABLE", at: T7.irritable },
  { t: "FOGGY", at: T7.foggy },
  { t: "ANXIOUS", at: T7.anxious },
  { t: "EXHAUSTED", at: T7.exhausted },
  { t: "DEEPLY BORED", at: T7.bored },
];
const FLARE = { x: 590, y0: HEAD.y - 90, y1: 120, t: T7.flare - 0.2 } as const;
const CV = T8A.caves + 0.6; // Part 8: the drawer opens, the phone flies back into his hands
/** Part 8: the loop he feeds (right wall, where the feelings were). */
const Loop: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const cx = 1560;
  const cy = 700;
  const r = 150;
  const labels = ["CRAVE", "HIT", "RELIEF"];
  const spin = (now * 40) % 360;
  return (
    <L kind="overlay">
      <g transform={`translate(${cx} ${cy}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
        <circle cx={0} cy={0} r={r + 70} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <g transform={`rotate(${spin})`}>
          {[0, 120, 240].map((a) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d={`M ${r} 0 A ${r} ${r} 0 0 1 ${r * Math.cos(1.6)} ${r * Math.sin(1.6)}`} fill="none" stroke={PAL.coral} strokeWidth={10} strokeLinecap="round" />
              <path d={`M ${r * Math.cos(1.6) + 22} ${r * Math.sin(1.6) - 10} L ${r * Math.cos(1.6)} ${r * Math.sin(1.6)} L ${r * Math.cos(1.6) + 10} ${r * Math.sin(1.6) + 24}`} fill="none" stroke={PAL.coral} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </g>
        {labels.map((t, i) => {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / 3;
          return <T key={t} x={Math.cos(a) * r * 0.55} y={Math.sin(a) * r * 0.55 + 12} t={t} size={32} c={PAL.navy} />;
        })}
      </g>
    </L>
  );
};

/** A padlock on the drawer front. */
const Padlock: React.FC<{ readonly p: number }> = ({ p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${DESK.drawer.x + DESK.drawer.w / 2 + 62} ${DESK.drawer.y + DESK.drawer.h / 2 + 4}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.4}>
        <path d="M -12 -6 L -12 -20 Q -12 -34 0 -34 Q 12 -34 12 -20 L 12 -6" fill="none" strokeWidth={6} stroke="#5b6070" />
        <rect x={-20} y={-8} width={40} height={32} rx={6} fill="#ffd23f" />
        <circle cx={0} cy={6} r={4} fill={INK} />
      </g>
    </L>
  );

export const Desk7: React.FC<{ readonly now: number }> = ({ now }) => {
  const fly = ease(now, DR, DR + 0.7);
  const back = ease(now, CV + 0.3, CV + 1.0); // Part 8: drawer → hands
  const drawerOpen = ease(now, DR - 0.35, DR) * (1 - ease(now, DR + 0.75, DR + 1.05)) + ease(now, CV - 0.1, CV + 0.25) * (1 - ease(now, CV + 1.0, CV + 1.3));
  const holding = now < DR || now >= CV + 1.0;
  const relief = now > T8A.relief - 0.1;
  const s23 = ease(now, T7.day1, T7.day1 + 0.4);
  const bags = ease(now, T7.pack + 0.6, T7.pack + 1.0) * (1 - ease(now, T7.still, T7.still + 0.4));
  const cardP = box(now, T7.pack - 0.3, T7.lead + 1.2);
  const fog = ease(now, T7.foggy, T7.foggy + 0.6) * (1 - ease(now, T8A.relief, T8A.relief + 0.6));
  const worried = now > T7.irritable;
  const fl = clamp01((now - FLARE.t) / 0.8);
  const burst = now - (FLARE.t + 0.8);
  return (
    <>
      <SafeShot now={now} keys={DESK_KEYS} worldW={1920} shot="rd-desk7">
        <DeskBack />
        <g opacity={1 - s23}>
          <MiniSaw now={now} bags={bags} />
        </g>
        {s23 > 0.01 && (
          <g opacity={s23}>
            <FlowPic n={23} now={now} at={T7.day1} shape={DESK_FRAME} />
          </g>
        )}
        <Ethan
          x={DESK.chairX}
          y={FEET}
          scale={CAST_S}
          facing={1}
          sitting
          expression={relief ? "blissful" : worried ? "worried" : "neutral"}
          sweat={now > T7.anxious && !relief ? 2 : 0}
          hold={holding ? <Phone x={0} y={0} s={1} glow={1} /> : undefined}
          rightArm={holding ? undefined : -50}
          leftArm={holding ? undefined : 20}
        />
        <DeskFront drawerOpen={drawerOpen} />
        <Notebook x={860} y={DESK.top + 2} p={1} />
        <Padlock p={box(now, DR + 1.05, CV - 0.3)} />
        {/* the big card + stamp go above the desk: the desk set draws the wall frame/window neon */}
        {cardP > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${CARD.x + CARD.w / 2} ${CARD.y + CARD.h / 2}) scale(${0.6 + 0.4 * Math.min(1.03, cardP)}) translate(${-CARD.x - CARD.w / 2} ${-CARD.y - CARD.h / 2})`} opacity={clamp01(cardP * 1.6)}>
              <rect x={CARD.x - 16} y={CARD.y - 16} width={CARD.w + 32} height={CARD.h + 32} rx={22} fill="#ffffff" stroke={INK} strokeWidth={2.8} />
              <MiniSaw now={now} bags={bags} f={CARD} />
              <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={6} fill="none" stroke={INK} strokeWidth={2.2} />
            </g>
          </L>
        )}
        <Stamp now={now} at={T7.no} x={CARD.x + CARD.w / 2} y={CARD.y + 200} t="NO." out={T7.still + 0.2} size={90} />
        {now >= CV + 0.3 && back < 1 && (
          <L kind="props">
            <Phone x={lerp(PHONE_DRAWER.x, PHONE_SEAT.x, back)} y={lerp(PHONE_DRAWER.y, PHONE_SEAT.y, back) - Math.sin(back * Math.PI) * 140} s={CAST_S * 0.6} rot={(1 - back) * 200} glow={back} />
          </L>
        )}
        {relief &&
          [0, 1, 2, 3].map((k) => (
            <Sparkle key={k} x={HEAD.x + [-130, 130, -110, 140][k]} y={HEAD.y + [-80, -60, 80, 90][k]} r={22} p={pop(now, T8A.relief + k * 0.12) * (1 - ease(now, T8A.reinforces, T8A.reinforces + 0.4))} c="#ffd23f" />
          ))}
        <Loop now={now} p={box(now, T8A.reinforces, T8A.clinical + 2)} />
        {!holding && fly < 1 && (
          <L kind="props">
            <Phone x={lerp(PHONE_SEAT.x, PHONE_DRAWER.x, fly)} y={lerp(PHONE_SEAT.y, PHONE_DRAWER.y, fly) - Math.sin(fly * Math.PI) * 140} s={CAST_S * 0.6} rot={fly * 200} glow={1 - fly} />
          </L>
        )}
        {/* fog round his head (never over the face) */}
        {fog > 0.01 && (
          <L kind="overlay">
            <g opacity={0.7 * fog} fill="#dde2ea" stroke="none">
              {[[-140, -60, 46], [-120, 30, 40], [140, -70, 44], [130, 20, 38], [-60, -140, 40], [50, -150, 44]].map(([dx, dy, r], i) => (
                <circle key={i} cx={HEAD.x + dx + Math.sin(now * 0.8 + i) * 8} cy={HEAD.y + dy + Math.cos(now * 0.7 + i) * 6} r={r} />
              ))}
            </g>
          </L>
        )}
        {/* how he feels, on the right wall */}
        {FEELS.map((f, i) => (
          <Pill key={f.t} x={1560} y={590 + i * 64} t={f.t} p={box(now, f.at, T8A.caves - 0.3)} size={34} fill={i === 4 ? "#fff2a8" : PAL.paper} />
        ))}
        {/* the emergency flare */}
        {fl > 0 && fl < 1 && (
          <L kind="overlay">
            <g>
              <path d={`M ${FLARE.x} ${FLARE.y0} L ${FLARE.x} ${lerp(FLARE.y0, FLARE.y1, fl)}`} stroke="#ff8a3d" strokeWidth={9} strokeDasharray="14 10" opacity={0.85} />
              <circle cx={FLARE.x} cy={lerp(FLARE.y0, FLARE.y1, fl)} r={34} fill="#ff4d4d" opacity={0.35} stroke="none" />
              <circle cx={FLARE.x} cy={lerp(FLARE.y0, FLARE.y1, fl)} r={20} fill="#ff4d4d" stroke={INK} strokeWidth={2.4} />
            </g>
          </L>
        )}
        {burst > 0 && burst < 1.4 &&
          [0, 1, 2, 3, 4, 5].map((k) => (
            <Sparkle key={k} x={FLARE.x + Math.cos((k * Math.PI) / 3) * 95 * clamp01(burst * 2)} y={FLARE.y1 + Math.sin((k * Math.PI) / 3) * 95 * clamp01(burst * 2)} r={30} p={clamp01(2 - burst * 1.4)} c="#ff6b6b" />
          ))}
        <Speech x={320} y={236} lines={now > T7.goGet - 0.1 ? ["WE ARE IN DEFICIT!", "GO GET A HIT!"] : ["WE ARE IN DEFICIT!"]} tx={HEAD.x - 20} ty={HEAD.y - 120} p={box(now, T7.weAre, T8A.know - 0.2)} size={36} />
        <ThoughtCloud x={330} y={250} from={{ x: HEAD.x - 60, y: HEAD.y - 110 }} p={box(now, T8A.depressed - 0.2, T8A.caves - 0.2)}>
          <T x={330} y={240} t="DEPRESSED?" size={30} c={PAL.navy} />
          <T x={330} y={284} t="BROKEN FOCUS?" size={28} c={PAL.navy} o={ease(now, T8A.broken, T8A.broken + 0.3)} />
        </ThoughtCloud>
      </SafeShot>
      <Screen>
        <DayChip t="JAN 2" p={box(now, D7.to - 0.1, T7.day1)} />
        <DayChip t="DAY 1" p={box(now, T7.day1 + 0.1, T7.day2)} />
        <DayChip t="DAY 2" p={box(now, T7.day2 + 0.1, T7.day3)} />
        <DayChip t="DAY 3" p={box(now, T7.day3 + 0.1)} />
        <Pill x={960} y={1005} t="PHONE LOCKED AWAY" p={box(now, DR + 1.05, T7.first - 0.1)} size={40} />
        <Pill x={960} y={1005} t="24-72 HOURS · NO HIGH-DOPAMINE HITS" p={box(now, T7.first, T7.nothingPush - 0.1)} size={36} />
        <Pill x={960} y={1005} t="NOTHING ON THE PLEASURE SIDE" p={box(now, T7.nothingPush, T7.pack - 0.1)} size={38} />
        <Pill x={960} y={1005} t="DO THE GREMLINS LEAVE?" p={box(now, T7.pack, T7.still - 0.1)} size={40} />
        <Pill x={960} y={1005} t="HEAVY AS LEAD" p={box(now, T7.lead, T7.day1 - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={720} y={1005} t="ENLIGHTENED" p={box(now, T7.enlight, T7.irritable - 0.1)} size={40} strike={now > T7.enlight + 0.6} />
        <Pill x={1200} y={1005} t="CLEAR-HEADED" p={box(now, T7.clear, T7.irritable - 0.1)} size={40} strike={now > T7.clear + 0.6} />
        <Pill x={960} y={1005} t="EVERY 10 MINUTES" p={box(now, T7.every10, T8A.know - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="WITHOUT THE SEESAW…" p={box(now, T8A.know, T8A.caves - 0.1)} size={40} />
        <Pill x={960} y={1005} t="CAVES ON DAY 3 · A RELIEF HIT" p={box(now, T8A.caves, T8A.reinforces - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="THE CYCLE GETS STRONGER" p={box(now, T8A.reinforces, T8A.clinical + 2)} size={40} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const framePortal = gateRect(SAW_KEYS, D7.from, 1920, SAW.frame.x - SAW.frame.w / 2, SAW.frame.y - SAW.frame.h / 2, SAW.frame.w, SAW.frame.h, 12);

export const ACT7_SCENES = [
  mkScene("rd-saw7", a0, D7.from, Saw7),
  crossScene("rd-dive-frame7", D7.from, D7.to, { outer: Saw7, inner: Desk7, portal: framePortal, innerBg: "#fbe3a6" }),
  mkScene("rd-desk7", D7.to, ACT7_END, Desk7),
];

export const ACT7_SFX: SfxCue[] = [
  cue(T7.whatIf, "whoosh-soft"),
  cue(T7.tip + 0.3, "squeak", 0.4),
  cue(T7.grabs, "pop-small"),
  cue(T7.grabs + 0.5, "drip", 0.6),
  cue(T7.game, "pop-small"),
  cue(T7.food, "pop-small"),
  cue(T7.video, "pop-small"),
  cue(T7.emergency, "beep-monitor", 0.35),
  cue(T7.slammed + 0.4, "drip", 0.6),
  cue(T7.dayAfter + 0.2, "drip", 0.6),
  cue(PILE_T0 + 0.4, "boing", 0.5),
  cue(DROP_T0 + 0.4, "pop-small"),
  cue(DROP_T0 + 2 * DROP_STEP + 0.4, "pop"),
  cue(DROP_T0 + 5 * DROP_STEP + 0.4, "boing", 0.5),
  cue(T7.down, "whoosh-soft"),
  cue(T7.pulling + 0.2, "click"),
  cue(T7.lessSens, "pop"),
  cue(T7.look + 1.2, "clank", 0.45),
  cue(T7.noLonger, "pop-small"),
  cue(T7.justPush + 0.6, "drip", 0.6),
  cue(T7.thirty, "clock-tick", 0.6),
  cue(T7.slams + 0.2, "clank", 0.5),
  cue(T7.unbearable, "pop"),
  cue(T7.book + 0.5, "pop-small"),
  cue(T7.fifty, "pop"),
  cue(T7.exam + 0.5, "pop-small"),
  cue(T7.notUnmot + 1.0, "marker"),
  cue(T7.notUnmot + 2.4, "marker"),
  cue(T7.deficit, "power-down", 0.45),
  cue(T7.underwater, "bubbles", 0.5),
  cue(T7.detox, "pop"),
  cue(T7.quit, "pop-small"),
  cue(T7.drawer, "whoosh-soft"),
  cue(D7.from + 0.05, "whoosh"),
  cue(DR + 0.6, "click"),
  cue(DR + 1.05, "clink", 0.6),
  cue(T7.pack + 0.6, "pop-small"),
  cue(T7.no, "pop"),
  cue(T7.lead, "clank", 0.4),
  cue(T7.day1 + 0.2, "whoosh-soft"),
  cue(T7.day2 + 0.1, "click"),
  cue(T7.day3 + 0.1, "click"),
  cue(T7.enlight + 0.6, "marker"),
  cue(T7.clear + 0.6, "marker"),
  cue(T7.irritable, "pop-small"),
  cue(T7.foggy, "pop-small"),
  cue(T7.anxious, "pop-small"),
  cue(T7.exhausted, "pop-small"),
  cue(T7.bored, "pop"),
  cue(FLARE.t, "riser-synth", 0.4),
  cue(FLARE.t + 0.8, "neuron-zap", 0.45),
  cue(T7.goGet - 0.1, "pop"),
];
