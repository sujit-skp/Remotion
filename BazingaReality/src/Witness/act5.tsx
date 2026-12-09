// Story 17 · ACT 5 = PART 5 ("So the researchers did something much more interesting…" → "…That would explain why he looked
// down.") Claude, 2026-12-09.
//  join  Part 4 ends on the lab screen (THE ANSWER 32 → 41 · THE PICTURE) → DIVE into the screen →
//  A  RESULTS HALL: 150 dots → three trays of 50 (SMASHED / HIT / NO SPEED QUESTION) · a week later (Flow s19) · BROKEN
//     GLASS? (Flow s18) NONE IN THE FILM · 16 / 7 / 6 dots light up · the other dots turn blue: 34 SAID NO · no magic
//     word · force → glass · a YES ☑ card: a vivid picture? or 51 % → yes? · decades of research → DIVE into the box →
//  B  PAVEMENT: Bea "I think so…" · Ruth's form: PHONE ☑ (Flow s20) · read tomorrow: the wobble is gone · Vic's memory
//     cloud: the master frame at the glint (untouched), the sun on the windscreen · Vic walks over: "something shiny…
//     could have been a screen" (Flow s21 in the pharmacy window) · Bea's view: sky reflection, can't see in · sight
//     lines: Vic's better angle · Bea: "That would explain why he looked down."
// Story rules: the master inside Vic's cloud is MASTER(t) untouched; nobody draws a phone in Neil's hand.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT4_END, LAB_KEYS, LabScene } from "./act4";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Bea, HOST_S, INK, Neil, O, PAL, Ruth, Vic } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { NeonGroup } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { LAB_W, SCR } from "./lib/sets4";
import { DotTray, RES_HOST, RES_W, ResultsHall, TRAY_X } from "./lib/sets5";
import { AFTER, MASTER, PEOPLE_S, PHARM, STREET_SIGNS, STREET_W, ShoppingBag, Street, Y, streetNeon, vanFront } from "./lib/street";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT4_END;
export const T5 = {
  interesting: at("much more interesting", a0),
  group150: at("a hundred and fifty students", a0),
  everybody: at("Everybody saw a film", a0),
  fSmashed: at("Fifty were asked about speed", a0),
  fHit: at("Fifty got hit", a0),
  fNone: at("The remaining fifty", a0),
  week: at("A week went by", a0),
  back: at("Then the students came back", a0),
  glass: at("any broken glass", a0),
  none: at("There was no broken glass", a0),
  r16: at("sixteen people said yes", a0),
  r7: at("In the hit group, seven did", a0),
  r6: at("never got the speed question, six did", a0),
  dots: at("Look at the other dots", a0),
  mostNo: at("most people correctly said no", a0),
  magic: at("a magic word", a0),
  thirty4: at("thirty-four people", a0),
  diff: at("What makes the result interesting", a0),
  travel: at("A suggestion about force can travel", a0),
  makes: at("Broken glass makes sense", a0),
  fits: at("the glass fits right in", a0),
  yesq: at("A yes on a questionnaire", a0),
  vivid: at("a vivid picture", a0),
  leaning: at("fifty-one percent", a0),
  decades: at("Researchers have spent decades", a0),
  bee: at("That matters for Bee", a0),
  ruthHears: at("Imagine Ruth hears", a0),
  tick: at("puts a tick beside phone", a0),
  tomorrow: at("Anybody reading that form tomorrow", a0),
  wobble: at("The little wobble", a0),
  vicAbout: at("And Vic is about to supply", a0),
  vicFound: at("Vic has found something relevant", a0),
  reflection: at("a pale reflection", a0),
  sun: at("It caught the sun", a0),
  until: at("until Ruth mentioned the phone", a0),
  walks: at("He walks over to Bee", a0),
  shiny: at("There was something shiny", a0),
  screen: at("Could have been a screen", a0),
  turns: at("Bee turns toward the bakery window", a0),
  fromHere: at("From here, the reflection", a0),
  angle: at("Vic had a better angle", a0),
  explain: at("That would explain why he looked down", a0),
};
export const ACT5_END = mid("why he looked down", "Did you catch the upgrade", a0);
/** Bea's "LOOKED DOWN" bubble stays into Part 6 (the upgrade beat), until "Vic hears a woman…". */
const BUBBLE_OUT = at("Vic hears a woman", a0) - 0.4;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

