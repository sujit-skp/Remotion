// Story 18.1 · ACT 2 = PART 2 (dive through the LEVEL 1 door → "…leaving behind in the dark.")
//  A  BOARD — "sleep = off" board cracks at "shattered" → the real Chicago campus photo, 1953 → DIVE into the photo →
//  B  LAB 1953 — Aserinsky + Kleitman (plain figures), Flow s9 (infant) + s8 (EEG) → through s8 →
//  C  NIGHT WATCH — a volunteer in bed, the closed eyes dart, slow brain waves turn fast, REM, 3 of 4 → into the dream →
//  D  NIGHT CHART — 4–5 REM humps, 90 min–2 h → through the 7 AM sun →
//  E  KITCHEN — Flow s10, the film strip fades, "95 %: a popular estimate" → into the mug →
//  F  STUDIO — the Pink Brain writes, directs, stars; the alarm rings, the script is shredded → through the screen →
//  G  INK — norepinephrine + serotonin ink the memory page; REM: the brainstem valve shuts, the ink runs dry → into the page →
//  H  GLASS — wake in REM + replay = saved, else Flow s11 breath on glass → through the glass →
//  I  BEDROOM 6:30 — Flow s12 → the movie idea → the text → Flow s13 → DIVE into Ethan's head →
//  J  MIND — the bin, the cloud backup → through the monitor →
//  K  SHAFT level 1, everyone visits → up to the LEVEL 2 door (Part 3 opens with its dive).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Shaft, SHAFT_GATE1, SHAFT_OUT } from "./act1";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bed, BED_TOP, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Lid, Monitor, Now, Quilt, Room, Tick, box, fastWave, frNeon, frRect, remEyes, slowWave, tallGate, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Aserinsky, Brain, CAST_S, Ethan, HOST_S, INK, Kleitman, Lying, NameTag, O, PAL, Vol, lyingHead } from "./lib/cast";
import { AlarmClock, Cloud, Glow, Mug, Sparkle, T } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { BEDROOM, BedroomBack, MIND, MindBack, PinkBrain, SHAFT, ShaftBack, brainHand, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = SHAFT_OUT.from;
export const T2 = {
  most: at("For most of human history", A), passive: at("a passive, uniform shutdown", A), shat: at("shattered in 1953", A), y53: at("1953 at the", A), chi: at("University of Chicago", A), chiEnd: endOf("University of Chicago", A),
  aser: at("Eugene Aserinsky", A), klei: at("Nathaniel Kleitman", A), infants: at("sleeping infants", A), eeg: at("early electroencephalograph", A), eegEnd: endOf("electroencephalograph machines", A),
  surprise: at("To their surprise", A), dart: at("eyes darted rapidly", A), waves: at("while their brain waves", A), sped: at("suddenly sped up", A), awake: at("awake brain", A),
  woke: at("When Aserinsky and Kleitman woke", A), rem: at("Rapid Eye Movement", A), detailed: at("detailed dreams about", A), three: at("three times out of four", A), threeEnd: endOf("three times out of four", A),
  typical: at("If you sleep a typical", A), cycle: at("you cycle through", A), four: at("four or five times", A), ninety: at("roughly ninety minutes", A), immersed: at("night immersed in rich", A), cinEnd: endOf("rich, cinematic dreams", A),
  coffee: at("Yet by the time", A), most2: at("most of that nightly", A), pop95: at("One popular estimate", A), nobody: at("while nobody can measure", A), feelEnd: endOf("you know the feeling", A),
  why: at("Why does your brain spend", A), direct: at("directing", A), star: at("and starring in", A), shred: at("shred the script", A), alarm: at("your alarm goes off", A), alarmEnd: endOf("your alarm goes off", A),
  chem: at("A leading explanation", A), waking: at("During waking life", A), nore: at("norepinephrine", A), norad: at("noradrenaline", A), sero: at("serotonin", A), tag: at("to tag experiences", A), lock: at("lock them into", A), hippo: at("through the hippocampus", A),
  enter: at("When you enter REM", A), stem: at("the brainstem regions", A), shut: at("virtually shut down", A), firing: at("Your brain is firing", A), mem: at("memories, emotions", A), emo: at("emotions, and", A), sens: at("and sensory imagery", A), ink: at("but the chemical ink", A), dry: at("nearly run dry", A), dryEnd: endOf("nearly run dry", A),
  unless: at("Unless you wake", A), rehearse: at("immediately rehearse", A), flood: at("floods back online", A), evap: at("the memory evaporates", A), glassEnd: endOf("breath on cold glass", A),
  picture: at("Picture Ethan", A), wait: at("Wait I just had", A), waitEnd: endOf("my entire life", A), sub: at("There was a submarine", A), teacher: at("third grade teacher", A), subEnd: endOf("third grade teacher was", A), reach: at("He reaches for", A), text: at("a text about his car", A), blank: at("three seconds later stares", A), what: at("What was the submarine", A), whatEnd: endOf("he asks", at("What was the submarine", A)),
  shrug: at("His Pink Brain shrugs", A), toss: at("tosses a crumpled", A), trash: at("into a tiny trash", A), gone: at("Gone forever", A), cloud: at("Should have paid", A), cloudEnd: endOf("cloud backup", A),
  one: at("That is Level One", A), nearly: at("Nearly everyone visits", A), unaware: at("unaware of how", A), dark: at("behind in the dark", A), darkEnd: endOf("behind in the dark", A),
};
export const DOOR2 = { from: T2.darkEnd + 0.05, to: T2.darkEnd + 1.15 };
export const ACT2_END = DOOR2.from;

const D1 = { from: T2.chiEnd - 0.1, to: T2.chiEnd + 0.9 };
const D2 = { from: T2.eegEnd - 0.05, to: T2.eegEnd + 0.95 };
const D3 = { from: T2.threeEnd - 0.05, to: T2.threeEnd + 0.95 };
const D4 = { from: T2.cinEnd - 0.1, to: T2.cinEnd + 0.9 };
const D5 = { from: T2.feelEnd - 0.1, to: T2.feelEnd + 0.9 };
const D6 = { from: T2.alarmEnd - 0.05, to: T2.alarmEnd + 0.95 };
const D7 = { from: T2.dryEnd - 0.1, to: T2.dryEnd + 0.9 };
const D8 = { from: T2.glassEnd - 0.05, to: T2.glassEnd + 0.95 };
const D9 = { from: T2.whatEnd - 0.1, to: T2.whatEnd + 0.85 };
const D10 = { from: T2.cloudEnd, to: T2.cloudEnd + 0.95 };
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };

