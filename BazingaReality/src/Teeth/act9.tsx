// Story 15 v2 · ACT 9 (Part 9): "Fourth comes compressed speech…" → "…far more unsettling than tooth loss." (Claude, 2026-12-01)
// Gateway-travel style: dive through the hallway door → the group-photo corner; push into the backdrop (the loop);
// dive into the loop's centre → the body highway (two worlds: dentistry | medicine).
//  A  HALLWAY (continues Part 8): ④ COMPRESSED SPEECH + RETREAT — the smell returns, MONTH 6, bleeding pockets, not just
//     morning breath: metallic → nose-blind ✗ → people step back, offer mints, shift posture → he suspects → manages
//     the air: half a step back, mouth tilted toward the floor.
//  B  through the door → GROUP PHOTO: ⑤ THE FEEDBACK LOOP COLLAPSES — lips clamped, ducks out of the photo, turns down
//     lunch, rations laughs → the wire is cut → no warmth out, no warmth back → the backdrop becomes the loop: FEEL
//     JUDGED → GUARD YOUR FACE → LOOK COLD → POLITE DISTANCE → CONFIRMS THE FEAR → it edits you from the outside in.
//  C  dive into the loop → BODY HIGHWAY: a wall at the jawline (DENTISTRY | MEDICINE), ~100 years → it collapses in the
//     last 20 → YEAR 1–5.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END } from "./act8";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, O, Owen, PAL, Person } from "./lib/cast";
import { Cloud, DayChip, NoSign, T, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { Mint, StinkCloud } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BODY_W, BodyHighway, SOCIAL, SOCIAL_W, SocialSpaces } from "./lib/sets";
import { Travel, TravelShot, crossScene, gateCircle, travelEnd } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT8_END;
export const T9 = {
  fourth: at("Fourth comes compressed speech", a0),
  sulfur: at("sulfur smell", a0),
  month6: at("By Month 6", a0),
  pockets: at("deep bleeding pockets", a0),
  morning: at("morning breath", a0),
  metallic: at("metallic undertone", a0),
  noseBlind: at("nose blindness", a0),
  stepping: at("people stepping back", a0),
  mints: at("offered mints", a0),
  posture: at("shifts in posture", a0),
  suspect: at("suspect something", a0),
  air: at("managing the air", a0),
  halfStep: at("extra half step back", a0),
  tilt: at("tilt your mouth", a0),
  floor: at("toward the floor", a0),
  floorEnd: endOf("instead of someones face", a0),
  fifth: at("fifth the quietest", a0),
  collapse: at("collapse of the social feedback loop", a0),
  clamping: at("clamping your lips", a0),
  photos: at("group photos", a0),
  lunch: at("lunch invitations", a0),
  ration: at("rationing every laugh", a0),
  wire: at("cut the wire", a0),
  signals: at("stop sending signals", a0),
  back: at("stops sending warmth", a0),
  loop: at("self fulfilling loop", a0),
  judged: at("feel judged", a0),
  guard: at("guard your face", a0),
  cold: at("look cold or anxious", a0),
  polite: at("polite distance", a0),
  fear: at("confirms your worst fear", a0),
  away: at("pulling away", a0),
  mirror: at("doesnt stay in the bathroom mirror", a0),
  outside: at("outside in", a0),
  outsideEnd: endOf("outside in", a0),
  hundred: at("almost a hundred years", a0),
  separate: at("two separate worlds", a0),
  jaw: at("stopped at the jawline", a0),
  twenty: at("last twenty years", a0),
  wall: at("wall has collapsed", a0),
  years: at("Year 1 and Year 5", a0),
  unsettling: at("far more unsettling", a0),
};
export const ACT9_END = mid("tooth loss", "To understand what happens", a0);
const HALL = SOCIAL.hall;
const PH = SOCIAL.photo;
const OWEN_H = HALL - 260;
const CO_H = HALL + 250;
const OWEN_P = PH + 360;
const LOOP = { x: PH, y: 330, r: 150 } as const;
const DOOR = { x: HALL - 116, y: FEET - 526, w: 232, h: 526 } as const;
const T_DOOR: Travel = { kind: "rect", start: T9.floorEnd + 0.15, dur: 1.2, ...DOOR, rx: 4, fadeIn: [0.2, 0.55] };
const XB0 = T9.outsideEnd + 0.1; // dive into the loop's centre → body highway
const XB1 = XB0 + 1.2;
const JAW_X = 1010;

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
const Warmth: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly o: number; readonly now: number }> = ({ x0, x1, y, o, now }) =>
  o <= 0.01 ? null : (
    <g opacity={o} fill="none" stroke="#f08a3c" strokeWidth={6} strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const k = ((now * 0.7 + i / 3) % 1);
        const x = lerp(x0, x1, k);
        return <path key={i} d={`M ${x} ${y - 20} q 14 20 0 40`} opacity={Math.sin(k * Math.PI)} />;
      })}
    </g>
  );
