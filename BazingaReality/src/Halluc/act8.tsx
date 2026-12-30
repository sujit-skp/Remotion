// Story 18.3 · ACT 8 = PART 8, LEVEL SEVEN: the presences of grief ("Level Seven moves…" → "…terrifying or peaceful it feels.")
//  A  CLIMB — step 7: from the eyes to the heart → through step 7 →
//  B  REES, 1971 — a Welsh physician asks nearly 300 widows and widowers (Flow s45) → through the lit cottage picture →
//  C  THE COTTAGE — a quiet feeling, a favourite chair, a voice (Flow s46) → through the empty-chair picture →
//  D  ONE IN FOUR — who dares to tell? most said it helped (Flow s48) → through a heart →
//  E  THE MODEL — footsteps, key, voice build a prediction of one person (Flow s47) → through the front door →
//  F  THE EMPTY ROOM — the mind knows at once, the predictions update slowly → through the portrait →
//  G  LUHRMANN, 2014 — twenty people each in three countries → through the board →
//  H  TWO KINDS OF VOICES — broken brain, or a relationship (Flow s49) → through the two chairs →
//  J  THE STORY — same biology, different story. Part 9 opens with the dive through the book.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { BlankH, PAINT, PAINT_KEYS, PAINT_OUT } from "./act7";
import { Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, box, frNeon } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Luhrmann, NameTag, PAL, Rees, Shade, Toon, Widow } from "./lib/cast";
import { T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup } from "./lib/neon";
import { Armchair, CLIMB, COT, Climb, Cottage, TeaTable, stepTop, stepX } from "./lib/places";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = PAINT_OUT.from;
const a8 = (p: string, k = S) => at(p, k);
const e8 = (p: string, k = S) => endOf(p, k);
const T8 = {
  seven: a8("Level Seven"), eyes: a8("the eyes"), heart: a8("the heart"), voices: a8("the voices"), pres: a8("and presences"), griefEnd: e8("presences of grief"),
  y1971: a8("In 1971"), welsh: a8("a Welsh physician"), rees: a8("Dewi Rees"), land: a8("a landmark study"), bmj: a8("British Medical"), intv: a8("Rees interviewed"), nearly: a8("nearly three hundred"), rural: a8("rural Wales"), half: a8("Nearly half"), sensed: a8("had sensed"), wayEnd: e8("in some way"),
  most: a8("Most often"), quiet: a8("a quiet feeling"), still: a8("still in"), saw: a8("Some saw"), chair: a8("favorite chair"), heard: a8("some heard"), voiceEnd: e8("some heard their voice"),
  four: a8("Only about"), told: a8("ever told"), fear: a8("out of fear"), laughed: a8("laughed at"), yet: a8("Yet most"), helped: a8("moments helped"), helpedEnd: e8("moments helped"),
  why: a8("Why does"), idea: a8("One idea"), years: a8("for years"), built: a8("your brain built"), model: a8("predictive model"), foot: a8("the sound"), key: a8("the timing"), cad: a8("the cadence"), cadEnd: e8("cadence of their voice"),
  dies: a8("When someone"), diesW: a8("love dies"), mind: a8("your conscious"), und: a8("understands the"), imm: a8("immediately,"), deep: a8("your brain's deep"), longer: a8("much longer"), quietM: a8("In quiet moments"), expect: a8("the brain's expectation"), over: a8("briefly overrides"), empty: a8("the empty room"), emptyEnd: e8("the empty room"),
  how: a8("And how we"), inner: a8("inner voices"), cult: a8("the culture"), y2014: a8("In 2014"), stan: a8("Stanford anthropologist"), tanya: a8("Tanya Luhrmann"), bjp: a8("British Journal"), ill: a8("serious psychotic"), hv: a8("who heard voices"), twenty: a8("twenty each"), us: a8("United States"), gh: a8("Ghana, and"), ind: a8("and India", a8("Ghana, and")), indEnd: e8("Ghana, and India"),
  amer: a8("The Americans"), often: a8("more often"), viol: a8("as violent"), intr: a8("and intrusive"), broken: a8("broken brain"), many: a8("Many people"), rel: a8("a relationship"), play: a8("were playful"), famr: a8("or familiar"), adv: a8("family members"), advEnd: e8("offering advice"),
  bio: a8("The biology"), univ: a8("is universal"), story: a8("the story we"), terr: a8("how terrifying"), peace: a8("or peaceful"), end: e8("peaceful it feels"),
};
/** Part 9 opens with the dive through the story book. */
export const STORY_OUT = { from: T8.end + 0.05, to: T8.end + 0.9 };
export const ACT8_END = STORY_OUT.from;
const DA = PAINT_OUT, DB = D(T8.griefEnd, 0.8), DC = D(T8.wayEnd, 0.75), DD = D(T8.voiceEnd), DE = D(T8.helpedEnd), DF = D(T8.cadEnd), DG = D(T8.emptyEnd), DH = D(T8.indEnd), DJ = D(T8.advEnd);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
export const HEART = "M 0 26 C -46 -6 -30 -40 0 -16 C 30 -40 46 -6 0 26 Z";
/** pale "?" until t, then the label */
export const Row: React.FC<Now & { readonly x: number; readonly y: number; readonly t: number; readonly label: string; readonly size?: number; readonly c?: string }> = ({ now, x, y, t, label, size = 46, c = PAL.navy }) => { const k = ease(now, t - 0.1, t + 0.1); return <><T x={x} y={y} t="?" size={size} c="#b9c0d2" o={1 - k} /><T x={x} y={y} t={label} size={size} c={c} o={k} /></>; };
/** small country flags, 120 × 76 */
const Flag: React.FC<{ readonly x: number; readonly y: number; readonly k: "us" | "gh" | "in"; readonly s?: number }> = ({ x, y, k, s = 1 }) => {
  const band = (cs: readonly string[]) => cs.map((c, i) => <rect key={i} x={-60} y={-38 + (76 / cs.length) * i} width={120} height={76 / cs.length + 0.3} fill={c} stroke="none" />);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {k === "us" && <>{band(Array.from({ length: 13 }, (_, i) => (i % 2 ? "#ffffff" : "#c8313e")))}<rect x={-60} y={-38} width={50} height={41} fill="#34407a" stroke="none" />{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={-54 + (i % 5) * 9.5} cy={-32 + Math.floor(i / 5) * 9.6} r={2.1} fill="#ffffff" stroke="none" />)}</>}
      {k === "gh" && <>{band(["#d8342c", "#ffd23f", "#1f8a4d"])}<path d={Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 5 : 12.5, a = (-90 + i * 36) * (Math.PI / 180); return `${i ? "L" : "M"} ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join(" ") + " Z"} fill={PAL.ink} stroke="none" /></>}
      {k === "in" && <>{band(["#ff9f45", "#ffffff", "#1f8a4d"])}<circle r={10} fill="none" stroke="#2c4fa8" strokeWidth={2.4} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 0 L 0 -10" transform={`rotate(${i * 30})`} stroke="#2c4fa8" strokeWidth={1.2} />)}</>}
      <rect x={-60} y={-38} width={120} height={76} rx={5} fill="none" />
    </g>
  );
};

// ================================================================== A · THE CLIMB, step 7
const CLK: readonly CamKey[] = [[DA.to, 1.0, 960, 540], [DB.from - 0.5, 1.0, 960, 540], [DB.from, 1.6, stepX(7), 640]];
const STEP7: Fr = { x: stepX(7), y: (stepTop(7) + FEET) / 2 + 4, w: CLIMB.w - 8, h: FEET - stepTop(7) - 24 };
const ClimbA: React.FC<Now> = ({ now }) => {
  const lit = now > T8.seven ? 7 : 6, up = ease(now, T8.seven + 0.1, T8.seven + 0.7);
  const x = lerp(stepX(6), stepX(7), up), y = lerp(stepTop(6), stepTop(7), up) - 4 - 40 * Math.sin(Math.PI * up);
  const card = (cx: number, cy: number, t: number, w: number, h: number, fill: string, body: React.ReactNode) => { const q = pop(now, t - 0.1); return q > 0.01 && <g transform={`translate(${cx} ${cy}) scale(${Math.min(1.04, q)})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={fill} />{body}</g>; };
  const beat = 1 + 0.07 * Math.max(0, Math.sin(now * 6.5));
  return (
    <>
      <SafeShot now={now} keys={CLK} worldW={1920} shot="hl-climb7">
        <Climb now={now} lit={lit} on={lit} cloud={false} />
        <Ethan x={x} y={y} scale={0.86} facing={1} expression={now > T8.heart ? "worried" : "neutral"} rightArm={14} leftArm={14} />
        <P>
          {card(236, 196, T8.eyes, 304, 220, "#ffffff", <><path d="M -92 -26 Q 0 -110 92 -26 Q 0 58 -92 -26 Z" fill="#ffffff" /><circle cy={-26} r={38} fill="#4d92f0" /><circle cy={-26} r={17} fill={PAL.ink} /><T x={0} y={88} t="EYES" size={46} c={PAL.navy} /></>)}
          {card(700, 196, T8.heart, 304, 220, "#ffe3ec", <><path d={HEART} transform={`translate(0 -14) scale(${2.1 * beat})`} fill="#ff6f91" strokeWidth={1.6} /><T x={0} y={88} t="HEART" size={46} c={PAL.navy} /></>)}
          {now > T8.heart - 0.1 && <path d={`M 404 196 L ${lerp(406, 508, ease(now, T8.heart - 0.1, T8.heart + 0.3))} 196`} strokeWidth={13} stroke="#8b7bf0" />}{now > T8.heart + 0.25 && <path d="M 500 164 L 534 196 L 500 228 Z" fill="#8b7bf0" />}
          {card(236, 392, T8.voices, 304, 104, "#fff2a8", <T x={0} y={16} t="VOICES" size={46} c={PAL.navy} />)}
          {card(700, 392, T8.pres, 340, 104, "#d8f5e6", <T x={0} y={16} t="PRESENCES" size={46} c={PAL.navy} />)}
        </P>
        <HostR now={now} x={CLIMB.host} y={FEET + 20} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.seven + 0.1, T8.eyes - 0.05, "LEVEL 7", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · REES, 1971
const RB: Fr = { x: 490, y: 84, w: 660, h: 300 };
const reNeon = [bNeon("re-board", RB, NEO.cyan), frNeon("re-flow", FLOW_R, NEO.gold)];
const RE_OUT: CamKey = [DC.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const ReesB: React.FC<Now> = ({ now }) => {
  const c = mid(RB), p1 = page(now, DB.from - 1, T8.nearly - 0.1), p2 = page(now, T8.nearly - 0.1), hf = now > T8.half - 0.1;
  const lit = Math.round(14 * ease(now, T8.half - 0.1, T8.half + 0.8));
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, RE_OUT)} worldW={1920} shot="hl-rees">
        <Room w={1920} wall="#cfeee0" floor="#c99a6b" />
        <NeonGroup props={reNeon} />
        <P>
          <Card b={RB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={186} t="1971" size={92} c={PAL.navy} /><Row now={now} x={c.x} y={270} t={T8.land} label="A LANDMARK STUDY" size={50} c="#1f7a4d" /><Row now={now} x={c.x} y={344} t={T8.bmj} label="BRITISH MEDICAL JOURNAL" size={38} c="#5a4fcf" /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={148} t={hf ? "NEARLY HALF" : "NEARLY 300"} size={62} c={PAL.navy} />
            {Array.from({ length: 30 }, (_, i) => <g key={i} transform={`translate(${c.x - 252 + (i % 10) * 56} ${198 + Math.floor(i / 10) * 50}) scale(0.5)`}><circle cy={-18} r={19} fill={i < lit ? "#ff9f1c" : hf ? "#dfe5f0" : "#8fc4f5"} /><path d="M -32 40 Q -32 4 0 4 Q 32 4 32 40 Z" fill={i < lit ? "#ff9f1c" : hf ? "#dfe5f0" : "#8fc4f5"} /></g>)}
            <T x={c.x} y={366} t={hf ? now < T8.sensed - 0.1 ? "OF THEM SAID…" : "SENSED THEIR PARTNER" : "WIDOWS AND WIDOWERS"} size={38} c={hf ? "#c25a12" : "#5a6488"} /></g>}
        </P>
        <Rees x={280} y={FEET} scale={CAST_S} facing={1} expression="neutral" leftArm={12} rightArm={now > T8.intv ? 34 : 12} />
        <NameTag x={280} y={150} name="W. DEWI REES" sub="WELSH PHYSICIAN" p={box(now, T8.rees - 0.2)} />
        <Armchair x={980} c="#8fb0ee" c2="#bcd0f8" dir={-1} s={1.5} />
        <Widow x={980} y={FEET} scale={1.5} sitting facing={-1} expression="neutral" leftArm={12} rightArm={12} />
        <Fl now={now} n={45} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.rural - 0.2, T8.half - 0.2, "RURAL WALES"], [T8.sensed, DC.from - 0.1, "A HUSBAND OR WIFE WHO HAD DIED"]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE COTTAGE, two cups
const CO_OUT: CamKey = [DD.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const CottageC: React.FC<Now> = ({ now }) => {
  const seen = ease(now, T8.chair - 0.5, T8.chair + 0.2), felt = ease(now, T8.quiet - 0.3, T8.quiet + 0.5) * (1 - seen), v = now > T8.heard;
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, CO_OUT)} worldW={1920} shot="hl-cottage">
        <Cottage now={now} />
        <Armchair x={COT.widow - 80} c="#7fb7e8" c2="#aed3f3" />
        <Widow x={COT.widow - 80} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T8.still ? "happy" : "neutral"} leftArm={12} rightArm={12} />
        <TeaTable />
        <Armchair x={COT.chair} c="#d9825a" c2="#f0a987" dir={-1} />
        {felt > 0.01 && <Shade x={COT.chair} y={FEET} scale={CAST_S} line sitting facing={-1} c="#b06a1e" o={felt * (0.8 + 0.2 * Math.sin(now * 3))} />}
        {seen > 0.01 && <Shade x={COT.chair} y={FEET} scale={CAST_S} sitting facing={-1} c="#8b6fd0" o={0.92 * seen} />}
        {v && <P>{[0, 1, 2].map((i) => { const q = (now * 1.1 + i / 3) % 1; const r = 56 + q * 62; return <path key={i} d={`M ${985 - r * 0.55} ${455 - r * 0.62} Q ${985 - r} 455 ${985 - r * 0.55} ${455 + r * 0.62}`} fill="none" stroke="#8b6fd0" strokeWidth={11} opacity={ease(now, T8.heard, T8.heard + 0.3) * Math.min(1, 4 * q) * (1 - q)} />; })}</P>}
        <HostR now={now} x={COT.host - 20} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.quiet, T8.still - 0.2, "A QUIET FEELING", C_KEY], [T8.still - 0.1, T8.saw - 0.2, "STILL IN THE ROOM", C_KEY], [T8.saw + 0.2, T8.heard - 0.2, "SEEN IN A FAVORITE CHAIR"], [T8.heard - 0.2, DD.from - 0.2, "OR HEARD: THEIR VOICE"]]} /></Screen>
    </>
  );
};

