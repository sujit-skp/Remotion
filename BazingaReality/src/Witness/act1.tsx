// Story 17 · ACT 1 = PART 1 "You have one look" + the start of "The first ninety seconds"
// ("A driver could lose his job…" → "…Come down when you can.").  Claude, 2026-12-09 (Story 16 pattern).
//  A  BOOTH (one frame: monitor + desk + REPLAY button + cork board; host right of the desk): close on a hand hovering
//     over REPLAY → pull back · A DRIVER'S JOB · zoom on the monitor: 2 STRANGERS ringed (Bea in the window, Vic at the
//     stop) · THIS WINDOW · SAME ACCIDENT · PERFECT VIEW · 11 SECONDS → hop out: STATEMENT card on the board ("sign?") →
//     "Ready?": the hand pulls the REPLAY button away (ONE LOOK) → DIVE into the monitor →
//  B  THE MASTER (11 s, silent hold in the voice track): the untouched street accident, "Fictional reconstruction" chip
//     under the evidence, a countdown. Frozen on its last frame for "That's it…" → PULL BACK out of the monitor →
//  C  BOOTH board: MY DETAIL card · SAY IT OUT LOUD · CONFIDENCE __/10 dial → the beacon QUESTION card (beacon drawn
//     dark with a "?": never shown flashing) · YES / NO / COULDN'T SAY → sealed in an envelope OPEN LATER · EASY? →
//     hop to the monitor + DIVE →
//  D  STREET AFTER: Bea out of the bakery door (BEA) · pan: Vic puts down his shopping and runs (VIC) · HELPFUL ×2 ·
//     tangle of brown + blue pencil between them, "?" · A NOISE? · three versions → MOST CONVINCING → TRUST LAST →
//     DIVE through the bakery window →
//  E  BEA'S ACCOUNT (brown pencil on cream): eye level behind the bread · ONE CONCERN: Dad on the stepladder, the
//     optimist's shelf · thump · Dad jumps · down comes the tray → DIVE through the window → the pavement: Neil's dance
//     (2 steps to the dent, hands on head, 2 steps away; cab = blank paper) · NOBODY HURT · Bea checks · RUTH'S CAR
//     (pharmacy) · phone → VOICE MESSAGE card, transcript on its words.  Part 2 starts with Vic's account (blue).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { Bea, CAST_S, Dad, HOST_S, INK, Neil, O, PAL, PENCIL, Vic } from "./lib/cast";
import { DayChip, T, textW } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Phone } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { AccountFrame, BEA, BEA_W, BOARD, BOOTH_W, BTN, BeaWorld, BoothWorld, HOST_X, HoverHand, Ladder, MON, PinnedCard, ReplayButton, Tray } from "./lib/sets1";
import { AFTER, BAKERY, M, MASTER, PEOPLE_S, PHARM, STOP, STREET_W, ShoppingBag, Street, Van, Y, STREET_SIGNS, masterT, streetNeon } from "./lib/street";
import { NeonGroup } from "./lib/neon";
import { crossScene, gateRect } from "./lib/travel";
import { MaskedClip } from "./lib/clip";
import { FLOW, flowMedia } from "./lib/flow";
import { CamKey, SafeShot, screenPos, walk } from "./lib/view";
import { HOLDS, at, endOf } from "./lib/words";

export const T1 = {
  driver: at("A driver could lose"),
  job: at("lose his job"),
  strangers: at("two strangers"),
  window: at("through this window"),
  same: at("the same accident"),
  perfect: at("a perfect view"),
  eleven: at("eleven seconds"),
  sign: at("Would you sign"),
  ready: at("Ready"),
  readyEnd: endOf("Ready"),
  thats: at("That's it"),
  tell: at("You can already tell"),
  before: at("Before anybody else"),
  defend: at("willing to defend"),
  loud: at("Say it out loud"),
  score: at("confidence score"),
  specific: at("Now a very specific question"),
  yellow: at("yellow light on top"),
  flashing: at("flashing before the impact"),
  yes: at("Yes no or"),
  keep: at("Keep that answer"),
  easy: at("ridiculously easy"),
  inside: at("Inside the bakery"),
  door: at("on her way to the door"),
  across: at("Across the street"),
  shopping: at("put down his shopping"),
  running: at("running toward the van"),
  helpful: at("extremely helpful"),
  between: at("Between them"),
  difficult: at("surprisingly difficult"),
  noise: at("you heard a noise"),
  where: at("where it came from"),
  convincing: at("most convincing version"),
  trust: at("you should trust"),
  concern: at("exactly one concern"),
  dad: at("Her dad is on a stepladder"),
  optimist: at("installed by an optimist"),
  thump: at("She hears a thump"),
  jumps: at("Her dad jumps"),
  down: at("Down comes the tray"),
  pavement: at("By the time she reaches"),
  opened: at("opened his door"),
  dance: at("universal dance"),
  toward: at("Two steps toward the dent"),
  hands: at("Hands on head"),
  away: at("Two steps away"),
  reconsider: at("might reconsider"),
  nobody: at("Nobody appears hurt"),
  checks: at("checks anyway"),
  silver: at("the silver car belongs"),
  pharmacy: at("runs the pharmacy"),
  phone: at("pulls out her phone"),
  message: at("voice message"),
  q1: at("Ruth somebody's bumped"),
  q2: at("Blue delivery van"),
  q3: at("I saw it coming"),
  q4: at("almighty crash"),
  q5: at("Come down when you can"),
};
export const ACT1_END = mid("Come down when you can", "Over at the bus stop");

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows + the master
const HOLD = HOLDS[0];
/** Film time when the 11-second master starts (inside the silent hold after "Ready?"). */
export const MASTER_AT = HOLD.at + 0.35;
const D1 = { from: T1.ready + 0.05, to: MASTER_AT };
const P1 = { from: mid("what happened", "Before anybody else") - 0.35, to: mid("what happened", "Before anybody else") + 0.75 };
const D2 = { from: T1.inside - 0.15, to: T1.inside + 0.85 };
const D3 = { from: mid("you should trust", "has exactly one concern") - 0.45, to: mid("you should trust", "has exactly one concern") + 0.55 };
const D4 = { from: T1.pavement - 0.45, to: T1.pavement + 0.55 };

