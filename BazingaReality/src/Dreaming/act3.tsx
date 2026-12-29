// Story 18.1 · ACT 3 = PART 3 (dive through the LEVEL 2 door → "…beneath the surface of awareness.")
//  A  COUCH — the razor-thin border AWAKE | ASLEEP, hypnagogic state, the twitch (Flow s14) → DIVE into Ethan's chest →
//  B  BODY — hypnic jerk: muscles relax, heart slows, the brainstem misreads it as a fall, the jolt down the spine →
//  C  BED — the kick, the lamp rattles (Flow s15), "Why did I just fall off a roof?" → DIVE into his head →
//  D  MIND — tea, "Your heart rate dropped…" → through the monitor →
//  E  EYELIDS — flashes, voices, patterns (Flow s16) →
//  F  HARVARD 2000 — Stickgold (real photo), Science → G  PLAY — the falling-block game, 3 days (Flow s17) →
//  H  EDGE — woken again and again, over 60 % (Flow s18), the Tetris Effect →
//  I  AMNESIA — five patients, 3 of 5 (Flow s19) → J  MIND — replay, sort, compress. Part 4 opens with its dive.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { DOOR2, SHAFT_GATE2, Shaft2 } from "./act2";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bed, BED_TOP, Block, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Monitor, Now, Quilt, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Lying, O, PAL, Researcher, Vol, lyingHead } from "./lib/cast";
import { Cloud, Glow, T, ZZZ } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { Clipboard, MIND, MindBack, PinkBrain } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = DOOR2.from;
export const T3 = {
  deep: at("But you do not even", A), engine: at("dream engine", A), l2: at("Level Two happens much", A), razor: at("razor thin", A), awake: at("being awake and", A), asleep: at("asleep", at("being awake and", A)), hypna: at("the hypnagogic state", A), couch: at("drifting off on a couch", A), twitch: at("violently twitch", A), curb: at("tripped over a curb", A), metEnd: endOf("you have already met it", A),
  jolt: at("That sudden jolt", A), jerk: at("a hypnic jerk", A), start: at("or sleep start", A), nobody: at("Nobody has fully proven", A), idea: at("one popular idea", A), muscles: at("As your muscles relax", A), heart: at("your heart rate slows", A), stem: at("your brainstem may misread", A), fall: at("a literal physical fall", A), split: at("In a split second", A), spine: at("down your spinal cord", A), catchEnd: endOf("to catch you", A),
  lies: at("Ethan lies in bed", A), kick: at("his leg kicks", A), lamp: at("the lamp rattles", A), why: at("Why did I just fall", A), whyEnd: endOf("fall off a roof", A),
  tea: at("calmly sips tea", A), bpm: at("Your heart rate dropped", A), cliff: at("I assumed we were", A), cliffEnd: endOf("plummeting off a cliff", A), welcome: at("You're welcome", A), welEnd: endOf("You're welcome", A),
  right: at("Right alongside", A), flash: at("vivid flashes of imagery", A), voices: at("phantom voices", A), name: at("calling your name", A), geo: at("geometric patterns", A), geoEnd: endOf("behind your eyelids", A),
  y2000: at("And in the year 2000", A), harvard: at("Harvard sleep researcher", A), stick: at("Robert Stickgold", A), science: at("the journal Science", A), realEnd: endOf("Two border really is", A),
  team: at("Stickgold's team had", A), tetris: at("the video game Tetris", A), days: at("over three days", A), daysEnd: endOf("over three days", A),
  drift: at("As the players drifted", A), again: at("interrupted again and again", A), asked: at("and asked what was", A), askEnd: endOf("going through their minds", A), sixty: at("Over sixty percent", A), falling: at("pieces falling and rotating", A), fasc: at("That alone was fascinating", A), effect: at("the Tetris Effect", A), effEnd: endOf("the Tetris Effect", A),
  mind: at("But the truly mind", A), five: at("five people with severe", A), same: at("play the exact same", A), hippo: at("Because of damage", A), nonew: at("could not form new", A), recall: at("They could not recall", A), before: at("the game before", A), yet: at("Yet when they drifted", A), three: at("three of the five", A), noidea: at("even though they had no idea", A), fromEnd: endOf("they had come from", A),
  sugg: at("Stickgold's study suggested", A), need: at("does not need your conscious", A), edge: at("At the edge of sleep", at("Stickgold's study suggested", A)), replay: at("replaying", A), sort: at("sorting", A), comp: at("and compressing", A), auto: at("automatically", A), endS: endOf("beneath the surface of awareness", A),
};
export const ACT3_END = T3.endS + 0.12;
const D1 = { from: T3.metEnd - 0.05, to: T3.metEnd + 0.95 };
const D2 = { from: T3.catchEnd - 0.05, to: T3.catchEnd + 0.9 };
const D3 = { from: T3.whyEnd - 0.05, to: T3.whyEnd + 0.95 };
const D4 = { from: T3.welEnd - 0.05, to: T3.welEnd + 0.95 };
const D5 = { from: T3.geoEnd - 0.1, to: T3.geoEnd + 0.9 };
const D6 = { from: T3.realEnd - 0.1, to: T3.realEnd + 0.9 };
const D7 = { from: T3.daysEnd - 0.1, to: T3.daysEnd + 0.9 };
const D8 = { from: T3.effEnd - 0.05, to: T3.effEnd + 0.95 };
const D9 = { from: T3.fromEnd - 0.05, to: T3.fromEnd + 0.95 };
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const FLOOR = BED_TOP + 4;

