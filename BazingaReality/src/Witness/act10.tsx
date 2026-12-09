// Story 17 · ACT 10 = PART 10 ("Which brings us back to the confidence score…" → "…estimate the speed of a van.")
// Claude, 2026-12-09.
//  join  Part 9 ends in the lineup room (two journeys, "I'M SURE") → DIVE into the top "I'M SURE" →
//  A  RECORDS ROOM: YOUR DETAIL · SCORE ?/10 · the sealed answer (Flow s37): CAN'T BE IMPROVED · chapter: Listen to the
//     crash again · two records made BEFORE RUTH ARRIVED: Bea's VOICE MESSAGE (Flow s38) + Vic's TEXT (same look as
//     Parts 1–2) · "Didn't see what made him stop." highlighted · a hole → a helpful crowd fills it · no mention ≠ not
//     seen · START HERE · Bea: ALMIGHTY CRASH · Neil: METAL HIT METAL · Ruth at the dent (Flow s39) · JUST THE SOUND:
//     the 6.5 s silent hold plays the three master sounds (identical files) once at speed, once spaced: THUD · SLAP ·
//     CLATTER light up → DIVE into CLATTER →
//  B  THE STREET (after): the dent close-up — "sounds expensive" · the picture moves fifteen feet left: Bea's dad on the
//     ladder, the tray (Flow s40 — only now, after "There goes the tray" is due) · THE LOUDEST PART: INSIDE · three sounds
//     → ONE ALMIGHTY CRASH · LOUDNESS ✓ / SPEED OF THE VAN ✗.
// Story rules: the master sounds are the same four files as every replay; the street is AFTER (untouched); no flashing
// beacon; the tray is only named at "There goes the tray".
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT9_END, Lineup9 } from "./act9";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, O, PAL, PENCIL } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { NEO, NeonGroup, NeonProp, rectProp } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { LINEUP, W8 } from "./lib/sets8";
import { AFTER, CAR, STREET_SIGNS, STREET_W, Street, Y, streetNeon } from "./lib/street";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { HOLDS, at } from "./lib/words";

const a0 = ACT9_END;
export const T10 = {
  brings: at("Which brings us back to the confidence score", a0),
  number: at("Can you remember the number", a0),
  detail: at("Can you remember exactly which detail", a0),
  wrote: at("If you wrote it down", a0),
  improve: at("can't quietly improve", a0),
  another: at("another record we've been sitting on", a0),
  two: at("Two of them, actually", a0),
  before: at("Both were made before Ruth arrived", a0),
  q1: at("Ruth, somebody's bumped your car", a0),
  q2: at("Blue delivery van", a0),
  q3: at("I saw it coming past the window", a0),
  q4: at("and then there was this almighty crash", a0),
  q5: at("Come down when you can", a0),
  m1: at("Going to be late", a0),
  m2: at("Van hit a parked car", a0),
  m3: at("Thought it got a bike", a0),
  m4: at("Didn't see what made him stop", a0),
  beautiful: at("something beautiful about that last sentence", a0),
  hole: at("leaving a hole in the story", a0),
  crowd: at("a small crowd of helpful adults", a0),
  absence: at("The absence of a phone", a0),
  leave: at("leave out all kinds of things", a0),
  starting: at("a useful starting point", a0),
  listen: at("And listen to Bee", a0),
  almighty: at("She remembers an almighty crash", a0),
  metal: at("Neil remembers metal hitting metal", a0),
  ruthDent: at("Ruth is standing in front of a dent", a0),
  letsPlay: at("Let's play just the sound", a0),
  thud: at("There's a little thud", a0),
  slap: at("A flat metallic slap", a0),
  clatter: at("Then a much bigger clatter", a0),
  overDent: at("If I play that last sound", a0),
  expensive: at("the van sounds expensive", a0),
  move: at("If I move the picture", a0),
  dad: at("Bee's dad, standing on a ladder", a0),
  tray: at("There goes the tray", a0),
  loudest: at("The loudest part of the accident", a0),
  heard: at("Bee heard it perfectly", a0),
  bundled: at("she bundled it into one almighty crash", a0),
  accurate: at("A person can give you a wonderfully accurate account", a0),
  speedVan: at("estimate the speed of a van", a0),
};
export const ACT10_END = mid("the speed of a van", "Now for your yellow light", a0);
/** The silent hold after "Let's play just the sound you heard at the start." (6.5 s). */
const HOLD2 = HOLDS[1];

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const X1 = { from: ACT9_END, to: ACT9_END + 0.9 }; // into the top "I'M SURE" → the records room
const X2 = { from: T10.overDent - 0.4, to: T10.overDent + 0.5 }; // into CLATTER → the dent close-up

