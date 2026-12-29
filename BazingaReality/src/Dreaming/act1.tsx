// Story 18.1 · ACT 1 = PART 1 ("In a quiet sleep laboratory…" → "…the dream you already forgot this morning.")
//  A  SLEEP LAB — the wired sleeper, Flow s1, live BRAIN/EYES/MUSCLES traces → pan: the researcher's mic (Flow s2), "What is
//     eight minus six?" → back to the bed → DIVE into his head →
//  B  EYES — two closed lids, the eyes flick L R L R on the words, the trace draws the code (Flow s3): 2 signals, 8 − 6 = 2 →
//  C  CINEMA — sci-fi film struck → Current Biology 2021, Konkoly (plain figure), 4 labs, two-way link → through the screen →
//  D  WOKE — two dreamers, two clouds: the film narrator / the car radio (Flow s4) → through the radio picture →
//  E  POWER-DOWN — TUE night | black screen (Flow s5) | WED morning → through the screen →
//  F  BEDROOM 7:00 (Flow s6), "I didn't dream at all last night." → DIVE into Ethan's head →
//  G  MIND — the Pink Brain, 2 HOURS OF DREAMS, not saved → through the monitor →
//  H  SHAFT — the seven levels: down to 1, up past 4, 5, 6, our own map, back to LEVEL 1 (Flow s7). Part 2 opens with its door.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Screen } from "./lib/actui";
import { Bed, BED_TOP, Bubble, C_GOOD, C_KEY, C_WARN, Cap, Caps, FEET, Fl, Fr, Icon, Lid, Monitor, Now, Padlock, Quilt, Room, Tick, Trace, box, fastWave, flat, frNeon, frRect, remEyes, tallGate, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, Konkoly, Lying, NameTag, O, PAL, Researcher, Sleeper, Vol, lyingHead } from "./lib/cast";
import { AlarmClock, Cloud, Glow, Sparkle, T } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { BEDROOM, BedroomBack, Clipboard, MIND, MindBack, Page, PinkBrain, SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T1 = {
  bed: at("narrow bed"), lids: at("His eyelids"), jaw: at("His jaw"), electro: at("Electrodes taped"), rem: at("rapid eye movement sleep"),
  para: at("body is paralyzed"), sealed: at("sealed off"), then: at("Then, a researcher"), mic: at("into a microphone"),
  q: at("What is eight minus six"), qEnd: endOf("What is eight minus six"), notWake: at("The man does not wake up"), mouth: at("His mouth does not move"), breath: at("His breathing stays"),
  yet: at("Yet beneath"), flick: at("suddenly flick left"), l1: at("left, right, left, right"), r1: at("right, left, right"), two: at("Two distinct signals"), two2: at("Two. Eight"), eq: at("Eight minus six is two"), eqEnd: endOf("Eight minus six is two"),
  scifi: at("science fiction thriller"), scifiEnd: endOf("science fiction thriller"), real: at("That was a real"), journal: at("journal Current Biology"), konk: at("Karen Konkoly"), team: at("international team"),
  labs: at("four independent laboratories"), us: at("United States"), fr: at("France, Germany"), de: at("Germany, and"), nl: at("Netherlands"),
  live: at("live, two-way"), asleepEnd: endOf("actively dreaming"), woke: at("When the dreamers woke"), woven: at("woven right into"), voice: at("One heard a voice"), narr: at("narrator of a movie"), math: at("Another heard math"), radio: at("car radio"), radioEnd: endOf("car radio"),
  most: at("Most of us treat sleep"), blank: at("blank black screen"), tue: at("Tuesday night"), wed: at("Wednesday morning"), wedEnd: endOf("Wednesday morning"),
  even: at("Even Ethan"), seven: at("seven in the morning"), didnt: at("I didn't dream at all"), didntEnd: endOf("at all last night"),
  clip: at("clipboard and replies"), oh: at("Oh, we dreamed"), hours: at("two solid hours"), failed: at("You just failed"), closing: at("before closing the program"), closeEnd: endOf("before closing the program"),
  brain: at("Your brain does not simply"), off: at("switch off when"), pillow: at("hits the pillow"), descends: at("Instead, it descends"), frag: at("fragile fragments"), floor: at("feet touch the floor"),
  allway: at("all the way to states"), trauma: at("edits trauma"), nobel: at("helps solve a Nobel"), talks: at("talks back to the waking"), talksEnd: endOf("talks back to the waking world"),
  map: at("The seven levels are our own map"), scale: at("not an official scale"), research: at("rests on real research"), understand: at("To understand how"), start: at("we have to start at the bottom"), one: at("at Level One"), forgot: at("already forgot this morning"), forgotEnd: endOf("already forgot this morning"),
};
/** Part 2 opens with the dive through the LEVEL 1 door. */
export const SHAFT_OUT = { from: T1.forgotEnd + 0.05, to: T1.forgotEnd + 1.15 };
export const ACT1_END = SHAFT_OUT.from;

const D1 = { from: T1.yet - 0.35, to: T1.yet + 0.85 };
const D2 = { from: T1.eqEnd, to: T1.eqEnd + 0.95 };
const D3 = { from: T1.asleepEnd - 0.1, to: T1.asleepEnd + 1.0 };
const D4 = { from: T1.radioEnd, to: T1.radioEnd + 1.0 };
const D5 = { from: T1.wedEnd - 0.1, to: T1.wedEnd + 0.95 };
const D6 = { from: T1.didntEnd - 0.1, to: T1.didntEnd + 1.0 };
const D7 = { from: T1.closeEnd - 0.05, to: T1.closeEnd + 0.95 };
const HostR: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean; readonly o?: number }> = ({ now, x, y = FEET, f = -1, wow, o = 1 }) =>
  o > 0.01 ? <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} opacity={o} /> : null;

