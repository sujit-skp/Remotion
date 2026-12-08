// Story 15 v2 · ACT 8 (Part 8): "First comes the replacement smile." → "…in bright overhead lighting." (Claude, 2026-12-01)
// Gateway-travel style: zoom in on Owen's face and back out (same room); dive into Owen's fear cloud → the hallway.
//  A  DINNER (continues Part 7's last frame): ① THE REPLACEMENT SMILE — face close-up: corners up, upper teeth, the ring
//     of muscles, warm crinkles → DUCHENNE SMILE (real portrait of Duchenne + his smile plates) → warmth · openness ·
//     safety → the brain hits the brakes: upper lip tight, sealed, a thin press → Nina reads POLITE DISTANCE? SMUG?
//     ANNOYED? INSINCERE? and steps away → "he doesn't like me" vs Owen's fear cloud (his incisors).
//  B  dive into the fear cloud → HALLWAY: ② THE HAND SHIELD — coworker's joke, mouth opens, hand shoots up, chin drops,
//     head turns away → PERMANENT REFLEX → the laugh gets censored. ③ EYE-CONTACT DRIFT — the mouth sits in the middle of
//     the other person's field of vision → Owen breaks eye contact early, glances aside, tilts away from the ceiling light.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT7_END } from "./act7";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, Nina, O, Owen, PAL, Person } from "./lib/cast";
import { Cloud, DayChip, T, TeethRow, fit, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { SOCIAL, SOCIAL_W, SocialSpaces } from "./lib/sets";
import { Travel, TravelShot, travelEnd } from "./lib/travel";
import { SvgImg } from "./lib/ui";
import { CamKey, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT7_END;
export const T8 = {
  first: at("First comes the replacement smile", a0),
  amused: at("genuinely amused", a0),
  program: at("natural program", a0),
  corners: at("corners of your mouth", a0),
  upper: at("upper teeth", a0),
  ring: at("ring of muscles", a0),
  crinkles: at("warm crinkles", a0),
  psych: at("Psychologists call this", a0),
  duchenne: at("Duchenne smile", a0),
  signal: at("universal human signal", a0),
  warmth: at("warmth openness and safety", a0),
  fraction: at("fraction of a second before", a0),
  brakes: at("hits the brakes", a0),
  lip: at("upper lip tight", a0),
  blanket: at("blanket your teeth", a0),
  sealed: at("sealed shut", a0),
  press: at("horizontal press", a0),
  miscomm: at("tragic miscommunication", a0),
  closed: at("closed suppressed smile", a0),
  cheeks: at("cheeks cant lift", a0),
  polite: at("polite distance smugness", a0),
  annoy: at("mild annoyance", a0),
  insincere: at("insincerity", a0),
  walk: at("walk away from conversations", a0),
  like: at("didnt really like them", a0),
  terrified: at("terrified of showing", a0),
  incisorsEnd: endOf("showing your incisors", a0),
  second: at("Second comes the hand shield", a0),
  joke: at("hilarious joke", a0),
  opens: at("mouth opens", a0),
  hand: at("hand shoots up", a0),
  chin: at("drop your chin", a0),
  turn: at("turn your head away", a0),
  months: at("Over months", a0),
  reflex: at("permanent muscle reflex", a0),
  laugh: at("dont just laugh anymore", a0),
  censor: at("censor your own laugh", a0),
  third: at("Third comes eye contact drift", a0),
  face: at("Face to face conversation", a0),
  center: at("center of the other", a0),
  shame: at("shame takes hold", a0),
  steer: at("steer their gaze", a0),
  early: at("breaking eye contact early", a0),
  side: at("glancing off to the side", a0),
  tilt: at("tilting your face", a0),
  light: at("overhead lighting", a0),
};
export const ACT8_END = mid("overhead lighting", "Fourth comes compressed speech", a0);
const TB = SOCIAL.table;
const OWEN_X = TB - 230;
const NINA_X = TB + 250;
const HALL = SOCIAL.hall;
const OWEN_H = HALL - 260;
const CO_H = HALL + 250;
const FACE = { x: OWEN_X, y: 330 } as const;
const FEAR = { x: OWEN_X - 40, y: 165, w: 300, h: 200 } as const;
const T_FEAR: Travel = { kind: "circle", start: T8.incisorsEnd - 0.35, dur: 1.2, x: FEAR.x, y: FEAR.y, r: 80, rim: "#8fd3ff", flash: "#ffffff", innerBg: "#e5ece8", lines: true };

// ================================================================== helpers
const Pill: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly c?: string }> = ({ x, y, t, p, size = 40, fill = PAL.paper, c = PAL.navy }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 48;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={16} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.36} t={t} size={size} c={c} />
      </g>
    </L>
  );
};
const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string }> = ({ item, x, y, w, h, p, t, label }) => {
  const id = `f8${useSid()}`;
  if (p <= 0.01) return null;
  const z = lerp(1, 1.08, clamp01(t));
  const credit = `Image: ${item.credit}`;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2 - 12} y={-h / 2 - 12} width={w + 24} height={h + 24} rx={8} fill="#ffffff" {...O} strokeWidth={2.6} />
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
            <rect x={-textW(label, 24) / 2 - 14} y={h / 2 - 16} width={textW(label, 24) + 28} height={38} rx={11} fill={PAL.paper} {...O} strokeWidth={2.2} />
            <T x={0} y={h / 2 + 11} t={label} size={24} c={PAL.navy} />
          </g>
        )}
        <T x={0} y={h / 2 + (label ? 44 : 32)} t={credit} size={fit(credit, w + 40, 15, "hand")} c="#5b6070" hand />
      </g>
    </L>
  );
};
/** Small label pinned near Owen's face (world coords), used in the face close-up. */
const Tag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly tx: number; readonly ty: number }> = ({ x, y, t, p, tx, ty }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)}>
      <path d={`M ${x} ${y} L ${tx} ${ty}`} stroke="#d8342c" strokeWidth={3} />
      <circle cx={tx} cy={ty} r={5} fill="#d8342c" />
      <rect x={x - textW(t, 20) / 2 - 10} y={y - 18} width={textW(t, 20) + 20} height={30} rx={9} fill={PAL.paper} stroke={INK} strokeWidth={1.8} />
      <T x={x} y={y + 4} t={t} size={20} c={PAL.navy} />
    </g>
  );

