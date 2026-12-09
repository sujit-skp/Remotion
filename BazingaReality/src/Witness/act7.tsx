// Story 17 · ACT 7 = PART 7 ("That number belongs to that particular setup…" → "…where did you imagine that receipt was?")
// Claude, 2026-12-09.
//  join  Part 6 ends in the bookkeeping lab on the 71 % grid → the same frame continues:
//  A  THIS SETUP ONLY · ≠ 71 % OF WHAT WITNESSES SAY · a statement: many ✓ lines + one borrowed detail → STILL COUNTS
//     · borrowing can be reasonable → DIVE into the statement card →
//  B  TRAIN: MY WINDOW (hills) · YOUR WINDOW (Flow s25 clip: the lake) · I BELIEVE YOU · a satellite for every duck ·
//     WHICH WINDOW? · a third window opens on our accident → DIVE into it →
//  C  DEPOT (chapter: Neil gets a turn): Nina + Neil seated at a table (dent photo, two statements, half a sandwich);
//     Flow s26 (Nina), s27 (Neil) · NEIL'S ACCOUNT in green: LUNCH · STAPLE (Flow s28) · RED THING · BRAKED · CLUNK ·
//     PHONE? NO — IN MY POCKET WHEN I GOT OUT (Flow s29: lifting his jacket, no phone in his hands) · the same test:
//     after getting out ✓ / 5 s before the impact ? → A GAP · the staple: lived in ✓ easy to picture ✓ hands ? · the
//     receipt (white paper, about the right size) next to Vic's SHINY rectangle · on the dashboard? · HOLD ON.
// Story rules: no phone in Neil's hand anywhere; the impact is only a sound word (CLUNK), never drawn here.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, BOOKS_KEYS, BooksScene } from "./act6";
import { Pill } from "./lib/actui";
import { cue, mid, Seat } from "./lib/cards";
import { HOST_S, INK, Neil, Nina, O, PAL, PENCIL } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { W6 } from "./lib/sets6";
import { DFLOW, Depot, FLOOR7, NEIL_X7, NINA_X, PANEL, SEAT_S, SHEET7, TABLE, TRAIN_HOST, Train, W7, WIN_THIRD, WIN_YOUR } from "./lib/sets7";
import { Umbrella } from "./lib/street";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT6_END;
export const T7 = {
  setup: at("That number belongs to that particular setup", a0),
  notMean: at("It doesn't mean seventy-one percent", a0),
  accurate: at("a wonderfully accurate description", a0),
  borrowed: at("one borrowed detail", a0),
  reasonable: at("borrowing can be a very reasonable", a0),
  train: at("looking through opposite windows of a train", a0),
  lake: at("there's a lake on your side", a0),
  believe: at("I believe you", a0),
  satellite: at("independent satellite imagery", a0),
  duck: at("you spotted a duck", a0),
  trouble: at("The trouble starts", a0),
  whichWin: at("which window the lake was visible from", a0),
  third: at("Let's open a third window", a0),
  barely: at("somebody we've barely heard from", a0),
  depot: at("At the depot, Neil sits opposite", a0),
  photo: at("She has a photograph of the dent", a0),
  sandwich: at("Neil has half a sandwich", a0),
  union: at("joined a union", a0),
  walk: at("Nina asks him to walk her through", a0),
  lunch: at("He remembers buying lunch", a0),
  stapled: at("stapled the receipt to the bag", a0),
  red: at("seeing something red move", a0),
  braked: at("He braked", a0),
  metal: at("He heard metal hit metal", a0),
  wasHe: at("Was he looking at his phone", a0),
  sayNo: at("He says no", a0),
  pocket: at("it was in his pocket when he got out", a0),
  jacket: at("lift his jacket", a0),
  inclined: at("You might be inclined to believe him", a0),
  test: at("apply the same little test to Neil", a0),
  fiveSec: at("five seconds before the impact", a0),
  relevant: at("It's relevant", a0),
  gap: at("There's still a gap", a0),
  staple: at("the lovely detail about the staple", a0),
  livedIn: at("feel lived in", a0),
  picture: at("something very easy to picture", a0),
  hands: at("the position of his hands", a0),
  shiny: at("Nina asks him about Vic's shiny rectangle", a0),
  pulls: at("Neil pulls the receipt out of the bag", a0),
  white: at("White paper", a0),
  size: at("About the right size", a0),
  dashboard: at("sitting on the dashboard", a0),
  holdOn: at("Hold on", a0),
  imagine: at("where did you imagine that receipt was", a0),
};
export const ACT7_END = mid("imagine that receipt was", "Probably stapled to the bag", a0);
/** Part 8 continues this frame: the freeze, HOLD ON and the receipt panel clear here. */
export const DEPOT_CLEAR = at("Neil said he remembered the staple", a0) - 0.3;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const Q1 = { from: T7.train - 0.4, to: T7.train + 0.5 }; // into the statement card → the train
const Q2 = { from: T7.barely - 0.1, to: T7.barely + 0.8 }; // into the third window → the depot