// ================================================================== A · SLEEP LAB (3800)
const LAB = { w: 3800, bed: 900, s1: { x: 560, y: 268, w: 560, h: 315 }, mon: { x: 960, y: 104, w: 640, h: 340 }, s2: { x: 3130, y: 320, w: 660, h: 371 }, resX: 2600, deskX: 2330 } as const;
const labNeon = [frNeon("lab-s1", LAB.s1, NEO.cyan), rectProp("lab-mon", LAB.mon.x - 20, LAB.mon.y - 20, LAB.mon.w + 40, LAB.mon.h + 40, 30, NEO.purple), frNeon("lab-s2", LAB.s2, NEO.orange)];
const HEAD = lyingHead(LAB.bed, BED_TOP + 4);
const LAB_KEYS: readonly CamKey[] = [
  [0, 1.05, 940, 540], [T1.lids, 1.0, 960, 540], [T1.then - 0.2, 1.0, 960, 540], [T1.then + 1.3, 1.0, 2780, 540], [T1.qEnd + 0.5, 1.0, 2780, 540], [T1.notWake - 0.1, 1.0, 960, 540],
  [D1.from - 0.9, 1.0, 960, 540], [D1.from, 1.65, HEAD.x, HEAD.y],
];
const Lab: React.FC<Now> = ({ now }) => {
  const wave = now > T1.q ? clamp01((now - T1.q) / 1.6) : 0;
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB.w} shot="sd-lab">
        <Room w={LAB.w} wall="#cfe6ff" floor="#a9b4ee" />
        <L kind="bg"><Glow x={LAB.bed - 200} y={560} r={620} o={0.5} c="#ffffff" /><rect x={1990} y={-100} width={1950} height={FEET + 76} fill="#ffe6c4" /><rect x={1966} y={-100} width={30} height={FEET + 76} fill="#ffffff" {...O} strokeWidth={2.6} /></L>
        <NeonGroup props={labNeon} />
        <Fl now={now} n={1} f={LAB.s1} />
        <Monitor now={now} {...LAB.mon} rows={[{ t: "BRAIN", c: "#7cf2c3", f: fastWave }, { t: "EYES", c: "#ffd23f", f: remEyes }, { t: "MUSCLES", c: "#ff9fc0", f: flat }]} lw={196} />
        <Bed x={LAB.bed} />
        <Lying x={LAB.bed} floor={BED_TOP + 4}>{(p) => <Sleeper {...p} expression="asleep" />}</Lying>
        <L kind="props">
          <g {...O}>
            <path d={`M ${LAB.bed - 494} ${HEAD.y} Q ${LAB.bed - 560} ${HEAD.y - 10} ${LAB.bed - 580} ${HEAD.y + 60}`} fill="none" strokeWidth={9} />
            <path d={`M ${LAB.bed - 494} ${HEAD.y} Q ${LAB.bed - 560} ${HEAD.y - 10} ${LAB.bed - 580} ${HEAD.y + 60}`} fill="none" stroke="#8f9bff" strokeWidth={5} />
            <rect x={LAB.bed - 650} y={HEAD.y + 60} width={130} height={84} rx={12} fill="#f4f7ff" strokeWidth={2.6} />
            <rect x={LAB.bed - 660} y={HEAD.y + 144} width={150} height={16} rx={6} fill="#c0c7d4" strokeWidth={2.4} />
            <path d={`M ${LAB.bed - 585} ${HEAD.y + 160} L ${LAB.bed - 585} ${FEET - 6}`} strokeWidth={12} stroke="#8b93a7" />
            {[0, 1, 2].map((i) => <circle key={i} cx={LAB.bed - 620 + i * 34} cy={HEAD.y + 102} r={9} fill={Math.sin(now * 6 + i * 2) > 0 ? "#7ed957" : "#dfe8f5"} strokeWidth={2} />)}
          </g>
        </L>
        <Quilt now={now} x={LAB.bed} />
        <Padlock x={LAB.bed + 90} y={BED_TOP - 96} p={box(now, T1.para, T1.then + 0.2)} s={1.2} />
        <HostR now={now} x={1690} wow={now > T1.para} />
        {/* the next room */}
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={LAB.deskX - 190} y={640} width={430} height={26} rx={8} fill="#ffffff" /><rect x={LAB.deskX - 160} y={666} width={370} height={FEET - 670} fill="#ff9f6b" />
            <rect x={LAB.deskX - 90} y={622} width={90} height={20} rx={8} fill="#4a4e69" />
            <path d={`M ${LAB.deskX - 45} 624 Q ${LAB.deskX - 60} 500 ${LAB.deskX + 26} 446`} fill="none" strokeWidth={10} stroke="#4a4e69" />
            <rect x={LAB.deskX + 4} y={398} width={56} height={84} rx={26} transform={`rotate(38 ${LAB.deskX + 32} 440)`} fill="#c0c7d4" />
          </g>
        </L>
        <Researcher x={LAB.resX} y={FEET} scale={CAST_S} facing={-1} expression="neutral" />
        <Fl now={now} n={2} f={LAB.s2} />
        {wave > 0 && wave < 1 && <L kind="overlay">{[0, 1, 2].map((i) => <path key={i} d={`M ${LAB.deskX - 30 - i * 34} 380 Q ${LAB.deskX - 70 - i * 44} 430 ${LAB.deskX - 40 - i * 34} 486`} fill="none" stroke={NEO.pink} strokeWidth={8} strokeLinecap="round" opacity={clamp01(wave * 4 - i) * clamp01((1 - wave) * 4)} />)}</L>}
        <Bubble x={2305} y={150} t="What is|8 − 6 ?" p={box(now, T1.q - 0.1, T1.qEnd + 0.7)} tx={LAB.resX - 116} ty={262} size={48} />
      </SafeShot>
      <Screen>
        <Caps now={now} rows={LAB_CAPS} />
      </Screen>
    </>
  );
};
const LAB_CAPS: readonly Cap[] = [
  [T1.lids, T1.jaw, "EYES CLOSED"], [T1.jaw, T1.electro, "JAW SLACK"], [T1.electro + 0.2, T1.rem, "ELECTRODES ON HIS SCALP"], [T1.rem, T1.para, "RAPID EYE MOVEMENT SLEEP · REM", C_KEY],
  [T1.para, T1.sealed, "BODY: PARALYZED", C_WARN], [T1.sealed, T1.then, "MIND: SEALED OFF", C_WARN], [T1.mic - 0.4, T1.q, "THE NEXT ROOM"],
  [T1.notWake, T1.mouth, "HE DOES NOT WAKE UP"], [T1.mouth, T1.breath, "HIS MOUTH DOES NOT MOVE"], [T1.breath, D1.from - 0.3, "BREATHING: SLOW AND STEADY"],
];