// ================================================================== A + C · BOOTH
// monitor close-up: the whole bezel inside the frame, the REPLAY hand/button and the host outside it (no edge slivers)
const MON_ZX = 830;
const MON_ZY = 320;
const BOOTH_KEYS: readonly CamKey[] = [
  [0, 1.9, 380, 640],
  [T1.driver + 0.5, 1.9, 380, 640],
  [T1.job + 0.4, 1.0, 960, 540],
  [T1.same - 0.3, 1.0, 960, 540],
  [T1.same + 0.4, 1.62, MON_ZX, MON_ZY],
  [T1.sign - 0.4, 1.62, MON_ZX, MON_ZY],
  [T1.sign + 0.3, 1.0, 960, 540],
  [D1.from, 1.0, 960, 540],
];
const BOARD_KEYS: readonly CamKey[] = [
  [P1.from, 1.62, MON_ZX, MON_ZY],
  [P1.to, 1.62, MON_ZX, MON_ZY],
  [P1.to + 0.6, 1.0, 960, 540],
  [T1.defend - 0.1, 1.25, 1232, 500],
  [D2.from - 0.9, 1.25, 1232, 500],
  [D2.from - 0.2, 1.0, 960, 540],
  [D2.from, 1.0, 960, 540],
];

/** The street drawn in the monitor (master time t) + rings/labels in street coordinates. */
const MonitorScreen: React.FC<{ readonly now: number; readonly t: number; readonly rings?: boolean }> = ({ now, t, rings }) => {
  const s = MASTER(t);
  const ring = (cx: number, cy: number, r: number, t0: number, c: string) =>
    now > t0 ? <circle cx={cx} cy={cy} r={r} fill="none" stroke={c} strokeWidth={10} strokeDasharray={`${2 * Math.PI * r * ease(now, t0, t0 + 0.5)} 9999`} /> : null;
  return (
    <g>
      <Street s={s} now={MASTER_AT + t} o={{}} />
      {rings && now < D1.from && (
        <g opacity={1 - ease(now, T1.sign - 0.4, T1.sign)}>
          {ring(BAKERY.win.x + 250, BAKERY.win.y + 120, 120, T1.strangers + 0.2, PENCIL.bea)}
          {ring(STOP.vic, Y.pave - 150, 150, T1.strangers + 0.5, PENCIL.vic)}
          {now > T1.window && <rect x={BAKERY.win.x - 14} y={BAKERY.win.y - 14} width={BAKERY.win.w + 28} height={BAKERY.win.h + 28} rx={12} fill="none" stroke="#ffd23f" strokeWidth={14} opacity={ease(now, T1.window, T1.window + 0.3)} />}
        </g>
      )}
      <rect x={30} y={1010} width={textW("FICTIONAL RECONSTRUCTION", 30) + 30} height={46} rx={10} fill="#1d1d1f" opacity={0.7} stroke="none" />
      <T x={45} y={1043} t="FICTIONAL RECONSTRUCTION" size={30} c="#ffffff" anchor="start" />
    </g>
  );
};

/** A 16:9 photo frame on the cork board (Flow stills/clips). */
// MaskedClip rect x/y are the CENTRE of the frame
const BOARD_PHOTO = { kind: "rect" as const, x: BOARD.x + BOARD.w / 2, y: BOARD.y + 150 + ((BOARD.w - 40) * 9) / 32, w: BOARD.w - 40, h: Math.round(((BOARD.w - 40) * 9) / 16), rx: 10 };

