// Story 18.2 · ACT 1 = PART 1 ("You have four kitchen disasters…" → "…what IQ is, and what it is not.")
//  A  KITCHEN, 7 PM — four disasters, ten seconds; each one marked as it is named; the room splits in two → DIVE into Ethan's head →
//  B  STATIC — four alarms at the same volume (Flow s2), all of it collides in his head, he freezes → DIVE into his head →
//  C  MIND — the Pink Brain, too many tabs open → through the monitor →
//  D  CALM — her version: the tree, burner first, puddle, breaker last (Flow s3, s4), HIS / HERS → through the board →
//  E  LENS — the same lens for everyone? (Flow s5): "aren't trying", "just memorized it", both struck out → through her lens →
//  F  STAGE — the four levels, IQ, what it is | what it is not. Part 2 opens with the dive through the left board.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Cap, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, INK, Nora, O, PAL } from "./lib/cast";
import { Glow, Mug, NoSign, Sparkle, T } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { KIT, Kitchen, LV, MIND, Mind, Puddle, Towel } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T1 = {
  four: at("four kitchen disasters"), ten: at("ten seconds before"), why: at("Why does your brain"), hers: at("when hers never"),
  two: at("Two people are standing"), washer: at("The dishwasher has just"), stop: at("stopped mid"), puddle: at("a puddle of soapy"), water: at("is creeping across"), breaker: at("a breaker in the"), click: at("clicked off"),
  pot: at("a pot of pasta"), boil: at("boiling over"), room: at("Same room"), noise: at("Same noise"), facts: at("Same facts"), yet: at("Yet the two people"), notSame: at("not experiencing"), sameEnd: endOf("the same reality"),
  ethan: at("For Ethan"), wall: at("a wall of static"), alarm: at("Every alarm"), volume: at("same volume"), aWater: at("The water, the steam"), aSteam: at("the steam"), aHall: at("the dark hallway"), aWash: at("the silent dishwasher"),
  collide: at("collides in his head"), freeze: at("he freezes with"), handEnd: endOf("towel in his hand"),
  skull: at("Inside his skull"), spin: at("is spinning"), tabs: at("Too many tabs"), stove: at("Close the stove"), no: at("No, close the water"), fridge: at("Why is the fridge"), hum: endOf("fridge humming"),
  other: at("For the other person"), chaos: at("doesn't feel like chaos"), half: at("Within half a second"), sorts: at("sorts the crisis"), burner: at("turn off the burner"), burns: at("so nothing burns"), stay: at("stay out of the puddle"), check: at("check the circuit"), because: at("because the dishwasher probably"), trip: at("tripped it"),
  sameK: at("Same kitchen. Completely"), diff: at("Completely different worlds"), worldsEnd: endOf("Completely different worlds"),
  love: at("We love to assume"), lens: at("the same mental lens"), confused: at("someone is confused"), trying: at("they just aren't trying"), fast: at("solves a problem fast"), memo: at("they just memorized"), psych: at("Psychology tells"), human: at("far more human"), storyEnd: endOf("far more human, story"),
  explore: at("To explore how"), levels: at("different levels of"), shape: at("actually shape everyday"), talk: at("we have to talk about"), iq: at("IQ, and we have"), honest: at("brutally honest"), is: at("what IQ is"), isNot: at("what it is not"), end: endOf("what it is not"),
};
/** Part 2 opens with the dive through the "WHAT IT IS" board. */
export const STAGE_OUT = { from: T1.end + 0.05, to: T1.end + 1.1 };
export const ACT1_END = STAGE_OUT.from;

const D1 = { from: T1.sameEnd + 0.02, to: T1.sameEnd + 1.0 };
const D2 = { from: T1.handEnd + 0.02, to: T1.handEnd + 1.0 };
const D3 = { from: T1.hum + 0.05, to: T1.hum + 1.0 };
const D4 = { from: T1.worldsEnd, to: T1.worldsEnd + 0.95 };
const D5 = { from: T1.storyEnd, to: T1.storyEnd + 0.95 };
const HEAD_Y = FEET - 318 * CAST_S;
const HEAD_R = 44 * CAST_S;

export const HostR: React.FC<Now & { readonly x: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, f = -1, wow }) => <HostLive now={now} x={x} y={FEET} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />;
/** Ethan with the dish towel hanging from his right hand (the towel is drawn first, so his fingers close over it). */
const EthanTowel: React.FC<{ readonly x: number; readonly l: number; readonly r: number; readonly sweat?: number }> = ({ x, l, r, sweat }) => {
  const a = (r * Math.PI) / 180;
  const g = { x: x + CAST_S * (34 + Math.sin(a) * 124), y: FEET - 252 * CAST_S + Math.cos(a) * 124 * CAST_S };
  return (
    <>
      <L kind="props"><g transform={`translate(${g.x} ${g.y}) rotate(${-r * 0.4})`}><Towel /></g></L>
      <Ethan x={x} y={FEET} scale={CAST_S} facing={1} expression="shock" leftArm={l} rightArm={r} sweat={sweat} />
    </>
  );
};
/** pulsing marker round the thing being named */
export const Ring: React.FC<Now & { readonly r: { readonly x: number; readonly y: number; readonly w: number; readonly h: number }; readonly p: number }> = ({ now, r, p }) => {
  if (p <= 0.01) return null;
  const g = 8 + 5 * Math.sin(now * 7);
  return <L kind="props"><rect x={r.x - g} y={r.y - g} width={r.w + 2 * g} height={r.h + 2 * g} rx={24} fill="none" stroke="#ff2e6e" strokeWidth={9} opacity={clamp01(p)} /></L>;
};