// ================================================================== B · EYES (1920)
const EY = { x: 560, y: 470, s3: { x: 1390, y: 280, w: 640, h: 360 }, card: { x: 1040, y: 590, w: 700, h: 300 } } as const;
const eyeNeon = [frNeon("eye-s3", EY.s3, NEO.pink), rectProp("eye-card", EY.card.x - 20, EY.card.y - 20, EY.card.w + 40, EY.card.h + 40, 28, NEO.gold)];
const FLICKS = [T1.l1, T1.r1, at("left, right", T1.r1 + 0.2), at("right", T1.r1 + 0.6)] as const;
/** eye direction −1…1: left, right, left, right on the words, back to rest afterwards */
export const eyePos = (t: number) => {
  let v = 0;
  FLICKS.forEach((f, i) => { const to = i % 2 ? 1 : -1; const k = ease(t, f, f + 0.16); v = v * (1 - k) + to * k; });
  return v * (1 - ease(t, FLICKS[3] + 0.6, FLICKS[3] + 0.9));
};
const Eyes: React.FC<Now> = ({ now }) => {
  const e = eyePos(now);
  const k2 = pop(now, T1.eq);
  return (
    <>
      <SafeShot now={now} keys={[[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.12, 1200, 640]]} worldW={1920} shot="sd-eyes">
        <Room w={1920} wall="#ffdbe8" floor="#f7a8c4" />
        <L kind="bg"><Glow x={EY.x} y={EY.y} r={620} o={0.6} c="#ffffff" /></L>
        <NeonGroup props={eyeNeon} />
        <L kind="cast">
          <g {...O} strokeWidth={3.4}>
            <path d={`M ${EY.x - 366} ${EY.y - 30} Q ${EY.x - 400} ${EY.y - 400} ${EY.x + 20} ${EY.y - 396} Q ${EY.x + 420} ${EY.y - 390} ${EY.x + 362} ${EY.y - 20} Z`} fill="#1f1a1c" />
            <circle cx={EY.x} cy={EY.y + 20} r={350} fill="#ffffff" />
            <path d={`M ${EY.x - 346} ${EY.y + 6} Q ${EY.x - 350} ${EY.y - 344} ${EY.x + 30} ${EY.y - 352} Q ${EY.x + 350} ${EY.y - 330} ${EY.x + 346} ${EY.y} Q ${EY.x + 320} ${EY.y - 150} ${EY.x + 210} ${EY.y - 176} Q ${EY.x + 40} ${EY.y - 140} ${EY.x - 190} ${EY.y - 206} Q ${EY.x - 310} ${EY.y - 150} ${EY.x - 346} ${EY.y + 6} Z`} fill="#1f1a1c" />
            {[-1, 1].map((s) => {
              const cx = EY.x + s * 138;
              const cy = EY.y + 10;
              return (
                <g key={s}>
                  <Lid x={cx} y={cy} w={98} e={e} />
                  <path d={`M ${cx - 80} ${cy - 104} Q ${cx} ${cy - 132} ${cx + 80} ${cy - 104}`} fill="none" strokeWidth={13} />
                </g>
              );
            })}
            <path d={`M ${EY.x - 10} ${EY.y + 110} q -18 40 14 44`} fill="none" strokeWidth={6} />
            <path d={`M ${EY.x - 62} ${EY.y + 226} Q ${EY.x} ${EY.y + 240} ${EY.x + 62} ${EY.y + 226}`} fill="none" strokeWidth={7} />
          </g>
        </L>
        <Fl now={now} n={3} f={EY.s3} />
        <L kind="props">
          <rect {...{ x: EY.card.x, y: EY.card.y, width: EY.card.w, height: EY.card.h }} rx={20} fill="#232a5c" {...O} strokeWidth={2.8} />
          <T x={EY.card.x + 28} y={EY.card.y + 50} t={k2 > 0.01 ? "HIS ANSWER" : "EYE SENSORS"} size={32} c="#ffd23f" anchor="start" />
          {k2 <= 0.01 ? (
            <>
              <T x={EY.card.x + 28} y={EY.card.y + 118} t="R" size={34} c="#ffffff" anchor="start" /><T x={EY.card.x + 28} y={EY.card.y + 256} t="L" size={34} c="#ffffff" anchor="start" />
              <Trace now={now} x={EY.card.x + 70} y={EY.card.y + 175} w={EY.card.w - 110} a={70} c="#7cf2c3" f={(t) => eyePos(t) + 0.03 * Math.sin(t * 40)} span={7} sw={7} />
            </>
          ) : <g transform={`translate(${EY.card.x + EY.card.w / 2} ${EY.card.y + 215}) scale(${Math.min(1.06, k2)})`}><T x={0} y={0} t="8 − 6 = 2" size={128} c="#ffffff" /></g>}
        </L>
        {[0, 1].map((i) => <Icon key={i} x={EY.card.x + 300 + i * 150} y={EY.card.y + 46} p={box(now, T1.two + i * 0.45, T1.eq - 0.1)} s={0.9}><rect x={-62} y={-28} width={124} height={56} rx={16} fill="#ffd23f" /><T x={0} y={12} t={`${i + 1}: L R`} size={32} /></Icon>)}
      </SafeShot>
      <Screen>
        {FLICKS.map((f, i) => {
          const s = i % 2 ? 1 : -1;
          return <Icon key={f} x={EY.x + s * 300} y={964} p={box(now, f, i === 3 ? FLICKS[3] + 1.0 : FLICKS[i + 1] - 0.05)}><path d={`M ${-s * 70} -20 L ${s * 10} -20 L ${s * 10} -46 L ${s * 74} 0 L ${s * 10} 46 L ${s * 10} 20 L ${-s * 70} 20 Z`} fill={i % 2 ? "#ffb347" : "#6aa8ff"} /></Icon>;
        })}
      </Screen>
    </>
  );
};