const StatementCard: React.FC<{ readonly p: number }> = ({ p }) => (
  <PinnedCard x={BOARD.x + BOARD.w / 2} y={BOARD.y + 70} w={330} h={300} p={p} rot={-3}>
    <T x={165} y={78} t="STATEMENT" size={40} c={PAL.navy} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M 34 ${120 + i * 40} L 296 ${120 + i * 40}`} stroke="#9aa3ad" strokeWidth={3} />
    ))}
    <T x={40} y={262} t="SIGN:" size={30} c={PAL.navy} anchor="start" />
    <path d="M 130 266 L 296 266" stroke={INK} strokeWidth={3} />
    <path d="M 250 230 L 300 180 L 312 192 L 262 242 Z" fill={PAL.mustard} stroke={INK} strokeWidth={2} />
  </PinnedCard>
);

const Booth: React.FC<{ readonly now: number }> = ({ now }) => {
  // the hand + button: hover (bob), then pulled away off the left edge on "Ready?"
  const pull = ease(now, T1.ready - 0.65, T1.ready);
  const bx = BTN.x - 520 * pull;
  const bob = Math.sin(now * 3) * 8;
  return (
    <>
      <SafeShot now={now} keys={BOOTH_KEYS} worldW={BOOTH_W} shot="tw-booth">
        <BoothWorld screen={<MonitorScreen now={now} t={3} rings />} photo>
          {/* Flow s1 (the street, "through this window") then s4 (the blank statement) on the cork board */}
          <MaskedClip now={now} at={0.2} src={flowMedia(1)} p={box(now, 0.5, T1.same - 0.45)} shape={BOARD_PHOTO} rim={PAL.paper} />
          {FLOW.s4 ? (
            <MaskedClip now={now} at={T1.sign} src={FLOW.s4} p={box(now, T1.sign, D1.from + 2)} shape={BOARD_PHOTO} rim={PAL.paper} />
          ) : (
            <StatementCard p={box(now, T1.sign, D1.from + 2)} />
          )}
          {/* hidden during the monitor close-up (their edges peeked into the corner) */}
          <g opacity={1 - ease(now, T1.same - 0.4, T1.same) + ease(now, T1.sign - 0.3, T1.sign + 0.1)}>
            <ReplayButton x={bx} y={BTN.y} glow={now < T1.driver + 0.5 ? 0.6 + 0.4 * Math.sin(now * 4) : 0} />
            <HoverHand x={bx + 6} y={BTN.y - 112 + bob} />
          </g>
          <HostLive now={now} x={HOST_X} y={905} scale={HOST_S} facing={-1} pose="rest" mood={now > T1.ready - 0.3 ? "surprised" : "happy"} opacity={1 - ease(now, T1.same - 0.4, T1.same) + ease(now, T1.sign - 0.3, T1.sign + 0.1)} />
        </BoothWorld>
      </SafeShot>
      <Pill x={960} y={1000} t="A DRIVER'S JOB" p={box(now, T1.job, T1.strangers)} />
      <Pill x={760} y={1000} t="2 STRANGERS" p={box(now, T1.strangers + 0.3, T1.same)} fill="#fff1d6" />
      <Pill x={1160} y={1000} t="THIS WINDOW" p={box(now, T1.window, T1.same)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="THE SAME ACCIDENT" p={box(now, T1.same, T1.perfect)} />
      <Pill x={760} y={1000} t="PERFECT VIEW" p={box(now, T1.perfect, T1.sign)} fill="#eef7ee" />
      <Pill x={1160} y={1000} t="11 SECONDS" p={box(now, T1.eleven, T1.sign)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="ONE LOOK" p={box(now, T1.ready, D1.from + 1)} size={46} fill="#ffe1dc" />
    </>
  );
};

/** Board beats after the master: detail card → confidence dial → the beacon question → sealed envelope. */
const BoardCards: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const qIn = T1.specific;
  const seal = ease(now, T1.keep + 0.1, T1.keep + 0.9);
  const detail = box(now, T1.defend, qIn - 0.1);
  const dialP = box(now, T1.score, qIn - 0.1);
  const needle = -120 + 240 * (0.5 + 0.45 * Math.sin(now * 1.7));
  const qP = box(now, qIn, 1e9) * (1 - seal);
  return (
    <>
      <PinnedCard x={cx} y={BOARD.y + 40} w={340} h={220} p={detail} rot={-2}>
        <T x={170} y={70} t="MY DETAIL" size={40} c={PAL.navy} />
        <path d="M 40 140 L 300 140" stroke={INK} strokeWidth={3} strokeDasharray="14 10" />
        <path d={`M 150 170 L 190 170 L 190 196 Q 170 214 150 196 Z`} fill={PAL.sky} stroke={INK} strokeWidth={2.4} />
      </PinnedCard>
      <PinnedCard x={cx} y={BOARD.y + 300} w={340} h={260} p={dialP} rot={2}>
        <T x={170} y={66} t="CONFIDENCE" size={36} c={PAL.navy} />
        <path d="M 70 200 A 100 100 0 0 1 270 200" fill="none" stroke={INK} strokeWidth={4} />
        {Array.from({ length: 11 }, (_, i) => {
          const a = ((-180 + i * 18) * Math.PI) / 180;
          return <path key={i} d={`M ${170 + Math.cos(a) * 92} ${200 + Math.sin(a) * 92} L ${170 + Math.cos(a) * 104} ${200 + Math.sin(a) * 104}`} stroke={INK} strokeWidth={3} />;
        })}
        <T x={62} y={236} t="0" size={28} c={PAL.navy} />
        <T x={278} y={236} t="10" size={28} c={PAL.navy} />
        <path d={`M 170 200 L ${170 + Math.sin((needle * Math.PI) / 180) * 84} ${200 - Math.cos((needle * Math.PI) / 180) * 84}`} stroke={PAL.coral} strokeWidth={7} strokeLinecap="round" />
        <circle cx={170} cy={200} r={10} fill={INK} />
        <T x={170} y={150} t="? / 10" size={32} c={PAL.coral} />
      </PinnedCard>
      {/* the beacon question: the beacon is drawn DARK with a "?" (never shown flashing) */}
      <g transform={`translate(${lerp(0, 0, seal)} ${lerp(0, 160, seal)}) scale(${1 - 0.5 * seal})`} style={{ transformOrigin: `${cx}px ${BOARD.y + 300}px` }}>
        <PinnedCard x={cx} y={BOARD.y + 40} w={350} h={520} p={qP} rot={-1}>
          <path d="M 120 150 Q 175 70 230 150 Z" fill="#b98a3a" {...O} strokeWidth={3} />
          <rect x={105} y={150} width={140} height={26} rx={6} fill="#5b5f6b" stroke={INK} strokeWidth={2.4} />
          <T x={175} y={140} t="?" size={54} c={PAL.navy} />
          <T x={175} y={232} t="FLASHING" size={38} c={PAL.navy} />
          <T x={175} y={276} t="BEFORE THE IMPACT?" size={27} c={PAL.navy} />
          {["YES", "NO", "COULDN'T SAY"].map((t, i) => (
            <g key={t} opacity={pop(now, T1.yes + i * 0.35)}>
              <rect x={60} y={318 + i * 62} width={40} height={40} rx={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
              <T x={118} y={350 + i * 62} t={t} size={32} c={PAL.navy} anchor="start" />
            </g>
          ))}
        </PinnedCard>
      </g>
      {/* envelope: OPEN LATER */}
      {now > T1.keep && (
        <L kind="overlay">
          <g transform={`translate(${cx} ${BOARD.y + 360})`} opacity={ease(now, T1.keep + 0.3, T1.keep + 0.8)}>
            <rect x={-170} y={-110} width={340} height={220} rx={12} fill="#f6e7c8" {...O} strokeWidth={3} />
            <path d="M -170 -110 L 0 20 L 170 -110" fill="none" stroke={INK} strokeWidth={3} />
            <circle cx={0} cy={20} r={30} fill="#e0402f" stroke={INK} strokeWidth={2.4} />
            <T x={0} y={92} t="OPEN LATER" size={36} c={PAL.navy} />
          </g>
        </L>
      )}
    </>
  );
};

const BoothBoard: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SafeShot now={now} keys={BOARD_KEYS} worldW={BOOTH_W} shot="tw-board">
      <BoothWorld screen={<MonitorScreen now={now} t={M.dur} />}>
        <BoardCards now={now} />
        <HostLive now={now} x={HOST_X} y={905} scale={HOST_S} facing={1} pose="free" rightArm={115} leftArm={25} pointer="point" opacity={ease(now, P1.to + 0.1, P1.to + 0.5)} mood={now > T1.easy - 0.2 && now < T1.easy + 1.4 ? "wink" : now > T1.specific ? "thinking" : "happy"} />
      </BoothWorld>
    </SafeShot>
    <Pill x={600} y={1000} t="PICK ONE DETAIL" p={box(now, T1.defend, T1.loud)} />
    <Pill x={600} y={1000} t="SAY IT OUT LOUD" p={box(now, T1.loud, T1.score)} fill="#fff1d6" />
    <Pill x={600} y={1000} t="SCORE IT /10" p={box(now, T1.score, T1.specific)} fill="#eef7ee" />
    <Pill x={600} y={1000} t="THE YELLOW LIGHT ON TOP" p={box(now, T1.yellow, T1.keep)} fill="#fff8c9" />
    <Pill x={600} y={1000} t="KEEP IT SAFE" p={box(now, T1.keep, T1.easy)} />
    <Pill x={600} y={1000} t="EASY?" p={box(now, T1.easy, D2.from - 0.3)} size={46} fill="#ffe1dc" />
  </>
);

// ================================================================== B · THE MASTER
const MasterBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const t = masterT(now, MASTER_AT);
  const left = Math.max(0, Math.ceil(M.dur - t));
  return (
    <>
      <Street s={MASTER(t)} now={now} />
      <rect x={30} y={1010} width={textW("FICTIONAL RECONSTRUCTION", 30) + 30} height={46} rx={10} fill="#1d1d1f" opacity={0.7} stroke="none" />
      <T x={45} y={1043} t="FICTIONAL RECONSTRUCTION" size={30} c="#ffffff" anchor="start" />
      <g opacity={now < MASTER_AT + M.dur + 0.3 ? 1 : 1 - ease(now, MASTER_AT + M.dur + 0.3, MASTER_AT + M.dur + 0.8)}>
        <rect x={1700} y={28} width={180} height={64} rx={14} fill="#1d1d1f" opacity={0.75} stroke="none" />
        <T x={1790} y={74} t={`0:${String(left).padStart(2, "0")}`} size={44} c={left <= 3 ? "#ffb347" : "#ffffff"} />
      </g>
    </>
  );
};

// ================================================================== D · STREET AFTER
const STREET_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T1.door - 0.3, 1.0, 960, 540],
  [T1.door + 0.5, 1.6, 600, 560],
  [T1.across - 0.1, 1.6, 600, 560],
  [T1.across + 1.0, 1.6, 1350, 560],
  [T1.running + 0.3, 1.6, 1350, 560],
  [T1.helpful, 1.0, 960, 540],
  [D3.from, 1.0, 960, 540],
];
// Bea stops at the pharmacy door (right of its window, where the Flow s3 clip plays); Vic stops beside her
// not the bakery window: the parked van covers its lower half and the tube would cross the van
const STREET_AFTER_NEON = streetNeon(STREET_SIGNS);
const BEA_OUT = { x0: BAKERY.door.x + BAKERY.door.w / 2, x1: 1180 };

/** Flow s2 (Bea inside, heading for the door) in the bakery window while the camera arrives. */
const FLOW_WIN = flowMedia(2);
const WIN_OUT = T1.door + 1.0;
/** Flow s3 (Vic's bag on the pavement, Vic running) in the pharmacy window while the camera is on Vic. */
const FLOW_VIC = flowMedia(3);
const VIC_OUT = T1.helpful - 0.3;
const StreetAfter: React.FC<{ readonly now: number }> = ({ now }) => {
  const bw = walk(now, T1.door, T1.door + 1.6, BEA_OUT.x0, BEA_OUT.x1);
  const vr = walk(now, T1.running, T1.running + 2.2, STOP.vic - 20, 1340);
  const bagDown = now > T1.shopping + 0.4;
  const tangle = ease(now, T1.between, T1.between + 1.2);
  const vic = (
    <>
      {bagDown && <ShoppingBag x={STOP.vic + 40} y={Y.pave - 40} />}
      <Vic x={now < T1.running ? STOP.vic : vr.x} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} walkPhase={vr.walkPhase !== undefined ? vr.walkPhase * 1.5 : undefined} expression={now > T1.running ? "worried" : "shock"} leftItem={bagDown ? undefined : <ShoppingBag />} />
    </>
  );
  return (
    <>
      <SafeShot now={now} keys={STREET_KEYS} worldW={STREET_W} shot="tw-street">
        <Street
          s={AFTER}
          now={now}
          o={{
            neon: false,
            bea: !FLOW_WIN && now < T1.door,
            pharmWin: FLOW_VIC && now > T1.across - 0.2 && now < VIC_OUT + 0.4 ? <MaskedClip now={now} at={T1.across} src={FLOW_VIC} p={box(now, T1.across, VIC_OUT)} shape={{ kind: "rect", x: PHARM.win.x + PHARM.win.w / 2, y: PHARM.win.y + PHARM.win.h / 2, w: PHARM.win.w, h: PHARM.win.h, rx: 8 }} rim={PAL.paper} caption={false} /> : null,
            win: FLOW_WIN && now < WIN_OUT + 0.4 ? <MaskedClip now={now} at={D2.from} src={FLOW_WIN} p={box(now, D2.from, WIN_OUT)} shape={{ kind: "rect", x: BAKERY.win.x + BAKERY.win.w / 2, y: BAKERY.win.y + BAKERY.win.h / 2, w: BAKERY.win.w, h: BAKERY.win.h }} rim={PAL.paper} caption={false} /> : null,
            vic,
            pave: now > T1.door - 0.2 ? <Bea x={bw.x} y={Y.pave + 30} scale={PEOPLE_S} facing={1} walkPhase={bw.walkPhase} expression="worried" /> : null,
          }}
        />
        <NeonGroup props={STREET_AFTER_NEON} />
        {/* the tangle: brown (Bea) + blue (Vic) pencil lines knotting above the van */}
        {tangle > 0.01 && (
          <g opacity={1 - ease(now, T1.noise - 0.3, T1.noise)}>
            <path d="M 760 200 C 820 40 1100 230 980 110 S 760 60 1010 190" fill="none" stroke={PENCIL.bea} strokeWidth={7} strokeDasharray={`${1400 * tangle} 9999`} strokeLinecap="round" />
            <path d="M 1280 200 C 1150 30 860 220 1020 100 S 1240 50 950 200" fill="none" stroke={PENCIL.vic} strokeWidth={7} strokeDasharray={`${1400 * tangle} 9999`} strokeLinecap="round" />
            <T x={1000} y={170} t="?" size={90} c={PAL.navy} o={ease(now, T1.difficult, T1.difficult + 0.4)} />
          </g>
        )}
      </SafeShot>
      {FLOW_WIN && now > D2.to && now < WIN_OUT + 0.3 && (() => {
        const c = screenPos(STREET_KEYS, now, BAKERY.win.x + BAKERY.win.w / 2, BAKERY.win.y, STREET_W);
        return (
          <g opacity={1 - ease(now, WIN_OUT - 0.1, WIN_OUT + 0.3)}>
            <rect x={c.x - 150} y={c.y + 8} width={300} height={40} rx={10} fill="#1d1d1f" opacity={0.75} stroke="none" />
            <T x={c.x} y={c.y + 36} t={FLOW_WIN.endsWith(".png") ? "Illustration · AI image" : "Illustration · AI video"} size={22} c="#ffffff" />
          </g>
        );
      })()}
      {FLOW_VIC && now > T1.across && now < VIC_OUT + 0.3 && (() => {
        const c = screenPos(STREET_KEYS, now, PHARM.win.x + PHARM.win.w / 2, PHARM.win.y, STREET_W);
        return (
          <g opacity={ease(now, T1.across, T1.across + 0.3) * (1 - ease(now, VIC_OUT - 0.1, VIC_OUT + 0.3))}>
            <rect x={c.x - 150} y={c.y + 8} width={300} height={40} rx={10} fill="#1d1d1f" opacity={0.75} stroke="none" />
            <T x={c.x} y={c.y + 36} t={FLOW_VIC.endsWith(".png") ? "Illustration · AI image" : "Illustration · AI video"} size={22} c="#ffffff" />
          </g>
        );
      })()}
      <Pill x={480} y={1000} t="BEA · BAKERY" p={box(now, T1.inside + 0.9, T1.helpful)} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={1440} y={1000} t="VIC · BUS STOP" p={box(now, T1.across + 0.6, T1.helpful)} fill="#dde8f7" c={PENCIL.vic} />
      <Pill x={560} y={1000} t="HELPFUL" p={box(now, T1.helpful + 0.2, T1.noise)} fill="#eef7ee" />
      <Pill x={1360} y={1000} t="HELPFUL" p={box(now, T1.helpful + 0.45, T1.noise)} fill="#eef7ee" />
      <Pill x={960} y={96} t="A NOISE?" p={box(now, T1.noise + 0.2, T1.convincing)} size={46} fill="#fff1d6" />
      {/* three versions: the shiniest on top */}
      {now > T1.convincing - 0.1 && now < D3.from + 0.2 && (
        <L kind="overlay">
          <g opacity={ease(now, T1.convincing - 0.1, T1.convincing + 0.3) * (1 - ease(now, D3.from - 0.35, D3.from - 0.05))}>
            {[PENCIL.neil, PENCIL.vic, PENCIL.bea].map((c, i) => (
              <g key={c} transform={`translate(${1600 + i * 26} ${56 + i * 22}) rotate(${-6 + i * 5})`}>
                <rect x={0} y={0} width={230} height={170} rx={8} fill={PENCIL.paper} stroke={c} strokeWidth={4} />
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M 24 ${44 + k * 36} L 206 ${44 + k * 36}`} stroke={c} strokeWidth={4} opacity={0.8} />
                ))}
              </g>
            ))}
            <g opacity={ease(now, T1.convincing + 0.4, T1.convincing + 0.8)}>
              <rect x={1404} y={250} width={490} height={58} rx={14} fill="#fff8c9" {...O} strokeWidth={2.4} />
              <T x={1649} y={292} t="MOST CONVINCING…" size={36} c={PAL.navy} />
            </g>
            <g opacity={ease(now, T1.trust, T1.trust + 0.3)}>
              <rect x={1404} y={320} width={490} height={58} rx={14} fill="#ffe1dc" {...O} strokeWidth={2.4} />
              <T x={1649} y={362} t="…TRUST IT LAST" size={36} c="#c0392b" />
            </g>
          </g>
        </L>
      )}
    </>
  );
};

