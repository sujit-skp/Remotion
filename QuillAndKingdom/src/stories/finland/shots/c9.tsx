// Chapter 9 "The First Door" (18:08–20:17, b223–b249).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, GOLD, PL, SU, city, name, reg } from "../kit";
import { Big, Bureau, Candle, Chip, Country, Door, DoorHall, F, Lectern, March, P, Panel, PriceTag, S, Score, Stage, Station, Tag, Talk, Tank, Words, lerp, osc, ramp, wf } from "../draw";
import { Hand } from "./c3";

const again = (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={960} y={92} text="MARCH 7, 1940" o={ramp(c.abs, wf(223, "March") - 0.1)} size={46} />}><Station sec={c.sec} snow sign="MOSCOW" /><F k="paasikivi" x={420 + 120 * c.sec} y={1056} s={1.42} walk={c.sec * 7} mood="worried" /><F k="ryti" x={130 + 120 * c.sec} y={1050} s={1.3} holdR="suitcase" rightArm={18} walk={c.sec * 7 + 2} /></Stage>;
const worse = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[700, 640]} over={<Tag x={960} y={82} text={c.abs > wf(224, "worse") - 0.4 ? "A MUCH WORSE HAND" : "SAME ERRAND, SAME BUILDING"} o={ramp(c.abs, wf(224, "same") - 0.2)} size={44} />}>
    <Talk><F k="paasikivi" x={560} y={1010} s={1.5} holdR="none" rightArm={osc(c.sec, 2, 82, 90)} mood="worried" /><Hand x={840} y={810} rot={osc(c.sec, 2, 2, 8)} col="#8a929c" /><g transform="translate(1330 700)" {...S}><rect x={-60} y={-90} width={120} height={300} rx={10} fill="#7a3f24" /></g></Talk>
  </Stage>
);
const nochair = (c: Ctx) => {
  const z = ramp(c.abs, wf(226, "beside") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1100, 620]} over={<><Tag x={860} y={92} text="STALIN: NOT COMING" o={ramp(c.abs, wf(225, "not") - 0.2) * (1 - ramp(c.abs, wf(226, "Molotov") - 0.4, 0.3))} size={42} /><Tag x={1330} y={92} text="ZHDANOV, WITH A PEN" o={ramp(c.abs, wf(226, "Andrei") - 0.3)} size={42} /></>}>
      <Talk map={false}><g transform="translate(860 700)" {...S}><rect x={-80} y={-150} width={160} height={360} rx={12} fill="#b8332a" /><rect x={-80} y={-150} width={160} height={40} rx={8} fill="#c8962e" /></g><F k="paasikivi" x={360} y={1010} s={1.36} holdR="papers" rightArm={osc(c.sec, 1.6, 50, 70)} mood="worried" /><F k="molotov" x={1240} y={1010} s={1.42} facing={-1} rightArm={osc(c.sec, 1.2, 60, 92)} />{z > 0 && <g opacity={z}><F k="zhdanov" x={1560} y={1010} s={1.42} facing={-1} holdR="pen" rightArm={osc(c.sec, 1.3, 56, 74)} mood="stern" /></g>}</Talk>
    </Stage>
  );
};
const notthis = (c: Ctx) => <Stage c={c} z0={1} z1={1.07} focus={[960, 600]} over={<Tag x={960} y={82} text="NOT THE CEREMONY HE ORDERED" o={ramp(c.abs, wf(227, "not") - 0.1)} size={44} />}><Bureau winter front={<g transform="translate(1300 650) scale(0.92)"><Score x={0} y={0} rot={6} stamp="NOT PLAYED" /></g>}><F k="zhdanov" x={880} y={1010} s={1.46} holdR="pen" rightArm={18} mood="angry" nod={osc(c.sec, 2, 4, 10)} /></Bureau></Stage>;
/** Stalin at the rostrum before his commanders, 17 April 1940 */
const Hall: React.FC<{ c: Ctx; x?: number; arm?: number; mood?: "stern" | "angry" | "smug"; crowd?: boolean }> = ({ c, x = 960, arm = 90, mood = "stern", crowd = true }) => (
  <g><Panel c="#8a3a3a" c2="#9a4646" dado="#5a2a24" floor="#6a3a2a" /><F k="stalin" x={x} y={960} s={1.4} rightArm={arm} mood={mood} /><Lectern x={x} y={1010} s={1.08} />
    {crowd && Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${60 + i * 230} 1005)`} {...S}><path d="M -84 150 V 40 Q -76 -8 0 -8 Q 76 -8 84 40 V 150 Z" fill={["#8a8a5a", "#7f8460", "#8a8468"][i % 3]} /><rect x={-66} y={0} width={36} height={12} fill="#c8262c" strokeWidth={3} /><rect x={30} y={0} width={36} height={12} fill="#c8262c" strokeWidth={3} /><circle cy={-62} r={58} fill="#fdfcf8" /><path d="M -58 -62 Q -62 -124 0 -122 Q 62 -124 58 -62 Q 50 -28 0 -26 Q -50 -28 -58 -62 Z" fill={["#5a3a22", "#8a8078", "#2a211b", "#9a6a3a"][i % 4]} /></g>)}</g>
);
const closed = (c: Ctx) => <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<><Chip text="MOSCOW · APRIL 17, 1940" o={ramp(c.abs, wf(232, "Five") - 0.1)} /><Tag x={1400} y={82} text="A CLOSED MEETING" o={ramp(c.abs, wf(232, "closed") - 0.2)} size={42} /></>}><Hall c={c} arm={osc(c.sec, 1.6, 60, 108)} /></Stage>;
const choose = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1300, 600]} over={<Words c={c} x={60} y={70} w={1240} size={50} color="#c8262c" lines={["CHOOSE ONE OF THE TWO.", "EITHER YOU MAKE BIG CONCESSIONS,", "OR WE WILL PULVERIZE YOU,", "AND YOU WILL GET A GOVERNMENT", "OF KUUSINEN."]} at={[wf(235, "Choose"), wf(235, "Either"), wf(235, "or"), wf(235, "and"), wf(235, "Kuusinen")]} who="Stalin, 17 April 1940 · our translation" />}>
    <Hall c={c} x={1570} arm={osc(c.sec, 0.9, 80, 130)} mood="angry" />
  </Stage>
);
const gut = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="“THEY PREFERRED TO MAKE CONCESSIONS.”" o={ramp(c.abs, wf(236, "They") - 0.1)} size={42} />}>
    <Panel c="#6a3a5a" c2="#784668" dado="#4a2840" floor="#a8693c" /><F k="kuusinen" x={560} y={1050} s={1.5} holdR="sword" rightArm={osc(c.sec, 0.9, 70, 110)} mood="sly" /><F k="tanner" x={1130} y={1050} s={1.36} facing={-1} holdR="papers" rightArm={osc(c.sec, 0.5, 60, 72)} mood="surprised" lean={-6} /><F k="paasikivi" x={1520} y={1056} s={1.42} facing={-1} holdR="papers" rightArm={osc(c.sec, 0.7, 60, 76)} mood="worried" />
  </Stage>
);
const peter = (c: Ctx) => {
  const w = c.abs > wf(239, "He") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={w ? <Tag x={960} y={82} text="“A STROLL”" o={ramp(c.abs, wf(239, "stroll") - 0.4)} size={54} /> : <Big c={c} x={1330} y={300} at={wf(239, "twenty") - 0.2} text="21 YEARS" sub="PETER THE GREAT’S WAR" size={130} />}>
      <Country t={w ? "summer" : "snow"} sec={c.sec} id="f9p" />{!w ? <F k="mannerheim18" x={620} y={1060} s={1.62} outfit="frock" coat="#2f5a3a" trim="#e3b54a" hat="none" hair="long" hairColor="#2a1f18" beard="moustache" boards={undefined} holdR="sword" rightArm={osc(c.sec, 1.4, 60, 96)} mood="stern" /> : <March c={c} k="red39" n={5} x={-200} y={1056} gap={330} s={1.32} v={110} o={{ mood: "happy", holdR: "none", rightArm: 60 }} />}
    </Stage>
  );
};
const invincible = (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[1300, 600]} over={<Words c={c} x={80} y={120} w={1140} size={64} color="#c8262c" lines={["THERE HAVE NEVER BEEN", "ANY INVINCIBLE ARMIES", "IN HISTORY."]} at={[wf(240, "There"), wf(240, "any"), wf(240, "in")]} who="Stalin, 17 April 1940 · our translation" />}><Hall c={c} x={1530} arm={osc(c.sec, 1.1, 60, 120)} mood="stern" /></Stage>;
const count = (c: Ctx) => <Candle c={c} lines={[["ALMOST 49,000", "the lowest Soviet count", wf(241, "almost") - 0.2], ["127,000", "later Russian research", wf(242, "hundred") - 0.4], ["MORE THAN 167,000", "one list of names", wf(242, "goes") - 0.2]]} />;
const swamp = (c: Ctx) => {
  const k = ramp(c.abs, wf(243, "swamp") - 1.2, 1.6);
  return <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Tag x={960} y={82} text="SPRING IS COMING" o={ramp(c.abs, wf(243, "spring") - 0.1)} size={46} />}><Country t="summer" sec={c.sec} id="f9s" /><rect x={-60} y={880} width={2040} height={320} fill="#7a6a48" {...S} /><clipPath id="f9sw"><rect x={-60} y={-60} width={2040} height={1070} /></clipPath><g clipPath="url(#f9sw)"><g transform={`translate(1150 ${1020 + 110 * k}) rotate(${-7 * k})`}><Tank x={0} y={0} s={1.35} /></g></g><path d="M 700 1010 Q 900 975 1150 1006 Q 1400 980 1640 1012 Q 1400 1070 1150 1060 Q 860 1070 700 1010 Z" fill="#6a5a3a" {...S} /><F k="red39" x={420} y={1056} s={1.36} holdR="none" rightArm={osc(c.sec, 0.8, 60, 104)} mood="surprised" /></Stage>;
};
const spies = (c: Ctx) => {
  const g = ramp(c.abs, wf(244, "bigger") - 0.9, 1.2), l = c.abs > wf(245, "last") - 0.1;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={330} y={330} text="THE REAL PLAN" o={ramp(c.abs, wf(244, "plan") - 0.3)} size={36} /><Tag x={1420} y={82} text={l ? "A WAR WITH LONDON?" : "THE PLAN HE HEARD ABOUT"} o={g} size={42} /></>}>
      <Panel c="#4a4f7a" c2="#565c8a" dado="#33365a" floor="#7a5a44" /><g opacity={0.8} style={{ filter: "brightness(0.13)" }}><F k="british" x={1470} y={1090} s={lerp(0.5, 1.95, g)} rightArm={osc(c.sec, 2, 60, 84)} /></g>
      <F k="british" x={330} y={1050} s={0.86} rightArm={osc(c.sec, 1.4, 60, 90)} /><F k="official" x={700} y={1056} s={1.3} glass="eyes" holdR="none" lean={osc(c.sec, 1.8, 0, 6)} mood="surprised" /><F k="stalin" x={1090} y={1056} s={1.4} rightArm={20} mood="worried" lean={-4} />
    </Stage>
  );
};
const paid = (c: Ctx) => <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={82} text="TIME TO STOP PAYING" o={ramp(c.abs, wf(247, "stop") - 0.2)} size={44} />}><Talk front={<g {...S}><path d="M 1060 850 Q 1060 780 1140 780 H 1300 Q 1380 780 1380 850 Q 1380 884 1340 884 H 1100 Q 1060 884 1060 850 Z" fill="#7a4a28" /><path d={`M 1060 816 Q 1220 ${lerp(700, 850, ramp(c.abs, wf(247, "stop") - 0.3, 0.6))} 1380 816`} fill="#8a5a34" /><circle cx={1220} cy={836} r={13} fill="#e8b84a" /></g>}><F k="stalin" x={860} y={1010} s={1.5} rightArm={osc(c.sec, 1.6, 50, 66)} mood="smug" /></Talk></Stage>;
const shut = (c: Ctx) => {
  const k = ramp(c.abs, wf(248, "closed") - 0.3, 0.9), e = c.abs > wf(249, "Finland") - 0.1;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1200, 620]} over={<Tag x={720} y={92} text={e ? "TOO EXPENSIVE TO FINISH" : "THE FIRST DOOR CLOSES"} o={ramp(c.abs, wf(248, "door") - 0.3)} size={44} />}>
      <DoorHall /><g transform="translate(1390 905) scale(1.35)"><Door x={0} y={0} year="1940" open={lerp(0.62, 0, k)} /></g>{k > 0.9 && <g transform={`rotate(${osc(c.sec, 1.7, -4, 4)} 1390 500)`}><PriceTag x={1390} y={480} s={1.35} t="COSTLY" c="#e88a7a" /></g>}
      <F k="stalin" x={e ? Math.max(330, 900 - 70 * (c.abs - wf(249, "Finland") + 0.1)) : 900} y={1056} s={1.46} facing={e ? -1 : 1} walk={e && c.abs < wf(249, "Finland") + 7 ? c.sec * 6 : undefined} rightArm={k < 1 ? 86 : 20} mood="calm" />{e && <g opacity={ramp(c.abs, wf(249, "It") - 0.3)}><F k="fin" x={1700} y={1056} s={1.24} facing={-1} mood="worried" lean={osc(c.sec, 2, 3, 8)} /></g>}
    </Stage>
  );
};

const A = (pts: number[][]) => pts as LL[];
export const c9: Shot[] = [
  { b: 223, kind: "draw", note: "Moscow station, 7 March 1940: the Finns arrive in the snow", draw: again },
  { b: 224, kind: "draw", note: "Kremlin: Paasikivi with a bad hand of cards", draw: worse },
  { b: 225, kind: "draw", note: "Stalin's chair is empty; Molotov talks, Zhdanov holds the pen", draw: nochair, sfx: [[0.12, "pin"], [0.72, "pin"]] },
  { b: 227, kind: "draw", note: "Zhdanov and the score that was not played", draw: notthis, sfx: [[0.3, "paper"]] },
  {
    b: 228, kind: "map", map: "nord", note: "Map: what Finland lost in March 1940", c0: [28, 62.4], z0: 1.18, c1: [28, 61.6], z1: 1.36, date: "13 MARCH 1940",
    layers: [reg("ussr40", SU), reg("fin40", FI), reg("ceded40", FI, { out: 0.35 }), reg("ceded40", GOLD, { t: wf(228, "nine") - 0.4 }), reg("hanko", GOLD, { t: wf(228, "Hanko") - 0.2 }), name([25.6, 63.3], "FINLAND", 62), name([33.6, 62.2], "ABOUT 9%", 66, { color: P.goldLight, t: wf(228, "nine") - 0.1 }), city("viipuri", "Viipuri", -120, -14, { t: wf(228, "Viipuri") - 0.2 }), city("hanko", "Hanko", -60, 46, { t: wf(228, "Hanko") - 0.2 }), city("leningrad", "Leningrad", 14, 40)],
  },
  { b: 229, kind: "card", note: "Host card: more than he asked for, less than everything", title: "HOW MUCH LAND?", host: "l", mood: "smug", body: { bars: [{ label: "Asked for in the autumn", v: 1, shown: "a strip", c: "#c8962e" }, { label: "Taken in March", v: 9, shown: "about 9%", c: "#c8262c" }, { label: "The whole country", v: 100, shown: "100%", c: "#2f62a8" }], caption: "more than he asked, far less than everything" } },
  { b: 231, kind: "draw", note: "Moscow, April 1940: Stalin speaks to his commanders behind closed doors", draw: closed },
  { b: 234, kind: "draw", note: "Stalin's words: choose one of the two", draw: choose, sfx: [[0.25, "paper"]] },
  { b: 236, kind: "draw", note: "Kuusinen with a blade; the Finns prefer to sign", draw: gut },
  {
    b: 237, kind: "map", map: "nord", note: "Map: four invasions before; host", c0: [27.5, 63], z0: 1.2, c1: [27.5, 62.7], z1: 1.34, host: "r", mood: "surprised", tape: "ARROWS ARE SCHEMATIC",
    layers: [reg("ussr39", SU), reg("fin39", FI), ...[[[33, 60.9], [30.4, 61.3], [27, 61.6]], [[32, 60.2], [28.8, 60.75], [25.6, 60.7]], [[33.6, 62.6], [30.6, 63], [27, 63]], [[33.4, 64.6], [30, 64.8], [26.6, 64.6]]].map((arrow, i) => ({ arrow: A(arrow), color: "#ffd24a", w: 15, t: wf(238, "invaded") - 0.2 + i * 0.5, dur: 0.9 })), name([24.4, 63.9], "FOUR TIMES BEFORE", 58, { color: "#fff", t: wf(238, "four") - 0.1 }), city("helsinki", "Helsinki", -150, 30)],
  },
  { b: 239, kind: "draw", note: "Peter the Great and his 21 years; then soldiers on a stroll", draw: peter, sfx: [[0.3, "card"]] },
  { b: 240, kind: "draw", note: "Stalin's words: no invincible armies", draw: invincible, sfx: [[0.1, "paper"]] },
  { b: 241, kind: "draw", note: "Candle: the Soviet dead, three counts", draw: count },
  { b: 243, kind: "draw", note: "Spring: a tank sinks into the swamp", draw: swamp },
  { b: 244, kind: "draw", note: "Spies: a small plan throws a giant shadow", draw: spies, sfx: [[0.45, "close"]] },
  {
    b: 246, kind: "map", map: "isthmus", note: "Map: Leningrad is safe, the border has moved from 20 to about 90 miles; host", c0: [29.5, 60.36], z0: 1.04, c1: [29.5, 60.35], z1: 1.12, date: "13 MARCH 1940", host: "r", mood: "smug",
    layers: [reg("ussr40", "rgba(200,38,44,0.42)"), reg("fin40", "rgba(63,138,224,0.55)"), { line: A([PL.leningrad, PL.mainila]), color: "#fff", w: 9, t: wf(246, "twenty") - 0.3, dur: 0.6 }, name([30.0, 60.02], "20", 60, { t: wf(246, "twenty") - 0.1 }), { arrow: A([PL.mainila, [29.2, 60.46], [28.45, 60.76]]), color: "#ffd24a", w: 14, t: wf(246, "miles") - 0.1, dur: 1 }, name([29.75, 60.62], "ABOUT 90 MILES", 62, { color: P.goldLight, t: wf(246, "ninety") - 0.4 }), city("leningrad", "Leningrad", -180, 0), city("viipuri", "Viipuri", 16, 44)],
  },
  { b: 247, kind: "draw", note: "Stalin closes his purse", draw: paid },
  { b: 248, kind: "draw", note: "The first door closes, a price tag on it; Stalin walks away", draw: shut, sfx: [[0.12, "stamp"]] },
];