// ================================================================== C · CINEMA (1920)
const CI = { scr: { x: 990, y: 375, w: 1040, h: 585 }, kx: 250, host: 1740 } as const;
const ciNeon = [frNeon("cinema-screen", CI.scr, NEO.pink)];
const LABS = [["UNITED STATES", T1.us, "#6aa8ff"], ["FRANCE", T1.fr, "#ff8fa3"], ["GERMANY", T1.de, "#ffd23f"], ["NETHERLANDS", T1.nl, "#ffa24d"]] as const;
const Cinema: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = CI.scr;
  const sci = 1 - ease(now, T1.real - 0.1, T1.real + 0.4);
  const jou = vis(now, T1.real, T1.labs - 0.2);
  const lab = vis(now, T1.labs, T1.live - 0.3);
  const two = vis(now, T1.live - 0.1);
  const kp = pop(now, T1.konk - 0.15);
  const fly = Math.sin(now * 2) * 14;
  return (
    <>
      <SafeShot now={now} keys={[[D2.to, 1.0, 960, 540], [D3.from - 0.7, 1.0, 960, 540], [D3.from, 1.12, x, 500]]} worldW={1920} shot="sd-cinema">
        <Room w={1920} wall="#c9f3e4" floor="#f2b880" />
        <NeonGroup props={ciNeon} />
        <L kind="props">
          <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
          <svg x={x - w / 2} y={y - h / 2} width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} overflow="hidden">
            <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fff8e6" />
            {sci > 0.01 && (
              <g opacity={sci}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#3b2f7f" />
                {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={((i * 373) % 1000) - 500} cy={((i * 191) % 420) - 280} r={2 + (i % 3)} fill="#ffffff" />)}
                <path d="M -90 20 L -220 300 L 220 300 L 90 20 Z" fill="#b8ff9a" opacity={0.55} />
                <g transform={`translate(0 ${fly - 60})`} {...O} strokeWidth={3}><path d="M -90 0 A 90 84 0 0 1 90 0 Z" fill="#9fe8ff" /><ellipse cy={20} rx={210} ry={50} fill="#c0c7d4" />{[-130, -50, 50, 130].map((d) => <circle key={d} cx={d} cy={24} r={14} fill="#ffd23f" />)}</g>
                <path d="M -520 240 Q -300 200 0 236 Q 300 200 520 240 L 520 300 L -520 300 Z" fill="#5fae6b" {...O} strokeWidth={3} />
              </g>
            )}
            {jou > 0.01 && (
              <g opacity={jou}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#dff1ff" />
                <g {...O} strokeWidth={3}><rect x={-330} y={-232} width={660} height={464} rx={10} fill="#ffffff" /><rect x={-330} y={-232} width={660} height={92} fill="#2ec48a" /></g>
                <T x={0} y={-168} t="CURRENT BIOLOGY" size={56} c="#ffffff" /><T x={-290} y={-86} t="2021" size={44} c={PAL.navy} anchor="start" /><T x={290} y={-86} t="PEER-REVIEWED" size={36} c="#2a8f68" anchor="end" />
                <path d="M -290 -46 L 290 -46 M -290 -14 L 240 -14" stroke="#c4cbe0" strokeWidth={9} strokeLinecap="round" />
                <g {...O} strokeWidth={3}><rect x={-290} y={22} width={580} height={170} rx={8} fill="#232a5c" /></g>
                <path d="M -270 107 L -190 107 L -170 60 L -130 154 L -90 60 L -50 154 L -26 107 L 60 107 L 80 60 L 120 154 L 160 60 L 200 154 L 222 107 L 272 107" fill="none" stroke="#7cf2c3" strokeWidth={7} strokeLinejoin="round" />
              </g>
            )}
            {lab > 0.01 && (
              <g opacity={lab}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fff1c9" />
                <T x={0} y={-216} t="4 INDEPENDENT LABS" size={52} c={PAL.navy} />
                {LABS.map(([n, t, c], i) => {
                  const p = pop(now, t);
                  return (
                    <g key={n} transform={`translate(${i % 2 ? 255 : -255} ${i < 2 ? -76 : 152}) scale(${0.86 + 0.14 * Math.min(1.05, p)})`} opacity={0.28 + 0.72 * Math.min(1, p)}>
                      <rect x={-235} y={-94} width={470} height={194} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
                      <g {...O} strokeWidth={3} transform="translate(-160 0)"><path d="M -50 50 L -50 -20 L 0 -58 L 50 -20 L 50 50 Z" fill={c} /><rect x={-14} y={10} width={28} height={40} fill="#ffffff" /><circle cy={-18} r={12} fill="#ffffff" /></g>
                      <T x={64} y={16} t={n} size={n.length > 9 ? 36 : 44} c={PAL.navy} />
                    </g>
                  );
                })}
              </g>
            )}
            {two > 0.01 && (
              <g opacity={two}>
                <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#e9ddff" />
                {[["AWAKE", -340, "#ffb347"], ["DREAMING", 340, "#8f9bff"]].map(([n, cx, c]) => <g key={String(n)} transform={`translate(${cx} 40)`}><circle r={128} fill={String(c)} {...O} strokeWidth={3} /><T x={0} y={190} t={String(n)} size={46} c={PAL.navy} /></g>)}
                <g {...O} strokeWidth={6}><circle cx={-374} cy={24} r={11} fill={INK} /><circle cx={-306} cy={24} r={11} fill={INK} /><path d="M -376 78 Q -340 104 -304 78" fill="none" /><path d="M 288 24 Q 306 40 324 24 M 356 24 Q 374 40 392 24 M 310 80 Q 340 94 370 80" fill="none" /></g>
                {[1, -1].map((s) => { const k = ((now * 0.7 + (s > 0 ? 0 : 0.5)) % 1); return <g key={s}><path d={`M ${-s * 180} ${s * -44 + 30} L ${s * 160} ${s * -44 + 30} m ${-s * 26} -22 l ${s * 26} 22 l ${-s * 26} 22`} fill="none" stroke={s > 0 ? "#ff7f3f" : "#4a5be0"} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /><circle cx={-s * 180 + s * 330 * k} cy={s * -44 + 30} r={16} fill="#ffffff" {...O} strokeWidth={3} /></g>; })}
                <T x={0} y={-190} t="LIVE · TWO WAYS" size={58} c="#7a3fd0" />
              </g>
            )}
          </svg>
        </L>
        <Tick x={x} y={y} p={box(now, T1.scifiEnd - 0.2, T1.real + 0.1)} s={2.4} />
        {kp > 0.01 && <Konkoly x={CI.kx} y={FEET} scale={CAST_S * Math.min(1.03, kp)} facing={1} expression="happy" rightArm={16} />}
        <NameTag x={CI.kx} y={152} name="KAREN KONKOLY" sub="+ HER TEAM" p={box(now, T1.konk, T1.live)} />
        <HostR now={now} x={CI.host} wow={now < T1.real} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.scifi - 0.6, T1.real, "NOT A SCI-FI THRILLER"], [T1.real + 0.3, T1.konk, "A REAL EXPERIMENT", C_GOOD], [T1.live, D3.from - 0.4, "TALKING WITH PEOPLE WHO ARE ASLEEP", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · WOKE (1920)
const WO = { s4: { x: 1240, y: 290, w: 540, h: 304 }, a: 220, b: 1720, host: 800 } as const;
const woNeon = [frNeon("woke-s4", WO.s4, NEO.purple)];
const Woke: React.FC<Now> = ({ now }) => {
  const pa = box(now, T1.woven);
  const pb = pop(now, T1.math - 0.1);
  return (
    <>
      <SafeShot now={now} keys={[[D3.to, 1.0, 960, 540], [D4.from - 0.7, 1.0, 960, 540], [D4.from, 1.3, WO.s4.x - 90, 420]]} worldW={1920} shot="sd-woke">
        <Room w={1920} wall="#ffe7b8" floor="#9fd8c6" />
        <g opacity={Math.min(1, pb)}><NeonGroup props={woNeon} /></g>
        <Vol n={0} x={WO.a} y={FEET} scale={CAST_S} facing={1} expression={now > T1.voice ? "shock" : "happy"} />
        <Vol n={1} x={WO.b} y={FEET} scale={CAST_S} facing={-1} blinkOffset={40} expression={now > T1.math ? "shock" : "neutral"} />
        <Cloud x={640} y={285} w={510} h={380} p={pa} from={{ x: WO.a + 96, y: 420 }}>
          <g {...O} strokeWidth={2.8} transform="translate(640 285)">
            <rect x={-170} y={-120} width={340} height={196} rx={10} fill="#3b2f7f" /><path d="M -170 60 Q -60 0 30 50 Q 100 10 170 44 L 170 76 L -170 76 Z" fill="#ff9f6b" /><circle cx={90} cy={-62} r={26} fill="#ffe27a" />
            <g transform="translate(-90 116)"><path d="M -44 -16 L -6 -16 L 34 -38 L 34 38 L -6 16 L -44 16 Z" fill="#ff5d7a" />{[0, 1].map((i) => <path key={i} d={`M ${54 + i * 22} ${-14 - i * 8} Q ${68 + i * 26} 0 ${54 + i * 22} ${14 + i * 8}`} fill="none" stroke="#ff5d7a" strokeWidth={7} opacity={now > T1.voice ? 0.35 + 0.65 * Math.abs(Math.sin(now * 5 - i)) : 0} />)}</g>
            <T x={112} y={131} t="“8 − 6 ?”" size={36} c={PAL.navy} o={vis(now, T1.voice)} />
          </g>
        </Cloud>
        <g opacity={clamp01(0.001 + Math.min(1, pb))}>{pb > 0.01 && <Fl now={now} n={4} f={WO.s4} />}</g>
        <Bubble x={1240} y={630} t="8 − 6 = ?" p={box(now, T1.radio - 0.4, D4.from - 0.5)} tx={1240} ty={556} size={46} fill="#ffe27a" />
        <HostR now={now} x={WO.host} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.woke, T1.woven, "WHEN THEY WOKE UP…"], [T1.woven, T1.voice, "THE QUESTIONS WERE IN THEIR DREAMS", C_KEY], [T1.voice, T1.math, "LIKE A FILM NARRATOR", undefined, 640], [T1.math, D4.from - 0.4, "THROUGH A CAR RADIO", undefined, 1240]]} /></Screen>
    </>
  );
};