// ================================================================== D · ONE IN FOUR told anyone
const QB: Fr = { x: 130, y: 84, w: 1010, h: 132 };
const quNeon = [bNeon("qu-board", QB, NEO.pink), frNeon("qu-flow", FLOW_R, NEO.cyan)];
const QU_OUT: CamKey = [DE.from, 1.8, 700, 430];
const MOURN = [250, 505, 760, 1015] as const;
const QuarterD: React.FC<Now> = ({ now }) => {
  const c = mid(QB), h = now > T8.yet + 0.4, tl = now > T8.told - 0.1;
  const disc = (i: number) => {
    const x = MOURN[i], q = pop(now, (h ? T8.yet + 0.45 + i * 0.12 : T8.told - 0.1 + i * 0.12));
    if (!tl) return <T key={i} x={x} y={352} t="?" size={78} c="#e8b27a" />;
    return <Icon key={`${i}${h}`} x={x} y={325} p={q} s={1.1}><circle r={50} fill="#ffffff" />{h ? <path d={HEART} transform="translate(0 2) scale(1.05)" fill={i < 3 ? "#ff6f91" : "#dfe5f0"} /> : i === 0 ? <><path d="M -30 -24 L 30 -24 Q 36 -24 36 -16 L 36 8 Q 36 16 30 16 L 0 16 L -14 32 L -14 16 L -30 16 Q -36 16 -36 8 L -36 -16 Q -36 -24 -30 -24 Z" fill="#ffd23f" />{[-16, 0, 16].map((d) => <circle key={d} cx={d} cy={-4} r={4.4} fill={PAL.ink} stroke="none" />)}</> : <><path d="M -13 -4 L -13 -16 A 13 13 0 0 1 13 -16 L 13 -4" fill="none" strokeWidth={6} /><rect x={-22} y={-4} width={44} height={34} rx={7} fill="#c3cbdd" /></>}</Icon>;
  };
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, QU_OUT)} worldW={1920} shot="hl-quarter">
        <Room w={1920} wall="#ffe3bf" floor="#8fc3dc" />
        <NeonGroup props={quNeon} />
        <P><Card b={QB} /><T x={c.x} y={172} t={h ? "MOST SAID IT HELPED" : "ONLY ABOUT 1 IN 4 TOLD ANYONE"} size={h ? 62 : 50} c={h ? "#1f7a4d" : PAL.navy} /></P>
        <Widow x={MOURN[0]} y={FEET} scale={1.3} facing={1} expression={h ? "happy" : now > T8.fear ? "worried" : "neutral"} leftArm={12} rightArm={12} />
        <Toon x={MOURN[1]} y={FEET} scale={1.3} body="shirt" color="#7bbf8f" trousers="#5b4b3f" hair="bald" hairColor="#c9ccd6" headShape="oval" blinkOffset={11} facing={-1} expression={h ? "happy" : now > T8.fear ? "worried" : "neutral"} leftArm={12} rightArm={12} />
        <Toon x={MOURN[2]} y={FEET} scale={1.3} body="dress" color="#e78ab0" hair="curlybob" hairColor="#c9ccd6" headShape="round" blinkOffset={30} facing={-1} expression={h ? "happy" : now > T8.fear ? "worried" : "neutral"} leftArm={12} rightArm={12} />
        <Toon x={MOURN[3]} y={FEET} scale={1.3} body="hoodie" color="#a3754f" trousers="#4a4e69" hair="short" hairColor="#b9b9c2" glasses headShape="oval" blinkOffset={48} facing={-1} expression={now > T8.fear && !h ? "worried" : "neutral"} leftArm={12} rightArm={12} />
        {MOURN.map((_, i) => disc(i))}
        <Fl now={now} n={48} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.fear, T8.yet - 0.1, "AFRAID OF BEING LAUGHED AT", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE MODEL of one person