// ================================================================== A · BOARD
const BO = { x: 1010, y: 385, w: 960, h: 540 } as const;
const boNeon = [frNeon("board", BO, NEO.gold)];
const BO_KEYS: readonly CamKey[] = [[SHAFT_OUT.to, 1.0, 960, 540], [D1.from - 0.65, 1.0, 960, 540], [D1.from, 1.15, BO.x, 460]];
/** eight shards of the board: polygon (board centre origin) + where it falls */
const SHARDS: readonly (readonly [string, number, number])[] = [
  ["-480,-270 -120,-270 -40,-40 -480,-90", -120, -40], ["-120,-270 200,-270 -40,-40", -20, 30], ["200,-270 480,-270 480,-60 -40,-40", 130, 40], ["-480,-90 -40,-40 -200,270 -480,270", -140, -30],
  ["-40,-40 -200,270 120,270", -30, 24], ["-40,-40 120,270 480,270", 60, -26], ["-40,-40 480,-60 480,270", 150, 34],
];
const BoardArt: React.FC = () => (
  <g>
    <rect x={-480} y={-270} width={960} height={540} fill="#4a5a9c" />
    <T x={0} y={-186} t="SLEEP = SWITCHED OFF" size={64} c="#ffffff" />
    <g {...O} strokeWidth={5}>
      <circle cy={60} r={150} fill="#c0c7d4" /><circle cy={60} r={116} fill="#e9edf5" />
      <path d="M -44 16 A 62 62 0 1 0 44 16" fill="none" stroke="#5b6070" strokeWidth={20} /><path d="M 0 -20 L 0 50" stroke="#5b6070" strokeWidth={20} />
    </g>
    <T x={-330} y={90} t="PASSIVE" size={48} c="#ffd23f" /><T x={330} y={90} t="UNIFORM" size={48} c="#ffd23f" />
  </g>
);
const Board: React.FC<Now> = ({ now }) => {
  const k = clamp01((now - T2.shat - 0.1) / 0.95);
  return (
    <>
      <SafeShot now={now} keys={BO_KEYS} worldW={1920} shot="sd-board">
        <Room w={1920} wall="#ffe3b0" floor="#8fd0c4" />
        <L kind="bg"><Glow x={BO.x} y={BO.y} r={680} o={0.5} c="#ffffff" /></L>
        <NeonGroup props={boNeon} />
        {k > 0 && <Framed item={ARCHIVE.uchicagoEckhart} x={BO.x} y={BO.y} w={BO.w} h={BO.h} p={1} t={(now - T2.shat) / 8} label="ECKHART HALL · CAMPUS TODAY" />}
        {k < 1 && (
          <L kind="props">
            <g transform={`translate(${BO.x} ${BO.y})`}>
              {k <= 0 && <rect x={-494} y={-284} width={988} height={568} rx={10} fill="#ffffff" {...O} strokeWidth={2.8} />}
              <defs>{SHARDS.map(([p], i) => <clipPath key={p} id={`sdshard${i}`}><polygon points={p} /></clipPath>)}</defs>
              {k <= 0 ? <BoardArt /> : SHARDS.map(([p, dx, rot], i) => (
                <g key={p} transform={`translate(${dx * k * 1.6} ${900 * k * k + i * 6 * k}) rotate(${rot * k})`} opacity={clamp01((1 - k) * 3)}><g clipPath={`url(#sdshard${i})`}><BoardArt /></g><polygon points={p} fill="none" {...O} strokeWidth={3} /></g>
              ))}
              {now > T2.passive + 2.2 && k <= 0 && <path d="M -40 -40 L -120 -270 M -40 -40 L 200 -270 M -40 -40 L 480 -60 M -40 -40 L 480 270 M -40 -40 L 120 270 M -40 -40 L -200 270 M -40 -40 L -480 -90" fill="none" stroke="#ffffff" strokeWidth={6} strokeDasharray="600" strokeDashoffset={600 * (1 - ease(now, T2.passive + 2.2, T2.shat + 0.1))} />}
            </g>
          </L>
        )}
        <Vol n={2} x={270} y={FEET} scale={CAST_S} facing={1} expression={now > T2.shat ? "shock" : "neutral"} rightArm={now > T2.shat ? 16 : 36} />
        <Host now={now} x={1720} wow={now > T2.shat} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.most, T2.passive, "WHAT SCIENTISTS ASSUMED"], [T2.passive, T2.shat, "SLEEP: A PASSIVE SHUTDOWN"], [T2.shat, D1.from - 0.3, "CHICAGO · 1953", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · LAB 1953
const LB = { s8: { x: 1390, y: 300, w: 700, h: 394 }, a: 260, k: 660, host: 1390 } as const;
const lbNeon = [frNeon("lab53-s8", LB.s8, NEO.cyan)];
const LB_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.2, 1240, 420]];
const Lab53: React.FC<Now> = ({ now }) => {
  const sw = ease(now, T2.eeg - 0.35, T2.eeg + 0.1);
  return (
    <>
      <SafeShot now={now} keys={LB_KEYS} worldW={1920} shot="sd-lab53">
        <Room w={1920} wall="#d5f0c8" floor="#d9a066" />
        <NeonGroup props={lbNeon} />
        <Fl now={now} n={9} f={LB.s8} />
        {sw > 0.01 && <g opacity={sw}><Fl now={now} n={8} f={LB.s8} /></g>}
        <Aserinsky x={LB.a} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T2.aser && now < T2.klei ? 30 : 16} />
        <Kleitman x={LB.k} y={FEET} scale={CAST_S} facing={1} expression="neutral" blinkOffset={30} rightArm={now > T2.infants ? 78 : 18} />
        <NameTag x={LB.a} y={152} name="E. ASERINSKY" sub="GRADUATE STUDENT" p={box(now, T2.aser)} />
        <NameTag x={LB.k} y={152} name="N. KLEITMAN" sub="HIS ADVISOR" p={box(now, T2.klei)} />
        <Host now={now} x={LB.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[D1.to, T2.infants, "TWO SLEEP WATCHERS"], [T2.infants, T2.eeg, "SLEEPING INFANTS AND ADULTS"], [T2.eeg, D2.from - 0.2, "WIRED TO AN EEG MACHINE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · NIGHT WATCH
const NI = { bed: 800, eye: { x: 270, y: 280, r: 190 }, mon: { x: 560, y: 92, w: 680, h: 372 }, a: 1430, k: 1720 } as const;
const niNeon = [circleProp("night-eyes", NI.eye.x, NI.eye.y, NI.eye.r + 24, NEO.pink), rectProp("night-mon", NI.mon.x - 20, NI.mon.y - 20, NI.mon.w + 40, NI.mon.h + 40, 30, NEO.cyan)];
const NH = lyingHead(NI.bed, BED_TOP + 4);
const NI_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.3, NI.mon.x + NI.mon.w / 2, 420]];
const NightWatch: React.FC<Now> = ({ now }) => {
  const k = ease(now, T2.sped - 0.2, T2.sped + 0.6);
  const e = now > T2.dart - 0.2 ? Math.tanh(4 * Math.sin(now * 9)) : 0;
  const panel = vis(now, T2.detailed - 0.3);
  const { x, y, w, h } = NI.mon;
  return (
    <>
      <SafeShot now={now} keys={NI_KEYS} worldW={1920} shot="sd-nightwatch">
        <Room w={1920} wall="#d9d2ff" floor="#e7a3b4" />
        <NeonGroup props={niNeon} />
        <L kind="props">
          <g {...O} strokeWidth={3.2}>
            <path d={`M ${NI.eye.x + 90} ${NI.eye.y + 160} L ${NH.x + 6} ${NH.y - 92} L ${NI.eye.x + 150} ${NI.eye.y + 104} Z`} fill="#ffffff" />
            <circle cx={NI.eye.x} cy={NI.eye.y} r={NI.eye.r} fill="#ffffff" />
            {[-1, 1].map((s) => {
              const cx = NI.eye.x + s * 84;
              const cy = NI.eye.y + 6;
              return (
                <g key={s}>
                  <Lid x={cx} y={cy} w={64} e={e} open={now > T2.woke + 0.5} />
                  <path d={`M ${cx - 50} ${cy - 72} Q ${cx} ${cy - 90} ${cx + 50} ${cy - 72}`} fill="none" strokeWidth={9} />
                </g>
              );
            })}
          </g>
        </L>
        {panel < 1 && <Monitor now={now} x={x} y={y} w={w} h={h} rows={[{ t: "EYES", c: "#ffd23f", f: (t) => (t > T2.dart - 0.2 ? remEyes(t * 1.0) * 0.4 + 0.8 * Math.tanh(4 * Math.sin(t * 9)) : 0.05 * Math.sin(t * 9)) }, { t: "BRAIN", c: "#7cf2c3", f: (t) => lerp(slowWave(t), fastWave(t), t < T2.sped ? 0 : k) }]} />}
        {panel > 0.01 && (
          <L kind="props">
            <g opacity={panel} {...O} strokeWidth={2.8}>
              <rect x={x} y={y} width={w} height={h} rx={22} fill="#fff8e6" />
              <T x={x + w / 2} y={y + 62} t="WOKEN IN REM" size={48} c={PAL.navy} />
              {[0, 1, 2, 3].map((i) => {
                const p = pop(now, T2.detailed + i * 0.28);
                const cx = x + 97 + i * 162;
                return (
                  <g key={i} transform={`translate(${cx} ${y + 190}) scale(${Math.max(0.01, Math.min(1.05, p))})`}>
                    <circle r={72} fill={i < 3 ? "#ffd23f" : "#d5dae6"} />
                    {i < 3 ? <><rect x={-40} y={-30} width={80} height={60} rx={6} fill="#3b2f7f" /><path d="M -12 -16 L 16 0 L -12 16 Z" fill="#ffffff" /></> : <T x={0} y={24} t="?" size={72} c="#6b7385" />}
                  </g>
                );
              })}
              <T x={x + w / 2} y={y + 338} t="3 OF 4: DETAILED DREAMS" size={42} c="#2a8f5c" o={vis(now, T2.three)} />
            </g>
          </L>
        )}
        <Bed x={NI.bed} c="#8a6f5c" />
        <Lying x={NI.bed} floor={BED_TOP + 4}>{(p) => <Vol n={3} {...p} expression={now > T2.woke + 0.5 ? "shock" : "asleep"} />}</Lying>
        <Quilt now={now} x={NI.bed} c="#7ed0a7" c2="#a9e3c6" />
        <Aserinsky x={NI.a} y={FEET} scale={CAST_S} facing={-1} expression={now > T2.dart ? "shock" : "neutral"} leftArm={now > T2.woke && now < T2.rem ? 42 : 16} />
        <Kleitman x={NI.k} y={FEET} scale={CAST_S} facing={-1} expression="neutral" blinkOffset={50} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.surprise, T2.dart - 0.2, "AGAIN AND AGAIN IN THE NIGHT…"], [T2.dart, T2.waves, "THE EYES DART UNDER CLOSED LIDS", C_KEY], [T2.sped, T2.woke - 0.2, "BRAIN WAVES ALMOST LIKE AWAKE", C_KEY], [T2.woke, T2.rem, "SO THEY WOKE THE SLEEPERS"], [T2.rem, D3.from - 0.3, "REM = RAPID EYE MOVEMENT", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== D · NIGHT CHART
const CH = { x: 440, y: 120, w: 1140, h: 560, sun: { x: 1496, y: 196, r: 62 } } as const;
const chNeon = [rectProp("chart", CH.x - 26, CH.y - 26, CH.w + 52, CH.h + 52, 30, NEO.purple)];
const CH_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.75, 1.0, 960, 540], [D4.from, 1.5, CH.sun.x - 160, 420]];
const HR = (hh: number) => CH.x + 90 + (hh / 8) * 900;
/** REM periods of one drawn example night: start hour, minutes (sum 112 min) */
const REMS: readonly (readonly [number, number])[] = [[1.45, 10], [3.05, 18], [4.65, 24], [6.1, 30], [7.35, 30]];
const Chart: React.FC<Now> = ({ now }) => {
  const k = ease(now, T2.typical, T2.ninety);
  return (
    <>
      <SafeShot now={now} keys={CH_KEYS} worldW={1920} shot="sd-chart">
        <Room w={1920} wall="#c6f0f4" floor="#f3c178" />
        <NeonGroup props={chNeon} />
        <L kind="props">
          <rect x={CH.x} y={CH.y} width={CH.w} height={CH.h} rx={22} fill="#2f3a86" {...O} strokeWidth={2.8} />
          <T x={CH.x + 40} y={CH.y + 66} t="ONE NIGHT · EXAMPLE" size={42} c="#ffffff" anchor="start" />
          <g {...O} strokeWidth={3}><circle cx={CH.sun.x} cy={CH.sun.y} r={CH.sun.r} fill="#ffd23f" /></g>
          <T x={CH.sun.x} y={CH.sun.y + 12} t="7 AM" size={33} />
          <path d={`M ${HR(0)} 330 ${[0.5, 1.45, 1.62, 2.3, 3.05, 3.35, 4.0, 4.65, 5.05, 5.6, 6.1, 6.6, 7.0, 7.35, 7.85].map((q, i) => `L ${HR(q)} ${[520, 480, 330, 560, 400, 330, 500, 380, 330, 440, 370, 330, 400, 350, 330][i]}`).join(" ")}`} fill="none" stroke="#9fb2ff" strokeWidth={7} strokeLinejoin="round" strokeDasharray={2600} strokeDashoffset={2600 * (1 - k)} />
          {REMS.map(([s, m], i) => {
            const p = pop(now, lerp(T2.cycle + 0.3, T2.four + 1.0, i / 4));
            const w = (m / 60 / 8) * 900 + 22;
            return p > 0.01 ? (
              <g key={s} opacity={Math.min(1, p)}>
                <rect x={HR(s)} y={330 - 60 * Math.min(1.05, p)} width={w} height={60 * Math.min(1.05, p)} rx={8} fill="#ff7fb0" {...O} strokeWidth={2.4} />
                <T x={HR(s) + w / 2} y={256} t={String(i + 1)} size={40} c="#ffffff" />
              </g>
            ) : null;
          })}
          <path d={`M ${HR(0)} 612 L ${HR(8)} 612`} stroke="#ffffff" strokeWidth={5} />
          {[["11 PM", 0.3], ["1 AM", 2], ["3 AM", 4], ["5 AM", 6]].map(([t, q]) => <T key={String(t)} x={HR(Number(q))} y={654} t={String(t)} size={32} c="#ffffff" />)}
          <rect x={CH.x + 700} y={CH.y + 34} width={36} height={36} rx={6} fill="#ff7fb0" {...O} strokeWidth={2.4} /><T x={CH.x + 750} y={CH.y + 66} t="REM" size={38} c="#ffffff" anchor="start" />
        </L>
        <Ethan x={220} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T2.ninety ? 26 : 14} />
        <Host now={now} x={1740} wow={now > T2.ninety} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.typical, T2.cycle, "7 TO 8 HOURS OF SLEEP"], [T2.cycle, T2.ninety, "REM 4 OR 5 TIMES", C_KEY], [T2.ninety, D4.from - 0.3, "90 MINUTES TO 2 HOURS OF REM", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== E · KITCHEN
const KI = { s10: { x: 1370, y: 320, w: 700, h: 394 }, eth: 330, mug: { x: 800, y: 676 }, host: 1700 } as const;
const kiNeon = [frNeon("kitchen-s10", KI.s10, NEO.orange), rectProp("kitchen-window", 516, 110, 290, 270, 16, NEO.cyan)];
const KI_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.75, 1.0, 960, 540], [D5.from, 1.6, KI.mug.x, 640]];
const Kitchen: React.FC<Now> = ({ now }) => {
  const gone = ease(now, T2.most2, T2.most2 + 2.4);
  return (
    <>
      <SafeShot now={now} keys={KI_KEYS} worldW={1920} shot="sd-kitchen">
        <Room w={1920} wall="#fff0b5" floor="#e39b8b" />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={536} y={130} width={250} height={230} rx={8} fill="#ffffff" /><rect x={550} y={144} width={222} height={202} fill="#a7e1ff" /><circle cx={620} cy={210} r={34} fill="#ffd23f" /><path d="M 661 144 L 661 346" stroke="#ffffff" strokeWidth={10} />
            <rect x={520} y={704} width={620} height={30} rx={8} fill="#ffffff" /><rect x={544} y={734} width={572} height={FEET - 738} fill="#5fc4c9" /><path d={`M 830 734 L 830 ${FEET - 4}`} /><circle cx={796} cy={800} r={9} fill={PAL.mustard} /><circle cx={864} cy={800} r={9} fill={PAL.mustard} />
            <path d="M 940 704 L 940 610 Q 940 596 956 596 L 1040 596 Q 1056 596 1056 610 L 1056 704 Z" fill="#ff7f6e" /><rect x={960} y={620} width={76} height={34} rx={6} fill="#2b2b3a" /><path d="M 976 660 L 1020 660 L 1014 698 L 982 698 Z" fill="#dff1ff" />
          </g>
        </L>
        <Mug x={KI.mug.x} y={KI.mug.y} s={1.25} />
        <NeonGroup props={kiNeon} />
        <Fl now={now} n={10} f={KI.s10} />
        <Ethan x={KI.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T2.nobody ? "worried" : "neutral"} rightArm={now > T2.most2 ? 20 : 66} />
        <Host now={now} x={KI.host} />
        {/* last night's film strip, frame after frame lost */}
        <Icon x={278} y={116} p={box(now, T2.coffee + 0.3, T2.feelEnd - 1.0)} s={0.78}>
          <rect x={-250} y={-62} width={500} height={124} rx={10} fill="#33305e" />
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-236 + i * 96} y={-40} width={86} height={80} rx={6} fill={["#ffb347", "#7cf2c3", "#ff8fa3", "#9fdcff", "#ffd23f"][i]} opacity={i === 4 ? 1 : 1 - clamp01(gone * 5 - i)} />{[0, 1, 2].map((d) => <g key={d}><rect x={-230 + i * 96 + d * 30} y={-56} width={14} height={10} fill="#ffffff" stroke="none" /><rect x={-230 + i * 96 + d * 30} y={46} width={14} height={10} fill="#ffffff" stroke="none" /></g>)}</g>)}
        </Icon>
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.coffee, T2.most2, "BY YOUR FIRST COFFEE…"], [T2.most2, T2.pop95, "MOST OF IT IS GONE", C_WARN], [T2.pop95, T2.nobody, "95%? A POPULAR ESTIMATE", C_KEY], [T2.nobody, D5.from - 0.5, "NOBODY CAN MEASURE IT EXACTLY"]]} /></Screen>
    </>
  );
};