// ================================================================== E · POWER-DOWN (1920)
const PW = { tv: { x: 960, y: 400, w: 860, h: 484 } } as const;
const pwNeon = [frNeon("power-tv", PW.tv, NEO.blue)];
const Power: React.FC<Now> = ({ now }) => {
  const off = ease(now, T1.blank - 0.1, T1.blank + 0.35);
  return (
    <>
      <SafeShot now={now} keys={[[D4.to, 1.0, 960, 540], [D5.from - 0.6, 1.0, 960, 540], [D5.from, 1.12, 960, 440]]} worldW={1920} shot="sd-power">
        <Room w={1920} wall="#ffd9c2" floor="#b59cf0" />
        <NeonGroup props={pwNeon} />
        <L kind="props"><g {...O} strokeWidth={2.8}><path d="M 700 660 L 660 760 M 1220 660 L 1260 760" strokeWidth={16} stroke="#4a4e69" /><rect x={420} y={756} width={1080} height={124} rx={12} fill="#c98b5c" /><path d="M 780 756 L 780 880 M 1140 756 L 1140 880" /></g></L>
        <Fl now={now} n={5} f={PW.tv} />
        <L kind="props">
          <rect x={PW.tv.x - PW.tv.w / 2} y={PW.tv.y - PW.tv.h / 2} width={PW.tv.w} height={PW.tv.h} rx={12} fill="#0f1020" opacity={off} />
          {off > 0.01 && off < 1 && <rect x={PW.tv.x - 420 * (1 - off)} y={PW.tv.y - 4} width={840 * (1 - off)} height={8} fill="#ffffff" />}
        </L>
        {[{ x: 262, t: T1.tue, a: "TUE", b: "NIGHT", c: "#5b6be0" }, { x: 1658, t: T1.wed, a: "WED", b: "7 AM", c: "#ff8a3d" }].map((q) => <Icon key={q.a} x={q.x} y={360} p={pop(now, q.t - 0.05)}><Page top={q.b} big={q.a} c={q.c} /></Icon>)}
        <HostR now={now} x={1660} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T1.most + 0.4, T1.blank, "SLEEP = A NIGHTLY POWER-DOWN?"], [T1.blank, D5.from - 0.4, "JUST A BLANK BLACK SCREEN?", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== F · BEDROOM, 7:00
const EH = { x: BEDROOM.sitX + 4, y: FEET - (318 - 70) * CAST_S, r: 44 * CAST_S };
const Bedroom: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[D5.to, 1.0, 960, 540], [D6.from - 0.7, 1.0, 960, 540], [D6.from, 1.45, EH.x, EH.y + 20]]} worldW={1920} shot="sd-bedroom">
      <BedroomBack clock={<AlarmClock x={0} y={0} t="7:00" />} />
      <Ethan x={BEDROOM.sitX} y={FEET} scale={CAST_S} sitting facing={1} expression={now < T1.didnt - 0.4 ? "asleep" : "neutral"} />
      <Fl now={now} n={6} f={BEDROOM.flow} />
      <HostR now={now} x={BEDROOM.hostX} />
      <Bubble x={690} y={170} t="I didn't dream|at all last night." p={box(now, T1.didnt - 0.1, D6.from - 0.4)} tx={EH.x + 10} ty={EH.y - 118} size={36} />
    </SafeShot>
  </>
);