// ================================================================== the whole part: one SocialSpaces world
const KEYS: readonly CamKey[] = [
  [ACT7_END, 1.15, TB, 480],
  [T8.program - 0.6, 1.15, TB, 480],
  [T8.program + 0.4, 2.3, FACE.x, FACE.y + 10],
  [T8.crinkles + 1.0, 2.3, FACE.x, FACE.y + 10],
  [T8.duchenne - 0.2, 1.15, TB - 100, 480],
  [T8.fraction, 1.15, TB - 100, 480],
  [T8.lip - 0.5, 2.3, FACE.x, FACE.y + 10],
  [T8.press + 1.0, 2.3, FACE.x, FACE.y + 10],
  [T8.miscomm + 0.4, 1.15, TB, 480],
  [T8.terrified + 0.6, 1.15, TB, 440],
  [T_FEAR.start, 1.15, TB, 440],
  [travelEnd(T_FEAR), 1.2, HALL, 500],
  [T8.months - 0.2, 1.2, HALL, 500],
  [T8.months + 0.6, 1.2, HALL, 500],
  [T8.third - 0.2, 1.2, HALL, 500],
  [T8.center, 1.35, HALL - 20, 420],
  [T8.shame, 1.35, HALL - 20, 420],
  [T8.early, 1.2, HALL, 500],
  [ACT8_END + 1, 1.2, HALL, 500],
];
const Part8: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT7_END, ACT7_END + 0.4); // Part 7's last overlays fade
  const brake = now > T8.lip - 0.2;
  const closeOff = 1 - ease(now, T8.lip - 0.5, T8.lip) * (1 - ease(now, T8.miscomm, T8.miscomm + 0.4));
  const ninaStep = ease(now, T8.walk, T8.walk + 1.4) * 330;
  const handUp = now > T8.hand - 0.1 && now < T8.third;
  const chinDown = now > T8.chin && now < T8.months;
  const turned = (now > T8.turn && now < T8.months) || (now > T8.side && now < ACT8_END + 1);
  const tiltDeg = now > T8.tilt ? -6 * ease(now, T8.tilt, T8.tilt + 0.5) : 0;
  const world = (ts: number) => {
    const inHall = ts >= T_FEAR.start + T_FEAR.dur / 2;
    return (
      <SocialSpaces>
        {/* ---------- dinner table */}
        {[TB - 120, TB + 120].map((px, i) => (
          <ellipse key={i} cx={px} cy={FEET - 276} rx={56} ry={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
        ))}
        <Framed item={ARCHIVE.duchenneDeBoulognePortrait} x={2030} y={300} w={130} h={186} p={pop(now, T8.duchenne - 0.1) * closeOff} t={(now - T8.duchenne) / 6} label="DUCHENNE" />
        <Framed item={ARCHIVE.duchenneFalseSmileWellcome} x={2230} y={300} w={150} h={186} p={pop(now, T8.duchenne + 0.3) * closeOff} t={(now - T8.duchenne) / 6} label="SMILE STUDY" />
        {!inHall && (
          <Owen
            x={OWEN_X}
            y={FEET}
            scale={CAST_S}
            facing={1}
            expression={now < T8.amused - 0.2 ? "worried" : now < T8.brakes ? "happy" : now < T8.terrified ? "neutral" : "worried"}
            teeth="redgums"
            closedSmile={brake}
          />
        )}
        {!inHall && <Nina x={NINA_X + 90 * ease(now, T8.program - 0.6, T8.program + 0.4) + ninaStep} y={FEET} scale={CAST_S} facing={ninaStep > 40 && now < T8.like ? 1 : -1} expression={now > T8.polite ? "worried" : "neutral"} />}
        {[1, 2, 3, 4, 5].map((n, i) => {
          const keep = n === 1 ? 1 - ease(now, T8.amused - 0.3, T8.amused) : lead;
          return keep > 0.01 ? (
            <g key={n} transform={`translate(${TB + 520} ${230 + i * 85})`} opacity={keep}>
              <circle r={36} fill={n === 1 && now > T8.first ? "#ffe1dc" : PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={0} y={14} t={`${n}`} size={40} c="#b23a2a" />
            </g>
          ) : null;
        })}
        {/* face close-up tags (real smile) */}
        <Tag x={FACE.x - 230} y={FACE.y + 70} t="CORNERS UP" p={pop(now, T8.corners) * (1 - ease(now, T8.duchenne - 0.4, T8.duchenne))} tx={FACE.x - 30} ty={FACE.y + 40} />
        <Tag x={FACE.x + 230} y={FACE.y + 70} t="UPPER TEETH" p={pop(now, T8.upper) * (1 - ease(now, T8.duchenne - 0.4, T8.duchenne))} tx={FACE.x + 6} ty={FACE.y + 48} />
        <Tag x={FACE.x + 230} y={FACE.y - 90} t="EYE MUSCLES" p={pop(now, T8.ring) * (1 - ease(now, T8.duchenne - 0.4, T8.duchenne))} tx={FACE.x + 22} ty={FACE.y - 20} />
        {now > T8.crinkles - 0.1 && now < T8.duchenne && [-1, 1].map((s) => (
          <g key={s} stroke={INK} strokeWidth={2} fill="none" opacity={ease(now, T8.crinkles - 0.1, T8.crinkles + 0.3)}>
            <path d={`M ${FACE.x + s * 46} ${FACE.y - 24} l ${s * 14} -8 M ${FACE.x + s * 48} ${FACE.y - 16} l ${s * 16} 0 M ${FACE.x + s * 46} ${FACE.y - 8} l ${s * 14} 8`} />
          </g>
        ))}
        <Tag x={FACE.x - 230} y={FACE.y - 90} t="WARM CRINKLES" p={pop(now, T8.crinkles) * (1 - ease(now, T8.duchenne - 0.4, T8.duchenne))} tx={FACE.x - 50} ty={FACE.y - 16} />
        {/* the brakes */}
        {now > T8.brakes - 0.1 && now < T8.miscomm && (
          <g transform={`translate(${FACE.x + 180} ${FACE.y - 110})`} opacity={ease(now, T8.brakes - 0.1, T8.brakes + 0.2) * (1 - ease(now, T8.miscomm - 0.3, T8.miscomm))}>
            <path d="M -40 -16 L -16 -40 L 16 -40 L 40 -16 L 40 16 L 16 40 L -16 40 L -40 16 Z" fill="#d8342c" stroke={INK} strokeWidth={2.4} />
            <T x={0} y={8} t="STOP" size={22} c="#ffffff" />
          </g>
        )}
        <Tag x={FACE.x - 230} y={FACE.y + 70} t="UPPER LIP TIGHT" p={pop(now, T8.lip) * (1 - ease(now, T8.miscomm - 0.3, T8.miscomm))} tx={FACE.x - 20} ty={FACE.y + 36} />
        <Tag x={FACE.x + 230} y={FACE.y + 70} t="TEETH HIDDEN" p={pop(now, T8.blanket) * (1 - ease(now, T8.miscomm - 0.3, T8.miscomm))} tx={FACE.x + 10} ty={FACE.y + 40} />
        <Tag x={FACE.x - 230} y={FACE.y - 90} t="A THIN PRESS" p={pop(now, T8.press) * (1 - ease(now, T8.miscomm - 0.3, T8.miscomm))} tx={FACE.x - 10} ty={FACE.y + 30} />
        {/* how Nina reads it */}
        <Cloud x={NINA_X + 120} y={150} w={420} h={210} p={now > T8.polite - 0.1 ? pop(now, T8.polite) * (1 - ease(now, T8.terrified - 0.3, T8.terrified)) : 0} from={{ x: NINA_X + 40, y: FEET - 640 }}>
          {[
            { t: T8.polite, s: "DISTANT? SMUG?" },
            { t: T8.annoy, s: "ANNOYED?" },
            { t: T8.insincere, s: "INSINCERE?" },
            { t: T8.like, s: "HE DOESN'T LIKE ME" },
          ].map((c, i, arr) => (
            <T key={c.s} x={NINA_X + 120} y={164} t={c.s} size={fit(c.s, 360, 36)} c="#b23a2a" o={ease(now, c.t - 0.1, c.t + 0.2) * (1 - ease(now, (arr[i + 1]?.t ?? 1e9) - 0.2, arr[i + 1]?.t ?? 1e9))} />
          ))}
        </Cloud>
        {/* Owen's fear: his incisors (the gateway to the hallway) */}
        <Cloud x={FEAR.x} y={FEAR.y} w={FEAR.w} h={FEAR.h} p={now > T8.terrified - 0.1 ? pop(now, T8.terrified) : 0} from={{ x: OWEN_X - 40, y: FEET - 650 }}>
          <TeethRow x={FEAR.x} y={FEAR.y + 6} s={0.6} />
          <T x={FEAR.x + 110} y={FEAR.y - 30} t="!" size={60} c="#d8342c" />
        </Cloud>
        {/* ---------- hallway: coworker + ceiling light */}
        <g {...O} strokeWidth={2.4}>
          <path d={`M ${HALL} -80 L ${HALL} 70`} />
          <path d={`M ${HALL - 70} 120 L ${HALL - 40} 70 L ${HALL + 40} 70 L ${HALL + 70} 120 Z`} fill="#fff2b8" />
        </g>
        {now > T8.tilt - 0.2 && <path d={`M ${HALL - 60} 124 L ${HALL - 300} ${FEET - 40} L ${HALL + 300} ${FEET - 40} L ${HALL + 60} 124 Z`} fill="#fff7cc" opacity={0.35 * ease(now, T8.tilt - 0.2, T8.light + 0.4)} stroke="none" />}
        <Person n={3} x={CO_H} y={FEET} scale={CAST_S} facing={-1} expression={now > T8.joke - 0.2 && now < T8.months ? "grin" : "neutral"} />
        {inHall && (
          <g transform={`rotate(${tiltDeg} ${OWEN_H} ${FEET})`}>
            <g transform={chinDown ? `translate(0 10)` : undefined}>
              <Owen
                x={OWEN_H}
                y={FEET}
                scale={CAST_S}
                facing={turned ? -1 : 1}
                expression={now > T8.opens - 0.1 && now < T8.hand ? "happy" : now > T8.tilt - 0.1 ? "embarrassed" : now > T8.third ? "worried" : "embarrassed"}
                teeth="redgums"
                handOverMouth={handUp}
                closedSmile={!handUp && now > T8.reflex}
              />
            </g>
          </g>
        )}
        {now > T8.joke - 0.2 && now < T8.months && (
          <g opacity={ease(now, T8.joke - 0.2, T8.joke + 0.2) * (1 - ease(now, T8.months - 0.3, T8.months))}>
            <rect x={CO_H - 20} y={130} width={230} height={86} rx={20} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
            <T x={CO_H + 95} y={186} t="...AND THEN!" size={34} c={PAL.navy} />
          </g>
        )}
        {/* censored laugh */}
        {now > T8.laugh - 0.1 && now < T8.third && (
          <g opacity={ease(now, T8.laugh - 0.1, T8.laugh + 0.2) * (1 - ease(now, T8.third - 0.3, T8.third))}>
            <T x={OWEN_H} y={160} t="HA HA HA" size={56} c={PAL.navy} />
            <rect x={OWEN_H - 140} y={108} width={280 * ease(now, T8.censor, T8.censor + 0.5)} height={66} fill={INK} />
          </g>
        )}
        {/* field of vision → the mouth in the middle */}
        {now > T8.center - 0.2 && now < T8.early && (
          <g opacity={ease(now, T8.center - 0.2, T8.center + 0.3) * (1 - ease(now, T8.early - 0.3, T8.early))}>
            <path d={`M ${CO_H - 30} ${FEET - 600} L ${OWEN_H + 40} ${FEET - 680} L ${OWEN_H + 40} ${FEET - 440} Z`} fill="#ffd23f" opacity={0.28} stroke="none" />
            <circle cx={OWEN_H + 18} cy={FEET - 548} r={30} fill="none" stroke="#d8342c" strokeWidth={5} />
          </g>
        )}
        {/* eye contact: a gaze line that breaks early, then drifts aside */}
        {now > T8.face - 0.2 && now < ACT8_END + 1 && (
          <g opacity={ease(now, T8.face - 0.2, T8.face + 0.3)} stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 9" fill="none">
            <path d={`M ${CO_H - 30} ${FEET - 600} L ${lerp(OWEN_H + 30, CO_H - 160, ease(now, T8.early, T8.early + 0.6))} ${FEET - 600}`} />
            {now > T8.side && <path d={`M ${OWEN_H - 30} ${FEET - 600} L ${OWEN_H - 220} ${FEET - 660}`} stroke="#d8342c" strokeDasharray="none" />}
          </g>
        )}
      </SocialSpaces>
    );
  };
  return (
    <>
      <TravelShot now={now} keys={KEYS} worldW={SOCIAL_W} shot="social8" travels={[T_FEAR]} render={world} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={96} t="FIVE QUIET SHIFTS" p={1 - ease(now, T8.first - 0.2, T8.first)} size={44} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="1 · THE REPLACEMENT SMILE" p={pop(now, T8.first) * (1 - ease(now, T8.program - 0.4, T8.program))} size={44} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={1000} t="THE DUCHENNE SMILE" p={pop(now, T8.duchenne) * (1 - ease(now, T8.signal - 0.2, T8.signal))} size={42} />
        <Pill x={960} y={1000} t="WARMTH · OPENNESS · SAFETY" p={pop(now, T8.warmth) * (1 - ease(now, T8.fraction - 0.2, T8.fraction))} size={42} />
        <Pill x={960} y={1000} t="THE BRAIN HITS THE BRAKES" p={pop(now, T8.brakes) * (1 - ease(now, T8.lip - 0.6, T8.lip - 0.4))} size={42} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="A TRAGIC MISCOMMUNICATION" p={pop(now, T8.miscomm) * (1 - ease(now, T8.polite - 0.3, T8.polite))} size={42} />
        <Pill x={960} y={96} t="2 · THE HAND SHIELD" p={pop(now, T8.second) * (1 - ease(now, T8.joke - 0.3, T8.joke))} size={44} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="A PERMANENT REFLEX" p={pop(now, T8.reflex) * (1 - ease(now, T8.laugh - 0.3, T8.laugh))} size={42} />
        <Pill x={960} y={96} t="3 · EYE-CONTACT DRIFT" p={pop(now, T8.third) * (1 - ease(now, T8.center - 0.3, T8.center))} size={44} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="BREAK EYE CONTACT EARLY" p={pop(now, T8.early) * (1 - ease(now, T8.side - 0.2, T8.side))} size={40} />
        <Pill x={960} y={96} t="GLANCE OFF TO THE SIDE" p={pop(now, T8.side) * (1 - ease(now, T8.tilt - 0.2, T8.tilt))} size={40} />
        <Pill x={960} y={96} t="TILT AWAY FROM THE LIGHT" p={pop(now, T8.tilt)} size={40} />
      </svg>
      <DayChip t="MONTH 4–6" p={1} />
    </>
  );
};

export const ACT8_SCENES = [mkScene("A8-Social", ACT7_END, ACT8_END, Part8)];

export const ACT8_SFX: SfxCue[] = [
  cue(T8.first, "ding"),
  cue(T8.program - 0.5, "whoosh-soft"),
  cue(T8.corners, "pop-small"),
  cue(T8.upper, "pop-small"),
  cue(T8.ring, "pop-small"),
  cue(T8.crinkles, "sparkle-twinkle"),
  cue(T8.duchenne - 0.2, "whoosh-soft"),
  cue(T8.duchenne, "camera-shutter"),
  cue(T8.warmth, "pop"),
  cue(T8.brakes, "slam", 0.4),
  cue(T8.lip - 0.4, "whoosh-soft"),
  cue(T8.blanket, "pop-small"),
  cue(T8.press, "click"),
  cue(T8.miscomm, "whoosh-soft"),
  cue(T8.polite, "pop-small"),
  cue(T8.annoy, "pop-small"),
  cue(T8.insincere, "pop-small"),
  cue(T8.walk, "footsteps"),
  cue(T8.terrified, "pop"),
  cue(T_FEAR.start + 0.05, "whoosh"),
  cue(T8.second, "ding"),
  cue(T8.joke, "pop-small"),
  cue(T8.hand, "swipe"),
  cue(T8.turn, "swipe"),
  cue(T8.reflex, "click"),
  cue(T8.censor, "marker"),
  cue(T8.third, "ding"),
  cue(T8.center, "pop-small"),
  cue(T8.early, "swipe"),
  cue(T8.side, "swipe"),
  cue(T8.tilt, "click"),
];