// ================================================================== E · BEA'S ACCOUNT (brown pencil)
const BEA_KEYS: readonly CamKey[] = [
  [D3.to, 1.55, 1290, 435],
  [T1.dad - 0.2, 1.55, 1290, 435],
  [T1.dad + 0.6, 1.35, 640, 430],
  [T1.thump - 0.2, 1.35, 640, 430],
  [T1.thump + 0.4, 1.0, 960, 540],
  [D4.from - 0.3, 1.0, 960, 540],
  [D4.from, 1.25, BEA.win.x + BEA.win.w / 2, BEA.win.y + BEA.win.h / 2 + 10],
  [D4.to, 1.2, 2800, 620],
];
const LADDER_TOP = 760;
const NEIL0 = 2930;
const VAN_Y = 865;

export const BeaSketch: React.FC<{ readonly now: number; readonly camT?: number }> = ({ now, camT }) => {
  const shelfTilt = now > T1.optimist ? 3 + 2.5 * Math.sin(now * 7) * (1 - ease(now, T1.optimist + 1.2, T1.optimist + 2)) : 3;
  const jump = now > T1.jumps && now < T1.jumps + 0.6 ? Math.sin(((now - T1.jumps) / 0.6) * Math.PI) * 46 : 0;
  // tray: held overhead, then falls on "Down comes the tray"
  const fall = ease(now, T1.down + 0.15, T1.down + 0.75);
  const trayX = lerp(BEA.ladder + 40, BEA.ladder + 200, fall);
  const trayY = lerp(LADDER_TOP - 564 - jump, BEA.floor - 10, fall * fall);
  const nd = now < T1.toward ? 0 : now < T1.hands ? ease(now, T1.toward, T1.toward + 1.0) : now < T1.away ? 1 : 1 - 2 * ease(now, T1.away, T1.away + 1.0);
  const neilX = NEIL0 + 120 * nd;
  const neilWalk = (now > T1.toward && now < T1.toward + 1.0) || (now > T1.away && now < T1.away + 1.0) ? now * 9 : undefined;
  const handsUp = now > T1.hands - 0.1 && now < T1.away + 1.2;
  const bw = walk(now, T1.checks - 0.3, T1.checks + 1.2, 2170, 2450);
  const holdPhone = now > T1.phone + 0.2;
  return (
    <>
      <SafeShot now={camT ?? now} keys={BEA_KEYS} worldW={BEA_W} shot="tw-bea">
        <g>
          <BeaWorld s={{ ...AFTER, van: 900 + 120 * ease(now, D3.to, T1.thump) }} shelfTilt={shelfTilt}>
            {/* inside */}
            <Ladder x={BEA.ladder} top={LADDER_TOP} floor={BEA.floor} />
            <Dad x={BEA.ladder} y={LADDER_TOP - 6 - jump} scale={1.5} facing={-1} expression={now > T1.jumps ? "shock" : "neutral"} leftArm={165} rightArm={165} />
            <Tray x={trayX} y={trayY} rot={fall * 160} />
            <Bea x={1080} y={BEA.floor} scale={CAST_S} facing={now > T1.thump && now < T1.down + 1 ? -1 : 1} expression={now > T1.thump ? "worried" : "neutral"} />
            {/* outside: van against the car, driver's door open, cab = blank paper (Bea can't see in) */}
            <Van fx={BEA.vanFront} y={VAN_Y} blankCab driver={false} />
            <Neil x={neilX} y={960} scale={1.0} facing={nd > 0.5 && now > T1.away ? -1 : 1} walkPhase={neilWalk} expression={handsUp ? "shock" : "worried"} leftArm={handsUp ? 195 : 12} rightArm={handsUp ? 195 : 12} />
            <Bea x={bw.x} y={960} scale={1.0} facing={1} walkPhase={bw.walkPhase} expression="worried" opacity={now > D4.to - 0.1 ? 1 : 0} hold={holdPhone ? <Phone x={0} y={0} s={0.9} glow={false} /> : undefined} />
          </BeaWorld>
        </g>
      </SafeShot>
      <g>
      {/* voice message card (her account, on the original record) */}
      {now > T1.message - 0.2 && (
        <g transform="translate(330 36)" opacity={ease(now, T1.message - 0.2, T1.message + 0.3)}>
          <rect x={0} y={0} width={900} height={400} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
          <circle cx={52} cy={52} r={26} fill={PAL.coral} stroke={INK} strokeWidth={2.4} />
          <T x={96} y={66} t="VOICE MESSAGE → RUTH" size={34} c={INK} anchor="start" />
          {Array.from({ length: 34 }, (_, i) => {
            const live = now > T1.q1 && now < T1.q5 + 1.4;
            const h = 10 + (live ? 26 * Math.abs(Math.sin(now * 9 + i * 1.3)) : 6);
            return <rect key={i} x={40 + i * 24} y={110 - h / 2} width={12} height={h} rx={6} fill={INK} opacity={0.7} stroke="none" />;
          })}
          {[
            { t: "“Ruth, somebody's bumped your car.", at: T1.q1 },
            { t: "Blue delivery van.", at: T1.q2 },
            { t: "I saw it coming past the window", at: T1.q3 },
            { t: "and then there was this almighty crash.", at: T1.q4 - 0.9 },
            { t: "Come down when you can.”", at: T1.q5 },
          ].map((l, i) => (
            <T key={i} x={40} y={176 + i * 48} t={l.t} size={38} c={INK} anchor="start" hand o={ease(now, l.at - 0.05, l.at + 0.25)} />
          ))}
        </g>
      )}
      </g>
      <AccountFrame who="bea" />
      <DayChip t="THE FIRST NINETY SECONDS" p={box(now, D3.to - 0.1, T1.optimist)} />
      <Pill x={1460} y={96} t="BEA'S ACCOUNT" p={box(now, D3.to + 0.2, T1.optimist)} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={1010} y={96} t="ONE CONCERN" p={box(now, T1.concern, T1.optimist)} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={760} y={96} t="INSTALLED BY AN OPTIMIST" p={box(now, T1.optimist, T1.thump)} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={960} y={96} t="THUMP" p={box(now, T1.thump + 0.2, T1.down)} size={46} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={960} y={1000} t="NOBODY HURT" p={box(now, T1.nobody, T1.silver)} fill="#f6e3d3" c={PENCIL.bea} />
      <Pill x={1460} y={1000} t="RUTH'S CAR · PHARMACY" p={box(now, T1.silver + 0.3, T1.phone)} fill="#f6e3d3" c={PENCIL.bea} />
    </>
  );
};