// ================================================================== A · KITCHEN
const KIT_KEYS: readonly CamKey[] = [[0, 1.05, 960, 540], [T1.why, 1.0, 960, 540], [D1.from - 0.9, 1.0, 960, 540], [D1.from, 1.5, KIT.ethan, HEAD_Y]];
const CLOCK = { x: 880, y: 262, r: 138 } as const;
const clockNeon = [circleProp("kit-clock", CLOCK.x, CLOCK.y, CLOCK.r + 26, NEO.pink)];
const BADGES = [[945, 562], [1096, 944], [185, 290], [806, 584]] as const;
const KitchenA: React.FC<Now> = ({ now }) => {
  const clock = 1 - ease(now, T1.two - 0.35, T1.two);
  const pic = pop(now, T1.two) * (1 - ease(now, T1.yet - 0.1, T1.yet + 0.3));
  const split = ease(now, T1.yet, T1.yet + 0.5);
  const left = Math.max(0, 10 - Math.max(0, now - T1.ten));
  const arc = 2 * Math.PI * 112;
  const wob = 5 * Math.sin(now * 5);
  return (
    <>
      <SafeShot now={now} keys={KIT_KEYS} worldW={1920} shot="iq-kitchen">
        <Kitchen now={now} frame={clamp01(pic)} puddle={now < T1.two ? 1 : 0.62 + 0.38 * ease(now, T1.puddle, T1.breaker)} trip={now < T1.two || now > T1.click ? 1 : 0} />
        {split > 0.01 && (
          <L kind="bg">
            <rect x={-100} y={-100} width={1036} height={1300} fill="#ff4d4d" opacity={0.26 * split} />
            <rect x={936} y={-100} width={1100} height={1300} fill="#27c9a4" opacity={0.24 * split} />
            {Array.from({ length: 70 }, (_, i) => { const n = Math.floor(now * 9) + i * 37; return <rect key={i} x={((n * 131) % 900) - 20} y={(n * 71) % 880} width={26} height={14} fill={i % 2 ? "#ffffff" : "#7a2f6b"} opacity={0.5 * split} />; })}
          </L>
        )}
        {split > 0.01 && <L kind="props"><path d="M 950 -40 L 912 130 L 962 270 L 916 420 L 954 560 L 922 700 L 950 905" fill="none" stroke={INK} strokeWidth={18} strokeLinejoin="round" opacity={split} /><path d="M 950 -40 L 912 130 L 962 270 L 916 420 L 954 560 L 922 700 L 950 905" fill="none" stroke="#ffe27a" strokeWidth={11} strokeLinejoin="round" opacity={split} /></L>}
        {clock > 0.01 && (
          <g opacity={clock}>
            <NeonGroup props={clockNeon} />
            <L kind="props">
              <circle cx={CLOCK.x} cy={CLOCK.y} r={CLOCK.r} fill="#ffffff" {...O} strokeWidth={3} />
              <circle cx={CLOCK.x} cy={CLOCK.y} r={112} fill="none" stroke="#ffe0dc" strokeWidth={22} />
              <circle cx={CLOCK.x} cy={CLOCK.y} r={112} fill="none" stroke="#ff4d5e" strokeWidth={22} strokeDasharray={`${(arc * left) / 10} ${arc}`} transform={`rotate(-90 ${CLOCK.x} ${CLOCK.y})`} />
              <T x={CLOCK.x} y={CLOCK.y + 42} t={String(Math.ceil(left))} size={118} c={PAL.navy} />
            </L>
          </g>
        )}
        {pic > 0.01 && <Fl now={now} n={1} f={KIT.flow} p={pic} />}
        <Ring now={now} r={{ x: KIT.washer - 104, y: 668, w: 208, h: 222 }} p={vis(now, T1.washer, T1.puddle - 0.2, 0.25)} />
        <Ring now={now} r={{ x: 600, y: 896, w: 450, h: 98 }} p={vis(now, T1.puddle, T1.breaker - 0.2, 0.25)} />
        <Ring now={now} r={{ x: 126, y: 352, w: 118, h: 166 }} p={vis(now, T1.breaker, T1.pot - 0.2, 0.25)} />
        <Ring now={now} r={{ x: 990, y: 476, w: 262, h: 154 }} p={vis(now, T1.pot, T1.room - 0.2, 0.25)} />
        <EthanTowel x={KIT.ethan} l={18 + wob} r={16 - wob * 0.6} sweat={2} />
        <Nora x={KIT.nora} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={14} rightArm={14 + 3 * Math.sin(now * 1.4)} />
        {BADGES.map(([x, y], i) => <Icon key={i} x={x} y={y} p={box(now, T1.four + i * 0.22, T1.two - 0.2)}><circle r={36} fill="#ff4d5e" /><T x={0} y={17} t={String(i + 1)} size={46} c="#ffffff" /></Icon>)}
        {[[374, 176], [660, 160]].map(([x, y], i) => <Icon key={x} x={x} y={y} p={box(now, T1.why + 0.5 + i * 0.25, T1.two - 0.2)}><T x={0} y={34} t="?" size={104} c="#d8342c" /></Icon>)}
        <Tick x={1560} y={250} ok p={box(now, T1.hers + 0.35, T1.two - 0.1)} s={1.5} />
        <HostR now={now} x={KIT.host} wow={now < T1.room} />
      </SafeShot>
      <Screen><Caps now={now} rows={KIT_CAPS} /></Screen>
    </>
  );
};
const KIT_CAPS: readonly Cap[] = [
  [T1.why + 0.5, T1.hers, "BRAIN: FROZEN", C_WARN, 330], [T1.hers, T1.two, "HERS: NEVER", C_GOOD, 1372],
  [T1.two + 0.4, T1.washer, "7 IN THE EVENING", undefined, 1420],
  [T1.room, T1.noise, "SAME ROOM", undefined, 1420], [T1.noise, T1.facts, "SAME NOISE", undefined, 1420], [T1.facts, T1.yet, "SAME FACTS", undefined, 1420],
  [T1.notSame, D1.from - 0.75, "HIS REALITY", C_WARN, 400], [T1.notSame + 0.2, D1.from - 0.75, "HER REALITY", C_GOOD, 1400],
];