// the three master sounds in the hold: at speed (master offsets), then spaced
const AT_SPEED = [0.45, 0.45 + 0.65, 0.45 + 1.0] as const;
const SPACED = [2.7, 3.85, 5.0] as const;
const SOUNDS = [
  { t: "THUD", file: "car-bump" as const, c: "#3b6fd8" },
  { t: "SLAP", file: "hubcap-slap" as const, c: "#2a9d8f" },
  { t: "CLATTER", file: "tray-clatter" as const, c: "#e0601f" },
];
const SND_X = [560, 960, 1360] as const;
const SND_Y = 540;

// ================================================================== A · THE RECORDS ROOM
const REC_W = 1920;
const REC_FLOOR = 905;
const RFRAME = { x: 360, y: 260, w: 520, h: 292 } as const; // Flow frame (centre)
const VOICE = { x: 1000, y: 70, w: 860, h: 380 } as const;
const TEXTC = { x: 1000, y: 490, w: 860, h: 330 } as const;
const REC_HOST = { x: 760, y: 905 } as const;
const REC_KEYS: readonly CamKey[] = [[X1.to, 1.0, 960, 540]];
const FLOW_SEALED = flowMedia(37);
const FLOW_VOICE = flowMedia(38);
const FLOW_RUTHDENT = flowMedia(39);
const REC_NEON: readonly NeonProp[] = [
  rectProp("voice", VOICE.x - 14, VOICE.y - 14, VOICE.w + 28, VOICE.h + 28, 22, NEO.orange, 3.4),
  rectProp("textc", TEXTC.x - 14, TEXTC.y - 14, TEXTC.w + 28, TEXTC.h + 28, 22, NEO.blue, 3.4),
];