// ================================================================== scenes + sound
const boothPortal = gateRect(BOOTH_KEYS, D1.from, BOOTH_W, MON.x, MON.y, MON.w, MON.h);
const boardPortal = gateRect(BOARD_KEYS, P1.to, BOOTH_W, MON.x, MON.y, MON.w, MON.h);
const board2Portal = gateRect(BOARD_KEYS, D2.from, BOOTH_W, MON.x, MON.y, MON.w, MON.h);
const winPortal = gateRect(STREET_KEYS, D3.from, STREET_W, BAKERY.win.x, BAKERY.win.y, BAKERY.win.w, BAKERY.win.h);
const beaWinPortal = gateRect(BEA_KEYS, D4.from, BEA_W, BEA.win.x, BEA.win.y, BEA.win.w, BEA.win.h);
/** Bea's sketch seen from the pavement camera (the inner view of the window dive: no pan while the portal opens). */
const BeaOutside: React.FC<{ readonly now: number }> = ({ now }) => <BeaSketch now={now} camT={Math.max(now, D4.to)} />;

export const ACT1_SCENES = [
  mkScene("tw-booth", 0, D1.from, Booth),
  crossScene("tw-dive-master", D1.from, D1.to, { outer: Booth, inner: MasterBody, portal: boothPortal }),
  mkScene("tw-master", D1.to, P1.from, MasterBody),
  crossScene("tw-pull-master", P1.from, P1.to, { outer: BoothBoard, inner: MasterBody, portal: boardPortal, reverse: true }),
  mkScene("tw-board", P1.to, D2.from, BoothBoard),
  crossScene("tw-dive-street", D2.from, D2.to, { outer: BoothBoard, inner: StreetAfter, portal: board2Portal }),
  mkScene("tw-street", D2.to, D3.from, StreetAfter),
  crossScene("tw-dive-bea", D3.from, D3.to, { outer: StreetAfter, inner: BeaSketch, portal: winPortal, innerBg: PENCIL.paper }),
  mkScene("tw-bea-in", D3.to, D4.from, BeaSketch),
  crossScene("tw-dive-pave", D4.from, D4.to, { outer: BeaSketch, inner: BeaOutside, portal: beaWinPortal, innerBg: PENCIL.paper }),
  mkScene("tw-bea-out", D4.to, ACT1_END, BeaSketch),
];