// ================================================================== A · THIS SETUP ONLY (bookkeeping lab, continued)
const STATE = { x: 440, y: 259, w: 600, h: 330 } as const; // the statement card (centre) over screen A (clear of the viewers)

const Setup: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = box(now, T7.accurate, 1e9);
  return (
    <>
      <BooksScene now={now} />
      <SafeShot now={now} keys={BOOKS_KEYS} worldW={W6} shot="tw-setup">
        {now > T7.setup - 0.1 && (
          <L kind="overlay">
            <g transform="translate(960 300) rotate(-8)" opacity={ease(now, T7.setup - 0.1, T7.setup + 0.3)}>
              <rect x={-210} y={-40} width={420} height={80} rx={12} fill="#fff1d6" stroke="#e0601f" strokeWidth={5} />
              <T x={0} y={15} t="THIS SETUP ONLY" size={42} c="#c0501a" />
            </g>
          </L>
        )}
        {card > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${STATE.x} ${STATE.y}) scale(${Math.min(1.04, card)})`} opacity={Math.min(1, card * 1.6)}>
              <rect x={-STATE.w / 2} y={-STATE.h / 2} width={STATE.w} height={STATE.h} rx={16} fill="#fffdf6" {...O} strokeWidth={3} />
              <T x={0} y={-STATE.h / 2 + 46} t="A STATEMENT" size={32} c={PAL.navy} />
              {[0, 1, 2, 3, 4].map((k) => {
                const bad = k === 3;
                const show = bad ? ease(now, T7.borrowed, T7.borrowed + 0.3) : ease(now, T7.accurate + 0.2 + k * 0.25, T7.accurate + 0.5 + k * 0.25);
                return (
                  <g key={k} opacity={show}>
                    <path d={`M ${-STATE.w / 2 + 40} ${-80 + k * 50} L ${STATE.w / 2 - 110} ${-80 + k * 50}`} stroke={bad ? RED : "#9aa3ad"} strokeWidth={6} strokeLinecap="round" />
                    <T x={STATE.w / 2 - 60} y={-68 + k * 50} t={bad ? "✗" : "✓"} size={36} c={bad ? RED : "#3b6fd8"} />
                  </g>
                );
              })}
              {now > T7.borrowed + 0.2 && <T x={0} y={STATE.h / 2 - 22} t="ONE BORROWED DETAIL → COUNTS" size={28} c="#c0392b" o={ease(now, T7.borrowed + 0.2, T7.borrowed + 0.5)} />}
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="≠ 71 % OF WHAT WITNESSES SAY" p={box(now, T7.notMean + 0.2, T7.accurate)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="BORROWING CAN BE REASONABLE" p={box(now, T7.reasonable, Q1.from)} fill="#eef7ee" />
    </>
  );
};

// ================================================================== B · THE TRAIN
const TRAIN_KEYS: readonly CamKey[] = [[Q1.to, 1.0, 960, 540]];
const FLOW_LAKE = flowMedia(25);
const MiniStreet: React.FC = () => (
  <g>
    <rect x={WIN_THIRD.x} y={WIN_THIRD.y} width={WIN_THIRD.w} height={WIN_THIRD.h * 0.55} fill="#8fd0f2" stroke="none" />
    <rect x={WIN_THIRD.x} y={WIN_THIRD.y + WIN_THIRD.h * 0.55} width={WIN_THIRD.w} height={WIN_THIRD.h * 0.45} fill="#8c919c" stroke="none" />
    <rect x={WIN_THIRD.x + 40} y={WIN_THIRD.y + 110} width={140} height={70} rx={8} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
    <rect x={WIN_THIRD.x + 182} y={WIN_THIRD.y + 128} width={90} height={52} rx={10} fill="#c7ccd4" stroke={INK} strokeWidth={2} />
    <T x={WIN_THIRD.x + WIN_THIRD.w / 2} y={WIN_THIRD.y + 60} t="OUR ACCIDENT" size={30} c={PAL.navy} />
  </g>
);

const TrainScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const lakeHide = Math.min(T7.third - 0.2, Q1.to + 6.3); // the clip (7.83 s from Q1.from) fades out before its last frame; hills under it
  const sat = box(now, T7.satellite, T7.trouble);
  return (
    <>
      <SafeShot now={now} keys={TRAIN_KEYS} worldW={W7} shot="tw-train">
        <Train
          your={FLOW_LAKE && now < lakeHide + 0.4 ? <MaskedClip now={now} at={Q1.from} src={FLOW_LAKE} shape={{ kind: "rect", x: WIN_YOUR.x + WIN_YOUR.w / 2, y: WIN_YOUR.y + WIN_YOUR.h / 2, w: WIN_YOUR.w, h: WIN_YOUR.h, rx: 26 }} rim="#d6d9de" capScale={1.3} captionAt="above" p={box(now, Q1.from, lakeHide)} /> : undefined}
          third={<MiniStreet />}
          thirdP={pop(now, T7.third + 0.2)}
        >
          {now > T7.believe - 0.1 && now < T7.trouble && (
            <g transform={`translate(${WIN_YOUR.x + WIN_YOUR.w / 2} ${WIN_YOUR.y + 60}) rotate(-6)`} opacity={ease(now, T7.believe - 0.1, T7.believe + 0.3) * (1 - ease(now, T7.trouble - 0.3, T7.trouble))}>
              <rect x={-170} y={-36} width={340} height={72} rx={12} fill="#eef7ee" stroke="#3f8f4f" strokeWidth={4} />
              <T x={0} y={14} t="I BELIEVE YOU ✓" size={36} c="#2f6f3f" />
            </g>
          )}
          {sat > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${960 + 300 * (1 - Math.min(1, sat))} 130) rotate(-12)`} opacity={Math.min(1, sat * 1.6)}>
                <rect x={-34} y={-24} width={68} height={48} rx={8} fill="#c9ccd2" {...O} strokeWidth={2.4} />
                <rect x={-120} y={-14} width={74} height={28} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
                <rect x={46} y={-14} width={74} height={28} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
                <circle cx={0} cy={34} r={8} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
              </g>
            </L>
          )}
          {now > T7.whichWin - 0.1 && now < T7.third + 0.2 && (
            <g opacity={ease(now, T7.whichWin - 0.1, T7.whichWin + 0.3) * (1 - ease(now, T7.third - 0.2, T7.third + 0.2))}>
              <T x={960} y={300} t="WHICH" size={48} c="#c0501a" />
              <T x={960} y={360} t="WINDOW?" size={48} c="#c0501a" />
            </g>
          )}
          <HostLive now={now} x={TRAIN_HOST.x} y={TRAIN_HOST.y} scale={HOST_S} facing={1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" />
        </Train>
      </SafeShot>
      <Pill x={960} y={1000} t="A LAKE ON YOUR SIDE" p={box(now, T7.lake, T7.believe)} fill="#d7eef0" />
      <Pill x={960} y={1000} t="A SATELLITE FOR EVERY DUCK?" p={box(now, T7.satellite + 0.3, T7.trouble)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="A THIRD WINDOW" p={box(now, T7.third + 0.2, Q2.from)} fill="#eef7ee" />
    </>
  );
};