// ================================================================== B · STATIC
const ST = { ethan: 690, flow: { x: 1590, y: 262, w: 440, h: 248 }, host: 1600 } as const;
const stNeon = [frNeon("static-flow", ST.flow, NEO.cyan)];
const ALARMS = [["WATER", 230, 240, T1.aWater, "#5bb8f0"], ["STEAM", 230, 560, T1.aSteam, "#c9d3e6"], ["HALLWAY", 1150, 240, T1.aHall, "#8a7be0"], ["DISHWASHER", 1150, 560, T1.aWash, "#8fd6a6"]] as const;
const AlarmIcon: React.FC<{ readonly n: number; readonly c: string }> = ({ n, c }) => {
  if (n === 0) return <path d="M 0 -44 Q 40 6 29 25 Q 0 54 -29 25 Q -40 6 0 -44 Z" fill={c} />;
  if (n === 1) return <path d="M -28 38 q -22 -22 0 -40 q 22 -18 0 -40 M 0 38 q -22 -22 0 -40 q 22 -18 0 -40 M 28 38 q -22 -22 0 -40 q 22 -18 0 -40" fill="none" stroke="#7f8fb0" strokeWidth={9} />;
  if (n === 2) return <><rect x={-30} y={-44} width={60} height={88} rx={5} fill="#3b3a66" /><circle cx={16} cy={4} r={5} fill="#ffd23f" /></>;
  return <><rect x={-38} y={-42} width={76} height={84} rx={9} fill={c} /><rect x={-26} y={-18} width={52} height={48} rx={6} fill="#ffffff" /><path d="M -22 -30 L 22 -30" strokeWidth={5} /></>;
};
const StaticKeys: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.8, 1.0, 960, 540], [D2.from, 1.5, ST.ethan, HEAD_Y]];
const Static: React.FC<Now> = ({ now }) => {
  const step = Math.floor(now * 9);
  const k = ease(now, T1.collide, T1.collide + 1.1);
  const ice = ease(now, T1.freeze, T1.freeze + 0.35);
  const wob = (1 - ice) * 7 * Math.sin(now * 8);
  return (
    <>
      <SafeShot now={now} keys={StaticKeys} worldW={1920} shot="iq-static">
        <Room w={1920} wall="#ff9f92" floor="#c9b4f2" />
        <L kind="bg">{Array.from({ length: 230 }, (_, i) => { const n = (i * 7919 + step * (1 - ice > 0.5 ? 104729 : 0)) % 100003; return <rect key={i} x={(n * 53) % 1960 - 40} y={(n * 29) % 872} width={34} height={18} fill={["#ffffff", "#7a2f6b", "#ffd23f", "#4d92f0"][i % 4]} opacity={0.42} />; })}</L>
        <L kind="bg"><Glow x={ST.ethan} y={420} r={430} o={0.95} c="#fff1ea" /></L>
        <NeonGroup props={stNeon} />
        <Fl now={now} n={2} f={ST.flow} />
        <EthanTowel x={ST.ethan} l={lerp(lerp(120, 148, vis(now, T1.alarm, T1.aHall, 0.5)) + wob, 16, ice)} r={16 + wob * 0.4} sweat={ice > 0.5 ? 0 : 2} />
        {ALARMS.map(([t, x, y, hit, c], i) => {
          const p = pop(now, T1.alarm - 0.6 + i * 0.16);
          const s = Math.min(1.05, p) * (1 + 0.1 * vis(now, hit, hit + 0.7, 0.18)) * lerp(1, 0.1, k);
          if (p <= 0.01 || k > 0.97) return null;
          return (
            <L kind={k > 0.02 ? "bg" : "props"} key={t}>
              <g transform={`translate(${lerp(x, ST.ethan, k)} ${lerp(y, HEAD_Y - 20, k)}) scale(${s}) rotate(${(1 - k) * 1.6 * Math.sin(now * 23 + i) + k * 200})`} {...O} strokeWidth={3}>
                <rect x={-140} y={-130} width={280} height={260} rx={22} fill="#ffffff" />
                <g transform="translate(-72 -44)"><AlarmIcon n={i} c={c} /></g>
                <g transform="translate(62 -44)"><path d="M -46 -14 L -20 -14 L 8 -38 L 8 38 L -20 14 L -46 14 Z" fill="#ff4d5e" />{[0, 1].map((j) => <path key={j} d={`M ${24 + j * 18} ${-18 - j * 12} Q ${40 + j * 22} 0 ${24 + j * 18} ${18 + j * 12}`} fill="none" stroke="#ff4d5e" strokeWidth={7} opacity={0.4 + 0.6 * Math.abs(Math.sin(now * 9 - j))} />)}</g>
                {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-112 + j * 38} y={26} width={30} height={30} rx={5} fill={now > T1.alarm + j * 0.1 ? ["#5fd08a", "#5fd08a", "#ffd23f", "#ffd23f", "#ff4d5e", "#ff4d5e"][j] : "#e6eaf3"} strokeWidth={2.2} />)}
                <T x={0} y={104} t={t} size={t.length > 8 ? 34 : 40} c={PAL.navy} />
              </g>
            </L>
          );
        })}
        {ice > 0.01 && (
          <L kind="bg">
            <g opacity={ice} {...O} strokeWidth={3}>
              <path d={`M 520 ${FEET + 8} L 528 200 Q 540 158 600 166 L 700 150 L 800 166 Q 858 164 866 214 L 876 ${FEET + 8} Z`} fill="#9fe4ff" fillOpacity={0.45} stroke="#2f7fb5" />
              <path d="M 556 250 L 556 430 M 584 214 L 584 300 M 838 560 L 838 740 M 812 690 L 812 790" stroke="#ffffff" strokeWidth={9} />
              {[[556, 860], [640, 870], [744, 866], [836, 858]].map(([x, y], i) => <path key={x} d={`M ${x - 40} ${y + 50} L ${x} ${y - 30 - i * 6} L ${x + 38} ${y + 50} Z`} fill="#c9f1ff" stroke="#2f7fb5" />)}
            </g>
          </L>
        )}
        {[[490, 250], [905, 330], [900, 700]].map(([x, y], i) => <Sparkle key={x} x={x} y={y} r={30} p={box(now, T1.freeze + 0.2 + i * 0.15)} c="#ffffff" />)}
        <HostR now={now} x={ST.host} wow />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.wall, T1.alarm, "A WALL OF STATIC", C_WARN], [T1.alarm, T1.aWater - 0.1, "EVERY ALARM · SAME VOLUME", C_WARN], [T1.collide, T1.freeze, "ALL AT ONCE", C_WARN], [T1.freeze + 0.1, D2.from - 0.7, "FROZEN", "#c9f1ff"]]} /></Screen>
    </>
  );
};