const ms = (t: number) => MASTER_AT + t;
export const ACT1_SFX: SfxCue[] = [
  cue(0.3, "click"),
  cue(T1.job + 0.1, "whoosh-soft"),
  cue(T1.job, "pop"),
  cue(T1.strangers + 0.2, "marker"),
  cue(T1.window, "pop-small"),
  cue(T1.same, "pop"),
  cue(T1.perfect, "pop-small"),
  cue(T1.eleven, "clock-tick", 0.8),
  cue(T1.sign, "swipe"),
  cue(T1.ready - 0.1, "swipe"),
  cue(D1.from + 0.1, "whoosh"),
  // the master: the same three files in every replay
  cue(ms(0), "van-rolling"),
  cue(ms(M.impact), "car-bump"),
  cue(ms(M.hubcap1 - 0.05), "hubcap-slap"),
  cue(ms(M.tray), "tray-clatter"),
  cue(P1.from + 0.1, "whoosh-soft"),
  cue(T1.defend, "pop"),
  cue(T1.loud, "pop-small"),
  cue(T1.score, "click"),
  cue(T1.specific, "swipe"),
  cue(T1.yes, "pop-small"),
  cue(T1.yes + 0.35, "pop-small"),
  cue(T1.yes + 0.7, "pop-small"),
  cue(T1.keep + 0.2, "swipe"),
  cue(T1.easy, "ding"),
  cue(D2.from + 0.1, "whoosh"),
  cue(T1.door, "knock", 0.6),
  cue(T1.across + 0.2, "whoosh-soft"),
  cue(T1.running, "footsteps"),
  cue(T1.helpful + 0.2, "pop"),
  cue(T1.helpful + 0.45, "pop"),
  cue(T1.between + 0.1, "marker"),
  cue(T1.noise + 0.2, "pop-small"),
  cue(T1.convincing, "swipe"),
  cue(T1.trust, "slam", 0.5),
  cue(D3.from + 0.1, "whoosh"),
  cue(T1.concern, "pop-small"),
  cue(T1.optimist, "squeak", 0.6),
  cue(T1.thump + 0.2, "knock", 0.7),
  cue(T1.jumps, "boing", 0.6),
  cue(T1.down + 0.7, "clank", 0.45),
  cue(D4.from + 0.1, "whoosh-soft"),
  cue(T1.toward, "footsteps", 0.6),
  cue(T1.nobody, "ding"),
  cue(T1.silver + 0.3, "pop"),
  cue(T1.phone + 0.1, "click"),
  cue(T1.message, "notification"),
];