// ================================================================== G · MIND
const mindGate = { x: MIND.screen.x, y: MIND.screen.y, w: MIND.screen.w, h: MIND.screen.h };
const Mind: React.FC<Now> = ({ now }) => {
  const lost = now > T1.failed + 0.2;
  const k = clamp01((now - T1.hours + 1.2) / 1.6);
  return (
    <>
      <SafeShot now={now} keys={[[D6.to, 1.0, 960, 540], [D7.from - 0.7, 1.0, 960, 540], [D7.from, 1.25, 1160, 470]]} worldW={1920} shot="sd-mind">
        <MindBack>
          <rect x={-320} y={-200} width={640} height={62} rx={12} fill={lost ? "#ff6b6b" : "#6aa8ff"} />
          <T x={0} y={-156} t={lost ? "CLOSED WITHOUT SAVING" : "LAST NIGHT'S DREAMS"} size={36} c="#ffffff" />
          {!lost ? (
            <>
              <g {...O} strokeWidth={3}><rect x={-250} y={-100} width={500} height={150} rx={12} fill="#3b2f7f" />{[-190, -70, 50, 170].map((d, i) => <rect key={d} x={d - 40} y={-76} width={92} height={102} rx={6} fill={["#ffb347", "#7cf2c3", "#ff8fa3", "#9fdcff"][i]} />)}</g>
              <rect x={-250} y={92} width={500} height={26} rx={13} fill="#4a4fa3" /><rect x={-250} y={92} width={500 * k} height={26} rx={13} fill="#ffd23f" />
              <T x={0} y={172} t={`${(2 * k).toFixed(1)} HOURS`} size={46} c="#ffffff" />
            </>
          ) : (
            <><T x={0} y={-30} t="2.0 HOURS" size={56} c="#ffffff" /><T x={0} y={50} t="FILE NOT SAVED" size={62} c="#ffd23f" /><g {...O} strokeWidth={3}><rect x={-100} y={96} width={200} height={66} rx={16} fill="#ffffff" /></g><T x={0} y={142} t="OK" size={40} /></>
          )}
        </MindBack>
        <PinkBrain mood={now < T1.oh ? "neutral" : now < T1.failed ? "happy" : "neutral"} ra={42} la={20} rh={<Clipboard />} />
        <Bubble x={440} y={185} t={now < T1.failed ? "Oh, we dreamed for|two solid hours, Ethan." : "You just failed to|save the file."} p={now < T1.failed ? box(now, T1.oh - 0.1, T1.failed - 0.35) : box(now, T1.failed, D7.from - 0.5)} tx={480} ty={350} size={38} />
        <HostR now={now} x={MIND.hostX} wow={lost} />
      </SafeShot>
    </>
  );
};