// ================================================================== A · COUCH
const CO = { x: 640, s14: { x: 1450, y: 300, w: 640, h: 360 }, sign: { x: 600, y: 210 }, host: 1500 } as const;
const coNeon = [frNeon("couch-s14", CO.s14, NEO.orange), rectProp("couch-sign", CO.sign.x - 386, CO.sign.y - 106, 772, 212, 40, NEO.blue)];
const CH0 = lyingHead(CO.x + 34, FLOOR);
const CO_KEYS: readonly CamKey[] = [[DOOR2.to, 1.0, 960, 540], [D1.from - 0.8, 1.0, 960, 540], [D1.from, 1.5, CH0.x, CH0.y]];
const Couch: React.FC<Now> = ({ now }) => {
  const tw = now > T3.twitch ? Math.exp(-(now - T3.twitch) * 1.6) : 0;
  const drift = ease(now, T3.couch, T3.couch + 1.6);
  const needle = lerp(-1, 0.0, ease(now, T3.l2, T3.razor + 0.4));
  return (
    <>
      <SafeShot now={now} keys={CO_KEYS} worldW={1920} shot="sd-couch">
        <Room w={1920} wall="#c9efd6" floor="#e8b07c" />
        <NeonGroup props={coNeon} />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <path d={`M ${CO.x - 420} 700 L ${CO.x - 420} 560 Q ${CO.x - 420} 500 ${CO.x - 356} 500 L ${CO.x + 316} 500 Q ${CO.x + 380} 500 ${CO.x + 380} 560 L ${CO.x + 380} 700 Z`} fill="#ff9f7a" />
            <rect x={CO.x - 440} y={BED_TOP} width={840} height={110} rx={24} fill="#ffb596" />
            <path d={`M ${CO.x - 380} 829 L ${CO.x - 380} ${FEET - 4} M ${CO.x + 340} 829 L ${CO.x + 340} ${FEET - 4}`} strokeWidth={20} stroke="#8a5a3c" />
            <rect x={CO.x - 412} y={BED_TOP - 104} width={96} height={106} rx={26} fill="#ffe27a" />
          </g>
        </L>
        <g transform={`translate(0 ${-26 * tw * Math.abs(Math.sin((now - T3.twitch) * 14))}) rotate(${3 * tw * Math.sin((now - T3.twitch) * 26)} ${CO.x} ${BED_TOP})`}>
          <Lying x={CO.x + 34} floor={FLOOR}>{(p) => <Ethan {...p} expression={now > T3.twitch ? "shock" : drift > 0.5 ? "asleep" : "neutral"} rightArm={now > T3.twitch ? 3 + 70 * tw : 3} walkPhase={now > T3.twitch && tw > 0.08 ? (now - T3.twitch) * 1.4 : undefined} />}</Lying>
        </g>
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={CO.x - 470} y={620} width={84} height={216} rx={30} fill="#ff8a64" /><rect x={CO.x + 350} y={620} width={84} height={216} rx={30} fill="#ff8a64" />
          </g>
          {/* the border sign */}
          <g transform={`translate(${CO.sign.x} ${CO.sign.y})`} {...O} strokeWidth={2.8}>
            <path d="M -350 -76 L 0 -76 L 0 76 L -350 76 Q -374 76 -374 52 L -374 -52 Q -374 -76 -350 -76 Z" fill="#ffe27a" /><path d="M 350 -76 L 0 -76 L 0 76 L 350 76 Q 374 76 374 52 L 374 -52 Q 374 -76 350 -76 Z" fill="#5b6be0" />
            <T x={-190} y={20} t="AWAKE" size={56} c={PAL.navy} /><T x={196} y={20} t="ASLEEP" size={56} c="#ffffff" />
            <path d="M 0 -76 L 0 76" stroke="#ff3f6c" strokeWidth={7} />
            <g transform={`translate(${300 * needle} 0)`}><path d="M -20 108 L 20 108 L 0 78 Z" fill="#ff3f6c" /></g>
          </g>
        </L>
        <Fl now={now} n={14} f={CO.s14} />
        <ZZZ x={CH0.x + 116} y={520} p={vis(now, T3.couch + 1.4, T3.twitch - 0.4)} />
        <Host now={now} x={CO.host} wow={now > T3.twitch} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.deep, T3.l2 - 0.1, "NO DEEP REM NEEDED"], [T3.l2, T3.hypna, "LEVEL 2 · THE EDGE OF SLEEP", "#ff9f45", undefined, 46], [T3.hypna, T3.couch, "THE HYPNAGOGIC STATE", C_KEY], [T3.twitch, T3.curb, "TWITCH!", C_WARN], [T3.curb, D1.from - 0.2, "LIKE TRIPPING OVER A CURB"]]} /></Screen>
    </>
  );
};