const NODES = [
  { k: "judged", s: "FEEL JUDGED" },
  { k: "guard", s: "GUARD YOUR FACE" },
  { k: "cold", s: "LOOK COLD" },
  { k: "polite", s: "POLITE DISTANCE" },
  { k: "fear", s: "FEAR CONFIRMED" },
] as const;

// ================================================================== A + B · hallway → (door) → group photo + loop
const KEYS: readonly CamKey[] = [
  [ACT8_END, 1.2, HALL, 500],
  [T9.halfStep - 0.4, 1.2, HALL, 500],
  [T9.tilt + 0.3, 1.3, OWEN_H + 80, 540],
  [T_DOOR.start, 1.3, OWEN_H + 80, 540],
  [travelEnd(T_DOOR), 1.2, PH, 500],
  [T9.loop - 0.6, 1.2, PH, 500],
  [T9.loop + 0.4, 1.55, LOOP.x, LOOP.y + 20],
  [XB0, 1.55, LOOP.x, LOOP.y + 20],
];
const Social9: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT8_END, ACT8_END + 0.5);
  const tilt0 = -6 * lead;
  const coBack = ease(now, T9.stepping, T9.stepping + 0.6) * 90;
  const owenBack = ease(now, T9.halfStep, T9.halfStep + 0.5) * 70;
  const duck = ease(now, T9.photos, T9.photos + 0.9);
  const groupGone = ease(now, T9.loop - 0.6, T9.loop);
  const wireCut = now > T9.wire + 0.3;
  const world = (ts: number) => {
    const inPhoto = ts >= T_DOOR.start + T_DOOR.dur / 2;
    return (
      <SocialSpaces>
        {/* ---------- hallway */}
        <g {...O} strokeWidth={2.4}>
          <path d={`M ${HALL} -80 L ${HALL} 70`} />
          <path d={`M ${HALL - 70} 120 L ${HALL - 40} 70 L ${HALL + 40} 70 L ${HALL + 70} 120 Z`} fill="#fff2b8" />
        </g>
        {lead > 0.01 && <path d={`M ${HALL - 60} 124 L ${HALL - 300} ${FEET - 40} L ${HALL + 300} ${FEET - 40} L ${HALL + 60} 124 Z`} fill="#fff7cc" opacity={0.35 * lead} stroke="none" />}
        <Person n={3} x={CO_H + coBack} y={FEET} scale={CAST_S} facing={-1} expression={now > T9.stepping ? "worried" : "neutral"} hold={now > T9.mints - 0.2 && now < T9.air ? <Mint x={0} y={0} s={1.3} /> : undefined} holdSpan={now > T9.mints - 0.2 && now < T9.air ? 20 : undefined} />
        {!inPhoto && (
          <g transform={`rotate(${tilt0} ${OWEN_H} ${FEET})`}>
            <Owen x={OWEN_H - owenBack} y={FEET} scale={CAST_S} facing={now < T9.fourth ? -1 : 1} expression={now > T9.suspect ? "worried" : "embarrassed"} teeth="redgums" closedSmile />
          </g>
        )}
        {lead > 0.01 && (
          <g opacity={lead} stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 9" fill="none">
            <path d={`M ${CO_H - 30} ${FEET - 600} L ${CO_H - 160} ${FEET - 600}`} />
            <path d={`M ${OWEN_H - 30} ${FEET - 600} L ${OWEN_H - 220} ${FEET - 660}`} stroke="#d8342c" strokeDasharray="none" />
          </g>
        )}
        {now > T9.sulfur - 0.2 && !inPhoto && <g opacity={ease(now, T9.sulfur - 0.2, T9.sulfur + 0.4) * (1 - ease(now, T9.air, T9.air + 0.5))}><StinkCloud x={OWEN_H + 160} y={FEET - 650} s={1.1} now={now} /></g>}
        {now > T9.metallic - 0.1 && now < T9.noseBlind + 0.2 && (
          <g transform={`translate(${OWEN_H + 330} ${FEET - 700})`} opacity={ease(now, T9.metallic - 0.1, T9.metallic + 0.3) * (1 - ease(now, T9.noseBlind - 0.2, T9.noseBlind + 0.2))}>
            <path d="M 0 -26 Q 18 0 16 12 A 16 16 0 1 1 -16 12 Q -18 0 0 -26 Z" fill="#d94643" stroke={INK} strokeWidth={2.2} />
            <circle cx={40} cy={4} r={18} fill="#aab4be" stroke={INK} strokeWidth={2.2} />
          </g>
        )}
        {now > T9.noseBlind && now < T9.stepping + 0.3 && <NoSign x={OWEN_H - owenBack + 12} y={FEET - 570} r={44} p={pop(now, T9.noseBlind + 0.1) * (1 - ease(now, T9.stepping, T9.stepping + 0.3))} />}
        {now > T9.suspect - 0.1 && !inPhoto && (
          <Cloud x={OWEN_H - 260} y={160} w={190} h={150} p={pop(now, T9.suspect) * (1 - ease(now, T9.air - 0.2, T9.air + 0.2))} from={{ x: OWEN_H - 60, y: FEET - 650 }}>
            <T x={OWEN_H - 260} y={190} t="?" size={80} c="#b23a2a" />
          </Cloud>
        )}
        {now > T9.halfStep - 0.1 && now < T_DOOR.start + 0.2 && (
          <g opacity={ease(now, T9.halfStep - 0.1, T9.halfStep + 0.3)} stroke="#d8342c" strokeWidth={7} strokeLinecap="round" fill="none">
            <path d={`M ${OWEN_H + 20} ${FEET + 30} L ${OWEN_H - 110} ${FEET + 30} M ${OWEN_H - 86} ${FEET + 12} L ${OWEN_H - 112} ${FEET + 30} L ${OWEN_H - 86} ${FEET + 48}`} />
          </g>
        )}
        {now > T9.tilt - 0.1 && now < T_DOOR.start + 0.2 && (
          <g opacity={ease(now, T9.tilt - 0.1, T9.tilt + 0.3)}>
            <path d={`M ${OWEN_H - owenBack + 30} ${FEET - 540} Q ${OWEN_H - owenBack + 120} ${FEET - 300} ${OWEN_H - owenBack + 80} ${FEET - 30}`} fill="none" stroke="#9bd36a" strokeWidth={8} strokeDasharray="16 12" />
            <path d={`M ${OWEN_H - owenBack + 58} ${FEET - 60} L ${OWEN_H - owenBack + 80} ${FEET - 26} L ${OWEN_H - owenBack + 104} ${FEET - 58}`} fill="none" stroke="#9bd36a" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
        {/* ---------- group photo corner */}
        {[-170, 0, 170].map((dx, i) => (
          <Person key={i} n={i} x={PH + dx} y={FEET} scale={CAST_S} facing={1} expression="happy" opacity={1 - groupGone} />
        ))}
        {inPhoto && <Owen x={OWEN_P + duck * 230} y={FEET} scale={CAST_S} facing={duck > 0.1 && duck < 0.95 ? 1 : -1} expression="worried" teeth="redgums" closedSmile opacity={1 - groupGone} />}
        {now > T9.lunch - 0.1 && now < T9.ration + 0.2 && (
          <g opacity={ease(now, T9.lunch - 0.1, T9.lunch + 0.2) * (1 - ease(now, T9.ration - 0.2, T9.ration + 0.2))}>
            <rect x={PH - 330} y={590} width={230} height={70} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
            <T x={PH - 215} y={636} t="LUNCH?" size={34} c={PAL.navy} />
            <rect x={OWEN_P + 120} y={590} width={190} height={70} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
            <T x={OWEN_P + 215} y={636} t="I'M OK" size={32} c="#b23a2a" />
          </g>
        )}
        {/* the wire between Owen and the room */}
        {now > T9.ration - 0.2 && now < T9.loop && (
          <g opacity={ease(now, T9.ration - 0.2, T9.ration + 0.3) * (1 - groupGone)}>
            <path d={`M ${PH + 200} ${FEET - 420} L ${wireCut ? PH + 340 : OWEN_P + 180} ${FEET - 420 + (wireCut ? 40 : 0)}`} stroke="#5b6070" strokeWidth={6} />
            {wireCut && <path d={`M ${OWEN_P + 180} ${FEET - 420} L ${OWEN_P + 90} ${FEET - 380}`} stroke="#5b6070" strokeWidth={6} />}
            {now > T9.wire - 0.1 && now < T9.wire + 0.8 && <T x={PH + 360} y={FEET - 440} t="✂" size={60} c={INK} />}
          </g>
        )}
        <Warmth x0={OWEN_P + 150} x1={PH + 220} y={FEET - 470} o={ease(now, T9.ration, T9.ration + 0.4) * (1 - ease(now, T9.signals, T9.signals + 0.5))} now={now} />
        <Warmth x0={PH + 220} x1={OWEN_P + 150} y={FEET - 520} o={ease(now, T9.ration, T9.ration + 0.4) * (1 - ease(now, T9.back, T9.back + 0.5))} now={now} />
        {/* the loop on the backdrop */}
        {now > T9.loop - 0.4 && (
          <g opacity={ease(now, T9.loop - 0.4, T9.loop + 0.2)}>
            <rect x={PH - 286} y={114} width={572} height={432} rx={18} fill={PAL.paper} stroke="none" />
            <circle cx={LOOP.x} cy={LOOP.y} r={LOOP.r} fill="none" stroke="#d8342c" strokeWidth={6} strokeDasharray="20 14" strokeDashoffset={-now * 40} />
            {NODES.map((n, i) => {
              const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
              const nx = LOOP.x + Math.cos(ang) * LOOP.r;
              const ny = LOOP.y + Math.sin(ang) * LOOP.r;
              const p = pop(now, T9[n.k]);
              const w = textW(n.s, 20) + 22;
              return p > 0.01 ? (
                <g key={n.k} transform={`translate(${nx} ${ny}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
                  <rect x={-w / 2} y={-20} width={w} height={36} rx={10} fill={i === 4 ? "#ffe1dc" : "#eef4fb"} stroke={INK} strokeWidth={2} />
                  <T x={0} y={6} t={n.s} size={20} c={i === 4 ? "#b23a2a" : PAL.navy} />
                </g>
              ) : null;
            })}
            {now > T9.mirror - 0.1 && (
              <g opacity={ease(now, T9.mirror - 0.1, T9.mirror + 0.3)}>
                <rect x={LOOP.x - 42} y={LOOP.y - 34} width={84} height={64} rx={8} fill="#dff2fa" stroke={INK} strokeWidth={2.4} />
                <path d={`M ${LOOP.x - 24} ${LOOP.y - 18} L ${LOOP.x - 2} ${LOOP.y + 4}`} stroke="#ffffff" strokeWidth={6} />
              </g>
            )}
          </g>
        )}
      </SocialSpaces>
    );
  };
  return (
    <>
      <TravelShot now={now} keys={KEYS} worldW={SOCIAL_W} shot="social9" travels={[T_DOOR]} render={world} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={96} t="TILT AWAY FROM THE LIGHT" p={lead} size={40} />
        <Pill x={960} y={96} t="4 · COMPRESSED SPEECH + RETREAT" p={pop(now, T9.fourth) * (1 - ease(now, T9.sulfur - 0.2, T9.sulfur))} size={42} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="DEEP BLEEDING POCKETS" p={pop(now, T9.pockets) * (1 - ease(now, T9.morning - 0.2, T9.morning))} size={40} />
        <Pill x={960} y={96} t="NOT JUST MORNING BREATH" p={pop(now, T9.morning) * (1 - ease(now, T9.metallic - 0.2, T9.metallic))} size={40} />
        <Pill x={960} y={96} t="A HEAVY, METALLIC UNDERTONE" p={pop(now, T9.metallic) * (1 - ease(now, T9.noseBlind - 0.2, T9.noseBlind))} size={40} />
        <Pill x={960} y={96} t="NOSE-BLIND" p={pop(now, T9.noseBlind) * (1 - ease(now, T9.stepping - 0.2, T9.stepping))} size={40} />
        <Pill x={960} y={96} t="STEPPING BACK · MINTS · POSTURE" p={pop(now, T9.stepping) * (1 - ease(now, T9.suspect - 0.2, T9.suspect))} size={40} />
        <Pill x={960} y={96} t="MANAGING THE AIR" p={pop(now, T9.air) * (1 - ease(now, T_DOOR.start, T_DOOR.start + 0.3))} size={40} />
        <Pill x={960} y={96} t="5 · THE FEEDBACK LOOP COLLAPSES" p={pop(now, T9.fifth) * (1 - ease(now, T9.clamping - 0.2, T9.clamping))} size={42} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={96} t="DUCKING OUT OF PHOTOS" p={pop(now, T9.photos) * (1 - ease(now, T9.lunch - 0.2, T9.lunch))} size={40} />
        <Pill x={960} y={96} t="SKIPPING LUNCH INVITES" p={pop(now, T9.lunch) * (1 - ease(now, T9.ration - 0.2, T9.ration))} size={40} />
        <Pill x={960} y={96} t="RATIONING EVERY LAUGH" p={pop(now, T9.ration) * (1 - ease(now, T9.signals - 0.2, T9.signals))} size={40} />
        <Pill x={960} y={96} t="NO WARMTH OUT · NO WARMTH BACK" p={pop(now, T9.signals) * (1 - ease(now, T9.loop - 0.2, T9.loop))} size={40} />
        <Pill x={960} y={1000} t="A SELF-FULFILLING LOOP" p={pop(now, T9.loop) * (1 - ease(now, T9.mirror - 0.2, T9.mirror))} size={42} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={1000} t="IT EDITS YOU FROM THE OUTSIDE IN" p={pop(now, T9.mirror + 0.6)} size={40} />
      </svg>
      <DayChip t={now < T9.month6 ? "MONTH 4–6" : "MONTH 6"} p={1} />
    </>
  );
};

// ================================================================== C · BODY HIGHWAY: two worlds → the wall collapses
const BODY9_KEYS: readonly CamKey[] = [
  [XB1, 1.0, 960, 540],
  [ACT9_END + 1, 1.0, 960, 540],
];
const BRICKS = Array.from({ length: 14 }, (_, i) => ({ r: Math.floor(i / 2), c: i % 2 }));
const Body9: React.FC<{ readonly now: number }> = ({ now }) => {
  const fall = ease(now, T9.wall, T9.wall + 1.4);
  return (
    <>
      <SafeShot now={now} keys={BODY9_KEYS} worldW={BODY_W} shot="body9">
        <BodyHighway plaque={0.6}>
          {/* the jawline wall */}
          {BRICKS.map((b, i) => {
            const x = JAW_X - 60 + b.c * 60 + (b.r % 2 ? 30 : 0);
            const y = 160 + b.r * 90;
            const drop = fall * fall * (500 + (i % 5) * 120);
            const rot = fall * ((i % 2 ? 1 : -1) * (30 + (i % 4) * 15));
            const o = 1 - ease(now, T9.wall + 1.0, T9.wall + 1.6);
            return o > 0.01 ? <rect key={i} x={x - 28} y={y + drop} width={56} height={84} rx={6} fill="#c98a5a" stroke={INK} strokeWidth={2.2} opacity={o} transform={`rotate(${rot} ${x} ${y + drop + 42})`} /> : null;
          })}
          <g opacity={1 - ease(now, T9.wall, T9.wall + 0.5)}>
            <Pill x={JAW_X - 400} y={830} t="DENTISTRY" p={pop(now, T9.separate)} size={42} />
            <Pill x={JAW_X + 400} y={830} t="MEDICINE" p={pop(now, T9.separate + 0.3)} size={42} />
            <Pill x={JAW_X} y={120} t="THE JAWLINE" p={pop(now, T9.jaw)} size={36} fill="#ffe1dc" c="#b23a2a" />
          </g>
          <Pill x={JAW_X} y={830} t="ONE BODY" p={pop(now, T9.wall + 0.8)} size={44} />
        </BodyHighway>
      </SafeShot>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={1000} t="~100 YEARS: TWO SEPARATE WORLDS" p={pop(now, T9.hundred) * (1 - ease(now, T9.twenty - 0.2, T9.twenty))} size={40} />
        <Pill x={960} y={1000} t="THE LAST 20 YEARS" p={pop(now, T9.twenty) * (1 - ease(now, T9.unsettling - 0.2, T9.unsettling))} size={40} />
        <Pill x={960} y={1000} t="FAR MORE THAN TOOTH LOSS" p={pop(now, T9.unsettling)} size={40} fill="#ffe1dc" c="#b23a2a" />
      </svg>
      <DayChip t={now < T9.years - 0.1 ? "MONTH 6" : "YEAR 1–5"} p={1} />
    </>
  );
};

const LOOP_GATE = gateCircle(KEYS, XB0, SOCIAL_W, LOOP.x, LOOP.y, 60);
export const ACT9_SCENES = [
  mkScene("A9-Social", ACT8_END, XB0, Social9),
  crossScene("A9-X-Loop", XB0, XB1, { outer: Social9, inner: Body9, portal: LOOP_GATE, rim: "#d8342c", flash: "#ffe5ec", innerBg: "#faece8", lines: true }),
  mkScene("A9-Body", XB1, ACT9_END, Body9),
];

export const ACT9_SFX: SfxCue[] = [
  cue(T9.fourth, "ding"),
  cue(T9.sulfur, "pop-small"),
  cue(T9.month6, "click"),
  cue(T9.pockets, "drip"),
  cue(T9.metallic, "clink", 0.5),
  cue(T9.noseBlind + 0.1, "click"),
  cue(T9.stepping, "swipe"),
  cue(T9.mints, "pop-small"),
  cue(T9.suspect, "pop"),
  cue(T9.halfStep, "swipe"),
  cue(T9.tilt, "pop-small"),
  cue(T_DOOR.start + 0.05, "whoosh"),
  cue(T9.fifth, "ding"),
  cue(T9.photos, "camera-shutter"),
  cue(T9.lunch, "pop-small"),
  cue(T9.ration, "click"),
  cue(T9.wire + 0.3, "marker"),
  cue(T9.signals, "pop-small"),
  cue(T9.back, "pop-small"),
  cue(T9.loop - 0.3, "whoosh-soft"),
  cue(T9.judged, "pop-small"),
  cue(T9.guard, "pop-small"),
  cue(T9.cold, "pop-small"),
  cue(T9.polite, "pop-small"),
  cue(T9.fear, "ding"),
  cue(T9.mirror, "pop"),
  cue(XB0 + 0.05, "whoosh"),
  cue(T9.separate, "pop"),
  cue(T9.jaw, "marker"),
  cue(T9.wall, "stone-grind", 0.6),
  cue(T9.years, "ding"),
  cue(T9.unsettling, "pop"),
];