// ================================================================== H · SHAFT
const top = fl(6);
const SHAFT_KEYS: readonly CamKey[] = [
  [D7.to, 1.0, 960, camY(6)], [T1.descends - 0.1, 1.0, 960, camY(6)], [T1.frag + 0.6, 1.0, 960, camY(0)], [T1.allway, 1.0, 960, camY(0)],
  [T1.trauma + 0.1, 1.0, 960, camY(3)], [T1.nobel - 0.1, 1.0, 960, camY(3)], [T1.nobel + 0.9, 1.0, 960, camY(4)], [T1.talks - 0.5, 1.0, 960, camY(4)], [T1.talks + 0.4, 1.0, 960, camY(5)],
  [T1.understand - 0.1, 1.0, 960, camY(5)], [T1.start + 0.2, 1.0, 960, camY(0)], [SHAFT_OUT.from - 0.8, 1.0, 960, camY(0)], [SHAFT_OUT.from, 1.35, SHAFT.doorX, fl(0) - 260],
];
const FROM_BED = 1420;
export const Shaft: React.FC<Now> = ({ now }) => {
  const low = now > T1.understand;
  const level6 = now > T1.talks - 0.5 && now < T1.start + 0.4;
  const sw = ease(now, T1.off - 0.1, T1.off + 0.15) * (1 - ease(now, T1.off + 0.55, T1.off + 0.75));
  return (
    <>
      <SafeShot now={now} keys={SHAFT_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft">
        <ShaftBack now={now} open={(i) => (i === 0 ? ease(now, T1.one, T1.one + 0.5) : 0)} />
        {/* level 7: the pillow and the switch that never goes off */}
        {now < T1.allway && <>
        <Bed x={FROM_BED} top={top - 186} feet={top} narrow />
        <Lying x={FROM_BED} floor={top - 182}>{(p) => <Ethan {...p} expression={now < T1.pillow ? "neutral" : "asleep"} />}</Lying>
        <Quilt now={now} x={FROM_BED} top={top - 186} c="#ff9fb8" c2="#ffc9d6" />
        <L kind="props"><g {...O} strokeWidth={2.8} transform={`translate(1420 ${top - 520})`}><rect x={-160} y={-72} width={320} height={144} rx={24} fill="#ffffff" /><rect x={-120} y={-34} width={110} height={68} rx={34} fill={sw > 0.5 ? "#c0c7d4" : "#5fd08a"} /><circle cx={-86 + 42 * (1 - sw)} r={26} fill="#ffffff" /></g><T x={1500} y={top - 504} t={sw > 0.5 ? "OFF" : "ON"} size={50} c={sw > 0.5 ? "#8b93a7" : "#2a8f5c"} /></L>
        </>}
        <Tick x={1420} y={top - 520} p={box(now, T1.off + 0.2, T1.off + 0.6)} s={1.5} />
        {/* level 1: scraps of a script */}
        <L kind="props">{[0, 1, 2, 3, 4].map((i) => { const k = ease(now, T1.frag + 0.3 + i * 0.18, T1.frag + 1.7 + i * 0.18) * (low ? 0 : 1); return k > 0.01 ? <g key={i} transform={`translate(${958 + i * 36 + 10 * Math.sin(now * 2 + i)} ${fl(0) - 560 + 530 * k}) rotate(${i * 37 + 30 * Math.sin(now * 1.7 + i)})`} {...O} strokeWidth={2.2} opacity={1 - ease(now, T1.allway, T1.allway + 0.8)}><path d="M -24 -30 L 18 -34 L 26 26 L 4 20 L -12 32 L -26 22 Z" fill="#ffffff" /><path d="M -12 -14 L 10 -16 M -12 0 L 12 -2" stroke="#8b93a7" strokeWidth={4} /></g> : null; })}</L>
        {/* level 4: a memory's sharp edges come off */}
        <Icon x={1430} y={fl(3) - 330} p={box(now, T1.trauma - 0.3, T1.nobel + 0.1)} s={1.9}><path d="M 0 70 C -120 -6 -56 -92 0 -34 C 56 -92 120 -6 0 70 Z" fill="#ff5d7a" /><g transform="rotate(-24)"><rect x={-66} y={-18} width={132} height={40} rx={18} fill="#ffe0b8" /><rect x={-20} y={-18} width={40} height={40} fill="#ffc98f" /></g></Icon>
        {/* level 5: the puzzle and the medal */}
        <Icon x={1290} y={fl(4) - 330} p={box(now, T1.nobel + 0.3, T1.talks - 0.3)} s={1.7}><path d="M -60 -60 L -16 -60 Q -22 -90 0 -90 Q 22 -90 16 -60 L 60 -60 L 60 -16 Q 92 -22 92 0 Q 92 22 60 16 L 60 60 L -60 60 L -60 16 Q -28 22 -28 0 Q -28 -22 -60 -16 Z" fill="#7cd6ff" /></Icon>
        <Icon x={1610} y={fl(4) - 320} p={box(now, T1.nobel + 0.6, T1.talks - 0.3)} s={1.7}><path d="M -44 -96 L -8 -30 L 8 -30 L 44 -96 L 20 -96 L 0 -56 L -20 -96 Z" fill="#5b8def" /><circle cy={20} r={52} fill="#ffc72e" /><circle cy={20} r={38} fill="#ffe27a" /><path d="M 0 -6 L 8 12 L 28 14 L 13 27 L 18 46 L 0 36 L -18 46 L -13 27 L -28 14 L -8 12 Z" fill="#ffc72e" /></Icon>
        {/* level 6: asleep, and answering */}
        {level6 && <Researcher x={1110} y={fl(5)} scale={0.95} facing={1} expression="neutral" />}
        {level6 && <Sleeper wired={false} x={1470} y={fl(5)} scale={0.95} facing={-1} expression="asleep" />}
        <Bubble x={1130} y={fl(5) - 480} t="8 − 6 ?" p={box(now, T1.talks - 0.1, T1.understand)} tx={1116} ty={fl(5) - 362} size={54} /><Bubble x={1500} y={fl(5) - 500} t="2 !" p={box(now, T1.talks + 0.6, T1.understand)} tx={1476} ty={fl(5) - 362} size={60} fill="#ffe27a" />
        {low && <Ethan x={1020} y={fl(0)} scale={1.3} facing={-1} expression={now > T1.forgot ? "worried" : "happy"} />}
        <HostR now={now} x={150} y={fl(0)} f={1} />
        {level6 && <HostR now={now} x={1770} y={fl(5)} />}
        {[0, 1, 2].map((i) => <Sparkle key={i} x={1180 + i * 260} y={fl(4) - 560 + (i % 2) * 40} r={24} p={box(now, T1.nobel + 0.7 + i * 0.12, T1.talks - 0.4)} c="#ffd23f" />)}
      </SafeShot>
      <Screen>
        <Caps now={now} rows={[[T1.off, T1.descends, "IT DOES NOT SWITCH OFF"], [T1.frag, T1.allway, "FRAGILE FRAGMENTS", C_KEY], [T1.trauma, T1.nobel, "EDITS PAINFUL MEMORIES", C_KEY], [T1.nobel + 0.8, T1.talks, "HELPS SOLVE A NOBEL PUZZLE", C_KEY], [T1.talks, T1.map, "TALKS BACK TO THE WAKING WORLD", C_KEY],
          [T1.map + 0.1, T1.scale, "7 LEVELS = OUR OWN MAP", C_GOOD], [T1.scale, T1.research, "NOT AN OFFICIAL SCALE", C_WARN], [T1.research, T1.understand, "EACH ONE RESTS ON REAL RESEARCH", C_GOOD], [T1.one, SHAFT_OUT.from - 0.4, "LEVEL 1 · THE DREAM YOU FORGOT", "#ffd23f", undefined, 46]]} />
      </Screen>
    </>
  );
};
export const SHAFT_GATE1 = tallGate(SHAFT_KEYS, SHAFT_OUT.from, SHAFT.w, SHAFT.h, doorRect(0));

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, w: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, w, r.x, r.y, r.w, r.h, 12); };
export const ACT1_SCENES = [
  mkScene("sd-lab", 0, D1.from, Lab),
  crossScene("sd-dive-head", D1.from, D1.to, { outer: Lab, inner: Eyes, portal: gateCircle(LAB_KEYS, D1.from, LAB.w, HEAD.x, HEAD.y, HEAD.r) }),
  mkScene("sd-eyes", D1.to, D2.from, Eyes),
  crossScene("sd-dive-answer", D2.from, D2.to, { outer: Eyes, inner: Cinema, portal: g([[D2.from, 1.12, 1200, 640]], D2.from, 1920, { x: EY.card.x + EY.card.w / 2, y: EY.card.y + EY.card.h / 2, w: EY.card.w, h: EY.card.h }), flash: null }),
  mkScene("sd-cinema", D2.to, D3.from, Cinema),
  crossScene("sd-dive-screen", D3.from, D3.to, { outer: Cinema, inner: Woke, portal: g([[D3.from, 1.12, CI.scr.x, 500]], D3.from, 1920, CI.scr), flash: null }),
  mkScene("sd-woke", D3.to, D4.from, Woke),
  crossScene("sd-dive-radio", D4.from, D4.to, { outer: Woke, inner: Power, portal: g([[D4.from, 1.3, WO.s4.x - 90, 420]], D4.from, 1920, WO.s4), flash: null }),
  mkScene("sd-power", D4.to, D5.from, Power),
  crossScene("sd-dive-tv", D5.from, D5.to, { outer: Power, inner: Bedroom, portal: g([[D5.from, 1.12, 960, 440]], D5.from, 1920, PW.tv), flash: null }),
  mkScene("sd-bedroom", D5.to, D6.from, Bedroom),
  crossScene("sd-dive-ethan", D6.from, D6.to, { outer: Bedroom, inner: Mind, portal: gateCircle([[D6.from, 1.45, EH.x, EH.y + 20]], D6.from, 1920, EH.x, EH.y, EH.r) }),
  mkScene("sd-mind", D6.to, D7.from, Mind),
  crossScene("sd-dive-monitor", D7.from, D7.to, { outer: Mind, inner: Shaft, portal: g([[D7.from, 1.25, 1160, 470]], D7.from, 1920, mindGate), flash: null }),
  mkScene("sd-shaft", D7.to, SHAFT_OUT.from, Shaft),
];

