// Story 18.1 · ACT 6 = PART 6 (dive through the "time spent in REM sleep" card → "…mildly funny story by Friday.")
//  A  SCAN 2011 — emotional pictures in the scanner (Flow s27), again twelve hours later →
//  B  TWO GROUPS — awake / asleep in the lab (Flow s28) → C  RESULTS — amygdala bars, the prefrontal link →
//  D  CALM SLEEPERS — least stress activity in REM = biggest relief → E  THE TANK — norepinephrine, Level 1 and Level 4 →
//  F  SANCTUARY — the sting comes off the memory (Flow s29) → G  OVERNIGHT THERAPY — still being tested →
//  H  LOOP — trauma, the repeating nightmare (Flow s30) → I  MEDICATION — helped some, not all →
//  J  MOM — Ethan and his boss (Flow s31) → K  THE THERAPIST — the Pink Brain rewrites the file. Part 7 opens with its dive.
// Bars, traces and people are pictures of the direction of the result, never numbers ("picture only" on screen).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, WALKER_GATE, Walker } from "./act5";
import { Screen } from "./lib/actui";
import { Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Quilt, Room, Tick, Trace, box, fastWave, frNeon, frRect, slowWave } from "./lib/base";
import { Stamp, cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, Lying, O, PAL, Researcher, Vol, lyingHead } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { BrainSide, clamp01, ease, lerp } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { Clipboard, MIND, MindBack, PinkBrain, brainHand } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT5_END;
const NE = at("Remember that missing", A);
export const T6 = {
  y2011: at("In a 2011 study", A), curr: at("Current Biology", A), helm: at("Walker and Els", A), pics: at("a series of emotionally", A), mri: at("in an MRI machine", A), twelve: at("Twelve hours later", A), again: at("viewed the same images", A), againEnd: endOf("the same images again", A),
  half: at("Half of them had stayed", A), other: at("the other half had slept", A), striking: at("The results were striking", A), strEnd: endOf("The results were striking", A),
  stayed: at("The people who stayed awake", A), amy: at("emotional reactivity in their", A), slept: at("The people who slept however", A), drop: at("a clear drop in", A), link: at("paired with a stronger", A), linkEnd: endOf("connection to their prefrontal cortex", A),
  even: at("Even more revealing", A), relief: at("the biggest emotional relief", A), lowest: at("the lowest levels of stress", A), lowEnd: endOf("activity during REM sleep", A),
  ne: NE, neword: at("norepinephrine", NE), very: at("The very same chemical", NE), forget: at("forget your dreams", NE), secret: at("the secret ingredient", NE), one: at("REM sleep is the one", NE), drops: at("drops to almost nothing", NE), dropEnd: endOf("drops to almost nothing", NE),
  idea: at("Walker's idea is", A), pull: at("your brain can pull", A), pain: at("painful", A), emb: at("embarrassing", A), fright: at("or frightening memories", A), panic: at("without triggering a full", A), bit: at("Bit by bit", A), sting: at("emotional sting away", A), keep: at("You keep the lesson", A), wound: at("without having to relive", A), woundEnd: endOf("relive the wound", A),
  calls: at("Walker calls this", A), over: at("overnight therapy", A), tested: at("The idea is still being", A), trauma: at("why severe trauma", A), exhEnd: endOf("so stubborn and exhausting", A),
  ptsd: at("In people experiencing", A), high: at("can stay unusually high", A), never: at("If the stress chemical", A), fails: at("fails to strip", A), jolts: at("and jolts the sleeper", A), next: at("only to try again", A), loopEnd: endOf("in a repeating nightmare loop", A),
  reason: at("It is one reason", A), meds: at("tested medications that", A), block: at("block some of", A), some: at("and for some patients", A), notall: at("though not all", A), eased: at("the nightmares eased", A), easedEnd: endOf("the nightmares eased", A),
  ceil: at("Ethan lies awake", A), dinner: at("after an awkward dinner", A), mom: at("called his boss", A), never2: at("I'm never going to recover", A), country: at("I have to move to", A), countryEnd: endOf("move to another country", A),
  pats: at("His Pink Brain pats", A), just: at("Just go to sleep", A), ninety: at("Give me ninety minutes", A), down: at("and I'll downgrade it", A), life: at("life ruining catastrophe", A), mild: at("mildly funny story", A), end: endOf("mildly funny story by Friday", A),
};
export const ACT6_END = T6.end + 0.12;
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT5_END, to: ACT5_END + 1.0 };
const D1 = D(T6.againEnd);
const D2 = D(T6.strEnd, 0.85);
const D3 = D(T6.linkEnd);
const D4 = D(T6.lowEnd);
const D5 = D(T6.dropEnd);
const D6 = D(T6.woundEnd);
const D7 = D(T6.exhEnd);
const D8 = D(T6.loopEnd);
const D9 = D(T6.easedEnd);
const D10 = D(T6.countryEnd, 0.9);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} />;
const pn = (id: string, r: { x: number; y: number; w: number; h: number }, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);

