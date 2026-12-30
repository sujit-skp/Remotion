// Story 18.3 · ACT 1 = PART 1 ("You have one ping-pong ball…" → "…turns the entire concept of reality upside down.")
//  A  THE BALL — one ball, ten minutes; a world appears inside it (Flow s6); no warning → DIVE through the ball →
//  B  LIVING ROOM — cut it, tape it, headphones, red lamp (Flow s1, s2); no drugs, awake, healthy → DIVE into the taped eyes →
//  C  RED CURTAIN — ripple, shadows, tunnels, voices, faces/animals/landscapes (Flow s3, s4, s5) → through a ball window →
//  D  GANZFELD — not a rare glitch; just watch this one (Flow s6) → through the board →
//  E  NO WAY — Ethan and two pieces of plastic (Flow s7) → DIVE into his head →
//  F  CINEMA — the Pink Brain needs ten minutes (Flow s3, s8) → through the screen →
//  G  THE CLIMB — eight levels (Flow s9). Part 2 opens with the dive through step 1.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, PAL, Wear } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { FLOW } from "./lib/flow";
import { Glow, NoSign, T } from "./lib/common";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp } from "./lib/neon";
import { Armchair, Ball, CLIMB, Climb, HalfBall, Headphones, LIDS, Lids, LivingRoom, ROOM, handOf, stepTop, stepX } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T1 = {
  ball: at("ping pong ball"), ten: at("ten minutes before"), see: at("starts seeing things"), why: at("Why does it never"), fake: at("fake"), fakeEnd: endOf("fake"),
  take: at("Take an ordinary"), slice: at("slice it"), half: at("cleanly in half"), tape: at("Tape one half"), left: at("over your left eye"), other: at("and the other half"), right: at("over your right eye"),
  phones: at("Put on a pair"), noise: at("steady featureless"), lie: at("lie back"), lamp: at("soft red lamp"), glow: at("glow in front"),
  drug: at("You havent taken"), sleep: at("You arent sleep"), healthy: at("completely healthy"), awake: at("wide awake"), own: at("your own living room"), ownEnd: endOf("your own living room"),
  first: at("For the first few"), curtain: at("glowing curtain"), then: at("Then for many"), mark: at("ten minute mark"), eerie: at("something eerie"), ripple: at("begins to ripple"), shadows: at("Shadows pool"), tunnels: at("Geometric tunnels"),
  hear: at("Some people hear"), music: at("music hidden"), others: at("others watch"), faces: at("formed faces"), animals: at("animals or landscapes"), land: at("landscapes drift"), ballsEnd: endOf("inside of the ping pong balls"),
  simple: at("That simple household"), ganz: at("Ganzfeld"), truth: at("exposes a truth"), rare: at("a rare glitch"), broken: at("broken minds"), trips: at("psychedelic trips"), every: at("everyday brain is"), bored: at("minutes of boredom"), world: at("inventing a world"), notAll: at("Not everyone sees"), seiz: at("seizures or psychosis"), just: at("please just watch"), justEnd: endOf("just watch this one"),
  hears: at("Ethan hears about"), noway: at("Theres no way"), plasticEnd: endOf("two pieces of plastic"),
  inside: at("Inside his skull"), cracks: at("cracks its knuckles"), give: at("Give me ten minutes"), cast: at("Ill cast a"), fantasy: at("medieval fantasy"), lidsEnd: endOf("behind your eyelids"),
  under: at("To understand why"), paint: at("paint over reality"), climb: at("we are going to climb"), eight: at("eight levels of"), harmless: at("a harmless glitch"), today: at("already run today"), ending: at("and ending with"), real: at("neuroscientific realization"), upside: at("upside down"), end: endOf("upside down"),
};
/** Part 2 opens with the dive through step 1 of the climb. */
export const CLIMB_OUT = { from: T1.end + 0.05, to: T1.end + 1.0 };
export const ACT1_END = CLIMB_OUT.from;
const DA = D(T1.fakeEnd, 0.8), DB = D(T1.ownEnd, 0.9), DC = D(T1.ballsEnd), DD = D(T1.justEnd), DE = D(T1.plasticEnd), DF = D(T1.lidsEnd);

const smoothArc = (a: { x: number; y: number }, b: { x: number; y: number }, k: number, up: number) => ({ x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) - up * 4 * k * (1 - k) });