// ================================================================== F · STUDIO
const ST = { scr: { x: 1330, y: 330, w: 700, h: 394 }, bx: 480, sh: { x: 1130, y: 650 }, clock: { x: 830, y: 300 }, host: 1700 } as const;
const stNeon = [frNeon("studio-screen", ST.scr, NEO.pink)];
const ST_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.2, 1240, 430]];
const Studio: React.FC<Now> = ({ now }) => {
  const ring = now > T2.alarm - 0.05;
  const k = clamp01((now - T2.shred) / 1.5);
  const s = 1.9;
  const hand = brainHand(ST.bx, FEET, s, 1, now > T2.shred ? 72 : 60);
  return (
    <>
      <SafeShot now={now} keys={ST_KEYS} worldW={1920} shot="sd-studio">
        <Room w={1920} wall="#bfe8ff" floor="#f4a6c0" />
        <NeonGroup props={stNeon} />
        <L kind="props">
          <rect x={ST.scr.x - ST.scr.w / 2 - 14} y={ST.scr.y - ST.scr.h / 2 - 14} width={ST.scr.w + 28} height={ST.scr.h + 28} rx={16} fill="#ffffff" {...O} strokeWidth={2.8} />
          <svg x={ST.scr.x - ST.scr.w / 2} y={ST.scr.y - ST.scr.h / 2} width={ST.scr.w} height={ST.scr.h} viewBox="0 0 700 394" overflow="hidden">
            <rect width={700} height={394} fill="#ffb27a" /><circle cx={540} cy={120} r={62} fill="#fff0a8" />
            <path d="M 0 300 L 160 150 L 300 290 L 430 180 L 700 330 L 700 394 L 0 394 Z" fill="#8a5fbf" {...O} strokeWidth={3} />
            <g transform={`translate(${130 + 34 * Math.sin(now)} ${110 + 10 * Math.sin(now * 2)})`} {...O} strokeWidth={3}><path d="M -70 0 Q -20 -40 50 -14 Q 78 -4 50 12 Q -10 30 -70 0 Z M -70 0 L -104 -24 L -100 22 Z" fill="#ff5d7a" /><circle cx={34} cy={-6} r={6} fill={INK} /></g>
            {[["WRITER", T2.why + 1.9], ["DIRECTOR", T2.direct], ["STAR", T2.star]].map(([t, q], i) => { const p = pop(now, Number(q)); return p > 0.01 ? <g key={String(t)} transform={`translate(${[126, 350, 574][i]} 330) scale(${Math.min(1.05, p)})`}><rect x={-106} y={-34} width={212} height={64} rx={14} fill="#ffffff" {...O} strokeWidth={3} /><T x={0} y={14} t={`${t}: ME`} size={i === 1 ? 27 : 31} c={PAL.navy} /></g> : null; })}
          </svg>
          {/* the shredder */}
          <g {...O} strokeWidth={2.8}>
            <rect x={ST.sh.x - 86} y={ST.sh.y + 60} width={172} height={FEET - ST.sh.y - 66} rx={8} fill="#dfe8f5" />
            {k > 0.02 && Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${ST.sh.x - 68 + i * 17} ${ST.sh.y + 62} q ${6 * Math.sin(now * 5 + i)} 40 0 ${30 + 118 * k}`} stroke="#ffffff" strokeWidth={10} />)}
            {k > 0.02 && k < 1 && <rect x={ST.sh.x - 60} y={ST.sh.y - 100 + 130 * k} width={120} height={130 * (1 - k)} fill="#ffffff" />}
            <rect x={ST.sh.x - 100} y={ST.sh.y} width={200} height={62} rx={14} fill="#ff7f6e" /><rect x={ST.sh.x - 72} y={ST.sh.y + 8} width={144} height={12} rx={6} fill="#2b2b3a" />
          </g>
          <T x={ST.sh.x} y={ST.sh.y + 48} t="SHREDDER" size={26} c="#ffffff" />
          {k <= 0.02 && now < T2.shred && <g transform={`translate(${hand.x + 26} ${hand.y - 20}) rotate(6)`} {...O} strokeWidth={2.6}><rect x={-46} y={-66} width={98} height={124} rx={5} fill="#ffffff" /><T x={3} y={-34} t="SCRIPT" size={22} /><path d="M -32 -14 L 38 -14 M -32 6 L 30 6 M -32 26 L 38 26" stroke="#8b93a7" strokeWidth={5} /></g>}
        </L>
        <L kind="props"><path d={`M ${ST.clock.x - 100} ${ST.clock.y + 32} L ${ST.clock.x + 86} ${ST.clock.y + 32}`} {...O} strokeWidth={16} stroke="#b87842" /></L>
        <g transform={ring ? `rotate(${5 * Math.sin(now * 46)} ${ST.clock.x} ${ST.clock.y})` : undefined}><AlarmClock x={ST.clock.x} y={ST.clock.y} t={ring ? "6:30" : "6:29"} red={ring} /></g>
        <Brain x={ST.bx} y={FEET} scale={s} mood={ring ? "shock" : "happy"} leftArm={24} rightArm={now > T2.shred ? 72 : 60} />
        <Host now={now} x={ST.host} wow={ring} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.why, T2.shred, "2 HOURS OF ELABORATE CINEMA"], [T2.shred, D6.from - 0.2, "…SHREDDED BY THE ALARM", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== G · INK
const IK = { page: { x: 1240, y: 390, w: 620, h: 500 }, bx: 760, bs: 1.45, t1: 210, t2: 520, host: 1740 } as const;
const ikNeon = [frNeon("ink-page", IK.page, NEO.gold), rectProp("ink-n", IK.t1 - 96, 104, 192, 286, 24, NEO.blue), rectProp("ink-s", IK.t2 - 96, 104, 192, 286, 24, NEO.pink)];
const IK_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.2, IK.page.x - 60, 440]];
const Ink: React.FC<Now> = ({ now }) => {
  const shut = ease(now, T2.stem + 0.6, T2.shut + 0.9);
  const rem = ease(now, T2.enter, T2.enter + 0.6);
  const lvl = 1 - 0.95 * shut;
  const work = now > T2.waking && now < D7.from;
  const hand = brainHand(IK.bx, FEET, IK.bs, 1, 104);
  const { x, y, w, h } = IK.page;
  const lines = (t: number) => clamp01((now - t) / 6);
  const tank = (cx: number, c: string, p: number) => (
    <g opacity={0.35 + 0.65 * Math.min(1, p)}>
      <rect x={cx - 76} y={124} width={152} height={246} rx={26} fill="#ffffff" /><rect x={cx - 34} y={100} width={68} height={32} rx={8} fill="#8b93a7" />
      <rect x={cx - 64} y={136 + 222 * (1 - lvl)} width={128} height={222 * lvl} rx={18} fill={c} stroke="none" />
      <path d={`M ${cx - 48} 160 L ${cx - 48} 300`} stroke="#ffffff" strokeWidth={9} opacity={0.7} />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={IK_KEYS} worldW={1920} shot="sd-ink">
        <Room w={1920} wall={rem > 0.5 ? "#e0d4ff" : "#d9f5e3"} floor="#f2b880" />
        <NeonGroup props={ikNeon} />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            {/* pipes → valve → ink pot */}
            <path d={`M ${IK.t1} 370 L ${IK.t1} 590 L 365 590 M ${IK.t2} 370 L ${IK.t2} 590 L 365 590 L 365 760`} fill="none" strokeWidth={30} /><path d={`M ${IK.t1} 370 L ${IK.t1} 590 L 365 590 M ${IK.t2} 370 L ${IK.t2} 590 L 365 590 L 365 760`} fill="none" stroke="#c0c7d4" strokeWidth={23} />
            {tank(IK.t1, "#5b7cf0", pop(now, T2.nore - 0.2))}
            {tank(IK.t2, "#ff7fb0", pop(now, T2.sero - 0.1))}
            <g transform={`translate(365 590) rotate(${180 * shut})`}><circle r={46} fill="#ff6b6b" /><circle r={26} fill="#ffffff" /><path d="M -46 0 L 46 0 M 0 -46 L 0 46" strokeWidth={9} stroke="#b23a2a" /></g>
            <path d={`M 290 770 L 440 770 L 420 ${FEET - 4} L 310 ${FEET - 4} Z`} fill="#6a4fc0" /><ellipse cx={365} cy={770} rx={75} ry={18} fill={shut > 0.8 ? "#ffffff" : "#5b7cf0"} />
          </g>
          {/* labels sit in the wall gaps */}
          <rect x={IK.t1 - 150} y={408} width={300} height={50} rx={12} fill="#ffffff" {...O} strokeWidth={2.6} /><T x={IK.t1} y={443} t="NOREPINEPHRINE" size={29} c="#3553c9" /><rect x={IK.t2 - 110} y={408} width={220} height={50} rx={12} fill="#ffffff" {...O} strokeWidth={2.6} /><T x={IK.t2} y={443} t="SEROTONIN" size={29} c="#cf3f7d" />
          {/* the memory page */}
          <g {...O} strokeWidth={2.8}><path d={`M ${x - 170} ${y + h / 2} L ${x - 220} ${FEET - 6} M ${x + 170} ${y + h / 2} L ${x + 220} ${FEET - 6}`} strokeWidth={16} stroke="#b87842" /><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="#ffffff" /><rect x={x - w / 2} y={y - h / 2} width={w} height={84} rx={12} fill={rem > 0.5 ? "#8a7bf0" : "#2ec48a"} /></g>
          <T x={x} y={y - h / 2 + 58} t="LONG-TERM MEMORY" size={44} c="#ffffff" />
          {rem < 0.5 ? (
            <g>
              {["breakfast with Mum", "my new job", "the red bicycle"].map((t, i) => { const k = clamp01(lines(T2.waking + 1.5) * 4 - i); return <T key={t} x={x - 190} y={y - 92 + i * 84} t={t.slice(0, Math.ceil(t.length * k))} size={46} c="#26357f" hand anchor="start" />; })}
              {[0, 1, 2].map((i) => <Sparkle key={i} x={x + 256} y={y - 108 + i * 84} r={30} p={box(now, T2.tag + 0.5 + i * 0.25)} c="#ffd23f" />)}
            </g>
          ) : (
            <g>
              {["a submarine", "my old teacher", "a flying dog"].map((t, i) => { const k = clamp01(lines(T2.firing) * 4 - i); return <T key={t} x={x - 190} y={y - 92 + i * 84} t={t.slice(0, Math.ceil(t.length * k))} size={46} c="#26357f" hand anchor="start" o={(0.34 - i * 0.07) * (1 - ease(now, T2.ink + i * 0.5, T2.dry + 1.2) * 0.8)} />; })}
            </g>
          )}
        </L>
        <Brain x={IK.bx} y={FEET} scale={IK.bs} mood={now > T2.ink ? "worried" : rem > 0.5 ? "shock" : "happy"} leftArm={22} rightArm={104} />
        <L kind="props"><g transform={`translate(${hand.x + (work ? 5 * Math.sin(now * 13) : 0)} ${hand.y + (work ? 4 * Math.cos(now * 11) : 0)}) rotate(34)`} {...O} strokeWidth={2.6}><rect x={-11} y={-96} width={22} height={120} rx={9} fill="#ffb347" /><path d="M -11 -96 L 0 -126 L 11 -96 Z" fill="#26357f" /></g></L>
        <Host now={now} x={IK.host} wow={now > T2.shut} />
        <Tick x={365} y={590} p={box(now, T2.shut + 0.2, T2.firing + 0.6)} s={1.1} />
        <Icon x={1735} y={160} p={box(now, T2.mem - 0.05)} s={0.86}><circle r={66} fill="#ffe27a" /><rect x={-38} y={-28} width={76} height={56} rx={6} fill="#ffffff" /><path d="M -32 20 L -8 -8 L 8 10 L 20 -2 L 34 20 Z" fill="#5fd08a" /></Icon>
        <Icon x={1735} y={305} p={box(now, T2.emo - 0.05)} s={0.86}><circle r={66} fill="#ffc9d6" /><path d="M 0 36 C -62 -4 -28 -48 0 -18 C 28 -48 62 -4 0 36 Z" fill="#ff5d7a" /></Icon>
        <Icon x={1735} y={450} p={box(now, T2.sens - 0.05)} s={0.86}><circle r={66} fill="#bfe8ff" /><path d="M -44 0 Q 0 -46 44 0 Q 0 46 -44 0 Z" fill="#ffffff" /><circle r={18} fill="#5b8def" /><circle r={8} fill={INK} /></Icon>
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.chem, T2.waking, "A LEADING EXPLANATION: CHEMISTRY"], [T2.waking + 0.1, T2.nore, "WHILE YOU ARE AWAKE…"], [T2.nore, T2.norad, "WAKING INK: NOREPINEPHRINE"], [T2.norad, T2.sero, "ALSO CALLED NORADRENALINE"], [T2.sero, T2.tag, "+ SEROTONIN"], [T2.tag, T2.hippo, "TAGGED AS IMPORTANT", C_GOOD], [T2.hippo, T2.enter - 0.1, "SAVED THROUGH THE HIPPOCAMPUS", C_GOOD], [T2.enter, T2.stem, "NOW YOU ENTER REM", C_KEY], [T2.stem, T2.firing, "THE BRAINSTEM SHUTS THE VALVE", C_WARN], [T2.firing, T2.ink, "THE BRAIN IS FIRING INTENSELY", C_KEY], [T2.ink, D7.from - 0.2, "…BUT THE INK HAS NEARLY RUN DRY", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== H · GLASS
const GL = { s11: { x: 1330, y: 320, w: 780, h: 439 }, eth: 220, host: 1690 } as const;
const glNeon = [frNeon("glass-s11", GL.s11, NEO.cyan)];
const GL_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.12, GL.s11.x - 70, 440]];
const STEPS = [["1 WAKE UP IN REM", T2.unless + 0.4, "#9fdcff"], ["2 REPLAY IT NOW", T2.rehearse, "#ffe27a"], ["3 INK IS BACK", T2.flood, "#b8f0cf"]] as const;
const Glass: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={GL_KEYS} worldW={1920} shot="sd-glass">
      <Room w={1920} wall="#ffd5e5" floor="#9db4f0" />
      <NeonGroup props={glNeon} />
      <Fl now={now} n={11} f={GL.s11} />
      <Ethan x={GL.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T2.evap ? "worried" : "happy"} rightArm={now > T2.rehearse && now < T2.evap ? 26 : 14} />
      {STEPS.map(([t, q, c], i) => <Icon key={t} x={620} y={250 + i * 150} p={box(now, q, T2.evap - 0.1)}><rect x={-205} y={-52} width={410} height={104} rx={22} fill={c} /><T x={0} y={13} t={t} size={35} c={PAL.navy} /></Icon>)}
      <g opacity={1 - ease(now, T2.evap + 0.8, D8.from - 0.45)}><Icon x={620} y={400} p={box(now, T2.evap, D8.from - 0.2)} s={1.2}><circle r={128} fill="#ffffff" /><T x={0} y={16} t="DREAM" size={58} c="#7a6cf0" /></Icon></g>
      <Host now={now} x={GL.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T2.unless, T2.evap - 0.1, "THE WAY TO KEEP A DREAM", C_GOOD], [T2.evap, D8.from - 0.3, "OTHERWISE IT EVAPORATES", C_WARN]]} /></Screen>
  </>
);

// ================================================================== I · BEDROOM 6:30
const EH = { x: BEDROOM.sitX + 4, y: FEET - (318 - 70) * CAST_S, r: 44 * CAST_S };
const BR_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.7, 1.0, 960, 540], [D9.from, 1.45, EH.x, EH.y + 20]];
const PhoneItem: React.FC = () => <g {...O} strokeWidth={2}><rect x={-13} y={-24} width={26} height={46} rx={5} fill="#2b2b3a" /><rect x={-10} y={-19} width={20} height={34} rx={2} fill="#9fdcff" stroke="none" /></g>;
const Morning: React.FC<Now> = ({ now }) => {
  const sw = ease(now, T2.reach - 0.1, T2.reach + 0.4);
  const ph = now > T2.reach + 0.5;
  return (
    <SafeShot now={now} keys={BR_KEYS} worldW={1920} shot="sd-morning">
      <BedroomBack clock={<AlarmClock x={0} y={0} t="6:30" />} />
      <Ethan x={BEDROOM.sitX} y={FEET} scale={CAST_S} sitting facing={1} expression={now < T2.reach ? "shock" : now < T2.blank ? "neutral" : "worried"} hold={ph ? <PhoneItem /> : undefined} rightArm={now > T2.wait && now < T2.sub ? 38 : 18} />
      <Fl now={now} n={12} f={BEDROOM.flow} />
      {sw > 0.01 && <g opacity={sw}><Fl now={now} n={13} f={BEDROOM.flow} /></g>}
      <Host now={now} x={BEDROOM.hostX} />
      <Bubble x={722} y={170} t="Wait! The greatest|movie idea of my life!" p={box(now, T2.wait - 0.1, T2.waitEnd + 0.05)} tx={EH.x + 14} ty={EH.y - 118} size={34} />
      <Cloud x={722} y={190} w={430} h={184} p={box(now, T2.sub - 0.1, T2.reach - 0.2)}>
        <g {...O} strokeWidth={2.8}>
          <g transform="translate(638 196) scale(0.84)"><path d="M -84 0 Q -84 -40 -30 -40 L 50 -40 Q 90 -40 90 0 Q 90 40 50 40 L -30 40 Q -84 40 -84 0 Z" fill="#ffc72e" /><path d="M -20 -40 L -14 -70 L 34 -70 L 38 -40 Z" fill="#ffc72e" /><path d="M 10 -70 L 10 -92 L 32 -92" fill="none" strokeWidth={8} />{[-36, 6, 48].map((d) => <circle key={d} cx={d} cy={0} r={14} fill="#bfe8ff" />)}<path d="M -84 0 L -108 -22 L -108 22 Z" fill="#ff7f6e" /></g>
          <g transform="translate(812 196) scale(0.84)" opacity={0.15 + 0.85 * Math.min(1, pop(now, T2.teacher))}><circle r={42} fill="#ffffff" /><path d="M -42 -4 Q -46 -52 0 -52 Q 46 -52 42 -4 Q 30 -28 0 -28 Q -30 -28 -42 -4 Z" fill="#c0c7d4" /><circle cy={-60} r={17} fill="#c0c7d4" /><circle cx={-15} cy={2} r={12} fill="none" /><circle cx={15} cy={2} r={12} fill="none" /><path d="M -3 2 L 3 2 M -12 24 Q 0 32 12 24" fill="none" /></g>
        </g>
      </Cloud>
      <Icon x={722} y={186} s={0.92} p={box(now, T2.text - 0.05, T2.blank + 0.6)}><rect x={-250} y={-66} width={500} height={132} rx={24} fill="#ffffff" /><rect x={-230} y={-44} width={88} height={88} rx={18} fill="#5fd08a" /><path d="M -218 14 L -210 -10 L -162 -10 L -154 14 L -154 26 L -218 26 Z" fill="#ffffff" /><T x={-120} y={-8} t="CAR INSURANCE" size={34} c={PAL.navy} anchor="start" /><T x={-120} y={38} t="Renewal due Friday" size={36} c="#5b6070" hand anchor="start" /></Icon>
      <Bubble x={730} y={170} t="What was the|submarine doing?" p={box(now, T2.what - 0.1, D9.from - 0.5)} tx={EH.x + 14} ty={EH.y - 118} size={38} />
    </SafeShot>
  );
};

// ================================================================== J · MIND: the bin
const MI_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [D10.from - 0.65, 1.0, 960, 540], [D10.from, 1.25, 1160, 470]];
const mindGate = { x: MIND.screen.x, y: MIND.screen.y, w: MIND.screen.w, h: MIND.screen.h };
const BIN = { x: 838, y: 790 };
const MindBin: React.FC<Now> = ({ now }) => {
  const ra = now < T2.shrug + 0.9 ? 70 : now < T2.toss + 0.2 ? 96 : 50;
  const h = brainHand(MIND.brainX, FEET, MIND.brainS, 1, 96);
  const k = clamp01((now - T2.toss - 0.25) / 0.75);
  const held = now < T2.toss + 0.25;
  const bx = held ? h.x + 10 : lerp(h.x + 10, BIN.x, k);
  const by = held ? h.y - 34 : lerp(h.y - 34, BIN.y + 20, k) - 150 * 4 * k * (1 - k);
  return (
    <SafeShot now={now} keys={MI_KEYS} worldW={1920} shot="sd-mindbin">
      <MindBack>
        <rect x={-320} y={-200} width={640} height={62} rx={12} fill="#6aa8ff" /><T x={0} y={-156} t={now > T2.cloud ? "CLOUD BACKUP" : "SUBMARINE MOVIE"} size={38} c="#ffffff" />
        <g {...O} strokeWidth={4}><path d="M -120 70 Q -180 66 -172 10 Q -160 -40 -104 -34 Q -84 -92 -10 -84 Q 52 -80 66 -26 Q 140 -34 146 22 Q 146 70 90 70 Z" fill={now > T2.cloud ? "#ffffff" : "#4a4fa3"} /></g>
        <T x={-14} y={34} t={now > T2.cloud ? "NOT PAID" : "0 SCENES"} size={44} c={now > T2.cloud ? "#e0484d" : "#ffffff"} />
        <T x={0} y={150} t={now > T2.gone ? "DELETED FOREVER" : "SEARCHING…"} size={44} c="#ffd23f" />
      </MindBack>
      <L kind="props">
        {(held ? now > T2.shrug + 0.9 : k < 1) && <g transform={`translate(${bx} ${by}) rotate(${300 * k})`} {...O} strokeWidth={2.6}><path d="M -30 -8 L -18 -30 L 4 -24 L 24 -30 L 32 -4 L 22 24 L -4 30 L -26 20 Z" fill="#ffffff" /><path d="M -14 -14 L 4 -4 L -6 12 M 10 -14 L 18 6" fill="none" stroke="#8b93a7" strokeWidth={4} /></g>}
        <g {...O} strokeWidth={2.8}><path d={`M ${BIN.x - 42} ${BIN.y} L ${BIN.x + 42} ${BIN.y} L ${BIN.x + 32} ${FEET - 4} L ${BIN.x - 32} ${FEET - 4} Z`} fill="#8b93a7" /><path d={`M ${BIN.x - 18} ${BIN.y + 16} L ${BIN.x - 14} ${FEET - 16} M ${BIN.x} ${BIN.y + 16} L ${BIN.x} ${FEET - 16} M ${BIN.x + 18} ${BIN.y + 16} L ${BIN.x + 14} ${FEET - 16}`} stroke="#ffffff" strokeWidth={4} /><rect x={BIN.x - 48} y={BIN.y - 12} width={96} height={16} rx={7} fill="#c0c7d4" /></g>
      </L>
      <PinkBrain mood={now > T2.cloud ? "happy" : "neutral"} ra={ra} la={now < T2.shrug + 0.9 ? 70 : 22} />
      <Bubble x={440} y={185} t={now < T2.cloud - 0.1 ? "Gone forever, buddy." : "Should have paid for|the cloud backup."} p={now < T2.cloud - 0.1 ? box(now, T2.gone - 0.1, T2.cloud - 0.45) : box(now, T2.cloud, D10.from - 0.4)} tx={480} ty={350} size={40} />
      <Host now={now} x={MIND.hostX} />
    </SafeShot>
  );
};

// ================================================================== K · SHAFT level 1 → the LEVEL 2 door
const RE_KEYS: readonly CamKey[] = [[D10.to, 1.0, 960, camY(0)], [T2.unaware + 0.6, 1.0, 960, camY(0)], [T2.unaware + 2.0, 1.0, 960, camY(1)], [DOOR2.from - 0.7, 1.0, 960, camY(1)], [DOOR2.from, 1.35, SHAFT.doorX, fl(1) - 260]];
export const Shaft2: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={RE_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft2">
      <ShaftBack now={now} open={(i) => (i === 0 ? 1 : i === 1 ? ease(now, T2.dark - 0.4, T2.dark + 0.1) : 0)} />
      <Ethan x={1020} y={fl(0)} scale={1.3} facing={-1} expression="worried" />
      {[0, 1, 2, 3].map((i) => { const p = pop(now, T2.nearly + 0.2 + i * 0.3); return p > 0.01 ? <Vol key={i} n={[0, 1, 3, 4][i]} x={1230 + i * 150} y={fl(0)} scale={0.45 * Math.min(1.04, p)} facing={i % 2 ? 1 : -1} blinkOffset={i * 23} expression="happy" /> : null; })}
      <Host now={now} x={150} y={fl(0)} f={1} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T2.one, T2.nearly, "LEVEL 1 · THE FORGOTTEN DREAM", "#ffd23f", undefined, 46], [T2.nearly, T2.unaware, "ALMOST EVERYONE, ALMOST EVERY NIGHT", C_KEY]]} /></Screen>
  </>
);
export const SHAFT_GATE2 = tallGate(RE_KEYS, DOOR2.from, SHAFT.w, SHAFT.h, doorRect(1));

// ------------------------------------------------------------------ scene list
export const ACT2_SCENES = [
  crossScene("sd-door1", SHAFT_OUT.from, SHAFT_OUT.to, { outer: Shaft, inner: Board, portal: SHAFT_GATE1, openAt: 0.6, flash: null }),
  mkScene("sd-board", SHAFT_OUT.to, D1.from, Board),
  crossScene("sd-dive-photo", D1.from, D1.to, { outer: Board, inner: Lab53, portal: gr(BO_KEYS, D1.from, BO), flash: null }),
  mkScene("sd-lab53", D1.to, D2.from, Lab53),
  crossScene("sd-dive-eeg", D2.from, D2.to, { outer: Lab53, inner: NightWatch, portal: gr(LB_KEYS, D2.from, LB.s8), flash: null }),
  mkScene("sd-nightwatch", D2.to, D3.from, NightWatch),
  crossScene("sd-dive-panel", D3.from, D3.to, { outer: NightWatch, inner: Chart, portal: gateRect(NI_KEYS, D3.from, 1920, NI.mon.x, NI.mon.y, NI.mon.w, NI.mon.h, 20), flash: null }),
  mkScene("sd-chart", D3.to, D4.from, Chart),
  crossScene("sd-dive-sun", D4.from, D4.to, { outer: Chart, inner: Kitchen, portal: gateCircle(CH_KEYS, D4.from, 1920, CH.sun.x, CH.sun.y, CH.sun.r) }),
  mkScene("sd-kitchen", D4.to, D5.from, Kitchen),
  crossScene("sd-dive-mug", D5.from, D5.to, { outer: Kitchen, inner: Studio, portal: gateCircle(KI_KEYS, D5.from, 1920, KI.mug.x, KI.mug.y, 32) }),
  mkScene("sd-studio", D5.to, D6.from, Studio),
  crossScene("sd-dive-studio", D6.from, D6.to, { outer: Studio, inner: Ink, portal: gr(ST_KEYS, D6.from, ST.scr), flash: null }),
  mkScene("sd-ink", D6.to, D7.from, Ink),
  crossScene("sd-dive-page", D7.from, D7.to, { outer: Ink, inner: Glass, portal: gr(IK_KEYS, D7.from, IK.page), flash: null }),
  mkScene("sd-glass", D7.to, D8.from, Glass),
  crossScene("sd-dive-glass", D8.from, D8.to, { outer: Glass, inner: Morning, portal: gr(GL_KEYS, D8.from, GL.s11), flash: null }),
  mkScene("sd-morning", D8.to, D9.from, Morning),
  crossScene("sd-dive-ethan2", D9.from, D9.to, { outer: Morning, inner: MindBin, portal: gateCircle(BR_KEYS, D9.from, 1920, EH.x, EH.y, EH.r) }),
  mkScene("sd-mindbin", D9.to, D10.from, MindBin),
  crossScene("sd-dive-monitor2", D10.from, D10.to, { outer: MindBin, inner: Shaft2, portal: gr(MI_KEYS, D10.from, mindGate), flash: null }),
  mkScene("sd-shaft2", D10.to, DOOR2.from, Shaft2),
];

export const ACT2_SFX: SfxCue[] = [
  cue(SHAFT_OUT.from, "whoosh"), cue(T2.passive, "pop-small"), cue(T2.passive + 2.2, "stone-grind", 0.4), cue(T2.shat + 0.1, "slam", 0.5), cue(T2.y53, "marker", 0.5), cue(D1.from, "whoosh"),
  cue(T2.aser, "pop"), cue(T2.klei, "pop"), cue(T2.infants, "pop-small"), cue(T2.eeg - 0.3, "camera-shutter", 0.5), cue(D2.from, "whoosh"),
  cue(T2.surprise, "pop-small"), cue(T2.dart, "swipe", 0.6), cue(T2.dart + 1.2, "swipe", 0.5), cue(T2.sped - 0.1, "neuron-zap", 0.5), cue(T2.woke, "click"), cue(T2.rem, "ding", 0.5), ...[0, 1, 2, 3].map((i) => cue(T2.detailed + i * 0.28, "pop-small", 0.8)), cue(T2.three, "sparkle-twinkle", 0.4), cue(D3.from, "whoosh"),
  cue(T2.typical, "marker", 0.4), ...[0, 1, 2, 3, 4].map((i) => cue(lerp(T2.cycle + 0.3, T2.four + 1.0, i / 4), "click", 0.8)), cue(T2.ninety, "ding", 0.45), cue(D4.from, "whoosh"),
  cue(T2.coffee + 0.3, "pop"), cue(T2.most2 + 0.4, "swipe", 0.6), cue(T2.most2 + 1.4, "swipe", 0.5), cue(T2.pop95, "pop-small"), cue(T2.nobody, "pop-small"), cue(D5.from, "whoosh"),
  cue(T2.why + 1.9, "pop"), cue(T2.direct, "pop"), cue(T2.star, "pop"), cue(T2.shred, "stone-grind", 0.35), cue(T2.alarm, "deskbell", 0.4), cue(D6.from, "whoosh"),
  cue(T2.waking, "click"), cue(T2.nore, "drip", 0.6), cue(T2.norad, "pop-small"), cue(T2.sero, "drip", 0.6), cue(T2.tag + 0.5, "sparkle-twinkle", 0.4), cue(T2.hippo, "pop-small"), cue(T2.enter, "aura-hum", 0.3), cue(T2.stem + 0.6, "squeak", 0.35), cue(T2.shut + 0.2, "clank", 0.4), cue(T2.firing, "neuron-zap", 0.45), cue(T2.mem, "pop"), cue(T2.emo, "pop"), cue(T2.sens, "pop"), cue(T2.ink, "drip", 0.6), cue(T2.dry, "power-down"), cue(D7.from, "whoosh"),
  ...STEPS.map(([, q]) => cue(q, "pop")), cue(T2.evap, "whoosh-soft"), cue(D8.from, "whoosh"),
  cue(T2.picture + 0.6, "boing", 0.35), cue(T2.wait - 0.1, "pop"), cue(T2.sub, "pop"), cue(T2.teacher, "pop-small"), cue(T2.reach + 0.5, "click"), cue(T2.text, "phone-buzz", 0.5), cue(T2.blank, "whoosh-soft"), cue(T2.what, "pop"), cue(D9.from, "whoosh"),
  cue(T2.shrug + 0.9, "swipe", 0.6), cue(T2.trash, "clink", 0.4), cue(T2.gone, "pop"), cue(T2.cloud, "pop"), cue(D10.from, "whoosh"),
  cue(T2.one, "ding", 0.5), ...[0, 1, 2, 3].map((i) => cue(T2.nearly + 0.2 + i * 0.3, "pop-small", 0.7)), cue(T2.unaware + 0.7, "whoosh-soft"), cue(T2.dark - 0.4, "click"),
];