// ================================================================== A · SCAN
const SC = { v: 240, bd: { x: 710, y: 380, w: 470, h: 470 }, fl: { x: 1400, y: 320, w: 700, h: 394 }, host: 1690 } as const;
const scNeon = [frNeon("scan-s27", SC.fl, NEO.cyan), pn("scan-board", SC.bd, NEO.gold)];
const SC_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, 540], [D1.from - 0.65, 1.0, 960, 540], [D1.from, 1.18, SC.bd.x + 60, 440]];
/** four plain "emotional" pictures, centre origin, about 330 × 230 */
const Emo: React.FC<{ readonly i: number }> = ({ i }) => (
  <g {...O} strokeWidth={3}>
    <rect x={-175} y={-125} width={350} height={250} rx={14} fill={["#4b5fc9", "#ffd08a", "#c7e8d4", "#ffb8c4"][i % 4]} />
    {i % 4 === 0 && <><path d="M -110 -30 Q -120 -84 -56 -84 Q -20 -118 30 -88 Q 96 -96 100 -42 Q 104 -14 60 -14 L -76 -14 Q -108 -12 -110 -30 Z" fill="#c9d3ee" /><path d="M 8 -14 L -30 44 L 2 44 L -20 104 L 52 26 L 16 26 L 38 -14 Z" fill="#ffd23f" /></>}
    {i % 4 === 1 && <><path d="M -120 76 Q -60 20 0 76 Q 60 126 112 66 Q 130 20 76 -10 Q 20 -40 58 -78" fill="none" strokeWidth={36} /><path d="M -120 76 Q -60 20 0 76 Q 60 126 112 66 Q 130 20 76 -10 Q 20 -40 58 -78" fill="none" stroke="#4fae6a" strokeWidth={29} /><ellipse cx={66} cy={-82} rx={36} ry={25} fill="#4fae6a" /><circle cx={78} cy={-90} r={6} fill="#2b2b3a" /><path d="M 100 -80 l 26 -4 l 12 -10 m -12 10 l 12 8" fill="none" stroke="#e0364f" strokeWidth={5} /></>}
    {i % 4 === 2 && <><path d="M -120 100 L -120 -30 L -60 -84 L 0 -30 L 0 100 Z" fill="#c98b5c" /><path d="M 26 100 Q 20 20 60 -26 Q 58 14 84 -4 Q 76 -52 104 -88 Q 106 -30 134 10 Q 152 60 120 100 Z" fill="#ff7f3f" /><path d="M 56 100 Q 54 54 80 30 Q 96 60 104 44 Q 118 76 98 100 Z" fill="#ffd23f" /></>}
    {i % 4 === 3 && <><circle r={84} fill="#ffffff" /><path d="M -56 -38 L -16 -18 M 56 -38 L 16 -18" strokeWidth={10} /><circle cx={-30} cy={-4} r={9} fill="#2b2b3a" /><circle cx={30} cy={-4} r={9} fill="#2b2b3a" /><path d="M -38 48 Q 0 8 38 48 Z" fill="#c9343f" /></>}
  </g>
);
const Scan: React.FC<Now> = ({ now }) => {
  const { x, y } = SC.bd;
  const show = now > T6.pics - 0.15;
  const i = now > T6.again ? Math.floor((now - T6.again) / 0.9) : Math.floor((now - T6.pics) / 1.15);
  const wait = now > T6.twelve - 0.1 && now < T6.again;
  return (
    <>
      <SafeShot now={now} keys={SC_KEYS} worldW={1920} shot="sd-scan">
        <Room w={1920} wall="#cfeedd" floor="#c3a7ea" />
        <NeonGroup props={scNeon} />
        <L kind="props">
          <Panel {...SC.bd} />
          <g transform={`translate(${x} ${y})`}>
            {!show && <><T x={0} y={-10} t="2011" size={150} c={PAL.navy} />{now > T6.curr - 0.1 && <T x={0} y={76} t="CURRENT BIOLOGY" size={42} c="#2f8f5b" />}</>}
            {show && !wait && <g transform="translate(0 -46)"><Emo i={Math.max(0, i)} /></g>}
            {wait && <g transform="translate(0 -46)" {...O} strokeWidth={3}><circle r={118} fill="#fff6d8" />{Array.from({ length: 12 }, (_, k) => <path key={k} d="M 0 -102 L 0 -88" transform={`rotate(${k * 30})`} strokeWidth={5} />)}<path d="M 0 0 L 0 -78" transform={`rotate(${(now - T6.twelve) * 900})`} strokeWidth={7} /><path d="M 0 0 L 0 -52" transform={`rotate(${(now - T6.twelve) * 200})`} strokeWidth={9} /><circle r={9} fill={PAL.ink} /></g>}
            {show && <T x={0} y={170} t={wait ? "12 HOURS LATER" : now > T6.again ? "SAME PICTURES" : "UPSETTING PICTURES"} size={wait ? 46 : 38} c={PAL.navy} />}
          </g>
        </L>
        <Fl now={now} n={27} f={SC.fl} />
        <Vol n={0} x={SC.v} y={FEET} scale={CAST_S} facing={1} expression={show && !wait ? "shock" : "neutral"} />
        <Host now={now} x={SC.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.y2011, T6.helm - 0.1, "THE 2011 STUDY"], [T6.helm, T6.pics, "WALKER + VAN DER HELM", C_KEY], [T6.pics, T6.mri - 0.1, "EMOTIONAL PICTURES…"], [T6.mri, T6.twelve - 0.1, "…INSIDE AN MRI SCANNER", C_KEY], [T6.again, D1.from - 0.2, "AND THEY LOOKED AGAIN"]]} /></Screen>
    </>
  );
};

// ================================================================== B · TWO GROUPS
const TG = { fl: { x: 1340, y: 330, w: 700, h: 394 }, host: 1730 } as const;
const tgNeon = [frNeon("groups-s28", TG.fl, NEO.purple)];
const TG_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.18, TG.fl.x - 100, 440]];
const Groups: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={TG_KEYS} worldW={1920} shot="sd-groups">
      <Room w={1920} wall="#ffe2b0" floor="#9cc6ef" />
      <NeonGroup props={tgNeon} />
      <Vol n={1} x={230} y={FEET} scale={CAST_S} facing={1} expression={now > T6.striking ? "shock" : "neutral"} />
      <Vol n={2} x={530} y={FEET} scale={CAST_S} facing={1} blinkOffset={31} expression={now > T6.striking ? "shock" : "neutral"} />
      <Icon x={380} y={116} p={box(now, T6.half + 0.2)}><rect x={-260} y={-52} width={520} height={104} rx={22} fill="#ffd23f" /><T x={0} y={17} t="STAYED AWAKE" size={56} c={PAL.navy} /></Icon>
      <Fl now={now} n={28} f={TG.fl} />
      <Icon x={1190} y={690} p={box(now, T6.other)}><rect x={-290} y={-52} width={580} height={104} rx={22} fill="#7a6cf0" /><T x={0} y={17} t="SLEPT IN THE LAB" size={56} c="#ffffff" /></Icon>
      <Host now={now} x={TG.host} wow={now > T6.striking} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T6.half, T6.other - 0.1, "HALF OF THEM…"], [T6.other, T6.striking - 0.1, "…AND THE OTHER HALF"], [T6.striking, D2.from - 0.15, "THE RESULTS WERE STRIKING", C_KEY]]} /></Screen>
  </>
);

