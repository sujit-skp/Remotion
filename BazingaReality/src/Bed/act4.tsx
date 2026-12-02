// Story 16 · ACT 4 = PART 4 ("So on Night One off the bed…" → "…flushing the tissue clean.") — Claude, 2026-12-02.
//  A  BEDROOM, Night One (continues Part 3's last frame): the left half takes the watch · creak + vent click → micro-jolts
//     · the clock 1:14 / 2:38 (roll over) / 4:50 · barely slept (Flow s17) · not "forgot how to rest": ALIVE outweighs
//     8 HOURS · a rebellion below the neck → DIVE into the alarm-clock display →
//  B  BEDROOM, Day Two morning (chapter: Nights Two–Seven): no enlightened monk · FLOOR 1 – YOU 0 · hip ache, bruised
//     shoulder, tight ribs, pops + clicks along the spine (Flow s18) · hop → soreness chart Nights 3–5 (the quit window)
//     · hop → mat into the closet, back to memory foam · DIVE into Theo's hip →
//  C  ANATOMY wall (host): bony landmarks (trochanter, acromion, knees, ankles) · hop → the hip sandwich: muscle, fascia,
//     fat, skin, capillaries, gravity pinches = the garden hose (Flow s19) · hop → SIGNAL: 15–20 min, flow slows, O₂ dips,
//     waste builds, sensors fire up the cord to the brainstem, motor reflex roll, blood floods back, FLUSHED CLEAN.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT3_END, Bedroom3 } from "./act3";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Lying, O, PAL, Theo, TheoExpression } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { Cloud, DayChip, T, textW } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BedroomWorld, HipSandwich, MAT_Y, ROOM, ROOM_W } from "./lib/sets";
import { WaveBrain } from "./lib/sets2";
import { ANAT, ANAT_W, AnatomyWorld, Balance, Closet, LANDMARKS, Scoreboard, SideBody, SignalPath, SorenessChart, Vent } from "./lib/sets4";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT3_END;
export const T4 = {
  watch: at("your left hemisphere takes the watch", a0),
  creak: at("Every creaking floorboard", a0),
  vent: at("clicking vent", a0),
  jolt: at("micro jolt", a0),
  clock: at("You check the clock", a0),
  c114: at("1 14 AM", a0),
  roll: at("roll over at", a0),
  c238: at("2 38 AM", a0),
  c450: at("4 50 AM", a0),
  barely: at("barely slept", a0),
  novelty: at("Novelty makes you sleep lighter", a0),
  forgot: at("forgot how to rest", a0),
  alive: at("prioritizes keeping you alive", a0),
  eight: at("eight uninterrupted hours", a0),
  prepare: at("just as you prepare", a0),
  rebellion: at("different rebellion breaks out", a0),
  day2: at("Wake up on Day Two", a0),
  monk: at("enlightened monk", a0),
  wrestling: at("slow motion wrestling match", a0),
  hip: at("Your outer hip throbs", a0),
  shoulder: at("The tip of your shoulder", a0),
  ribs: at("muscles framing your ribs", a0),
  upright: at("pushing yourself upright", a0),
  pops: at("chorus of pops and clicks", a0),
  n35: at("Across Nights Three to Five", a0),
  climbs: at("soreness climbs before fading", a0),
  quit: at("many people quit", a0),
  closet: at("shove their mat into a closet", a0),
  crawl: at("crawl back onto memory foam", a0),
  look: at("Look closely though", a0),
  beneath: at("beneath your skin during Week One", a0),
  side: at("Side sleeping on a firm floor", a0),
  landmarks: at("narrow bony landmarks", a0),
  troch: at("greater trochanter", a0),
  acromion: at("acromion", a0),
  knees: at("the knees", a0),
  ankles: at("outer ankles", a0),
  sandwich: at("thin sandwich of muscle", a0),
  capill: at("microscopic capillaries", a0),
  gravity: at("Gravity pinches", a0),
  hose: at("garden hose", a0),
  minutes: at("Within fifteen to twenty minutes", a0),
  trickle: at("slows to a trickle", a0),
  oxygen: at("Local oxygen dips", a0),
  waste: at("waste builds", a0),
  sensors: at("specialized sensors", a0),
  mechano: at("mechanoreceptors", a0),
  noci: at("nociceptors", a0),
  pulses: at("fire warning pulses", a0),
  brainstem: at("to your brainstem", a0),
  noNeed: at("doesnt even need to wake you", a0),
  reflex: at("motor reflex", a0),
  rollBack: at("roll onto your back", a0),
  instant: at("The instant you roll off", a0),
  floods: at("oxygen rich blood floods back", a0),
  flushing: at("flushing the tissue clean", a0),
};
export const ACT4_END = mid("flushing the tissue clean", "On a soft mattress", a0);
const T4b = { fascia: at("fascia", T4.sandwich), fat: at("fat", T4.sandwich), skin: at("skin", T4.sandwich) };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const CLOCK_RECT = { x: ROOM.stand - 30 - 50, y: 905 - 296 - 32, w: 100, h: 44 };
const D_CLOCK = { from: T4.day2 - 0.6, to: T4.day2 + 0.5 };
const THEO_AM = { x: 3300 };
const HIP = { x: THEO_AM.x, y: FEET - 150 * CAST_S, r: 70 };
const D_HIP = { from: T4.side - 0.6, to: T4.side + 0.55 };