// ================================================================== A · THE BALL
const BL = { x: 960, y: 420, r: 270, ethan: 330, brain: 1560, host: 1240 } as const;
const blNeon = [circleProp("ball-ring", BL.x, BL.y, BL.r + 34, NEO.pink)];
const BL_OUT: CamKey = [DA.from, 1.35, BL.x, BL.y + 40];
const BallA: React.FC<Now> = ({ now }) => {
  const k = ease(now, T1.see - 0.1, T1.see + 0.5);
  const left = Math.max(0, 600 * (1 - ease(now, T1.ten, T1.see + 0.1)));
  const mm = Math.floor(left / 60), ss = Math.floor(left % 60);
  const lamp = now > T1.why;
  const h = handOf(BL.ethan, 1, 128);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1.06, 960, 520], [1.6, 1.0, 960, 540], [DA.from - 0.55, 1.0, 960, 540], BL_OUT]} worldW={1920} shot="hl-ball">
        <Room w={1920} wall="#8fe6dc" floor="#ffd59a" />
        <Glow x={BL.x} y={BL.y} r={620} o={0.9} c="#ffffff" />
        <NeonGroup props={blNeon} />
        <P>
          <g transform={`translate(${BL.x} ${BL.y})`}><Ball r={BL.r} /></g>
          <g transform={`translate(${h.x} ${h.y - 30})`}><Ball r={34} /></g>
        </P>
        <L kind="props"><T x={BL.x} y={BL.y + 74} t={`${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`} size={150} c={left < 1 ? "#ff4d5e" : PAL.navy} o={1 - k} /></L>
        {k > 0.01 && <g opacity={k}><MaskedClip now={now} at={0} src={FLOW.s6} shape={{ kind: "circle", x: BL.x, y: BL.y, r: BL.r - 10 }} rim="#ffffff" capScale={1.4} /></g>}
        <Ethan x={BL.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T1.see ? "shock" : "happy"} rightArm={128 + 3 * Math.sin(now * 2)} leftArm={14} />
        <Brain x={BL.brain} y={FEET} scale={1.3} mood={lamp ? "happy" : "neutral"} leftArm={lamp ? 128 : 24} rightArm={lamp ? 128 : 24} />
        <P>
          <rect x={BL.brain - 150} y={150} width={300} height={190} rx={22} fill="#ffffff" />
          <path d={`M ${BL.brain - 52} 262 Q ${BL.brain - 52} 188 ${BL.brain} 188 Q ${BL.brain + 52} 188 ${BL.brain + 52} 262 Z`} fill="#c9d1e0" /><rect x={BL.brain - 72} y={262} width={144} height={24} rx={8} fill="#5a6488" />
          <T x={BL.brain} y={326} t="WARNING LIGHT" size={28} c={PAL.navy} />
        </P>
        <NoSign x={BL.brain} y={226} r={62} p={box(now, T1.why + 0.35)} />
        <HostR now={now} x={BL.host + 68} y={FEET + 72} wow={now > T1.see} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.see + 0.1, T1.why - 0.05, "A HEALTHY BRAIN", C_KEY, 480], [T1.why + 0.35, DA.from - 0.45, "OFF. ALWAYS OFF.", C_WARN, 1600]]} /></Screen>
    </>
  );
};