// ================================================================== C · MIND
const mindGate: Fr = { x: 1250, y: 408, w: 760, h: 516 };
const MIND_OUT: CamKey = [D3.from, 1.25, 1200, 430];
const SHOUTS = [[T1.tabs, T1.stove, "Too many tabs open!"], [T1.stove, T1.no, "Close the stove!"], [T1.no, T1.fridge, "No, close the water!"], [T1.fridge, D3.from - 0.2, "Why is the fridge|humming?"]] as const;
const MindC: React.FC<Now> = ({ now }) => (
  <SafeShot now={now} keys={[[D2.to, 1.0, 960, 540], [D3.from - 0.7, 1.0, 960, 540], MIND_OUT]} worldW={1920} shot="iq-mind">
    <Mind now={now} spin={7 * Math.sin((now - D2.to) * (now > T1.spin ? 5.2 : 1.5))} tabs={Math.min(6, 2 + Math.floor(Math.max(0, now - T1.skull - 0.9) / 0.55))} hot={now > T1.fridge ? 5 : now > T1.no ? 1 : now > T1.stove ? 0 : -1} />
    {SHOUTS.map(([a, b, t]) => <Bubble key={t} x={420} y={t.includes("|") ? 150 : 140} t={t} p={box(now, a - 0.05, b - 0.35)} tx={455} ty={326} size={42} />)}
    <HostR now={now} x={MIND.host} wow />
  </SafeShot>
);