// ================================================================== B · BODY
const BO = { mon: { x: 82, y: 96, w: 560, h: 300 }, pan: { x: 980, y: 420, w: 440, h: 620 }, dr: { x: 1555, y: 330, w: 500, h: 420 }, host: 1560, v: 370 } as const;
const boNeon = [rectProp("body-mon", BO.mon.x - 20, BO.mon.y - 20, BO.mon.w + 40, BO.mon.h + 40, 30, NEO.cyan), frNeon("body-panel", BO.pan, NEO.purple), frNeon("body-fall", BO.dr, NEO.pink)];
const BO_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.2, BO.dr.x - 120, 440]];
/** heartbeat trace: the beats get further apart once the heart slows */
const ecg = (t: number) => {
  const per = t < T3.heart ? 0.62 : 1.05;
  const u = (((t - T3.heart) % per) + per) % per;
  return u < 0.05 ? u / 0.05 : u < 0.1 ? 1 - (u - 0.05) / 0.031 : u < 0.15 ? -0.6 + (u - 0.1) / 0.083 : 0;
};
const Body: React.FC<Now> = ({ now }) => {
  const relax = ease(now, T3.muscles, T3.muscles + 1.6);
  const zap = now > T3.split ? clamp01((now - T3.split - 0.4) / 0.9) : 0;
  const alarm = now > T3.stem;
  const fallP = vis(now, T3.stem + 1.8);
  const fk = ((now - T3.stem) * 0.55) % 1;
  return (
    <>
      <SafeShot now={now} keys={BO_KEYS} worldW={1920} shot="sd-body">
        <Room w={1920} wall="#ffe6c2" floor="#9ccfe8" />
        <NeonGroup props={boNeon} />
        <Monitor now={now} {...BO.mon} rows={[{ t: "HEART", c: "#ff9fc0", f: ecg }, { t: "MUSCLES", c: "#7cf2c3", f: (t) => (1 - 0.92 * ease(t, T3.muscles, T3.muscles + 1.6)) * (0.6 * Math.sin(t * 37) + 0.4 * Math.sin(t * 59)) + (t > T3.split + 0.4 && t < T3.split + 1.4 ? Math.sin(t * 60) : 0) }]} lw={210} />
        <L kind="props">
          <rect x={BO.pan.x - BO.pan.w / 2} y={BO.pan.y - BO.pan.h / 2} width={BO.pan.w} height={BO.pan.h} rx={22} fill="#eaf4ff" {...O} strokeWidth={2.8} />
          <g transform={`translate(${BO.pan.x} ${BO.pan.y})`}>
            <g fill="#9fc6f5" {...O} strokeWidth={3}>
              <path d="M -30 -90 L -30 -64 Q -112 -52 -120 20 L -132 170 Q -134 196 -112 196 Q -94 196 -92 172 L -78 60 L -74 290 L -12 290 L 0 150 L 12 290 L 74 290 L 78 60 L 92 172 Q 94 196 112 196 Q 134 196 132 170 L 120 20 Q 112 -52 30 -64 L 30 -90 Z" />
              <circle cy={-176} r={96} />
            </g>
            <path d="M -58 -176 Q -66 -240 -6 -240 Q 60 -244 62 -184 Q 60 -150 22 -148 L -26 -148 Q -56 -150 -58 -176 Z" fill="#ff9fc0" {...O} strokeWidth={3} /><path d="M -30 -206 q 14 -14 28 0 q 14 14 30 -2 M -26 -178 q 16 -12 30 0" fill="none" {...O} strokeWidth={3} />
            <path d="M 0 -120 L 0 130" stroke="#ffffff" strokeWidth={17} strokeLinecap="round" /><path d="M 0 -120 L 0 130" stroke="#7a6cf0" strokeWidth={9} strokeLinecap="round" strokeDasharray="12 9" />
            <circle cy={-132} r={alarm ? 20 + 3 * Math.sin(now * 12) : 16} fill={alarm ? "#ff3f6c" : "#7a6cf0"} {...O} strokeWidth={3} />
            {zap > 0 && zap < 1 && <g transform={`translate(0 ${lerp(-120, 150, zap)})`}><path d="M 10 -44 L -20 6 L 0 6 L -10 44 L 24 -10 L 4 -10 Z" fill="#ffd23f" {...O} strokeWidth={3} /></g>}
            {zap >= 1 && [-1, 1].map((s) => <path key={s} d={`M ${s * 42} 214 l ${s * 20} -20 l ${s * -8} -6 l ${s * 24} -22`} fill="none" stroke="#ff9f1c" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />)}
          </g>
          {/* what the brainstem thinks */}
          <rect x={BO.dr.x - BO.dr.w / 2} y={BO.dr.y - BO.dr.h / 2} width={BO.dr.w} height={BO.dr.h} rx={18} fill="#bfe8ff" {...O} strokeWidth={2.8} />
          <g transform={`translate(${BO.dr.x} ${BO.dr.y})`}>
            {fallP < 0.99 && <g opacity={1 - fallP}><T x={0} y={62} t="?" size={210} c="#5b8def" /></g>}
            {fallP > 0.01 && (
              <g opacity={fallP}>
                <path d="M -258 -110 L -120 -110 L -120 207 L -240 207 Q -258 207 -258 190 Z" fill="#ff9f6b" {...O} strokeWidth={3} /><path d="M -258 -110 L -190 -170 L -104 -110 Z" fill="#c9543f" {...O} strokeWidth={3} />
                {[0, 1, 2].map((i) => <rect key={i} x={-218} y={-80 + i * 92} width={52} height={52} rx={5} fill="#fff3b0" {...O} strokeWidth={2.6} />)}
                {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${30 + i * 58} ${-170 + ((i * 47 + now * 260) % 230)} l 0 -46`} stroke="#ffffff" strokeWidth={7} strokeLinecap="round" />)}
                <g transform={`translate(80 ${lerp(-110, 118, fk)}) rotate(${now * 160})`} {...O} strokeWidth={3}><circle cy={-34} r={24} fill="#ffffff" /><path d="M -24 -38 Q -20 -64 4 -60 Q 26 -56 24 -34 Q 4 -48 -24 -38 Z" fill="#3d281a" /><path d="M -14 -10 L 14 -10 L 16 30 L -16 30 Z" fill="#2f4b8f" /><path d="M -14 -4 L -42 -22 M 14 -4 L 42 -22 M -8 30 L -22 60 M 8 30 L 24 58" strokeWidth={8} fill="none" /></g>
              </g>
            )}
          </g>
        </L>
        <Ethan x={BO.v} y={FEET} scale={1.22} facing={1} expression={relax > 0.6 && zap <= 0 ? "asleep" : zap > 0 ? "shock" : "neutral"} />
        <Host now={now} x={BO.host} wow={zap > 0} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.jerk - 0.5, T3.nobody - 0.1, "HYPNIC JERK = SLEEP START", C_KEY], [T3.nobody, T3.idea, "WHY? NOT FULLY PROVEN", C_WARN], [T3.idea, T3.muscles, "ONE POPULAR IDEA…"], [T3.muscles, T3.heart, "MUSCLES RELAX"], [T3.heart, T3.stem, "THE HEART SLOWS DOWN"], [T3.stem, T3.split, "BRAINSTEM: “WE ARE FALLING!”", C_WARN], [T3.split, D2.from - 0.2, "EMERGENCY JOLT DOWN THE SPINE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · BED
const BE = { x: 660, s15: { x: 1560, y: 290, w: 520, h: 293 }, lamp: 1130, host: 1600 } as const;
const beNeon = [frNeon("bed-s15", BE.s15, NEO.cyan)];
const BH = lyingHead(BE.x, FLOOR);
const BE_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.8, 1.0, 960, 540], [D3.from, 1.55, BH.x, BH.y]];
const BedJerk: React.FC<Now> = ({ now }) => {
  const u = now - T3.kick - 0.35;
  const j = u > 0 ? Math.exp(-u * 1.5) : 0;
  const kickUp = u > -0.3 && u < 0.5 ? Math.sin(clamp01((u + 0.3) / 0.8) * Math.PI) : 0;
  const lampR = 9 * j * Math.sin(u * 34);
  return (
    <>
      <SafeShot now={now} keys={BE_KEYS} worldW={1920} shot="sd-bedjerk">
        <Room w={1920} wall="#ccd2ff" floor="#dba7e0" />
        <L kind="bg"><Glow x={BE.lamp} y={560} r={420} o={0.7} c="#ffe9a8" /></L>
        <NeonGroup props={beNeon} />
        <Fl now={now} n={15} f={BE.s15} />
        <g transform={`translate(0 ${-10 * j * Math.abs(Math.sin(u * 20))})`}>
          <Bed x={BE.x} c="#b87842" />
          <Lying x={BE.x} floor={FLOOR}>{(p) => <Ethan {...p} expression={u > 0.1 ? "shock" : "asleep"} />}</Lying>
          <Quilt now={now} x={BE.x} c="#ffb347" c2="#ffd08a" />
          {kickUp > 0.02 && <L kind="props"><path d={`M ${BE.x + 120} 560 Q ${BE.x + 214} ${540 - 150 * kickUp} ${BE.x + 306} 566 Z`} fill="#ffb347" {...O} strokeWidth={2.8} /></L>}
        </g>
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={BE.lamp - 74} y={694} width={148} height={20} rx={6} fill="#c98b5c" /><rect x={BE.lamp - 60} y={714} width={120} height={FEET - 718} fill="#d99a5b" /><circle cx={BE.lamp} cy={790} r={8} fill={PAL.mustard} />
            <g transform={`rotate(${lampR} ${BE.lamp} 694)`}><ellipse cx={BE.lamp} cy={688} rx={40} ry={9} fill="#5fc4c9" /><path d={`M ${BE.lamp} 684 L ${BE.lamp} 590`} strokeWidth={11} stroke="#5fc4c9" /><path d={`M ${BE.lamp - 38} 500 L ${BE.lamp + 38} 500 L ${BE.lamp + 66} 594 L ${BE.lamp - 66} 594 Z`} fill="#fff0a8" /></g>
            {j > 0.12 && [-1, 1].map((s) => <path key={s} d={`M ${BE.lamp + s * 86} 520 q ${s * 14} 20 0 40 M ${BE.lamp + s * 106} 510 q ${s * 18} 30 0 60`} fill="none" stroke="#ff7f3f" strokeWidth={7} />)}
          </g>
        </L>
        <Bubble x={520} y={330} t="Why did I just|fall off a roof?" p={box(now, T3.why - 0.1, D3.from - 0.45)} tx={BH.x + 20} ty={BH.y - 104} size={42} />
        <Host now={now} x={BE.host} wow={u > 0} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.kick, T3.lamp, "KICK!", C_WARN], [T3.lamp, T3.why - 0.1, "THE LAMP RATTLES"]]} /></Screen>
    </>
  );
};

// ================================================================== D · MIND: tea
const MI_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.25, 1160, 470]];
const mindGate = { x: MIND.screen.x, y: MIND.screen.y, w: MIND.screen.w, h: MIND.screen.h };
const Tea: React.FC<Now> = ({ now }) => {
  const sip = now > T3.tea - 0.1 && now < T3.bpm - 0.3;
  const drop = ease(now, T3.bpm, T3.bpm + 1.8);
  return (
    <SafeShot now={now} keys={MI_KEYS} worldW={1920} shot="sd-tea">
      <MindBack>
        <rect x={-320} y={-200} width={640} height={62} rx={12} fill="#ff7f9f" /><T x={0} y={-156} t="HEART MONITOR" size={38} c="#ffffff" />
        <path d={`M -280 20 ${Array.from({ length: 5 }, (_, i) => `l 50 0 l 14 -${70} l 18 110 l 14 -40 l ${6 + 4 * i} 0`).join(" ")}`} fill="none" stroke="#7cf2c3" strokeWidth={7} strokeLinejoin="round" />
        <T x={0} y={150} t={`${drop < 0.05 ? "STEADY" : `−${Math.max(1, Math.round(4 * drop))} BEATS A MINUTE`}`} size={48} c="#ffd23f" />
      </MindBack>
      <PinkBrain mood="happy" ra={sip ? 138 : 74} la={20} rh={<g transform={sip ? "rotate(-14)" : undefined}><g {...O} strokeWidth={2.6}><path d="M -34 -34 L 34 -34 Q 34 14 0 16 Q -34 14 -34 -34 Z" fill="#ffffff" /><path d="M 32 -26 Q 56 -26 50 -8 Q 44 4 28 0" fill="none" strokeWidth={6} /><ellipse cy={-34} rx={34} ry={8} fill="#c98b3c" /><path d="M -10 -52 Q -18 -66 -8 -78 M 10 -52 Q 2 -66 12 -78" fill="none" stroke="#a7afbd" strokeWidth={5} /></g></g>} />
      <Bubble x={440} y={185} t={now < T3.cliff - 0.1 ? "Your heart rate dropped|by four beats a minute." : now < T3.welcome - 0.1 ? "I assumed we were|falling off a cliff." : "You're welcome."} p={now < T3.cliff - 0.1 ? box(now, T3.bpm - 0.1, T3.cliff - 0.45) : now < T3.welcome - 0.1 ? box(now, T3.cliff - 0.1, T3.welcome - 0.45) : box(now, T3.welcome - 0.1)} tx={480} ty={350} size={38} />
      <Host now={now} x={MIND.hostX} />
    </SafeShot>
  );
};

// ================================================================== E · EYELIDS
const EY = { s16: { x: 1400, y: 320, w: 680, h: 383 }, eth: 300, dx: 770, host: 1500 } as const;
const eyNeon = [frNeon("lids-s16", EY.s16, NEO.pink), circleProp("lids-c1", EY.dx, 190, 104, NEO.gold), circleProp("lids-c3", EY.dx, 670, 104, NEO.cyan)];
const EY_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.2, EY.s16.x - 100, 430]];
const Eyelids: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={EY_KEYS} worldW={1920} shot="sd-eyelids">
      <Room w={1920} wall="#dccfff" floor="#8fd5c8" />
      <NeonGroup props={eyNeon} />
      <Seat x={EY.eth} s={CAST_S} c="#ff8a64" />
      <Ethan x={EY.eth} y={FEET} scale={CAST_S} sitting facing={1} expression="asleep" />
      <Fl now={now} n={16} f={EY.s16} />
      <L kind="props">{[190, 430, 670].map((y) => <g key={y}><circle cx={EY.dx} cy={y} r={90} fill="#f4efff" {...O} strokeWidth={2.8} /><T x={EY.dx} y={y + 30} t="?" size={84} c="#b9a8e8" /></g>)}</L>
      {([[T3.flash, 190, 0], [T3.voices, 430, 1], [T3.geo, 670, 2]] as const).map(([t, y, k]) => (
        <Icon key={k} x={EY.dx} y={y} p={box(now, t - 0.05)}>
          <circle r={90} fill={["#ffe27a", "#ffc9d6", "#3b2f7f"][k]} />
          {k === 0 && <><path d="M 14 -62 L -34 10 L -4 10 L -16 60 L 36 -16 L 4 -16 Z" fill="#ff9f1c" /></>}
          {k === 1 && <><path d="M -40 -20 L -14 -20 L 16 -46 L 16 46 L -14 20 L -40 20 Z" fill="#ff5d7a" />{[0, 1].map((i) => <path key={i} d={`M ${32 + i * 18} ${-18 - i * 10} Q ${46 + i * 20} 0 ${32 + i * 18} ${18 + i * 10}`} fill="none" stroke="#ff5d7a" strokeWidth={8} opacity={0.4 + 0.6 * Math.abs(Math.sin(now * 5 - i))} />)}</>}
          {k === 2 && <g transform={`rotate(${now * 40})`}>{[66, 46, 26].map((r, i) => <path key={r} d={Array.from({ length: 6 }, (_, j) => `${j ? "L" : "M"} ${(r * Math.cos((j * Math.PI) / 3 + i * 0.4)).toFixed(1)} ${(r * Math.sin((j * Math.PI) / 3 + i * 0.4)).toFixed(1)}`).join(" ") + " Z"} fill={["#7cf2c3", "#ff8fa3", "#ffd23f"][i]} strokeWidth={2.4} />)}</g>}
        </Icon>
      ))}
      <Icon x={480} y={250} p={box(now, T3.name, T3.geo - 0.1)} s={0.95}><path d="M -112 -44 Q 0 -74 112 -44 Q 134 0 112 44 Q 0 74 -112 44 Q -134 0 -112 -44 Z" fill="#ffffff" strokeDasharray="14 10" /><T x={0} y={18} t="Ethan…" size={54} c="#ff5d7a" hand /></Icon>
      <Host now={now} x={EY.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T3.right, T3.flash, "THE BORDER ALSO MAKES…"], [T3.flash, T3.voices, "VIVID FLASHES", C_KEY], [T3.voices, T3.geo, "PHANTOM VOICES", C_KEY], [T3.geo, D5.from - 0.2, "SWIRLING PATTERNS", C_KEY]]} /></Screen>
  </>
);

// ================================================================== F · HARVARD 2000
const HA = { ph: { x: 560, y: 370, w: 460, h: 460 }, jr: { x: 1230, y: 390, w: 440, h: 580 }, host: 1670 } as const;
const haNeon = [frNeon("harvard-photo", HA.ph, NEO.blue), frNeon("harvard-science", HA.jr, NEO.orange)];
const HA_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.2, HA.jr.x, 470]];
const Harvard: React.FC<Now> = ({ now }) => {
  const jp = Math.max(0, Math.min(1, pop(now, T3.science - 0.1)));
  return (
    <>
      <SafeShot now={now} keys={HA_KEYS} worldW={1920} shot="sd-harvard">
        <Room w={1920} wall="#ffd8c7" floor="#a7c0f0" />
        <NeonGroup props={haNeon} />
        <Framed item={ARCHIVE.stickgold} x={HA.ph.x} y={HA.ph.y} w={HA.ph.w} h={HA.ph.h} p={1} t={(now - D5.from) / 12} label="ROBERT STICKGOLD" />
        {jp < 1 && <L kind="props"><g transform={`translate(${HA.jr.x} ${HA.jr.y})`}><rect x={-220} y={-290} width={440} height={580} rx={10} fill="#ffffff" {...O} strokeWidth={2.8} /><T x={0} y={-10} t="THE YEAR" size={54} c="#8b93a7" /><T x={0} y={100} t="2000" size={130} c="#e0484d" /></g></L>}
        {jp > 0.01 && (
          <L kind="props">
            <g transform={`translate(${HA.jr.x} ${HA.jr.y})`} opacity={jp} {...O} strokeWidth={2.8}>
              <rect x={-220} y={-290} width={440} height={580} rx={10} fill="#ffffff" /><rect x={-220} y={-290} width={440} height={120} rx={10} fill="#e0484d" />
              <T x={0} y={-208} t="SCIENCE" size={74} c="#ffffff" /><T x={0} y={-112} t="OCTOBER 2000" size={38} c={PAL.navy} />
              <rect x={-170} y={-80} width={340} height={230} rx={12} fill="#232a5c" />
              <Block n={2} x={-80} y={-10 + 10 * Math.sin(now * 1.6)} c={36} rot={0} /><Block n={0} x={60} y={30 + 10 * Math.cos(now * 1.4)} c={36} rot={90} /><Block n={5} x={-60} y={92} c={36} /><Block n={1} x={110} y={-30} c={36} />
              <path d="M -170 190 L 170 190 M -170 222 L 110 222 M -170 254 L 150 254" stroke="#c4cbe0" strokeWidth={10} />
            </g>
          </L>
        )}
        <Host now={now} x={HA.host} wow={now > T3.science} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.y2000, T3.harvard, "THE YEAR 2000"], [T3.harvard, T3.science - 0.1, "HARVARD SLEEP RESEARCHER", C_KEY], [T3.science, D6.from - 0.3, "A FAMOUS STUDY IN SCIENCE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · PLAY
const PL = { s17: { x: 1440, y: 300, w: 640, h: 360 }, v: [230, 700] as const, host: 1700 } as const;
const plNeon = [frNeon("play-s17", PL.s17, NEO.purple)];
const PL_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.2, PL.s17.x - 110, 420]];
/** one falling-block screen (own drawing): w × h at top-left x, y */
const Game: React.FC<Now & { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly seed: number }> = ({ now, x, y, w, h, seed }) => {
  const c = w / 9;
  const k = (now * 0.35 + seed * 0.31) % 1;
  return (
    <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`} overflow="hidden">
      <rect width={w} height={h} fill="#232a5c" />
      <Block n={seed + Math.floor(now * 0.35 + seed * 0.31)} x={w * 0.5} y={lerp(-c, h - c * 3.6, k)} c={c} rot={k > 0.5 ? 90 : 0} />
      <Block n={3} x={c * 2} y={h - c} c={c} /><Block n={1} x={c * 4.5} y={h - c} c={c} /><Block n={6} x={c * 7} y={h - c} c={c} /><Block n={0} x={c * 3} y={h - c * 2.5} c={c} />
    </svg>
  );
};
const Play: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={PL_KEYS} worldW={1920} shot="sd-play">
      <Room w={1920} wall="#bfeef2" floor="#ffc27a" />
      <NeonGroup props={plNeon} />
      {PL.v.map((x, i) => (
        <g key={x}>
          <Seat x={x} s={1.6} c={i ? "#5fc48a" : "#ff8a64"} />
          <Vol n={i ? 0 : 1} x={x} y={FEET} scale={1.6} sitting facing={1} blinkOffset={i * 31} expression="happy" rightArm={54} leftArm={14} />
          <L kind="props">
            <g {...O} strokeWidth={2.8}>
              <rect x={x + 120} y={700} width={200} height={22} rx={7} fill="#ffffff" /><path d={`M ${x + 300} 722 L ${x + 300} ${FEET - 4}`} strokeWidth={16} stroke="#8a5fbf" />
              <path d={`M ${x + 200} 700 L ${x + 206} 664 L ${x + 254} 664 L ${x + 260} 700 Z`} fill="#c0c7d4" /><rect x={x + 142} y={468} width={176} height={200} rx={14} fill="#f4f7ff" />
            </g>
            <Game now={now} x={x + 156} y={482} w={148} h={172} seed={i * 2 + 1} />
          </L>
        </g>
      ))}
      <Fl now={now} n={17} f={PL.s17} />
      {[0, 1, 2].map((i) => <Icon key={i} x={360 + i * 230} y={210} p={box(now, T3.days + i * 0.3)} s={0.95}><rect x={-90} y={-76} width={180} height={156} rx={16} fill="#ffffff" /><path d="M -90 -30 L -90 -60 Q -90 -76 -74 -76 L 74 -76 Q 90 -76 90 -60 L 90 -30 Z" fill={["#ff8a64", "#5fc48a", "#7a6cf0"][i]} /><T x={0} y={-40} t="DAY" size={32} c="#ffffff" /><T x={0} y={56} t={String(i + 1)} size={86} c={PAL.navy} /></Icon>)}
      <Host now={now} x={PL.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T3.team, T3.tetris, "THE TASK: PLAY A VIDEO GAME"], [T3.tetris, T3.days, "TETRIS, FOR HOURS", C_KEY], [T3.days, D7.from - 0.2, "OVER THREE DAYS"]]} /></Screen>
  </>
);

