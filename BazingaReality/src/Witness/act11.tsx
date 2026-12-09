// Story 17 · ACT 11 = PART 11 ("Now for your yellow light." → "What would you write?") Claude, 2026-12-09.
//  join  Part 10 ends on the street (HOW LOUD ✓ / SPEED ✗ card) → DIVE into that card →
//  A  BOOTH (Part 1's): YOUR FINAL CALL — the beacon card (FLASHING / DARK / NEVER GOT A GOOD LOOK, beacon drawn DARK
//     with "?") + UMBRELLA COLOUR? · the 14.5 s hold: 3 quiet seconds, the hand presses REPLAY, DIVE into the monitor →
//  B  THE MASTER, untouched (same MASTER(t), same four sounds at the same offsets, same tag + timer) → it ends on the
//     after-frame: RED umbrella (Flow s42) · the beacon: DARK THE WHOLE TIME · the yellow circle = the CLOCK (Flow s41) ·
//     both right? keep it · changed? the clock? my questions? a guess? · NO CONTROL GROUP · the host's tray agenda · FIRST
//     vs LAST · clearer while off-screen? surer without another look? · NO NOTIFICATION → DIVE into the umbrella ring →
//  C  NINA'S OFFICE (chapter: The version that survives): Flow s43 · YOU'RE NINA · TO THE CAR'S OWNER / NEIL'S RECORD ·
//     different answers allowed · WHAT WOULD YOU WRITE?
// Story rules: the master is MASTER(t) exactly as in Part 1 (no overlays during it except the same tag + timer); the
// beacon is never shown flashing.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT10_END, STREET10_KEYS, Street10 } from "./act10";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, Nina, O, PAL } from "./lib/cast";
import { T, textW } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BOARD, BTN, BoothWorld, HOST_X, HoverHand, MON, PinnedCard, ReplayButton } from "./lib/sets1";
import { CORK, FLOOR8, NINA8_X, OFLOW, Office, W8 } from "./lib/sets8";
import { AFTER, BAKERY, CAR, M, MASTER, STREET_W, Street, Y, masterT } from "./lib/street";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { HOLDS, at } from "./lib/words";

const a0 = ACT10_END;
export const T11 = {
  yellow: at("Now for your yellow light", a0),
  before: at("Before I show you the film again", a0),
  flashing: at("Was the beacon flashing", a0),
  oneQ: at("one question I deliberately left", a0),
  umbrellaQ: at("What colour was the umbrella", a0),
  red: at("Red umbrella", a0),
  stays: at("The light stays dark", a0),
  yellowCircle: at("bright yellow circle in the scene", a0),
  clock: at("the clock on the bakery wall", a0),
  both: at("If you got both right", a0),
  keep: at("Keep that result", a0),
  silly: at("It would be silly", a0),
  changed: at("If you changed your answer", a0),
  clockMat: at("whether the clock mattered", a0),
  repeated: at("my repeated questions", a0),
  guessed: at("you simply guessed", a0),
  control: at("no control group", a0),
  commentary: at("highly suspicious commentary", a0),
  tray: at("involving a bakery tray", a0),
  compare: at("compare your first answer with your last", a0),
  clearer: at("Did the picture get clearer", a0),
  certain: at("Did you become more certain", a0),
  inside: at("so difficult from the inside", a0),
  notification: at("no little notification", a0),
  twice: at("now that we've played the film twice", a0),
  youNina: at("You're Nina for the next minute", a0),
  owner: at("the owner of the silver car", a0),
  employment: at("Neil's employment record", a0),
  different: at("allowed to give different answers", a0),
  write: at("What would you write", a0),
};
export const ACT11_END = mid("What would you write", "Here's what Nina does", a0);
const HOLD3 = HOLDS[2]; // 14.5 s after "What colour was the umbrella?"
/** The final replay of the master: 3 quiet seconds into the hold. */
export const MASTER2_AT = HOLD3.at + 3.0;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const Y1 = { from: ACT10_END, to: ACT10_END + 0.9 }; // into the HOW LOUD / SPEED card → the booth
const Y2 = { from: MASTER2_AT - 0.75, to: MASTER2_AT }; // into the monitor → the master (lands as it starts)
const Y3 = { from: T11.twice - 0.4, to: T11.twice + 0.5 }; // into the umbrella ring → Nina's office