const MB: Fr = { x: 84, y: 84, w: 1080, h: 230 };
const moNeon = [bNeon("mo-board", MB, NEO.purple), frNeon("mo-flow", FLOW_R, NEO.orange)];
const MO_OUT: CamKey = [DF.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const ModelE: React.FC<Now> = ({ now }) => {
  const id = `mo${useSid()}`, c = mid(MB);
  const p1 = page(now, DE.from - 1, T8.idea - 0.05), p2 = page(now, T8.idea - 0.05, T8.foot - 0.3), p3 = page(now, T8.foot - 0.3);
  const f = 0.3 * ease(now, T8.built, T8.model + 0.6) + 0.23 * ease(now, T8.foot, T8.foot + 1) + 0.23 * ease(now, T8.key, T8.key + 1) + 0.24 * ease(now, T8.cad, T8.cad + 1);
  const yr = ease(now, T8.years, T8.model);
  const on = now > T8.built, sx = 960, sy = 876, s = 1.4, top = sy - 366 * s;
  const cell = (i: number, t: number, label: string, icon: React.ReactNode) => { const x = MB.x + 180 + i * 360, q = pop(now, t - 0.1); return <g key={label}>{i > 0 && <path d={`M ${x - 180} ${MB.y + 24} L ${x - 180} ${MB.y + MB.h - 24}`} stroke="#cfc6f5" strokeWidth={5} />}{q > 0.01 ? <g transform={`translate(${x} 178) scale(${Math.min(1.05, q)})`}>{icon}</g> : <T x={x} y={206} t="?" size={86} c="#c5b8f5" />}<T x={x} y={288} t={label} size={38} c={PAL.navy} o={ease(now, t - 0.1, t + 0.1)} /></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, MO_OUT)} worldW={1920} shot="hl-model">
        <Room w={1920} wall="#dcd3ff" floor="#8fcfc0" />
        <NeonGroup props={moNeon} />
        <P>
          <Card b={MB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={236} t="WHY?" size={110} c="#5a4fcf" /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={164} t={now > T8.model - 0.1 ? "A MODEL OF ONE PERSON" : "YEARS, EVEN DECADES"} size={54} c={PAL.navy} /><rect x={184} y={204} width={880} height={56} rx={28} fill="#eef0f6" /><rect x={184} y={204} width={Math.max(56, 880 * yr)} height={56} rx={28} fill="#8b7bf0" /></g>}
          {p3 > 0.01 && <g opacity={p3}>
            {cell(0, T8.foot, "FOOTSTEPS", <><path d="M -92 50 L -92 26 L -46 26 L -46 2 L 0 2 L 0 -22 L 46 -22 L 46 -46 L 92 -46 L 92 50 Z" fill="#ffd9a0" />{[[-70, 14], [-24, -10], [22, -34]].map(([x, y], i) => <path key={x} d={`M ${x - 18} ${y + 9} Q ${x - 20} ${y - 6} ${x - 6} ${y - 6} L ${x + 8} ${y} Q ${x + 20} ${y + 2} ${x + 18} ${y + 9} Z`} fill={Math.floor(now * 3) % 3 === i ? "#ff7f50" : "#a3754f"} />)}</>)}
            {cell(1, T8.key, "KEY IN THE LOCK", <><rect x={26} y={-54} width={70} height={104} rx={12} fill="#c3cbdd" /><circle cx={61} cy={-2} r={13} fill={PAL.ink} /><g transform={`translate(${lerp(-26, 0, ease(now, T8.key + 0.6, T8.key + 1.1))} 0)`}><path d="M -40 -2 L 56 -2 M 26 -2 L 26 18 M 42 -2 L 42 14" fill="none" strokeWidth={16} /><path d="M -40 -2 L 56 -2 M 26 -2 L 26 18 M 42 -2 L 42 14" fill="none" stroke="#ffc72e" strokeWidth={10} /><circle cx={-62} cy={-2} r={29} fill="#ffc72e" /><circle cx={-66} cy={-2} r={11} fill="#ffffff" /></g></>)}
            {cell(2, T8.cad, "THEIR VOICE", <>{Array.from({ length: 11 }, (_, i) => { const h = 18 + 40 * Math.abs(Math.sin(now * 5 + i * 0.9)) * (1 - Math.abs(i - 5) / 8); return <rect key={i} x={-94 + i * 17.4} y={-h} width={11} height={h * 2} rx={5.5} fill="#ff7fa8" strokeWidth={2} />; })}</>)}
          </g>}
          <ellipse cx={sx} cy={892} rx={170} ry={26} fill="#fffaf0" />
          {on && [600, 660].map((y, i) => <path key={y} d={`M 520 ${y} Q 670 ${y - 46 + i * 60} 850 ${y - 10}`} fill="none" stroke="#8b7bf0" strokeWidth={8} strokeDasharray="6 30" strokeDashoffset={-now * 110} opacity={ease(now, T8.built, T8.built + 0.4)} />)}
        </P>
        <Shade x={sx} y={sy} scale={s} line c="#7a5bd0" o={ease(now, T8.years, T8.years + 0.6)} />
        <defs><clipPath id={id}><rect x={sx - 200} y={lerp(sy + 4, top, f)} width={400} height={1000} /></clipPath></defs>
        <g clipPath={`url(#${id})`}><Shade x={sx} y={sy} scale={s} c="#8b6fd0" o={0.92} /></g>
        <Brain x={330} y={FEET} scale={1.5} mood={now < T8.idea ? "worried" : "happy"} leftArm={18} rightArm={on ? 58 + 7 * Math.sin(now * 5) : 18} />
        <Fl now={now} n={47} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.built, T8.model - 0.1, "BUILT IN GREAT DETAIL"], [T8.model, T8.foot - 0.1, "A PREDICTIVE MODEL", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE EMPTY ROOM
const UB: Fr = { x: 84, y: 84, w: 1060, h: 280 };
const PT: Fr = { x: 1590, y: 256, w: 270, h: 310 };
const emNeon = [bNeon("em-board", UB, NEO.cyan), bNeon("em-portrait", { x: PT.x - PT.w / 2 - 16, y: PT.y - PT.h / 2 - 16, w: PT.w + 32, h: PT.h + 32 }, NEO.gold)];
const EM_OUT: CamKey = [DG.from, 1.6, PT.x - 140, PT.y + 90];
const EmptyF: React.FC<Now> = ({ now }) => {
  const know = now > T8.und - 0.1, dq = 0.05 + 0.13 * ease(now, T8.deep, T8.emptyEnd + 3);
  const here = 1 - ease(now, T8.diesW, T8.diesW + 0.7), back = ease(now, T8.over - 0.3, T8.over + 0.4);
  const row = (y: number, label: string, gone: boolean, p: number, c: string) => <g key={label}><T x={120} y={y} t={label} size={40} c={PAL.navy} anchor="start" /><rect x={120} y={y + 18} width={640} height={30} rx={15} fill="#eef0f6" /><rect x={120} y={y + 18} width={Math.max(30, 640 * p)} height={30} rx={15} fill={c} /><rect x={806} y={y - 34} width={300} height={82} rx={18} fill={gone ? "#e3e8f2" : "#fff2a8"} /><T x={956} y={y + 24} t={gone ? "GONE" : "STILL HERE"} size={42} c={gone ? "#5a6488" : "#c25a12"} /></g>;
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, EM_OUT)} worldW={1920} shot="hl-empty">
        <Room w={1920} wall="#ffdcd2" floor="#b99ae0" />
        <NeonGroup props={emNeon} />
        <P>
          <Card b={UB} />{row(156, "CONSCIOUS MIND", know, know ? ease(now, T8.und - 0.1, T8.imm + 0.3) : 0.05, "#5fc980")}{row(286, "DEEP PREDICTIONS", false, dq, "#ff9f45")}
          <rect x={PT.x - PT.w / 2 - 16} y={PT.y - PT.h / 2 - 16} width={PT.w + 32} height={PT.h + 32} rx={12} fill="#c98f55" /><rect x={PT.x - PT.w / 2} y={PT.y - PT.h / 2} width={PT.w} height={PT.h} rx={6} fill="#fff4dc" />
          <path d={`M ${PT.x - 100} ${PT.y + 154} Q ${PT.x - 100} ${PT.y + 62} ${PT.x} ${PT.y + 58} Q ${PT.x + 100} ${PT.y + 62} ${PT.x + 100} ${PT.y + 154} Z`} fill="#8b6fd0" /><rect x={PT.x - 17} y={PT.y + 28} width={34} height={40} fill="#8b6fd0" stroke="none" /><ellipse cx={PT.x} cy={PT.y - 28} rx={56} ry={68} fill="#8b6fd0" />
        </P>
        <Armchair x={960} c="#5fb5a0" c2="#93d6c5" dir={-1} s={1.5} />
        {here > 0.01 && <Shade x={960} y={FEET} scale={1.5} sitting facing={-1} c="#8b6fd0" o={0.92 * here} />}
        {back > 0.01 && <Shade x={960} y={FEET} scale={1.5} sitting facing={-1} c="#8b6fd0" o={back * (0.78 + 0.14 * Math.sin(now * 4))} />}
        <Brain x={330} y={FEET} scale={1.5} mood={now > T8.diesW && now < T8.quietM ? "worried" : now > T8.over ? "shock" : "neutral"} leftArm={18} rightArm={18} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.und, T8.deep - 0.3, "UNDERSTANDS AT ONCE", C_GOOD], [T8.longer - 0.3, T8.quietM - 0.1, "TAKES MUCH LONGER", C_WARN], [T8.expect, T8.over - 0.2, "THE BRAIN STILL EXPECTS THEM", C_KEY], [T8.over, DG.from - 0.1, "FOR A MOMENT, THEY ARE THERE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== G · LUHRMANN, 2014
const LB: Fr = { x: 560, y: 76, w: 660, h: 312 };
const JB: Fr = { x: 1390, y: 104, w: 400, h: 310 };
const luNeon = [bNeon("lu-board", LB, NEO.gold), bNeon("lu-journal", JB, NEO.pink)];
const LU_OUT: CamKey = [DH.from, 1.5, mid(LB).x, mid(LB).y + 90];
/** the three study groups: plain modern clothes */
const American: React.FC<{ readonly x: number; readonly s: number; readonly f: 1 | -1; readonly e: "neutral" | "happy" | "worried" | "shock" }> = ({ x, s, f, e }) => <Toon x={x} y={FEET} scale={s} body="hoodie" color="#e0786a" trousers="#4a5a80" hair="swoop" hairColor="#a8672e" headShape="oval" blinkOffset={13} facing={f} expression={e} leftArm={12} rightArm={12} />;
const Ghanaian: typeof American = ({ x, s, f, e }) => <Toon x={x} y={FEET} scale={s} body="dress" color="#ffb52e" hair="curly" hairColor="#2b1d18" headShape="round" blinkOffset={27} facing={f} expression={e} leftArm={12} rightArm={12} />;
const Indian: typeof American = ({ x, s, f, e }) => <Toon x={x} y={FEET} scale={s} body="shirt" color="#4fb58a" trousers="#5b4b3f" hair="short" hairColor="#241a16" headShape="oval" blinkOffset={44} facing={f} expression={e} leftArm={12} rightArm={12} />;
const LuhrmannG: React.FC<Now> = ({ now }) => {
  const c = mid(LB), j = mid(JB), p1 = page(now, DG.from - 1, T8.ill - 0.2), p2 = page(now, T8.ill - 0.2);
  const col = (x: number, t: number, k: "us" | "gh" | "in", n: string) => { const q = pop(now, t - 0.1); return <g key={k}>{q > 0.01 ? <g transform={`translate(${x} 200) scale(${Math.min(1.05, q)})`}><Flag x={0} y={0} k={k} /></g> : <T x={x} y={228} t="?" size={80} c="#f0d48a" />}<g opacity={ease(now, t - 0.1, t + 0.1)}><T x={x} y={284} t={n} size={38} c={PAL.navy} /><T x={x} y={360} t="20" size={62} c="#c25a12" /></g></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, LU_OUT)} worldW={1920} shot="hl-luhrmann">
        <Room w={1920} wall="#c9f0f5" floor="#e8b88a" />
        <NeonGroup props={luNeon} />
        <P>
          <Card b={LB} />
          {p1 > 0.01 && <g opacity={p1}><path d="M 690 144 L 920 144 Q 944 144 944 168 L 944 238 Q 944 262 920 262 L 800 262 L 768 296 L 764 262 L 690 262 Q 666 262 666 238 L 666 168 Q 666 144 690 144 Z" fill="#e6dcff" />{Array.from({ length: 9 }, (_, i) => { const h = 12 + 30 * Math.abs(Math.sin(now * 5 + i)); return <rect key={i} x={706 + i * 23} y={203 - h} width={13} height={h * 2} rx={6} fill="#8b6fd0" strokeWidth={2} />; })}<T x={1070} y={238} t="= ?" size={92} c="#5a4fcf" /><Row now={now} x={c.x} y={360} t={T8.cult} label="IT DEPENDS ON CULTURE" size={44} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={132} t="SERIOUS PSYCHOTIC ILLNESS" size={36} c={PAL.navy} />{col(676, T8.us, "us", "U.S.")}{col(890, T8.gh, "gh", "GHANA")}{col(1104, T8.ind, "in", "INDIA")}</g>}
          <Card b={JB} /><rect x={JB.x} y={JB.y} width={34} height={JB.h} rx={12} fill="#ff8fa8" /><T x={j.x + 14} y={204} t={now > T8.y2014 ? "2014" : "?"} size={84} c={now > T8.y2014 ? PAL.navy : "#ffb9d2"} /><Row now={now} x={j.x + 14} y={290} t={T8.bjp} label="BRITISH JOURNAL" size={34} c="#5a4fcf" /><T x={j.x + 14} y={346} t="OF PSYCHIATRY" size={34} c="#5a4fcf" o={ease(now, T8.bjp - 0.1, T8.bjp + 0.1)} />
        </P>
        <Luhrmann x={280} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={12} rightArm={now > T8.hv ? 34 : 12} />
        <NameTag x={290} y={108} name="TANYA LUHRMANN" sub="ANTHROPOLOGIST" p={box(now, T8.tanya - 0.2)} />
        <American x={676} s={1.2} f={-1} e="neutral" /><Ghanaian x={890} s={1.2} f={-1} e="neutral" /><Indian x={1104} s={1.2} f={-1} e="neutral" />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.stan, T8.tanya - 0.1, "FROM STANFORD"], [T8.hv, T8.twenty - 0.1, "PEOPLE WHO HEARD VOICES"], [T8.twenty, DH.from - 0.3, "20 PEOPLE IN EACH COUNTRY", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== H · TWO KINDS OF VOICES
const V1: Fr = { x: 84, y: 76, w: 470, h: 300 };
const V2: Fr = { x: 640, y: 76, w: 540, h: 300 };
const voNeon = [bNeon("vo-us", V1, NEO.cyan), bNeon("vo-gi", V2, NEO.gold), frNeon("vo-flow", FLOW_R, NEO.pink)];
const VO_OUT: CamKey = [DJ.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const VoicesH: React.FC<Now> = ({ now }) => {
  const a = mid(V1), b = mid(V2), cold = now > T8.viol, warm = now > T8.rel;
  return (
    <>
      <SafeShot now={now} keys={hold(DH.to, DJ.from, VO_OUT)} worldW={1920} shot="hl-voices">
        <Room w={1920} wall="#e2f3c4" floor="#a9b8ee" />
        <NeonGroup props={voNeon} />
        <P>
          <Card b={V1} fill="#eaf4ff" /><Flag x={164} y={126} k="us" s={0.72} /><T x={a.x + 56} y={142} t="AMERICANS" size={42} c={PAL.navy} />
          <Row now={now} x={a.x} y={210} t={T8.viol} label="VIOLENT" c="#b23a2a" /><Row now={now} x={a.x} y={280} t={T8.intr} label="INTRUSIVE" c="#b23a2a" /><Row now={now} x={a.x} y={350} t={T8.broken} label="A BROKEN BRAIN" c="#b23a2a" size={44} />
          <Card b={V2} fill="#fff8e2" /><Flag x={706} y={126} k="gh" s={0.72} /><Flag x={1114} y={126} k="in" s={0.72} /><T x={b.x} y={140} t="GHANA + INDIA" size={36} c={PAL.navy} />
          <Row now={now} x={b.x} y={210} t={T8.play} label="PLAYFUL" c="#1f7a4d" /><Row now={now} x={b.x} y={280} t={T8.famr} label="FAMILIAR" c="#1f7a4d" /><Row now={now} x={b.x} y={350} t={T8.adv} label="FAMILY ADVICE" c="#1f7a4d" />
          {cold && [-1, 1].map((d) => <g key={d} opacity={0.75 + 0.25 * Math.sin(now * 12 + d)}><path d={`M ${319 + d * 118} 470 l ${d * 30} 34 l ${-d * 22} 12 l ${d * 32} 40`} fill="none" strokeWidth={15} /><path d={`M ${319 + d * 118} 470 l ${d * 30} 34 l ${-d * 22} 12 l ${d * 32} 40`} fill="none" stroke="#4d92f0" strokeWidth={9} /></g>)}
          {warm && [0, 1, 2].map((i) => { const q = (now * 0.5 + i / 3) % 1; return <path key={i} d={HEART} transform={`translate(${910 + 22 * Math.sin(now * 2 + i * 2)} ${640 - q * 170}) scale(0.8)`} fill="#ffb52e" opacity={Math.min(1, 5 * q) * Math.min(1, 4 * (1 - q)) * ease(now, T8.rel, T8.rel + 0.4)} />; })}
        </P>
        <American x={319} s={1.25} f={1} e={cold ? "shock" : "neutral"} />
        <Ghanaian x={770} s={1.25} f={1} e={warm ? "happy" : "neutral"} /><Indian x={1050} s={1.25} f={-1} e={warm ? "happy" : "neutral"} />
        <Fl now={now} n={49} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.often, T8.many - 0.2, "MORE OFTEN DESCRIBED AS…", C_WARN], [T8.many, T8.rel - 0.1, "MANY PEOPLE HERE:", C_GOOD], [T8.rel, DJ.from - 0.45, "A RELATIONSHIP", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== J · THE STORY WE TELL
const SB: Fr = { x: 190, y: 84, w: 900, h: 260 };
export const BOOK: Fr = { x: 1580, y: 256, w: 460, h: 300 };
export const STORY_KEYS: readonly CamKey[] = [[DJ.to, 1.0, 960, 540], [STORY_OUT.from - 0.6, 1.0, 960, 540], [STORY_OUT.from, 1.5, BOOK.x - 160, BOOK.y + 110]];
const stNeon = [bNeon("st-board", SB, NEO.purple), bNeon("st-book", { x: BOOK.x - BOOK.w / 2, y: BOOK.y - BOOK.h / 2, w: BOOK.w, h: BOOK.h }, NEO.gold)];
const METER = ["#ff6f61", "#ff9f45", "#ffd23f", "#b9dc6a", "#5fc980"] as const;
export const StoryJ: React.FC<Now> = ({ now }) => {
  const c = mid(SB), sw = Math.sin((now - T8.bio) * 2.1) * 0.12;
  const k = 0.5 + sw * (1 - ease(now, T8.terr - 0.4, T8.terr)) - 0.4 * ease(now, T8.terr - 0.2, T8.terr + 0.3) + 0.8 * ease(now, T8.peace - 0.1, T8.peace + 0.45);
  const st = ease(now, T8.story - 0.2, T8.story + 0.3), bw = BOOK.w / 2;
  return (
    <>
      <SafeShot now={now} keys={STORY_KEYS} worldW={1920} shot="hl-story">
        <Room w={1920} wall="#ffe9a8" floor="#7fc7b8" />
        <NeonGroup props={stNeon} />
        <P>
          <Card b={SB} /><T x={c.x} y={158} t={now > T8.story - 0.1 ? "THE STORY WE TELL OURSELVES" : now > T8.univ - 0.1 ? "THE SAME BIOLOGY" : "THE BIOLOGY"} size={46} c={PAL.navy} />
          {METER.map((m, i) => <rect key={m} x={SB.x + 80 + i * 148} y={212} width={148} height={46} fill={m} />)}
          <path d="M -24 -30 L 24 -30 L 0 8 Z" transform={`translate(${SB.x + 80 + 740 * k} 210)`} fill={PAL.ink} />
          <T x={SB.x + 200} y={316} t="TERRIFYING" size={40} c="#b23a2a" /><T x={SB.x + 710} y={316} t="PEACEFUL" size={40} c="#1f7a4d" />
          <rect x={BOOK.x - bw} y={BOOK.y - 150} width={BOOK.w} height={300} rx={16} fill="#8b5bb0" />
          {[-1, 1].map((d) => <path key={d} d={`M ${BOOK.x} ${BOOK.y - 118} Q ${BOOK.x + d * 100} ${BOOK.y - 146} ${BOOK.x + d * (bw - 18)} ${BOOK.y - 124} L ${BOOK.x + d * (bw - 18)} ${BOOK.y + 124} Q ${BOOK.x + d * 100} ${BOOK.y + 102} ${BOOK.x} ${BOOK.y + 130} Z`} fill="#fffaf0" />)}
          {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M ${BOOK.x + d * 112 - 66} ${BOOK.y + 34 + i * 24} L ${BOOK.x + d * 112 + (i === 2 ? 20 : 66)} ${BOOK.y + 34 + i * 24}`} stroke="#d5c7ae" strokeWidth={7} />))}
          {st > 0.01 && <g opacity={st}><path d={`M ${BOOK.x - 172} ${BOOK.y - 40} l 24 -44 l 24 44 l 24 -44 l 24 44 l 24 -44`} fill="none" stroke="#d8342c" strokeWidth={11} /><path d={HEART} transform={`translate(${BOOK.x + 112} ${BOOK.y - 54}) scale(1.5)`} fill="#5fc980" strokeWidth={2} /></g>}
        </P>
        <Brain x={430} y={FEET} scale={1.5} mood={now > T8.terr - 0.1 && now < T8.peace ? "worried" : "happy"} leftArm={18} rightArm={18} />
        <Ethan x={960} y={FEET} scale={1.3} facing={1} expression={now > T8.peace ? "happy" : now > T8.terr - 0.1 ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.univ, T8.story - 0.2, "THE SAME FOR EVERYONE", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT8_SCENES = [
  crossScene("hl-dive-paint", DA.from, DA.to, { outer: BlankH, inner: ClimbA, portal: gr(PAINT_KEYS, DA.from, PAINT, 12), flash: null }),
  mkScene("hl-climb7", DA.to, DB.from, ClimbA),
  crossScene("hl-dive-step7", DB.from, DB.to, { outer: ClimbA, inner: ReesB, portal: gr(CLK, DB.from, STEP7, 6), flash: null }),
  mkScene("hl-rees", DB.to, DC.from, ReesB),
  crossScene("hl-dive-wales", DC.from, DC.to, { outer: ReesB, inner: CottageC, portal: gr([RE_OUT], DC.from, FLOW_R), flash: null }),
  mkScene("hl-cottage", DC.to, DD.from, CottageC),
  crossScene("hl-dive-chair", DD.from, DD.to, { outer: CottageC, inner: QuarterD, portal: gr([CO_OUT], DD.from, FLOW_R), flash: null }),
  mkScene("hl-quarter", DD.to, DE.from, QuarterD),
  crossScene("hl-dive-helped", DE.from, DE.to, { outer: QuarterD, inner: ModelE, portal: gateCircle([QU_OUT], DE.from, 1920, 505, 325, 52), flash: null }),
  mkScene("hl-model", DE.to, DF.from, ModelE),
  crossScene("hl-dive-door", DF.from, DF.to, { outer: ModelE, inner: EmptyF, portal: gr([MO_OUT], DF.from, FLOW_R), flash: null }),
  mkScene("hl-empty", DF.to, DG.from, EmptyF),
  crossScene("hl-dive-portrait", DG.from, DG.to, { outer: EmptyF, inner: LuhrmannG, portal: gr([EM_OUT], DG.from, PT, 6), flash: null }),
  mkScene("hl-luhrmann", DG.to, DH.from, LuhrmannG),
  crossScene("hl-dive-countries", DH.from, DH.to, { outer: LuhrmannG, inner: VoicesH, portal: gr([LU_OUT], DH.from, mid(LB), 18), flash: null }),
  mkScene("hl-voices", DH.to, DJ.from, VoicesH),
  crossScene("hl-dive-chairs", DJ.from, DJ.to, { outer: VoicesH, inner: StoryJ, portal: gr([VO_OUT], DJ.from, FLOW_R), flash: null }),
  mkScene("hl-story", DJ.to, STORY_OUT.from, StoryJ),
];

export const ACT8_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.7), cue(T8.seven + 0.1, "ding", 0.3), cue(T8.eyes - 0.1, "pop"), cue(T8.heart - 0.1, "heartbeat", 0.45), cue(T8.voices - 0.1, "pop"), cue(T8.pres - 0.1, "pop-small"), cue(DB.from, "whoosh", 0.7),
  cue(T8.y1971 + 0.1, "pop-small"), cue(T8.welsh, "click"), cue(T8.rees - 0.2, "click"), cue(T8.land - 0.1, "marker", 0.45), cue(T8.bmj - 0.1, "marker", 0.4), cue(T8.nearly - 0.1, "swipe", 0.4), cue(T8.rural, "pop-small"), cue(T8.half - 0.1, "ding", 0.3), cue(T8.sensed, "pop-small"), cue(DC.from, "whoosh", 0.7),
  cue(T8.most, "clink", 0.3), cue(T8.quiet - 0.2, "sparkle-twinkle", 0.3), cue(T8.still, "pop-small"), cue(T8.saw, "click"), cue(T8.chair - 0.4, "whoosh-soft", 0.7), cue(T8.heard, "pop"), cue(DD.from, "whoosh", 0.7),
  cue(T8.four, "click"), cue(T8.told - 0.1, "pop"), cue(T8.told + 0.3, "pop-small"), cue(T8.fear, "pop-small"), cue(T8.laughed, "click"), cue(T8.yet + 0.4, "ding", 0.3), cue(T8.helped - 0.1, "pop"), cue(DE.from, "whoosh", 0.7),
  cue(T8.why, "pop"), cue(T8.idea - 0.05, "swipe", 0.4), cue(T8.years, "click"), cue(T8.built, "pop-small"), cue(T8.model - 0.1, "marker", 0.45), cue(T8.foot - 0.1, "footsteps", 0.35), cue(T8.key + 0.6, "clink", 0.35), cue(T8.cad - 0.1, "pop"), cue(DF.from, "whoosh", 0.7),
  cue(T8.dies, "pop-small"), cue(T8.diesW, "whoosh-soft", 0.7), cue(T8.und - 0.1, "click"), cue(T8.imm, "pop-small"), cue(T8.deep, "pop-small"), cue(T8.longer - 0.3, "clock-tick", 0.4), cue(T8.quietM, "click"), cue(T8.expect, "pop-small"), cue(T8.over - 0.2, "sparkle-twinkle", 0.3), cue(DG.from, "whoosh", 0.7),
  cue(T8.how, "pop-small"), cue(T8.inner, "click"), cue(T8.cult - 0.1, "marker", 0.45), cue(T8.y2014, "pop"), cue(T8.stan, "click"), cue(T8.tanya - 0.2, "pop"), cue(T8.bjp - 0.1, "marker", 0.4), cue(T8.ill - 0.2, "swipe", 0.4), cue(T8.hv, "pop-small"), cue(T8.us - 0.1, "pop"), cue(T8.gh - 0.1, "click"), cue(T8.ind - 0.1, "pop"), cue(DH.from, "whoosh", 0.7),
  cue(T8.often, "pop-small"), cue(T8.viol, "neuron-zap", 0.3), cue(T8.intr, "click"), cue(T8.broken, "pop"), cue(T8.many, "click"), cue(T8.rel, "ding", 0.3), cue(T8.play, "pop"), cue(T8.famr, "click"), cue(T8.adv, "pop"), cue(DJ.from, "whoosh", 0.7),
  cue(T8.bio, "pop-small"), cue(T8.univ - 0.1, "marker", 0.4), cue(T8.story - 0.2, "swipe", 0.4), cue(T8.terr - 0.2, "whoosh-soft", 0.7), cue(T8.peace - 0.1, "sparkle-twinkle", 0.3),
];
