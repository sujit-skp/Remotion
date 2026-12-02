// Story 16 · ACT 1 = PART 1 "The Night You Abandon Your Bed" (0 → "…an ancient survival protocol.") — Claude, 2026-12-02.
// Story 15 pattern: every spoken line gets its own picture on its words; no sideways slides — places change through
// gateway props (dives / pull-backs) or zoom-out-in hops.
//  A  BEDROOM (night): Theo yawns in through the door → the bed "island" (ripples) → foam layers / quilted top / pillows
//     → camera to the wall frame → DIVE into the frame →
//  B  HISTORY hall: real Louis XIV bed photo + a wealthy sleeper on a mound of cushions → PULL BACK out of the frame →
//  A' BEDROOM: Theo in the soft cloud (⅓ of your life, sanctuary for spine + brain) → gets up, unrolls the floor mat,
//     lights off, lies down, the vow (NO sign on the bed) → "one of two outcomes" cloud → DIVE into the cloud →
//  C  OUTCOMES: ① bruised hip + ruined back · ② warrior sleep by day 3 → both crossed, DEAD WRONG → PULL BACK into the
//     wall TV of →
//  D  EXPLAINER wall (host): stage track HOUR 1 / WEEK 1 / MONTH 1+ → DIVE into the HOUR 1 dot → split brain (half on
//     night watch) → hop out-in → hip sandwich (nerves, capillaries, fascia; furniture coma → waking) → DIVE into the
//     MONTH 1+ calendar → the comfort-trap paradox (twisted posture, hot brain, shredded sleep) → hop out-in → comment
//     corner (bare floor / camping pad / hotel bed; wired + exhausted) → nervous system, ANCIENT SURVIVAL PROTOCOL.
//  Part 2 opens on this last frame (join contract: export ProtocolLast for its lead layer).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ARCHIVE } from "./archive";
import { Framed, Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Lying, O, PAL, Theo, TheoExpression, Toon } from "./lib/cast";
import { Cloud, NoSign, T, fit, textW } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { FLOW, flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { Inset, mkScene } from "./lib/scene";
import {
  BED,
  BedroomWorld,
  CAL,
  ExplainerWorld,
  FRAME,
  HipSandwich,
  HistoryWorld,
  IconCard,
  LuxuryBed,
  MARKS,
  MAT_Y,
  OutcomesWorld,
  ROOM_W,
  SCREEN,
  SplitBrain,
  TRACK_Y,
  WALL,
  WALL_W,
} from "./lib/sets";
import { Travel, TravelShot, crossScene, gateCircle, gateRect, travelEnd } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

export const ACT1_START = 0;

export const T1 = {
  tonight: at("Tonight"),
  heavy: at("eyes grow heavy"),
  walkIn: at("walk into your bedroom"),
  look: at("take a close look"),
  island: at("rectangular island"),
  foam: at("Thick foam layers"),
  quilt: at("Quilted pillow tops"),
  lofty: at("Lofty pillows"),
  history: at("For most of human history"),
  wealthy: at("only the wealthy"),
  mounds: at("mounds of soft cushioning"),
  today: at("Today you spend"),
  third: at("a third of your life"),
  cloud: at("climate controlled cloud"),
  assuming: at("assuming it is"),
  spine: at("your spine and brain"),
  brainW: at("brain", at("your spine and brain")),
  imagine: at("Now imagine that tonight"),
  roll: at("roll a thin cotton mat"),
  beside: at("beside your bed frame"),
  kill: at("kill the lights"),
  lie: at("lie down on the hard ground"),
  vow: at("make a quiet vow"),
  never: at("never sleep in a raised"),
  expect: at("Most people expect"),
  either: at("Either you wake up"),
  bruised: at("bruised hip"),
  unlock: at("or you unlock"),
  warrior: at("ancient warrior sleep"),
  day3: at("by day three"),
  wrong: at("dead wrong"),
  wrongEnd: endOf("dead wrong"),
  abandon: at("Abandoning your bed triggers"),
  multi: at("multi stage"),
  beyond: at("far beyond sore shoulders"),
  hour: at("Within the first hour"),
  circuit: at("ancient security circuit"),
  half: at("half your brain"),
  week: at("Over week one"),
  nerves: at("your nerves"),
  capill: at("capillaries"),
  fascia: at("and fascia"),
  miserable: at("genuinely miserable"),
  waking: at("even while waking up"),
  coma: at("quiet coma"),
  push: at("Push past month one"),
  paradox: at("uncomfortable paradox"),
  luxury: at("the luxury engineered"),
  twisting: at("twisting your posture"),
  overheat: at("overheating your brain"),
  shred: at("shredding your deepest sleep"),
  before: at("Before we unlock"),
  comment: at("drop a comment below"),
  bare: at("bare floor"),
  camping: at("camping pad"),
  hotel: at("strange hotel bed"),
  wired: at("weirdly wired"),
  exhausted: at("yet exhausted"),
  because: at("Because what hit you"),
  surface: at("hard unforgiving surface"),
  nervous: at("your nervous system"),
  protocol: at("ancient survival protocol"),
};
/** Part 1 ends in the pause before "It is eleven at night." (the Hour One chapter). */
export const ACT1_END = mid("ancient survival protocol", "It is eleven at night", 0);

// ------------------------------------------------------------------ travel windows
export const D_FRAME = { from: T1.history - 0.35, to: T1.history + 0.75 };
export const D_BACK = { from: T1.today - 0.45, to: T1.today + 0.55 };
export const D_CLOUD = { from: T1.expect + 1.55, to: T1.expect + 2.75 };
export const D_TV = { from: T1.wrongEnd + 0.12, to: T1.wrongEnd + 1.12 };
export const W_HOUR: Travel = { kind: "circle", start: T1.hour - 0.15, dur: 1.15, x: MARKS[0].x, y: TRACK_Y, r: 34, rim: "#2F6BFF", flash: "#eef3ff", innerBg: "#fbeccd", lines: true };
export const W_CAL: Travel = { kind: "rect", start: T1.push - 0.2, dur: 1.0, x: CAL.x, y: CAL.y, w: CAL.w, h: CAL.h, rx: 10 };
const WALL_TRAVELS = [W_HOUR, W_CAL];

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

/** Rubber stamp (world or screen coords). */
const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string }> = ({ x, y, t, size, p, rot = -7, c = "#d8342c" }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01(p * 2)}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.9} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};