// ================================================================== H · EDGE
const ED = { x: 620, s18: { x: 1560, y: 280, w: 520, h: 293 }, r: 1140, host: 1600, cl: { x: 560, y: 275 } } as const;
const edNeon = [frNeon("edge-s18", ED.s18, NEO.blue)];
const EH = lyingHead(ED.x, FLOOR);
const ED_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.2, ED.s18.x - 160, 420]];
const WAKES = [T3.again + 0.1, T3.again + 0.95, T3.again + 1.8] as const;
const Edge: React.FC<Now> = ({ now }) => {
  const up = WAKES.some((w) => now > w && now < w + 0.5) || (now > T3.asked && now < T3.sixty - 0.3);
  const fallK = (i: number) => (now * 0.32 + i * 0.27) % 1;
  return (
    <>
      <SafeShot now={now} keys={ED_KEYS} worldW={1920} shot="sd-edge">
        <Room w={1920} wall="#d0dcff" floor="#f0b2a0" />
        <NeonGroup props={edNeon} />
        <Bed x={ED.x} c="#7d6bb0" />
        <Lying x={ED.x} floor={FLOOR}>{(p) => <Vol n={1} {...p} expression={up ? "shock" : "asleep"} />}</Lying>
        <Quilt now={now} x={ED.x} c="#5fc4c9" c2="#94dde0" />
        <Researcher x={ED.r} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={up ? 62 : 20} />
        <Fl now={now} n={18} f={ED.s18} />
        {WAKES.map((w, i) => <Icon key={w} x={300 + i * 220} y={250} p={box(now, w, T3.asked - 0.2)}><circle r={76} fill={["#ffe27a", "#ffb596", "#ff8fa3"][i]} /><T x={0} y={-2} t="WAKE" size={36} c={PAL.navy} /><T x={0} y={42} t={`× ${i + 1}`} size={40} c={PAL.navy} /></Icon>)}
        <Bubble x={690} y={240} t="What was going|through your mind?" p={box(now, T3.asked, T3.askEnd + 0.15)} tx={ED.r - 124} ty={322} size={42} />
        <Cloud x={ED.cl.x} y={ED.cl.y} w={760} h={330} p={box(now, T3.sixty + 0.2)} from={{ x: EH.x, y: EH.y - 100 }}>
          {[0, 1, 2, 3, 4].map((i) => { const k = fallK(i); const hh = [70, 96, 104, 96, 70][i]; return <Block key={i} n={[2, 0, 5, 1, 3][i]} x={ED.cl.x - 220 + i * 110} y={ED.cl.y + lerp(-hh, hh, k)} c={30} rot={Math.floor(now * 0.8 + i) * 90} o={clamp01(Math.min(k, 1 - k) * 7)} />; })}
        </Cloud>
        <Host now={now} x={ED.host} wow={now > T3.sixty} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.drift, T3.again, "NIGHT: THE PLAYERS DRIFT OFF"], [T3.again, T3.asked, "WOKEN AT THE EDGE OF SLEEP", C_KEY], [T3.sixty, T3.falling - 0.1, "OVER 60% SAW IT", C_GOOD, undefined, 50], [T3.falling, T3.fasc, "FALLING, ROTATING PIECES", C_KEY], [T3.effect - 0.6, D8.from - 0.2, "THE TETRIS EFFECT", "#ff9f45", undefined, 50]]} /></Screen>
    </>
  );
};

