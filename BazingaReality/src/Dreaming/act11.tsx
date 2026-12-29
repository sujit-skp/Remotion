// Story 18.1 · ACT 11 = PART 11, the ending (dive through the balloon picture → last word + 2.4 s, fade to black)
//  A  THIRD — a third of your life, not an empty void → B  NIGHT LAB — files, soothes, tests, tells stories →
//  C  SIMPLE — no gadgets, two habits → D  HOURS — protect the last two hours (Flow s49) → E  WAKE — thirty quiet seconds (Flow s50) →
//  F  FINALE — worlds while wide awake (Flow s51), next: the eight levels of hallucination.
// The REM columns are a drawing of "longer and richer in the second half of the night" ("picture only" on screen), not measured values.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT10_END, LEASH_GATE, Leash } from "./act10";
import { Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Lid, Now, Quilt, Room, Tick, box, frNeon, frRect } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, Lying, O, PAL, Vol } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { ease } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT10_END;
export const T11 = {
  real: at("That realization changes", A), night: at("every single night", A), notv: at("Sleep is not an empty", A), third: at("a third of your existence", A), thirdEnd: endOf("a third of your existence", A),
  lab: at("It is a nightly", A), files: at("files memories", A), sting: at("strips the sting", A), tests: at("tests creative", A), world: at("the world you see", A), story: at("by the very same storyteller", A), storyEnd: endOf("that builds your dreams", A),
  want: at("If you want to experience", A), gimm: at("any gimmicks", A), gadg: at("expensive gadgets", A), two: at("Two simple habits", A), twoEnd: endOf("a good place to start", A),
  first: at("First protect", A), rem: at("Because REM periods", A), second: at("in the second half", A), cut: at("cutting your sleep", A), six: at("to six", A), quarter: at("a quarter of your sleep", A), much: at("a much bigger share", A), muchEnd: endOf("share of your dreaming", A),
  sec: at("Second keep a", A), thirty: at("spend thirty seconds", A), phone: at("before grabbing your", A), asking: at("Asking yourself", A), what: at("What was I just", A), flood: at("before the flood", A), chance: at("a fighting chance", A), catch: at("to catch the dream", A), dissEnd: endOf("before it dissolves", A),
  wild: at("And if the idea", A), waitu: at("wait until you see", A), vivid: at("exact same vivid worlds", A), awake: at("completely wide awake", A), drugs: at("without a single drop", A), another: at("a story for another night", A), eight: at("the eight levels", A), end: endOf("your own brain can create", A),
};
export const ACT11_END = T11.end + 2.4; // the last 2 s fade to black (compositions FadeOut)
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT10_END, to: ACT10_END + 1.0 };
const D1 = D(T11.thirdEnd);
const D2 = D(T11.storyEnd);
const D3 = D(T11.twoEnd, 0.85);
const D4 = D(T11.muchEnd, 0.85);
const D5 = D(T11.dissEnd);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
type R4 = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const gr = (keys: readonly CamKey[], t: number, r: R4, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<R4 & { readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <L kind="props"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} /></L>;
const pn = (id: string, r: R4, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);
const Moon: React.FC<{ readonly s?: number; readonly c?: string }> = ({ s = 1, c = "#ffd23f" }) => <path transform={`scale(${s})`} d="M 14 -44 A 44 44 0 1 0 40 22 A 36 36 0 1 1 14 -44 Z" fill={c} {...O} strokeWidth={2.8 / s} />;

// ================================================================== A · THIRD
const TH = { eth: 235, bd: { x: 800, y: 395, w: 600, h: 510 }, wk: { x: 1400, y: 330, w: 420, h: 380 }, host: 1745 } as const;
const thNeon = [pn("third-board", TH.bd, NEO.purple), pn("week-board", TH.wk, NEO.gold)];
const TH_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, 540], [D1.from - 0.65, 1.0, 960, 540], [D1.from, 1.2, TH.bd.x + 60, 450]];
const Third: React.FC<Now> = ({ now }) => {
  const { x, y } = TH.bd;
  const k = ease(now, T11.notv + 0.5, T11.notv + 1.3);
  const r = 158;
  const p = (a: number, q = r) => `${(Math.sin((a * Math.PI) / 180) * q).toFixed(1)} ${(-Math.cos((a * Math.PI) / 180) * q).toFixed(1)}`;
  return (
    <>
      <SafeShot now={now} keys={TH_KEYS} worldW={1920} shot="sd-third">
        <Room w={1920} wall="#ffe4cc" floor="#93b8ea" />
        <NeonGroup props={thNeon} />
        <Panel {...TH.bd} /><Panel {...TH.wk} c="#fff8dc" />
        <L kind="props">
          <T x={x} y={y - 186} t="ONE DAY OF YOUR LIFE" size={40} c={PAL.navy} />
          <g transform={`translate(${x} ${y + 16})`} {...O} strokeWidth={3}>
            <circle r={r} fill="#ffe27a" />
            <path d={`M 0 0 L ${p(0)} A ${r} ${r} 0 0 1 ${p(120)} Z`} fill="#2b2f4a" /><path d={`M 0 0 L ${p(0)} A ${r} ${r} 0 0 1 ${p(120)} Z`} fill="#8a6ff0" opacity={k} />
            <g transform={`translate(${Math.sin(Math.PI / 3) * 92} ${-Math.cos(Math.PI / 3) * 92})`}>{k > 0.5 ? <Moon s={0.85} /> : <T x={0} y={22} t="?" size={66} c="#ffffff" />}</g>
            {k > 0.3 && [[36, -118], [124, -14], [40, -40]].map(([a, b], i) => <circle key={a} cx={a} cy={b} r={5 + 2 * Math.sin(now * 5 + i)} fill="#ffffff" stroke="none" opacity={k} />)}
            <g transform="translate(-74 34)"><circle r={36} fill="#ff9f45" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d={`M ${p(a, 45)} L ${p(a, 58)}`} strokeWidth={6} />)}</g>
          </g>
          <T x={x} y={y + 226} t={k > 0.5 ? "SLEEP: NOT EMPTY" : "SLEEP: LOST TIME?"} size={44} c={k > 0.5 ? "#6a4fd0" : PAL.navy} />
          <T x={TH.wk.x} y={TH.wk.y - 122} t="EVERY NIGHT" size={44} c={PAL.navy} />
          {Array.from({ length: 7 }, (_, i) => { const q = T11.night + i * 0.12; const s = now > q ? Math.min(1.06, box(now, q)) : 0; const cx = TH.wk.x - 138 + (i % 4) * 92 + (i > 3 ? 46 : 0); const cy = TH.wk.y - 26 + Math.floor(i / 4) * 116; return <g key={i} transform={`translate(${cx} ${cy})`} {...O} strokeWidth={2.4}><circle r={41} fill={now > q ? "#3b3f8f" : "#eef1f8"} />{s > 0.02 && <g transform={`scale(${s})`}><Moon s={0.5} /></g>}</g>; })}
        </L>
        <Ethan x={TH.eth} y={FEET} scale={CAST_S} facing={1} expression={k > 0.5 ? "happy" : "neutral"} rightArm={now > T11.night && now < T11.notv ? 23 : 16} />
        <Host now={now} x={TH.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.real, T11.notv - 0.1, "IT CHANGES EVERY NIGHT OF YOUR LIFE"], [T11.notv, D1.from - 0.15, "A THIRD OF LIFE, BUT NOT LOST", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== B · NIGHT LAB
const NL = { br: 310, bd: { x: 1070, y: 405, w: 880, h: 590 }, host: 1770 } as const;
const nlNeon = [pn("nightlab-board", NL.bd, NEO.cyan)];
const NL_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.15, NL.bd.x, 460]];
const NightLab: React.FC<Now> = ({ now }) => {
  const { x, y } = NL.bd;
  const card = (i: number, q: number, t: string, c: string, art: React.ReactNode) => {
    const k = Math.min(1.03, box(now, q));
    return (
      <g key={t} transform={`translate(${x + (i % 2 ? 214 : -214)} ${y - 92 + Math.floor(i / 2) * 246})`} {...O} strokeWidth={2.8}>
        <rect x={-198} y={-112} width={396} height={224} rx={20} fill="#f1f3fa" stroke="#a9b8dd" strokeDasharray="14 10" />
        {k > 0.02 && <g transform={`scale(${k})`}><rect x={-200} y={-114} width={400} height={228} rx={20} fill={c} /><g transform="translate(0 -24)">{art}</g><T x={0} y={92} t={t} size={36} c={PAL.navy} /></g>}
      </g>
    );
  };
  return (
    <>
      <SafeShot now={now} keys={NL_KEYS} worldW={1920} shot="sd-nightlab">
        <Room w={1920} wall="#dcd6ff" floor="#f0c08a" />
        <NeonGroup props={nlNeon} />
        <Panel {...NL.bd} />
        <L kind="props">
          <T x={x} y={y - 230} t="THE NIGHT LABORATORY" size={48} c="#6a4fd0" />
          {card(0, T11.files, "FILES MEMORIES", "#ffe9a8", <><path d="M -86 -48 L -30 -48 L -14 -30 L 86 -30 L 86 58 L -86 58 Z" fill="#ffb84a" /><rect x={-60} y={-66} width={112} height={70} rx={6} fill="#ffffff" /><path d="M -44 -46 L 34 -46 M -44 -28 L 20 -28" strokeWidth={5} /><path d="M -86 -12 L 86 -12 L 78 58 L -78 58 Z" fill="#ffd23f" /></>)}
          {card(1, T11.sting, "EASES THE STING", "#ffd3dc", <><path d="M 0 60 C -110 -8 -82 -90 0 -42 C 82 -90 110 -8 0 60 Z" fill="#ff6f8d" /><g transform="rotate(-28)"><rect x={-54} y={-20} width={108} height={40} rx={20} fill="#ffe2c4" /><rect x={-17} y={-20} width={34} height={40} fill="#fff4e4" strokeWidth={2} /></g></>)}
          {card(2, T11.tests, "TESTS NEW LINKS", "#c9f5d8", <><path d="M -18 -66 L 18 -66 M -12 -66 L -12 -24 L -52 44 Q -58 60 -40 60 L 40 60 Q 58 60 52 44 L 12 -24 L 12 -66" fill="#ffffff" /><path d="M -34 14 L 34 14 L 50 44 Q 54 56 40 56 L -40 56 Q -54 56 -50 44 Z" fill="#5fc4e8" stroke="none" />{[0, 1, 2].map((i) => <circle key={i} cx={-20 + i * 20} cy={42 - ((now * 26 + i * 13) % 30)} r={6} fill="#ffffff" strokeWidth={2} />)}</>)}
          {card(3, T11.world, "ONE STORYTELLER", "#cfe2ff", <><Lid x={-62} y={0} w={44} e={0} open /><Lid x={62} y={0} w={44} e={Math.sin(now * 5)} /><path d="M -10 0 L 10 0" strokeWidth={7} /></>)}
        </L>
        <Brain x={NL.br} y={FEET} scale={1.6} mood="happy" rightArm={24} leftArm={20} />
        <Host now={now} x={NL.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.lab, T11.files - 0.1, "A LABORATORY, OPEN EVERY NIGHT"], [T11.files, T11.world - 0.1, "BUSY WHILE YOU SLEEP", C_KEY], [T11.world, T11.story - 0.1, "EYES OPEN OR CLOSED…"], [T11.story, D2.from - 0.15, "…THE SAME STORYTELLER", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · SIMPLE
const SP = { eth: 235, bd: { x: 860, y: 390, w: 800, h: 480 }, v: 1480, host: 1800 } as const;
const spNeon = [pn("habits-board", SP.bd, NEO.pink)];
const SP_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.6, 1.0, 960, 540], [D3.from, 1.18, SP.bd.x + 60, 440]];
const Simple: React.FC<Now> = ({ now }) => {
  const { x, y } = SP.bd;
  const st = now > T11.two - 0.15;
  return (
    <>
      <SafeShot now={now} keys={SP_KEYS} worldW={1920} shot="sd-simple">
        <Room w={1920} wall="#c9f2df" floor="#eaa98c" />
        <NeonGroup props={spNeon} />
        <Panel {...SP.bd} />
        <L kind="props">
          <T x={x} y={y - 160} t={st ? "TWO SIMPLE HABITS" : "GO DEEPER?"} size={54} c={PAL.navy} />
          {!st && (
            <g {...O} strokeWidth={3}>
              <g transform={`translate(${x - 190} ${y + 20})`}><rect x={-140} y={-110} width={280} height={250} rx={20} fill="#efe6ff" /><path d="M -92 6 A 92 92 0 0 1 92 6" fill="none" strokeWidth={24} /><path d="M -92 6 A 92 92 0 0 1 92 6" fill="none" strokeWidth={17} stroke="#8a6ff0" /><rect x={-34} y={-104} width={68} height={42} rx={10} fill="#ffd23f" /><circle cy={-83} r={9} fill="#ff5d5d" /><T x={0} y={106} t="GIMMICKS" size={40} c={PAL.navy} /></g>
              <g transform={`translate(${x + 190} ${y + 20})`}><rect x={-140} y={-110} width={280} height={250} rx={20} fill="#dff1ff" /><rect x={-70} y={-84} width={140} height={112} rx={14} fill="#5b6bd0" /><circle cx={-28} cy={-38} r={20} fill="#ffffff" /><path d="M -28 -38 L -18 -50" strokeWidth={5} /><path d="M 14 -60 L 50 -60 M 14 -38 L 50 -38 M 14 -16 L 50 -16" strokeWidth={7} stroke="#ffd23f" /><path d="M 40 -84 L 58 -112" strokeWidth={7} /><circle cx={60} cy={-114} r={9} fill="#ff5d5d" /><T x={0} y={106} t="GADGETS" size={40} c={PAL.navy} /></g>
            </g>
          )}
        </L>
        <Tick x={x - 190} y={y - 10} p={box(now, T11.gimm, T11.two - 0.5)} s={2} /><Tick x={x + 190} y={y - 10} p={box(now, T11.gadg, T11.two - 0.5)} s={2} />
        {[0.1, 0.5].map((dt, i) => <Slot key={dt} x={x} y={y - 34 + i * 152} w={676} h={120} on={st && now < T11.two + dt + 0.15} s={64} />)}
        {([["SLEEP LONG ENOUGH", "#c9d3ff", 0.1], ["WAKE UP SLOWLY", "#ffe27a", 0.5]] as const).map(([t, c, dt], i) => (
          <Icon key={t} x={x} y={y - 34 + i * 152} p={box(now, T11.two + dt)}><rect x={-340} y={-62} width={680} height={124} rx={24} fill={c} /><circle cx={-270} r={42} fill="#ffffff" /><T x={-270} y={19} t={String(i + 1)} size={52} c={PAL.navy} /><T x={42} y={17} t={t} size={44} c={PAL.navy} /></Icon>
        ))}
        <Ethan x={SP.eth} y={FEET} scale={CAST_S} facing={1} expression={st ? "happy" : "neutral"} rightArm={16} />
        <Vol n={0} x={SP.v} y={FEET} scale={1.7} facing={-1} expression={st ? "happy" : "neutral"} blinkOffset={30} rightArm={8} />
        <Host now={now} x={SP.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.want, T11.gimm - 0.1, "WANT MORE OF THE DEEPER LEVELS?"], [T11.gimm, T11.two - 0.1, "NOTHING TO BUY", C_WARN], [T11.two, D3.from - 0.15, "A GOOD PLACE TO START", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== D · HOURS
const HR = { eth: 225, bd: { x: 775, y: 395, w: 680, h: 550 }, fl: { x: 1490, y: 300, w: 530, h: 298 }, host: 1740 } as const;
const hrNeon = [frNeon("hours-s49", HR.fl, NEO.orange), pn("hours-board", HR.bd, NEO.blue)];
const HR_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.6, 1.0, 960, 540], [D4.from, 1.2, HR.fl.x - 160, 430]];
const REM_H = [0.05, 0.12, 0.2, 0.3, 0.42, 0.56, 0.72, 0.86] as const;
const Hours: React.FC<Now> = ({ now }) => {
  const { x, y } = HR.bd;
  const k = ease(now, T11.six - 0.1, T11.six + 0.7);
  return (
    <>
      <SafeShot now={now} keys={HR_KEYS} worldW={1920} shot="sd-hours">
        <Room w={1920} wall="#ffeab8" floor="#a9a3ea" />
        <NeonGroup props={hrNeon} />
        <Panel {...HR.bd} />
        <L kind="props">
          <T x={x} y={y - 206} t="ONE NIGHT, HOUR BY HOUR" size={42} c={PAL.navy} />
          <path d={`M ${x - 310} ${y + 140} L ${x + 310} ${y + 140}`} {...O} strokeWidth={5} />
          {REM_H.map((v, i) => {
            const gone = i > 5 ? k : 0;
            const g = ease(now, T11.rem + i * 0.12, T11.rem + 0.5 + i * 0.12);
            return (
              <g key={v}>
                {i > 5 && <rect x={x - 296 + i * 75} y={y - 160} width={66} height={300} rx={10} fill="none" stroke="#ff5d5d" strokeWidth={4} strokeDasharray="12 9" opacity={gone} />}
                <g transform={`translate(${x - 263 + i * 75} ${y + 140 + 24 * gone}) rotate(${(i - 5) * 3 * gone})`} opacity={1 - gone} {...O} strokeWidth={2.6}><rect x={-33} y={-300} width={66} height={300} rx={10} fill="#dfe6fa" />{g > 0.02 && <rect x={-33} y={-300 * v * g} width={66} height={300 * v * g} rx={8} fill="#8a6ff0" />}</g>
                <T x={x - 263 + i * 75} y={y + 182} t={String(i + 1)} size={34} c={gone > 0.5 ? "#ff5d5d" : PAL.navy} />
              </g>
            );
          })}
          <g {...O} strokeWidth={2.2}><rect x={x - 280} y={y + 212} width={30} height={30} rx={6} fill="#8a6ff0" /></g><T x={x - 238} y={y + 238} t="REM SLEEP" size={32} c={PAL.navy} anchor="start" /><T x={x + 296} y={y + 236} t="picture only" size={28} c="#8b93a7" hand anchor="end" />
        </L>
        <Fl now={now} n={49} f={HR.fl} />
        {([[640, T11.quarter - 0.3], [800, T11.much]] as const).map(([b, q]) => <Slot key={b} x={1322} y={b} w={286} h={128} on={now < q + 0.15} s={72} />)}
        <Icon x={1322} y={640} p={box(now, T11.quarter - 0.3)}><rect x={-145} y={-66} width={290} height={132} rx={20} fill="#ffe27a" /><T x={0} y={-6} t="−1/4" size={52} c={PAL.navy} /><T x={0} y={44} t="OF SLEEP" size={34} c={PAL.navy} /></Icon>
        <Icon x={1322} y={800} p={box(now, T11.much)}><rect x={-145} y={-66} width={290} height={132} rx={20} fill="#c9b6ff" /><T x={0} y={-8} t="EVEN MORE" size={42} c={PAL.navy} /><T x={0} y={42} t="DREAMING LOST" size={31} c={PAL.navy} /></Icon>
        <Ethan x={HR.eth} y={FEET} scale={CAST_S} facing={1} expression={k > 0.5 ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={HR.host} wow={now > T11.much} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.first, T11.rem - 0.1, "1 · PROTECT THE LAST TWO HOURS", C_KEY], [T11.rem, T11.cut - 0.1, "REM GROWS TOWARD MORNING"], [T11.cut, T11.much - 0.1, "SLEEP 6 HOURS INSTEAD OF 8…", C_WARN], [T11.much, D4.from - 0.15, "…AND LOSE THE BEST DREAM TIME", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · WAKE
const WA = { bed: 610, fl: { x: 1430, y: 320, w: 620, h: 349 }, host: 1700 } as const;
const waNeon = [frNeon("wake-s50", WA.fl, NEO.gold)];
const WA_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.2, WA.fl.x - 120, 430]];
const PhoneArt: React.FC<{ readonly n: number }> = ({ n }) => <g><rect x={-46} y={-92} width={92} height={172} rx={16} fill="#2b2f4a" /><rect x={-37} y={-78} width={74} height={138} rx={6} fill="#8fd4ff" />{Array.from({ length: n }, (_, i) => <rect key={i} x={-31} y={-70 + i * 32} width={62} height={25} rx={7} fill={["#ffffff", "#ffe27a", "#ffc9d8", "#c9f5d8"][i % 4]} strokeWidth={2} />)}</g>;
const Wake: React.FC<Now> = ({ now }) => {
  const left = Math.max(0, Math.round(30 - 30 * ease(now, T11.thirty + 0.3, T11.asking - 0.3)));
  const early = T11.what - 0.5; // the three cards stay until the question: no empty wall
  return (
    <>
      <SafeShot now={now} keys={WA_KEYS} worldW={1920} shot="sd-wake">
        <Room w={1920} wall="#ffd9d0" floor="#9cc9a4" />
        <NeonGroup props={waNeon} />
        <Bed x={WA.bed} c="#b87842" />
        <Lying x={WA.bed} floor={BED_TOP}>{(p) => <Ethan {...p} expression={now > T11.catch ? "happy" : "asleep"} />}</Lying>
        <Quilt now={now} x={WA.bed} c="#ffb35c" c2="#ffd3a0" />
        {([[230, T11.sec + 0.4], [516, T11.thirty], [802, T11.phone]] as const).map(([cx, q]) => <Slot key={cx} x={cx} y={270} w={250} h={274} on={now < q + 0.15} s={110} />)}
        <Icon x={230} y={270} p={box(now, T11.sec + 0.4, early)}><rect x={-128} y={-140} width={256} height={280} rx={24} fill="#ffffff" /><circle cy={-34} r={78} fill="#ffe27a" /><path d="M 0 -34 L 0 -86 M 0 -34 L -34 -4" strokeWidth={9} /><circle cy={-34} r={8} fill="#2b2b3a" /><T x={0} y={88} t="SAME TIME" size={34} c={PAL.navy} /><T x={0} y={124} t="EVERY DAY" size={34} c={PAL.navy} /></Icon>
        <Icon x={516} y={270} p={box(now, T11.thirty, early)}><rect x={-128} y={-140} width={256} height={280} rx={24} fill="#c9f5d8" /><T x={0} y={8} t={String(left)} size={128} c="#2f8f5b" /><T x={0} y={74} t="SECONDS," size={36} c={PAL.navy} /><T x={0} y={116} t="EYES CLOSED" size={33} c={PAL.navy} /></Icon>
        <Icon x={802} y={270} p={box(now, T11.phone, early)}><rect x={-128} y={-140} width={256} height={280} rx={24} fill="#ffd9d2" /><g transform="translate(0 -30)"><PhoneArt n={0} /></g><T x={0} y={116} t="NOT YET" size={38} c="#c9343f" /></Icon>
        <Tick x={870} y={190} p={box(now, T11.phone + 0.25, early)} />
        <Bubble x={440} y={270} t="What was I just|thinking or seeing?" p={box(now, T11.what - 0.1, T11.catch - 0.45)} tx={330} ty={520} size={42} />
        <Icon x={850} y={290} p={box(now, T11.flood)}><g transform={`rotate(${now < T11.catch ? 4 * Math.sin(now * 22) : 0}) scale(1.35)`}><PhoneArt n={Math.min(4, Math.floor((now - T11.flood) / 0.45) + 1)} /></g></Icon>
        <Icon x={430} y={290} p={box(now, T11.catch - 0.05)}><path d="M -112 -96 L -112 100 Q -112 128 -84 128 L 84 128 Q 112 128 112 100 L 112 -96 Z" fill="#e6f7ff" /><rect x={-124} y={-134} width={248} height={42} rx={12} fill="#8a6ff0" /><path d="M -62 46 Q -96 40 -88 8 Q -84 -20 -52 -20 Q -36 -50 -2 -40 Q 32 -52 50 -20 Q 88 -20 86 12 Q 84 42 54 44 Q 28 66 0 52 Q -32 66 -62 46 Z" fill="#dcd0ff" /><T x={0} y={22} t="DREAM" size={34} c="#6a4fd0" /><T x={0} y={108} t="SAVED" size={40} c="#2f8f5b" /></Icon>
        <Fl now={now} n={50} f={WA.fl} />
        <Host now={now} x={WA.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.sec, T11.thirty - 0.1, "2 · ONE STEADY WAKE-UP TIME", C_KEY], [T11.thirty, T11.asking - 0.1, "THEN 30 STILL SECONDS", C_KEY], [T11.asking, T11.flood - 0.1, "ASK ONE QUESTION"], [T11.flood, T11.catch - 0.1, "BEFORE THE NOTIFICATIONS", C_WARN], [T11.catch, D5.from - 0.15, "CATCH IT BEFORE IT DISSOLVES", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · FINALE
const FN = { eth: 235, bd: { x: 760, y: 390, w: 580, h: 500 }, fl: { x: 1450, y: 330, w: 590, h: 332 }, host: 1710 } as const;
const fnNeon = [frNeon("finale-s51", FN.fl, NEO.pink), pn("finale-board", FN.bd, NEO.cyan)];
const FN_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [ACT11_END, 1.0, 960, 540]];
const Finale: React.FC<Now> = ({ now }) => {
  const { x, y } = FN.bd;
  const nx = now > T11.another - 0.1;
  const v = ease(now, T11.vivid - 0.2, T11.vivid + 0.8);
  const lookX = 34 * Math.sin((now - T11.wild) * 1.5); // the eye looks around: the board is never still
  return (
    <>
      <SafeShot now={now} keys={FN_KEYS} worldW={1920} shot="sd-finale">
        <Room w={1920} wall="#d3e6ff" floor="#e3a4b8" />
        <NeonGroup props={fnNeon} />
        <Panel {...FN.bd} c={nx ? "#2f2a63" : "#ffffff"} />
        <L kind="props">
          {!nx ? (
            <g transform={`translate(${x} ${y})`}>
              {v > 0.01 && Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + now * 0.35; const r = 168 + (i % 2) * 20; return <g key={i} opacity={v} transform={`translate(${Math.cos(a) * r * 1.28} ${-22 + Math.sin(a) * r * 0.8}) rotate(${now * 40 + i * 30})`} {...O} strokeWidth={2.4}>{i % 3 === 0 ? <rect x={-17} y={-17} width={34} height={34} rx={5} fill="#ff8a6b" /> : i % 3 === 1 ? <path d="M 0 -21 L 19 15 L -19 15 Z" fill="#7cf2c3" /> : <circle r={17} fill="#ffd23f" />}</g>; })}
              <Lid x={0} y={-22} w={132} e={0} open /><circle cx={0} cy={-22} r={62} fill="#ffffff" /><g transform={`translate(${lookX} 0)`}><circle cx={0} cy={-22} r={58} fill="#5b9cf5" {...O} strokeWidth={3} /><circle cx={0} cy={-22} r={26} fill="#2b2b3a" /><circle cx={16} cy={-38} r={9} fill="#ffffff" /></g>
              <T x={0} y={216} t={now > T11.awake - 0.1 ? "WIDE AWAKE" : "EYES OPEN"} size={54} c={PAL.navy} />
            </g>
          ) : (
            <g transform={`translate(${x} ${y})`}>
              <T x={0} y={-176} t="ANOTHER NIGHT…" size={42} c="#ffd23f" />
              <T x={-150} y={96} t="8" size={300} c="#ff8fb3" />
              {Array.from({ length: 8 }, (_, i) => <rect key={`s${i}`} x={20} y={98 - i * 31} width={110 + i * 18} height={23} rx={7} fill="none" stroke="#8f8ad0" strokeWidth={2.2} strokeDasharray="9 7" />)}
              {Array.from({ length: 8 }, (_, i) => { const k = ease(now, T11.eight + i * 0.12, T11.eight + 0.25 + i * 0.12); return <rect key={i} x={20} y={98 - i * 31} width={(110 + i * 18) * Math.max(0.02, k)} height={23} rx={7} fill={["#ffd23f", "#ff9f45", "#ff7f7f", "#f07bc4", "#a78bfa", "#5b9cf5", "#2ec4c6", "#7cf2c3"][i]} {...O} strokeWidth={2.2} opacity={k} />; })}
              <T x={0} y={170} t="LEVELS OF" size={42} c="#ffffff" /><T x={0} y={222} t="HALLUCINATION" size={50} c="#ffffff" />
            </g>
          )}
        </L>
        <Icon x={1290} y={690} p={box(now, T11.drugs)}><rect x={-150} y={-48} width={300} height={96} rx={20} fill="#c9f5d8" /><T x={0} y={17} t="NO DRUGS" size={48} c="#2f8f5b" /></Icon>
        <Fl now={now} n={51} f={FN.fl} />
        <Ethan x={FN.eth} y={FEET} scale={CAST_S} facing={1} expression={nx ? "happy" : now > T11.vivid ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={FN.host} wow={now > T11.vivid && !nx} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T11.wild, T11.waitu - 0.1, "SOUNDS WILD?"], [T11.waitu, T11.awake - 0.1, "THE SAME VIVID WORLDS…", C_KEY], [T11.awake, T11.another - 0.1, "…WHILE YOU ARE AWAKE", C_KEY], [T11.another, ACT11_END + 1, "A STORY FOR ANOTHER NIGHT", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT11_SCENES = [
  crossScene("sd-dive-balloon", D0.from, D0.to, { outer: Leash, inner: Third, portal: LEASH_GATE, flash: null }),
  mkScene("sd-third", D0.to, D1.from, Third),
  crossScene("sd-dive-third", D1.from, D1.to, { outer: Third, inner: NightLab, portal: gr(TH_KEYS, D1.from, TH.bd), flash: null }),
  mkScene("sd-nightlab", D1.to, D2.from, NightLab),
  crossScene("sd-dive-nightlab", D2.from, D2.to, { outer: NightLab, inner: Simple, portal: gr(NL_KEYS, D2.from, NL.bd), flash: null }),
  mkScene("sd-simple", D2.to, D3.from, Simple),
  crossScene("sd-dive-simple", D3.from, D3.to, { outer: Simple, inner: Hours, portal: gr(SP_KEYS, D3.from, SP.bd), flash: null }),
  mkScene("sd-hours", D3.to, D4.from, Hours),
  crossScene("sd-dive-hours", D4.from, D4.to, { outer: Hours, inner: Wake, portal: gr(HR_KEYS, D4.from, HR.fl), flash: null }),
  mkScene("sd-wake", D4.to, D5.from, Wake),
  crossScene("sd-dive-wake", D5.from, D5.to, { outer: Wake, inner: Finale, portal: gr(WA_KEYS, D5.from, WA.fl), flash: null }),
  mkScene("sd-finale", D5.to, ACT11_END, Finale),
];

export const ACT11_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T11.night, "pop-small"), cue(T11.night + 0.4, "pop-small"), cue(T11.notv + 0.5, "ding", 0.4), cue(T11.third, "click"), cue(D1.from, "whoosh"),
  cue(T11.lab + 0.7, "pop-small"), cue(T11.files, "pop"), cue(T11.sting, "pop"), cue(T11.tests, "pop"), cue(T11.tests + 0.8, "drip", 0.4), cue(T11.world, "pop"), cue(T11.story, "sparkle-twinkle", 0.4), cue(D2.from, "whoosh"),
  cue(T11.want + 1.0, "click"), cue(T11.gimm, "knock", 0.45), cue(T11.gadg, "knock", 0.45), cue(T11.two + 0.1, "pop"), cue(T11.two + 0.5, "pop"), cue(D3.from, "whoosh"),
  cue(T11.first + 0.5, "click"), cue(T11.rem, "marker", 0.4), cue(T11.rem + 0.8, "marker", 0.4), cue(T11.second, "pop-small"), cue(T11.cut, "click"), cue(T11.six, "power-down", 0.35), cue(T11.quarter - 0.3, "pop"), cue(T11.much, "pop"), cue(D4.from, "whoosh"),
  cue(T11.sec + 0.4, "pop"), cue(T11.thirty, "pop"), cue(T11.thirty + 0.9, "clock-tick", 0.45), cue(T11.phone, "pop"), cue(T11.what - 0.1, "pop"), cue(T11.flood, "notification", 0.45), cue(T11.flood + 0.45, "notification", 0.4), cue(T11.flood + 0.9, "notification", 0.4), cue(T11.catch, "ding", 0.45), cue(D5.from, "whoosh"),
  cue(T11.wild + 0.8, "pop-small"), cue(T11.waitu, "click"), cue(T11.vivid, "sparkle-twinkle", 0.45), cue(T11.awake, "pop"), cue(T11.drugs, "pop"), cue(T11.another, "swipe", 0.5), ...[0, 2, 4, 6].map((i) => cue(T11.eight + i * 0.12, i % 4 ? "click" : "pop-small", 0.8)), cue(T11.eight + 1.2, "ding", 0.45),
];