// ================================================================== B · HISTORY hall
const HIST_KEYS: readonly CamKey[] = [
  [D_FRAME.to, 1.0, 960, 540],
  [D_BACK.from, 1.06, 990, 540],
];
const HistoryShot: React.FC<{ readonly now: number }> = ({ now }) => {
  const mound = ["#e07a5f", PAL.mustard, "#8d6a9f", PAL.sky, "#f2a0b8"];
  return (
      <SafeShot now={now} keys={HIST_KEYS} worldW={1920} shot="bd-hist">
        <HistoryWorld>
          <Framed item={ARCHIVE.louisXivBed} x={700} y={430} w={330} h={526} p={pop(now, D_FRAME.to - 0.5)} t={(now - D_FRAME.to) / 6} label="LOUIS XIV'S BED (REAL)" />
          {/* a wealthy sleeper on a mound of cushions */}
          <g {...O} strokeWidth={2.6}>
            {mound.map((c, i) => {
              const k = clamp01((now - T1.mounds + 0.4 - i * 0.12) * 4);
              return k > 0.01 ? <rect key={i} x={1000 + i * 8} y={FEET - 60 - i * 52 - (1 - k) * 60} width={520 - i * 16} height={58} rx={26} fill={c} opacity={k} /> : null;
            })}
          </g>
          {now > T1.mounds + 0.3 && (
            <g opacity={ease(now, T1.mounds + 0.3, T1.mounds + 0.8)}>
              <Lying x={1270} floor={FEET - 60 - 4 * 52 + 8} scale={1.25} head={-1}>
                {(p) => <Toon x={p.x} y={p.y} scale={p.scale} body="shirt" color="#7b3fa0" trousers="#3d2a5c" hair="swoop" hairColor="#d9c27a" expression="blissful" />}
              </Lying>
              <path d="M 1012 556 L 1022 534 L 1032 552 L 1042 530 L 1052 552 L 1062 534 L 1072 556 Z" fill="#ffd23f" stroke={INK} strokeWidth={2.2} />
            </g>
          )}
          {now > D_FRAME.to + 0.2 && (
            <g opacity={ease(now, D_FRAME.to + 0.2, D_FRAME.to + 0.6)}>
              <HostLive now={now} x={1730} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
            </g>
          )}
        </HistoryWorld>
      </SafeShot>
  );
};
const HistoryBody: React.FC<{ readonly now: number }> = ({ now }) => {
  return (
    <>
      <HistoryShot now={now} />
      <Pill x={960} y={90} t="FOR MOST OF HISTORY" p={box(now, T1.history + 0.6, D_BACK.from - 0.4)} size={44} />
      <Pill x={1320} y={1000} t="ONLY THE WEALTHY" p={box(now, T1.wealthy, D_BACK.from - 0.4)} size={42} fill="#fff1d6" />
    </>
  );
};

// ================================================================== A · BEDROOM
const ROOM_KEYS: readonly CamKey[] = [
  [0, 1.0, 1120, 540],
  [T1.walkIn + 0.3, 1.0, 1150, 540],
  [T1.look + 0.2, 1.0, 1700, 540],
  [T1.island + 0.4, 1.25, 1850, 600],
  [T1.foam, 1.3, 1860, 600],
  [T1.lofty + 0.5, 1.3, 1860, 580],
  [D_FRAME.from - 0.6, 1.55, FRAME.x - 80, 470],
  [D_FRAME.from, 1.55, FRAME.x - 80, 470],
  // back from the frame (the pull-back ends at D_BACK.to with this framing)
  [D_BACK.to, 1.55, FRAME.x - 80, 470],
  [T1.third + 0.9, 1.15, 1900, 560],
  [T1.spine + 1.2, 1.15, 2000, 560],
  [T1.roll + 0.2, 1.1, 2950, 560],
  [T1.lie + 0.4, 1.22, 3250, 600],
  [T1.never + 0.2, 1.0, 2550, 540],
  [T1.expect - 0.2, 1.0, 2550, 540],
  [T1.expect + 0.3, 1.18, 3250, 520],
  [D_CLOUD.from, 1.18, 3250, 520],
];
const CLOUD_C = { x: 3080, y: 300, w: 420, h: 250 };

const theoAt = (ts: number) => {
  // where Theo is and what he does at state time ts
  if (ts < T1.history) {
    const w = walk(ts, T1.walkIn - 0.3, T1.look + 0.4, 330, 1270);
    const exp: TheoExpression = ts < T1.heavy ? "neutral" : ts < T1.island ? "tired" : "shock";
    return { mode: "stand" as const, x: w.x, walkPhase: w.walkPhase, exp };
  }
  if (ts < T1.imagine + 0.6) return { mode: "bed" as const, x: 1950, exp: (ts < T1.assuming ? "blissful" : "happy") as TheoExpression };
  if (ts < T1.lie) {
    const w = walk(ts, T1.roll - 0.2, T1.roll + 0.9, 2620, 3120);
    return { mode: "stand" as const, x: w.x, walkPhase: w.walkPhase, exp: (ts < T1.kill ? "neutral" : "worried") as TheoExpression };
  }
  return { mode: "mat" as const, x: 3170, exp: (ts < T1.vow ? "worried" : ts < T1.expect ? "neutral" : "wired") as TheoExpression };
};

const BedroomBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const th = theoAt(now);
  const dark = now < T1.kill ? 0.15 : 0.15 + 0.85 * ease(now, T1.kill + 0.1, T1.kill + 0.5);
  const s = {
    dark,
    layers: ease(now, T1.foam, T1.foam + 0.8),
    quilt: ease(now, T1.quilt, T1.quilt + 0.5),
    pillows: now < T1.lofty ? 0 : Math.min(3, (now - T1.lofty) / 0.25),
    island: now > T1.island - 0.1 && now < T1.foam ? ease(now, T1.island - 0.1, T1.island + 0.4) * (1 - ease(now, T1.foam - 0.5, T1.foam)) : 0,
    mat: ease(now, T1.roll + 0.2, T1.beside + 0.6),
    clock: now < T1.kill ? "10:58" : "11:00",
  };
  const softCloud = now > T1.cloud - 0.2 && now < T1.imagine + 0.4 ? ease(now, T1.cloud - 0.2, T1.cloud + 0.5) * (1 - ease(now, T1.imagine, T1.imagine + 0.4)) : 0;
  const lieK = ease(now, T1.lie, T1.lie + 0.5);
  const frameArt = (
    <Inset x={FRAME.x - FRAME.w / 2} y={FRAME.y - FRAME.h / 2} w={FRAME.w} h={FRAME.h}>
      <HistoryShot now={D_BACK.from} />
    </Inset>
  );
  const theoEl = (() => {
    if (th.mode === "bed")
      return (
        <Lying x={th.x} floor={BED.top + 6} scale={CAST_S} head={-1}>
          {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression={th.exp} />}
        </Lying>
      );
    if (th.mode === "mat")
      return (
        <g opacity={lieK}>
          <Lying x={th.x} floor={MAT_Y} scale={CAST_S} head={-1} roll={now > T1.expect ? 2 * Math.sin(now * 1.5) : 0}>
            {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression={th.exp} />}
          </Lying>
        </g>
      );
    return <Theo x={th.x} y={FEET} scale={CAST_S} pj expression={th.exp} walkPhase={th.walkPhase} facing={1} />;
  })();
  // standing Theo fades out as he lies down
  const standGhost = now >= T1.lie && now < T1.lie + 0.5 ? <Theo x={3120} y={FEET} scale={CAST_S} pj expression="worried" opacity={1 - lieK} /> : null;
  return (
    <>
      <SafeShot now={now} keys={ROOM_KEYS} worldW={ROOM_W} shot="bd-room">
        <BedroomWorld s={s} now={now} frameArt={frameArt}>
          {theoEl}
          {standGhost}
          {softCloud > 0.01 && !FLOW.cloudSleeper && (
            <g opacity={softCloud}>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <circle key={i} cx={1560 + i * 170} cy={BED.top - 330 - (i % 2) * 40} r={90 + (i % 3) * 18} fill="#ffffff" opacity={0.85} stroke="#c9d6ef" strokeWidth={3} />
              ))}
            </g>
          )}
          {/* Flow: the luxury bed (clip) above the bed while the layers build */}
          {flowMedia("bedClip", "bed") && now > T1.foam - 0.3 && now < D_FRAME.from - 0.4 && (
            <MaskedClip now={now} at={T1.foam - 0.3} src={flowMedia("bedClip", "bed")} p={box(now, T1.foam - 0.3, D_FRAME.from - 0.75)} shape={{ kind: "rect", x: 2150, y: 400, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />
          )}
          {/* Flow: a sleeper sunk in the soft cloud */}
          {FLOW.cloudSleeper && now > T1.third + 0.5 && now < T1.imagine + 0.4 && (
            <MaskedClip now={now} at={T1.third + 0.5} src={FLOW.cloudSleeper} p={box(now, T1.third + 0.5, T1.imagine)} shape={{ kind: "rect", x: 1400, y: 270, w: 360, h: 203, rx: 14 }} rim={PAL.paper} />
          )}
          {/* Flow: the man on the floor mat at night (clip) */}
          {flowMedia("matClip", "matNight") && now > T1.lie + 0.3 && now < T1.expect + 0.2 && (
            <MaskedClip now={now} at={T1.lie + 0.3} src={flowMedia("matClip", "matNight")} p={box(now, T1.lie + 0.3, T1.expect - 0.2)} shape={{ kind: "rect", x: 2700, y: 330, w: 380, h: 214, rx: 14 }} rim={PAL.paper} />
          )}
          {/* host presents from beside the nightstand while Theo lies in the soft bed */}
          {now > T1.third + 0.8 && now < T1.imagine + 0.4 && (
            <g opacity={ease(now, T1.third + 0.8, T1.third + 1.2) * (1 - ease(now, T1.imagine, T1.imagine + 0.4))}>
              <HostLive now={now} x={2565} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={110} pointer="point" />
            </g>
          )}
          {now > T1.never - 0.1 && now < T1.expect && <NoSign x={2150} y={BED.top + 60} r={230} p={box(now, T1.never + 0.3, T1.expect - 0.5)} />}
        </BedroomWorld>
        {/* "one of two outcomes" cloud above Theo on the mat (the dive gateway) */}
        <Cloud x={CLOUD_C.x} y={CLOUD_C.y} w={CLOUD_C.w} h={CLOUD_C.h} p={box(now, T1.expect + 0.2)} from={{ x: 2990, y: MAT_Y - 120 }}>
          <T x={CLOUD_C.x - 70} y={CLOUD_C.y + 30} t="1" size={96} c={PAL.coral} />
          <T x={CLOUD_C.x} y={CLOUD_C.y + 20} t="or" size={44} c={PAL.navy} />
          <T x={CLOUD_C.x + 70} y={CLOUD_C.y + 30} t="2" size={96} c={PAL.blue} />
        </Cloud>
      </SafeShot>
      {/* screen-space labels: bottom band (the bed and heads sit in the middle) */}
      <Pill x={560} y={1000} t="FOAM LAYERS" p={box(now, T1.foam + 0.2, T1.history - 0.6)} />
      <Pill x={960} y={1000} t="PILLOW TOP" p={box(now, T1.quilt + 0.1, T1.history - 0.6)} />
      <Pill x={1360} y={1000} t="LOFTY PILLOWS" p={box(now, T1.lofty + 0.2, T1.history - 0.6)} />
      <Pill x={960} y={96} t="THE ISLAND" p={box(now, T1.island + 0.2, T1.foam)} size={46} />
      {/* ⅓ of your life · sanctuary? */}
      {(() => {
        const p = box(now, T1.third, T1.imagine);
        if (p <= 0.01) return null;
        const k = ease(now, T1.third, T1.third + 0.9);
        const a = -Math.PI / 2 + (2 * Math.PI) / 3 * k;
        return (
          <L kind="overlay">
            <g opacity={clamp01(p * 1.6)} transform={`translate(1640 210) scale(${Math.min(1.06, p)})`}>
              <rect x={-170} y={-130} width={340} height={260} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
              <circle cx={0} cy={-20} r={70} fill="#e8edf7" {...O} strokeWidth={2.4} />
              <path d={`M 0 -20 L 0 -90 A 70 70 0 ${k > 0.75 ? 1 : 0} 1 ${70 * Math.cos(a)} ${-20 + 70 * Math.sin(a)} Z`} fill={PAL.plum} stroke={INK} strokeWidth={2.4} />
              <T x={0} y={100} t="1/3 OF YOUR LIFE" size={34} c={PAL.navy} />
            </g>
          </L>
        );
      })()}
      <Pill x={960} y={1000} t="22° · CLIMATE-CONTROLLED" p={box(now, T1.cloud, T1.assuming)} size={40} />
      <Pill x={700} y={1000} t="SANCTUARY?" p={box(now, T1.assuming + 0.2, T1.imagine)} size={46} fill="#eef7ee" />
      <Pill x={1060} y={1000} t="SPINE ✓" p={box(now, T1.spine + 0.1, T1.imagine)} size={40} />
      <Pill x={1340} y={1000} t="BRAIN ✓" p={box(now, T1.brainW, T1.imagine)} size={40} />
      <Pill x={500} y={96} t="A THIN COTTON MAT" p={box(now, T1.roll + 0.3, T1.kill)} />
      <Pill x={500} y={96} t="LIGHTS OFF" p={box(now, T1.kill + 0.1, T1.lie)} fill="#e8ecff" />
      <Pill x={960} y={96} t="THE HARD GROUND" p={box(now, T1.lie + 0.2, T1.vow)} />
      <Pill x={420} y={96} t="THE VOW" p={box(now, T1.vow + 0.1, T1.expect)} size={46} fill="#fff1d6" />
      <Stamp x={820} y={104} t="NEVER AGAIN" size={52} p={box(now, T1.never + 0.5, T1.expect)} />
    </>
  );
};

