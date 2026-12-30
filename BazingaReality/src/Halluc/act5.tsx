// Story 18.3 · ACT 5 = PART 5, LEVEL FOUR (the show) + LEVEL FIVE (the Third Man) ("Then their starved brains…" → "…the same feeling.")
//  A  INNER CINEMA — a dream while awake, dots, yellow men, animals, teeth, squirrels (Flow s26, s27, s29) → through the screen →
//  B  CUBICLE — two students felt a second body (Flow s30) → through the picture →
//  C  KITCHEN — "they still quit?", 45 seconds, one volunteer in five or six (Flow s31, s29) → into the microwave window →
//  D  HARBOUR — the brain's boat, anchored to reality by a stream of stimulation (Flow s26, s32) → through the picture →
//  E  THE CLIMB, step 4 → 5 → DIVE into step 5 →
//  G  DAWN RIDGE — climbers, explorers, survivors: the Third Man Factor (Flow s33) → through the picture →
//  H  SOUTH GEORGIA — four, not three (Shackleton photo, Flow s34, Worsley + Crean photos). Part 6 opens with the dive into the fourth figure.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CubicleG, Cuffs, GOG_GATE, GOG_KEYS, GOG_OUT } from "./act4";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, box, frNeon, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Lying, PAL, Shade, Student, Trekker, Wear } from "./lib/cast";
import { T } from "./lib/common";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup } from "./lib/neon";
import { Armchair, CLIMB, Climb, RIDGE, Ridge, Snow, stepTop, stepX } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = GOG_OUT.from;
const a5 = (p: string, k = S) => at(p, k);
const e5 = (p: string, k = S) => endOf(p, k);
export const T5 = {
  show: a5("Then their starved"), dream: a5("having a dream while"), movie: a5("a movie they"), off: a5("could not switch"), dots: a5("First came dots"), men: a5("rows of little yellow"), animals: a5("prehistoric animals"), teeth: a5("gigantic false teeth"), river: a5("floating down a river"), famous: a5("in one famous account"), squir: a5("procession of squirrels"), march: a5("marching purposefully"), fieldEnd: e5("a snowy field"),
  two: a5("Two students even"), second: a5("a second body"), beside: a5("beside them"), bedEnd: e5("beside them on the bed"),
  shud: a5("Ethan shudders"), bucks: a5("twenty bucks a day"), lie: a5("to lie in bed"), quit: a5("they still quit"), taps: a5("taps a wristwatch"), sec: a5("wait forty five seconds"), micro: a5("for a microwave"), phone: a5("your phone"), squir2: a5("hallucinating marching"), lunch: a5("by lunchtime"), rev: a5("Later reviews"), scenes: a5("scenes this detailed"), one: a5("only about one volunteer"), sixEnd: e5("in five or six"),
  lesson: a5("But the lesson"), rest: a5("does not simply rest"), stream: a5("a steady stream"), anchor: a5("to stay anchored"), take: a5("Take that stream away"), builds: a5("builds its own"), entEnd: e5("its own entertainment"),
  five: a5("Level Five"), stranger: a5("even stranger"), front: a5("not seeing things in front"), phantom: a5("a phantom person"), behind: a5("behind your back"), behindEnd: e5("behind your back"),
  century: a5("For over a century"), climb: a5("solo mountain climbers"), polar: a5("polar explorers"), ship: a5("shipwreck survivors"), third: a5("the Third Man Factor"), over: a5("the overwhelming"), invis: a5("an invisible companion"), step: a5("matching their every"), stepEnd: e5("matching their every step"),
  y1916: a5("In 1916"), shack: a5("Ernest Shackleton"), men2: a5("two of his men"), hours: a5("thirty six hours"), georgia: a5("South Georgia"), wrote: a5("He later wrote"), four: a5("they were four"), silent: a5("He said nothing"), both: a5("both of his companions"), same: a5("the same feeling"), end: e5("confessed to the same feeling"),
};
/** Part 6 opens with the dive into the fourth figure. */
export const FOURTH_OUT = { from: T5.end + 0.05, to: T5.end + 0.95 };
export const ACT5_END = FOURTH_OUT.from;
const DA = GOG_OUT, DB = D(T5.fieldEnd), DC = D(T5.bedEnd), DD = D(T5.sixEnd), DE = D(T5.entEnd), DG = D(T5.behindEnd), DH = D(T5.stepEnd);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
const picPop = (now: number, t: number) => (now < t ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t)));

