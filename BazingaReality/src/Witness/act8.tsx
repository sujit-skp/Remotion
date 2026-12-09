// Story 17 · ACT 8 = PART 8 ("Probably stapled to the bag." → "…how much attention they thought they'd paid.")
// Claude, 2026-12-09.
//  join  Part 7 ends in the depot on HOLD ON → the same frame continues (the freeze clears at "Neil said…"):
//  A  DEPOT: on Neil's sheet: SHOP · STAPLED ✓ → WHEN DID IT COME OFF? → DASHBOARD? · two little films: TEAR & TOSS /
//     CAUGHT IN A LIE? · each ≈ $6 of animation · the pencil holds the power → DIVE into the sheet ("a rule") →
//  B  OFFICE: Flow s30 (label every line) · Nina's cork board: RECEIPT ON DASHBOARD — reason: Neil, after hearing
//     about a reflection → ? · DRIVER LOOKING DOWN — reason: Bea's statement → KEEP · WHEN FIRST SAID? · COLLISION —
//     reason: both messages, the damage, Neil, the film → CARRIES WEIGHT · Nina calls Bea (Flow s31) · "Thanks, the
//     gentleman across the street saw the same thing." · THE MOST EXPENSIVE MISTAKE → DIVE into the photo frame →
//  C  RECOGNITION ROOM (chapter: How certainty travels backwards): Flow s32 → the class photo (drawn, blurry) · the
//     third kid from the left · "Brilliant…" · the ears · "Interesting." · same photo, same ears · EASY? meter drops ·
//     Gary Wells (real photo, public domain) & Amy Bradfield · a lineup (Flow s33) without the person seen · any pick ✗
//     · ✓ CONFIRMED → CERTAINTY ↑ · VIEW ↑ · ATTENTION ↑.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT7_END, DEPOT_CLEAR, DEPOT_KEYS, DepotScene } from "./act7";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, Nina, O, PAL, PENCIL } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { SHEET7, W7 } from "./lib/sets7";
import { CLASS, CORK, ClassPhoto, DESK8, FLOOR8, LINEUP, NINA8_X, OFLOW, Office, RECOG_HOST, Recog, Silhouette, W8, WELLS, kidAt } from "./lib/sets8";
import { crossScene, gateRect } from "./lib/travel";
import { SvgImg } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT7_END;
const wince = at("Suppose instead I wince", a0);
const r2keep = at("Keep it, and find out", a0);
export const T8 = {
  stapled: at("Probably stapled to the bag", a0),
  remembered: at("Neil said he remembered the staple", a0),
  never: at("He never told us when he took it off", a0),
  film: at("a whole little film", a0),
  lie: at("caught in a lie", a0),
  six: at("six dollars' worth of animation", a0),
  power: at("an uncomfortable amount of power", a0),
  rule: at("So let's give Nina a rule", a0),
  every: at("Every time she draws a line", a0),
  label: at("label the line with the reason", a0),
  r1: at("Receipt on dashboard", a0),
  r1why: at("Neil suggested it after hearing", a0),
  r1q: at("Put a question mark there", a0),
  r2: at("Driver looking down", a0),
  r2why: at("Bee's statement", a0),
  r2keep,
  r3: at("Collision", r2keep),
  r3why: at("Both early messages", a0),
  r3w: at("That line can carry some weight", a0),
  calls: at("Nina calls Bee back", a0),
  howSure: at("how sure Bee is", a0),
  mistake: at("the most expensive mistake", a0),
  thanks: at("Thanks, the gentleman", a0),
  school: at("identify an old school friend", a0),
  third: at("third kid from the left", a0),
  brilliant: at("Brilliant, even his brother", a0),
  lovely: at("Lovely feeling", a0),
  easy: at("how easy he was to recognise", a0),
  ears: at("Unmistakable ears", a0),
  wince,
  interesting: at("Interesting", wince),
  samePhoto: at("Same photograph", a0),
  sameEars: at("Same ears", a0),
  howEasy: at("How easy did that decision feel now", a0),
  wells: at("Gary Wells and Amy Bradfield", a0),
  absent: at("was absent from the lineup", a0),
  brutal: at("a rather brutal advantage", a0),
  know: at("They know a selection is wrong", a0),
  confirm: at("When witnesses got confirmation", a0),
  certain: at("How certain they remembered being", a0),
  view: at("How good a view", a0),
  attention: at("how much attention", a0),
};
export const ACT8_END = mid("thought they'd paid", "That's a remarkable direction", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const R1 = { from: T8.rule - 0.35, to: T8.rule + 0.55 }; // into Neil's sheet → Nina's office
const R2 = { from: T8.school - 0.45, to: T8.school + 0.45 }; // into the office photo frame → the recognition room

// ================================================================== A · DEPOT (continued)
const SX = SHEET7.x;
const SY = SHEET7.y;

const Depot8: React.FC<{ readonly now: number }> = ({ now }) => {
  const line = box(now, T8.remembered, T8.film - 0.2);
  const films = box(now, T8.film, R1.from + 0.2);
  const lieO = ease(now, T8.lie - 0.1, T8.lie + 0.3);
  const six = ease(now, T8.six, T8.six + 0.4);
  const pencil = box(now, T8.power, 1e9);
  return (
    <>
      <DepotScene now={now} />
      <SafeShot now={now} keys={DEPOT_KEYS} worldW={W7} shot="tw-depot8">
        {now > DEPOT_CLEAR && (
          <L kind="overlay">
            <g>
              {/* SHOP · STAPLED → ? → DASHBOARD? */}
              {line > 0.01 && (
                <g opacity={Math.min(1, line * 1.6)}>
                  <rect x={SX + 60} y={SY + 120} width={300} height={200} rx={14} fill="#ffffff" stroke={PENCIL.neil} strokeWidth={3} />
                  <path d={`M ${SX + 150} ${SY + 290} L ${SX + 156} ${SY + 210} L ${SX + 264} ${SY + 210} L ${SX + 270} ${SY + 290} Z`} fill="#d8b27e" stroke={INK} strokeWidth={2} />
                  <rect x={SX + 186} y={SY + 220} width={48} height={56} rx={2} fill="#ffffff" stroke={INK} strokeWidth={2} />
                  <path d={`M ${SX + 196} ${SY + 214} L ${SX + 224} ${SY + 214}`} stroke="#6b6f78" strokeWidth={6} />
                  <T x={SX + 210} y={SY + 168} t="SHOP · STAPLED" size={30} c={PENCIL.neil} />
                  <path d={`M ${SX + 380} ${SY + 220} L ${SX + 760} ${SY + 220}`} stroke={INK} strokeWidth={4} strokeDasharray="14 10" />
                  <T x={SX + 570} y={SY + 190} t="?" size={70} c={RED} o={ease(now, T8.never, T8.never + 0.3)} />
                  <T x={SX + 570} y={SY + 290} t="WHEN DID IT COME OFF?" size={30} c={PAL.navy} o={ease(now, T8.never, T8.never + 0.3)} />
                  <rect x={SX + 780} y={SY + 120} width={340} height={200} rx={14} fill="#ffffff" stroke={INK} strokeWidth={2} strokeDasharray="10 8" />
                  <T x={SX + 950} y={SY + 230} t="DASHBOARD?" size={36} c={GRAPHITE} />
                </g>
              )}
              {/* two little films, each about six dollars of animation */}
              {films > 0.01 && (
                <g opacity={Math.min(1, films * 1.6)}>
                  {[0, 1].map((v) => {
                    const x0 = SX + 70 + v * 560;
                    const o = v === 1 ? lieO : 1;
                    return (
                      <g key={v} opacity={o}>
                        <rect x={x0} y={SY + 100} width={500} height={190} rx={10} fill="#2b2d33" stroke={INK} strokeWidth={2} />
                        {[0, 1, 2].map((f) => (
                          <rect key={f} x={x0 + 20 + f * 160} y={SY + 120} width={140} height={150} rx={6} fill="#fffaf0" stroke="none" />
                        ))}
                        {v === 0 ? (
                          <g>
                            <rect x={x0 + 60} y={SY + 170} width={50} height={64} rx={4} fill="#d8b27e" stroke={INK} strokeWidth={2} />
                            <rect x={x0 + 210} y={SY + 150} width={40} height={50} rx={2} fill="#ffffff" stroke={INK} strokeWidth={2} transform={`rotate(-20 ${x0 + 230} ${SY + 175})`} />
                            <path d={`M ${x0 + 340} ${SY + 240} Q ${x0 + 400} ${SY + 180} ${x0 + 460} ${SY + 210} L ${x0 + 460} ${SY + 240} Z`} fill="#3d405b" stroke={INK} strokeWidth={2} />
                            <rect x={x0 + 390} y={SY + 190} width={34} height={22} rx={2} fill="#ffffff" stroke={INK} strokeWidth={2} />
                          </g>
                        ) : (
                          <g transform={`translate(${x0 + 250} ${SY + 195}) rotate(-10)`}>
                            <rect x={-210} y={-40} width={420} height={80} rx={12} fill="#ffe1dc" stroke={RED} strokeWidth={5} />
                            <T x={0} y={16} t="CAUGHT IN A LIE?" size={42} c="#c0392b" />
                          </g>
                        )}
                        <T x={x0 + 250} y={SY + 330} t={v === 0 ? "TEAR · TOSS · DASHBOARD" : "A LIE?"} size={30} c={PAL.navy} />
                        {six > 0.01 && (
                          <g transform={`translate(${x0 + 470} ${SY + 96}) rotate(12)`} opacity={six}>
                            <circle r={40} fill="#ffd23f" stroke={INK} strokeWidth={2.4} />
                            <T x={0} y={14} t="$6" size={38} c={PAL.navy} />
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              )}
              {/* the person with the pencil */}
              {pencil > 0.01 && (
                <g transform={`translate(${SX + SHEET7.w - 120} ${SY + SHEET7.h - 60}) rotate(-30) scale(${Math.min(1.05, pencil)})`} opacity={Math.min(1, pencil * 1.6)}>
                  <rect x={-12} y={-90} width={24} height={150} rx={4} fill={PAL.mustard} stroke={INK} strokeWidth={2} />
                  <path d="M -12 60 L 0 92 L 12 60 Z" fill="#f1d9a8" stroke={INK} strokeWidth={2} />
                </g>
              )}
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="PROBABLY STAPLED TO THE BAG" p={box(now, T8.stapled, T8.remembered + 0.2)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="EITHER VERSION ≈ $6" p={box(now, T8.six + 0.3, T8.power)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="POWER TO WHOEVER DRAWS" p={box(now, T8.power + 0.3, R1.from)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== B · NINA'S OFFICE
const OFFICE_KEYS: readonly CamKey[] = [[R1.to, 1.0, 960, 540]];
const FLOW_RULE = flowMedia(30);
const FLOW_CALL = flowMedia(31);
const ROWS8 = [
  { ev: "RECEIPT ON DASHBOARD", at: T8.r1, why: ["Neil suggested it after", "hearing about a reflection"], whyAt: T8.r1why, mark: "?", markAt: T8.r1q, c: RED },
  { ev: "DRIVER LOOKING DOWN", at: T8.r2, why: ["Bea's statement"], whyAt: T8.r2why, mark: "KEEP · WHEN FIRST SAID?", markAt: T8.r2keep, c: "#e0601f" },
  { ev: "COLLISION", at: T8.r3, why: ["both messages, the damage,", "Neil's account, the film"], whyAt: T8.r3why, mark: "CARRIES WEIGHT", markAt: T8.r3w, c: "#2f6f3f" },
] as const;

export const Handset: React.FC = () => <path d="M -26 -10 Q -30 -30 -10 -30 L 10 -30 Q 30 -30 26 -10 L 18 -6 Q 14 -18 0 -18 Q -14 -18 -18 -6 Z" fill="#2b2d33" stroke={INK} strokeWidth={2} />;

const OfficeScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const calling = now > T8.calls - 0.1;
  let flow: React.ReactNode = null;
  const fr = { kind: "rect" as const, x: OFLOW.x, y: OFLOW.y, w: OFLOW.w, h: OFLOW.h, rx: 4 };
  if (FLOW_RULE && now < T8.calls - 0.2) flow = <MaskedClip now={now} at={R1.to} src={FLOW_RULE} shape={fr} rim="#5b5f6b" capScale={1.3} p={box(now, R1.to - 0.1, T8.calls - 0.55)} />;
  else if (FLOW_CALL && now > T8.calls - 0.3 && now < T8.thanks) flow = <MaskedClip now={now} at={T8.calls} src={FLOW_CALL} shape={fr} rim="#5b5f6b" capScale={1.3} p={box(now, T8.calls - 0.2, T8.thanks - 0.3)} />;
  const ruleO = box(now, R1.to - 0.1, T8.r1 - 0.3);
  const board = (
    <L kind="overlay">
      <g>
        {/* NINA'S RULE pinned in the middle of the empty board until the first line goes up */}
        {ruleO > 0.01 && (
          <g transform={`translate(${CORK.x + CORK.w / 2} ${CORK.y + CORK.h / 2}) rotate(-2)`} opacity={Math.min(1, ruleO * 1.6)}>
            <rect x={-330} y={-110} width={660} height={220} rx={14} fill="#fffaf0" stroke={INK} strokeWidth={2.4} />
            <circle cx={0} cy={-110} r={11} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
            <T x={0} y={-30} t="NINA'S RULE" size={34} c={GRAPHITE} />
            <T x={0} y={50} t="LABEL EVERY LINE" size={58} c={PAL.navy} o={ease(now, T8.every - 0.1, T8.every + 0.3)} />
          </g>
        )}
        {ROWS8.map((r, i) => {
          const y = CORK.y + 110 + i * 165;
          const ev = box(now, r.at, 1e9);
          if (ev <= 0.01) return null;
          const why = ease(now, r.whyAt - 0.1, r.whyAt + 0.3);
          const mk = ease(now, r.markAt - 0.1, r.markAt + 0.3);
          return (
            <g key={r.ev} opacity={Math.min(1, ev * 1.6)}>
              <rect x={CORK.x + 30} y={y - 50} width={370} height={100} rx={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
              <circle cx={CORK.x + 215} cy={y - 50} r={9} fill="#e0402f" stroke={INK} strokeWidth={1.6} />
              <T x={CORK.x + 215} y={y + 12} t={r.ev} size={28} c={PAL.navy} />
              <path d={`M ${CORK.x + 400} ${y} L ${CORK.x + 400 + 120 * why} ${y}`} stroke="#c0392b" strokeWidth={5} />
              {why > 0.01 && (
                <g opacity={why}>
                  <rect x={CORK.x + 520} y={y - 60} width={450} height={120} rx={10} fill="#fff8c9" stroke={INK} strokeWidth={2} />
                  <T x={CORK.x + 540} y={y - 24} t="REASON:" size={24} c={GRAPHITE} anchor="start" />
                  {r.why.map((w, k) => (
                    <T key={w} x={CORK.x + 540} y={y + 10 + k * 34} t={w} size={28} c={PAL.navy} anchor="start" hand />
                  ))}
                </g>
              )}
              {mk > 0.01 && (
                <g transform={`translate(${CORK.x + 900} ${y + 46}) rotate(-6)`} opacity={mk}>
                  <rect x={-(r.mark.length * 9 + 30)} y={-22} width={r.mark.length * 18 + 60} height={44} rx={10} fill="#ffffff" stroke={r.c} strokeWidth={4} />
                  <T x={0} y={10} t={r.mark} size={r.mark.length > 3 ? 26 : 36} c={r.c} />
                </g>
              )}
            </g>
          );
        })}
      </g>
    </L>
  );
  return (
    <>
      <SafeShot now={now} keys={OFFICE_KEYS} worldW={W8} shot="tw-office">
        <Office flow={flow} board={board}>
          <Nina x={NINA8_X} y={FLOOR8} scale={1.4} facing={-1} expression={now > T8.mistake ? "happy" : "neutral"} hold={calling ? <Handset /> : undefined} holdSpan={18} />
          {calling && <path d={`M ${NINA8_X - 10} ${FLOOR8 - 1.4 * 150} Q ${DESK8.x + 200} ${DESK8.top - 80} ${DESK8.x + 115} ${DESK8.top - 40}`} fill="none" stroke="#2b2d33" strokeWidth={3} />}
          <Speech x={1480} y={300} lines={["Thanks — the gentleman across", "the street saw the same thing."]} tx={NINA8_X - 30} ty={FLOOR8 - 1.4 * 340} p={box(now, T8.thanks, R2.from)} size={32} />
        </Office>
      </SafeShot>
      <Pill x={960} y={1000} t="NINA CALLS BEA BACK" p={box(now, T8.calls + 0.2, T8.mistake)} fill="#e9def5" />
      <Pill x={960} y={1000} t="THE MOST EXPENSIVE MISTAKE OF THE DAY" p={box(now, T8.mistake, R2.from)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== C · THE RECOGNITION ROOM
export const RECOG_KEYS: readonly CamKey[] = [[R2.to, 1.0, 960, 540]];
const FLOW_CLASS = flowMedia(32);
const FLOW_LINEUP = flowMedia(33);
const WELLS_SRC = "archive/tw/gary-wells.jpg";
const GAUGES = [
  { t: "CERTAINTY", at: T8.certain },
  { t: "VIEW", at: T8.view },
  { t: "ATTENTION", at: T8.attention },
] as const;

/** Part 9 puts "AFTER CAN REWRITE BEFORE" in this band: this pill clears just before it (after Part 8 ends). */
const FEEDBACK_HIDE = at("A comment made after a decision", ACT8_END) - 0.1;
export const RecogScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const drawn = now > T8.third - 0.4;
  const kid = kidAt(2);
  const happy = box(now, T8.brilliant, T8.wince);
  const ears = ease(now, T8.ears, T8.ears + 0.6) * (1 - ease(now, T8.wince, T8.wince + 0.5)) * 0.35;
  const meter = now < T8.wince ? ease(now, T8.easy, T8.easy + 1.0) * 0.92 : lerp(0.92, 0.35, ease(now, T8.howEasy, T8.howEasy + 1.2));
  const meterO = box(now, T8.easy, T8.wells - 0.2);
  const lineupFlow = FLOW_LINEUP && now > T8.wells - 0.6 && now < T8.absent + 0.2; // up with the wall (no grey screen)
  const sil = ease(now, T8.absent - 0.2, T8.absent + 0.3);
  const confirm = box(now, T8.confirm, 1e9);
  const photo = drawn ? (
    <g>
      <ClassPhoto blur bigEars={ears} />
      <g opacity={ease(now, T8.third, T8.third + 0.4)}>
        <circle cx={kid.x} cy={kid.y + 10} r={58} fill="none" stroke={happy > 0.01 ? "#3f8f4f" : "#e0601f"} strokeWidth={6} />
      </g>
      {now > T8.ears - 0.1 && now < T8.howEasy + 1.5 && (
        <g opacity={ease(now, T8.ears - 0.1, T8.ears + 0.3)}>
          <path d={`M ${kid.x - 60} ${kid.y - 60} L ${kid.x - 34} ${kid.y - 14} M ${kid.x + 60} ${kid.y - 60} L ${kid.x + 34} ${kid.y - 14}`} stroke="#e0601f" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
    </g>
  ) : FLOW_CLASS ? (
    <MaskedClip now={now} at={R2.from} src={FLOW_CLASS} shape={{ kind: "rect", x: CLASS.x + CLASS.w / 2, y: CLASS.y + CLASS.h / 2, w: CLASS.w, h: CLASS.h, rx: 2 }} rim="#f2c14e" capScale={1.4} p={1} />
  ) : null;
  const lineup = (
    <g>
      {lineupFlow ? (
        <MaskedClip now={now} at={T8.wells} src={FLOW_LINEUP} shape={{ kind: "rect", x: LINEUP.x + LINEUP.w / 2, y: LINEUP.y + LINEUP.h / 2, w: LINEUP.w - 40, h: LINEUP.h - 40, rx: 6 }} rim="#d5dbe5" capScale={1.4} p={box(now, T8.wells - 0.5, T8.absent - 0.2)} />
      ) : (
        sil > 0.01 && (
          <g opacity={sil}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <Silhouette key={i} x={LINEUP.x + 90 + i * 136} y={LINEUP.y + LINEUP.h - 12} n={i + 1} hi={now > T8.know ? ease(now, T8.know + i * 0.15, T8.know + 0.3 + i * 0.15) * (i === 3 ? 1 : 0) : 0} />
            ))}
            {now > T8.know && (
              <g opacity={ease(now, T8.know + 0.6, T8.know + 0.9)}>
                <circle cx={LINEUP.x + 90 + 3 * 136} cy={LINEUP.y + 90} r={40} fill="#ffffff" stroke={RED} strokeWidth={5} />
                <T x={LINEUP.x + 90 + 3 * 136} y={LINEUP.y + 106} t="✗" size={48} c={RED} />
              </g>
            )}
          </g>
        )
      )}
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={RECOG_KEYS} worldW={W8} shot="tw-recog">
        <Recog photo={photo} lineup={lineup} lineupO={ease(now, T8.wells - 0.6, T8.wells - 0.1)}>
          {/* Gary Wells (real photo, public domain) + Amy Bradfield */}
          {now > T8.wells - 0.1 && (
            <g opacity={ease(now, T8.wells - 0.1, T8.wells + 0.3)}>
              <rect x={WELLS.x - 12} y={WELLS.y - 12} width={WELLS.w + 24} height={WELLS.h + 24} rx={6} fill="#7a4e2d" {...O} strokeWidth={2.4} />
              <SvgImg src={WELLS_SRC} x={WELLS.x} y={WELLS.y} w={WELLS.w} h={WELLS.h} fit="slice" />
              <rect x={WELLS.x + WELLS.w + 30} y={WELLS.y + 20} width={500} height={56} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
              <T x={WELLS.x + WELLS.w + 280} y={WELLS.y + 60} t="GARY WELLS" size={32} c={PAL.navy} />
              <rect x={WELLS.x + WELLS.w + 30} y={WELLS.y + 92} width={500} height={56} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
              <T x={WELLS.x + WELLS.w + 280} y={WELLS.y + 132} t="& AMY BRADFIELD" size={32} c={PAL.navy} />
              <T x={WELLS.x + WELLS.w + 30} y={WELLS.y + 186} t="Photo: Gary Wells, public domain (Wikimedia Commons)" size={20} c={GRAPHITE} anchor="start" />
            </g>
          )}
          {/* how easy did it feel? */}
          {meterO > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, meterO * 1.6)}>
                <rect x={CLASS.x + 120} y={CLASS.y + CLASS.h + 50} width={480} height={70} rx={14} fill="#ffffff" {...O} strokeWidth={2.4} />
                <T x={CLASS.x + 150} y={CLASS.y + CLASS.h + 96} t="EASY?" size={30} c={PAL.navy} anchor="start" />
                <rect x={CLASS.x + 260} y={CLASS.y + CLASS.h + 74} width={310} height={24} rx={12} fill="#e9ecef" stroke={INK} strokeWidth={1.6} />
                <rect x={CLASS.x + 260} y={CLASS.y + CLASS.h + 74} width={310 * meter} height={24} rx={12} fill={now > T8.wince ? "#e0601f" : "#3f8f4f"} stroke="none" />
              </g>
            </L>
          )}
          {/* confirmation → certainty / view / attention go up */}
          {confirm > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, confirm * 1.6)}>
                <rect x={CLASS.x - 10} y={CLASS.y - 10} width={CLASS.w + 20} height={CLASS.h + 20} rx={10} fill="#ffffff" {...O} strokeWidth={3} />
                <g transform={`translate(${CLASS.x + CLASS.w / 2} ${CLASS.y + 70})`}>
                  <rect x={-200} y={-36} width={400} height={72} rx={14} fill="#eef7ee" stroke="#3f8f4f" strokeWidth={4} />
                  <T x={0} y={14} t="✓ “RIGHT PERSON”" size={36} c="#2f6f3f" />
                </g>
                {GAUGES.map((g, i) => {
                  const k = ease(now, g.at, g.at + 1.0);
                  return now > g.at - 0.1 ? (
                    <g key={g.t} opacity={ease(now, g.at - 0.1, g.at + 0.3)}>
                      <T x={CLASS.x + 40} y={CLASS.y + 180 + i * 95} t={g.t} size={34} c={PAL.navy} anchor="start" />
                      <rect x={CLASS.x + 300} y={CLASS.y + 156 + i * 95} width={360} height={30} rx={15} fill="#e9ecef" stroke={INK} strokeWidth={1.6} />
                      <rect x={CLASS.x + 300} y={CLASS.y + 156 + i * 95} width={360 * lerp(0.45, 0.95, k)} height={30} rx={15} fill="#3b6fd8" stroke="none" />
                      <T x={CLASS.x + 690} y={CLASS.y + 182 + i * 95} t="↑" size={40} c="#3b6fd8" o={k} />
                    </g>
                  ) : null;
                })}
              </g>
            </L>
          )}
          <HostLive now={now} x={RECOG_HOST.x} y={RECOG_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T8.wince && now < T8.wells ? "surprised" : "happy"} />
          <Speech x={1260} y={810} lines={["Brilliant — even his brother", "took longer than that."]} tx={RECOG_HOST.x - 20} ty={RECOG_HOST.y - 230} p={box(now, T8.brilliant, T8.lovely + 0.6)} size={30} />
          <Speech x={1130} y={800} lines={["Interesting."]} tx={RECOG_HOST.x - 20} ty={RECOG_HOST.y - 230} p={box(now, T8.interesting, T8.samePhoto + 0.4)} size={38} />
        </Recog>
      </SafeShot>
      <Pill x={960} y={96} t="HOW CERTAINTY TRAVELS BACKWARDS" p={box(now, R2.to, T8.third)} fill="#e9def5" />
      <Pill x={960} y={96} t="THE THIRD KID FROM THE LEFT" p={box(now, T8.third + 0.3, T8.brilliant)} fill="#fff1d6" />
      <Pill x={960} y={96} t="LOVELY FEELING" p={box(now, T8.lovely, T8.easy)} fill="#eef7ee" />
      <Pill x={960} y={96} t="UNMISTAKABLE EARS" p={box(now, T8.ears, T8.wince)} fill="#fff8c9" />
      <Pill x={960} y={96} t="SAME PHOTO · SAME EARS" p={box(now, T8.samePhoto, T8.howEasy)} fill="#dde8f7" />
      <Pill x={960} y={96} t="HOW EASY DOES IT FEEL NOW?" p={box(now, T8.howEasy + 0.2, T8.wells)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="THE PERSON SEEN: NOT IN THE LINEUP" p={box(now, T8.absent, T8.know)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="ANY PICK IS WRONG" p={box(now, T8.know + 0.3, T8.confirm)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="FEEDBACK CHANGES THE MEMORY OF IT" p={box(now, T8.certain + 0.4, FEEDBACK_HIDE)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const sheetPortal = gateRect(DEPOT_KEYS, R1.from, W7, SHEET7.x, SHEET7.y, SHEET7.w, SHEET7.h, 6);
const framePortal = gateRect(OFFICE_KEYS, R2.from, W8, OFLOW.x - OFLOW.w / 2, OFLOW.y - OFLOW.h / 2, OFLOW.w, OFLOW.h, 4);

export const ACT8_SCENES = [
  mkScene("tw-depot8", ACT7_END, R1.from, Depot8),
  crossScene("tw-dive-sheet", R1.from, R1.to, { outer: Depot8, inner: OfficeScene, portal: sheetPortal }),
  mkScene("tw-office", R1.to, R2.from, OfficeScene),
  crossScene("tw-dive-frame", R2.from, R2.to, { outer: OfficeScene, inner: RecogScene, portal: framePortal }),
  mkScene("tw-recog", R2.to, ACT8_END, RecogScene),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT8_SFX: SfxCue[] = [
  cue(T8.stapled, "pop-small"),
  cue(T8.never, "pop"),
  cue(T8.film, "swipe"),
  cue(T8.lie, "pop"),
  cue(T8.six, "ding", 0.35),
  cue(T8.power, "marker"),
  cue(R1.from + 0.1, "whoosh"),
  cue(T8.r1, "pop-small"),
  cue(T8.r1why, "marker"),
  cue(T8.r1q, "pop"),
  cue(T8.r2, "pop-small"),
  cue(T8.r2why, "marker"),
  cue(T8.r2keep, "click"),
  cue(T8.r3, "pop-small"),
  cue(T8.r3why, "marker"),
  cue(T8.r3w, "ding", 0.35),
  cue(T8.calls, "notification", 0.6),
  cue(T8.mistake, "pop"),
  cue(T8.thanks, "pop-small"),
  cue(R2.from + 0.1, "whoosh"),
  cue(T8.third, "click"),
  cue(T8.brilliant, "sparkle-twinkle", 0.5),
  cue(T8.ears, "pop"),
  cue(T8.wince, "swipe"),
  cue(T8.howEasy, "whoosh-soft"),
  cue(T8.wells, "click"),
  cue(T8.absent, "pop"),
  cue(T8.know + 0.6, "pop"),
  cue(T8.confirm, "ding", 0.35),
  cue(T8.certain, "pop-small"),
  cue(T8.view, "pop-small"),
  cue(T8.attention, "pop-small"),
];