// ================================================================== B · LIVING ROOM
const EYE = { x: ROOM.ethan + 4 * CAST_S, y: FEET + (70 - 320) * CAST_S };
const RM_OUT: CamKey = [DB.from, 1.9, EYE.x + 20, EYE.y];
const RM_KEYS: readonly CamKey[] = [
  [DA.to, 1.0, 960, 540],
  [DB.from - 0.75, 1.0, 960, 540], RM_OUT,
];
const seat = (i: number) => ({ x: ROOM.ethan + (14 * (i ? 1 : -1) + 4) * CAST_S, y: EYE.y });
const halfAt = (i: number) => ({ x: ROOM.table + ROOM.ball + (i ? 56 : -56), y: 690 });
const CHECKS = [[T1.drug, "drug"], [T1.sleep, "moon"], [T1.healthy, "heart"], [T1.awake, "eye"]] as const;
const Badge: React.FC<{ readonly k: string }> = ({ k }) => (
  <>
    <circle r={46} fill="#ffffff" />
    {k === "drug" && <g transform="rotate(-35)"><rect x={-28} y={-13} width={56} height={26} rx={13} fill="#ffffff" /><path d="M 0 -13 L 15 -13 A 13 13 0 0 1 15 13 L 0 13 Z" fill="#ff7f6e" /></g>}
    {k === "moon" && <path d="M 6 -28 A 28 28 0 1 0 28 12 A 22 22 0 1 1 6 -28 Z" fill="#8fa4ff" />}
    {k === "heart" && <path d="M 0 28 C -48 -2 -24 -36 0 -14 C 24 -36 48 -2 0 28 Z" fill="#ff4d7a" />}
    {k === "eye" && <><path d="M -34 0 Q 0 -34 34 0 Q 0 34 -34 0 Z" fill="#ffffff" /><circle r={12} fill="#4d92f0" /><circle r={5} fill={PAL.ink} /></>}
  </>
);
const RoomB: React.FC<Now> = ({ now }) => {
  const cut = ease(now, T1.half, T1.half + 0.45);
  const fly = [ease(now, T1.left - 0.35, T1.left + 0.3), ease(now, T1.right - 0.35, T1.right + 0.3)];
  const ph = ease(now, T1.phones + 0.15, T1.phones + 0.85);
  const red = ease(now, T1.lamp, T1.lamp + 0.5);
  const only = fly[0] < 1 ? "none" : fly[1] < 1 ? "left" : undefined;
  const pic = now < T1.phones ? 1 : 2;
  const line = vis(now, T1.slice - 0.1, T1.half, 0.12);
  return (
    <>
      <SafeShot now={now} keys={RM_KEYS} worldW={1920} shot="hl-room">
        <LivingRoom now={now} red={red} cut={cut} left={fly[0] < 0.01} right={fly[1] < 0.01} phones={ph < 0.01} pic={pic} picP={pic === 1 ? 1 : 0.55 + 0.45 * Math.min(1, pop(now, T1.phones))} />
        <Armchair x={ROOM.ethan} c="#5b9bd5" c2="#8fc1ee" />
        <Ethan x={ROOM.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T1.lie ? "happy" : "neutral"} />
        <Wear x={ROOM.ethan} y={FEET} sitting kind="balls" only={only} phones={ph >= 1} />
        <P>
          {line > 0.01 && <path d={`M ${ROOM.table + ROOM.ball} 566 L ${ROOM.table + ROOM.ball} ${lerp(566, 688, ease(now, T1.slice, T1.half))}`} stroke="#ff2e6e" strokeWidth={7} strokeDasharray="13 11" opacity={line} />}
          {[0, 1].map((i) => { if (fly[i] < 0.01 || fly[i] >= 1) return null; const q = smoothArc(halfAt(i), seat(i), fly[i], 90); return <g key={i} transform={`translate(${q.x} ${q.y}) scale(${lerp(1, 0.5, fly[i])}) rotate(${fly[i] * 180})`}><HalfBall r={50} /></g>; })}
          {ph >= 0.01 && ph < 1 && (() => { const q = smoothArc({ x: ROOM.table + 62, y: 640 }, { x: ROOM.ethan, y: EYE.y }, ph, 110); return <g transform={`translate(${q.x} ${q.y}) scale(${lerp(1, 1.85, ph)})`}><Headphones /></g>; })()}
        </P>
        {CHECKS.map(([a, k], i) => <Icon key={k} x={392 + i * 101} y={210} p={box(now, a + 0.1, DB.from - 0.6)}><Badge k={k} /></Icon>)}
        {CHECKS.map(([a, k], i) => <Tick key={k} x={392 + i * 101} y={282} ok s={0.62} p={box(now, a + 0.5, DB.from - 0.6)} />)}
        <HostR now={now} x={ROOM.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.take + 0.2, T1.slice - 0.3, "ONE ORDINARY BALL"], [T1.half, T1.tape - 0.1, "CUT IN HALF", C_KEY], [T1.left, T1.other - 0.05, "LEFT EYE", C_KEY], [T1.right, T1.phones - 0.05, "RIGHT EYE", C_KEY], [T1.noise, T1.lie - 0.05, "PLAIN WHITE NOISE"], [T1.lamp, T1.drug - 0.2, "ONE SOFT RED LAMP", C_WARN], [T1.drug + 0.1, T1.sleep - 0.05, "ZERO DRUGS", C_GOOD], [T1.sleep + 0.1, T1.healthy - 0.3, "WELL RESTED", C_GOOD], [T1.healthy, T1.own - 0.1, "HEALTHY AND AWAKE", C_GOOD], [T1.own, DB.from - 0.5, "AT HOME", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · RED CURTAIN (what he sees)
const CU = { ethan: 285, win: [[690, 610], [1015, 610], [1340, 610]], r: 140, clock: { x: 690, y: 210 }, flow: { x: 1590, y: 252, w: 480, h: 270 }, host: 1765 } as const;
const cuNeon = [frNeon("curtain-flow", CU.flow, NEO.gold), circleProp("curtain-clock", CU.clock.x, CU.clock.y, 128, NEO.cyan)];
const CU_OUT: CamKey = [DC.from, 1.35, CU.win[2][0], CU.win[2][1] - 60];
const Vision: React.FC<{ readonly n: number; readonly now: number }> = ({ n, now }) => (
  <g strokeWidth={5}>
    {n === 0 && <><path d="M 24 -96 Q -48 -100 -58 -36 L -60 -14 L -88 22 L -62 30 L -64 48 L -52 56 L -62 74 Q -58 98 -22 92 L -14 118 L 62 118 Q 50 60 72 20 Q 92 -78 24 -96 Z" fill="#ffd9c9" /><path d="M -42 -12 Q -30 -22 -16 -12" fill="none" /><circle cx={-32} cy={-2} r={6} fill={PAL.ink} stroke="none" /></>}
    {n === 1 && <g transform={`translate(${8 * Math.sin(now * 1.4)} 0)`}><path d="M -36 -52 Q -60 -78 -56 -112 M -52 -84 L -84 -100 M 36 -52 Q 60 -78 56 -112 M 52 -84 L 84 -100" fill="none" strokeWidth={11} stroke="#8a5a35" /><path d="M -40 -44 L -84 -48 Q -78 -16 -44 -20 M 40 -44 L 84 -48 Q 78 -16 44 -20" fill="#e6a56a" /><path d="M -46 -46 Q 0 -72 46 -46 Q 50 10 26 58 Q 0 82 -26 58 Q -50 10 -46 -46 Z" fill="#e6a56a" /><circle cx={-22} cy={-6} r={8} fill={PAL.ink} /><circle cx={22} cy={-6} r={8} fill={PAL.ink} /><ellipse cy={56} rx={17} ry={11} fill={PAL.ink} /></g>}
    {n === 2 && <><circle cx={52} cy={-60} r={30} fill="#ffd23f" /><path d="M -150 60 L -60 -58 L 6 28 L 50 -20 L 150 70 L 150 150 L -150 150 Z" fill="#8b7bf0" /><path d="M -84 -26 L -60 -58 L -36 -26 L -52 -16 L -62 -26 L -72 -14 Z" fill="#ffffff" /><path d="M -150 70 Q -40 30 40 76 T 150 80 L 150 150 L -150 150 Z" fill="#5fc980" /></>}
  </g>
);
const CurtainC: React.FC<Now> = ({ now }) => {
  const rip = ease(now, T1.ripple - 0.1, T1.ripple + 0.9);
  const dark = ease(now, T1.shadows, T1.shadows + 1.0) * (1 - 0.6 * ease(now, T1.hear, T1.hear + 0.6));
  const tun = vis(now, T1.tunnels, T1.hear - 0.1, 0.5);
  const mins = 10 * ease(now, T1.first, T1.mark + 0.3);
  const hearP = vis(now, T1.hear + 0.2, T1.others - 0.1, 0.35);
  const N = 25;
  const edge = (i: number, y: number) => -120 + i * 90 + rip * 34 * Math.sin(y / 130 + now * 2.4 + i * 0.5);
  const fold = (i: number) => { const ys = Array.from({ length: 13 }, (_, j) => -60 + j * 100); return `M ${ys.map((y) => `${edge(i, y).toFixed(1)} ${y}`).join(" L ")} L ${[...ys].reverse().map((y) => `${edge(i + 1, y).toFixed(1)} ${y}`).join(" L ")} Z`; };
  return (
    <>
      <SafeShot now={now} keys={[[DB.to, 1.0, 960, 540], [DC.from - 0.6, 1.0, 960, 540], CU_OUT]} worldW={1920} shot="hl-curtain">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1300} fill="#ff6a60" />
          {Array.from({ length: N }, (_, i) => <path key={i} d={fold(i)} fill={i % 2 ? "#ff8176" : "#ff6258"} stroke="none" />)}
        </L>
        <Glow x={860} y={480} r={820} o={0.75} c="#ffd0b8" />
        {dark > 0.01 && [[-40, -40, 520], [1960, 1080, 560], [-40, 1100, 560], [1240, -60, 420]].map(([x, y, r], i) => <Glow key={i} x={x} y={y} r={r * (0.7 + 0.3 * dark) + 18 * Math.sin(now * 1.6 + i)} o={0.95 * dark} c="#5b2a86" />)}
        {tun > 0.01 && (
          <L kind="props">
            <g transform="translate(1010 600)" opacity={tun} fill="none">
              {Array.from({ length: 9 }, (_, i) => { const f = ((i / 9 + now * 0.16) % 1); const r = 26 + 270 * f * f; const pts = Array.from({ length: 6 }, (_, j) => { const a = (j / 6) * Math.PI * 2 + now * 0.5 + f * 1.6; return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a)).toFixed(1)}`; }).join(" "); return <polygon key={i} points={pts} stroke={["#ffe27a", "#7df0e0", "#ffffff"][i % 3]} strokeWidth={5 + 13 * f} opacity={clamp01(f * 5) * clamp01((1 - f) * 5)} strokeLinejoin="round" />; })}
            </g>
          </L>
        )}
        <L kind="bg"><rect x={-100} y={FEET - 2} width={2120} height={300} fill="#ffc4ab" /><path d={`M -100 ${FEET - 2} L 2020 ${FEET - 2}`} stroke={PAL.ink} strokeWidth={3} /></L>
        <NeonGroup props={cuNeon} />
        <Armchair x={CU.ethan} c="#5b9bd5" c2="#8fc1ee" />
        <Ethan x={CU.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T1.ripple ? "shock" : "neutral"} />
        <Wear x={CU.ethan} y={FEET} sitting kind="balls" phones />
        <P>
          <circle cx={CU.clock.x} cy={CU.clock.y} r={106} fill="#ffffff" />
          <path d={mins > 0.05 ? `M ${CU.clock.x} ${CU.clock.y} L ${CU.clock.x} ${CU.clock.y - 88} A 88 88 0 0 1 ${CU.clock.x + 88 * Math.sin((mins / 60) * 2 * Math.PI)} ${CU.clock.y - 88 * Math.cos((mins / 60) * 2 * Math.PI)} Z` : ""} fill="#ffb0a5" stroke="none" />
          <T x={CU.clock.x} y={CU.clock.y + 24} t={String(Math.round(mins))} size={78} c={PAL.navy} /><T x={CU.clock.x} y={CU.clock.y + 66} t="MIN" size={34} c={PAL.navy} />
        </P>
        <Fl now={now} n={now < T1.tunnels - 0.05 ? 3 : now < T1.others - 0.05 ? 4 : 5} f={CU.flow} p={now < T1.tunnels - 0.05 ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, now < T1.others - 0.05 ? T1.tunnels - 0.05 : T1.others - 0.05))} />
        {hearP > 0.01 && (
          <P w={4}>
            <g opacity={hearP}>
              {[0, 1, 2, 3].map((i) => { const f = (now * 0.35 + i / 4) % 1; return <g key={i} transform={`translate(${1210 - 720 * f} ${520 + 60 * Math.sin(f * 7 + i)}) scale(${1.9 - 0.8 * f})`} opacity={clamp01(f * 6) * clamp01((1 - f) * 6)}>{i % 2 ? <path d="M -14 30 L -14 -40 L 34 -50 L 34 20" fill="none" strokeWidth={8} /> : <path d="M -50 -24 Q -50 -46 0 -46 Q 50 -46 50 -20 Q 50 8 4 8 L -16 30 L -18 6 Q -50 4 -50 -24 Z" fill="#ffffff" />}{i % 2 ? <><ellipse cx={-26} cy={30} rx={17} ry={13} fill="#4d92f0" /><ellipse cx={22} cy={20} rx={17} ry={13} fill="#4d92f0" /></> : <path d="M -26 -26 L 26 -26 M -26 -10 L 10 -10" strokeWidth={6} stroke="#8a93ab" />}</g>; })}
            </g>
          </P>
        )}
        {CU.win.map(([x, y], i) => { const p = pop(now, [T1.faces, T1.animals, T1.land][i] - 0.1); return p > 0.01 ? (
          <P key={x} w={3}>
            <g transform={`translate(${x} ${y + 9 * Math.sin(now * 1.3 + i * 2)}) scale(${Math.min(1.05, p)})`}>
              <circle r={CU.r + 16} fill="#ffffff" /><clipPath id={`hl-win-${i}`}><circle r={CU.r} /></clipPath><g clipPath={`url(#hl-win-${i})`}><rect x={-150} y={-150} width={300} height={300} fill={["#ffb3a8", "#fff0c9", "#bfe8ff"][i]} stroke="none" /><Vision n={i} now={now} /></g><circle r={CU.r} fill="none" />
            </g>
          </P>
        ) : null; })}
        <HostR now={now} x={CU.host} wow={now > T1.ripple} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.curtain, T1.then - 0.1, "JUST RED", undefined, 760], [T1.mark, T1.ripple - 0.3, "AROUND TEN MINUTES", C_KEY, 760], [T1.ripple, T1.shadows - 0.05, "IT RIPPLES", C_WARN, 760], [T1.shadows, T1.tunnels - 0.05, "SHADOWS IN THE CORNERS", C_WARN, 760], [T1.tunnels, T1.hear - 0.1, "TUNNELS", C_KEY, 760], [T1.hear + 0.2, T1.others - 0.1, "VOICES? MUSIC?", C_KEY, 760], [T1.faces, DC.from - 0.45, "WHOLE SCENES", C_KEY, 760]]} /></Screen>
    </>
  );
};