// ================================================================== C · RESULTS
const RS = { v: 190, bd: { x: 770, y: 400, w: 800, h: 580 }, br: { x: 1490, y: 330 }, host: 1745 } as const;
const rsNeon = [pn("results-board", RS.bd, NEO.blue)];
const RS_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.15, RS.bd.x + 100, 450]];
const Bar: React.FC<{ readonly x: number; readonly h: number; readonly c: string; readonly t: string }> = ({ x, h, c, t }) => (
  <g>{h > 1 && <rect x={x - 62} y={140 - h} width={124} height={h} rx={10} fill={c} {...O} strokeWidth={2.8} />}<T x={x} y={180} t={t} size={30} c={PAL.navy} /></g>
);
const Results: React.FC<Now> = ({ now }) => {
  const { x, y } = RS.bd;
  const s = 0.62;
  const px = (a: number, b: number) => ({ x: RS.br.x + a * s, y: RS.br.y + b * s });
  const am = px(-62, 78);
  const pf = px(-166, -80);
  const lk = ease(now, T6.link, T6.link + 1.0);
  const g = (a: number) => ease(now, a, a + 0.7);
  return (
    <>
      <SafeShot now={now} keys={RS_KEYS} worldW={1920} shot="sd-results">
        <Room w={1920} wall="#ffd6e8" floor="#8fd0c0" />
        <NeonGroup props={rsNeon} />
        <L kind="props">
          <Panel {...RS.bd} />
          <g transform={`translate(${x} ${y})`}>
            <T x={0} y={-222} t="AMYGDALA REACTION" size={52} c={PAL.navy} />
            <path d="M -360 140 L 360 140" {...O} strokeWidth={5} /><path d="M 0 -170 L 0 240" stroke="#c9d0e6" strokeWidth={4} strokeDasharray="12 10" />
            <Bar x={-270} h={200 * g(T6.stayed + 0.3)} c="#ffb0a0" t="1ST TIME" /><Bar x={-110} h={214 * g(T6.amy - 0.4)} c="#ff6b6b" t="2ND TIME" />
            <Bar x={110} h={200 * g(T6.slept + 0.5)} c="#b9b0ff" t="1ST TIME" /><Bar x={270} h={116 * g(T6.drop)} c="#5fd08a" t="2ND TIME" />
            <T x={-190} y={236} t="STAYED AWAKE" size={42} c="#c9343f" /><T x={190} y={236} t="SLEPT" size={42} c="#5b4fd0" />
            <T x={0} y={276} t="picture only, not to scale" size={27} c="#8b93a7" hand />
          </g>
          <BrainSide x={RS.br.x} y={RS.br.y} s={s} />
          {lk > 0.01 && <path d={`M ${am.x} ${am.y} L ${lerp(am.x, pf.x, lk)} ${lerp(am.y, pf.y, lk)}`} stroke="#7a4fd0" strokeWidth={14} strokeLinecap="round" />}
          <circle cx={am.x} cy={am.y} r={19 + (now > T6.amy && now < T6.slept ? 4 * Math.sin(now * 10) : 0)} fill={now > T6.drop ? "#5fd08a" : "#ff5d5d"} {...O} strokeWidth={2.6} />
          {lk > 0.6 && <circle cx={pf.x} cy={pf.y} r={24 * clamp01((lk - 0.6) * 2.5)} fill="#ffd23f" {...O} strokeWidth={2.6} />}
          <T x={RS.br.x} y={RS.br.y + 190} t={now > T6.link ? "STRONGER LINK" : "AMYGDALA"} size={38} c={PAL.navy} />
        </L>
        <Vol n={now > T6.slept - 0.1 ? 3 : 1} x={RS.v} y={FEET} scale={1.5} facing={1} expression={now > T6.slept - 0.1 ? "happy" : "worried"} rightArm={13} />
        <Host now={now} x={RS.host} wow={now > T6.drop} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.stayed, T6.amy - 0.1, "NO SLEEP…"], [T6.amy, T6.slept - 0.1, "JUST AS UPSETTING, OR MORE", C_WARN], [T6.slept, T6.drop - 0.1, "BUT AFTER A NIGHT OF SLEEP…"], [T6.drop, T6.link - 0.1, "A CLEAR DROP", C_GOOD, undefined, 50], [T6.link, D3.from - 0.2, "A STRONGER PREFRONTAL LINK", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · CALM SLEEPERS
const CS = { r: 240, bd: { x: 960, y: 400, w: 960, h: 580 }, host: 1720 } as const;
const csNeon = [pn("calm-board", CS.bd, NEO.cyan)];
const CS_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.15, CS.bd.x, 450]];
const Calm: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = CS.bd;
  const rel = ease(now, T6.relief, T6.relief + 0.9);
  const row = (dy: number, calm: boolean) => (
    <g>
      <rect x={x - 440} y={y + dy - 92} width={470} height={184} rx={14} fill="#242a5e" {...O} strokeWidth={2.6} />
      <Trace now={now} x={x - 420} y={y + dy + 16} w={430} a={calm ? 16 : 58} c={calm ? "#7cf2c3" : "#ff8a9d"} f={calm ? slowWave : fastWave} />
      <T x={x - 205} y={y + dy - 54} t={calm ? "LEAST STRESS ACTIVITY" : "MORE STRESS ACTIVITY"} size={26} c="#ffffff" />
      <T x={x + 250} y={y + dy - 42} t="RELIEF" size={38} c={PAL.navy} />
      <rect x={x + 70} y={y + dy - 14} width={360} height={56} rx={14} fill="#e6e9f5" {...O} strokeWidth={2.6} />
      {rel > 0.02 && <rect x={x + 70} y={y + dy - 14} width={(calm ? 330 : 110) * rel} height={56} rx={14} fill={calm ? "#5fd08a" : "#ffb35c"} {...O} strokeWidth={2.6} />}
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={CS_KEYS} worldW={1920} shot="sd-calm">
        <Room w={1920} wall="#d8dcff" floor="#ffbf94" />
        <NeonGroup props={csNeon} />
        <L kind="props">
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <T x={x} y={y - 224} t="BRAIN WAVES IN REM SLEEP" size={48} c={PAL.navy} />
          {row(-84, false)}{row(136, true)}
          <T x={x} y={y + 268} t="picture only, not real data" size={27} c="#8b93a7" hand />
        </L>
        <Tick x={x + 424} y={y + 64} p={box(now, T6.lowest + 0.4)} s={0.9} ok />
        <Researcher x={CS.r} y={FEET} scale={CAST_S} facing={1} expression={now > T6.relief ? "happy" : "neutral"} rightArm={now > T6.even + 0.4 && now < T6.lowest ? 25 : 16} />
        <Host now={now} x={CS.host} wow={now > T6.lowest} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.even, T6.relief - 0.1, "EVEN MORE REVEALING"], [T6.relief, T6.lowest - 0.1, "THE BIGGEST RELIEF?"], [T6.lowest, D4.from - 0.2, "THE CALMEST REM SLEEPERS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE TANK
const TK = { b: 330, bs: 1.4, tank: { x: 840, y: 400, w: 344, h: 540 }, card: 1330, host: 1735 } as const;
const tkNeon = [pn("ne-tank", TK.tank, NEO.blue), rectProp("ne-l1", TK.card - 232, 172, 464, 184, 28, NEO.gold), rectProp("ne-l4", TK.card - 232, 412, 464, 184, 28, NEO.pink)];
const TK_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.2, TK.tank.x, 440]];
const Tank: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = TK.tank;
  const lev = lerp(0.8, 0.07, ease(now, T6.drops - 0.6, T6.drops + 1.0));
  const top = 190 - 330 * lev;
  const card = (cy: number, n: string, t: string, c: string, q: number) => (
    <L kind="props"><rect x={TK.card - 210} y={cy - 70} width={420} height={140} rx={20} fill={now > q ? c : "#ffffff"} {...O} strokeWidth={2.8} /><T x={TK.card} y={cy - 14} t={n} size={34} c="#6a4fd0" />{now > q ? <T x={TK.card} y={cy + 40} t={t} size={42} c={PAL.navy} /> : <T x={TK.card} y={cy + 46} t="?" size={56} c="#b9a8e8" />}</L>
  );
  const pipe = (cy: number, q: number) => { const k = ease(now, q - 0.5, q); return <path d={`M ${x + w / 2 + 4} ${cy} L ${lerp(x + w / 2 + 6, TK.card - 214, k)} ${cy}`} stroke="#5b7fe8" strokeWidth={14} strokeLinecap="round" opacity={k > 0.02 ? 1 : 0} />; };
  return (
    <>
      <SafeShot now={now} keys={TK_KEYS} worldW={1920} shot="sd-tank">
        <Room w={1920} wall="#fff0b8" floor="#e59ab0" />
        <NeonGroup props={tkNeon} />
        <L kind="props">
          <g transform={`translate(${x} ${y})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#ffffff" {...O} strokeWidth={2.8} />
            <rect x={-86} y={-160} width={172} height={354} rx={24} fill="#eef3ff" {...O} strokeWidth={3} />
            <path d={`M -82 ${top} Q -40 ${top - 9 * Math.sin(now * 3)} 0 ${top} Q 40 ${top + 9 * Math.sin(now * 3)} 82 ${top} L 82 172 Q 82 190 64 190 L -64 190 Q -82 190 -82 172 Z`} fill="#5b7fe8" {...O} strokeWidth={2.6} />
            {[0.25, 0.5, 0.75].map((k) => <path key={k} d={`M 50 ${190 - 330 * k} L 86 ${190 - 330 * k}`} {...O} strokeWidth={4} />)}
            <T x={0} y={-196} t="STRESS + ALERTNESS" size={26} c="#c9343f" /><T x={0} y={-226} t="NOREPINEPHRINE" size={35} c={PAL.navy} />
            <T x={0} y={242} t={now > T6.drops ? "ALMOST EMPTY" : "FULL"} size={32} c={now > T6.drops ? "#c9343f" : PAL.navy} />
          </g>
          {pipe(264, T6.forget)}{pipe(504, T6.secret)}
        </L>
        {card(264, "LEVEL 1", "DREAMS FORGOTTEN", "#ffe9a8", T6.forget)}
        {card(504, "LEVEL 4", "STING REMOVED?", "#ffc9e6", T6.secret)}
        <Brain x={TK.b} y={FEET} scale={TK.bs} mood={now > T6.drops ? "happy" : "neutral"} leftArm={20} rightArm={now > T6.neword ? 58 : 24} />
        <Host now={now} x={TK.host} wow={now > T6.secret} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.ne, T6.very - 0.1, "REMEMBER LEVEL 1?"], [T6.very, T6.secret - 0.1, "THE SAME CHEMICAL SHUTDOWN"], [T6.secret, T6.one - 0.1, "MAYBE LEVEL 4'S SECRET", C_KEY], [T6.one, T6.drops - 0.1, "IN REM, AND ONLY IN REM…"], [T6.drops, D5.from - 0.2, "…IT DROPS TO ALMOST NOTHING", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · SANCTUARY
const SN = { b: 268, bs: 1.4, card: { x: 790, y: 380, w: 380, h: 430 }, fl: { x: 1430, y: 320, w: 660, h: 371 }, host: 1690 } as const;
const snNeon = [frNeon("sanctuary-s29", SN.fl, NEO.blue), pn("sanctuary-memory", SN.card, NEO.gold)];
const SN_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.18, SN.fl.x - 120, 430]];
const Sanctuary: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = SN.card;
  const st = 1 - ease(now, T6.bit + 0.3, T6.sting + 1.2);
  const thorn = (n: number) => { const p = [[-166, -190], [-56, -200], [56, -200], [166, -190], [-176, -46], [176, -46], [-176, 70], [176, 70]][n]; const a = (Math.atan2(p[1] + 30, p[0]) * 180) / Math.PI; const gone = clamp01((1 - st) * 9 - n); return <g key={n} transform={`translate(${p[0]} ${p[1] + 90 * gone}) rotate(${a + 90})`} opacity={1 - gone}><path d="M -17 20 L 0 -28 L 17 20 Z" fill="#ff3f5f" {...O} strokeWidth={2.6} /></g>; };
  return (
    <>
      <SafeShot now={now} keys={SN_KEYS} worldW={1920} shot="sd-sanctuary">
        <Room w={1920} wall="#c6ecf4" floor="#b3a0ec" />
        <NeonGroup props={snNeon} />
        <L kind="props">
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
          <g transform={`translate(${x} ${y})`}>
            <rect x={-150} y={-176} width={300} height={280} rx={12} fill={st > 0.5 ? "#ffd0c9" : "#d8f5e6"} {...O} strokeWidth={2.6} />
            {/* the memory: tripping with a tray */}
            <g {...O} strokeWidth={9} fill="none"><path d="M -150 72 L 150 72" strokeWidth={5} /><g transform="translate(-20 18) rotate(38)"><path d="M 0 -40 L 40 -62 M 0 -40 L 44 -20 M 0 10 L -34 46 M 0 10 L 20 58" /><path d="M 0 -50 L 0 12" stroke="#2f4b8f" strokeWidth={24} /><circle cy={-80} r={25} fill="#ffffff" strokeWidth={3} /><path d="M -25 -82 Q -24 -110 2 -108 Q 28 -106 25 -80 Q 4 -94 -25 -82 Z" fill="#3d281a" strokeWidth={3} /></g><path d="M 74 -62 L 128 -36" strokeWidth={8} stroke="#8b93a7" /><path d="M 88 -92 l 22 10 l -10 22 l -22 -10 Z" fill="#ffd23f" strokeWidth={3} /></g>
            {[0, 1, 2, 3, 4, 5, 6, 7].map(thorn)}
            <T x={0} y={174} t={now > T6.keep ? "LESSON: KEPT" : now > T6.pain ? (now > T6.fright ? "FRIGHTENING" : now > T6.emb ? "EMBARRASSING" : "PAINFUL") : "A MEMORY"} size={44} c={now > T6.keep ? "#2f8f5b" : PAL.navy} />
          </g>
        </L>
        <Tick x={x + 178} y={y + 208} p={box(now, T6.keep + 0.5)} s={0.9} ok />
        <Fl now={now} n={29} f={SN.fl} />
        <Icon x={1226} y={684} p={box(now, T6.panic, T6.bit - 0.1)}><rect x={-210} y={-54} width={420} height={108} rx={22} fill="#d8f5e6" /><path d="M -168 18 Q -152 10 -152 -10 Q -152 -36 -130 -38 Q -108 -36 -108 -10 Q -108 10 -92 18 Z" fill="#ffc72e" /><path d="M -174 -38 L -86 36" stroke="#e01b1b" strokeWidth={9} /><T x={54} y={14} t="NO PANIC ALARM" size={33} c={PAL.navy} /></Icon>
        <Icon x={1226} y={684} p={box(now, T6.wound)}><rect x={-210} y={-54} width={420} height={108} rx={22} fill="#ffc9e6" /><T x={0} y={16} t="THE WOUND: LET GO" size={40} c={PAL.navy} /></Icon>
        <Brain x={SN.b} y={FEET} scale={SN.bs} mood={now > T6.sting ? "happy" : "neutral"} leftArm={20} rightArm={now > T6.pull ? 82 + (now > T6.bit && st > 0.02 ? 8 * Math.sin(now * 8) : 0) : 24} />
        <Host now={now} x={SN.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.idea, T6.pull - 0.1, "WALKER'S IDEA"], [T6.pull, T6.panic - 0.1, "REPLAY THE BAD MEMORIES…"], [T6.panic, T6.bit - 0.1, "…WITH THE ALARM SWITCHED OFF", C_KEY], [T6.bit, T6.keep - 0.1, "BIT BY BIT, THE STING COMES OFF", C_GOOD], [T6.keep, D6.from - 0.2, "THE LESSON STAYS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== G · OVERNIGHT THERAPY
const TH = { bed: 560, b: 1240, bs: 1.35, sign: { x: 560, y: 260 }, host: 1720 } as const;
const thNeon = [rectProp("therapy-sign", TH.sign.x - 352, TH.sign.y - 112, 704, 224, 32, NEO.pink)];
const thHead = lyingHead(TH.bed, 719);
const TH_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.75, 1.0, 960, 540], [D7.from, 1.5, thHead.x, thHead.y]];
const Therapy: React.FC<Now> = ({ now }) => {
  const hand = brainHand(TH.b, FEET, TH.bs, -1, 40);
  return (
    <>
      <SafeShot now={now} keys={TH_KEYS} worldW={1920} shot="sd-therapy">
        <Room w={1920} wall="#e6d4ff" floor="#a9d59a" />
        <NeonGroup props={thNeon} />
        <L kind="props"><rect x={TH.sign.x - 330} y={TH.sign.y - 90} width={660} height={180} rx={24} fill="#4a3fa8" {...O} strokeWidth={2.8} />{now > T6.over - 0.1 ? <><T x={TH.sign.x} y={TH.sign.y - 6} t="OVERNIGHT" size={78} c="#ffd23f" /><T x={TH.sign.x} y={TH.sign.y + 66} t="THERAPY" size={70} c="#ffffff" /></> : <T x={TH.sign.x} y={TH.sign.y + 30} t="THE DOCTOR IS IN" size={58} c="#ffffff" />}</L>
        <Bed x={TH.bed} c="#b87842" />
        <Lying x={TH.bed} floor={719}>{(p) => <Ethan {...p} expression="asleep" />}</Lying>
        <Quilt now={now} x={TH.bed} c="#ff9f8a" c2="#ffc4b5" />
        <Brain x={TH.b} y={FEET} scale={TH.bs} mood="happy" leftArm={40} rightArm={20} />
        <L kind="props"><g transform={`translate(${hand.x - 30} ${hand.y - 4})`}><Clipboard /></g></L>
        <Stamp now={now} at={T6.tested} x={1290} y={240} t="STILL BEING TESTED" size={44} />
        <Host now={now} x={TH.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.calls, T6.tested - 0.1, "WALKER'S NAME FOR IT"], [T6.tested, T6.trauma - 0.1, "AN IDEA, NOT A PROVEN FACT", C_WARN], [T6.trauma, D7.from - 0.2, "WHY IS TRAUMA SO STUBBORN?", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== H · NIGHTMARE LOOP
const NL = { v: 160, c: { x: 690, y: 420 }, fl: { x: 1460, y: 300, w: 560, h: 315 }, host: 1690 } as const;
const nlNeon = [frNeon("loop-s30", NL.fl, NEO.orange)];
const NL_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.2, NL.fl.x - 120, 420]];
const STEPS = [[690, 170, "STRESS CHEMICAL", "STAYS HIGH", T6.high, "#ff9d9d"], [950, 420, "THE FEAR", "IS NOT REMOVED", T6.fails, "#ffc48a"], [690, 670, "JOLTED AWAKE", "IN A COLD SWEAT", T6.jolts, "#a9d8ff"], [430, 420, "NEXT NIGHT:", "IT TRIES AGAIN", T6.next, "#d3b8ff"]] as const;
const Loop: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={NL_KEYS} worldW={1920} shot="sd-loop">
      <Room w={1920} wall="#bfe0ff" floor="#f3b07c" />
      <NeonGroup props={nlNeon} />
      <L kind="props">
        <g transform={`translate(${NL.c.x} ${NL.c.y})`}>
          <circle r={222} fill="none" stroke="#ffffff" strokeWidth={26} /><circle r={222} fill="none" stroke="#7a6cf0" strokeWidth={14} strokeDasharray="46 30" transform={`rotate(${now > T6.next ? (now - T6.next) * 40 : 0})`} />
          <circle r={86} fill="#3b3f9c" {...O} strokeWidth={2.8} /><path d="M 26 -58 A 62 62 0 1 0 58 30 A 50 50 0 0 1 26 -58 Z" fill="#fff1b8" {...O} strokeWidth={3} transform="translate(2 -22) scale(0.62)" /><T x={0} y={56} t="REM" size={38} c="#ffffff" />
        </g>
      </L>
      {STEPS.map(([sx, sy, a, , q]) => <Slot key={`s${a}`} x={sx} y={sy} w={316} h={104} on={now < q + 0.25} />)}
      {STEPS.map(([sx, sy, a, b, q, c]) => <Icon key={a} x={sx} y={sy} p={box(now, q - 0.05)}><rect x={-160} y={-54} width={320} height={108} rx={20} fill={c} /><T x={0} y={-6} t={a} size={29} c={PAL.navy} /><T x={0} y={34} t={b} size={29} c={PAL.navy} /></Icon>)}
      <Vol n={4} x={NL.v} y={FEET} scale={1.35} facing={1} leftArm={12} rightArm={12} expression={now > T6.jolts ? "shock" : now > T6.never ? "asleep" : "worried"} />
      <Fl now={now} n={30} f={NL.fl} />
      <Host now={now} x={NL.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T6.ptsd, T6.high - 0.1, "POST-TRAUMATIC STRESS"], [T6.high, T6.never - 0.1, "THE CHEMICAL CAN STAY HIGH", C_WARN], [T6.never, T6.fails - 0.1, "LEVEL 4 TRIES ITS JOB…"], [T6.fails, T6.next - 0.1, "…AND FAILS", C_WARN], [T6.next, D8.from - 0.2, "A REPEATING NIGHTMARE LOOP", C_KEY]]} /></Screen>
  </>
);

// ================================================================== I · MEDICATION
const MD = { r: 230, bd: { x: 770, y: 370, w: 640, h: 500 }, p: [1230, 1430, 1630], host: 1810 } as const;
const mdNeon = [pn("meds-board", MD.bd, NEO.purple)];
const MD_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.65, 1.0, 960, 540], [D9.from, 1.18, MD.bd.x + 60, 440]];
const Meds: React.FC<Now> = ({ now }) => {
  const { x, y } = MD.bd;
  const sh = box(now, T6.block);
  return (
    <>
      <SafeShot now={now} keys={MD_KEYS} worldW={1920} shot="sd-meds">
        <Room w={1920} wall="#d9f3c8" floor="#9db6f0" />
        <NeonGroup props={mdNeon} />
        <L kind="props">
          <Panel {...MD.bd} />
          <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.8}>
            {[0, 1, 2].map((i) => { const u = ((now - D8.from) * 0.8 + i / 3) % 1; const stop = sh > 0.3 ? -6 : 170; const bx = lerp(-270, stop, u); return <path key={i} d={`M ${bx} ${-96 + i * 76} l -20 34 l 18 0 l -12 30 l 36 -42 l -18 0 l 12 -22 Z`} fill="#ffd23f" opacity={Math.min(1, u * 6, (1 - u) * 6)} />; })}
            <g transform="translate(196 -20)"><path d="M 0 74 C -120 -10 -84 -104 0 -44 C 84 -104 120 -10 0 74 Z" fill="#ff8a9d" /><path d="M -26 -4 L -12 4 M 26 -4 L 12 4" strokeWidth={5} /></g>
            {sh > 0.01 && <g transform={`translate(40 -20) scale(${Math.min(1.05, sh)})`}><path d="M 0 -128 L 58 -104 Q 62 30 0 104 Q -62 30 -58 -104 Z" fill="#5fd0a0" /><path d="M -26 -18 L -6 8 L 30 -46" fill="none" stroke="#ffffff" strokeWidth={13} /></g>}
            <T x={-155} y={-196} t="ADRENALINE" size={40} c="#c98a00" />
            <g transform="translate(-160 184)"><rect x={-46} y={-26} width={92} height={52} rx={26} fill="#ffffff" /><path d="M 0 -26 L 20 -26 A 26 26 0 0 1 20 26 L 0 26 Z" fill="#ff6b6b" /></g><T x={90} y={200} t="TESTED AT NIGHT" size={40} c={PAL.navy} />
          </g>
        </L>
        <Researcher x={MD.r} y={FEET} scale={CAST_S} facing={1} expression="neutral" rightArm={now > T6.meds && now < T6.some ? 24 : 16} />
        {MD.p.map((px, i) => <Vol key={px} n={[0, 2, 3][i]} x={px} y={FEET} scale={1.35} facing={-1} blinkOffset={i * 23} expression={now > T6.some ? (i === 1 ? "worried" : "happy") : "worried"} />)}
        <Icon x={1230} y={330} p={box(now, T6.some)}><T x={0} y={14} t="BETTER" size={38} c="#2f8f5b" /></Icon>
        <Icon x={1630} y={330} p={box(now, T6.some + 0.25)}><T x={0} y={14} t="BETTER" size={38} c="#2f8f5b" /></Icon>
        <Icon x={1430} y={330} p={box(now, T6.notall)}><T x={0} y={14} t="NO CHANGE" size={34} c="#c9343f" /></Icon>
        <Icon x={1430} y={250} p={box(now, T6.some)}><T x={0} y={10} t="picture only, not a count" size={30} c="#5b6070" hand /></Icon>
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.reason, T6.block - 0.1, "RESEARCHERS TESTED MEDICATIONS"], [T6.block, T6.some - 0.1, "BLOCK SOME OF ITS EFFECTS", C_KEY], [T6.some, D9.from - 0.2, "HELPED SOME PATIENTS, NOT ALL", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== J · MOM
const MO = { bed: 600, fl: { x: 1440, y: 310, w: 640, h: 360 }, host: 1690 } as const;
const moNeon = [frNeon("mom-s31", MO.fl, NEO.pink)];
const moHead = lyingHead(MO.bed, 719);
const MO_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [D10.from - 0.75, 1.0, 960, 540], [D10.from, 1.5, moHead.x, moHead.y]];
const Mom: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={MO_KEYS} worldW={1920} shot="sd-mom">
      <Room w={1920} wall="#ffcdb8" floor="#8f9fe0" />
      <NeonGroup props={moNeon} />
      <Bed x={MO.bed} c="#7d6bb0" />
      <Lying x={MO.bed} floor={719}>{(p) => <Ethan {...p} expression={now > T6.never2 ? "sad" : "worried"} />}</Lying>
      <Quilt now={now} x={MO.bed} c="#6cc3a8" c2="#a4e0cc" />
      <Fl now={now} n={31} f={MO.fl} />
      <Bubble x={560} y={270} t={now < T6.country - 0.1 ? "I'm never going to|recover from this." : "I have to move to|another country."} p={now < T6.country - 0.1 ? box(now, T6.never2 - 0.1, T6.country - 0.45) : box(now, T6.country - 0.1, D10.from - 0.45)} tx={moHead.x + 20} ty={moHead.y - 104} size={44} />
      <Icon x={880} y={190} p={box(now, T6.mom + 0.5, T6.never2 - 0.4)}><path d="M -96 -52 L 96 -52 Q 116 -52 116 -32 L 116 28 Q 116 48 96 48 L -96 48 Q -116 48 -116 28 L -116 -32 Q -116 -52 -96 -52 Z" fill="#ffe27a" /><T x={0} y={18} t="“MOM?”" size={54} c="#c9343f" /></Icon>
      <Host now={now} x={MO.host} wow={now > T6.mom} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T6.ceil, T6.dinner - 0.1, "2 AM, WIDE AWAKE"], [T6.dinner, T6.mom - 0.1, "AN AWKWARD WORK DINNER"], [T6.mom, T6.never2 - 0.2, "HE CALLED HIS BOSS “MOM”", C_KEY]]} /></Screen>
  </>
);

// ================================================================== K · THE THERAPIST
const TP_KEYS: readonly CamKey[] = [[D10.to, 1.0, 960, 540], [ACT6_END, 1.0, 960, 540]];
export const THERAPIST_GATE = gr(TP_KEYS, ACT6_END, MIND.screen);
export const Therapist: React.FC<Now> = ({ now }) => {
  const f = ease(now, T6.mild - 0.35, T6.mild + 0.15);
  return (
    <>
      <SafeShot now={now} keys={TP_KEYS} worldW={1920} shot="sd-therapist">
        <MindBack>
          <rect x={-320} y={-200} width={640} height={74} rx={12} fill="#7a6cf0" /><T x={0} y={-146} t="FILE: ETHAN'S DINNER" size={42} c="#ffffff" />
          <rect x={-272} y={-96} width={544} height={262} rx={18} fill={f > 0.5 ? "#c9f5d8" : "#ffd0c9"} {...O} strokeWidth={2.8} />
          <g opacity={1 - f}>{now > T6.life - 0.1 ? <><T x={0} y={-10} t="LIFE-RUINING" size={62} c="#c9343f" /><T x={0} y={62} t="CATASTROPHE" size={62} c="#c9343f" /></> : <><T x={0} y={2} t="STATUS:" size={48} c={PAL.navy} /><T x={0} y={70} t="PANIC" size={62} c="#c9343f" /></>}</g>
          {f > 0.01 && <g opacity={f}><T x={0} y={-10} t="MILDLY FUNNY" size={62} c="#2f8f5b" /><T x={0} y={62} t="STORY" size={62} c="#2f8f5b" /><T x={0} y={128} t="due: Friday" size={42} c={PAL.navy} hand /></g>}
        </MindBack>
        <PinkBrain mood={now > T6.mild ? "happy" : "neutral"} ra={42} la={now < T6.just && now > T6.pats ? 24 + 8 * Math.sin(now * 9) : 20} rh={<Clipboard />} />
        <Bubble x={450} y={185} t={now < T6.ninety - 0.1 ? "Just go to sleep, Ethan." : now < T6.down - 0.1 ? "Give me ninety minutes|of zero adrenaline…" : "…and I'll downgrade it."} p={now < T6.ninety - 0.1 ? box(now, T6.just - 0.1, T6.ninety - 0.45) : now < T6.down - 0.1 ? box(now, T6.ninety - 0.1, T6.down - 0.4) : box(now, T6.down - 0.1)} tx={480} ty={350} size={40} />
        <Host now={now} x={MIND.hostX} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.pats, T6.just - 0.2, "THE NIGHT THERAPIST", "#ffb8e4"]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT6_SCENES = [
  crossScene("sd-dive-walker", D0.from, D0.to, { outer: Walker, inner: Scan, portal: WALKER_GATE, flash: null }),
  mkScene("sd-scan", D0.to, D1.from, Scan),
  crossScene("sd-dive-scan", D1.from, D1.to, { outer: Scan, inner: Groups, portal: gr(SC_KEYS, D1.from, SC.bd), flash: null }),
  mkScene("sd-groups", D1.to, D2.from, Groups),
  crossScene("sd-dive-groups", D2.from, D2.to, { outer: Groups, inner: Results, portal: gr(TG_KEYS, D2.from, TG.fl), flash: null }),
  mkScene("sd-results", D2.to, D3.from, Results),
  crossScene("sd-dive-results", D3.from, D3.to, { outer: Results, inner: Calm, portal: gr(RS_KEYS, D3.from, RS.bd), flash: null }),
  mkScene("sd-calm", D3.to, D4.from, Calm),
  crossScene("sd-dive-calm", D4.from, D4.to, { outer: Calm, inner: Tank, portal: gr(CS_KEYS, D4.from, CS.bd), flash: null }),
  mkScene("sd-tank", D4.to, D5.from, Tank),
  crossScene("sd-dive-tank", D5.from, D5.to, { outer: Tank, inner: Sanctuary, portal: gr(TK_KEYS, D5.from, TK.tank), flash: null }),
  mkScene("sd-sanctuary", D5.to, D6.from, Sanctuary),
  crossScene("sd-dive-lake", D6.from, D6.to, { outer: Sanctuary, inner: Therapy, portal: gr(SN_KEYS, D6.from, SN.fl), flash: null }),
  mkScene("sd-therapy", D6.to, D7.from, Therapy),
  crossScene("sd-dive-ethan6", D7.from, D7.to, { outer: Therapy, inner: Loop, portal: gateCircle(TH_KEYS, D7.from, 1920, thHead.x, thHead.y, thHead.r) }),
  mkScene("sd-loop", D7.to, D8.from, Loop),
  crossScene("sd-dive-loop", D8.from, D8.to, { outer: Loop, inner: Meds, portal: gr(NL_KEYS, D8.from, NL.fl), flash: null }),
  mkScene("sd-meds", D8.to, D9.from, Meds),
  crossScene("sd-dive-meds", D9.from, D9.to, { outer: Meds, inner: Mom, portal: gr(MD_KEYS, D9.from, MD.bd), flash: null }),
  mkScene("sd-mom", D9.to, D10.from, Mom),
  crossScene("sd-dive-mom", D10.from, D10.to, { outer: Mom, inner: Therapist, portal: gateCircle(MO_KEYS, D10.from, 1920, moHead.x, moHead.y, moHead.r) }),
  mkScene("sd-therapist", D10.to, ACT6_END, Therapist),
];

export const ACT6_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T6.curr - 0.1, "pop-small"), cue(T6.pics - 0.15, "camera-shutter", 0.45), cue(T6.mri, "click"), cue(T6.twelve - 0.1, "swipe", 0.5), cue(T6.again, "camera-shutter", 0.45), cue(D1.from, "whoosh"),
  cue(T6.half + 0.2, "pop"), cue(T6.other, "pop"), cue(T6.striking, "ding", 0.45), cue(D2.from, "whoosh"),
  cue(T6.stayed + 0.3, "marker", 0.4), cue(T6.amy - 0.4, "marker", 0.4), cue(T6.slept + 0.5, "marker", 0.4), cue(T6.drop, "ding", 0.45), cue(T6.link, "neuron-zap", 0.5), cue(D3.from, "whoosh"),
  cue(T6.even + 0.4, "pop-small"), cue(T6.relief, "swipe", 0.5), cue(T6.lowest + 0.4, "pop"), cue(D4.from, "whoosh"),
  cue(T6.neword, "click"), cue(T6.forget, "pop"), cue(T6.secret, "sparkle-twinkle", 0.4), cue(T6.one, "click"), cue(T6.drops - 0.4, "power-down", 0.6), cue(D5.from, "whoosh"),
  cue(T6.pull, "whoosh-soft"), cue(T6.pain, "pop-small"), cue(T6.emb, "pop-small"), cue(T6.fright, "pop-small"), cue(T6.panic, "pop"), cue(T6.bit + 0.3, "click"), cue(T6.sting, "click", 0.8), cue(T6.keep + 0.5, "ding", 0.4), cue(T6.wound, "pop"), cue(D6.from, "whoosh"),
  cue(T6.over - 0.1, "notification", 0.45), cue(T6.tested, "knock", 0.45), cue(T6.trauma, "pop-small"), cue(D7.from, "whoosh"),
  ...STEPS.map(([, , , , q], i) => cue(q, i % 2 ? "pop" : "knock", i % 2 ? 0.8 : 0.45)), cue(T6.next + 0.6, "swipe", 0.5), cue(D8.from, "whoosh"),
  cue(T6.meds, "pop-small"), cue(T6.block, "knock", 0.5), cue(T6.some, "pop"), cue(T6.notall, "click"), cue(D9.from, "whoosh"),
  cue(T6.dinner, "camera-shutter", 0.45), cue(T6.mom + 0.5, "boing", 0.45), cue(T6.never2 - 0.1, "pop"), cue(T6.country - 0.1, "pop", 0.8), cue(D10.from, "whoosh"),
  cue(T6.pats + 0.4, "click"), cue(T6.just - 0.1, "pop"), cue(T6.ninety - 0.1, "pop", 0.8), cue(T6.down - 0.1, "pop"), cue(T6.life, "knock", 0.45), cue(T6.mild - 0.3, "swipe", 0.5), cue(T6.mild + 0.2, "ding", 0.4),
];