// ------------------------------------------------------------------ small drawings (centre 0, 0)
const Dino: React.FC = () => <><path d="M -190 40 Q -120 10 -70 -10 Q 0 -50 70 -20 Q 110 -60 120 -130 Q 124 -170 170 -168 Q 208 -164 204 -140 Q 198 -122 164 -126 Q 158 -60 110 20 Q 96 44 84 50 L 84 120 L 50 120 L 46 66 Q 0 76 -40 64 L -44 120 L -78 120 L -80 50 Q -130 48 -190 40 Z" fill="#6cc48a" /><circle cx={174} cy={-150} r={6} fill={PAL.ink} stroke="none" /></>;
const Stego: React.FC = () => <>{[[-78, -2, 30], [-34, -34, 42], [16, -40, 42], [60, -14, 30]].map(([x, y, h]) => <path key={x} d={`M ${x - 24} ${y + 12} L ${x} ${y - h} L ${x + 24} ${y + 12} Z`} fill="#ff9f6b" />)}<path d="M -160 52 Q -120 40 -100 10 Q -40 -50 30 -26 Q 70 -10 90 26 Q 130 18 152 42 Q 152 60 120 62 L 84 62 L 80 116 L 50 116 L 48 72 L -40 72 L -44 116 L -74 116 L -76 62 Q -110 66 -160 52 Z" fill="#c9a2ee" /><circle cx={124} cy={38} r={5} fill={PAL.ink} stroke="none" /></>;
const Teeth: React.FC = () => <><rect x={-112} y={-92} width={224} height={90} fill="#8f2f45" /><path d="M -126 -84 Q -122 -158 0 -160 Q 122 -158 126 -84 Z" fill="#ff8fa8" /><path d="M -122 -14 Q -112 46 0 48 Q 112 46 122 -14 Z" fill="#ff8fa8" />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={-107 + i * 36} y={-98} width={34} height={46} rx={9} fill="#ffffff" /><rect x={-107 + i * 36} y={-42} width={34} height={40} rx={9} fill="#ffffff" /></g>)}</>;
const Raft: React.FC = () => <>{[0, 1, 2].map((i) => <rect key={i} x={-190 + i * 6} y={44 + i * 20} width={380 - i * 12} height={24} rx={12} fill={i % 2 ? "#b97a45" : "#d3965c"} />)}</>;
const Squirrel: React.FC = () => <><path d="M 8 44 Q 74 46 66 -16 Q 60 -62 24 -50 Q 48 -22 14 14 Z" fill="#c96f35" /><ellipse cx={-6} cy={16} rx={24} ry={30} fill="#d9823f" /><circle cx={20} cy={-4} r={21} fill="#e8d2a6" /><path d="M 10 -20 Q 20 -30 32 -22" fill="none" strokeWidth={4} /><path d="M -30 -40 L -30 -62 L -14 -46 Z" fill="#d9823f" /><circle cx={-20} cy={-28} r={20} fill="#d9823f" /><circle cx={-26} cy={-31} r={3.6} fill={PAL.ink} stroke="none" /><path d="M -12 48 L -28 48 M 6 48 L -4 48" strokeWidth={7} /></>;
const YellowMan: React.FC = () => <><rect x={-20} y={-8} width={40} height={58} rx={10} fill="#ffd23f" /><circle cy={-24} r={18} fill="#ffe0bd" /><path d="M -19 -28 Q -18 -50 0 -50 Q 18 -50 19 -28 Z" fill="#2c3147" /><circle cx={-6} cy={-22} r={2.6} fill={PAL.ink} stroke="none" /><circle cx={6} cy={-22} r={2.6} fill={PAL.ink} stroke="none" /></>;
const Dots: React.FC = () => <>{[[-44, -22, "#ff6f61"], [0, -22, "#ffd23f"], [44, -22, "#5fc980"], [-44, 22, "#4d92f0"], [0, 22, "#b57bee"], [44, 22, "#ff9f45"]].map(([x, y, c]) => <circle key={`${x}${y}`} cx={Number(x)} cy={Number(y)} r={15} fill={String(c)} />)}</>;