// ================================================================== D · CALM: her kitchen
const CA = { nora: 320, stove: 570, board: { x: 790, y: 92, w: 520, h: 500 }, flow: { x: 1590, y: 262, w: 440, h: 248 }, host: 1325, box: 1590 } as const;
const caNeon = [frNeon("calm-flow", CA.flow, NEO.gold), rectProp("calm-board", CA.board.x - 18, CA.board.y - 18, CA.board.w + 36, CA.board.h + 36, 28, NEO.green)];
const caGate: Fr = { x: CA.board.x + CA.board.w / 2, y: CA.board.y + CA.board.h / 2, w: CA.board.w, h: CA.board.h };
const CA_OUT: CamKey = [D4.from, 1.25, 1050, 420];
const STEPS = [["BURNER OFF", T1.burner, "#ff7f6e"], ["AVOID PUDDLE", T1.stay, "#5bb8f0"], ["BREAKER LAST", T1.check, "#ffd23f"]] as const;
const SCRIBBLE = "M -86 40 Q -60 -96 -8 -30 Q 40 40 -44 52 Q -110 40 -70 -30 Q -20 -110 56 -58 Q 104 0 40 50 Q -30 96 -60 10 Q -50 -60 30 -76 Q 100 -60 84 24 Q 40 100 -24 60 Q -90 -10 -10 -66 Q 60 -30 20 30";
const Calm: React.FC<Now> = ({ now }) => {
  const off = ease(now, T1.burner + 0.5, T1.burner + 1.7);
  const foam = 1 - off;
  const reach = vis(now, T1.burner - 0.4, T1.stay - 0.1, 0.5);
  const both = ease(now, T1.sameK - 0.1, T1.sameK + 0.35);
  const f = (i: number) => 9 * Math.sin(now * 5 + i * 1.7);
  const s = CA.stove;
  const fixed = now > T1.trip + 0.35;
  const tree = ease(now, T1.half, T1.sorts + 0.3);
  return (
    <>
      <SafeShot now={now} keys={[[D3.to, 1.0, 960, 540], [D4.from - 0.7, 1.0, 960, 540], CA_OUT]} worldW={1920} shot="iq-calm">
        <Room w={1920} wall="#d6f5e8" floor="#cfdff7" />
        <L kind="bg"><Glow x={CA.nora} y={420} r={460} o={0.8} c="#ffffff" /></L>
        <NeonGroup props={caNeon} />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={s - 130} y={626} width={260} height={28} rx={8} fill="#fffaf0" /><rect x={s - 120} y={654} width={240} height={FEET - 658} rx={8} fill="#8ea0bb" /><rect x={s - 90} y={720} width={180} height={120} rx={8} fill="#3f4a66" />
            {[-70, 0, 70].map((d) => <circle key={d} cx={s + d} cy={688} r={13} fill={d === -70 && off < 0.4 ? "#ff6b6b" : "#ffffff"} />)}
            <path d={`M ${s - 86} 566 L ${s - 118} 566 M ${s + 86} 566 L ${s + 118} 566`} strokeWidth={15} /><rect x={s - 86} y={538} width={172} height={88} rx={14} fill="#ff7f6e" />
            {foam > 0.01 && <g opacity={foam} transform={`translate(0 ${30 * off})`}><path d={`M ${s - 96} 548 Q ${s - 110} ${500 + f(0)} ${s - 56} ${504 + f(1)} Q ${s - 20} ${478 + f(2)} ${s + 20} ${502 + f(3)} Q ${s + 70} ${482 + f(4)} ${s + 92} 540 L ${s + 60} 556 L ${s - 50} 556 Z`} fill="#ffffff" />{[40, 84].map((d, i) => <path key={d} d={`M ${s + d} ${470 + f(i)} q -16 -26 0 -46 q 16 -22 0 -42`} fill="none" stroke="#b9c6de" strokeWidth={9} />)}</g>}
          </g>
          <g transform="translate(165 0)"><Puddle now={now} /></g>
          <g {...O} strokeWidth={2.8}>
            <rect x={CA.box - 110} y={520} width={220} height={250} rx={14} fill="#c0c7d4" /><rect x={CA.box - 92} y={538} width={184} height={214} rx={8} fill="#eef2fa" />
            {[0, 1, 2].map((r) => [0, 1].map((c) => { const bad = r === 1 && c === 1; return <g key={`${r}${c}`}><rect x={CA.box - 76 + c * 84} y={552 + r * 66} width={68} height={54} rx={8} fill={bad && !fixed ? "#ff6b6b" : "#5fd08a"} /><rect x={CA.box - 70 + c * 84 + (bad && !fixed ? 0 : 30)} y={559 + r * 66} width={26} height={40} rx={5} fill="#ffffff" /></g>; }))}
          </g>
        </L>
        <Fl now={now} n={now < T1.check - 0.05 ? 3 : 4} f={CA.flow} p={now < T1.check - 0.05 ? 1 : 0.55 + 0.45 * Math.min(1, pop(now, T1.check - 0.05))} />
        <Nora x={CA.nora} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={lerp(12, 25, reach)} leftArm={14 + 22 * vis(now, T1.sorts, T1.burner - 0.3) + 3 * Math.sin(now * 1.5)} />
        <L kind="props">
          <rect x={CA.board.x} y={CA.board.y} width={CA.board.w} height={CA.board.h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <g opacity={1 - both}>
            {/* before she sorts it: the same alarms, drifting loose on the board */}
            {[[890, 300, 0], [1055, 430, 1], [1215, 290, 2]].map(([x, y, n], i) => <g key={x} transform={`translate(${x + 14 * Math.sin(now * 1.3 + i * 2)} ${y + 16 * Math.cos(now * 1.1 + i * 1.7)}) rotate(${10 * Math.sin(now * 1.2 + i)}) scale(1.5)`} opacity={1 - ease(now, T1.half, T1.half + 0.45)} {...O} strokeWidth={2.4}><AlarmIcon n={n} c="#5bb8f0" /></g>)}
            <path d="M 940 144 L 850 144 L 850 510 L 900 510" fill="none" stroke="#2ec48a" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={510} strokeDashoffset={510 * (1 - tree)} opacity={tree > 0.01 ? 1 : 0} />
            {[260, 385].map((y, i) => { const k = clamp01(tree * 3 - 1.2 - i * 0.7); return k > 0.01 ? <path key={y} d={`M 850 ${y} L ${850 + 50 * k} ${y}`} fill="none" stroke="#2ec48a" strokeWidth={11} strokeLinecap="round" /> : null; })}
            <g {...O} strokeWidth={2.8}><rect x={940} y={110} width={220} height={68} rx={18} fill="#ff4d5e" /></g><T x={1050} y={158} t="CRISIS" size={42} c="#ffffff" />
            {STEPS.map(([t, a, c], i) => {
              const p = pop(now, T1.sorts + 0.15 + i * 0.22);
              const on = ease(now, a - 0.05, a + 0.25);
              const y = 260 + i * 125;
              return p > 0.01 ? (
                <g key={t} transform={`translate(1095 ${y}) scale(${Math.min(1.03, p) * (1 + 0.03 * vis(now, a, a + 1.2, 0.2))})`} opacity={0.45 + 0.55 * on} {...O} strokeWidth={2.8}>
                  <rect x={-195} y={-46} width={390} height={92} rx={18} fill={on > 0.5 ? c : "#eef2f7"} /><circle cx={-148} r={31} fill="#ffffff" /><T x={-148} y={15} t={String(i + 1)} size={42} c={PAL.navy} /><T x={28} y={13} t={t} size={35} c={PAL.navy} />
                </g>
              ) : null;
            })}
          </g>
          {both > 0.01 && (
            <g opacity={both}>
              <rect x={804} y={106} width={238} height={472} rx={14} fill="#ffd2ca" {...O} strokeWidth={2.6} /><rect x={1058} y={106} width={238} height={472} rx={14} fill="#cdf5e3" {...O} strokeWidth={2.6} />
              <T x={923} y={172} t="HIS" size={52} c="#c0392b" /><T x={1177} y={172} t="HERS" size={52} c="#1f7f58" />
              <g transform={`translate(923 370) rotate(${4 * Math.sin(now * 6)}) scale(1.02)`}><path d={SCRIBBLE} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" /></g>
              <path d="M 1177 250 L 1177 300 M 1110 380 L 1110 340 L 1244 340 L 1244 380 M 1177 300 L 1177 460" fill="none" stroke="#2ec48a" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              {[[1177, 250], [1110, 400], [1244, 400], [1177, 480]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={25} fill={["#ff4d5e", "#ff7f6e", "#5bb8f0", "#ffd23f"][i]} {...O} strokeWidth={2.8} />)}
            </g>
          )}
        </L>
        <NoSign x={990} y={944} r={56} p={box(now, T1.stay + 0.1, T1.sameK)} />
        <Tick x={710} y={690} ok p={box(now, T1.burner + 1.7, T1.sameK)} />
        <Tick x={1756} y={560} ok p={box(now, T1.trip + 0.4, D4.from - 0.6)} />
        <HostR now={now} x={CA.host} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.chaos, T1.half, "NO CHAOS AT ALL", C_GOOD, 400], [T1.half, T1.burner - 0.2, "HALF A SECOND", C_KEY, 400], [T1.sameK, T1.diff, "SAME KITCHEN", undefined, 400], [T1.diff, D4.from - 0.55, "DIFFERENT WORLDS", C_KEY, 400]]} /></Screen>
    </>
  );
};