// ================================================================== I · AMNESIA
const AM = { s19: { x: 1532, y: 300, w: 600, h: 338 }, host: 1640, s: 1.25, x: (i: number) => 185 + i * 205 } as const;
const amNeon = [frNeon("amnesia-s19", AM.s19, NEO.pink)];
const AM_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.65, 1.0, 960, 540], [D9.from, 1.2, AM.s19.x - 140, 420]];
const SAW = [0, 2, 4] as const;
const Amnesia: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={AM_KEYS} worldW={1920} shot="sd-amnesia">
      <Room w={1920} wall="#fff0a8" floor="#93cfae" />
      <NeonGroup props={amNeon} />
      <Fl now={now} n={19} f={AM.s19} />
      {[0, 1, 2, 3, 4].map((i) => { const p = pop(now, D8.from + 0.3 + i * 0.26); return p > 0.01 ? <Vol key={i} n={[3, 1, 4, 0, 2][i]} x={AM.x(i)} y={FEET} scale={AM.s * Math.min(1.03, p)} facing={1} blinkOffset={i * 17} expression={now > T3.yet && now < T3.noidea ? "asleep" : now > T3.noidea ? "worried" : "neutral"} /> : null; })}
      <Icon x={590} y={250} p={box(now, T3.hippo + 0.3, T3.recall - 0.1)} s={1.25}>
        <path d="M -118 20 Q -140 -66 -50 -90 Q 40 -116 104 -62 Q 142 -14 104 30 Q 70 56 30 50 L 24 84 L -4 84 L -8 52 Q -100 66 -118 20 Z" fill="#ffc0d3" />
        <path d="M -44 6 Q -40 -34 4 -34 Q 48 -30 46 4 Q 40 26 20 20 Q 26 -6 2 -8 Q -20 -8 -22 14 Q -30 26 -44 6 Z" fill="#ff6b6b" strokeDasharray="10 7" />
      </Icon>
      <Bubble x={400} y={235} t="Played before?" p={box(now, T3.recall - 0.05, T3.yet - 0.2)} tx={AM.x(1) + 10} ty={410} size={44} fill="#dff1ff" /><Bubble x={850} y={300} t="Never." p={box(now, T3.before - 0.2, T3.yet - 0.2)} tx={AM.x(3) + 10} ty={410} size={48} />
      {SAW.map((i, k) => (
        <Cloud key={i} x={AM.x(i) + 6} y={255} w={204} h={196} p={box(now, T3.three + k * 0.3)} from={{ x: AM.x(i), y: 414 }}>
          <Block n={[2, 5, 0][k]} x={AM.x(i) - 20} y={234 + 10 * Math.sin(now * 2 + k)} c={25} rot={Math.floor(now * 0.9 + k) * 90} /><Block n={[1, 3, 6][k]} x={AM.x(i) + 40} y={288 + 7 * Math.cos(now * 2 + k)} c={22} />
        </Cloud>
      ))}
      <Host now={now} x={AM.host} wow={now > T3.three} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T3.mind + 0.2, T3.five, "THE MIND-BENDING PART"], [T3.five, T3.hippo - 0.1, "FIVE PEOPLE WITH SEVERE AMNESIA"], [T3.hippo, T3.nonew, "DAMAGED: THE HIPPOCAMPUS", C_WARN], [T3.nonew, T3.recall, "NO NEW CONSCIOUS MEMORIES", C_WARN], [T3.yet, T3.three, "THEN THEY DRIFT INTO LEVEL 2…"], [T3.three, T3.noidea, "3 OF 5 SAW THE SHAPES", C_GOOD, undefined, 50], [T3.noidea, D9.from - 0.2, "WITH NO IDEA WHY", C_KEY]]} /></Screen>
  </>
);