// ================================================================== A · INNER CINEMA
const SCR: Fr = { x: 960, y: 326, w: 860, h: 484 };
const ST: Fr = { x: 510, y: 650, w: 900, h: 178 };
const cineNeon = [frNeon("cine-screen", SCR, NEO.gold), bNeon("cine-strip", ST, NEO.cyan)];
const CI_OUT: CamKey = [DB.from, 1.6, SCR.x, SCR.y + 20];
const CinemaA: React.FC<Now> = ({ now }) => {
  const n = now < T5.men - 0.1 ? 26 : now < T5.famous ? 27 : 29;
  const pt = n === 27 ? T5.men - 0.1 : T5.famous;
  const draw = (a: number, b: number) => (now >= a && now < b ? Math.min(1, 0.6 + 0.4 * Math.min(1, pop(now, a))) : 0);
  const kd = draw(T5.dots, T5.men - 0.1), ka = draw(T5.animals - 0.1, T5.teeth - 0.1), kt = draw(T5.teeth - 0.1, T5.famous);
  const slide = (k: number, fill: string, ch: React.ReactNode) => k > 0.01 && <g transform={`translate(${SCR.x} ${SCR.y}) scale(${k})`}><rect x={-SCR.w / 2} y={-SCR.h / 2} width={SCR.w} height={SCR.h} rx={12} fill={fill} />{ch}</g>;
  const drift = lerp(-130, 130, clamp01((now - T5.teeth) / Math.max(1, T5.famous - T5.teeth)));
  const slots: readonly (readonly [number, number, React.ReactNode])[] = [[T5.dots, 1, <Dots key="d" />], [T5.men - 0.1, 1.05, <YellowMan key="y" />], [T5.animals - 0.1, 0.36, <g key="a" transform="translate(0 24)"><Dino /></g>], [T5.teeth - 0.1, 0.46, <g key="t" transform="translate(0 46)"><Teeth /></g>], [T5.squir - 0.1, 1, <Squirrel key="s" />]];
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, CI_OUT)} worldW={1920} shot="hl-cinema">
        <Room w={1920} wall="#ead9ff" floor="#a48fe0" />
        <NeonGroup props={cineNeon} />
        {kd + ka + kt < 0.01 ? <Fl now={now} n={n} f={SCR} p={n === 26 ? 1 : picPop(now, pt)} /> : <P><rect x={SCR.x - SCR.w / 2 - 14} y={SCR.y - SCR.h / 2 - 14} width={SCR.w + 28} height={SCR.h + 28} rx={18} fill="#ffffff" /></P>}
        <P>
          {slide(kd, "#fff6d8", Array.from({ length: 45 }, (_, i) => { const x = -360 + (i % 9) * 90, y = -170 + Math.floor(i / 9) * 85; return <circle key={i} cx={x} cy={y} r={20 + 9 * Math.sin(now * 3 + i * 0.7)} fill={["#ff6f61", "#ffd23f", "#5fc980", "#4d92f0", "#b57bee"][(i + Math.floor(i / 9)) % 5]} />; }))}
          {slide(ka, "#d9f5c8", <><rect x={-429} y={150} width={858} height={91} rx={10} fill="#9bd67f" /><g transform={`translate(${-190 + 8 * Math.sin(now * 2)} 38) scale(1.05)`}><Dino /></g><g transform={`translate(${215 - 8 * Math.sin(now * 2)} 54) scale(0.98)`}><Stego /></g></>)}
          {slide(kt, "#cdeeff", <><rect x={-429} y={92} width={858} height={149} rx={10} fill="#4d9fe8" /><g transform={`translate(${drift} ${22 + 6 * Math.sin(now * 2.2)})`}><Raft /><Teeth /></g>{[140, 190].map((y, k) => <path key={y} fill="none" stroke="#d6efff" strokeWidth={8} d={Array.from({ length: 9 }, (_, i) => `M ${-390 + i * 92 + 10 * Math.sin(now * 2 + k)} ${y} q 18 -16 36 0`).join(" ")} />)}</>)}
          {/* the reel of what they saw */}
          <rect x={ST.x} y={ST.y} width={ST.w} height={ST.h} rx={18} fill="#3b4688" />{Array.from({ length: 18 }, (_, i) => <g key={i} fill="#ffffff" stroke="none"><rect x={ST.x + 22 + i * 49} y={ST.y + 11} width={22} height={14} rx={4} /><rect x={ST.x + 22 + i * 49} y={ST.y + ST.h - 25} width={22} height={14} rx={4} /></g>)}
          {slots.map(([t, s, ch], i) => { const q = pop(now, t), cx = ST.x + 102 + i * 174; return <g key={i}><rect x={cx - 78} y={ST.y + 34} width={156} height={110} rx={10} fill={q > 0.01 ? "#ffffff" : "#c9d0f2"} />{q > 0.01 ? <g transform={`translate(${cx} ${ST.y + 89}) scale(${s * Math.min(1.04, q)})`} strokeWidth={2.8 / s}>{ch}</g> : <T x={cx} y={ST.y + 112} t="?" size={64} c="#8c97d0" />}</g>; })}
        </P>
        <Armchair x={262} c="#ff8f6b" c2="#ffb795" />
        <Student x={262} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T5.dots ? "shock" : "neutral"} />
        <Wear x={262} y={FEET} sitting kind="goggles" />
        <HostR now={now} x={HOST_X} wow={now > T5.men} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.show + 0.9, T5.dream - 0.2, "THE SHOW BEGINS", C_KEY], [T5.dream, T5.movie - 0.1, "A DREAM WHILE AWAKE", C_KEY], [T5.off, T5.dots - 0.2, "NO OFF SWITCH", C_WARN], [T5.dots, T5.men - 0.2, "DOTS AND PATTERNS"], [T5.men, T5.animals - 0.2, "LITTLE YELLOW MEN"], [T5.animals, T5.teeth - 0.2, "PREHISTORIC ANIMALS"], [T5.teeth, T5.famous - 0.2, "FALSE TEETH ON A RAFT"], [T5.squir, DB.from - 0.4, "SQUIRRELS WITH SACKS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE SECOND BODY
const SB: Fr = { x: 78, y: 86, w: 440, h: 312 };
const secNeon = [bNeon("sec-card", SB, NEO.pink), frNeon("sec-flow", FLOW_R, NEO.cyan)];
const SB_OUT: CamKey = [DC.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const SecondB: React.FC<Now> = ({ now }) => {
  const c = mid(SB), k = ease(now, T5.second - 0.1, T5.second + 0.5);
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, SB_OUT)} worldW={1920} shot="hl-second">
        <Room w={1920} wall="#ffeeb5" floor="#9fd4c4" />
        <L kind="bg">{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${70 + i * 262} -20 L ${70 + i * 262} ${FEET - 24}`} stroke="#ecd48c" strokeWidth={5} />)}<path d="M -20 482 L 1940 482" stroke="#ecd48c" strokeWidth={5} /></L>
        <NeonGroup props={secNeon} />
        <P><Card b={SB} /><T x={c.x} y={196} t="2" size={130} c="#5a4fcf" /><T x={c.x} y={262} t="STUDENTS" size={48} c={PAL.navy} /><g opacity={k}><T x={c.x} y={318} t="FELT A" size={40} c="#5a6488" /><T x={c.x} y={370} t="SECOND BODY" size={46} c="#d8342c" /></g></P>
        <Bed x={610} narrow c="#7f9bb8" />
        <Lying x={600} floor={BED_TOP - 92}>{(p) => k > 0.01 && <g opacity={0.45 * k}><Student {...p} leftArm={4} rightArm={4} facing={1} expression="neutral" /></g>}</Lying>
        <Lying x={590} floor={BED_TOP}>{(p) => <><Student {...p} leftArm={8} rightArm={8} facing={1} expression={now > T5.second ? "shock" : "neutral"} /><Wear x={p.x} y={p.y} scale={p.scale} kind="goggles" /><Cuffs x={p.x} y={p.y} scale={p.scale} /></>}</Lying>
        <Fl now={now} n={30} f={FLOW_R} />
        <HostR now={now} x={HOST_X} wow={now > T5.second} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.beside - 0.1, DC.from - 0.35, "RIGHT BESIDE THEM", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== C · KITCHEN
const KB: Fr = { x: 84, y: 92, w: 520, h: 340 };
const MW: Fr = { x: 288, y: 606, w: 210, h: 112 };
const kitNeon = [bNeon("kit-board", KB, NEO.pink), frNeon("kit-flow", FLOW_R, NEO.gold)];
const KI_OUT: CamKey = [DD.from, 1.7, MW.x + 280, MW.y + 60];
const KitchenC: React.FC<Now> = ({ now }) => {
  const c = mid(KB);
  const p1 = page(now, DC.from - 1, T5.rev - 0.1), p2 = page(now, T5.rev - 0.1);
  const n = now < T5.squir2 - 0.1 ? 31 : now < T5.rev - 0.1 ? 29 : 27;
  const pt = n === 31 ? 0 : n === 29 ? T5.squir2 - 0.1 : T5.rev - 0.1;
  const left = Math.max(0, 45 - Math.floor(Math.max(0, now - T5.sec)));
  const shiver = vis(now, T5.shud, T5.shud + 1, 0.15) * 5 * Math.sin(now * 55);
  const holding = now > T5.phone - 0.5 && now < T5.rev;
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, KI_OUT)} worldW={1920} shot="hl-kitchen">
        <Room w={1920} wall="#d5f3e2" floor="#f4c391" />
        <NeonGroup props={kitNeon} />
        <P>
          <Card b={KB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={320} t="?" size={180} c="#ffb3c8" o={1 - ease(now, T5.bucks - 0.3, T5.bucks - 0.1)} /><T x={c.x} y={196} t="$20 A DAY" size={74} c="#1f7a4d" o={ease(now, T5.bucks - 0.1, T5.bucks + 0.1)} /><T x={c.x} y={274} t="TO LIE IN BED" size={48} c={PAL.navy} o={ease(now, T5.lie, T5.lie + 0.2)} /><T x={c.x} y={374} t="THEY STILL QUIT" size={52} c="#d8342c" o={ease(now, T5.quit - 0.1, T5.quit + 0.1)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={164} t="FULL SCENES" size={52} c={PAL.navy} />{Array.from({ length: 6 }, (_, i) => { const on = i === 0 ? ease(now, T5.one, T5.one + 0.3) : 0; return <g key={i} transform={`translate(${c.x - 200 + i * 80} 252)`}><path d="M -28 66 L -28 26 Q -28 2 0 2 Q 28 2 28 26 L 28 66 Z" fill={on > 0.5 ? "#ff8a3d" : "#d5dbe8"} /><circle cy={-22} r={21} fill={on > 0.5 ? "#ff8a3d" : "#d5dbe8"} /></g>; })}<T x={c.x} y={388} t="ABOUT 1 IN 5 OR 6" size={48} c="#c2560f" o={ease(now, T5.one, T5.one + 0.3)} /></g>}
          {/* counter + microwave */}
          <rect x={104} y={706} width={480} height={FEET - 712} fill="#7cc4b8" />{[126, 354].map((x) => <g key={x}><rect x={x} y={732} width={208} height={142} rx={10} fill="#93d6ca" /><path d={`M ${x + 84} 754 L ${x + 124} 754`} strokeWidth={9} stroke="#fffaf0" /></g>)}<rect x={84} y={686} width={520} height={26} rx={8} fill="#fffaf0" />
          <rect x={156} y={526} width={370} height={160} rx={16} fill="#f4f7ff" /><rect x={MW.x - MW.w / 2} y={MW.y - MW.h / 2} width={MW.w} height={MW.h} rx={10} fill="#ffcf6b" /><ellipse cx={MW.x} cy={MW.y + 36} rx={66} ry={9} fill="#ffffff" /><path d={`M ${MW.x - 42} ${MW.y + 4} L ${MW.x + 42} ${MW.y + 4} Q ${MW.x + 36} ${MW.y + 34} ${MW.x} ${MW.y + 34} Q ${MW.x - 36} ${MW.y + 34} ${MW.x - 42} ${MW.y + 4} Z`} fill="#4d92f0" />
          <rect x={412} y={550} width={98} height={48} rx={8} fill="#232a5c" /><T x={461} y={586} t={`0:${String(left).padStart(2, "0")}`} size={34} c="#7fe3ff" />{[0, 1, 2].map((i) => <circle key={i} cx={432 + i * 29} cy={636} r={10} fill="#c0c7d4" />)}
        </P>
        <Fl now={now} n={n} f={FLOW_R} p={pt ? picPop(now, pt) : 1} />
        <Ethan x={800 + shiver} y={FEET} scale={CAST_S} facing={1} expression={now < T5.taps ? "shock" : "neutral"} leftArm={14} rightArm={now > T5.bucks && now < T5.taps - 0.2 ? 27 : 14} hold={holding ? <g><rect x={-15} y={-27} width={30} height={52} rx={6} fill="#33415c" /><rect x={-11} y={-21} width={22} height={38} rx={2} fill="#8fd8ff" /></g> : undefined} />
        <Brain x={1180} y={FEET} scale={1.2} mood={now > T5.squir2 && now < T5.rev ? "shock" : "happy"} leftArm={16} rightArm={16} />
        <Icon x={1180} y={420} p={box(now, T5.taps + 0.1, T5.squir2 - 0.3)}><path d="M -26 -84 L 26 -84 L 32 -50 L -32 -50 Z M -26 84 L 26 84 L 32 50 L -32 50 Z" fill="#ff8f6b" /><circle r={56} fill="#fffaf0" /><circle r={56} fill="none" stroke="#4d92f0" strokeWidth={7} /><path d={`M 0 0 L 0 -34 M 0 0 L ${36 * Math.sin(now * 1.05)} ${-36 * Math.cos(now * 1.05)}`} strokeWidth={7} /></Icon>
        <Bubble x={1092} y={146} t="They still quit?" p={box(now, T5.quit - 0.1, T5.taps + 0.4)} tx={900} ty={322} size={38} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.sec, T5.phone - 0.4, "45 SECONDS", C_KEY], [T5.phone - 0.2, T5.squir2 - 0.2, "PHONE ALREADY OUT", C_WARN], [T5.lunch - 0.1, T5.rev - 0.2, "SQUIRRELS BY LUNCHTIME", C_KEY], [T5.scenes, DD.from - 0.4, "NOT EVERYONE SAW FULL SCENES"]]} /></Screen>
    </>
  );
};

// ================================================================== D · HARBOUR
const HC: Fr = { x: 84, y: 92, w: 460, h: 92 };
const harNeon = [bNeon("har-card", HC, NEO.pink), frNeon("har-flow", FLOW_R, NEO.gold)];
const HA_OUT: CamKey = [DE.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const STREAM: readonly React.ReactNode[] = [
  <g key="eye"><path d="M -25 0 Q 0 -24 25 0 Q 0 24 -25 0 Z" fill="#ffffff" /><circle r={9} fill={PAL.ink} stroke="none" /></g>,
  <g key="note"><path d="M -4 14 L -4 -22 L 16 -16" fill="none" strokeWidth={6} /><ellipse cx={-12} cy={15} rx={10} ry={8} fill={PAL.ink} /></g>,
  <g key="sun"><circle r={12} fill="#ff8a3d" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 18 0 L 25 0" transform={`rotate(${i * 45})`} strokeWidth={5} stroke="#c2560f" />)}</g>,
];
const HarbourD: React.FC<Now> = ({ now }) => {
  const cut = ease(now, T5.take + 0.5, T5.take + 1.2);
  const flow = Math.max(1 - ease(now, T5.rest - 0.3, T5.rest + 0.2), ease(now, T5.stream - 0.5, T5.stream)) * (1 - ease(now, T5.take + 0.1, T5.take + 0.6));
  const bx = 800 - 46 * cut + 10 * cut * Math.sin(now * 1.1), by = 640 + (6 + 6 * cut) * Math.sin(now * 1.8);
  const show = now > T5.builds - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, HA_OUT)} worldW={1920} shot="hl-harbour">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={800} fill="#ffe6cf" /><circle cx={1190} cy={520} r={110} fill="#ffd27a" /><rect x={-100} y={606} width={2120} height={700} fill="#7cc8ef" />
          <path d={`M -100 ${930} Q 400 906 960 934 T 2020 926 L 2020 1300 L -100 1300 Z`} fill="#f3d9a0" stroke={PAL.ink} strokeWidth={2.6} />
          {[656, 720].map((y, k) => <path key={y} fill="none" stroke="#c9ecff" strokeWidth={6} strokeLinecap="round" d={Array.from({ length: 13 }, (_, i) => `M ${-30 + i * 160 + k * 70 + 12 * Math.sin(now * 1.3 + k)} ${y} q 20 -14 40 0`).join(" ")} />)}
        </L>
        <NeonGroup props={harNeon} />
        <P>
          <path d="M -40 606 L 1960 606" stroke="#4f9fcb" strokeWidth={4} />
          <Card b={HC} /><T x={mid(HC).x} y={155} t="STIMULATION" size={52} c={PAL.navy} />
          {/* anchor, its name and the rope */}
          <path d="M 1060 820 L 1060 902 M 1026 844 L 1094 844 M 1006 872 Q 1014 916 1060 916 Q 1106 916 1114 872" fill="none" strokeWidth={19} /><path d="M 1060 820 L 1060 902 M 1026 844 L 1094 844 M 1006 872 Q 1014 916 1060 916 Q 1106 916 1114 872" fill="none" strokeWidth={12} stroke="#8a93ab" /><circle cx={1060} cy={808} r={14} fill="none" strokeWidth={9} stroke="#5a6488" />
          <rect x={1140} y={826} width={236} height={66} rx={14} fill="#fffaf0" /><T x={1258} y={873} t="REALITY" size={46} c={PAL.navy} />
          {(() => { const d = cut < 0.5 ? `M ${bx + 168} ${by + 34} Q ${1040} ${by + 60} 1060 794` : `M 1060 794 Q ${1046 + 10 * Math.sin(now * 2)} 740 ${1072 + 14 * Math.sin(now * 2 + 1)} 700`; return <><path d={d} fill="none" strokeWidth={12} /><path d={d} fill="none" strokeWidth={7} stroke="#e8c48a" /></>; })()}
          {flow > 0.01 && Array.from({ length: 5 }, (_, i) => { const u = (((now * 0.16 + i / 5) % 1) + 1) % 1; const o = flow * clamp01(u * 8) * clamp01((1 - u) * 8); return <g key={i} opacity={o} transform={`translate(${lerp(130, 590, u)} ${270 + 150 * u * u})`}><circle r={38} fill={["#fff2a8", "#d6f0ff", "#ffe0d2", "#e6dcff", "#d8f5e6"][i]} />{STREAM[i % 3]}</g>; })}
        </P>
        <g transform={`rotate(${cut * 3 * Math.sin(now * 1.4)} ${bx} ${by})`}>
          <Brain x={bx} y={by + 44} scale={1.15} mood={show ? "happy" : cut > 0.4 ? "worried" : flow > 0.5 ? "happy" : "neutral"} leftArm={flow > 0.5 ? 70 : 20} rightArm={show ? 120 : 20} />
          <P><path d={`M ${bx - 200} ${by - 6} L ${bx + 200} ${by - 6} Q ${bx + 180} ${by + 84} ${bx + 120} ${by + 92} L ${bx - 120} ${by + 92} Q ${bx - 180} ${by + 84} ${bx - 200} ${by - 6} Z`} fill="#ff7f6e" /><path d={`M ${bx - 192} ${by + 26} L ${bx + 192} ${by + 26}`} strokeWidth={9} stroke="#fffaf0" /></P>
        </g>
        <P>{[1540, 1700, 1860].map((x) => <rect key={x} x={x - 14} y={FEET + 20} width={28} height={300} fill="#a86f42" />)}<rect x={1480} y={FEET} width={540} height={30} rx={8} fill="#d99a5b" /></P>
        <Fl now={now} n={show ? 32 : 24} f={FLOW_R} p={picPop(now, T5.builds - 0.1)} />
        <HostR now={now} x={HOST_X} wow={cut > 0.4 && !show} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.rest, T5.stream - 0.2, "IT DOES NOT JUST REST", C_KEY], [T5.stream, T5.anchor - 0.2, "A STEADY STREAM"], [T5.anchor, T5.take - 0.1, "ANCHORED TO REALITY", C_GOOD], [T5.take + 0.4, T5.builds - 0.3, "STREAM GONE", C_WARN], [T5.builds, DE.from - 0.35, "ITS OWN ENTERTAINMENT", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE CLIMB, step 4 → 5
const CLK: readonly CamKey[] = [[DE.to, 1.0, 960, 540], [DG.from - 0.6, 1.0, 960, 540], [DG.from, 1.6, stepX(5), 700]];
const STEP5: Fr = { x: stepX(5), y: (stepTop(5) + FEET) / 2 + 4, w: CLIMB.w - 8, h: FEET - stepTop(5) - 24 };
const ClimbE: React.FC<Now> = ({ now }) => {
  const q = pop(now, T5.front), r = pop(now, T5.phantom - 0.1), g = ease(now, T5.phantom - 0.1, T5.phantom + 0.5);
  const lit = now > T5.five - 0.1 ? 5 : 4;
  return (
    <>
      <SafeShot now={now} keys={CLK} worldW={1920} shot="hl-climb5">
        <Climb now={now} lit={lit} on={lit} />
        <Shade x={stepX(3)} y={stepTop(3) - 4} scale={0.86} o={g * (0.85 + 0.12 * Math.sin(now * 3))} />
        <Ethan x={stepX(4)} y={stepTop(4) - 4} scale={0.86} facing={1} expression={now > T5.behind - 0.2 ? "shock" : "neutral"} rightArm={now > T5.five && now < T5.front ? 100 : 14} leftArm={14} />
        <P>
          {q > 0.01 && <g transform={`translate(330 172) scale(${Math.min(1.04, q)})`}><rect x={-250} y={-76} width={500} height={152} rx={20} fill="#ffffff" /><g transform="translate(-168 0) scale(1.5)"><circle r={33} fill={PAL.bad} /><path d="M -12 -12 L 12 12 M 12 -12 L -12 12" stroke="#ffffff" strokeWidth={7} /></g><T x={62} y={18} t="IN FRONT" size={52} c={PAL.navy} /></g>}
          {r > 0.01 && <g transform={`translate(860 172) scale(${Math.min(1.04, r)})`}><rect x={-250} y={-76} width={500} height={152} rx={20} fill="#fff2a8" /><g transform="translate(-168 0) scale(1.5)"><circle r={33} fill={PAL.good} /><path d="M -14 1 L -4 12 L 16 -11" fill="none" stroke="#ffffff" strokeWidth={7} /></g><T x={62} y={18} t="BEHIND YOU" size={50} c={PAL.navy} /></g>}
        </P>
        <HostR now={now} x={CLIMB.host} y={FEET + 20} wow={now > T5.phantom} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.five, T5.front - 0.2, "LEVEL 5: EVEN STRANGER", C_KEY], [T5.phantom, DG.from - 0.4, "A PHANTOM PERSON", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== G · DAWN RIDGE, the Third Man
const TM: Fr = { x: 84, y: 372, w: 560, h: 190 };
const dawnNeon = [bNeon("dawn-card", TM, NEO.pink), frNeon("dawn-flow", FLOW_R, NEO.purple)];
const DW_OUT: CamKey = [DH.from, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];
const DawnG: React.FC<Now> = ({ now }) => {
  const badge = (x: number, t: number, label: string, ch: React.ReactNode) => { const q = pop(now, t - 0.1); return q > 0.01 && <g key={label} transform={`translate(${x} 176) scale(${Math.min(1.05, q)})`}><circle r={74} fill="#fffaf0" />{ch}<rect x={-96} y={86} width={192} height={48} rx={12} fill="#fffaf0" /><T x={0} y={121} t={label} size={31} c={PAL.navy} /></g>; };
  const s = now * 5.2, bob = -7 * Math.abs(Math.sin(s));
  const sh = ease(now, T5.invis - 0.1, T5.invis + 0.6);
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, DW_OUT)} worldW={1920} shot="hl-dawn">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1300} fill="#ffe7c4" /><circle cx={980} cy={420} r={130} fill="#ffd27a" />
          <path d="M -100 760 L 180 560 L 400 690 L 660 470 L 900 700 L 1180 480 L 1420 690 L 1700 520 L 2020 720 L 2020 1300 L -100 1300 Z" fill="#cdb7f0" stroke={PAL.ink} strokeWidth={2.6} strokeLinejoin="round" />
          <path d={`M -100 ${FEET - 26} Q 960 ${FEET - 50} 2020 ${FEET - 26} L 2020 1300 L -100 1300 Z`} fill="#ffffff" stroke={PAL.ink} strokeWidth={2.6} />
          {Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={((((i * 210 - now * 60) % 2100) + 2100) % 2100) - 60} cy={950 + (i % 2) * 24} rx={20} ry={7} fill="#e2d8f5" />)}
        </L>
        <Snow now={now} />
        <NeonGroup props={dawnNeon} />
        <P>
          {badge(180, T5.climb, "CLIMBERS", <><path d="M -56 34 L -14 -38 L 10 0 L 26 -20 L 56 34 Z" fill="#8fb8e0" /><path d="M -28 -14 L -14 -38 L 0 -16 L -14 -8 Z" fill="#ffffff" /></>)}
          {badge(395, T5.polar, "EXPLORERS", <><path d="M 0 -48 L 0 34" strokeWidth={8} /><path d="M 4 -48 L 48 -32 L 4 -14 Z" fill="#ff6f61" /><path d="M -50 36 Q 0 16 50 36 Z" fill="#dff1fb" /></>)}
          {badge(610, T5.ship, "SURVIVORS", <><path d="M -48 14 L 48 14 L 34 38 L -34 38 Z" fill="#d3965c" /><path d="M 0 14 L 0 -48" strokeWidth={7} /><path d="M 6 -44 L 40 2 L 6 2 Z" fill="#fffaf0" /><path d="M -58 46 q 14 -12 28 0 t 28 0 t 28 0 t 28 0" fill="none" stroke="#4d9fe8" strokeWidth={6} /></>)}
          <Card b={TM} /><T x={mid(TM).x} y={492} t="?" size={110} c="#c9b6ee" o={1 - ease(now, T5.third - 0.3, T5.third - 0.1)} /><g opacity={ease(now, T5.third - 0.1, T5.third + 0.1)}><T x={mid(TM).x} y={452} t="THE THIRD MAN" size={60} c={PAL.navy} /><T x={mid(TM).x} y={524} t="FACTOR" size={60} c="#d8342c" /></g>
        </P>
        <Fl now={now} n={33} f={FLOW_R} />
        {sh > 0.01 && <g opacity={0.42 * sh}><Trekker n={1} x={845} y={FEET + 8 + bob} scale={CAST_S} facing={1} walkPhase={s} leftArm={12} rightArm={12} /></g>}
        <Trekker n={1} x={1150} y={FEET + 8 + bob} scale={CAST_S} facing={1} walkPhase={s} expression={now > T5.over ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <HostR now={now} x={HOST_X} wow={now > T5.invis} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.century, T5.climb - 0.1, "FOR OVER A CENTURY"], [T5.invis, T5.step - 0.2, "AN INVISIBLE COMPANION", C_WARN], [T5.step, DH.from - 0.35, "STEP FOR STEP", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== H · SOUTH GEORGIA, 1916
const TR_S = 1.5;
export const FOURTH_GATE = { x: RIDGE.fourth, y: FEET + 8 - 314 * TR_S, r: 50 };
export const FOURTH_KEYS: readonly CamKey[] = [[DH.to, 1.0, 960, 540], [FOURTH_OUT.from - 0.6, 1.0, 960, 540], [FOURTH_OUT.from, 1.8, FOURTH_GATE.x, FOURTH_GATE.y]];
export const RidgeH: React.FC<Now> = ({ now }) => {
  const s = now * 5, bob = -6 * Math.abs(Math.sin(s));
  const pals = now > T5.both - 0.1, k = ease(now, T5.four - 0.1, T5.four + 0.5);
  const num = (x: number, t: number, n: string, c: string) => <Icon key={n} x={x} y={262} p={pop(now, t)}><circle r={42} fill={c} /><T x={0} y={18} t={n} size={52} c="#ffffff" /></Icon>;
  return (
    <>
      <SafeShot now={now} keys={FOURTH_KEYS} worldW={1920} shot="hl-georgia">
        <Ridge now={now} pic={!pals} />
        {pals && <><P><rect x={1350} y={127} width={480} height={270} rx={14} fill="#ffffff" /></P><Framed item={ARCHIVE.worsley} x={1468} y={240} w={200} h={200} p={pop(now, T5.both - 0.1)} t={0} label="WORSLEY" /><Framed item={ARCHIVE.crean} x={1712} y={240} w={200} h={200} p={pop(now, T5.both + 0.1)} t={0} label="CREAN" /></>}
        <Shade x={RIDGE.fourth} y={FEET + 8 + bob} scale={TR_S} o={0.9 * k} />
        {RIDGE.men.map((x, i) => <Trekker key={x} n={i} x={x} y={FEET + 8 + bob} scale={TR_S} facing={-1} walkPhase={s} expression={now > T5.same - 0.3 ? "shock" : "neutral"} leftArm={12} rightArm={12} />)}
        {RIDGE.men.map((x, i) => num(x, T5.men2 + i * 0.25, String(i + 1), "#4d92f0"))}
        {num(RIDGE.fourth, T5.four, "4", "#6a4fc0")}
        <HostR now={now} x={RIDGE.host} wow={now > T5.four} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.y1916 + 0.1, T5.hours - 0.2, "1916", C_KEY], [T5.hours, T5.georgia - 0.1, "36 HOURS ON FOOT", C_KEY], [T5.georgia, T5.wrote - 0.1, "SOUTH GEORGIA"], [T5.four, T5.silent - 0.1, "FOUR, NOT THREE", C_WARN], [T5.silent, T5.both - 0.3, "HE SAID NOTHING"], [T5.both + 0.1, FOURTH_OUT.from - 0.4, "ALL THREE FELT IT", C_WARN]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT5_SCENES = [
  crossScene("hl-dive-goggles", DA.from, DA.to, { outer: CubicleG, inner: CinemaA, portal: gateCircle(GOG_KEYS, DA.from, 1920, GOG_GATE.x, GOG_GATE.y, GOG_GATE.r), flash: null }),
  mkScene("hl-cinema", DA.to, DB.from, CinemaA),
  crossScene("hl-dive-screen", DB.from, DB.to, { outer: CinemaA, inner: SecondB, portal: gr([CI_OUT], DB.from, SCR), flash: null }),
  mkScene("hl-second", DB.to, DC.from, SecondB),
  crossScene("hl-dive-spirit", DC.from, DC.to, { outer: SecondB, inner: KitchenC, portal: gr([SB_OUT], DC.from, FLOW_R), flash: null }),
  mkScene("hl-kitchen", DC.to, DD.from, KitchenC),
  crossScene("hl-dive-microwave", DD.from, DD.to, { outer: KitchenC, inner: HarbourD, portal: gr([KI_OUT], DD.from, MW, 10), flash: null }),
  mkScene("hl-harbour", DD.to, DE.from, HarbourD),
  crossScene("hl-dive-theatre", DE.from, DE.to, { outer: HarbourD, inner: ClimbE, portal: gr([HA_OUT], DE.from, FLOW_R), flash: null }),
  mkScene("hl-climb5", DE.to, DG.from, ClimbE),
  crossScene("hl-dive-step5", DG.from, DG.to, { outer: ClimbE, inner: DawnG, portal: gr(CLK, DG.from, STEP5, 6), flash: null }),
  mkScene("hl-dawn", DG.to, DH.from, DawnG),
  crossScene("hl-dive-ridgepic", DH.from, DH.to, { outer: DawnG, inner: RidgeH, portal: gr([DW_OUT], DH.from, FLOW_R), flash: null }),
  mkScene("hl-georgia", DH.to, FOURTH_OUT.from, RidgeH),
];

export const ACT5_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.78), cue(T5.show + 0.9, "ding", 0.4), cue(T5.dream, "sparkle-twinkle", 0.4), cue(T5.movie, "click"), cue(T5.off, "pop-small"), cue(T5.dots, "pop"), cue(T5.men - 0.1, "camera-shutter", 0.35), cue(T5.animals - 0.1, "pop"), cue(T5.teeth - 0.1, "pop"), cue(T5.river, "whoosh-soft"), cue(T5.famous, "camera-shutter", 0.35), cue(T5.squir - 0.1, "pop"), cue(T5.march, "click"), cue(DB.from, "whoosh", 0.78),
  cue(T5.two, "pop-small"), cue(T5.second - 0.1, "whoosh-soft"), cue(T5.beside, "pop"), cue(DC.from, "whoosh", 0.78),
  cue(T5.shud, "pop-small"), cue(T5.bucks - 0.1, "clink", 0.4), cue(T5.lie, "click"), cue(T5.quit - 0.1, "pop"), cue(T5.taps + 0.1, "pop"), cue(T5.sec, "clock-tick", 0.5), cue(T5.micro, "click"), cue(T5.phone - 0.3, "notification", 0.45), cue(T5.squir2 - 0.1, "camera-shutter", 0.24), cue(T5.lunch, "ding", 0.4), cue(T5.rev - 0.1, "swipe", 0.5), cue(T5.scenes, "pop-small"), cue(T5.one, "pop"), cue(DD.from, "whoosh", 0.78),
  cue(T5.lesson, "pop-small"), cue(T5.rest, "pop"), cue(T5.stream - 0.3, "whoosh-soft"), cue(T5.anchor, "ding", 0.4), cue(T5.take + 0.3, "power-down", 0.7), cue(T5.builds - 0.1, "sparkle-twinkle", 0.4), cue(DE.from, "whoosh", 0.78),
  cue(T5.five, "ding", 0.28), cue(T5.stranger, "pop-small"), cue(T5.front, "pop"), cue(T5.phantom - 0.1, "whoosh-soft"), cue(T5.behind, "pop"), cue(DG.from, "whoosh", 0.78),
  cue(T5.century, "pop-small", 0.6), cue(T5.climb - 0.1, "pop"), cue(T5.polar - 0.1, "pop"), cue(T5.ship - 0.1, "pop"), cue(T5.third - 0.1, "marker", 0.45), cue(T5.over, "click"), cue(T5.invis - 0.1, "whoosh-soft"), cue(T5.step, "pop-small"), cue(DH.from, "whoosh", 0.78),
  cue(T5.y1916 + 0.1, "pop-small"), cue(T5.shack, "camera-shutter", 0.35), cue(T5.men2, "pop"), cue(T5.hours, "clock-tick", 0.5), cue(T5.georgia, "pop-small"), cue(T5.wrote, "marker", 0.45), cue(T5.four, "notification", 0.45), cue(T5.silent, "click", 0.5), cue(T5.both - 0.1, "camera-shutter", 0.35), cue(T5.same, "ding", 0.4),
];
