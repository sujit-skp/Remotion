// Story 18.3 · ACT 7 = PART 7, LEVEL SIX: Charles Bonnet Syndrome ("At Level Six…" → "…refusing to accept a blank screen.")
//  A  CLIMB — step 6: razor-sharp, full-colour, and you know it is not real → through step 6 →
//  B  THE STUDY, 1760 — Bonnet (photo) and his grandfather Lullin, cataracts → through the clouded eye →
//  C  THE SALON — tiny people, a carriage, birds, tapestries (Flow s40, s41) → through the carriage picture →
//  D  THE CLINIC — Oliver Sacks (photo) and his patients (Flow s42) →
//  E  THE VISUAL SYSTEM — no clear signals, neurons fire on their own (McGill photo) → through the brain →
//  F  THE CELL — the prisoner's cinema (Flow s43) → through the barred window →
//  G  THE SECRET — 1 in 10 sees things, 1 in 100 admits it (Sacks photo) → into the one lit dot →
//  H  THE BLANK SCREEN — a healthy brain paints it (Flow s44). Part 8 opens with the dive through the painted screen.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { BodyMapE, MAP_GATE, MAP_KEYS, MAP_OUT } from "./act6";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Doctor, Ethan, Gent, Lady, Lullin, PAL, Toon, Wear, Widow } from "./lib/cast";
import { T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp } from "./lib/neon";
import { Armchair, Bird, CLIMB, Carriage, Climb, SALON, Salon, stepTop, stepX } from "./lib/places";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page, phNeon } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = MAP_OUT.from;
const a7 = (p: string, k = S) => at(p, k);
const e7 = (p: string, k = S) => endOf(p, k);
export const T7 = {
  six: a7("At Level Six"), sharp: a7("razor-sharp"), full: a7("full-color"), det: a7("shockingly detailed"), lucid: a7("completely lucid"), know: a7("knows they"), cbs: a7("Charles Bonnet Syndrome"), cbsEnd: e7("Bonnet Syndrome"),
  y1760: a7("In 1760"), bon: a7("Charles Bonnet documented"), grand: a7("his grandfather"), lul: a7("Charles Lullin"), ninety: a7("almost ninety"), shp: a7("was sharp"), rat: a7("rational,"), ment: a7("mentally healthy"), cat: a7("after cataracts"), lost: a7("lost most"), lostEnd: e7("his eyesight"),
  fade: a7("his vision faded"), fill: a7("suddenly filled"), hyper: a7("hyper-vivid"), men: a7("miniature men"), stroll: a7("strolling across"), carr: a7("ornate carriages"), birds: a7("birds perched"), tap: a7("intricate tapestries"), never: a7("never once believed"), eyes: a7("eyes were failing"), calm: a7("calm curiosity"), calmEnd: e7("calm curiosity"),
  cent: a7("Centuries later"), sacks: a7("Oliver Sacks"), wide: a7("wide public"), pat: a7("describing patients"), mac: a7("macular degeneration"), cat2: a7("cataracts who"), saw: a7("saw everything"), east: a7("Eastern dress"), toon: a7("cartoon figures"), toonEnd: e7("cartoon figures"),
  lead: a7("The leading"), same: a7("the same principle"), mcg: a7("the McGill"), local: a7("happening locally"), vsys: a7("inside the visual"), stop: a7("When the eyes stop"), cortex: a7("to the visual cortex"), hungry: a7("hungry visual"), fire: a7("begin firing"), own: a7("on their own"), rel: a7("release hallucinations"), relEnd: e7("release hallucinations"),
  close: a7("closely related"), cinema: a7("prisoner's cinema"), lights: a7("shifting lights"), figs: a7("figures reported"), black: a7("pitch-black"), cellsEnd: e7("pitch-black cells"),
  terr: a7("are terrified"), minds: a7("losing their minds"), hide: a7("they hide"), fam: a7("from their families"), docs: a7("and doctors"), ten: a7("one in ten"), hund: a7("one in a hundred"), hundEnd: e7("admits it"),
  yet: a7("Yet Charles"), psy: a7("not a psychiatric"), healthy: a7("a healthy visual"), refuse: a7("refusing to"), blank: a7("a blank screen"), end: e7("a blank screen"),
};
/** Part 8 opens with the dive through the painted screen. */
export const PAINT_OUT = { from: T7.end + 0.05, to: T7.end + 0.9 };
export const ACT7_END = PAINT_OUT.from;
const DA = MAP_OUT, DB = D(T7.cbsEnd), DC = D(T7.lostEnd), DD = D(T7.calmEnd), DE = D(T7.toonEnd), DF = D(T7.relEnd), DG = D(T7.cellsEnd), DH = D(T7.hundEnd, 0.5);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
const picPop = (now: number, t: number) => (now < t ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t)));
/** a front-view eye, 200 wide; cloud 0–1 = cataract, spot 0–1 = dark centre */
const Eye: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cloud?: number; readonly spot?: number; readonly c?: string }> = ({ x, y, s = 1, cloud = 0, spot = 0, c = "#4d92f0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -100 0 Q 0 -96 100 0 Q 0 96 -100 0 Z" fill="#ffffff" /><circle r={42} fill={c} /><circle r={19} fill={PAL.ink} /><circle cx={-13} cy={-14} r={8} fill="#ffffff" stroke="none" />
    {cloud > 0.01 && <circle r={42} fill="#e8eef5" opacity={0.86 * cloud} stroke="none" />}{spot > 0.01 && <ellipse rx={30} ry={26} fill="#3a3f55" opacity={0.92 * spot} stroke="none" />}
  </g>
);
const Bench: React.FC<{ readonly x: number; readonly w: number; readonly y: number; readonly c: string; readonly leg: string }> = ({ x, w, y, c, leg }) => <P>{[-1, 1].map((d) => <rect key={d} x={x + d * (w / 2 - 44) - 12} y={y + 20} width={24} height={FEET - y - 22} fill={leg} />)}<rect x={x - w / 2} y={y} width={w} height={26} rx={9} fill={c} /></P>;

// ================================================================== A · THE CLIMB, step 6
const CLK: readonly CamKey[] = [[DA.to, 1.0, 960, 540], [DB.from - 0.6, 1.0, 960, 540], [DB.from, 1.6, stepX(6), 660]];
const STEP6: Fr = { x: stepX(6), y: (stepTop(6) + FEET) / 2 + 4, w: CLIMB.w - 8, h: FEET - stepTop(6) - 24 };
const ClimbA: React.FC<Now> = ({ now }) => {
  const lit = now > T7.six ? 6 : 5, up = ease(now, T7.six + 0.1, T7.six + 0.7);
  const x = lerp(stepX(5), stepX(6), up), y = lerp(stepTop(5), stepTop(6), up) - 4 - 40 * Math.sin(Math.PI * up);
  const chip = (cx: number, t: number, label: string, fill: string) => { const q = pop(now, t - 0.1); return q > 0.01 && <g key={label} transform={`translate(${cx} 150) scale(${Math.min(1.04, q)})`}><rect x={-160} y={-52} width={320} height={104} rx={18} fill={fill} /><T x={0} y={15} t={label} size={42} c={PAL.navy} /></g>; };
  const q = pop(now, T7.lucid - 0.1);
  return (
    <>
      <SafeShot now={now} keys={CLK} worldW={1920} shot="hl-climb6">
        <Climb now={now} lit={lit} on={lit} cloud={false} />
        <Ethan x={x} y={y} scale={0.86} facing={1} expression={now > T7.sharp && now < T7.lucid ? "shock" : now > T7.know ? "happy" : "neutral"} rightArm={14} leftArm={14} />
        <P>
          {chip(244, T7.sharp, "RAZOR-SHARP", "#ffffff")}{chip(590, T7.full, "FULL COLOR", "#ffd9ec")}{chip(936, T7.det, "DETAILED", "#d8f5e6")}
          {q > 0.01 && <g transform={`translate(590 306) scale(${Math.min(1.04, q)})`}><rect x={-370} y={-64} width={740} height={128} rx={20} fill="#fff2a8" /><g transform="translate(-296 0) scale(1.2)"><circle r={33} fill={PAL.good} /><path d="M -14 1 L -4 12 L 16 -11" fill="none" stroke="#ffffff" strokeWidth={7} /></g><T x={48} y={16} t={now > T7.know - 0.1 ? "KNOWS IT IS NOT REAL" : "COMPLETELY LUCID"} size={46} c={PAL.navy} /></g>}
        </P>
        <HostR now={now} x={CLIMB.host} y={FEET + 20} wow={now > T7.sharp && now < T7.lucid} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.six + 0.1, T7.sharp - 0.1, "LEVEL 6", C_KEY], [T7.cbs - 0.1, DB.from - 0.3, "CHARLES BONNET SYNDROME", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE STUDY, 1760
const BP: Fr = { x: 252, y: 272, w: 264, h: 324 };
const FB: Fr = { x: 470, y: 92, w: 470, h: 400 };
const EY = { x: 1590, y: 250, r: 150 };
const stuNeon = [phNeon("stu-bonnet", BP, NEO.gold), bNeon("stu-board", FB, NEO.cyan), circleProp("stu-eye", EY.x, EY.y, EY.r + 18, NEO.pink)];
const ST_OUT: CamKey = [DC.from, 1.7, EY.x - 200, EY.y + 90];
const StudyB: React.FC<Now> = ({ now }) => {
  const c = mid(FB), p1 = page(now, DB.from - 1, T7.shp - 0.1), p2 = page(now, T7.shp - 0.1);
  const cl = ease(now, T7.cat - 0.1, T7.lost + 0.6);
  const row = (y: number, t: number, label: string) => { const k = ease(now, t - 0.1, t + 0.1); return <g key={label}><g transform={`translate(536 ${y - 16}) scale(0.95)`}><circle r={33} fill={k > 0.5 ? PAL.good : "#eef0f6"} />{k > 0.5 ? <path d="M -14 1 L -4 12 L 16 -11" fill="none" stroke="#ffffff" strokeWidth={7} /> : <T x={0} y={15} t="?" size={42} c="#b9c0d2" />}</g><g opacity={k}><T x={750} y={y} t={label} size={46} c={PAL.navy} /></g></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, ST_OUT)} worldW={1920} shot="hl-study">
        <Room w={1920} wall="#cfe8d5" floor="#c98f66" />
        <NeonGroup props={stuNeon} />
        <Framed item={ARCHIVE.bonnet} {...BP} p={1} t={0} label="CHARLES BONNET" />
        <Bench x={420} w={640} y={692} c="#a8683f" leg="#8a5230" />
        <P>
          <path d="M 250 688 Q 330 646 412 688 Q 494 646 574 688 L 574 672 Q 494 628 412 668 Q 330 628 250 672 Z" fill="#fffaf0" />{[0, 1].map((i) => <path key={i} d={`M ${278 + i * 164} ${664} Q ${330 + i * 164} ${646} ${386 + i * 164} ${664}`} fill="none" stroke="#b9a98a" strokeWidth={4} />)}
          <path d="M 646 690 L 640 656 L 684 656 L 678 690 Z" fill="#35507f" /><path d="M 660 656 Q 668 590 720 560 Q 716 620 668 656 Z" fill="#ffffff" />
          <Card b={FB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={190} t="1760" size={88} c={PAL.navy} /><T x={c.x} y={400} t="?" size={180} c="#8fd8e6" o={1 - ease(now, T7.grand - 0.3, T7.grand - 0.1)} /><g opacity={ease(now, T7.grand - 0.1, T7.grand + 0.1)}><T x={c.x} y={266} t="HIS GRANDFATHER" size={46} c="#5a4fcf" /></g><g opacity={ease(now, T7.lul - 0.1, T7.lul + 0.1)}><T x={c.x} y={350} t="CHARLES LULLIN" size={52} c={PAL.navy} /></g><g opacity={ease(now, T7.ninety - 0.1, T7.ninety + 0.1)}><rect x={c.x - 160} y={386} width={320} height={76} rx={16} fill="#fff2a8" /><T x={c.x} y={440} t="ALMOST 90" size={48} c={PAL.navy} /></g></g>}
          {p2 > 0.01 && <g opacity={p2}>{row(200, T7.shp + 0.1, "SHARP")}{row(310, T7.rat, "RATIONAL")}{row(420, T7.ment, "HEALTHY MIND")}</g>}
          <circle cx={EY.x} cy={EY.y} r={EY.r} fill="#ffe3d2" /><Eye x={EY.x} y={EY.y} s={1.24} cloud={cl} />
        </P>
        <Armchair x={1180} c="#e0786a" c2="#f2a698" />
        <Lullin x={1180} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T7.shp && now < T7.cat ? "happy" : "neutral"} leftArm={12} rightArm={12} />
        <Wear x={1180} y={FEET} sitting kind="cravat" />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.bon - 0.2, T7.grand - 0.2, "A SWISS NATURALIST"], [T7.cat, T7.lost - 0.1, "CATARACTS", C_WARN], [T7.lost, DC.from - 0.3, "MOST OF HIS SIGHT: GONE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE SALON fills with visions
const SA_OUT: CamKey = [DD.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const Tapestry: React.FC<{ readonly x: number; readonly k: number; readonly c: string; readonly c2: string }> = ({ x, k, c, c2 }) => { const h = 470 * k; return h > 4 ? <P><g transform={`translate(${x} 60)`}><rect x={-112} y={-14} width={224} height={16} rx={8} fill="#a8683f" /><rect x={-96} y={0} width={192} height={h} fill={c} /><rect x={-80} y={14} width={160} height={Math.max(0, h - 28)} fill="none" stroke={c2} strokeWidth={6} />{[95, 235, 375].map((y) => y < h - 60 && <g key={y} transform={`translate(0 ${y})`}><path d="M 0 -52 L 46 0 L 0 52 L -46 0 Z" fill={c2} /><circle r={18} fill={c} /></g>)}{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${-88 + i * 22} ${h} L ${-88 + i * 22} ${h + 18}`} stroke={c2} strokeWidth={6} />)}</g></P> : null; };
const SalonC: React.FC<Now> = ({ now }) => {
  const k = ease(now, T7.tap - 0.2, T7.tap + 1.0);
  const walk = Math.max(0, now - T7.men), st = now > T7.men && now < T7.never - 0.4;
  const mx = 660 + Math.min(96, walk * 22), sp = pop(now, T7.men - 0.1);
  const cx = lerp(1660, 1190, ease(now, T7.carr - 0.2, T7.carr + 2.4)), co = ease(now, T7.carr - 0.2, T7.carr + 0.1);
  const bird = (t: number) => pop(now, T7.birds - 0.1 + t);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, SA_OUT)} worldW={1920} shot="hl-salon">
        <Salon now={now} photo={false} pic={now < T7.carr - 0.1 ? 40 : 41} picP={now < T7.fill - 0.1 ? 0 : picPop(now, now < T7.carr - 0.1 ? T7.fill - 0.1 : T7.carr - 0.1)}>
          <Tapestry x={760} k={k} c="#7a5bc0" c2="#ffd23f" /><Tapestry x={1090} k={ease(now, T7.tap + 0.1, T7.tap + 1.3)} c="#2f9f8f" c2="#ffd9c2" />
        </Salon>
        {now < T7.fill && <P><rect x={FLOW_R.x - 252} y={FLOW_R.y - 147} width={504} height={294} rx={12} fill="#ffffff" /><T x={FLOW_R.x} y={FLOW_R.y + 58} t="?" size={170} c="#ffd98a" /></P>}
        <P><path d={`M 640 ${FEET - 6} L 640 ${FEET - 30} M 1200 ${FEET - 6} L 1200 ${FEET - 30}`} strokeWidth={26} stroke="#7a4526" /><rect x={600} y={640} width={640} height={240} rx={12} fill="#b5713f" />{[0, 1, 2].map((i) => <g key={i}><rect x={622 + i * 204} y={666} width={188} height={188} rx={8} fill="#cf8a54" /><circle cx={716 + i * 204} cy={760} r={9} fill="#ffd23f" /></g>)}<rect x={586} y={624} width={668} height={24} rx={8} fill="#9a5c31" /></P>
        <Armchair x={SALON.man} c="#7fb7e8" c2="#aed3f3" />
        <Lullin x={SALON.man} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T7.eyes ? "happy" : now > T7.fill && now < T7.never ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <Wear x={SALON.man} y={FEET} sitting kind="cravat" />
        {bird(0) > 0.01 && [[690, "#ff7f6e", 1, 0], [905, "#35bfd6", -1, 0.25], [1130, "#ffd23f", 1, 0.5]].map(([x, c, d, t]) => bird(Number(t)) > 0.01 && <Bird key={x} x={Number(x)} y={614 - 10 * Math.max(0, Math.sin(now * 5 + Number(x)))} c={String(c)} dir={d === 1 ? 1 : -1} />)}
        {sp > 0.01 && [[0, Lady], [110, Gent]].map(([d, C]) => { const X = C as typeof Lady; return <X key={String(d)} x={mx + Number(d)} y={FEET + 22} scale={0.5 * Math.min(1.05, sp)} facing={1} walkPhase={st && walk < 4.4 ? now * 5.2 + Number(d) : undefined} expression="happy" leftArm={14} rightArm={14} />; })}
        {co > 0.01 && <g transform={`translate(${2 * cx + 90} 0) scale(-1 1)`}><Carriage x={cx} y={FEET + 24} now={now < T7.carr + 2.4 ? now : T7.carr + 2.4} o={co} /></g>}
        <HostR now={now} x={SALON.host} wow={now > T7.fill && now < T7.never} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.fade, T7.fill - 0.2, "HIS VISION FADES"], [T7.hyper - 0.5, T7.men - 0.2, "SILENT, HYPER-VIVID", C_KEY], [T7.men, T7.carr - 0.1, "TINY MEN AND WOMEN"], [T7.carr, T7.birds - 0.1, "ORNATE CARRIAGES"], [T7.birds, T7.tap - 0.2, "BIRDS ON THE FURNITURE"], [T7.tap - 0.1, T7.never - 0.4, "TAPESTRIES ON THE WALLS"], [T7.never, T7.eyes - 0.2, "HE NEVER BELIEVED THEM", C_GOOD], [T7.calm - 0.2, DD.from - 0.2, "CALM CURIOSITY", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE CLINIC, Oliver Sacks
const EC: Fr = { x: 84, y: 80, w: 580, h: 190 };
const SK: Fr = { x: 960, y: 254, w: 330, h: 288 };
const saNeon = [bNeon("sa-eyes", EC, NEO.cyan), phNeon("sa-photo", SK, NEO.pink), frNeon("sa-flow", FLOW_R, NEO.gold)];
const DS_OUT: CamKey = [DE.from, 1.7, 560, 320];
const CATEYE: Fr = { x: 514, y: 146, w: 170, h: 120 };
const Robe: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly c2: string; readonly o: number }> = ({ x, y, s, c, c2, o }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, o)}><path d="M -26 -128 Q -58 -60 -62 0 L 62 0 Q 58 -60 26 -128 Z" fill={c} /><path d="M -9 -124 L -14 0 L 14 0 L 9 -124 Z" fill={c2} /><path d="M -36 -100 Q -74 -72 -62 -40 L -40 -48 M 36 -100 Q 74 -72 62 -40 L 40 -48" fill={c} /><circle cy={-156} r={31} fill="#ffffff" /><path d="M -34 -160 Q -34 -200 0 -200 Q 34 -200 34 -160 Q 0 -178 -34 -160 Z" fill={c2} /><circle cx={-10} cy={-153} r={3.6} fill={PAL.ink} /><circle cx={12} cy={-153} r={3.6} fill={PAL.ink} /><path d="M -8 -140 Q 2 -133 12 -140" fill="none" /></g>;
const Doodle: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly o: number; readonly t: number }> = ({ x, y, s, c, o, t }) => <g transform={`translate(${x} ${y - 8 * Math.abs(Math.sin(t * 5))}) scale(${s})`} opacity={Math.min(1, o)}><path d="M -26 -30 L -28 -6 M 26 -30 L 28 -6" strokeWidth={8} /><path d="M -46 0 Q -46 -16 -26 -16 Q -10 -16 -10 0 Z M 10 0 Q 10 -16 30 -16 Q 48 -16 48 0 Z" fill="#ff7f50" /><path d="M -58 -96 Q -58 -160 0 -160 Q 58 -160 58 -96 Q 58 -28 0 -28 Q -58 -28 -58 -96 Z" fill={c} /><path d="M -56 -84 Q -92 -100 -88 -128 M 56 -84 Q 92 -100 88 -128" fill="none" strokeWidth={8} /><circle cx={-88} cy={-134} r={13} fill="#ffffff" /><circle cx={88} cy={-134} r={13} fill="#ffffff" /><ellipse cx={-18} cy={-112} rx={14} ry={19} fill="#ffffff" /><ellipse cx={18} cy={-112} rx={14} ry={19} fill="#ffffff" /><circle cx={-15} cy={-108} r={6} fill={PAL.ink} /><circle cx={21} cy={-108} r={6} fill={PAL.ink} /><path d="M -26 -74 Q 0 -44 26 -74 Z" fill="#d8342c" /></g>;
const ClinicD: React.FC<Now> = ({ now }) => {
  const eye = (x: number, t: number, a: string, b: string, k: "cloud" | "spot") => { const q = ease(now, t - 0.1, t + 0.4); return <g key={a}><Eye x={x} y={CATEYE.y} s={0.86} cloud={k === "cloud" ? q : 0} spot={k === "spot" ? q : 0} c={k === "cloud" ? "#5fb58a" : "#4d92f0"} /><T x={x} y={b ? 222 : 236} t={a} size={34} c={PAL.navy} o={q} />{b && <T x={x} y={253} t={b} size={28} c="#5a6488" o={q} />}</g>; };
  const e = pop(now, T7.east - 0.4), g = pop(now, T7.toon - 0.1);
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, DS_OUT)} worldW={1920} shot="hl-sacks">
        <Room w={1920} wall="#e6d9ff" floor="#9ccfc0" />
        <NeonGroup props={saNeon} />
        <Framed item={ARCHIVE.sacks} {...SK} p={now < T7.sacks - 0.1 ? 0 : pop(now, T7.sacks - 0.1)} t={0} label="OLIVER SACKS" />
        <P>
          {now < T7.sacks + 0.1 && <><rect x={SK.x - SK.w / 2 - 14} y={SK.y - SK.h / 2 - 14} width={SK.w + 28} height={SK.h + 72} rx={8} fill="#ffffff" /><T x={SK.x} y={SK.y + 78} t="?" size={170} c="#ffb9d2" /></>}
          <Card b={EC} />{eye(234, T7.mac, "MACULAR", "DEGENERATION", "spot")}{eye(CATEYE.x, T7.cat2, "CATARACTS", "", "cloud")}
        </P>
        <Armchair x={290} c="#ffb07a" c2="#ffd0ab" />
        <Widow x={290} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T7.east - 0.3 ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <Bench x={960} w={760} y={716} c="#ff9f7a" leg="#d9785a" />
        <P>{[622, 672].map((x) => <circle key={x} cx={x} cy={693} r={19} fill="#dff3ff" strokeWidth={5} />)}<path d="M 641 690 Q 647 684 653 690" fill="none" strokeWidth={5} />{e > 0.01 && [[752, "#d8486a", "#ffd23f", 0], [890, "#2f8fb5", "#ffe6c2", 0.2]].map(([x, c, c2, d]) => <Robe key={x} x={Number(x)} y={712} s={0.92 * Math.min(1.05, pop(now, T7.east - 0.4 + Number(d)))} c={String(c)} c2={String(c2)} o={pop(now, T7.east - 0.4 + Number(d)) * 1.5} />)}{g > 0.01 && [[1050, "#5fc980", 0], [1238, "#ffb52e", 0.2]].map(([x, c, d]) => <Doodle key={x} x={Number(x)} y={712} s={0.94 * Math.min(1.05, pop(now, T7.toon - 0.1 + Number(d)))} c={String(c)} o={pop(now, T7.toon - 0.1 + Number(d)) * 1.5} t={now + Number(d) * 3} />)}</P>
        <Fl now={now} n={42} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.cent + 0.05, T7.sacks - 0.1, "CENTURIES LATER"], [T7.sacks, T7.wide - 0.2, "A NEUROLOGIST"], [T7.wide, T7.pat - 0.1, "WIDE PUBLIC ATTENTION", C_KEY], [T7.east - 0.3, T7.toon - 0.1, "PEOPLE IN EASTERN DRESS"], [T7.toon, DE.from - 0.1, "CARTOON FIGURES", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE VISUAL SYSTEM
const EP: Fr = { x: 84, y: 92, w: 460, h: 330 };
const MC: Fr = { x: 1590, y: 262, w: 400, h: 290 };
const vsNeon = [bNeon("vs-eye", EP, NEO.cyan), phNeon("vs-mcgill", MC, NEO.gold)];
const VB = { x: 930, y: 640, r: 150 };
const VS_OUT: CamKey = [DF.from, 1.6, VB.x, VB.y - 60];
const NEU = [[700, 250], [810, 160], [935, 120], [1060, 160], [1170, 250]] as const;
const VisualE: React.FC<Now> = ({ now }) => {
  const off = ease(now, T7.stop + 0.3, T7.cortex), wire = "M 562 260 Q 660 330 770 600";
  const fire = now > T7.fire - 0.2, h = now > T7.hungry - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, VS_OUT)} worldW={1920} shot="hl-visual">
        <Room w={1920} wall="#ffd6e4" floor="#a9b8ee" />
        <NeonGroup props={vsNeon} />
        <P>
          <path d={wire} fill="none" strokeWidth={24} /><path d={wire} fill="none" stroke="#eef0f6" strokeWidth={17} /><path d={wire} fill="none" stroke="#35bfd6" strokeWidth={9} strokeDasharray="22 40" strokeDashoffset={-now * 130} opacity={1 - off} />
          <Card b={EP} /><Eye x={mid(EP).x} y={222} s={1.5} cloud={off} /><T x={mid(EP).x} y={392} t={off > 0.5 ? "NO CLEAR SIGNAL" : "SIGNAL"} size={46} c={off > 0.5 ? "#d8342c" : "#1f7a4d"} />
          {[17, 11].map((w) => <path key={w} d={`M ${NEU.map(([x, y]) => `${x} ${y}`).join(" L ")}`} fill="none" stroke={w === 17 ? PAL.ink : fire ? "#ffe08a" : "#ddd2f7"} strokeWidth={w === 17 ? 11 : 6} />)}
          {NEU.map(([x, y], i) => { const on = fire && Math.sin(now * (6 + i * 1.3) + i * 2) > 0; const col = on ? "#ffd23f" : "#c9b8f0"; return <g key={x} transform={`translate(${x} ${y}) rotate(${i * 37})`}>{[["#2b2d42", 13], [col, 8]].map(([st, w]) => <g key={w} fill="none" stroke={String(st)} strokeWidth={Number(w)}><path d="M 0 0 L 30 -34 L 28 -54 M 30 -34 L 50 -40 M 0 0 L 44 14 L 60 6 M 44 14 L 52 32 M 0 0 L -8 46 L -26 56 M -8 46 L 10 58 M 0 0 L -42 8 L -58 -4 M 0 0 L -26 -36 L -22 -54" /></g>)}<circle r={25} fill={col} /><circle r={10} fill={on ? "#ff7f50" : "#8b7bf0"} /></g>; })}
        </P>
        <Brain x={VB.x} y={FEET} scale={1.75} mood={fire ? "shock" : h ? "worried" : "neutral"} leftArm={16} rightArm={16} />
        <Framed item={ARCHIVE.mcgill} {...MC} p={1} t={0} label="McGILL TODAY" />
        <HostR now={now} x={HOST_X} wow={fire} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.same, T7.mcg + 0.5, "THE SAME PRINCIPLE", C_KEY], [T7.local, T7.stop - 0.4, "ONLY IN THE VISUAL SYSTEM"], [T7.stop, T7.hungry - 0.3, "THE EYES GO QUIET"], [T7.hungry, T7.fire - 0.1, "HUNGRY NEURONS", C_WARN], [T7.fire, T7.own + 0.5, "FIRING ON THEIR OWN", C_WARN], [T7.rel - 0.5, DF.from - 0.1, "RELEASE HALLUCINATIONS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE CELL, the prisoner's cinema
const WN: Fr = { x: 270, y: 256, w: 300, h: 260 };
const ceNeon = [bNeon("ce-window", { x: WN.x - 150, y: WN.y - 130, w: 300, h: 260 }, NEO.cyan), frNeon("ce-flow", FLOW_R, NEO.purple)];
const CE_OUT: CamKey = [DG.from, 1.6, WN.x + 330, WN.y + 100];
const CellF: React.FC<Now> = ({ now }) => {
  const l = ease(now, T7.cinema - 0.2, T7.cinema + 0.5), f = ease(now, T7.figs - 0.2, T7.figs + 0.3);
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, CE_OUT)} worldW={1920} shot="hl-cell">
        <Room w={1920} wall="#b4a8f0" floor="#8d9bd6" />
        <NeonGroup props={ceNeon} />
        <P>
          <rect x={WN.x - 150} y={WN.y - 130} width={300} height={260} rx={10} fill="#3b3f7a" /><path d="M 344 170 A 40 40 0 1 0 366 238 A 34 34 0 1 1 344 170 Z" fill="#fff2a8" strokeWidth={2} />{[-90, -30, 30, 90].map((d) => <path key={d} d={`M ${WN.x + d} ${WN.y - 126} L ${WN.x + d} ${WN.y + 126}`} strokeWidth={17} />)}{[-90, -30, 30, 90].map((d) => <path key={`c${d}`} d={`M ${WN.x + d} ${WN.y - 126} L ${WN.x + d} ${WN.y + 126}`} strokeWidth={11} stroke="#c0c7d4" />)}
          {l > 0.01 && [[620, 190, 46, "#ffd23f"], [760, 300, 34, "#ff8fa8"], [900, 170, 52, "#5fe0c8"], [1050, 290, 38, "#ffb52e"], [1180, 180, 44, "#8fd0ff"]].map(([x, y, r, c], i) => <g key={x} opacity={l * (0.9 + 0.1 * Math.sin(now * 4 + i))} transform={`translate(${Number(x) + 34 * Math.sin(now * 1.3 + i * 1.7)} ${Number(y) + 22 * Math.cos(now * 1.6 + i)})`}><circle r={Number(r) + 16} fill={String(c)} opacity={0.35} stroke="none" /><circle r={Number(r)} fill={String(c)} /></g>)}
          {f > 0.01 && [980, 1120].map((x, i) => <g key={x} transform={`translate(${x + 12 * Math.sin(now * 2 + i)} 520)`} opacity={f}><circle cy={-66} r={26} fill="#ffe6a8" /><path d="M -26 -36 Q 0 -46 26 -36 L 36 34 L 16 34 L 12 110 L -12 110 L -16 34 L -36 34 Z" fill="#ffe6a8" /></g>)}
        </P>
        <Bench x={620} w={560} y={724} c="#7d86b8" leg="#5f689c" />
        <Toon x={600} y={FEET} scale={CAST_S} sitting body="shirt" color="#ff9f5a" trousers="#ff9f5a" hair="messy" hairColor="#4a3020" headShape="oval" blinkOffset={19} facing={1} expression={l > 0.5 ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <Fl now={now} n={43} f={FLOW_R} />
        <HostR now={now} x={HOST_X} wow={l > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.cinema, T7.lights - 0.1, "THE PRISONER'S CINEMA", C_KEY], [T7.lights, T7.black - 0.5, "SHIFTING LIGHTS + FIGURES", C_WARN], [T7.black - 0.4, DG.from - 0.1, "PITCH-BLACK CELLS"]]} /></Screen>
    </>
  );
};

// ================================================================== G · THE SECRET, 1 in 10 / 1 in 100
const CT: Fr = { x: 640, y: 92, w: 600, h: 296 };
const TD: Fr = { x: 1590, y: 262, w: 250, h: 320 };
const seNeon = [bNeon("se-board", CT, NEO.pink), phNeon("se-photo", TD, NEO.cyan)];
const SE_OUT: CamKey = [DH.from, 1.5, mid(CT).x + 40, mid(CT).y + 70];
const SecretG: React.FC<Now> = ({ now }) => {
  const c = mid(CT), p1 = page(now, DG.from - 1, T7.ten - 0.5), p2 = page(now, T7.ten - 0.5, T7.hund - 0.6), p3 = page(now, T7.hund - 0.6);
  const lk = pop(now, T7.hide - 0.1), ap = ease(now, T7.fam - 0.4, T7.fam), dp = ease(now, T7.docs - 0.3, T7.docs + 0.1);
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, SE_OUT)} worldW={1920} shot="hl-secret">
        <Room w={1920} wall="#c9ecff" floor="#e3b48c" />
        <NeonGroup props={seNeon} />
        <P>
          <Card b={CT} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={172} t={now > T7.hide - 0.1 ? "KEPT SECRET" : "TERRIFIED"} size={62} c={now > T7.hide - 0.1 ? PAL.navy : "#d8342c"} />{now < T7.hide - 0.1 && <T x={c.x} y={342} t="?!" size={150} c="#ffb0a5" />}</g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={168} t="ABOUT 1 IN 10" size={62} c={PAL.navy} />{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${688 + i * 56} ${254}) scale(0.78)`}><circle cy={-22} r={20} fill={i === 0 && now > T7.ten ? "#ff9f1c" : "#dfe5f0"} /><path d="M -32 46 Q -32 2 0 2 Q 32 2 32 46 Z" fill={i === 0 && now > T7.ten ? "#ff9f1c" : "#dfe5f0"} /></g>)}<T x={c.x} y={358} t="SEE THINGS LIKE THIS" size={38} c="#5a6488" /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c.x} y={160} t="ABOUT 1 IN 100" size={58} c={PAL.navy} />{Array.from({ length: 100 }, (_, i) => { const x = 684 + (i % 20) * 27, y = 198 + Math.floor(i / 20) * 27; return <circle key={i} cx={x} cy={y} r={i === 0 ? 0 : 8.5} fill="#dfe5f0" strokeWidth={1.6} />; })}<circle cx={684} cy={198} r={12 + 2 * Math.sin(now * 7)} fill="#ff9f1c" /><T x={c.x} y={364} t="ADMITS IT" size={44} c="#d8342c" /></g>}
        </P>
        {ap > 0.01 && <g opacity={ap}><Toon x={790} y={FEET} scale={1.26} body="hoodie" color="#5fb58a" trousers="#4a4e69" hair="short" hairColor="#5b2f1a" headShape="round" blinkOffset={12} facing={-1} expression="neutral" leftArm={12} rightArm={12} /></g>}
        {dp > 0.01 && <g opacity={dp}><Doctor x={1090} y={FEET} scale={1.2} facing={-1} expression="neutral" leftArm={12} rightArm={12} /></g>}
        <Widow x={330} y={FEET} scale={CAST_S} facing={1} expression={now < T7.hide ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <Bubble x={268} y={122} t="Am I losing|my mind?" p={box(now, T7.minds - 0.9, T7.hide - 0.2)} tx={330} ty={188} size={32} />
        {now < T7.ten - 0.5 && lk > 0.01 && <Icon x={c.x} y={290} p={lk} s={1.45}><path d="M -24 -8 L -24 -34 A 24 24 0 0 1 24 -34 L 24 -8" fill="none" strokeWidth={13} /><path d="M -24 -8 L -24 -34 A 24 24 0 0 1 24 -34 L 24 -8" fill="none" stroke="#c0c7d4" strokeWidth={8} /><rect x={-38} y={-12} width={76} height={62} rx={12} fill="#ffc72e" /><circle cy={14} r={8} fill={PAL.ink} /></Icon>}
        <Framed item={ARCHIVE.sacksTed} {...TD} p={1} t={0} label="OLIVER SACKS" />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.hide, T7.fam - 0.1, "THEY HIDE IT", C_WARN], [T7.fam, T7.ten - 0.6, "FROM FAMILY AND DOCTORS", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== H · THE BLANK SCREEN
export const PAINT: Fr = { x: 340, y: 330, w: 480, h: 420 };
export const PAINT_KEYS: readonly CamKey[] = [[DH.to, 1.0, 960, 540], [PAINT_OUT.from - 0.6, 1.0, 960, 540], [PAINT_OUT.from, 1.4, PAINT.x + 260, PAINT.y + 70]];
const HB: Fr = { x: 684, y: 92, w: 560, h: 210 };
const blNeon = [bNeon("bl-canvas", { x: PAINT.x - 240, y: PAINT.y - 210, w: 480, h: 420 }, NEO.purple), bNeon("bl-card", HB, NEO.gold), frNeon("bl-flow", FLOW_R, NEO.pink)];
export const BlankH: React.FC<Now> = ({ now }) => {
  const q = (i: number) => pop(now, T7.refuse - 0.1 + i * 0.13), h = now > T7.healthy - 0.4, c = mid(HB);
  return (
    <>
      <SafeShot now={now} keys={PAINT_KEYS} worldW={1920} shot="hl-blank">
        <Room w={1920} wall="#ffe7a8" floor="#b7a5e6" />
        <NeonGroup props={blNeon} />
        <P>
          <path d={`M 200 548 L 160 ${FEET - 4} M 480 548 L 520 ${FEET - 4}`} strokeWidth={18} stroke="#8a5a35" /><rect x={PAINT.x - 240} y={PAINT.y - 210} width={480} height={420} rx={12} fill="#ffffff" />
          {q(0) > 0.01 && <><rect x={104} y={124} width={472} height={412} rx={9} fill="#d6f1ff" stroke="none" opacity={Math.min(1, q(0))} /><path d="M 104 420 Q 220 370 340 410 Q 460 450 576 390 L 576 527 Q 576 536 567 536 L 113 536 Q 104 536 104 527 Z" fill="#8fd694" stroke="none" opacity={Math.min(1, q(0))} /></>}
          {([[180, 440, "#ff6f91"], [280, 470, "#ffd23f"], [400, 452, "#b57bee"], [506, 446, "#ff9f45"]] as const).map(([x, y, col], i) => q(i + 1) > 0.01 && <g key={x} transform={`translate(${x} ${y}) scale(${Math.min(1.05, q(i + 1))})`}><path d="M 0 0 L 0 56" stroke="#2f8f5a" strokeWidth={8} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={22 * Math.cos((a * Math.PI) / 180)} cy={22 * Math.sin((a * Math.PI) / 180)} r={16} fill={col} />)}<circle r={12} fill="#fff2a8" /></g>)}
          {q(5) > 0.01 && <g transform={`translate(470 220) scale(${Math.min(1.05, q(5))})`}><circle r={44} fill="#ffd23f" /></g>}{q(6) > 0.01 && <g transform={`translate(236 340) scale(${Math.min(1.05, q(6))})`}><rect x={-54} y={-20} width={108} height={84} fill="#ff9d8f" /><path d="M -70 -20 L 0 -76 L 70 -20 Z" fill="#8b7bf0" /><rect x={-16} y={16} width={32} height={48} fill="#fffaf0" /></g>}
          <Card b={HB} /><T x={c.x} y={h ? 216 : 176} t={h ? "A HEALTHY BRAIN" : "PSYCHIATRIC ILLNESS"} size={h ? 60 : 50} c={h ? "#1f7a4d" : PAL.navy} />{!h && <T x={c.x} y={258} t={now > T7.psy - 0.05 ? "NOT AT ALL" : "?"} size={now > T7.psy - 0.05 ? 58 : 70} c={now > T7.psy - 0.05 ? "#d8342c" : "#c5b8f5"} />}
        </P>
        <Brain x={940} y={FEET} scale={1.35} mood={h ? "happy" : "neutral"} leftArm={now > T7.refuse - 0.2 ? 72 + 9 * Math.sin(now * 9) : 18} rightArm={18} />
        <Tick x={1216} y={118} p={box(now, T7.healthy - 0.2)} ok />
        <Fl now={now} n={44} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.refuse, PAINT_OUT.from - 0.2, "NO BLANK SCREENS ALLOWED", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT7_SCENES = [
  crossScene("hl-dive-map", DA.from, DA.to, { outer: BodyMapE, inner: ClimbA, portal: gr(MAP_KEYS, DA.from, MAP_GATE, 18), flash: null }),
  mkScene("hl-climb6", DA.to, DB.from, ClimbA),
  crossScene("hl-dive-step6", DB.from, DB.to, { outer: ClimbA, inner: StudyB, portal: gr(CLK, DB.from, STEP6, 6), flash: null }),
  mkScene("hl-study", DB.to, DC.from, StudyB),
  crossScene("hl-dive-eye", DC.from, DC.to, { outer: StudyB, inner: SalonC, portal: gateCircle([ST_OUT], DC.from, 1920, EY.x, EY.y, 52), flash: null }),
  mkScene("hl-salon", DC.to, DD.from, SalonC),
  crossScene("hl-dive-carriage", DD.from, DD.to, { outer: SalonC, inner: ClinicD, portal: gr([SA_OUT], DD.from, FLOW_R), flash: null }),
  mkScene("hl-sacks", DD.to, DE.from, ClinicD),
  crossScene("hl-dive-cataract", DE.from, DE.to, { outer: ClinicD, inner: VisualE, portal: gateCircle([DS_OUT], DE.from, 1920, CATEYE.x, CATEYE.y, 36), flash: null }),
  mkScene("hl-visual", DE.to, DF.from, VisualE),
  crossScene("hl-dive-hungry", DF.from, DF.to, { outer: VisualE, inner: CellF, portal: gateCircle([VS_OUT], DF.from, 1920, VB.x, VB.y, VB.r), flash: null }),
  mkScene("hl-cell", DF.to, DG.from, CellF),
  crossScene("hl-dive-window", DG.from, DG.to, { outer: CellF, inner: SecretG, portal: gr([CE_OUT], DG.from, WN, 10), flash: null }),
  mkScene("hl-secret", DG.to, DH.from, SecretG),
  crossScene("hl-dive-hundred", DH.from, DH.to, { outer: SecretG, inner: BlankH, portal: gr([SE_OUT], DH.from, mid(CT), 18), flash: null }),
  mkScene("hl-blank", DH.to, PAINT_OUT.from, BlankH),
];

export const ACT7_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.7), cue(T7.six + 0.1, "ding", 0.3), cue(T7.sharp - 0.1, "pop"), cue(T7.full - 0.1, "pop"), cue(T7.det - 0.1, "pop"), cue(T7.lucid - 0.1, "pop-small"), cue(T7.know - 0.1, "click"), cue(T7.cbs - 0.1, "marker", 0.45), cue(DB.from, "whoosh", 0.7),
  cue(T7.y1760 + 0.1, "pop-small"), cue(T7.bon - 0.1, "camera-shutter", 0.28), cue(T7.grand - 0.1, "pop"), cue(T7.lul - 0.1, "marker", 0.4), cue(T7.ninety - 0.1, "pop"), cue(T7.shp, "click"), cue(T7.rat, "click"), cue(T7.ment, "click"), cue(T7.cat, "whoosh-soft"), cue(T7.lost, "power-down", 0.6), cue(DC.from, "whoosh", 0.7),
  cue(T7.fade, "pop-small"), cue(T7.fill, "sparkle-twinkle", 0.35), cue(T7.hyper, "pop-small"), cue(T7.men - 0.1, "pop"), cue(T7.stroll, "click"), cue(T7.carr - 0.1, "whoosh-soft"), cue(T7.birds - 0.1, "pop"), cue(T7.birds + 0.4, "pop-small"), cue(T7.tap - 0.2, "swipe", 0.4), cue(T7.never, "ding", 0.3), cue(T7.eyes, "click"), cue(T7.calm - 0.2, "pop-small"), cue(DD.from, "whoosh", 0.7),
  cue(T7.cent, "pop-small"), cue(T7.sacks - 0.1, "camera-shutter", 0.28), cue(T7.wide, "ding", 0.3), cue(T7.pat, "click"), cue(T7.mac, "pop"), cue(T7.cat2, "pop"), cue(T7.east - 0.4, "whoosh-soft"), cue(T7.toon - 0.1, "pop"), cue(DE.from, "whoosh", 0.7),
  cue(T7.lead, "pop-small"), cue(T7.same, "ding", 0.3), cue(T7.mcg, "click"), cue(T7.local, "pop-small"), cue(T7.stop, "click"), cue(T7.stop + 1.4, "power-down", 0.6), cue(T7.hungry, "pop-small"), cue(T7.fire - 0.1, "neuron-zap", 0.35), cue(T7.own, "neuron-zap", 0.3), cue(T7.rel - 0.5, "marker", 0.45), cue(DF.from, "whoosh", 0.7),
  cue(T7.cinema - 0.1, "sparkle-twinkle", 0.35), cue(T7.lights, "pop"), cue(T7.figs - 0.1, "whoosh-soft"), cue(T7.black, "pop-small"), cue(DG.from, "whoosh", 0.7),
  cue(T7.terr, "pop-small"), cue(T7.minds - 0.9, "pop"), cue(T7.hide - 0.1, "click"), cue(T7.fam - 0.2, "pop"), cue(T7.docs, "pop"), cue(T7.ten - 0.5, "swipe", 0.4), cue(T7.ten, "pop"), cue(T7.hund - 0.6, "swipe", 0.4), cue(T7.hund, "ding", 0.3), cue(DH.from, "whoosh", 0.7),
  cue(T7.psy, "pop"), cue(T7.healthy - 0.2, "ding", 0.3), cue(T7.refuse - 0.1, "pop"), cue(T7.refuse + 0.4, "pop-small"), cue(T7.blank, "sparkle-twinkle", 0.35),
];