// ================================================================== C · OUTCOMES (inside the cloud)
const OUT_KEYS: readonly CamKey[] = [
  [D_CLOUD.to, 1.0, 960, 540],
  [D_TV.from, 1.0, 960, 540],
];
const OutcomesBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const p1 = pop(now, T1.either);
  const p2 = pop(now, T1.unlock);
  const ache = 0.5 + 0.5 * Math.sin(now * 8);
  return (
    <SafeShot now={now} keys={OUT_KEYS} worldW={1920} shot="bd-out">
      <OutcomesWorld>
        <T x={520} y={235} t="OUTCOME 1" size={48} c={PAL.coral} o={clamp01(p1 * 1.5)} />
        <T x={1400} y={235} t="OUTCOME 2" size={48} c={PAL.blue} o={clamp01(p2 * 1.5)} />
        {p1 > 0.01 && FLOW.out1 && (
          <g opacity={clamp01(p1 * 1.6)}>
            <MaskedClip now={now} at={T1.either} src={FLOW.out1} shape={{ kind: "rect", x: 520, y: 500, w: 640, h: 360, rx: 16 }} rim={PAL.paper} />
            <T x={520} y={812} t="CRIPPLED BY MORNING" size={fit("CRIPPLED BY MORNING", 700, 42)} c={PAL.navy} />
          </g>
        )}
        {p2 > 0.01 && FLOW.out2 && (
          <g opacity={clamp01(p2 * 1.6)}>
            <MaskedClip now={now} at={T1.unlock} src={FLOW.out2} shape={{ kind: "rect", x: 1400, y: 500, w: 640, h: 360, rx: 16 }} rim={PAL.paper} />
            <T x={1400} y={812} t="WARRIOR SLEEP BY DAY 3" size={fit("WARRIOR SLEEP BY DAY 3", 700, 42)} c={PAL.navy} />
          </g>
        )}
        {p1 > 0.01 && !FLOW.out1 && (
          <g opacity={clamp01(p1 * 1.6)}>
            <Theo x={520} y={760} scale={1.2} pj expression="worried" leftArm={30} rightArm={38} sweat={2} />
            {/* bruise on the hip, crack lines on the back */}
            <ellipse cx={556} cy={600} rx={26} ry={18} fill="#8d6a9f" opacity={0.6 + 0.4 * ache * clamp01((now - T1.bruised) * 2)} stroke={INK} strokeWidth={2} />
            {now > T1.bruised + 0.4 && <path d="M 470 430 l 16 14 l -12 12 l 16 14" fill="none" stroke="#d8342c" strokeWidth={5} strokeLinecap="round" />}
            <T x={520} y={812} t="CRIPPLED BY MORNING" size={fit("CRIPPLED BY MORNING", 700, 42)} c={PAL.navy} />
          </g>
        )}
        {p2 > 0.01 && !FLOW.out2 && (
          <g opacity={clamp01(p2 * 1.6)}>
            {Array.from({ length: 10 }, (_, i) => {
              const a = (i / 10) * Math.PI * 2 + now * 0.4;
              return <path key={i} d={`M ${1400 + Math.cos(a) * 170} ${470 + Math.sin(a) * 170} L ${1400 + Math.cos(a) * 250} ${470 + Math.sin(a) * 250}`} stroke="#ffc94a" strokeWidth={10} strokeLinecap="round" opacity={clamp01((now - T1.warrior) * 2)} />;
            })}
            <Theo x={1400} y={760} scale={1.2} pj expression="grin" leftArm={155} rightArm={155} />
            {now > T1.warrior && <path d="M 1350 343 Q 1400 333 1452 343 L 1452 357 Q 1400 349 1350 357 Z" fill="#d8342c" stroke={INK} strokeWidth={2} />}
            <T x={1400} y={812} t="WARRIOR SLEEP BY DAY 3" size={fit("WARRIOR SLEEP BY DAY 3", 700, 42)} c={PAL.navy} />
          </g>
        )}
        {now > T1.wrong - 0.1 && (
          <>
            <Mark x={800} y={240} kind="cross" r={50 * Math.min(1, pop(now, T1.wrong - 0.1))} />
            <Mark x={1680} y={240} kind="cross" r={50 * Math.min(1, pop(now, T1.wrong + 0.05))} />
          </>
        )}
        {now > T1.either - 0.2 && (
          <g opacity={ease(now, T1.either - 0.2, T1.either + 0.2)}>
            <HostLive now={now} x={960} y={1030} scale={HOST_S} pose="free" rightArm={now < T1.unlock ? -110 : 110} pointer="point" />
          </g>
        )}
        <Stamp x={960} y={520} t="DEAD WRONG" size={96} p={pop(now, T1.wrong + 0.15)} rot={-8} />
      </OutcomesWorld>
    </SafeShot>
  );
};