export const ACT1_SFX: SfxCue[] = [
  cue(0.6, "aura-hum", 0.35), cue(T1.lids, "pop-small"), cue(T1.jaw, "pop-small"), cue(T1.electro + 0.2, "neuron-zap", 0.5), cue(T1.rem, "ding", 0.5), cue(T1.para, "clank", 0.4), cue(T1.sealed, "pop"),
  cue(T1.then + 0.1, "whoosh-soft"), cue(T1.mic - 0.4, "click"), cue(T1.q - 0.1, "pop"), cue(T1.qEnd + 0.55, "whoosh-soft"), cue(T1.notWake, "pop-small"), cue(T1.mouth, "pop-small"), cue(T1.breath, "pop-small"), cue(D1.from, "whoosh"),
  ...FLICKS.map((f) => cue(f, "swipe", 0.6)), cue(T1.two, "click"), cue(T1.two + 0.45, "click"), cue(T1.eq, "ding", 0.6), cue(D2.from, "whoosh"),
  cue(T1.scifi - 0.6, "pop"), cue(T1.scifiEnd - 0.2, "swipe"), cue(T1.real, "pop"), cue(T1.journal, "marker", 0.5), cue(T1.konk - 0.15, "pop"), cue(T1.labs, "whoosh-soft"), ...LABS.map(([, t]) => cue(t, "pop-small")), cue(T1.live, "notification", 0.5), cue(D3.from, "whoosh"),
  cue(T1.woke, "pop-small"), cue(T1.woven, "pop"), cue(T1.voice, "sparkle-twinkle", 0.4), cue(T1.math - 0.1, "camera-shutter", 0.5), cue(T1.radio - 0.4, "pop"), cue(D4.from, "whoosh"),
  cue(T1.most + 0.4, "pop-small"), cue(T1.blank - 0.1, "power-down"), cue(T1.tue - 0.05, "pop"), cue(T1.wed - 0.05, "pop"), cue(D5.from, "whoosh"),
  cue(T1.seven, "clock-tick", 0.6), cue(T1.didnt - 0.1, "pop"), cue(D6.from, "whoosh"), cue(T1.clip, "click"), cue(T1.oh - 0.1, "pop"), cue(T1.hours, "sparkle-twinkle", 0.4), cue(T1.failed + 0.2, "ding", 0.45), cue(D7.from, "whoosh"),
  cue(T1.off, "click"), cue(T1.off + 0.6, "click"), cue(T1.descends, "whoosh-soft"), cue(T1.frag + 0.3, "swipe", 0.7), cue(T1.allway + 0.1, "whoosh-soft"), cue(T1.trauma - 0.3, "pop"), cue(T1.nobel + 0.3, "sparkle-twinkle", 0.45), cue(T1.talks - 0.1, "pop"), cue(T1.talks + 0.5, "pop"),
  cue(T1.map + 0.1, "pop-small"), cue(T1.scale, "pop-small"), cue(T1.research, "pop-small"), cue(T1.understand + 0.2, "whoosh-soft"), cue(T1.one, "ding", 0.5),
];