// ================================================================== C · THE DEPOT (chapter: Neil gets a turn)
export const DEPOT_KEYS: readonly CamKey[] = [[Q2.to, 1.0, 960, 540]];
const FLOW_NINA = flowMedia(26);
const FLOW_NEIL = flowMedia(27);
const FLOW_STAPLE = flowMedia(28);
const FLOW_JACKET = flowMedia(29);
const PANELS7 = [
  { t: "LUNCH", at: T7.lunch },
  { t: "STAPLE", at: T7.stapled },
  { t: "RED THING", at: T7.red },
  { t: "BRAKED", at: T7.braked },
  { t: "CLUNK", at: T7.metal },
] as const;

/** A long, thin till receipt hanging from his hands (torn zigzag end, printed lines below the hands) — never phone-shaped. */
const Receipt: React.FC = () => (
  <g>
    <path d="M -16 -30 L -16 74 L -11 80 L -5 74 L 0 80 L 5 74 L 11 80 L 16 74 L 16 -30 Z" fill="#fffef6" stroke={INK} strokeWidth={2} />
    <path d="M -10 24 L 10 24 M -10 34 L 6 34 M -10 44 L 10 44 M -10 54 L 4 54 M -10 64 L 10 64" stroke="#8a919b" strokeWidth={2.4} />
  </g>
);
const Bag: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -40 0 L -34 -80 L 34 -80 L 40 0 Z" fill="#d8b27e" {...O} strokeWidth={2.4} />
    <path d="M -34 -80 L -26 -96 L 26 -96 L 34 -80" fill="#c99a62" stroke={INK} strokeWidth={2} />
  </g>
);