// ================================================================== D · GANZFELD
const GZ = { board: { x: 84, y: 92, w: 700, h: 500 } as Fr, brain: 1080, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1690 } as const;
const gzNeon = [bNeon("ganz-board", GZ.board, NEO.purple), frNeon("ganz-flow", GZ.flow, NEO.cyan)];
const GZ_OUT: CamKey = [DD.from, 1.3, mid(GZ.board).x + 130, mid(GZ.board).y + 60];
const MYTHS = [["A RARE GLITCH", T1.rare], ["ONLY BROKEN MINDS", T1.broken], ["ONLY PSYCHEDELICS", T1.trips]] as const;
const GanzD: React.FC<Now> = ({ now }) => {
  const c = mid(GZ.board);
  const p1 = page(now, DC.from - 1, T1.rare - 0.35), p2 = page(now, T1.rare - 0.35, T1.every - 0.3), p3 = page(now, T1.every - 0.3, T1.notAll - 0.1), p4 = page(now, T1.notAll - 0.1, T1.seiz - 0.4), p5 = page(now, T1.seiz - 0.4);
  const yawn = now > T1.bored && now < T1.world;
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, GZ_OUT)} worldW={1920} shot="hl-ganz">
        <Room w={1920} wall="#cfe3ff" floor="#f4c9a0" />
        <NeonGroup props={gzNeon} />
        <Fl now={now} n={6} f={GZ.flow} />
        <P>
          <path d={`M 230 610 L 200 ${FEET - 4} M 640 610 L 670 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          <Card b={GZ.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={c.y + 110} t="THIS WHOLE SETUP" size={58} c={PAL.navy} o={1 - ease(now, T1.ganz - 0.3, T1.ganz - 0.1)} /><g transform={`translate(${c.x} ${c.y - 96})`}><circle cx={-92} r={76} fill="#ffffff" /><circle cx={92} r={76} fill="#ffffff" /><path d="M -168 0 A 76 76 0 0 1 -16 0" fill="#ffb0a5" /><path d="M 16 0 A 76 76 0 0 1 168 0" fill="#ffb0a5" /></g><T x={c.x} y={c.y + 92} t="GANZFELD" size={96} c={PAL.navy} o={ease(now, T1.ganz - 0.1, T1.ganz + 0.2)} /><T x={c.x} y={c.y + 172} t="GERMAN: WHOLE FIELD" size={42} c="#6a5acd" o={ease(now, T1.ganz + 0.5, T1.ganz + 0.8)} /></g>}
          {p2 > 0.01 && <g opacity={p2}>{MYTHS.map(([t, a], i) => { const p = pop(now, a - 0.05); const s = ease(now, a + 0.45, a + 0.75); return p > 0.01 ? <g key={t} transform={`translate(${c.x} ${190 + i * 150}) scale(${Math.min(1.03, p)})`}><rect x={-300} y={-56} width={600} height={112} rx={20} fill={["#ffe3dc", "#e6daff", "#fff2a8"][i]} /><g transform="translate(-52 0)"><T x={0} y={16} t={t} size={46} c={PAL.navy} /></g>{s > 0.01 && <g transform={`translate(240 0) scale(${s})`}><circle r={38} fill="#e8622a" /><path d="M -15 -15 L 15 15 M 15 -15 L -15 15" stroke="#ffffff" strokeWidth={10} /></g>}</g> : null; })}</g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c.x} y={190} t="YOUR EVERYDAY BRAIN" size={52} c={PAL.navy} />
            <g transform={`translate(${c.x - 190} 380)`}><circle r={104} fill="#fff6dc" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -92 L 0 -78" transform={`rotate(${i * 30})`} strokeWidth={5} />)}<path d="M 0 0 L 0 -66" strokeWidth={9} transform={`rotate(${now * 80})`} /><path d="M 0 0 L 0 -44" strokeWidth={11} transform={`rotate(${now * 9})`} /></g>
            <path d={`M ${c.x - 60} 380 L ${c.x + 26} 380 M ${c.x + 2} 356 L ${c.x + 28} 380 L ${c.x + 2} 404`} fill="none" strokeWidth={11} />
            <g transform={`translate(${c.x + 190} 380) scale(${Math.min(1.05, pop(now, T1.world))})`}><circle r={104} fill="#bfe8ff" /><path d="M -96 40 L -40 -40 L 0 16 L 34 -20 L 96 40 A 104 104 0 0 1 -96 40 Z" fill="#8b7bf0" /><circle cx={44} cy={-56} r={18} fill="#ffd23f" /></g>
            <T x={c.x - 190} y={546} t="BORED" size={42} c={PAL.navy} o={ease(now, T1.bored, T1.bored + 0.2)} /><T x={c.x + 190} y={420} t="?" size={120} c="#8a93ab" o={1 - ease(now, T1.world - 0.1, T1.world + 0.05)} /><T x={c.x + 190} y={546} t="NEW WORLD" size={42} c={PAL.navy} o={ease(now, T1.world, T1.world + 0.2)} /></g>}
          {p4 > 0.01 && <g opacity={p4}><T x={c.x} y={186} t="NOT EVERYONE SEES IT" size={50} c={PAL.navy} />{[0, 1].map((i) => <g key={i} transform={`translate(${c.x + (i ? 160 : -160)} 360)`}><T x={0} y={172} t={i ? "NOTHING" : "A SHOW"} size={42} c={PAL.navy} /><circle r={112} fill={i ? "#eef2f7" : "#ffd0dc"} />{i ? <path d="M -46 4 L 46 4" strokeWidth={12} /> : <path d="M 0 -72 L 17 -24 L 68 -22 L 28 10 L 42 60 L 0 30 L -42 60 L -28 10 L -68 -22 L -17 -24 Z" fill="#ffd23f" />}</g>)}</g>}
          {p5 > 0.01 && <g opacity={p5}><rect x={GZ.board.x + 18} y={GZ.board.y + 18} width={GZ.board.w - 36} height={GZ.board.h - 36} rx={16} fill="#fff2a8" /><path d={`M ${c.x} 132 L ${c.x + 78} 262 L ${c.x - 78} 262 Z`} fill="#ffb52e" strokeWidth={6} /><T x={c.x} y={246} t="!" size={92} c={PAL.navy} /><T x={c.x} y={344} t="HAD SEIZURES" size={54} c={PAL.navy} /><T x={c.x} y={410} t="OR PSYCHOSIS?" size={54} c={PAL.navy} /><T x={c.x} y={510} t="JUST WATCH THIS ONE" size={52} c="#d8342c" o={ease(now, T1.just - 0.05, T1.just + 0.2)} /></g>}
        </P>
        <Brain x={GZ.brain} y={FEET} scale={1.4} mood={yawn ? "sad" : now > T1.world && now < T1.notAll ? "happy" : "neutral"} leftArm={now > T1.world && now < T1.notAll ? 120 : 24} rightArm={now > T1.world && now < T1.notAll ? 120 : 24 + 3 * Math.sin(now * 2)} />
        <HostR now={now} x={GZ.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.truth, T1.rare - 0.4, "AN UNCOMFORTABLE TRUTH", C_KEY, 1080], [T1.bored, T1.world - 0.05, "A FEW DULL MINUTES", undefined, 1080], [T1.world, T1.notAll - 0.2, "A WORLD THAT ISN'T THERE", C_KEY, 1080]]} /></Screen>
    </>
  );
};

// ================================================================== E · NO WAY
const EH = { x: 440, y: FEET - 318 * CAST_S, r: 80 } as const;
const EN_OUT: CamKey = [DE.from, 1.6, EH.x, EH.y];
const NoWayE: React.FC<Now> = ({ now }) => (
  <SafeShot now={now} keys={hold(DD.to, DE.from, EN_OUT, 0.55)} worldW={1920} shot="hl-noway">
    <LivingRoom now={now} red={0} pic={7} left={false} right={false} phones />
    <P>{[-1, 1].map((s) => { const h = handOf(EH.x, s as 1 | -1, 58 + (s > 0 ? 3 : -3) * Math.sin(now * 3)); return <g key={s} transform={`translate(${h.x + s * 12} ${h.y + 6})`}><HalfBall r={36} /></g>; })}</P>
    <Ethan x={EH.x} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={58 - 3 * Math.sin(now * 3)} rightArm={58 + 3 * Math.sin(now * 3)} />
    <Bubble x={850} y={130} t="Two pieces of plastic?|No way." p={box(now, T1.noway, DE.from - 0.5)} tx={585} ty={262} size={42} />
    <HostR now={now} x={ROOM.host} />
  </SafeShot>
);

// ================================================================== F · CINEMA
const LD_OUT: CamKey = [DF.from, 1.35, LIDS.flow.x - 130, LIDS.flow.y + 60];
const CinemaF: React.FC<Now> = ({ now }) => {
  const show = now > T1.cast + 0.3;
  const knock = now > T1.cracks - 0.1 && now < T1.give;
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, LD_OUT)} worldW={1920} shot="hl-cinema">
        <Lids now={now} pic={show ? 8 : 3} beam={show ? 1 : 0.5} />
        <Brain x={LIDS.brain - 30} y={FEET - 6} scale={1.55} mood="happy" leftArm={knock ? 146 + 9 * Math.sin(now * 18) : 30} rightArm={knock ? 160 - 7 * Math.sin(now * 18) : 92} />
        <Bubble x={430} y={190} t="Ten minutes of red|light and static!" p={box(now, T1.give, T1.cast)} tx={400} ty={442} size={42} />
        <Bubble x={430} y={190} t="A medieval fantasy,|coming up!" p={box(now, T1.cast + 0.1, DF.from - 0.5)} tx={400} ty={442} size={42} />
        <HostR now={now} x={1750} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.cracks - 0.1, T1.give - 0.1, "CRACK. CRACK.", C_KEY, 960], [T1.fantasy, DF.from - 0.45, "FULL-LENGTH FEATURE", C_KEY, 1200]]} /></Screen>
    </>
  );
};

// ================================================================== G · THE CLIMB
export const CLIMB_KEYS: readonly CamKey[] = [[DF.to, 1.0, 960, 540], [CLIMB_OUT.from - 0.7, 1.0, 960, 540], [CLIMB_OUT.from, 1.6, stepX(1) + 60, FEET - 90]];
export const CLIMB_GATE: Fr = { x: stepX(1), y: FEET - 46, w: CLIMB.w - 8, h: CLIMB.h };
export const ClimbG: React.FC<Now> = ({ now }) => {
  const lit = Math.floor(8 * clamp01((now - T1.climb) / Math.max(0.5, T1.harmless - 0.3 - T1.climb)) + 0.001);
  const flip = ease(now, T1.upside - 0.1, T1.upside + 0.5);
  return (
    <>
      <SafeShot now={now} keys={CLIMB_KEYS} worldW={1920} shot="hl-climb">
        <Climb now={now} lit={lit} on={now > T1.harmless && now < T1.ending ? 1 : 0} pic={pop(now, T1.climb - 0.1)} />
        <Ethan x={CLIMB.ethan} y={FEET + 20} scale={1.5} facing={1} expression={now > T1.upside ? "shock" : "happy"} rightArm={now > T1.climb && now < T1.ending ? 96 + 3 * Math.sin(now * 2) : 16} leftArm={14} />
        <Icon x={1330} y={236} p={box(now, T1.real - 0.1, CLIMB_OUT.from - 0.55)}><g transform={`rotate(${180 * flip})`}><rect x={-150} y={-54} width={300} height={108} rx={22} fill="#fff2a8" /><T x={0} y={20} t="REALITY" size={58} c={PAL.navy} /></g></Icon>
        <HostR now={now} x={CLIMB.host} y={FEET + 20} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.under + 0.1, T1.climb - 0.1, "WHY DOES IT PAINT?", C_KEY], [T1.eight, T1.harmless - 0.2, "EIGHT LEVELS, NO DRUGS", C_KEY], [T1.harmless, T1.ending - 0.1, "1: YOU DID IT TODAY", C_GOOD], [T1.ending + 0.1, CLIMB_OUT.from - 0.55, "8: THE STRANGEST ONE", C_WARN]]} /></Screen>
    </>
  );
};
export const doorTop = stepTop(8);

// ------------------------------------------------------------------ scene list
export const ACT1_SCENES = [
  mkScene("hl-ball", 0, DA.from, BallA),
  crossScene("hl-dive-ball", DA.from, DA.to, { outer: BallA, inner: RoomB, portal: gateCircle([BL_OUT], DA.from, 1920, BL.x, BL.y, BL.r) }),
  mkScene("hl-room", DA.to, DB.from, RoomB),
  crossScene("hl-dive-eyes", DB.from, DB.to, { outer: RoomB, inner: CurtainC, portal: gateCircle([RM_OUT], DB.from, 1920, EYE.x, EYE.y, 62) }),
  mkScene("hl-curtain", DB.to, DC.from, CurtainC),
  crossScene("hl-dive-window", DC.from, DC.to, { outer: CurtainC, inner: GanzD, portal: gateCircle([CU_OUT], DC.from, 1920, CU.win[2][0], CU.win[2][1], CU.r) }),
  mkScene("hl-ganz", DC.to, DD.from, GanzD),
  crossScene("hl-dive-board", DD.from, DD.to, { outer: GanzD, inner: NoWayE, portal: gr([GZ_OUT], DD.from, mid(GZ.board)), flash: null }),
  mkScene("hl-noway", DD.to, DE.from, NoWayE),
  crossScene("hl-dive-head", DE.from, DE.to, { outer: NoWayE, inner: CinemaF, portal: gateCircle([EN_OUT], DE.from, 1920, EH.x, EH.y, EH.r) }),
  mkScene("hl-cinema", DE.to, DF.from, CinemaF),
  crossScene("hl-dive-screen", DF.from, DF.to, { outer: CinemaF, inner: ClimbG, portal: gr([LD_OUT], DF.from, LIDS.flow), flash: null }),
  mkScene("hl-climb", DF.to, CLIMB_OUT.from, ClimbG),
];

export const ACT1_SFX: SfxCue[] = [
  cue(T1.ball, "pop"), cue(T1.ten, "clock-tick", 0.6), cue(T1.ten + 0.6, "clock-tick", 0.5), cue(T1.see, "heavenly-shimmer", 0.4), cue(T1.why + 0.35, "pop"), cue(T1.fake - 0.2, "pop-small"), cue(DA.from, "whoosh"),
  cue(T1.take + 0.2, "pop-small"), cue(T1.half, "click"), cue(T1.left + 0.3, "pop"), cue(T1.right + 0.3, "pop"), cue(T1.phones + 0.15, "whoosh-soft"), cue(T1.phones + 0.85, "click"), cue(T1.noise, "pop-small"), cue(T1.lamp, "click"), cue(T1.glow, "sparkle-twinkle", 0.4),
  ...CHECKS.map(([a]) => cue(a + 0.5, "ding", 0.4)), cue(T1.own, "pop-small"), cue(DB.from, "whoosh"),
  cue(T1.curtain, "pop-small"), cue(T1.mark, "clock-tick", 0.5), cue(T1.eerie, "notification", 0.4), cue(T1.ripple, "whoosh-soft"), cue(T1.shadows, "whoosh-soft"), cue(T1.tunnels, "neuron-zap", 0.45), cue(T1.hear + 0.2, "pop-small"), cue(T1.music, "sparkle-twinkle", 0.4), cue(T1.faces - 0.1, "pop"), cue(T1.animals - 0.1, "pop"), cue(T1.land - 0.1, "pop"), cue(DC.from, "whoosh"),
  cue(T1.ganz, "marker", 0.5), cue(T1.truth, "pop-small"), ...MYTHS.flatMap(([, a]) => [cue(a - 0.05, "pop-small"), cue(a + 0.45, "swipe", 0.6)]), cue(T1.every - 0.3, "click"), cue(T1.bored, "clock-tick", 0.5), cue(T1.world, "sparkle-twinkle", 0.4), cue(T1.notAll, "pop"), cue(T1.seiz - 0.4, "notification", 0.45), cue(T1.just, "ding", 0.45), cue(DD.from, "whoosh"),
  cue(T1.noway, "pop"), cue(DE.from, "whoosh"), cue(T1.cracks, "clink", 0.4), cue(T1.give, "pop"), cue(T1.cast + 0.1, "pop"), cue(T1.cast + 0.3, "camera-shutter", 0.4), cue(T1.fantasy, "pop-small"), cue(DF.from, "whoosh"),
  cue(T1.under + 0.1, "pop-small"), cue(T1.climb, "pop"), cue(T1.climb + 0.6, "pop-small"), cue(T1.eight, "ding", 0.45), cue(T1.harmless, "pop"), cue(T1.today, "click"), cue(T1.real - 0.1, "pop"), cue(T1.upside, "swipe", 0.6),
];