// ================================================================== D · EXPLAINER wall
export const WALL_KEYS: readonly CamKey[] = [
  [D_TV.to, 1.35, WALL.screen + 150, 540],
  [T1.multi - 0.9, 1.35, WALL.screen + 150, 540],
  [T1.multi - 0.2, 1.08, WALL.track, 430],
  [W_HOUR.start, 1.08, WALL.track, 430],
  [travelEnd(W_HOUR), 1.3, WALL.brain, 530],
  [T1.week - 0.35, 1.3, WALL.brain, 530],
  [T1.week + 0.3, 1.0, (WALL.brain + WALL.body) / 2, 540],
  [T1.week + 1.0, 1.25, WALL.body, 520],
  [W_CAL.start, 1.25, WALL.body, 520],
  [travelEnd(W_CAL), 1.25, WALL.trap, 520],
  [T1.before - 0.35, 1.25, WALL.trap, 520],
  [T1.before + 0.3, 1.0, (WALL.trap + WALL.comment) / 2, 540],
  [T1.before + 1.0, 1.2, WALL.comment - 60, 500],
  [T1.because + 0.2, 1.2, WALL.comment - 60, 500],
  [T1.protocol + 0.3, 1.2, WALL.comment - 60, 500],
];

/** Simple standing body outline with glowing nerves (the "nervous system" figure). */
const NerveFigure: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) => {
  if (p <= 0.01) return null;
  const glow = 0.6 + 0.4 * Math.sin(now * 5);
  return (
    <g transform={`translate(${x} ${y}) scale(${1.2 * Math.min(1.04, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={3}>
      <circle cx={0} cy={-300} r={62} fill="#b9cdf5" />
      <path d="M -70 -220 Q 0 -240 70 -220 L 90 -40 L 50 -40 L 46 120 L 10 120 L 0 -20 L -10 120 L -46 120 L -50 -40 L -90 -40 Z" fill="#b9cdf5" />
      <g fill="none" stroke="#ff9f00" strokeWidth={9} opacity={glow}>
        <path d="M 0 -270 L 0 -40" />
        <path d="M 0 -200 L -70 -60 M 0 -200 L 70 -60 M 0 -40 L -28 110 M 0 -40 L 28 110" />
        <path d="M 0 -130 L -40 -150 M 0 -130 L 40 -150 M 0 -90 L -44 -100 M 0 -90 L 44 -100" strokeWidth={4} />
      </g>
      <circle cx={0} cy={-300} r={34} fill="#ffe08a" stroke="#ff9f00" strokeWidth={7} opacity={glow} />
    </g>
  );
};

const ExplainerBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const outro = now > T1.because ? ease(now, T1.because, T1.because + 0.5) : 0;
  const hostA = now < T1.hour - 0.4 ? pop(now, D_TV.to - 0.1) * (1 - ease(now, T1.hour - 0.9, T1.hour - 0.4)) : 0;
  const hostC = now > T1.before ? pop(now, T1.before + 0.9) : 0;
  const world = (ts: number) => {
    void ts;
    return (
      <ExplainerWorld>
        {/* the wall TV keeps showing the two outcomes (where we came from) */}
        <Inset x={SCREEN.x} y={SCREEN.y} w={SCREEN.w} h={SCREEN.h}>
          <OutcomesBody now={D_TV.from} />
        </Inset>
        {/* ---------- stage track */}
        <T x={WALL.track} y={220} t="THE RECALIBRATION" size={52} c={PAL.navy} o={ease(now, T1.abandon, T1.abandon + 0.4)} />
        {now > T1.multi - 0.2 && <path d={`M ${MARKS[0].x} ${TRACK_Y} L ${lerp(MARKS[0].x, MARKS[2].x, ease(now, T1.multi - 0.2, T1.multi + 0.8))} ${TRACK_Y}`} stroke={PAL.navy} strokeWidth={8} strokeLinecap="round" />}
        {MARKS.map((m, i) => {
          const p = pop(now, T1.multi + i * 0.3);
          return p > 0.01 ? (
            <g key={m.t} opacity={clamp01(p * 1.6)}>
              <circle cx={m.x} cy={TRACK_Y} r={34 * Math.min(1.06, p)} fill={[PAL.blue, PAL.orange, PAL.coral][i]} stroke={INK} strokeWidth={3} />
              <T x={m.x} y={TRACK_Y + 94} t={m.t} size={42} c={PAL.navy} />
            </g>
          ) : null;
        })}
        {/* ---------- BRAIN station */}
        <T x={WALL.brain} y={190} t="HOUR 1" size={50} c={PAL.blue} o={ease(now, travelEnd(W_HOUR) - 0.3, travelEnd(W_HOUR))} />
        <SplitBrain x={WALL.brain} y={500} s={1.05} watch={ease(now, T1.circuit, T1.circuit + 0.8)} now={now} />
        {now > T1.half && (
          <g opacity={ease(now, T1.half, T1.half + 0.4)}>
            <T x={WALL.brain - 200} y={760} t="ON WATCH" size={40} c="#c2560f" />
            <T x={WALL.brain + 200} y={760} t="ASLEEP" size={40} c="#3d58c9" />
          </g>
        )}
        {/* ---------- BODY station */}
        <T x={WALL.body - 120} y={250} t="WEEK 1" size={50} c={PAL.orange} o={ease(now, T1.week, T1.week + 0.4)} />
        <HipSandwich x={WALL.body - 60} y={480} s={0.95} nerves={ease(now, T1.nerves, T1.nerves + 0.3)} press={ease(now, T1.capill, T1.capill + 0.6)} fascia={ease(now, T1.fascia, T1.fascia + 0.4)} now={now} />
        {[
          { t: T1.nerves, s: "NERVES", x: WALL.body - 340 },
          { t: T1.capill, s: "CAPILLARIES", x: WALL.body - 60 },
          { t: T1.fascia, s: "FASCIA", x: WALL.body + 230 },
        ].map((l) => (
          <T key={l.s} x={l.x} y={720} t={l.s} size={38} c={PAL.navy} o={ease(now, l.t, l.t + 0.3)} />
        ))}
        {/* furniture "coma" → waking up */}
        {now > T1.waking - 0.2 && (
          <g opacity={ease(now, T1.waking - 0.2, T1.waking + 0.3) * (1 - ease(now, W_CAL.start - 0.4, W_CAL.start))}>
            <T x={WALL.body + 250} y={330} t={now < T1.coma + 0.6 ? "ZZZ" : "AWAKE!"} size={52} c={now < T1.coma + 0.6 ? "#3d58c9" : "#c2560f"} />
          </g>
        )}
        {now > T1.miserable && <T x={WALL.body - 400} y={320} t=":(" size={60} c={PAL.coral} o={ease(now, T1.miserable, T1.miserable + 0.3) * (1 - ease(now, T1.waking, T1.waking + 0.3))} />}
        {/* ---------- TRAP station */}
        <T x={WALL.trap} y={240} t="THE PARADOX" size={54} c={PAL.coral} o={ease(now, T1.paradox, T1.paradox + 0.4)} />
        <g opacity={ease(now, travelEnd(W_CAL) - 0.4, travelEnd(W_CAL))}>
          <LuxuryBed x={WALL.trap - 230} y={600} s={1.15} />
        </g>
        {now > T1.luxury && <T x={WALL.trap - 230} y={710} t="BUILT FOR COMFORT" size={36} c={PAL.navy} o={ease(now, T1.luxury, T1.luxury + 0.3)} />}
        {[
          { t: T1.twisting, s: "TWISTED POSTURE", y: 360, icon: <path d="M -24 -40 Q 24 -20 -14 0 Q -40 20 16 40" fill="none" stroke={PAL.navy} strokeWidth={10} strokeLinecap="round" /> },
          { t: T1.overheat, s: "OVERHEATED BRAIN", y: 500, icon: (
            <g {...O} strokeWidth={2.4}>
              <rect x={-12} y={-44} width={24} height={64} rx={12} fill="#ffffff" />
              <circle cx={0} cy={30} r={20} fill="#e85d3f" />
              <rect x={-5} y={-24} width={10} height={44} fill="#e85d3f" stroke="none" />
            </g>
          ) },
          { t: T1.shred, s: "SHREDDED DEEP SLEEP", y: 640, icon: (
            <g {...O} strokeWidth={2.4}>
              <rect x={-40} y={-30} width={30} height={60} fill={PAL.blue} />
              <rect x={10} y={-6} width={30} height={36} fill={PAL.blue} />
              <path d="M -50 -38 L -30 -10 L -44 6 L -20 40" fill="none" stroke="#d8342c" strokeWidth={5} />
            </g>
          ) },
        ].map((r) => {
          const p = pop(now, r.t);
          return p > 0.01 ? (
            <g key={r.s} opacity={clamp01(p * 1.6)} transform={`translate(${WALL.trap + 120} ${r.y})`}>
              <rect x={-60} y={-56} width={120} height={112} rx={18} fill={PAL.paper} {...O} strokeWidth={2.4} />
              {r.icon}
              <T x={84} y={14} t={r.s} size={36} c={PAL.navy} anchor="start" />
            </g>
          ) : null;
        })}
        {/* ---------- COMMENT corner */}
        <g opacity={1 - outro}>
          {now > T1.comment - 0.1 && (
            <g opacity={ease(now, T1.comment - 0.1, T1.comment + 0.3)} transform={`translate(${WALL.comment - 330} 300) scale(1.25)`}>
              <path d="M -190 -90 L 190 -90 Q 210 -90 210 -70 L 210 50 Q 210 70 190 70 L -40 70 L -90 120 L -80 70 L -190 70 Q -210 70 -210 50 L -210 -70 Q -210 -90 -190 -90 Z" fill="#ffffff" {...O} strokeWidth={2.8} />
              <T x={0} y={-24} t="YOUR STORY?" size={44} c={PAL.navy} />
              <path d="M -150 24 L 150 24" stroke="#c9d3dd" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
          <IconCard x={WALL.comment - 470} y={560} label="BARE FLOOR" p={pop(now, T1.bare)} w={290}>
            {FLOW.bareFloor ? <MaskedClip now={now} at={T1.bare} src={FLOW.bareFloor} shape={{ kind: "rect", x: 0, y: -40, w: 250, h: 140, rx: 10 }} rim={PAL.paper} /> : <g {...O} strokeWidth={2.4}>
              <rect x={-90} y={-20} width={180} height={50} fill={PAL.wood} />
              <path d="M -30 -20 L -30 30 M 30 -20 L 30 30" />
            </g>}
          </IconCard>
          <IconCard x={WALL.comment - 155} y={560} label="CAMPING PAD" p={pop(now, T1.camping)} w={290}>
            {FLOW.campPad ? <MaskedClip now={now} at={T1.camping} src={FLOW.campPad} shape={{ kind: "rect", x: 0, y: -40, w: 250, h: 140, rx: 10 }} rim={PAL.paper} /> : <g {...O} strokeWidth={2.4}>
              <rect x={-90} y={0} width={150} height={24} rx={8} fill="#7fc8b6" />
              <ellipse cx={66} cy={-6} rx={30} ry={34} fill="#9ad8c8" />
            </g>}
          </IconCard>
          <IconCard x={WALL.comment + 160} y={560} label="HOTEL BED" p={pop(now, T1.hotel)} w={290}>
            {flowMedia("hotelClip", "hotel") ? <MaskedClip now={now} at={T1.hotel} src={flowMedia("hotelClip", "hotel")} shape={{ kind: "rect", x: 0, y: -40, w: 250, h: 140, rx: 10 }} rim={PAL.paper} /> : <g {...O} strokeWidth={2.4}>
              <rect x={-90} y={-10} width={180} height={40} rx={10} fill={PAL.paper} />
              <rect x={-90} y={-50} width={20} height={80} rx={4} fill={PAL.woodDark} />
              <rect x={30} y={-70} width={40} height={28} rx={6} fill={PAL.mustard} />
            </g>}
          </IconCard>
          <Theo x={WALL.comment + 400} y={FEET} scale={CAST_S} pj expression={now < T1.exhausted ? "wired" : "tired"} opacity={ease(now, T1.wired - 0.3, T1.wired + 0.1)} />
          {now > T1.wired && <T x={WALL.comment + 130} y={290} t={now < T1.exhausted ? "WIRED..." : "...AND EXHAUSTED"} size={36} c={PAL.coral} />}
        </g>
        {/* the hard surface was not the cause: the nervous system is */}
        {now > T1.because + 0.4 && (
          <g opacity={ease(now, T1.because + 0.4, T1.because + 0.8) * (1 - ease(now, T1.nervous, T1.nervous + 0.4))} transform={`translate(${WALL.comment} 470)`}>
            <rect x={-220} y={-40} width={440} height={80} fill={PAL.wood} {...O} strokeWidth={2.8} />
            <path d="M -80 -40 L -80 40 M 80 -40 L 80 40" {...O} strokeWidth={2.4} />
            {now > T1.surface + 0.4 && <Mark x={0} y={0} kind="cross" r={60 * Math.min(1, pop(now, T1.surface + 0.4))} />}
            <T x={0} y={120} t={now < T1.surface + 0.4 ? "NIGHT 1: A HARD SURFACE?" : "NOT JUST A HARD SURFACE"} size={40} c={PAL.navy} />
          </g>
        )}
        <NerveFigure x={WALL.comment - 330} y={610} p={pop(now, T1.nervous)} now={now} />
        <Stamp x={WALL.comment + 300} y={470} t="ANCIENT SURVIVAL PROTOCOL" size={44} p={pop(now, T1.protocol + 0.1)} rot={-5} />
        {/* teaser while "Before we unlock why half your brain goes on night watch…" (the board is never empty) */}
        {now > T1.before + 0.5 && now < T1.comment + 0.4 && (
          <g opacity={ease(now, T1.before + 0.5, T1.before + 0.9) * (1 - ease(now, T1.comment, T1.comment + 0.4))}>
            <SplitBrain x={WALL.comment} y={430} s={0.62} watch={1} now={now} />
            <T x={WALL.comment} y={650} t="COMING UP: THE NIGHT WATCH" size={44} c={PAL.navy} />
          </g>
        )}
        {/* host at each station (he moves with the dives / hops, never cut at an edge) */}
        {now > travelEnd(W_HOUR) + 0.1 && now < T1.week && (
          <g opacity={ease(now, travelEnd(W_HOUR) + 0.1, travelEnd(W_HOUR) + 0.5) * (1 - ease(now, T1.week - 0.45, T1.week - 0.1))}>
            <HostLive now={now} x={WALL.brain - 530} y={FEET} scale={HOST_S} pose="free" rightArm={115} pointer="point" />
          </g>
        )}
        {now > T1.week + 0.9 && now < W_CAL.start && (
          <g opacity={ease(now, T1.week + 0.9, T1.week + 1.3) * (1 - ease(now, W_CAL.start - 0.35, W_CAL.start - 0.05))}>
            <HostLive now={now} x={WALL.body - 660} y={FEET} scale={HOST_S} pose="free" rightArm={115} pointer="point" />
          </g>
        )}
        {now > travelEnd(W_CAL) + 0.1 && now < T1.before && (
          <g opacity={ease(now, travelEnd(W_CAL) + 0.1, travelEnd(W_CAL) + 0.5) * (1 - ease(now, T1.before - 0.45, T1.before - 0.1))}>
            <HostLive now={now} x={WALL.trap - 650} y={FEET} scale={HOST_S} pose="free" rightArm={115} pointer="point" />
          </g>
        )}
        {/* host: presents the track at the TV, later the comment corner */}
        {hostA > 0.01 && (
          <g opacity={clamp01(hostA * 1.5)}>
            <HostLive now={now} x={WALL.host + 60} y={FEET} scale={HOST_S} pose={now > T1.multi ? "free" : "rest"} rightArm={now > T1.multi ? 112 : undefined} pointer={now > T1.multi ? "point" : "up"} />
          </g>
        )}
        {hostC > 0.01 && (
          <g opacity={clamp01(hostC * 1.5) * (1 - ease(now, T1.protocol - 0.2, T1.protocol + 0.3))}>
            <HostLive now={now} x={WALL.comment - 720} y={FEET} scale={HOST_S} pose="free" rightArm={110} pointer="point" />
          </g>
        )}
      </ExplainerWorld>
    );
  };
  return (
    <>
      <TravelShot now={now} keys={WALL_KEYS} worldW={WALL_W} shot="bd-wall" travels={WALL_TRAVELS} render={world} />
      <Pill x={960} y={1000} t="FAR BEYOND SORE SHOULDERS" p={box(now, T1.beyond, T1.hour - 0.4)} />
      <Pill x={960} y={1000} t="SECURITY CIRCUIT: ON" p={box(now, T1.circuit + 0.2, T1.week - 0.4)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="MODERN FURNITURE'S QUIET COMA" p={box(now, T1.coma, W_CAL.start - 0.2)} />
    </>
  );
};

/** Part 1's last frame (Part 2 dives out of it: the nerve figure's glowing head is the gateway). */
export const ProtocolLast: React.FC<{ readonly now: number }> = ({ now }) => <ExplainerBody now={now} />;
/** The nerve figure's head (world coords on the explainer wall) = Part 2's first gateway. */
export const NERVE_HEAD = { x: WALL.comment - 330, y: 610 - 300 * 1.2, r: 62 * 1.2 } as const;

// ================================================================== scenes
const roomGate = (t: number) => gateRect(ROOM_KEYS, t, ROOM_W, FRAME.x - FRAME.w / 2, FRAME.y - FRAME.h / 2, FRAME.w, FRAME.h);
export const ACT1_SCENES = [
  mkScene("B1-Room", ACT1_START, D_FRAME.from, BedroomBody),
  crossScene("B1-FrameDive", D_FRAME.from, D_FRAME.to, { outer: BedroomBody, inner: HistoryBody, portal: roomGate(D_FRAME.from), innerBg: "#f6e3c6" }),
  mkScene("B1-History", D_FRAME.to, D_BACK.from, HistoryBody),
  crossScene("B1-FrameBack", D_BACK.from, D_BACK.to, { outer: BedroomBody, inner: HistoryBody, portal: roomGate(D_BACK.to), reverse: true, innerBg: "#f6e3c6" }),
  mkScene("B1-Room2", D_BACK.to, D_CLOUD.from, BedroomBody),
  crossScene("B1-CloudDive", D_CLOUD.from, D_CLOUD.to, {
    outer: BedroomBody,
    inner: OutcomesBody,
    portal: gateCircle(ROOM_KEYS, D_CLOUD.from, ROOM_W, CLOUD_C.x, CLOUD_C.y, 110),
    rim: "#8fd3ff",
    flash: "#eef6ff",
    innerBg: "#e9f3ff",
    lines: true,
  }),
  mkScene("B1-Outcomes", D_CLOUD.to, D_TV.from, OutcomesBody),
  crossScene("B1-TvBack", D_TV.from, D_TV.to, { outer: ExplainerBody, inner: OutcomesBody, portal: gateRect(WALL_KEYS, D_TV.to, WALL_W, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 4), reverse: true, innerBg: "#e9f3ff" }),
  mkScene("B1-Wall", D_TV.to, ACT1_END, ExplainerBody),
];

export const ACT1_SFX: SfxCue[] = [
  cue(0.1, "clock-tick"),
  cue(T1.walkIn, "footsteps", 0.6),
  cue(T1.island, "sea-waves-synth", 0.35),
  cue(T1.foam, "pop"),
  cue(T1.quilt, "pop-small"),
  cue(T1.lofty, "pop-small"),
  cue(T1.lofty + 0.25, "pop-small"),
  cue(T1.lofty + 0.5, "pop-small"),
  cue(D_FRAME.from + 0.05, "whoosh-soft"),
  cue(T1.wealthy - 0.4, "camera-shutter"),
  cue(T1.mounds, "pop"),
  cue(D_BACK.from + 0.05, "whoosh-soft"),
  cue(T1.third, "ding"),
  cue(T1.cloud, "sparkle-twinkle"),
  cue(T1.assuming + 0.2, "pop-small"),
  cue(T1.spine + 0.1, "click"),
  cue(T1.brainW, "click"),
  cue(T1.roll + 0.2, "swipe"),
  cue(T1.kill + 0.05, "click"),
  cue(T1.lie + 0.1, "whoosh-soft"),
  cue(T1.vow + 0.1, "ding"),
  cue(T1.never + 0.3, "slam", 0.45),
  cue(T1.expect + 0.2, "pop"),
  cue(D_CLOUD.from + 0.05, "whoosh"),
  cue(T1.either, "pop"),
  cue(T1.bruised, "boing"),
  cue(T1.unlock, "pop"),
  cue(T1.warrior, "heavenly-shimmer", 0.6),
  cue(T1.wrong - 0.1, "click"),
  cue(T1.wrong + 0.15, "camera-shutter"),
  cue(D_TV.from + 0.05, "whoosh-soft"),
  cue(T1.abandon, "pop-small"),
  cue(T1.multi, "ding"),
  cue(T1.multi + 0.3, "ding"),
  cue(T1.multi + 0.6, "ding"),
  cue(T1.beyond, "swipe"),
  cue(W_HOUR.start + 0.05, "whoosh"),
  cue(T1.circuit, "aura-hum", 0.5),
  cue(T1.half, "pop-small"),
  cue(T1.week, "whoosh-soft"),
  cue(T1.nerves, "neuron-zap", 0.5),
  cue(T1.capill, "squeak", 0.5),
  cue(T1.fascia, "pop-small"),
  cue(T1.waking, "clock-tick"),
  cue(T1.coma + 0.5, "ding"),
  cue(W_CAL.start + 0.05, "whoosh"),
  cue(T1.paradox, "pop"),
  cue(T1.luxury, "sparkle-twinkle"),
  cue(T1.twisting, "pop-small"),
  cue(T1.overheat, "pop-small"),
  cue(T1.shred, "pop-small"),
  cue(T1.before, "whoosh-soft"),
  cue(T1.comment, "notification"),
  cue(T1.bare, "click"),
  cue(T1.camping, "click"),
  cue(T1.hotel, "click"),
  cue(T1.wired, "boing"),
  cue(T1.surface + 0.4, "pop"),
  cue(T1.nervous, "neuron-zap", 0.5),
  cue(T1.protocol + 0.1, "slam", 0.4),
];