const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string }> = ({ x, y, t, size, p, rot = -6, c = "#d8342c" }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01(p * 2)}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.92} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};
const Word: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly c?: string; readonly size?: number }> = ({ x, y, t, p, c = "#e0601f", size = 44 }) =>
  p <= 0.01 ? null : <T x={x} y={y - 20 * clamp01(p)} t={t} size={size} c={c} o={clamp01(p * 1.6)} />;

// ================================================================== A · BEDROOM, Night One (the watch, the clocks)
const VENT = { x: 2250, y: 300 };
const NIGHT_KEYS: readonly CamKey[] = [
  [ACT3_END, 1.15, 3150, 580],
  [T4.creak - 0.2, 1.15, 3150, 580],
  [T4.vent, 1.0, 2700, 540],
  [T4.clock - 0.2, 1.0, 2700, 540],
  [T4.clock + 0.4, 1.6, ROOM.stand + 150, 640],
  [T4.barely + 0.6, 1.6, ROOM.stand + 150, 640],
  [T4.novelty + 0.4, 1.15, 3000, 560],
  [T4.rebellion + 0.6, 1.15, 3000, 560],
  [D_CLOCK.from - 0.6, 2.6, ROOM.stand - 30, 600],
  [D_CLOCK.from, 2.6, ROOM.stand - 30, 600],
];
const NightBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT3_END, ACT3_END + 0.6);
  const clock = now < T4.c114 ? "11:00" : now < T4.c238 ? "1:14" : now < T4.c450 ? "2:38" : "4:50";
  const s = { dark: 1, layers: 1, quilt: 1, pillows: 3, island: 0, mat: 1, clock };
  const jolts = [T4.creak + 0.3, T4.vent + 0.2, T4.jolt];
  const jolt = Math.max(0, ...jolts.map((t) => (now > t && now < t + 0.7 ? 1 - (now - t) / 0.7 : 0)));
  const rollK = now > T4.roll && now < T4.roll + 1.4 ? Math.sin(((now - T4.roll) / 1.4) * Math.PI) : 0;
  const exp: TheoExpression = now < T4.c450 ? "wired" : "tired";
  const s17 = FLOW.s17;
  const below = ease(now, T4.rebellion, T4.rebellion + 0.6);
  return (
    <>
      <SafeShot now={now} keys={NIGHT_KEYS} worldW={ROOM_W} shot="bd-night4">
        <BedroomWorld s={s} now={now}>
          <Vent x={VENT.x} y={VENT.y} click={now > T4.vent && now < T4.vent + 0.5 ? 1 : 0} />
          {below > 0.01 && <rect x={2960} y={MAT_Y - 130} width={700} height={120} rx={50} fill="#ff6b5b" opacity={0.35 * below * (0.7 + 0.3 * Math.sin(now * 6))} stroke="none" />}
          <Lying x={3170} floor={MAT_Y} scale={CAST_S} head={-1} roll={rollK * 9}>
            {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression={exp} />}
          </Lying>
          {now > T4.creak && now < T4.creak + 1.6 && (
            <g opacity={1 - ease(now, T4.creak + 1.0, T4.creak + 1.6)}>
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${3500 + i * 40} ${MAT_Y + 30} l 14 -22 l 14 22`} stroke="#8a5a3c" strokeWidth={5} fill="none" />
              ))}
            </g>
          )}
          <Word x={3440} y={MAT_Y - 40} t="CREAK" p={box(now, T4.creak + 0.2, T4.creak + 1.4)} />
          <Word x={VENT.x} y={VENT.y - 70} t="CLICK" p={box(now, T4.vent, T4.vent + 1.4)} />
          {s17 && now > T4.barely + 0.6 && now < T4.forgot && <MaskedClip now={now} at={T4.barely + 0.6} src={s17} p={box(now, T4.barely + 0.8, T4.forgot - 0.35)} shape={{ kind: "rect", x: 2570, y: 330, w: 400, h: 225, rx: 12 }} rim={PAL.paper} />}
          {/* the balance: ALIVE outweighs 8 HOURS */}
          <Balance
            x={2600}
            y={250}
            tilt={ease(now, T4.alive, T4.alive + 1.0)}
            o={box(now, T4.forgot, T4.rebellion)}
            left={
              <g>
                <path d="M -40 -70 L 40 -70 L 40 -30 Q 40 10 0 26 Q -40 10 -40 -30 Z" fill={PAL.blue} stroke={INK} strokeWidth={3} />
                <T x={0} y={-80} t="ALIVE" size={32} c={PAL.navy} />
              </g>
            }
            right={
              <g>
                <circle cx={0} cy={-36} r={30} fill="#f8eab0" stroke={INK} strokeWidth={3} />
                <T x={0} y={-80} t="8 HOURS" size={32} c={PAL.navy} />
              </g>
            }
          />
        </BedroomWorld>
        {/* the watch: a small half-lit brain above Theo, jolting */}
        <Cloud x={3330} y={330} w={360} h={250} p={box(now, ACT3_END + 0.3, T4.clock - 0.2)} from={{ x: 2930, y: MAT_Y - 160 }}>
          <g transform={`translate(${jolt * 6 * Math.sin(now * 70)} 0)`}>
            <WaveBrain x={3330} y={330} s={0.42} now={now} lc="#ffc44a" rc="rgb(120,140,230)" la={10 + jolt * 20} ra={22} lf={1.4 + jolt * 3} rf={0.3} eye={1} />
          </g>
          {jolt > 0.01 && <path d="M 3420 230 L 3390 290 L 3430 290 L 3396 360" fill="none" stroke="#ffb800" strokeWidth={10} strokeLinejoin="round" opacity={jolt} />}
        </Cloud>
      </SafeShot>
      {lead > 0.01 && (
        <g opacity={lead}>
          <Bedroom3 now={ACT3_END} />
        </g>
      )}
      <Pill x={960} y={96} t="LEFT HALF ON WATCH" p={box(now, T4.watch + 0.3, T4.creak)} fill="#fff1d6" />
      <Pill x={960} y={96} t="MICRO-JOLTS" p={box(now, T4.jolt, T4.clock)} fill="#ffe1dc" />
      <Pill x={400} y={1000} t={now < T4.c238 ? "1:14 AM" : now < T4.c450 ? "2:38 AM · ROLL OVER" : "4:50 AM · BARELY SLEPT?"} p={box(now, T4.c114, T4.novelty)} size={40} />
      <Pill x={1600} y={96} t="FORGOT HOW TO REST" p={box(now, T4.forgot, T4.alive)} size={36} strike={now > T4.forgot + 1.0} />
      <Pill x={1600} y={96} t="SURVIVAL FIRST" p={box(now, T4.alive, T4.prepare)} size={36} fill="#eaf2ff" />
      <Pill x={1500} y={96} t="A REBELLION BELOW THE NECK" p={box(now, T4.rebellion, D_CLOCK.from - 0.6)} size={34} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== B · BEDROOM, Day Two morning
const DAY_KEYS: readonly CamKey[] = [
  [D_CLOCK.to, 1.15, 3150, 560],
  [T4.pops + 1.2, 1.15, 3150, 560],
  [T4.n35 - 0.2, 1.0, 2500, 540],
  [T4.quit + 0.8, 1.0, 2500, 540],
  [T4.closet + 0.3, 1.0, 3520, 540],
  [T4.look - 0.2, 1.0, 3520, 540],
  [T4.look + 0.6, 1.15, HIP.x, 590],
  [D_HIP.from, 1.15, HIP.x, 590],
];
const MonkIcon: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <circle cx={0} cy={-70} r={60} fill="none" stroke="#ffd23f" strokeWidth={8} />
    <circle cx={0} cy={-70} r={30} fill="#ffd9c0" />
    <path d="M -50 40 Q -40 -30 0 -36 Q 40 -30 50 40 Z" fill={PAL.orange} />
    <path d="M -80 40 Q 0 70 80 40" fill="none" strokeWidth={10} stroke={PAL.orange} />
  </g>
);
const DayBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = { dark: 0, layers: 1, quilt: 1, pillows: 3, island: 0, mat: now < T4.closet ? 1 : 1 - ease(now, T4.closet, T4.closet + 1.0), clock: "7:30" };
  const s18 = FLOW.s18;
  const pain = (t: number) => box(now, t, T4.n35);
  const throb = 0.6 + 0.4 * Math.sin(now * 7);
  const tx = THEO_AM.x;
  return (
    <>
      <SafeShot now={now} keys={DAY_KEYS} worldW={ROOM_W} shot="bd-day4">
        <BedroomWorld s={s} now={now}>
          <Closet x={4060} open={ease(now, T4.closet - 0.3, T4.closet + 0.3) * (1 - ease(now, T4.crawl + 0.8, T4.crawl + 1.4))} />
          <Theo x={tx} y={FEET} scale={CAST_S} pj expression={now < T4.hip ? "tired" : "worried"} sweat={now > T4.upright ? 2 : 0} />
          {/* hip, shoulder, ribs, spine */}
          <circle cx={tx + 40} cy={FEET - 150 * CAST_S} r={44} fill="#ff6b5b" opacity={0.45 * pain(T4.hip) * throb} stroke="none" />
          <circle cx={tx + 60} cy={FEET - 268 * CAST_S} r={30} fill="#8d6a9f" opacity={0.6 * pain(T4.shoulder)} stroke="none" />
          {pain(T4.ribs) > 0.01 && (
            <g opacity={pain(T4.ribs)} stroke="#e0601f" strokeWidth={5} fill="none" strokeLinecap="round">
              {[0, 1, 2].map((i) => (
                <path key={i} d={`M ${tx - 50} ${FEET - (230 - i * 18) * CAST_S} q 20 -10 40 0 q 20 10 40 0`} />
              ))}
            </g>
          )}
          <Word x={tx + 230} y={FEET - 300 * CAST_S} t="POP!" p={box(now, T4.pops, T4.n35)} />
          <Word x={tx + 260} y={FEET - 220 * CAST_S} t="CLICK!" p={box(now, T4.pops + 0.3, T4.n35)} />
          <Word x={tx + 220} y={FEET - 140 * CAST_S} t="POP!" p={box(now, T4.pops + 0.6, T4.n35)} />
          {s18 && now > T4.hip + 0.2 && now < T4.n35 + 0.2 && <MaskedClip now={now} at={T4.hip + 0.2} src={s18} p={box(now, T4.hip + 0.2, T4.n35)} shape={{ kind: "rect", x: 2600, y: 330, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />}
          {/* soreness chart over Nights 1–7 */}
          {now > T4.n35 - 0.3 && (
            <g opacity={box(now, T4.n35 - 0.3, T4.closet - 0.3)}>
              <SorenessChart x={1640} y={210} w={640} h={200} p={ease(now, T4.n35, T4.climbs + 1.2)} band={ease(now, T4.quit - 0.2, T4.quit + 0.3)} />
            </g>
          )}
          {/* the mat rolls into the closet */}
          {now > T4.closet && now < T4.closet + 1.2 && (
            <g transform={`translate(${lerp(ROOM.matL + 300, 4060, ease(now, T4.closet, T4.closet + 1.0))} ${MAT_Y - 40})`} opacity={1 - ease(now, T4.closet + 0.9, T4.closet + 1.2)}>
              <ellipse cx={0} cy={0} rx={50} ry={50} fill="#9ad8c8" stroke={INK} strokeWidth={3} />
              <ellipse cx={0} cy={0} rx={20} ry={20} fill="#7fc8b6" stroke={INK} strokeWidth={2} />
            </g>
          )}
        </BedroomWorld>
        <Cloud x={2700} y={300} w={330} h={260} p={box(now, T4.monk - 0.2, T4.wrestling)} from={{ x: tx - 120, y: FEET - 380 * CAST_S }}>
          <MonkIcon x={2700} y={330} />
          {now > T4.monk + 0.5 && <Mark x={2800} y={220} kind="cross" r={34} />}
        </Cloud>
        <Scoreboard x={2700} y={300} p={box(now, T4.wrestling + 0.2, T4.hip)} />
      </SafeShot>
      <DayChip t="NIGHTS 2–7 · BRUISED" p={box(now, D_CLOCK.to, T4.monk + 1.5)} />
      <Pill x={960} y={1000} t="HIP ACHE" p={box(now, T4.hip, T4.n35)} fill="#ffe1dc" />
      <Pill x={1300} y={1000} t="BRUISED SHOULDER" p={box(now, T4.shoulder, T4.n35)} fill="#f3ecff" />
      <Pill x={620} y={1000} t="TIGHT RIBS" p={box(now, T4.ribs, T4.n35)} />
      <Pill x={960} y={96} t="NIGHTS 3–5: IT GETS WORSE FIRST" p={box(now, T4.climbs, T4.quit)} />
      <Pill x={960} y={96} t="THE QUIT WINDOW" p={box(now, T4.quit, T4.closet)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="BACK TO MEMORY FOAM" p={box(now, T4.crawl, T4.look)} />
      <Pill x={1520} y={96} t="BENEATH THE SKIN · WEEK ONE" p={box(now, T4.beneath, D_HIP.from)} size={32} fill="#eaf2ff" />
    </>
  );
};

// ================================================================== C · ANATOMY wall
const ANAT_KEYS: readonly CamKey[] = [
  [D_HIP.to, 1.2, ANAT.bones + 30, 500],
  [T4.sandwich - 0.5, 1.2, ANAT.bones + 30, 500],
  [T4.sandwich + 0.2, 1.0, (ANAT.bones + ANAT.sandwich) / 2, 540],
  [T4.sandwich + 0.9, 1.27, ANAT.sandwich + 80, 520],
  [T4.minutes - 0.4, 1.27, ANAT.sandwich + 80, 520],
  [T4.minutes + 0.3, 1.0, (ANAT.sandwich + ANAT.signal) / 2, 540],
  [T4.minutes + 1.0, 1.15, ANAT.signal, 520],
  [ACT4_END, 1.15, ANAT.signal, 520],
];
export const AnatBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s19 = FLOW.s19;
  const lm = [
    { t: T4.troch, s: "GREATER TROCHANTER", p: LANDMARKS.hip, dy: -200 },
    { t: T4.acromion, s: "ACROMION", p: LANDMARKS.shoulder, dy: -240 },
    { t: T4.knees, s: "KNEES", p: LANDMARKS.knee, dy: -160 },
    { t: T4.ankles, s: "ANKLES", p: LANDMARKS.ankle, dy: -150 },
  ];
  const sigP = ease(now, T4.pulses, T4.brainstem + 0.6);
  const backP = ease(now, T4.floods, T4.floods + 1.2);
  const hostX = now < T4.sandwich ? ANAT.bones + 730 : now < T4.minutes ? ANAT.sandwich + 710 : ANAT.signal - 640;
  const hostO = now < T4.sandwich ? 0 : now < T4.minutes ? ease(now, T4.sandwich + 0.9, T4.sandwich + 1.3) * (1 - ease(now, T4.minutes - 0.5, T4.minutes - 0.1)) : ease(now, T4.minutes + 1.0, T4.minutes + 1.4);
  return (
    <>
      <SafeShot now={now} keys={ANAT_KEYS} worldW={ANAT_W} shot="bd-anat">
        <AnatomyWorld>
          {/* BONES */}
          <T x={ANAT.bones} y={210} t="SIDE-SLEEPING ON A FIRM FLOOR" size={46} c={PAL.navy} o={ease(now, D_HIP.to, D_HIP.to + 0.4)} />
          <SideBody glow={ease(now, T4.landmarks, T4.landmarks + 0.5)} now={now} />
          {lm.map((l) => (
            <g key={l.s} opacity={ease(now, l.t, l.t + 0.3)}>
              <path d={`M ${l.p.x} ${l.p.y + l.dy + 20} L ${l.p.x} ${l.p.y + 10}`} stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
              <rect x={l.p.x - textW(l.s, 30) / 2 - 16} y={l.p.y + l.dy - 32} width={textW(l.s, 30) + 32} height={48} rx={14} fill="#ffe1dc" stroke={INK} strokeWidth={2.2} />
              <T x={l.p.x} y={l.p.y + l.dy + 2} t={l.s} size={30} c={PAL.navy} />
            </g>
          ))}
          {/* SANDWICH */}
          <T x={ANAT.sandwich} y={210} t="A THIN SANDWICH" size={46} c={PAL.navy} o={ease(now, T4.sandwich + 0.6, T4.sandwich + 1.0)} />
          <HipSandwich x={ANAT.sandwich - 60} y={560} s={1.25} nerves={0} press={ease(now, T4.gravity, T4.gravity + 0.8)} fascia={ease(now, T4b.fascia, T4b.fascia + 0.4)} now={now} />
          {[
            { t: T4.sandwich, s: "MUSCLE", y: 470 },
            { t: T4b.fascia, s: "FASCIA", y: 545 },
            { t: T4b.fat, s: "FAT", y: 600 },
            { t: T4b.skin, s: "SKIN", y: 660 },
          ].map((r) => (
            <T key={r.s} x={ANAT.sandwich + 470} y={r.y} t={r.s} size={32} c={PAL.navy} anchor="start" o={ease(now, r.t, r.t + 0.3)} />
          ))}
          <T x={ANAT.sandwich - 460} y={800} t="CAPILLARIES" size={30} c="#d8342c" o={ease(now, T4.capill, T4.capill + 0.3)} />
          {now > T4.gravity && (
            <g opacity={ease(now, T4.gravity, T4.gravity + 0.3)}>
              <path d={`M ${ANAT.sandwich - 480} 280 L ${ANAT.sandwich - 480} 400`} stroke={PAL.navy} strokeWidth={10} strokeLinecap="round" />
              <path d={`M ${ANAT.sandwich - 505} 375 L ${ANAT.sandwich - 480} 405 L ${ANAT.sandwich - 455} 375`} stroke={PAL.navy} strokeWidth={10} fill="none" strokeLinecap="round" />
              <T x={ANAT.sandwich - 480} y={265} t="GRAVITY" size={32} c={PAL.navy} />
            </g>
          )}
          {s19 && now > T4.hose - 0.3 && now < T4.minutes && <MaskedClip now={now} at={T4.hose - 0.3} src={s19} p={box(now, T4.hose - 0.3, T4.minutes - 0.4)} shape={{ kind: "rect", x: ANAT.sandwich + 410, y: 296, w: 280, h: 158, rx: 12 }} rim={PAL.paper} />}
          {/* SIGNAL */}
          <T x={ANAT.signal} y={210} t="15–20 MINUTES STILL" size={46} c={PAL.navy} o={ease(now, T4.minutes + 0.8, T4.minutes + 1.2)} />
          <SignalPath x={ANAT.signal - 280} yTop={340} yBot={640} p={sigP} back={backP} now={now} />
          <T x={ANAT.signal - 280} y={760} t="HIP TISSUE" size={30} c={PAL.navy} o={ease(now, T4.minutes + 1.0, T4.minutes + 1.4)} />
          <T x={ANAT.signal - 410} y={296} t="BRAINSTEM" size={26} c={PAL.navy} anchor="end" o={ease(now, T4.brainstem, T4.brainstem + 0.3)} />
          {[
            { t: T4.trickle, s: "FLOW: A TRICKLE", y: 330, c: "#d8342c" },
            { t: T4.oxygen, s: "OXYGEN DIPS", y: 420, c: PAL.blue },
            { t: T4.waste, s: "WASTE BUILDS", y: 510, c: "#7d8b99" },
            { t: T4.mechano, s: "PRESSURE SENSORS", y: 600, c: PAL.navy },
            { t: T4.noci, s: "LOW-OXYGEN SENSORS", y: 660, c: PAL.navy },
          ].map((r) => (
            <T key={r.s.slice(0, 6)} x={ANAT.signal - 60} y={r.y} t={r.s} size={34} c={r.c} anchor="start" o={box(now, r.t, T4.noNeed - 0.4)} />
          ))}
          {[
            { t: T4.noNeed, s: "NO NEED TO WAKE YOU", y: 330, c: PAL.navy },
            { t: T4.reflex, s: "MOTOR REFLEX: ROLL!", y: 420, c: "#e0601f" },
            { t: T4.floods, s: "FRESH BLOOD FLOODS BACK", y: 510, c: "#d8342c" },
          ].map((r) => (
            <T key={r.s} x={ANAT.signal - 60} y={r.y} t={r.s} size={34} c={r.c} anchor="start" o={ease(now, r.t, r.t + 0.3)} />
          ))}
          {now > T4.reflex && (
            <g transform={`translate(${ANAT.signal + 300} 640) rotate(${ease(now, T4.rollBack, T4.rollBack + 1.0) * 180})`} opacity={ease(now, T4.reflex, T4.reflex + 0.3)}>
              <ellipse cx={0} cy={0} rx={110} ry={40} fill="#cfe0fb" stroke={INK} strokeWidth={3} />
              <circle cx={-130} cy={-10} r={34} fill="#cfe0fb" stroke={INK} strokeWidth={3} />
            </g>
          )}
          {now > T4.flushing && <Mark x={ANAT.signal + 300} y={760} kind="tick" r={34 * Math.min(1, pop(now, T4.flushing))} />}
          {hostO > 0.01 && (
            <g opacity={hostO}>
              <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
            </g>
          )}
        </AnatomyWorld>
      </SafeShot>
      <Pill x={960} y={1000} t="NARROW BONY LANDMARKS" p={box(now, T4.landmarks, T4.troch)} />
      <Pill x={960} y={1000} t="LIKE STEPPING ON A GARDEN HOSE" p={box(now, T4.hose, T4.minutes)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="WARNING PULSES → BRAINSTEM" p={box(now, T4.pulses, T4.noNeed)} fill="#ffe1dc" />
      <Stamp x={1300} y={955} t="FLUSHED CLEAN" size={50} p={pop(now, T4.flushing + 0.2)} rot={-4} c="#2a9d8f" />
    </>
  );
};

// ================================================================== scenes
export const ACT4_SCENES = [
  mkScene("B4-Night", ACT3_END, D_CLOCK.from, NightBody),
  crossScene("B4-ClockDive", D_CLOCK.from, D_CLOCK.to, { outer: NightBody, inner: DayBody, portal: gateRect(NIGHT_KEYS, D_CLOCK.from, ROOM_W, CLOCK_RECT.x, CLOCK_RECT.y, CLOCK_RECT.w, CLOCK_RECT.h, 8), innerBg: "#cdd8f6" }),
  mkScene("B4-Day", D_CLOCK.to, D_HIP.from, DayBody),
  crossScene("B4-HipDive", D_HIP.from, D_HIP.to, {
    outer: DayBody,
    inner: AnatBody,
    portal: gateCircle(DAY_KEYS, D_HIP.from, ROOM_W, HIP.x, HIP.y, HIP.r),
    rim: "#ff6b5b",
    flash: "#ffeef0",
    innerBg: "#e9f4ee",
    lines: true,
  }),
  mkScene("B4-Anatomy", D_HIP.to, ACT4_END, AnatBody),
];

export const ACT4_SFX: SfxCue[] = [
  cue(T4.watch, "pop-small"),
  cue(T4.creak + 0.2, "squeak", 0.5),
  cue(T4.vent, "click"),
  cue(T4.jolt, "neuron-zap", 0.45),
  cue(T4.c114, "clock-tick"),
  cue(T4.c238, "clock-tick"),
  cue(T4.roll, "whoosh-soft"),
  cue(T4.c450, "clock-tick"),
  cue(T4.barely, "pop-small"),
  cue(T4.forgot + 1.0, "click"),
  cue(T4.alive, "clank", 0.5),
  cue(T4.rebellion, "pop"),
  cue(D_CLOCK.from + 0.05, "whoosh"),
  cue(T4.monk, "heavenly-shimmer", 0.5),
  cue(T4.monk + 0.5, "click"),
  cue(T4.wrestling + 0.2, "deskbell", 0.5),
  cue(T4.hip, "boing"),
  cue(T4.shoulder, "pop-small"),
  cue(T4.ribs, "pop-small"),
  cue(T4.pops, "pop"),
  cue(T4.pops + 0.3, "click"),
  cue(T4.pops + 0.6, "pop"),
  cue(T4.n35, "swipe"),
  cue(T4.quit, "ding"),
  cue(T4.closet, "whoosh-soft"),
  cue(T4.crawl, "pop-small"),
  cue(D_HIP.from + 0.05, "whoosh"),
  cue(T4.landmarks, "ding"),
  cue(T4.troch, "pop-small"),
  cue(T4.acromion, "pop-small"),
  cue(T4.knees, "pop-small"),
  cue(T4.ankles, "pop-small"),
  cue(T4.sandwich + 0.2, "whoosh-soft"),
  cue(T4.capill, "drip"),
  cue(T4.gravity, "squeak", 0.5),
  cue(T4.hose, "splash", 0.35),
  cue(T4.minutes + 0.3, "whoosh-soft"),
  cue(T4.oxygen, "power-down", 0.5),
  cue(T4.sensors, "pop-small"),
  cue(T4.pulses, "neuron-zap", 0.45),
  cue(T4.reflex, "boing"),
  cue(T4.floods, "drip"),
  cue(T4.flushing + 0.2, "sparkle-twinkle"),
];