// ------------------------------------------------------------------ travel windows
const L0 = { from: ACT4_END, to: ACT4_END + 0.9 }; // into the lab screen → the results hall
const L1 = { from: T5.bee - 0.4, to: T5.bee + 0.5 }; // into the YES box → the pavement

// ================================================================== A · RESULTS
const RES_KEYS: readonly CamKey[] = [[L0.to, 1.0, 960, 540]];
const FLOW_BACK = flowMedia(19);
const FLOW_GLASS = flowMedia(18);
const INSERT = { x: 920, y: 470, w: 600, h: 338 } as const; // Flow inserts over the board (centre)
const YESBOX = { x: 840, y: 370, w: 160, h: 160 } as const; // the YES ☑ card's box (top-left) — gateway to the pavement

const ResultsScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const split = ease(now, T5.fSmashed - 0.4, T5.fSmashed + 0.4);
  const traysO = 1 - ease(now, T5.travel - 0.3, T5.travel + 0.1);
  const dim = Math.max(box(now, T5.back - 0.2, T5.r16 - 0.4), 0) * 0.85;
  const lit = (i: number, n: number, t: number) => n * ease(now, t, t + 0.8);
  const others = ease(now, T5.dots + 0.2, T5.dots + 0.9);
  const thirty4 = box(now, T5.thirty4, T5.diff);
  const forceO = box(now, T5.travel, T5.yesq - 0.2);
  const yes = box(now, T5.yesq, 1e9);
  return (
    <>
      <SafeShot now={now} keys={RES_KEYS} worldW={RES_W} shot="tw-results">
        <ResultsHall now={now}>
          {now < T5.group150 + 0.3 && (
            <T x={920} y={470} t="A SECOND EXPERIMENT" size={64} c={PAL.navy} o={ease(now, L0.to - 0.2, L0.to + 0.3) * (1 - ease(now, T5.group150 - 0.2, T5.group150 + 0.2))} />
          )}
          {/* 150 dots in one block, then three groups of 50 */}
          {now > T5.group150 - 0.1 && split < 0.99 && (
            <L kind="overlay">
              <g opacity={ease(now, T5.group150 - 0.1, T5.group150 + 0.3) * (1 - split)}>
                {Array.from({ length: 150 }, (_, k) => (
                  <circle key={k} cx={460 + (k % 25) * 40} cy={340 + Math.floor(k / 25) * 48} r={14} fill="#c9ccd2" stroke={INK} strokeWidth={1.4} />
                ))}
                <T x={940} y={680} t="150 STUDENTS" size={44} c={PAL.navy} />
              </g>
            </L>
          )}
          <g opacity={traysO * (1 - dim)}>
            <DotTray i={0} title="SMASHED" p={split} lit={lit(0, 16, T5.r16)} others={others} count="16 YES" countP={pop(now, T5.r16 + 0.6)} hi={thirty4} />
            <DotTray i={1} title="HIT" p={ease(now, T5.fHit - 0.2, T5.fHit + 0.3)} lit={lit(1, 7, T5.r7)} others={others} count="7 YES" countP={pop(now, T5.r7 + 0.4)} />
            <DotTray i={2} title="NO SPEED QUESTION" p={ease(now, T5.fNone - 0.2, T5.fNone + 0.3)} lit={lit(2, 6, T5.r6)} others={others} count="6 YES" countP={pop(now, T5.r6 + 0.4)} />
          </g>
          {thirty4 > 0.01 && traysO > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${TRAY_X[0]} 214) scale(${Math.min(1.05, thirty4)})`} opacity={Math.min(1, thirty4 * 1.6) * traysO}>
                <rect x={-150} y={-36} width={300} height={72} rx={16} fill="#dde8f7" stroke="#3b6fd8" strokeWidth={3} />
                <T x={0} y={14} t="34 SAID NO" size={40} c="#2f5bb5" />
              </g>
            </L>
          )}
          {/* a week later: the students came back (Flow s19), then the glass question (Flow s18: none in the film) */}
          {FLOW_BACK && now > T5.back - 0.3 && now < T5.glass + 0.2 && <MaskedClip now={now} at={T5.back} src={FLOW_BACK} shape={{ kind: "rect", ...INSERT, rx: 12 }} rim="#ffffff" capScale={1.4} p={box(now, T5.back - 0.2, T5.glass - 0.15)} />}
          {FLOW_GLASS && now > T5.glass - 0.3 && now < T5.r16 && (
            <g>
              <MaskedClip now={now} at={T5.glass} src={FLOW_GLASS} shape={{ kind: "rect", ...INSERT, rx: 12 }} rim="#ffffff" capScale={1.4} p={box(now, T5.glass - 0.2, T5.r16 - 0.4)} />
              {now > T5.none - 0.1 && (
                <g transform={`translate(${INSERT.x} ${INSERT.y}) rotate(-8)`} opacity={ease(now, T5.none - 0.1, T5.none + 0.2) * (1 - ease(now, T5.r16 - 0.4, T5.r16 - 0.05))}>
                  <rect x={-250} y={-42} width={500} height={84} rx={12} fill="#fff1d6" stroke="#e0601f" strokeWidth={5} />
                  <T x={0} y={16} t="NONE IN THE FILM" size={46} c="#c0501a" />
                </g>
              )}
            </g>
          )}
          {/* a suggestion about force can travel → glass */}
          {forceO > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, forceO * 1.6)}>
                <rect x={330} y={330} width={360} height={140} rx={22} fill="#ffe1dc" stroke={RED} strokeWidth={4} />
                <T x={510} y={392} t="“SMASHED”" size={44} c="#c0392b" />
                <T x={510} y={442} t="FORCE" size={30} c={GRAPHITE} />
                <path d={`M 720 400 L ${720 + 400 * ease(now, T5.travel + 0.3, T5.travel + 1.2)} 400`} stroke={RED} strokeWidth={8} strokeLinecap="round" />
                {now > T5.travel + 1.1 && <path d="M 1100 376 L 1128 400 L 1100 424" fill="none" stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={ease(now, T5.travel + 1.1, T5.travel + 1.3)} />}
                <g opacity={ease(now, T5.makes - 0.1, T5.makes + 0.3)}>
                  <rect x={1150} y={330} width={360} height={140} rx={22} fill="#e8f4fb" stroke="#3b6fd8" strokeWidth={4} />
                  {[0, 1, 2, 3, 4].map((i) => (
                    <path key={i} d={`M ${1200 + i * 60} ${380 + (i % 2) * 20} l 22 -14 l 10 24 Z`} fill="#bfe3f5" stroke={INK} strokeWidth={2} />
                  ))}
                  <T x={1330} y={442} t="BROKEN GLASS" size={30} c={GRAPHITE} />
                </g>
                <g opacity={ease(now, T5.fits - 0.1, T5.fits + 0.3)}>
                  <T x={920} y={560} t="IT FITS RIGHT IN" size={44} c={PAL.navy} />
                </g>
              </g>
            </L>
          )}
          {/* a yes on a questionnaire: a vivid picture, or 51 % leaning yes */}
          {yes > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, yes * 1.6)}>
                <rect x={YESBOX.x - 140} y={YESBOX.y - 40} width={440} height={240} rx={20} fill="#ffffff" {...O} strokeWidth={3} />
                <T x={YESBOX.x - 60} y={YESBOX.y + 100} t="YES" size={54} c={PAL.navy} />
                <rect x={YESBOX.x + 60} y={YESBOX.y + 20} width={YESBOX.w - 40} height={YESBOX.h - 40} rx={10} fill="#ffffff" stroke={INK} strokeWidth={4} />
                <path d={`M ${YESBOX.x + 84} ${YESBOX.y + 80} L ${YESBOX.x + 110} ${YESBOX.y + 112} L ${YESBOX.x + 160} ${YESBOX.y + 44}`} fill="none" stroke="#3b6fd8" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
                <g opacity={ease(now, T5.vivid - 0.1, T5.vivid + 0.3)}>
                  <rect x={250} y={620} width={460} height={110} rx={20} fill="#fff8ea" {...O} strokeWidth={2.4} />
                  <T x={480} y={688} t="A VIVID PICTURE?" size={40} c={PAL.navy} />
                </g>
                <g opacity={ease(now, T5.leaning - 0.1, T5.leaning + 0.3)}>
                  <rect x={1130} y={620} width={460} height={110} rx={20} fill="#fff8ea" {...O} strokeWidth={2.4} />
                  <rect x={1160} y={690} width={400} height={20} rx={10} fill="#e9ecef" stroke={INK} strokeWidth={1.6} />
                  <rect x={1160} y={690} width={204 * ease(now, T5.leaning, T5.leaning + 0.8)} height={20} rx={10} fill="#3b6fd8" stroke="none" />
                  <T x={1360} y={670} t="51 % → YES" size={38} c={PAL.navy} />
                </g>
              </g>
            </L>
          )}
          <HostLive now={now} x={RES_HOST.x} y={RES_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T5.dots && now < T5.diff ? "surprised" : "happy"} />
        </ResultsHall>
      </SafeShot>
      <Pill x={960} y={96} t="SOMETHING MORE INTERESTING" p={box(now, L0.to, T5.group150)} fill="#fff1d6" />
      <Pill x={960} y={96} t="ONE FILM · THREE GROUPS" p={box(now, T5.everybody, T5.week)} fill="#eef7ee" />
      <Pill x={960} y={96} t="A WEEK LATER" p={box(now, T5.week, T5.glass)} size={46} fill="#e9def5" />
      <Pill x={960} y={96} t="ANY BROKEN GLASS?" p={box(now, T5.glass + 0.2, T5.dots)} fill="#e8f4fb" />
      <Pill x={960} y={96} t="LOOK AT THE OTHER DOTS" p={box(now, T5.dots + 0.2, T5.magic)} fill="#dde8f7" />
      <Pill x={960} y={96} t="NO MAGIC WORD" p={box(now, T5.magic + 0.3, T5.diff)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="A WEEK LATER · A DIFFERENT DETAIL" p={box(now, T5.diff + 0.4, T5.travel)} fill="#fff8c9" />
      <Pill x={960} y={96} t="A SUGGESTION CAN TRAVEL" p={box(now, T5.travel + 0.2, T5.yesq)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="WHAT DOES A YES MEAN?" p={box(now, T5.yesq + 0.3, T5.decades)} fill="#eef7ee" />
      <Pill x={960} y={96} t="DECADES OF RESEARCH" p={box(now, T5.decades + 0.3, L1.from)} fill="#e9def5" />
      <Pill x={960} y={1000} t="LATER INFO vs EARLIER DETAILS" p={box(now, T5.decades + 1.6, L1.from)} fill="#fff1d6" />
    </>
  );
};

// ================================================================== B · THE PAVEMENT (the form, Vic's reflection)
export const PAVE5_KEYS: readonly CamKey[] = [[L1.to, 1.0, 960, 540]];
const P_RUTH = 1150;
const P_BEA = 1290;
const P_NEIL = 540;
const VIC_TO = 1430;
const STREET5_NEON = streetNeon(STREET_SIGNS);
const FLOW_TICK = flowMedia(20);
const FLOW_TALK = flowMedia(21);
const TG = 5.8; // master time at the peak of the windscreen glint (M.glint0–M.glint1)
const FORM = { x: 560, y: 120, w: 800, h: 360 } as const; // the form insert (screen space, top-left)

/** A clipboard Ruth holds. */
const Clipboard: React.FC = () => (
  <g>
    <rect x={-22} y={-28} width={44} height={56} rx={4} fill="#a0673f" stroke={INK} strokeWidth={2} />
    <rect x={-17} y={-20} width={34} height={44} rx={2} fill="#ffffff" stroke={INK} strokeWidth={1.4} />
    <path d="M -11 -10 L 11 -10 M -11 0 L 11 0 M -11 10 L 6 10" stroke="#9aa3ad" strokeWidth={2} />
  </g>
);

export const Pavement5: React.FC<{ readonly now: number }> = ({ now }) => {
  const vw = walk(now, T5.walks, T5.walks + 1.8, STREET_W - 120, VIC_TO);
  const form = box(now, T5.tick - 0.1, T5.vicAbout);
  const tomorrow = ease(now, T5.tomorrow, T5.tomorrow + 0.4);
  const wobbleGone = ease(now, T5.wobble + 0.3, T5.wobble + 1.0);
  const memory = box(now, T5.vicFound + 0.3, T5.walks - 0.1);
  const beaView = box(now, T5.fromHere, T5.angle);
  const lines = box(now, T5.angle, ACT5_END + 0.4); // gone just after the join (Part 6 continues this frame)
  const vf = vanFront(TG);
  const sight = lines > 0.01 && (
    <g opacity={Math.min(1, lines * 1.6)}>
      <path d="M 330 540 L 700 650" stroke="#9aa3ad" strokeWidth={5} strokeDasharray="12 10" />
      {/* Vic's line arcs over everyone's heads from an eye above the bus stop down to the windscreen */}
      <path d="M 1650 330 Q 1120 250 760 640" fill="none" stroke="#3b6fd8" strokeWidth={6} strokeDasharray="14 10" />
      <g transform="translate(1650 330)">
        <path d="M -26 0 Q 0 -18 26 0 Q 0 18 -26 0 Z" fill="#ffffff" stroke={INK} strokeWidth={2} />
        <circle r={7} fill="#3b6fd8" stroke={INK} strokeWidth={1.4} />
      </g>
    </g>
  );
  const people = (
    <>
      {sight}
      <Ruth x={P_RUTH} y={Y.pave + 30} scale={PEOPLE_S} facing={1} expression="neutral" hold={<Clipboard />} holdSpan={24} />
      <Bea x={P_BEA} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression={now > T5.explain ? "shock" : "worried"} />
      <Vic x={vw.x} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} walkPhase={vw.walkPhase} expression="neutral" leftItem={<ShoppingBag />} />
    </>
  );
  const vicHead = { x: vw.x, y: Y.pave + 30 - 0.8 * 330 };
  return (
    <>
      <SafeShot now={now} keys={PAVE5_KEYS} worldW={STREET_W} shot="tw-pavement5">
        <Street
          s={AFTER}
          now={now}
          o={{
            neon: false,
            bea: false,
            vic: null,
            pave: people,
            van: { driver: false },
            front: <Neil x={P_NEIL} y={Y.near + 30} scale={0.9} facing={1} expression="worried" />,
            pharmWin:
              FLOW_TALK && now > T5.walks + 1.4 && now < T5.walks + 1.4 + 3.9 ? (
                <MaskedClip now={now} at={T5.walks + 1.4} src={FLOW_TALK} shape={{ kind: "rect", x: PHARM.win.x + PHARM.win.w / 2, y: PHARM.win.y + PHARM.win.h / 2, w: PHARM.win.w, h: PHARM.win.h, rx: 8 }} rim="#fbf4e2" caption={false} p={box(now, T5.walks + 1.4, T5.walks + 1.4 + 3.3)} />
              ) : null,
          }}
        />
        <NeonGroup props={STREET5_NEON} />
        <Speech x={1500} y={170} lines={["I think so…"]} tx={P_BEA + 20} ty={Y.pave - 0.8 * 300} p={box(now, T5.ruthHears + 0.6, T5.tick + 0.4)} size={40} />
        {/* Vic's memory: the master frame at the glint, the sun on the windscreen */}
        <Cloud x={980} y={250} w={720} h={280} p={memory} from={vicHead}>
          <svg x={760} y={140} width={440} height={220} viewBox={`${vf - 300} 540 400 200`} preserveAspectRatio="xMidYMid slice">
            <Street s={MASTER(TG)} now={0} />
            <circle cx={vf - 28} cy={684} r={26} fill="none" stroke="#ffd23f" strokeWidth={4} opacity={ease(now, T5.reflection, T5.reflection + 0.3)} />
          </svg>
          <rect x={760} y={140} width={440} height={220} fill="none" stroke={INK} strokeWidth={2.4} />
          {now > T5.sun - 0.1 && <path d="M 1190 148 L 1060 300" stroke="#ffd23f" strokeWidth={6} strokeDasharray="14 10" opacity={ease(now, T5.sun - 0.1, T5.sun + 0.3)} />}
        </Cloud>
        <Speech x={1180} y={180} lines={["There was something shiny in front of him.", "Could have been a screen, I suppose."]} tx={VIC_TO - 20} ty={Y.pave - 0.8 * 300} p={box(now, T5.shiny, T5.turns)} size={30} />
        {/* sight lines (drawn behind the people, on the pavement layer): Vic's better angle */}
        {lines > 0.01 && (
          <g opacity={Math.min(1, lines * 1.6)}>
            <rect x={1520} y={360} width={300} height={56} rx={14} fill="#dde8f7" stroke="#3b6fd8" strokeWidth={3} />
            <T x={1670} y={398} t="BETTER ANGLE" size={30} c="#2f5bb5" />
          </g>
        )}
        <Speech x={1500} y={170} lines={["That would explain", "why he LOOKED DOWN."]} tx={P_BEA + 20} ty={Y.pave - 0.8 * 300} p={box(now, T5.explain, BUBBLE_OUT)} size={36} />
      </SafeShot>
      {/* the form (screen insert): PHONE ☑ + Flow s20; tomorrow nobody sees the wobble */}
      {form > 0.01 && (
        <L kind="overlay">
          <g opacity={Math.min(1, form * 1.6)}>
            <rect x={0} y={0} width={1920} height={1080} fill="#1d1d1f" opacity={0.25} stroke="none" />
            <rect x={FORM.x - 20} y={FORM.y - 20} width={FORM.w + 40} height={FORM.h + 40} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
            <T x={FORM.x + 40} y={FORM.y + 60} t="DAMAGE REPORT" size={38} c={PAL.navy} anchor="start" />
            {["PHONE", "SPEED", "HANDS"].map((r, i) => (
              <g key={r}>
                <T x={FORM.x + 40} y={FORM.y + 140 + i * 80} t={r} size={36} c={PAL.navy} anchor="start" />
                <rect x={FORM.x + 220} y={FORM.y + 104 + i * 80} width={48} height={48} rx={6} fill="#ffffff" stroke={INK} strokeWidth={3} />
                {i === 0 && <path d={`M ${FORM.x + 228} ${FORM.y + 128} L ${FORM.x + 242} ${FORM.y + 144} L ${FORM.x + 264} ${FORM.y + 110}`} fill="none" stroke="#3b6fd8" strokeWidth={7} strokeLinecap="round" opacity={ease(now, T5.tick + 0.4, T5.tick + 0.8)} />}
              </g>
            ))}
            {/* what Ruth heard, beside the tick — gone by tomorrow */}
            <g opacity={1 - wobbleGone}>
              <T x={FORM.x + 300} y={FORM.y + 140} t="(“I think so…”)" size={30} c={GRAPHITE} anchor="start" hand />
              <path d={`M ${FORM.x + 300} ${FORM.y + 156} q 30 -10 60 0 t 60 0 t 60 0 t 60 0`} fill="none" stroke="#e0601f" strokeWidth={3} />
            </g>
            {tomorrow > 0.01 && (
              <g transform={`translate(${FORM.x + 420} ${FORM.y + 290}) rotate(-6)`} opacity={tomorrow}>
                <rect x={-120} y={-34} width={240} height={68} rx={10} fill="#fff1d6" stroke="#e0601f" strokeWidth={4} />
                <T x={0} y={14} t="TOMORROW" size={38} c="#c0501a" />
              </g>
            )}
            {FLOW_TICK && <MaskedClip now={now} at={T5.tick} src={FLOW_TICK} shape={{ kind: "rect", x: FORM.x + FORM.w - 130, y: FORM.y + 170, w: 220, h: 220, rx: 10 }} rim="#ffffff" capScale={1.2} />}
          </g>
        </L>
      )}
      {/* Bea's view through the glass: sky reflection, nothing inside */}
      {beaView > 0.01 && (
        <L kind="overlay">
          <g opacity={Math.min(1, beaView * 1.6)} transform={`translate(560 60)`}>
            <rect x={-20} y={-20} width={840} height={360} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
            <rect x={0} y={0} width={800} height={260} rx={10} fill="#a9cfe6" stroke={INK} strokeWidth={2} />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M ${40 + i * 190} 260 L ${160 + i * 190} 0`} stroke="#ffffff" strokeWidth={34} opacity={0.5} />
            ))}
            <ellipse cx={560} cy={90} rx={120} ry={34} fill="#ffffff" opacity={0.7} />
            <T x={400} y={312} t="BEA'S VIEW: ONLY SKY" size={34} c={PAL.navy} />
          </g>
        </L>
      )}
      <Pill x={960} y={1000} t="THAT MATTERS FOR BEA" p={box(now, L1.to, T5.ruthHears)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="THE WOBBLE HAS VANISHED" p={box(now, T5.wobble + 0.4, T5.vicAbout)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="VIC FOUND SOMETHING" p={box(now, T5.vicFound, T5.walks)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="A PALE REFLECTION · LOW IN THE WINDSCREEN" p={box(now, T5.reflection + 0.6, T5.walks)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const screenPortal = gateRect(LAB_KEYS, L0.from, LAB_W, SCR.x, SCR.y, SCR.w, SCR.h, 2);
const yesPortal = gateRect(RES_KEYS, L1.from, RES_W, YESBOX.x + 60, YESBOX.y + 20, YESBOX.w - 40, YESBOX.h - 40, 10);

export const ACT5_SCENES = [
  crossScene("tw-dive-screen", L0.from, L0.to, { outer: LabScene, inner: ResultsScene, portal: screenPortal }),
  mkScene("tw-results", L0.to, L1.from, ResultsScene),
  crossScene("tw-dive-yes", L1.from, L1.to, { outer: ResultsScene, inner: Pavement5, portal: yesPortal }),
  mkScene("tw-pavement5", L1.to, ACT5_END, Pavement5),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT5_SFX: SfxCue[] = [
  cue(L0.from + 0.1, "whoosh"),
  cue(T5.group150, "pop"),
  cue(T5.fSmashed, "swipe"),
  cue(T5.fHit, "pop-small"),
  cue(T5.fNone, "pop-small"),
  cue(T5.week, "clock-tick", 0.7),
  cue(T5.back, "whoosh-soft"),
  cue(T5.glass, "pop"),
  cue(T5.none, "marker"),
  cue(T5.r16, "click"),
  cue(T5.r7, "click"),
  cue(T5.r6, "click"),
  cue(T5.dots + 0.2, "swipe"),
  cue(T5.thirty4, "ding", 0.35),
  cue(T5.magic, "sparkle-twinkle", 0.5),
  cue(T5.diff, "whoosh-soft"),
  cue(T5.travel + 0.3, "swipe"),
  cue(T5.makes, "pop-small"),
  cue(T5.fits, "ding", 0.35),
  cue(T5.yesq, "pop"),
  cue(T5.vivid, "pop-small"),
  cue(T5.leaning, "click"),
  cue(T5.decades, "swipe"),
  cue(L1.from + 0.1, "whoosh"),
  cue(T5.ruthHears + 0.6, "pop-small"),
  cue(T5.tick + 0.4, "marker"),
  cue(T5.tomorrow, "pop"),
  cue(T5.wobble + 0.3, "whoosh-soft"),
  cue(T5.vicFound + 0.3, "pop"),
  cue(T5.reflection, "sparkle-twinkle", 0.5),
  cue(T5.walks, "footsteps", 0.6),
  cue(T5.shiny, "pop"),
  cue(T5.fromHere, "swipe"),
  cue(T5.angle, "marker"),
  cue(T5.explain, "pop"),
];