export const DepotScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const sheetP = pop(now, T7.lunch - 0.5); // with its first item (no empty panel)
  const panelsO = 1 - ease(now, T7.wasHe - 0.2, T7.wasHe + 0.2);
  const phoneO = box(now, T7.wasHe, T7.test - 0.2);
  const testO = box(now, T7.test, T7.staple - 0.2);
  const stapleO = box(now, T7.staple, T7.shiny - 0.2);
  const shinyO = box(now, T7.shiny, DEPOT_CLEAR);
  const holdNeil = now > T7.pulls;
  const freeze = ease(now, T7.holdOn, T7.holdOn + 0.3) * (1 - ease(now, DEPOT_CLEAR, DEPOT_CLEAR + 0.35));
  // Flow frame: Nina (s26) → Neil (s27) → the jacket (s29)
  let flow: React.ReactNode = null;
  const fr = { kind: "rect" as const, x: DFLOW.x, y: DFLOW.y, w: DFLOW.w, h: DFLOW.h, rx: 4 };
  if (FLOW_NINA && now < T7.sandwich) flow = <MaskedClip now={now} at={T7.photo} src={FLOW_NINA} shape={fr} rim="#b07d56" capScale={1.3} p={box(now, Q2.to - 0.1, T7.sandwich - 0.25)} />;
  else if (FLOW_NEIL && now < T7.walk + 0.6) flow = <MaskedClip now={now} at={T7.sandwich} src={FLOW_NEIL} shape={fr} rim="#b07d56" capScale={1.3} p={box(now, T7.sandwich - 0.2, T7.walk + 0.3)} />;
  else if (FLOW_JACKET && now > T7.jacket - 0.3 && now < T7.inclined + 0.4) flow = <MaskedClip now={now} at={T7.jacket} src={FLOW_JACKET} shape={fr} rim="#b07d56" capScale={1.3} p={box(now, T7.jacket - 0.2, T7.inclined)} />;
  const table = (
    <g>
      {/* the dent photo + two statements on Nina's side; half a sandwich on Neil's */}
      <g opacity={ease(now, T7.photo - 0.1, T7.photo + 0.3)}>
        <rect x={TABLE.x + 70} y={TABLE.top - 46} width={84} height={58} rx={4} fill="#ffffff" stroke={INK} strokeWidth={2} transform={`rotate(-8 ${TABLE.x + 112} ${TABLE.top - 18})`} />
        <rect x={TABLE.x + 80} y={TABLE.top - 38} width={64} height={40} fill="#c7ccd4" stroke="none" transform={`rotate(-8 ${TABLE.x + 112} ${TABLE.top - 18})`} />
        <rect x={TABLE.x + 170} y={TABLE.top - 10} width={70} height={10} rx={2} fill="#dbe8fb" stroke={INK} strokeWidth={1.6} />
        <rect x={TABLE.x + 250} y={TABLE.top - 10} width={70} height={10} rx={2} fill="#fde2d6" stroke={INK} strokeWidth={1.6} />
      </g>
      <g opacity={ease(now, T7.sandwich - 0.1, T7.sandwich + 0.3)}>
        <path d={`M ${TABLE.x + 380} ${TABLE.top} L ${TABLE.x + 420} ${TABLE.top - 30} L ${TABLE.x + 450} ${TABLE.top} Z`} fill="#f1d9a8" stroke="#b98a3a" strokeWidth={3} />
      </g>
      {now > T7.stapled - 0.1 && !holdNeil && <Bag x={TABLE.x + 470} y={TABLE.top} s={0.8} />}
      {freeze > 0.01 && (
        <g opacity={freeze}>
          <circle cx={TABLE.x + 470} cy={TABLE.top - 120} r={46} fill="#ffffff" stroke="#e0601f" strokeWidth={5} />
          <T x={TABLE.x + 470} y={TABLE.top - 96} t="?" size={66} c="#e0601f" />
        </g>
      )}
    </g>
  );
  const sheet = (
    <g>
      {/* the account panels */}
      <g opacity={panelsO}>
        {PANELS7.map((p, i) => {
          const r = PANEL(i);
          const k = box(now, p.at, 1e9);
          if (k <= 0.01) return null;
          return (
            <g key={p.t} opacity={Math.min(1, k * 1.6)}>
              <rect x={r.x} y={r.y} width={r.w} height={r.h} rx={12} fill="#ffffff" stroke={PENCIL.neil} strokeWidth={3} />
              {i === 0 && <Bag x={r.x + r.w / 2} y={r.y + 150} s={1.1} />}
              {i === 1 && FLOW_STAPLE && <MaskedClip now={now} at={p.at} src={FLOW_STAPLE} shape={{ kind: "rect", x: r.x + r.w / 2, y: r.y + 92, w: r.w - 24, h: 140, rx: 8 }} rim="#ffffff" caption={false} />}
              {i === 2 && <Umbrella x={r.x + r.w / 2} y={r.y + 110} rot={-30} />}
              {i === 3 && (
                <g transform={`translate(${r.x + r.w / 2} ${r.y + 110})`}>
                  <circle r={46} fill="#2b2d33" stroke={INK} strokeWidth={2} />
                  <circle r={20} fill="#c9ccd2" stroke={INK} strokeWidth={2} />
                  <path d="M -90 -30 L -60 -30 M -96 0 L -60 0 M -90 30 L -60 30" stroke={INK} strokeWidth={4} strokeLinecap="round" />
                </g>
              )}
              {i === 4 && <T x={r.x + r.w / 2} y={r.y + 124} t="CLUNK!" size={50} c={RED} />}
              <T x={r.x + r.w / 2} y={r.y + r.h - 20} t={p.t} size={30} c={PENCIL.neil} />
            </g>
          );
        })}
        {now > T7.stapled + 0.6 && <T x={PANEL(1).x + PANEL(1).w / 2} y={PANEL(1).y + 186} t="Illustration · AI image" size={18} c={GRAPHITE} o={ease(now, T7.stapled + 0.6, T7.stapled + 0.9)} />}
      </g>
      {/* phone? no — in my pocket when I got out */}
      {phoneO > 0.01 && (
        <g opacity={Math.min(1, phoneO * 1.6)}>
          <T x={SHEET7.x + 60} y={SHEET7.y + 150} t="PHONE?" size={46} c={PAL.navy} anchor="start" />
          <T x={SHEET7.x + 60} y={SHEET7.y + 230} t="“No.”" size={44} c={PENCIL.neil} anchor="start" hand o={ease(now, T7.sayNo, T7.sayNo + 0.3)} />
          <T x={SHEET7.x + 60} y={SHEET7.y + 300} t="“It was in my pocket when I got out.”" size={40} c={PENCIL.neil} anchor="start" hand o={ease(now, T7.pocket, T7.pocket + 0.4)} />
          <T x={SHEET7.x + 60} y={SHEET7.y + 360} t="“I had to lift my jacket to get at it.”" size={40} c={PENCIL.neil} anchor="start" hand o={ease(now, T7.jacket, T7.jacket + 0.4)} />
        </g>
      )}
      {/* the same little test */}
      {testO > 0.01 && (
        <g opacity={Math.min(1, testO * 1.6)}>
          <path d={`M ${SHEET7.x + 80} ${SHEET7.y + 220} L ${SHEET7.x + SHEET7.w - 80} ${SHEET7.y + 220}`} stroke={INK} strokeWidth={4} />
          <circle cx={SHEET7.x + 330} cy={SHEET7.y + 220} r={14} fill={RED} stroke={INK} strokeWidth={2} />
          <T x={SHEET7.x + 330} y={SHEET7.y + 170} t="5 S BEFORE IMPACT" size={30} c={PAL.navy} />
          <T x={SHEET7.x + 330} y={SHEET7.y + 300} t="?" size={70} c={RED} o={ease(now, T7.fiveSec, T7.fiveSec + 0.3)} />
          <circle cx={SHEET7.x + 870} cy={SHEET7.y + 220} r={14} fill={PENCIL.neil} stroke={INK} strokeWidth={2} />
          <T x={SHEET7.x + 870} y={SHEET7.y + 170} t="AFTER GETTING OUT" size={30} c={PAL.navy} />
          <T x={SHEET7.x + 870} y={SHEET7.y + 290} t="POCKET ✓" size={40} c={PENCIL.neil} />
          {now > T7.gap - 0.1 && (
            <g opacity={ease(now, T7.gap - 0.1, T7.gap + 0.3)}>
              <path d={`M ${SHEET7.x + 360} ${SHEET7.y + 330} Q ${SHEET7.x + 600} ${SHEET7.y + 390} ${SHEET7.x + 840} ${SHEET7.y + 330}`} fill="none" stroke="#e0601f" strokeWidth={5} strokeDasharray="12 9" />
              <T x={SHEET7.x + 600} y={SHEET7.y + 360} t="A GAP" size={36} c="#c0501a" />
            </g>
          )}
        </g>
      )}
      {/* the staple: lived in, easy to picture — hands? */}
      {stapleO > 0.01 && (
        <g opacity={Math.min(1, stapleO * 1.6)}>
          <path d={`M ${SHEET7.x + 160} ${SHEET7.y + 250} L ${SHEET7.x + 160} ${SHEET7.y + 190} L ${SHEET7.x + 300} ${SHEET7.y + 190} L ${SHEET7.x + 300} ${SHEET7.y + 250}`} fill="none" stroke="#6b6f78" strokeWidth={14} strokeLinejoin="round" />
          {[
            { t: "FEELS LIVED IN ✓", at: T7.livedIn, c: "#2f6f3f" },
            { t: "EASY TO PICTURE ✓", at: T7.picture, c: "#2f6f3f" },
            { t: "HIS HANDS? ?", at: T7.hands, c: "#c0392b" },
          ].map((r, i) =>
            now > r.at - 0.1 ? <T key={r.t} x={SHEET7.x + 420} y={SHEET7.y + 170 + i * 80} t={r.t} size={42} c={r.c} anchor="start" o={ease(now, r.at - 0.1, r.at + 0.3)} /> : null,
          )}
        </g>
      )}
      {/* the receipt vs Vic's shiny rectangle */}
      {shinyO > 0.01 && (
        <g opacity={Math.min(1, shinyO * 1.6)}>
          <rect x={SHEET7.x + 140} y={SHEET7.y + 130} width={220} height={150} rx={12} fill="#e9ecef" stroke={INK} strokeWidth={2} />
          <path d={`M ${SHEET7.x + 160} ${SHEET7.y + 150} L ${SHEET7.x + 220} ${SHEET7.y + 200}`} stroke="#ffffff" strokeWidth={10} />
          <T x={SHEET7.x + 250} y={SHEET7.y + 320} t="VIC: “SHINY”" size={32} c="#2f5bb5" />
          {now > T7.white - 0.1 && (
            <g opacity={ease(now, T7.white - 0.1, T7.white + 0.3)}>
              <rect x={SHEET7.x + 500} y={SHEET7.y + 120} width={130} height={180} rx={4} fill="#ffffff" stroke={INK} strokeWidth={2} />
              {[0, 1, 2, 3].map((k) => (
                <path key={k} d={`M ${SHEET7.x + 520} ${SHEET7.y + 150 + k * 32} L ${SHEET7.x + 610} ${SHEET7.y + 150 + k * 32}`} stroke="#9aa3ad" strokeWidth={4} />
              ))}
              <T x={SHEET7.x + 565} y={SHEET7.y + 340} t="RECEIPT" size={32} c={PENCIL.neil} />
            </g>
          )}
          {now > T7.size - 0.1 && <T x={SHEET7.x + 400} y={SHEET7.y + 225} t="≈" size={70} c={PAL.navy} o={ease(now, T7.size - 0.1, T7.size + 0.3)} />}
          {now > T7.dashboard - 0.1 && (
            <g opacity={ease(now, T7.dashboard - 0.1, T7.dashboard + 0.3)}>
              <path d={`M ${SHEET7.x + 760} ${SHEET7.y + 300} Q ${SHEET7.x + 900} ${SHEET7.y + 200} ${SHEET7.x + 1120} ${SHEET7.y + 230} L ${SHEET7.x + 1120} ${SHEET7.y + 300} Z`} fill="#3d405b" stroke={INK} strokeWidth={2} />
              <rect x={SHEET7.x + 900} y={SHEET7.y + 196} width={60} height={34} rx={2} fill="#ffffff" stroke={INK} strokeWidth={2} transform={`rotate(-10 ${SHEET7.x + 930} ${SHEET7.y + 213})`} />
              <T x={SHEET7.x + 940} y={SHEET7.y + 350} t="ON THE DASHBOARD?" size={32} c={PAL.navy} />
            </g>
          )}
        </g>
      )}
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={DEPOT_KEYS} worldW={W7} shot="tw-depot">
        <Depot sheetP={sheetP} flow={flow} table={table} sheet={sheet}>
          <Seat x={NINA_X} s={SEAT_S} facing={1} c="#4a4e69" feet={FLOOR7} />
          <Seat x={NEIL_X7} s={SEAT_S} facing={-1} c="#4a4e69" feet={FLOOR7} />
          <Nina x={NINA_X} y={FLOOR7} scale={SEAT_S} sitting facing={1} expression={now > T7.inclined ? "neutral" : "worried"} />
          <Neil x={NEIL_X7} y={FLOOR7} scale={SEAT_S} sitting facing={-1} expression={now > T7.union && now < T7.walk ? "worried" : now > T7.holdOn ? "shock" : "neutral"} hold={holdNeil ? <Receipt /> : undefined} holdSpan={20} />
        </Depot>
        {freeze > 0.01 && <rect x={-100} y={-100} width={W7 + 200} height={1300} fill="#8a8f99" opacity={0.22 * freeze} stroke="none" />}
      </SafeShot>
      <Pill x={960} y={1000} t="NEIL GETS A TURN" p={box(now, Q2.to, T7.photo)} size={46} fill="#eef7ee" c={PENCIL.neil} />
      <Pill x={960} y={1000} t="NINA · HIS SUPERVISOR" p={box(now, T7.photo + 0.3, T7.sandwich)} fill="#e9def5" />
      <Pill x={960} y={1000} t="HALF A SANDWICH" p={box(now, T7.sandwich + 0.3, T7.walk)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="YOU MIGHT BELIEVE HIM" p={box(now, T7.inclined + 0.2, T7.test)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="RELEVANT — STILL A GAP" p={box(now, T7.relevant, T7.staple)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="WHITE PAPER · ABOUT THE RIGHT SIZE" p={box(now, T7.size + 0.3, T7.dashboard)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="HOLD ON" p={box(now, T7.holdOn, DEPOT_CLEAR)} size={50} fill="#d7eef0" />
    </>
  );
};

// ================================================================== scenes + sound
const statePortal = gateRect(BOOKS_KEYS, Q1.from, W6, STATE.x - STATE.w / 2, STATE.y - STATE.h / 2, STATE.w, STATE.h, 16);
const thirdPortal = gateRect(TRAIN_KEYS, Q2.from, W7, WIN_THIRD.x, WIN_THIRD.y, WIN_THIRD.w, WIN_THIRD.h, 20);

export const ACT7_SCENES = [
  mkScene("tw-setup", ACT6_END, Q1.from, Setup),
  crossScene("tw-dive-statement", Q1.from, Q1.to, { outer: Setup, inner: TrainScene, portal: statePortal }),
  mkScene("tw-train", Q1.to, Q2.from, TrainScene),
  crossScene("tw-dive-third", Q2.from, Q2.to, { outer: TrainScene, inner: DepotScene, portal: thirdPortal }),
  mkScene("tw-depot", Q2.to, ACT7_END, DepotScene),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT7_SFX: SfxCue[] = [
  cue(T7.setup, "pop"),
  cue(T7.notMean + 0.2, "swipe"),
  cue(T7.accurate + 0.2, "marker"),
  cue(T7.borrowed, "pop-small"),
  cue(Q1.from + 0.1, "whoosh"),
  cue(T7.lake, "sparkle-twinkle", 0.5),
  cue(T7.believe, "ding", 0.35),
  cue(T7.satellite, "swipe"),
  cue(T7.duck, "pop-small"),
  cue(T7.whichWin, "pop"),
  cue(T7.third + 0.2, "pop"),
  cue(Q2.from + 0.1, "whoosh"),
  cue(T7.photo, "click"),
  cue(T7.sandwich, "pop-small"),
  cue(T7.walk + 0.3, "swipe"),
  cue(T7.lunch, "pop-small"),
  cue(T7.stapled, "click"),
  cue(T7.red, "pop"),
  cue(T7.braked, "swipe"),
  cue(T7.metal, "clank", 0.5),
  cue(T7.wasHe, "pop"),
  cue(T7.pocket, "marker"),
  cue(T7.jacket, "click"),
  cue(T7.test, "whoosh-soft"),
  cue(T7.fiveSec, "pop-small"),
  cue(T7.gap, "marker"),
  cue(T7.staple, "click"),
  cue(T7.livedIn, "pop-small"),
  cue(T7.picture, "pop-small"),
  cue(T7.hands, "pop"),
  cue(T7.shiny, "swipe"),
  cue(T7.white, "pop-small"),
  cue(T7.dashboard, "click"),
  cue(T7.holdOn, "power-down"),
];