// ================================================================== J · MIND: replay, sort, compress
const RE_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [T3.auto + 1.0, 1.0, 960, 540], [ACT3_END, 1.0, 960, 540]];
export const REPLAY_GATE = gr(RE_KEYS, ACT3_END, mindGate);
export const Replay: React.FC<Now> = ({ now }) => {
  const s = ease(now, T3.sort, T3.sort + 0.8);
  const c = ease(now, T3.comp, T3.comp + 0.9);
  return (
    <>
      <SafeShot now={now} keys={RE_KEYS} worldW={1920} shot="sd-replay">
        <MindBack>
          <rect x={-320} y={-200} width={640} height={62} rx={12} fill="#7a6cf0" /><T x={0} y={-156} t={now < T3.edge ? "CONSCIOUS MEMORY: OFF" : c > 0.5 ? "COMPRESSED" : s > 0.5 ? "SORTED" : "REPLAY OF THE DAY"} size={38} c="#ffffff" />
          <svg x={-310} y={-128} width={620} height={318} viewBox="-310 -159 620 318" overflow="hidden">
            {Array.from({ length: 9 }, (_, i) => {
              const n = [0, 1, 2][i % 3] + 0;
              const fx = -250 + ((i * 173) % 500);
              const fy = -200 + ((now * 120 + i * 91) % 420);
              const sx = -200 + (i % 3) * 200;
              const sy = 104 - Math.floor(i / 3) * 74;
              return <Block key={i} n={[2, 1, 5][n]} x={lerp(lerp(fx, sx, s), sx * 0.34, c)} y={lerp(lerp(fy, sy, s), sy * 0.5 - 14, c)} c={lerp(34, 19, c)} rot={(1 - s) * (Math.floor(now + i) % 4) * 90} />;
            })}
            {c > 0.5 && <rect x={-122} y={-62} width={244} height={136} rx={14} fill="none" stroke="#ffd23f" strokeWidth={7} strokeDasharray="18 10" opacity={(c - 0.5) * 2} />}
          </svg>
        </MindBack>
        <PinkBrain mood={now > T3.replay ? "happy" : "neutral"} ra={now > T3.edge ? 84 + 8 * Math.sin(now * 5) : 42} la={20} rh={now > T3.edge ? undefined : <Clipboard />} />
        <Tick x={MIND.screen.x + 292} y={MIND.screen.y - 168} p={box(now, T3.need + 0.6, T3.edge - 0.3)} s={0.6} />
        <Host now={now} x={MIND.hostX} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.sugg, T3.need, "WHAT THE STUDY SUGGESTED"], [T3.need, T3.edge - 0.1, "NO CONSCIOUS MEMORY NEEDED", C_KEY], [T3.replay, T3.sort, "REPLAY", C_GOOD, 700], [T3.sort, T3.comp, "SORT", C_GOOD, 960], [T3.comp, T3.auto, "COMPRESS", C_GOOD, 1240], [T3.auto, ACT3_END - 0.05, "BELOW YOUR AWARENESS", C_KEY]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT3_SCENES = [
  crossScene("sd-door2", DOOR2.from, DOOR2.to, { outer: Shaft2, inner: Couch, portal: SHAFT_GATE2, openAt: 0.6, flash: null }),
  mkScene("sd-couch", DOOR2.to, D1.from, Couch),
  crossScene("sd-dive-couch", D1.from, D1.to, { outer: Couch, inner: Body, portal: gateCircle(CO_KEYS, D1.from, 1920, CH0.x, CH0.y, CH0.r) }),
  mkScene("sd-body", D1.to, D2.from, Body),
  crossScene("sd-dive-fall", D2.from, D2.to, { outer: Body, inner: BedJerk, portal: gr(BO_KEYS, D2.from, BO.dr), flash: null }),
  mkScene("sd-bedjerk", D2.to, D3.from, BedJerk),
  crossScene("sd-dive-ethan3", D3.from, D3.to, { outer: BedJerk, inner: Tea, portal: gateCircle(BE_KEYS, D3.from, 1920, BH.x, BH.y, BH.r) }),
  mkScene("sd-tea", D3.to, D4.from, Tea),
  crossScene("sd-dive-monitor3", D4.from, D4.to, { outer: Tea, inner: Eyelids, portal: gr(MI_KEYS, D4.from, mindGate), flash: null }),
  mkScene("sd-eyelids", D4.to, D5.from, Eyelids),
  crossScene("sd-dive-pattern", D5.from, D5.to, { outer: Eyelids, inner: Harvard, portal: gr(EY_KEYS, D5.from, EY.s16), flash: null }),
  mkScene("sd-harvard", D5.to, D6.from, Harvard),
  crossScene("sd-dive-science", D6.from, D6.to, { outer: Harvard, inner: Play, portal: gr(HA_KEYS, D6.from, { x: HA.jr.x, y: HA.jr.y + 35, w: 340, h: 230 }), flash: null }),
  mkScene("sd-play", D6.to, D7.from, Play),
  crossScene("sd-dive-play", D7.from, D7.to, { outer: Play, inner: Edge, portal: gr(PL_KEYS, D7.from, PL.s17), flash: null }),
  mkScene("sd-edge", D7.to, D8.from, Edge),
  crossScene("sd-dive-blocks", D8.from, D8.to, { outer: Edge, inner: Amnesia, portal: gr(ED_KEYS, D8.from, ED.s18), flash: null }),
  mkScene("sd-amnesia", D8.to, D9.from, Amnesia),
  crossScene("sd-dive-replay", D9.from, D9.to, { outer: Amnesia, inner: Replay, portal: gr(AM_KEYS, D9.from, AM.s19), flash: null }),
  mkScene("sd-replay", D9.to, ACT3_END, Replay),
];

export const ACT3_SFX: SfxCue[] = [
  cue(DOOR2.from, "whoosh"), cue(T3.engine, "sparkle-twinkle", 0.4), cue(T3.l2, "ding", 0.5), cue(T3.razor + 0.3, "swipe", 0.6), cue(T3.hypna, "pop"), cue(T3.couch + 0.4, "whoosh-soft"), cue(T3.twitch, "boing", 0.5), cue(T3.curb, "knock", 0.4), cue(D1.from, "whoosh"),
  cue(T3.jerk - 0.5, "pop"), cue(T3.start, "pop-small"), cue(T3.nobody, "pop-small"), cue(T3.idea, "click"), cue(T3.muscles, "whoosh-soft"), cue(T3.heart, "heartbeat", 0.5), cue(T3.stem, "notification", 0.45), cue(T3.stem + 1.8, "swipe", 0.6), cue(T3.split + 0.4, "neuron-zap", 0.6), cue(D2.from, "whoosh"),
  cue(T3.kick + 0.3, "slam", 0.35), cue(T3.lamp, "clink", 0.45), cue(T3.why - 0.1, "pop"), cue(D3.from, "whoosh"),
  cue(T3.tea, "clink", 0.4), cue(T3.bpm - 0.1, "pop"), cue(T3.bpm + 1.8, "click"), cue(T3.cliff - 0.1, "pop"), cue(T3.welcome - 0.1, "pop"), cue(D4.from, "whoosh"),
  cue(T3.right + 0.4, "pop-small"), cue(T3.flash, "camera-shutter", 0.5), cue(T3.voices, "pop"), cue(T3.name, "whoosh-soft"), cue(T3.geo, "sparkle-twinkle", 0.4), cue(D5.from, "whoosh"),
  cue(T3.harvard, "camera-shutter", 0.5), cue(T3.stick, "marker", 0.4), cue(T3.science - 0.1, "pop"), cue(D6.from, "whoosh"),
  cue(T3.team, "click"), cue(T3.tetris, "pop"), cue(T3.tetris + 0.9, "click"), ...[0, 1, 2].map((i) => cue(T3.days + i * 0.3, "pop-small")), cue(D7.from, "whoosh"),
  cue(T3.drift, "whoosh-soft"), ...WAKES.map((w) => cue(w, "deskbell", 0.35)), cue(T3.asked, "pop"), cue(T3.sixty, "ding", 0.5), cue(T3.falling, "swipe", 0.6), cue(T3.falling + 1.2, "swipe", 0.5), cue(T3.effect - 0.6, "pop"), cue(D8.from, "whoosh"),
  ...[0, 1, 2, 3, 4].map((i) => cue(D8.from + 0.3 + i * 0.26, i % 2 ? "click" : "pop-small", 0.8)), cue(T3.same, "click"), cue(T3.hippo + 0.3, "pop"), cue(T3.nonew, "pop-small"), cue(T3.recall, "pop"), cue(T3.before - 0.2, "pop"), cue(T3.yet, "whoosh-soft"), ...[0, 1, 2].map((i) => cue(T3.three + i * 0.3, "pop", 0.8)), cue(T3.noidea, "pop-small"), cue(D9.from, "whoosh"),
  cue(T3.need + 0.6, "click"), cue(T3.edge, "pop-small"), cue(T3.replay, "swipe", 0.6), cue(T3.sort, "click"), cue(T3.comp, "squeak", 0.3), cue(T3.auto, "ding", 0.45),
];