// ================================================================== E · LENS
const LE = { a: 640, b: 1280, y: 620, r: 122, flow: { x: 960, y: 262, w: 480, h: 270 }, ethan: 270, nora: 1650, host: 960 } as const;
const leNeon = [frNeon("lens-flow", LE.flow, NEO.pink), circleProp("lens-a", LE.a, LE.y, LE.r + 26, NEO.orange), circleProp("lens-b", LE.b, LE.y, LE.r + 26, NEO.cyan)];
const LE_OUT: CamKey = [D5.from, 1.3, LE.b - 60, LE.y - 40];
const House: React.FC = () => <g {...O} strokeWidth={3}><rect x={-130} y={-130} width={260} height={190} fill="#bfe8ff" stroke="none" /><rect x={-130} y={50} width={260} height={90} fill="#8edb9a" stroke="none" /><circle cx={62} cy={-70} r={20} fill="#ffd23f" /><rect x={-46} y={-10} width={88} height={70} fill="#ffffff" /><path d="M -62 -8 L -2 -60 L 58 -8 Z" fill="#ff7f6e" /><rect x={-16} y={20} width={28} height={40} fill="#4d92f0" /></g>;
const Lens: React.FC = () => {
  const now = React.useContext(NowCtx);
  const conf = ease(now, T1.confused, T1.confused + 0.5) * (1 - ease(now, T1.human, T1.human + 0.5));
  const quick = ease(now, T1.fast, T1.fast + 0.4) * (1 - ease(now, T1.human, T1.human + 0.5));
  return (
    <L kind="props">
      {([[LE.a, conf, "#ffe3dc"], [LE.b, quick, "#fff6cf"]] as const).map(([x, k, c], i) => (
        <g key={x}>
          <g {...O} strokeWidth={2.8}><path d={`M ${x} ${LE.y + LE.r} L ${x} ${FEET - 20}`} strokeWidth={24} /><path d={`M ${x} ${LE.y + LE.r} L ${x} ${FEET - 20}`} stroke="#c98b5c" strokeWidth={18} /><rect x={x - 74} y={FEET - 24} width={148} height={22} rx={9} fill="#c98b5c" /></g>
          <defs><clipPath id={`iq-lens-${i}`}><circle cx={x} cy={LE.y} r={LE.r} /></clipPath></defs>
          <g clipPath={`url(#iq-lens-${i})`}>
            <g transform={`translate(${x} ${LE.y})`}><House /></g>
            <circle cx={x} cy={LE.y} r={LE.r} fill={c} opacity={k} />
            <g transform={`translate(${x} ${LE.y})`} opacity={k}>
              {i === 0 ? <g transform={`rotate(${5 * Math.sin(now * 5)}) scale(0.95)`}><path d={SCRIBBLE} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" /></g>
                : <g {...O} strokeWidth={3}><circle cy={-18} r={50} fill="#ffd23f" /><path d="M -20 40 L 20 40 M -16 56 L 16 56" strokeWidth={11} />{[-60, -30, 0, 30, 60].map((a) => <path key={a} d="M 0 -78 L 0 -96" transform={`rotate(${a} 0 -18)`} strokeWidth={6} stroke="#e09a00" />)}</g>}
            </g>
          </g>
          <circle cx={x} cy={LE.y} r={LE.r + 5} fill="none" stroke={INK} strokeWidth={17} /><circle cx={x} cy={LE.y} r={LE.r + 5} fill="none" stroke="#f4f7ff" strokeWidth={11} />
          <path d={`M ${x - 86} ${LE.y - 34} Q ${x - 66} ${LE.y - 84} ${x - 22} ${LE.y - 98}`} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
        </g>
      ))}
    </L>
  );
};
const NowCtx = React.createContext(0);
const LensE: React.FC<Now> = ({ now }) => {
  const struck = now > T1.psych + 0.3;
  const o = 1 - ease(now, T1.human - 0.1, T1.human + 0.3);
  const c = now > T1.confused && now < T1.fast;
  return (
    <>
      <SafeShot now={now} keys={[[D4.to, 1.0, 960, 540], [D5.from - 0.7, 1.0, 960, 540], LE_OUT]} worldW={1920} shot="iq-lens">
        <Room w={1920} wall="#e6daff" floor="#ffd29a" />
        <NeonGroup props={leNeon} />
        <Fl now={now} n={5} f={LE.flow} />
        <NowCtx.Provider value={now}><Lens /></NowCtx.Provider>
        <Ethan x={LE.ethan} y={FEET} scale={CAST_S} facing={1} expression={c ? "worried" : now > T1.human ? "happy" : "neutral"} leftArm={c ? 148 + 5 * Math.sin(now * 6) : 14 + 3 * Math.sin(now * 1.6)} rightArm={14} />
        <Nora x={LE.nora} y={FEET} scale={CAST_S} facing={-1} expression="happy" rightArm={now > T1.fast && now < T1.psych ? 146 : 14 + 3 * Math.sin(now * 1.4)} leftArm={14} />
        <Pill x={370} y={118} t="NOT TRYING HARD?" size={38} p={box(now, T1.trying) * o} fill={C_WARN} strike={struck} />
        <Pill x={1550} y={118} t="JUST MEMORIZED IT?" size={38} p={box(now, T1.memo) * o} fill={C_WARN} strike={struck} />
        <Icon x={960} y={540} p={box(now, T1.human)} s={0.95 + 0.06 * Math.sin(now * 6)}><path d="M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z" fill="#ff4d7a" /></Icon>
        <HostR now={now} x={LE.host} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.love + 0.4, T1.lens - 0.1, "ONE REALITY FOR EVERYONE?"], [T1.lens - 0.1, T1.confused - 0.2, "THE SAME MENTAL LENS?", C_KEY], [T1.psych + 0.4, T1.human - 0.1, "MORE COMPLICATED", C_KEY], [T1.human, D5.from - 0.55, "FAR MORE HUMAN", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · STAGE: what IQ is | is not
export const STAGE = { is: { x: 350, y: 228, w: 480, h: 250 }, not: { x: 1570, y: 228, w: 480, h: 250 }, ethan: 350, host: 1428, brain: 1665 } as const;
const stageNeon = [frNeon("stage-is", STAGE.is, NEO.green), frNeon("stage-not", STAGE.not, NEO.orange)];
export const STAGE_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [STAGE_OUT.from - 0.45, 1.0, 960, 540], [STAGE_OUT.from, 1.35, 480, 420]];
const STAIRS = [[70, LV.a, 120], [100, LV.b, 200], [130, LV.c, 280], [160, LV.d, 360]] as const;
export const Stage: React.FC<Now> = ({ now }) => {
  const iq = pop(now, T1.iq - 0.05);
  const drop = 1 - ease(now, T1.iq - 0.1, T1.iq + 0.22);
  const boards = [[STAGE.is, "WHAT IT IS", T1.is, "#d8f8e4", true], [STAGE.not, "WHAT IT IS NOT", T1.isNot, "#ffe0cc", false]] as const;
  return (
    <>
      <SafeShot now={now} keys={STAGE_KEYS} worldW={1920} shot="iq-stage">
        <Room w={1920} wall="#ffedb8" floor="#8ad3c9" />
        <L kind="bg"><Glow x={960} y={360} r={620} o={0.85} c="#ffffff" /></L>
        <NeonGroup props={stageNeon} />
        <L kind="props">
          {boards.map(([b, t, a, c, ok]) => {
            const k = ease(now, a - 0.1, a + 0.15);
            return (
              <g key={t}>
                <rect x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} rx={18} fill={k > 0.5 ? c : "#ffffff"} {...O} strokeWidth={2.8} />
                <T x={b.x} y={b.y + 40} t="?" size={150} c="#c9d0e0" o={1 - k} />
                {k > 0.01 && <g opacity={k}><T x={b.x} y={b.y - 50} t={t} size={46} c={PAL.navy} /><g transform={`translate(${b.x} ${b.y + 44}) scale(${1.2 * Math.min(1.06, pop(now, a))})`} {...O} strokeWidth={2.8}><circle r={44} fill={ok ? PAL.good : PAL.bad} /><path d={ok ? "M -20 1 L -5 17 L 22 -16" : "M -16 -16 L 16 16 M 16 -16 L -16 16"} fill="none" stroke="#ffffff" strokeWidth={9} /></g></g>}
              </g>
            );
          })}
          <g {...O} strokeWidth={3}>
            {STAIRS.map(([n, c, h], i) => {
              const k = ease(now, T1.levels + i * 0.32, T1.levels + i * 0.32 + 0.4);
              return k > 0.01 ? <g key={n}><rect x={620 + i * 150} y={FEET - h * k} width={150} height={h * k} fill={c} /><T x={695 + i * 150} y={FEET - h * k + 78} t={String(n)} size={56} c="#ffffff" o={clamp01(k * 2 - 1)} /></g> : null;
            })}
          </g>
          {iq > 0.01 && <g transform={`translate(960 ${430 - 520 * drop}) scale(${Math.min(1.05, iq)})`}><text x={0} y={0} textAnchor="middle" fontFamily="inherit" style={{ fontFamily: "Luckiest Guy" }} fontSize={290} fill="#ff4d7a" stroke={INK} strokeWidth={7} paintOrder="stroke" strokeLinejoin="round">IQ</text></g>}
        </L>
        {STAIRS.map(([n, , h], i) => (
          <Icon key={n} x={695 + i * 150} y={FEET - h - 62} p={box(now, T1.shape + i * 0.28, T1.talk - 0.1)}>
            {i === 0 && <><rect x={-34} y={-42} width={68} height={86} rx={6} fill="#ffffff" /><path d="M -20 -22 L 20 -22 M -20 -4 L 20 -4 M -20 14 L 8 14" stroke="#8b93a7" strokeWidth={6} /></>}
            {i === 1 && <Mug x={-6} y={8} s={1.1} />}
            {i === 2 && <path d="M -40 -40 L -10 -40 Q -14 -60 0 -60 Q 14 -60 10 -40 L 40 -40 L 40 -10 Q 60 -14 60 0 Q 60 14 40 10 L 40 40 L -40 40 Z" fill="#7cd6ff" />}
            {i === 3 && <><circle cy={-12} r={36} fill="#ffd23f" /><path d="M -14 32 L 14 32 M -11 45 L 11 45" strokeWidth={9} /></>}
          </Icon>
        ))}
        <Ethan x={STAGE.ethan} y={FEET} scale={1.25} facing={1} expression={now > T1.is ? "happy" : "neutral"} rightArm={now > T1.levels && now < T1.talk ? 62 + 4 * Math.sin(now * 3) : 14} leftArm={now > T1.is ? 150 : 14} />
        <Brain x={STAGE.brain} y={FEET} scale={1.05} mood={now > T1.honest && now < T1.is ? "worried" : "happy"} leftArm={22} rightArm={now > T1.iq ? 128 + 8 * Math.sin(now * 5) : 24} />
        <HostR now={now} x={STAGE.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.levels, T1.shape, "FOUR LEVELS"], [T1.shape, T1.talk - 0.1, "FOUR EVERYDAY LIVES", C_KEY], [T1.honest - 0.1, T1.is - 0.1, "BRUTALLY HONEST", C_WARN]]} /></Screen>
    </>
  );
};
/** the board the next part dives through (centre + size) */
export const STAGE_GATE: Fr = STAGE.is;

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT1_SCENES = [
  mkScene("iq-kitchen", 0, D1.from, KitchenA),
  crossScene("iq-dive-ethan", D1.from, D1.to, { outer: KitchenA, inner: Static, portal: gateCircle(KIT_KEYS, D1.from, 1920, KIT.ethan, HEAD_Y, HEAD_R) }),
  mkScene("iq-static", D1.to, D2.from, Static),
  crossScene("iq-dive-skull", D2.from, D2.to, { outer: Static, inner: MindC, portal: gateCircle(StaticKeys, D2.from, 1920, ST.ethan, HEAD_Y, HEAD_R) }),
  mkScene("iq-mind", D2.to, D3.from, MindC),
  crossScene("iq-dive-monitor", D3.from, D3.to, { outer: MindC, inner: Calm, portal: g([MIND_OUT], D3.from, mindGate), flash: null }),
  mkScene("iq-calm", D3.to, D4.from, Calm),
  crossScene("iq-dive-board", D4.from, D4.to, { outer: Calm, inner: LensE, portal: g([CA_OUT], D4.from, caGate), flash: null }),
  mkScene("iq-lens", D4.to, D5.from, LensE),
  crossScene("iq-dive-lens", D5.from, D5.to, { outer: LensE, inner: Stage, portal: gateCircle([LE_OUT], D5.from, 1920, LE.b, LE.y, LE.r) }),
  mkScene("iq-stage", D5.to, STAGE_OUT.from, Stage),
];