// ================================================================== A · THE BOOTH (final call)
const BOOTH11_KEYS: readonly CamKey[] = [[Y1.to, 1.0, 960, 540]];
const BoothScreen: React.FC = () => (
  <g>
    <Street s={MASTER(0)} now={0} />
    <rect x={0} y={0} width={1920} height={1080} fill="#1d1d1f" opacity={0.25} stroke="none" />
    <circle cx={960} cy={540} r={120} fill="#ffffff" opacity={0.85} stroke={INK} strokeWidth={4} />
    <path d="M 920 470 L 1030 540 L 920 610 Z" fill={INK} />
  </g>
);

const Booth11: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const call = box(now, T11.before, 1e9);
  const umb = box(now, T11.umbrellaQ, 1e9);
  const hand = ease(now, HOLD3.at + 1.0, HOLD3.at + 1.6);
  const press = ease(now, HOLD3.at + 1.8, HOLD3.at + 2.0) * (1 - ease(now, HOLD3.at + 2.2, HOLD3.at + 2.4));
  return (
    <>
      <SafeShot now={now} keys={BOOTH11_KEYS} worldW={1920} shot="tw-booth11">
        <BoothWorld screen={<BoothScreen />}>
          <ReplayButton x={BTN.x} y={BTN.y} press={press} glow={ease(now, HOLD3.at + 0.5, HOLD3.at + 1.2)} />
          {/* the beacon card (drawn DARK, "?"), then the umbrella card */}
          <PinnedCard x={cx} y={BOARD.y + 30} w={350} h={360} p={call} rot={-1}>
            <path d="M 120 120 Q 175 40 230 120 Z" fill="#b98a3a" {...O} strokeWidth={3} />
            <rect x={105} y={120} width={140} height={26} rx={6} fill="#5b5f6b" stroke={INK} strokeWidth={2.4} />
            <T x={175} y={108} t="?" size={54} c={PAL.navy} />
            {["FLASHING", "DARK", "NO GOOD LOOK"].map((t, i) => (
              <g key={t} opacity={pop(now, T11.flashing + i * 0.9)}>
                <rect x={50} y={186 + i * 56} width={40} height={40} rx={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
                <T x={106} y={218 + i * 56} t={t} size={30} c={PAL.navy} anchor="start" />
              </g>
            ))}
          </PinnedCard>
          <PinnedCard x={cx} y={BOARD.y + 410} w={350} h={170} p={umb} rot={2}>
            <T x={175} y={62} t="THE UMBRELLA:" size={30} c={PAL.navy} />
            <T x={175} y={128} t="WHAT COLOUR?" size={38} c="#c0501a" />
          </PinnedCard>
          <HoverHand x={BTN.x + 30} y={BTN.y - 60 + 20 * press} o={hand} />
          <HostLive now={now} x={HOST_X} y={905} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" opacity={1 - ease(now, HOLD3.at + 0.4, HOLD3.at + 0.9)} />
        </BoothWorld>
      </SafeShot>
      <Pill x={760} y={1000} t="YOUR FINAL CALL" p={box(now, T11.yellow, T11.oneQ)} size={46} fill="#fff8c9" />
      <Pill x={760} y={1000} t="ONE MORE QUESTION" p={box(now, T11.oneQ, HOLD3.at)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== B · THE MASTER (untouched) → the after-frame
const MASTER11_KEYS: readonly CamKey[] = [[Y2.to, 1.0, 960, 540]];
const FLOW_CLOCK = flowMedia(41);
const FLOW_UMBRELLA = flowMedia(42);
const UMB = { x: AFTER.umbrella?.x ?? 705, y: AFTER.umbrella?.y ?? 946 };

const MasterReplay: React.FC<{ readonly now: number }> = ({ now }) => {
  const t = masterT(now, MASTER2_AT);
  const left = Math.max(0, Math.ceil(M.dur - t));
  const after = now > MASTER2_AT + M.dur;
  const fx = (a: number, b: number) => box(now, a, b);
  return (
    <>
      <SafeShot now={now} keys={MASTER11_KEYS} worldW={STREET_W} shot="tw-master11">
        <Street s={MASTER(t)} now={now} />
        {after && (
          <L kind="overlay">
            <g>
              {/* red umbrella */}
              {fx(T11.red - 0.2, Y3.from + 0.3) > 0.01 && (
                <g opacity={Math.min(1, fx(T11.red - 0.2, Y3.from + 0.3) * 1.6)}>
                  <circle cx={UMB.x} cy={UMB.y} r={78} fill="none" stroke={RED} strokeWidth={7} />
                  <rect x={UMB.x + 90} y={UMB.y - 36} width={290} height={72} rx={14} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
                  <T x={UMB.x + 235} y={UMB.y + 14} t="RED UMBRELLA" size={36} c="#c0392b" />
                </g>
              )}
              {/* the beacon: dark the whole time */}
              {fx(T11.stays - 0.1, T11.both) > 0.01 && (
                <g opacity={Math.min(1, fx(T11.stays - 0.1, T11.both) * 1.6)}>
                  <circle cx={BEACON_X} cy={BEACON_Y} r={56} fill="none" stroke="#3b6fd8" strokeWidth={6} />
                  <rect x={BEACON_X - 250} y={BEACON_Y - 200} width={500} height={64} rx={14} fill="#dde8f7" stroke="#3b6fd8" strokeWidth={3} />
                  <T x={BEACON_X} y={BEACON_Y - 156} t="BEACON: DARK THE WHOLE TIME" size={30} c="#2f5bb5" />
                </g>
              )}
              {/* the yellow circle = the clock on the bakery wall */}
              {fx(T11.yellowCircle, T11.both) > 0.01 && (
                <g opacity={Math.min(1, fx(T11.yellowCircle, T11.both) * 1.6)}>
                  <circle cx={BAKERY.clock.x} cy={BAKERY.clock.y} r={BAKERY.clock.r + 22} fill="none" stroke="#e0a000" strokeWidth={7} />
                  <rect x={BAKERY.clock.x + 80} y={BAKERY.clock.y - 150} width={340} height={64} rx={14} fill="#fff8c9" stroke="#e0a000" strokeWidth={3} />
                  <T x={BAKERY.clock.x + 250} y={BAKERY.clock.y - 106} t="THE YELLOW CIRCLE" size={30} c="#8a6400" o={ease(now, T11.yellowCircle, T11.yellowCircle + 0.3)} />
                </g>
              )}
            </g>
          </L>
        )}
        {/* Flow s41 (the clock) and s42 (the umbrella): framed insets in the sky band, after the replay */}
        {after && FLOW_UMBRELLA && now < T11.stays && <MaskedClip now={now} at={T11.red} src={FLOW_UMBRELLA} shape={{ kind: "rect", x: 1450, y: 200, w: 420, h: 236, rx: 10 }} rim="#ffffff" capScale={1.3} p={box(now, T11.red, T11.stays - 0.3)} />}
        {after && FLOW_CLOCK && now > T11.clock - 0.3 && now < T11.keep + 0.4 && <MaskedClip now={now} at={T11.clock} src={FLOW_CLOCK} shape={{ kind: "rect", x: 1450, y: 200, w: 420, h: 236, rx: 10 }} rim="#ffffff" capScale={1.3} p={box(now, T11.clock - 0.2, T11.keep)} />}
        {/* the master's own tag + timer — identical to Part 1 */}
        <rect x={30} y={1010} width={textW("FICTIONAL RECONSTRUCTION", 30) + 30} height={46} rx={10} fill="#1d1d1f" opacity={0.7} stroke="none" />
        <T x={45} y={1043} t="FICTIONAL RECONSTRUCTION" size={30} c="#ffffff" anchor="start" />
        <g opacity={now < MASTER2_AT + M.dur + 0.3 ? 1 : 1 - ease(now, MASTER2_AT + M.dur + 0.3, MASTER2_AT + M.dur + 0.8)}>
          <rect x={1700} y={28} width={180} height={64} rx={14} fill="#1d1d1f" opacity={0.75} stroke="none" />
          <T x={1790} y={74} t={`0:${String(left).padStart(2, "0")}`} size={44} c={left <= 3 ? "#ffb347" : "#ffffff"} />
        </g>
        {/* after the reveals: what a changed answer can and can't tell you */}
        {now > T11.changed - 0.2 && <AfterNotes now={now} />}
        {now > T11.silly - 0.2 && <HostLive now={now} x={1740} y={1000} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T11.control && now < T11.compare ? "surprised" : "happy"} opacity={ease(now, T11.silly - 0.2, T11.silly + 0.3)} />}
      </SafeShot>
      <Pill x={960} y={1000} t="BOTH RIGHT? KEEP THAT RESULT" p={box(now, T11.both, T11.silly)} fill="#eef7ee" />
    </>
  );
};
/** The roof beacon in the after-frame (van front at CAR.rear; cab = front − 175; dome centre at cab + 88, roof + 22). */
const BEACON_X = CAR.rear - 175 + 88;
const BEACON_Y = Y.lane - 340 + 22;

/** Notes in the sky band after the reveals. */
const AfterNotes: React.FC<{ readonly now: number }> = ({ now }) => {
  const reasons = box(now, T11.changed, T11.control - 0.1);
  const control = box(now, T11.control, T11.compare - 0.2);
  const fl = box(now, T11.compare, T11.inside);
  const notif = box(now, T11.notification - 0.1, Y3.from + 0.2);
  return (
    <L kind="overlay">
      <g>
        {reasons > 0.01 &&
          [
            { t: "THE CLOCK?", at: T11.clockMat },
            { t: "MY QUESTIONS?", at: T11.repeated },
            { t: "A GUESS?", at: T11.guessed },
          ].map((r, i) => (
            <g key={r.t} transform={`translate(${430 + i * 380} 110)`} opacity={Math.min(1, reasons * 1.6) * ease(now, r.at - 0.1, r.at + 0.3)}>
              <rect x={-170} y={-38} width={340} height={76} rx={16} fill="#ffffff" {...O} strokeWidth={2.6} />
              <T x={0} y={13} t={r.t} size={36} c={PAL.navy} />
            </g>
          ))}
        {control > 0.01 && (
          <g transform="translate(960 120) rotate(-5)" opacity={Math.min(1, control * 1.6)}>
            <rect x={-260} y={-44} width={520} height={88} rx={12} fill="#fff1d6" stroke="#e0601f" strokeWidth={5} />
            <T x={0} y={16} t="NO CONTROL GROUP" size={48} c="#c0501a" />
          </g>
        )}
        {fl > 0.01 && (
          <g opacity={Math.min(1, fl * 1.6)}>
            {["FIRST ANSWER", "LAST ANSWER"].map((t, i) => (
              <g key={t} transform={`translate(${620 + i * 560} 110)`}>
                <rect x={-220} y={-42} width={440} height={84} rx={16} fill="#ffffff" {...O} strokeWidth={2.6} />
                <T x={0} y={14} t={t} size={38} c={PAL.navy} />
              </g>
            ))}
            <T x={900} y={124} t="vs" size={40} c={GRAPHITE} />
            {now > T11.certain - 0.1 && (
              <g opacity={ease(now, T11.certain - 0.1, T11.certain + 0.3)}>
                <rect x={1440} y={150} width={320} height={60} rx={14} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
                <T x={1600} y={192} t="SURER · NO NEW LOOK" size={28} c="#c0392b" />
              </g>
            )}
          </g>
        )}
        {notif > 0.01 && (
          <g transform="translate(960 120)" opacity={Math.min(1, notif * 1.6)}>
            <rect x={-330} y={-50} width={660} height={100} rx={22} fill="#ffffff" {...O} strokeWidth={3} />
            <circle cx={-270} cy={0} r={26} fill="#ffd166" stroke={INK} strokeWidth={2} />
            <T x={20} y={-8} t="A DETAIL CHANGED ADDRESS" size={32} c={PAL.navy} />
            <T x={20} y={30} t="(no such notification exists)" size={26} c={GRAPHITE} />
            <path d="M -320 40 L 320 -40" stroke={RED} strokeWidth={6} />
          </g>
        )}
      </g>
    </L>
  );
};

// ================================================================== C · NINA'S OFFICE (chapter: The version that survives)
const OFFICE11_KEYS: readonly CamKey[] = [[Y3.to, 1.0, 960, 540]];
const FLOW_NINA_RECORD = flowMedia(43);

const Office11: React.FC<{ readonly now: number }> = ({ now }) => {
  const forms = [
    { t: "TO THE CAR'S OWNER", at: T11.owner, x: 360 },
    { t: "NEIL'S RECORD", at: T11.employment, x: 860 },
  ];
  const headline = box(now, Y3.to - 0.1, T11.owner - 0.3);
  const board = (
    <L kind="overlay">
      <g>
        {/* the board isn't empty on arrival: the beat's headline is pinned in the middle until the first form */}
        {headline > 0.01 && (
          <g transform={`translate(${CORK.x + CORK.w / 2} ${CORK.y + CORK.h / 2}) rotate(-2)`} opacity={Math.min(1, headline * 1.6)}>
            <rect x={-340} y={-100} width={680} height={200} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={-100} r={11} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
            <T x={0} y={-14} t="THE VERSION" size={50} c={PAL.navy} />
            <T x={0} y={54} t="THAT SURVIVES" size={50} c="#7b4fb0" />
          </g>
        )}
        {forms.map((f) => {
          const p = box(now, f.at, 1e9);
          return p > 0.01 ? (
            <g key={f.t} transform={`translate(${f.x} 390) scale(${Math.min(1.04, p)})`} opacity={Math.min(1, p * 1.6)}>
              <rect x={-220} y={-250} width={440} height={500} rx={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
              <T x={0} y={-196} t={f.t} size={30} c={PAL.navy} />
              {[0, 1, 2, 3, 4].map((k) => (
                <path key={k} d={`M -180 ${-120 + k * 70} L 180 ${-120 + k * 70}`} stroke="#d6dde6" strokeWidth={3} />
              ))}
              {now > T11.write - 0.1 && <T x={0} y={190} t="?" size={60} c="#c0501a" o={ease(now, T11.write - 0.1, T11.write + 0.3)} />}
            </g>
          ) : null;
        })}
        {now > T11.different - 0.1 && (
          <g opacity={ease(now, T11.different - 0.1, T11.different + 0.3)}>
            <T x={610} y={400} t="≠" size={90} c="#e0601f" />
          </g>
        )}
      </g>
    </L>
  );
  return (
    <>
      <SafeShot now={now} keys={OFFICE11_KEYS} worldW={W8} shot="tw-office11">
        <Office
          board={board}
          flow={FLOW_NINA_RECORD && now < T11.owner ? <MaskedClip now={now} at={Y3.from} src={FLOW_NINA_RECORD} shape={{ kind: "rect", x: OFLOW.x, y: OFLOW.y, w: OFLOW.w, h: OFLOW.h, rx: 4 }} rim="#5b5f6b" capScale={1.3} p={box(now, Y3.to - 0.1, T11.owner - 0.3)} /> : undefined}
        >
          <Nina x={NINA8_X} y={FLOOR8} scale={1.4} facing={-1} expression="neutral" />
        </Office>
      </SafeShot>
      <Pill x={960} y={1000} t="YOU'RE NINA" p={box(now, T11.youNina, T11.owner)} size={50} fill="#fff8c9" />
      <Pill x={960} y={1000} t="DIFFERENT ANSWERS ARE ALLOWED" p={box(now, T11.different + 0.3, T11.write)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="WHAT WOULD YOU WRITE?" p={box(now, T11.write, 1e9)} fill="#fff1d6" />
    </>
  );
};

// ================================================================== scenes + sound
const cardPortal = gateRect(STREET10_KEYS, Y1.from, STREET_W, 640, 250, 560, 260, 20);
const monPortal = gateRect(BOOTH11_KEYS, Y2.from, 1920, MON.x, MON.y, MON.w, MON.h, 8);
const umbPortal = gateCircle(MASTER11_KEYS, Y3.from, STREET_W, UMB.x, UMB.y, 78);

export const ACT11_SCENES = [
  crossScene("tw-dive-card", Y1.from, Y1.to, { outer: Street10, inner: Booth11, portal: cardPortal }),
  mkScene("tw-booth11", Y1.to, Y2.from, Booth11),
  crossScene("tw-dive-monitor2", Y2.from, Y2.to, { outer: Booth11, inner: MasterReplay, portal: monPortal, flash: null }),
  mkScene("tw-master11", Y2.to, Y3.from, MasterReplay),
  crossScene("tw-dive-umbrella", Y3.from, Y3.to, { outer: MasterReplay, inner: Office11, portal: umbPortal }),
  mkScene("tw-office11", Y3.to, ACT11_END, Office11),
];

const ms = (t: number) => MASTER2_AT + t;
// the master: the same four files at the same offsets as Part 1 (exempt from the variety rule)
export const ACT11_SFX: SfxCue[] = [
  cue(Y1.from + 0.1, "whoosh"),
  cue(T11.before, "pop"),
  cue(T11.flashing, "pop-small"),
  cue(T11.umbrellaQ, "pop"),
  cue(HOLD3.at + 1.9, "click"),
  cue(Y2.from + 0.1, "whoosh-soft"),
  cue(ms(0), "van-rolling"),
  cue(ms(M.impact), "car-bump"),
  cue(ms(M.hubcap1 - 0.05), "hubcap-slap"),
  cue(ms(M.tray), "tray-clatter"),
  cue(T11.red, "pop"),
  cue(T11.stays, "pop-small"),
  cue(T11.clock, "ding", 0.35),
  cue(T11.both, "sparkle-twinkle", 0.5),
  cue(T11.clockMat, "pop-small"),
  cue(T11.repeated, "pop-small"),
  cue(T11.guessed, "pop-small"),
  cue(T11.control, "pop"),
  cue(T11.compare, "swipe"),
  cue(T11.certain, "marker"),
  cue(T11.notification, "notification", 0.6),
  cue(Y3.from + 0.1, "whoosh"),
  cue(T11.youNina, "pop"),
  cue(T11.owner, "pop-small"),
  cue(T11.employment, "pop-small"),
  cue(T11.write, "marker"),
];