const Records: React.FC<{ readonly now: number }> = ({ now }) => {
  const score = box(now, T10.brings + 0.3, T10.q1 - 0.4); // stays until the voice message arrives (no empty room)
  const voice = box(now, T10.q1 - 0.3, 1e9);
  const text = box(now, T10.m1 - 0.3, 1e9);
  const hi4 = ease(now, T10.beautiful, T10.beautiful + 0.5);
  const holeO = box(now, T10.hole, T10.listen);
  const crowdK = ease(now, T10.crowd, T10.crowd + 1.0);
  const crashHi = ease(now, T10.almighty, T10.almighty + 0.4);
  const dim = ease(now, HOLD2.at - 0.3, HOLD2.at + 0.2) * (1 - ease(now, X2.from - 0.2, X2.from + 0.2));
  const snd = box(now, HOLD2.at - 0.2, 1e9);
  const lit = (i: number) => {
    const hits = [HOLD2.at + AT_SPEED[i], HOLD2.at + SPACED[i], [T10.thud, T10.slap, T10.clatter][i]];
    return Math.max(...hits.map((h) => (now >= h && now < h + 0.9 ? 1 - (now - h) / 0.9 : 0)));
  };
  let flow: React.ReactNode = null;
  const fr = { kind: "rect" as const, x: RFRAME.x, y: RFRAME.y, w: RFRAME.w, h: RFRAME.h, rx: 6 };
  if (FLOW_SEALED && now < T10.q1 - 0.2) flow = <MaskedClip now={now} at={X1.to} src={FLOW_SEALED} shape={fr} rim="#ffffff" capScale={1.4} p={box(now, X1.to - 0.1, T10.q1 - 0.55)} />;
  else if (FLOW_VOICE && now > T10.q1 - 0.3 && now < T10.m1) flow = <MaskedClip now={now} at={T10.q1} src={FLOW_VOICE} shape={fr} rim="#ffffff" capScale={1.4} p={box(now, T10.q1 - 0.2, T10.m1 - 0.3)} />;
  else if (FLOW_RUTHDENT && now > T10.ruthDent - 0.3 && now < T10.letsPlay) flow = <MaskedClip now={now} at={T10.ruthDent} src={FLOW_RUTHDENT} shape={fr} rim="#ffffff" capScale={1.4} p={box(now, T10.ruthDent - 0.2, T10.letsPlay - 0.3)} />;
  return (
    <>
      <SafeShot now={now} keys={REC_KEYS} worldW={REC_W} shot="tw-records">
        <L kind="bg">
          <rect x={-100} y={-100} width={REC_W + 200} height={REC_FLOOR + 100} fill="#d6ecf3" stroke="none" />
          <rect x={-100} y={REC_FLOOR} width={REC_W + 200} height={300} fill="#93b7c4" stroke="none" />
          <rect x={-100} y={REC_FLOOR} width={REC_W + 200} height={6} fill="#729aa8" stroke="none" />
        </L>
        {/* each card's tube comes with its card (no glowing empty frames) */}
        {voice > 0.01 && (
          <g opacity={Math.min(1, voice * 1.6) * (1 - dim * 0.8)}>
            <NeonGroup props={REC_NEON.slice(0, 1)} />
          </g>
        )}
        {text > 0.01 && (
          <g opacity={Math.min(1, text * 1.6) * (1 - dim * 0.8)}>
            <NeonGroup props={REC_NEON.slice(1)} />
          </g>
        )}
        {flow}
        {/* your detail + score */}
        {score > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${RFRAME.x} 640) scale(${Math.min(1.04, score)})`} opacity={Math.min(1, score * 1.6)}>
              <rect x={-260} y={-80} width={520} height={160} rx={16} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={-230} y={-26} t="YOUR DETAIL:" size={30} c={GRAPHITE} anchor="start" />
              <path d="M -30 -30 L 230 -30" stroke="#9aa3ad" strokeWidth={4} strokeDasharray="12 8" />
              <T x={-230} y={44} t="SCORE:" size={30} c={GRAPHITE} anchor="start" />
              <T x={40} y={50} t="? / 10" size={50} c="#c0501a" o={ease(now, T10.number, T10.number + 0.3)} />
              {now > T10.improve - 0.1 && (
                <g transform="translate(0 -170) rotate(-6)" opacity={ease(now, T10.improve - 0.1, T10.improve + 0.3)}>
                  <rect x={-240} y={-32} width={480} height={64} rx={10} fill="#eef7ee" stroke="#3f8f4f" strokeWidth={4} />
                  <T x={0} y={12} t="CAN'T BE QUIETLY IMPROVED" size={30} c="#2f6f3f" />
                </g>
              )}
            </g>
          </L>
        )}
        {/* the two records made before Ruth arrived */}
        {voice > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, voice * 1.6) * (1 - dim * 0.8)}>
              <rect x={VOICE.x} y={VOICE.y} width={VOICE.w} height={VOICE.h} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
              <circle cx={VOICE.x + 52} cy={VOICE.y + 52} r={26} fill={PAL.coral} stroke={INK} strokeWidth={2.4} />
              <T x={VOICE.x + 96} y={VOICE.y + 66} t="VOICE MESSAGE → RUTH" size={34} c={INK} anchor="start" />
              {[
                { t: "“Ruth, somebody's bumped your car.", at: T10.q1 },
                { t: "Blue delivery van.", at: T10.q2 },
                { t: "I saw it coming past the window", at: T10.q3 },
                { t: "and then there was this almighty crash.", at: T10.q4 },
                { t: "Come down when you can.”", at: T10.q5 },
              ].map((l, i) => (
                <g key={i}>
                  {i === 3 && crashHi > 0.01 && <rect x={VOICE.x + 30} y={VOICE.y + 108 + i * 52} width={760} height={46} rx={8} fill="#ffd23f" opacity={0.5 * crashHi} stroke="none" />}
                  <T x={VOICE.x + 40} y={VOICE.y + 140 + i * 52} t={l.t} size={36} c={INK} anchor="start" hand o={ease(now, l.at - 0.05, l.at + 0.25)} />
                </g>
              ))}
            </g>
          </L>
        )}
        {text > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, text * 1.6) * (1 - dim * 0.8)}>
              <rect x={TEXTC.x} y={TEXTC.y} width={TEXTC.w} height={TEXTC.h} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={TEXTC.x + 40} y={TEXTC.y + 60} t="TEXT → WIFE" size={34} c={INK} anchor="start" />
              {[
                { t: "“Going to be late.", at: T10.m1 },
                { t: "Van hit a parked car.", at: T10.m2 },
                { t: "Thought it got a bike.", at: T10.m3 },
                { t: "Didn't see what made him stop.”", at: T10.m4 },
              ].map((l, i) => (
                <g key={i}>
                  {i === 3 && hi4 > 0.01 && <rect x={TEXTC.x + 30} y={TEXTC.y + 92 + i * 52} width={600} height={46} rx={8} fill="#ffd23f" opacity={0.5 * hi4} stroke="none" />}
                  <T x={TEXTC.x + 40} y={TEXTC.y + 124 + i * 52} t={l.t} size={36} c={INK} anchor="start" hand o={ease(now, l.at - 0.05, l.at + 0.25)} />
                </g>
              ))}
              {/* the hole he was happy to leave, and the helpful crowd that filled it */}
              {holeO > 0.01 && (
                <g opacity={Math.min(1, holeO * 1.6)}>
                  <rect x={TEXTC.x + 660} y={TEXTC.y + 236} width={160} height={66} rx={10} fill={crowdK > 0.5 ? "#ffe1dc" : "#ffffff"} stroke={INK} strokeWidth={2.4} strokeDasharray={crowdK > 0.5 ? undefined : "10 8"} />
                  <T x={TEXTC.x + 740} y={TEXTC.y + 282} t={crowdK > 0.5 ? "PHONE" : "?"} size={34} c={crowdK > 0.5 ? "#c0392b" : GRAPHITE} />
                  {[0, 1, 2].map((k) => (
                    <g key={k} opacity={crowdK} transform={`translate(${TEXTC.x + 650 + k * 60} ${TEXTC.y + 200})`}>
                      <circle r={18} fill={["#f2c9a5", "#e0b089", "#d9a77c"][k]} stroke={INK} strokeWidth={1.6} />
                    </g>
                  ))}
                </g>
              )}
            </g>
          </L>
        )}
        {/* just the sound: THUD · SLAP · CLATTER */}
        {dim > 0.01 && <rect x={-100} y={-100} width={REC_W + 200} height={1300} fill="#1d1d1f" opacity={0.72 * dim} stroke="none" />}
        {snd > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, snd * 1.6) * (1 - ease(now, X2.from + 0.1, X2.from + 0.4))}>
              {SOUNDS.map((s, i) => {
                const k = lit(i);
                return (
                  <g key={s.t} transform={`translate(${SND_X[i]} ${SND_Y}) scale(${1 + 0.18 * k})`}>
                    <circle r={110} fill={k > 0.01 ? s.c : "#3d405b"} opacity={0.35 + 0.65 * Math.max(k, dim > 0.5 ? 0 : 0.6)} stroke="#ffffff" strokeWidth={4} />
                    {[0, 1, 2].map((w) => (
                      <path key={w} d={`M ${-34 + w * 34} ${-30 - 22 * k} L ${-34 + w * 34} ${30 + 22 * k}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
                    ))}
                    <T x={0} y={170} t={s.t} size={42} c={dim > 0.5 ? "#ffffff" : PAL.navy} />
                  </g>
                );
              })}
            </g>
          </L>
        )}
        <HostLive now={now} x={REC_HOST.x} y={REC_HOST.y} scale={HOST_S} facing={1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" opacity={1 - dim} />
      </SafeShot>
      <Pill x={960} y={96} t="YOUR CONFIDENCE SCORE" p={box(now, T10.brings + 0.4, T10.wrote)} fill="#fff1d6" />
      <Pill x={960} y={96} t="LISTEN TO THE CRASH AGAIN" p={box(now, T10.another, T10.before)} fill="#e9def5" />
      <Pill x={960} y={1000} t="BOTH MADE BEFORE RUTH ARRIVED" p={box(now, T10.before, T10.q2)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="NO MENTION ≠ NOT SEEN" p={box(now, T10.absence + 0.3, T10.starting)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="A STARTING POINT: WHAT CHANGED?" p={box(now, T10.starting + 0.3, T10.listen)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="NEIL: METAL HIT METAL" p={box(now, T10.metal, T10.ruthDent)} fill="#eef7ee" c={PENCIL.neil} />
      <Pill x={960} y={1000} t="A SLOW VAN · A LOUD NOISE?" p={box(now, T10.ruthDent + 0.6, T10.letsPlay)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="JUST THE SOUND" p={box(now, T10.letsPlay, HOLD2.at + HOLD2.dur)} size={46} fill="#d7eef0" />
    </>
  );
};

// ================================================================== B · THE STREET (dent close-up → fifteen feet left)
const STREET10_NEON = streetNeon(STREET_SIGNS);
const INSET = { x: 667, y: 360, w: 360, h: 203 } as const; // inside the bakery (centre): Flow s40 — its label stays inside the top edge at zoom 1.5
export const STREET10_KEYS: readonly CamKey[] = [
  [X2.to, 2.3, CAR.rear + 40, Y.lane - 195], // the umbrella stays out of the close-up (no half prop at the edge)
  [T10.move - 0.2, 2.3, CAR.rear + 40, Y.lane - 195],
  [T10.move + 1.6, 1.5, 640, 520], // wheels (≈ 850) inside the bottom edge
];
const FLOW_TRAY = flowMedia(40);

export const Street10: React.FC<{ readonly now: number }> = ({ now }) => {
  const dollars = box(now, T10.expensive, T10.move);
  const inset = box(now, T10.dad, Math.min(T10.bundled - 0.2, T10.dad + 7.3)); // the s40 clip is 7.83 s: gone before its end
  const bundle = ease(now, T10.bundled, T10.bundled + 0.9);
  const meters = box(now, T10.accurate, 1e9);
  return (
    <>
      <SafeShot now={now} keys={STREET10_KEYS} worldW={STREET_W} shot="tw-street10">
        <Street s={AFTER} now={now} o={{ neon: false, bea: false, vic: null, van: { driver: false } }} />
        <NeonGroup props={STREET10_NEON} />
        {dollars > 0.01 && (
          <g opacity={Math.min(1, dollars * 1.6)}>
            <rect x={CAR.rear + 60} y={Y.lane - 300} width={200} height={64} rx={14} fill="#fff1d6" stroke="#e0601f" strokeWidth={3} />
            <T x={CAR.rear + 160} y={Y.lane - 256} t="CLATTER" size={30} c="#c0501a" />
            <T x={CAR.rear + 160} y={Y.lane - 180} t="$$$" size={44} c="#2f6f3f" />
          </g>
        )}
        {inset > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, inset * 1.6)}>
              <path d={`M ${INSET.x} ${INSET.y + INSET.h / 2 + 14} L 280 470`} stroke={INK} strokeWidth={3} strokeDasharray="8 7" />
              {FLOW_TRAY ? (
                <MaskedClip now={now} at={T10.dad} src={FLOW_TRAY} shape={{ kind: "rect", ...INSET, rx: 10 }} rim="#ffffff" capScale={1.1} />
              ) : (
                <rect x={INSET.x - INSET.w / 2} y={INSET.y - INSET.h / 2} width={INSET.w} height={INSET.h} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
              )}
              <rect x={INSET.x - 150} y={INSET.y - INSET.h / 2 - 54} width={300} height={44} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
              <T x={INSET.x} y={INSET.y - INSET.h / 2 - 22} t="INSIDE THE BAKERY" size={28} c={PAL.navy} />
            </g>
          </L>
        )}
        {/* three sounds bundled into one almighty crash */}
        {now > T10.bundled - 0.2 && (
          <L kind="overlay">
            <g opacity={ease(now, T10.bundled - 0.2, T10.bundled + 0.2) * (1 - ease(now, T10.accurate - 0.3, T10.accurate))}>
              {SOUNDS.map((s, i) => (
                <g key={s.t} transform={`translate(${880 + (1 - bundle) * (i - 1) * 170} 470)`} opacity={1 - bundle * 0.85}>
                  <circle r={56} fill={s.c} stroke={INK} strokeWidth={2} />
                  <T x={0} y={10} t={s.t} size={22} c="#ffffff" />
                </g>
              ))}
              <g transform="translate(880 470)" opacity={bundle}>
                <rect x={-230} y={-50} width={460} height={100} rx={24} fill="#ffe1dc" stroke={RED} strokeWidth={4} />
                <T x={0} y={14} t="ONE ALMIGHTY CRASH" size={38} c="#c0392b" />
              </g>
            </g>
          </L>
        )}
        {meters > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, meters * 1.6)}>
              <rect x={640} y={250} width={560} height={260} rx={20} fill="#ffffff" {...O} strokeWidth={3} />
              <T x={680} y={320} t="HOW LOUD: ACCURATE" size={34} c="#2f6f3f" anchor="start" />
              <T x={1150} y={322} t="✓" size={44} c="#2f6f3f" />
              <T x={680} y={420} t="SPEED OF THE VAN" size={34} c="#c0392b" anchor="start" o={ease(now, T10.speedVan - 0.2, T10.speedVan + 0.2)} />
              <T x={1150} y={422} t="✗" size={44} c="#c0392b" o={ease(now, T10.speedVan - 0.2, T10.speedVan + 0.2)} />
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="THE VAN SOUNDS EXPENSIVE" p={box(now, T10.expensive + 0.2, T10.move)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="FIFTEEN FEET TO THE LEFT" p={box(now, T10.move + 0.3, T10.tray)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="THERE GOES THE TRAY" p={box(now, T10.tray, T10.loudest)} size={46} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="THE LOUDEST PART WAS INSIDE" p={box(now, T10.loudest + 0.2, T10.bundled)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const surePortal = gateRect([[ACT9_END, 1.0, 960, 540]], X1.from, W8, LINEUP.x + 630, LINEUP.y + 110 - 34, 200, 68, 34);
const clatterPortal = gateCircle(REC_KEYS, X2.from, REC_W, SND_X[2], SND_Y, 110);


export const ACT10_SCENES = [
  crossScene("tw-dive-sure", X1.from, X1.to, { outer: Lineup9, inner: Records, portal: surePortal }),
  mkScene("tw-records", X1.to, X2.from, Records),
  crossScene("tw-dive-clatter", X2.from, X2.to, { outer: Records, inner: Street10, portal: clatterPortal, innerBg: "#8fd0f2" }),
  mkScene("tw-street10", X2.to, ACT10_END, Street10),
];

// the three master sounds in the hold are the SAME files as the master (exempt from the variety rule, like Part 1)
export const ACT10_SFX: SfxCue[] = [
  cue(X1.from + 0.1, "whoosh"),
  cue(T10.number, "pop-small"),
  cue(T10.wrote, "pop"),
  cue(T10.improve, "ding", 0.35),
  cue(T10.before, "swipe"),
  cue(T10.q1, "notification", 0.4), // measured 17.4 dB under at 0.6 → ≈ 21
  cue(T10.m1, "click"),
  cue(T10.beautiful, "sparkle-twinkle", 0.35), // measured 16.8 dB under at 0.5 → ≈ 20
  cue(T10.crowd, "pop-small"),
  cue(T10.absence, "pop"),
  cue(T10.starting, "marker"),
  cue(T10.almighty, "pop-small"),
  cue(T10.ruthDent, "pop"),
  ...SOUNDS.flatMap((s, i) => [cue(HOLD2.at + AT_SPEED[i], s.file), cue(HOLD2.at + SPACED[i], s.file)]),
  cue(X2.from + 0.1, "whoosh"),
  cue(T10.expensive, "pop-small"),
  cue(T10.move, "whoosh-soft"),
  cue(T10.tray, "pop"),
  cue(T10.loudest, "marker"),
  cue(T10.bundled, "swipe"),
  cue(T10.accurate, "pop"),
];