export const ACT1_SFX: SfxCue[] = [
  ...BADGES.map((_, i) => cue(T1.four + i * 0.22, "pop-small")), cue(T1.ten, "clock-tick", 0.6), cue(T1.ten + 1, "clock-tick", 0.5), cue(T1.why + 0.5, "pop"), cue(T1.hers + 0.35, "ding", 0.5),
  cue(T1.two, "camera-shutter", 0.5), cue(T1.stop, "click"), cue(T1.puddle, "drip", 0.6), cue(T1.water, "drip", 0.5), cue(T1.click, "click"), cue(T1.pot, "pop"), cue(T1.boil, "splash", 0.4),
  cue(T1.room, "pop-small"), cue(T1.noise, "pop-small"), cue(T1.facts, "pop-small"), cue(T1.yet, "neuron-zap", 0.5), cue(T1.notSame, "pop"), cue(D1.from, "whoosh"),
  cue(T1.wall, "neuron-zap", 0.5), ...ALARMS.map((_, i) => cue(T1.alarm - 0.6 + i * 0.16, "pop-small")), cue(T1.volume, "notification", 0.5), ...ALARMS.map(([, , , h]) => cue(h, "click")), cue(T1.collide, "whoosh-soft"), cue(T1.freeze, "sparkle-twinkle", 0.5), cue(D2.from, "whoosh"),
  cue(T1.skull + 0.9, "click"), cue(T1.spin, "squeak", 0.4), cue(T1.tabs, "pop"), cue(T1.stove, "pop"), cue(T1.no, "pop"), cue(T1.fridge, "pop"), cue(D3.from, "whoosh"),
  cue(T1.chaos, "pop-small"), cue(T1.half, "marker", 0.5), ...STEPS.map((_, i) => cue(T1.sorts + 0.15 + i * 0.22, "pop-small")), cue(T1.burner + 0.5, "click"), cue(T1.burner + 1.7, "ding", 0.45), cue(T1.stay + 0.1, "pop"), cue(T1.check, "camera-shutter", 0.45), cue(T1.trip + 0.35, "click"), cue(T1.sameK, "swipe", 0.6), cue(T1.diff, "pop-small"), cue(D4.from, "whoosh"),
  cue(T1.love + 0.4, "pop-small"), cue(T1.lens, "clink", 0.4), cue(T1.confused, "swipe", 0.6), cue(T1.trying, "pop"), cue(T1.fast, "sparkle-twinkle", 0.4), cue(T1.memo, "pop"), cue(T1.psych + 0.3, "marker", 0.6), cue(T1.human, "heartbeat", 0.5), cue(D5.from, "whoosh"),
  ...STAIRS.map((_, i) => cue(T1.levels + i * 0.32, "pop-small")), ...STAIRS.map((_, i) => cue(T1.shape + i * 0.28, "click")), cue(T1.iq + 0.1, "slam", 0.35), cue(T1.honest, "pop-small"), cue(T1.is, "ding", 0.5), cue(T1.isNot, "pop"),
];
