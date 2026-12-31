// Chapter 11 "The Wrong Friend" (22:04–23:57, b273–b294).
import type { Ctx, LL, Shot } from "../../../kit/film";
import { FI, GOLD, SU, city, eastGer, eastPol, name, reg } from "../kit";
import { Big, Bomber, Cabinet, Candle, Chip, F, Fields, INK, P, Panel, Photo, Pics, S, Siege, Stage, TITLE, Tag, lerp, osc, ramp, wf } from "../draw";

const drawn = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="JUNE 25, 1941" o={ramp(c.abs, wf(276, "Three") - 0.1)} /><Tag x={1260} y={82} text="FINLAND GOES TO WAR AS WELL" o={ramp(c.abs, wf(276, "Finland") - 0.2)} size={40} /></>}>
    <Fields sec={c.sec} /><Bomber x={1700 - 210 * c.sec} y={230} s={0.7} /><Bomber x={2150 - 210 * c.sec} y={170} s={0.55} />{[230, 560, 890, 1220, 1550].map((x, i) => <F key={x} k={i % 2 ? "reservist" : "fin"} x={x + 40 * c.sec} y={1056 + (i % 2) * 8} s={1.3} walk={c.sec * 7 + i} rightArm={18} mood={i % 2 ? "worried" : "stern"} nod={osc(c.sec, 2, 0, 5, i)} />)}
  </Stage>
);
const camps = (c: Ctx) => <Photo c={c} n="camp_women.jpg" cap="SOVIET WOMEN IN A FINNISH CAMP, EAST KARELIA" sub="24 April 1942" w={900} h={850} x={620} focus={[0.5, 0.55]} zoom={1.08} host={false}><Big c={c} x={1500} y={480} at={wf(281, "twenty") - 0.2} text="24,000" sub="CIVILIANS, ABOUT" size={140} /></Photo>;
const hunger = (c: Ctx) => <Candle c={c} lines={[["THE FIRST WINTER", "the food ran out", wf(282, "food") - 0.2], ["MORE THAN 3,500 DIED", "most of them of hunger", wf(283, "three") - 0.3]]} />;
const ring = (c: Ctx) => (
  <Pics c={c} title="NOTHING CAME THROUGH" items={[
    { n: "siege_water.jpg", x: 510, y: 600, w: 920, h: 760, rot: -1.5, cap: "QUEUING FOR WATER, DECEMBER 1941", at: c.from + 0.1, focus: "50% 45%" },
    { n: "siege_people.jpg", x: 1440, y: 600, w: 840, h: 760, rot: 1.5, cap: "LENINGRAD, FEBRUARY 1942", at: wf(286, "inside") - 0.3, focus: "45% 45%" },
  ]} />
);
const boss = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="IN CHARGE OF THE CITY: ZHDANOV" o={ramp(c.abs, wf(287, "charge") - 0.2)} size={42} />}><Siege sec={c.sec} /><F k="zhdanov" x={620} y={1056} s={1.46} hat="fur" hatColor="#4a4038" rightArm={osc(c.sec, 1.6, 50, 74)} mood="stern" /></Stage>;
const friends = (c: Ctx) => <Photo c={c} n="hitler_mannerheim_ryti.jpg" cap="HITLER, MANNERHEIM AND PRESIDENT RYTI, FINLAND" sub="4 June 1942, Mannerheim’s 75th birthday" w={1240} h={800} x={740} focus={[0.5, 0.4]} zoom={1.12} mood="grumpy" />;
const street = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={82} text="FROM HERE, NO DIFFERENCE" o={ramp(c.abs, wf(290, "difference") - 0.3)} size={44} />}><Siege sec={c.sec} /><F k="leningrader" x={760 - 22 * c.sec} y={1050} s={1.36} facing={-1} walk={c.sec * 3} lean={10} nod={10} /><F k="leningrader" x={420 - 22 * c.sec} y={1056} s={1.36} facing={-1} walk={c.sec * 3 + 2} coat="#6a4a4a" hat="fur" hatColor="#4a4038" hair="none" lean={8} nod={8} /></Stage>;
const declared = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="DECEMBER 1941" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1260} y={82} text="BRITAIN DECLARES WAR ON FINLAND" o={ramp(c.abs, wf(291, "declared") - 0.1)} size={38} /></>}>
    <Panel c="#3a4a6a" c2="#43557a" dado="#5a3a28" floor="#7a4a34" /><F k="british" x={560} y={1056} s={1.5} holdR="papers" flag="none" rightArm={osc(c.sec, 1.2, 72, 100)} mood="stern" /><F k="tanner" x={1330} y={1056} s={1.4} facing={-1} holdR="none" rightArm={osc(c.sec, 1.4, 20, 40)} mood="worried" lean={-4} />
  </Stage>
);
const steps = (c: Ctx) => {
  const a = wf(291, "So"), T = 7.6, q = Math.min(4, Math.max(0, ((c.abs - a) / T) * 4)), i = Math.min(3, Math.floor(q)), f = q - i, X = [330, 700, 1070, 1440, 1740], Y = [520, 650, 780, 910, 1040], m = ramp(f, 0.35, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={1240} y={92} text="ONE REASONABLE STEP AT A TIME" o={ramp(c.abs, wf(291, "one") - 0.2)} size={42} />}>
      <Panel c="#4a4f6a" c2="#565c7a" dado="#4a4f6a" floor="#33364a" /><g {...S}>{[0, 1, 2, 3].map((k) => <g key={k}><rect x={k ? 145 + k * 370 : -60} y={Y[k]} width={k ? 375 : 580} height={700} fill={["#6a8ab8", "#5f7ba4", "#546c90", "#495d7c"][k]} /><rect x={X[k] - 150} y={Y[k] + 34} width={300} height={64} rx={8} fill={P.cream} /><text x={X[k]} y={Y[k] + 80} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">{["NEWSREELS", "WEAPONS", "AIRFIELDS", "THE EAST"][k]}</text></g>)}<rect x={1625} y={1040} width={400} height={200} fill="#3a2a2a" /></g>
      <F k="ryti" x={lerp(X[i], X[i + 1], m)} y={lerp(Y[i], Y[i + 1], m) - 60 * Math.sin(m * Math.PI)} s={1.02} holdR="none" walk={m > 0.02 && m < 0.98 ? c.sec * 9 : undefined} rightArm={24} mood={i > 1 ? "worried" : "calm"} />
    </Stage>
  );
};
const understood = (c: Ctx) => {
  const b = c.abs > wf(294, "Finland") - 0.2;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 620]} over={<Tag x={960} y={82} text={b ? "…WITH FINLAND STANDING BESIDE IT" : "GERMANY IS GOING TO LOSE"} o={ramp(c.abs, wf(293, "Germany") - 0.3)} size={44} />}>
      <Cabinet c="#3a4a6a" c2="#43557a"><F k="ryti" x={420} y={1015} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.5, 50, 72)} mood="worried" /><F k="mannerheim" x={980} y={1015} s={1.44} rightArm={osc(c.sec, 1.8, 30, 54)} mood="worried" nod={osc(c.sec, 2.4, 0, 8)} /><F k="tanner" x={1530} y={1015} s={1.36} facing={-1} holdR="none" rightArm={osc(c.sec, 1.3, 20, 60)} mood="surprised" /></Cabinet>
    </Stage>
  );
};

const A = (pts: number[][]) => pts as LL[];
export const c11: Shot[] = [
  { b: 273, kind: "close", note: "Host close-up: THE HARD PART, TOLD PLAINLY", heading: "THE HARD PART, TOLD PLAINLY", mood: "grumpy" },
  {
    b: 274, kind: "map", map: "pact", note: "Map: Hitler attacks the Soviet Union, 22 June 1941", c0: [24, 54.5], z0: 1.12, c1: [27, 54.5], z1: 1.25, date: "22 JUNE 1941", tape: "BORDERS SIMPLIFIED",
    layers: [eastGer, reg("pol", "rgba(74,80,92,0.85)"), eastPol("rgba(190,38,44,0.92)"), ...["ger", "eprussia", "danzig"].map((r) => reg(r, "rgba(74,80,92,0.85)")), reg("ussr40", "rgba(190,38,44,0.82)"), reg("fin40", FI), ...[[[21, 54.6], [25.5, 56.8], [29.4, 59]], [[22, 52.6], [27, 53.8], [32, 54.6]], [[22.6, 50.8], [27, 50.6], [31.6, 50.4]]].map((arrow, i) => ({ arrow: A(arrow), color: "#e8ecf2", w: 18, t: wf(274, "attacked") - 0.4 + i * 0.15, dur: 1.4 })), name([12.6, 52.4], "GERMANY", 54), name([36.5, 56.6], "SOVIET UNION", 54, { color: "#ffd9d0" })],
  },
  {
    b: 275, kind: "map", map: "nord", note: "Map: German troops in the north, German planes on Finnish airfields", c0: [26, 65], z0: 1.08, c1: [26.5, 64.6], z1: 1.18, date: "JUNE 1941",
    layers: [reg("ussr40", SU), reg("fin40", FI), { arrow: A([[21, 69.6], [25, 68.6], [27.6, 67.4]]), color: "#e8ecf2", w: 16, t: wf(275, "German") - 0.1, dur: 1 }, name([26.4, 66.5], "GERMAN TROOPS", 52, { t: wf(275, "troops") - 0.1 }), ...[[24.9, 60.6], [23.6, 61.4], [27.6, 62.2]].map((p, i) => ({ pulse: p as LL, color: "#e8ecf2", t: wf(275, "planes") + i * 0.2 })), name([25.8, 63.2], "GERMAN PLANES", 52, { t: wf(275, "planes") - 0.1 })],
  },
  { b: 276, kind: "draw", note: "Soviet bombers over Finland; Finnish soldiers march", draw: drawn, sfx: [[0.3, "boom"]] },
  {
    b: 277, kind: "map", map: "karelia", note: "Map: the lost land taken back by September 1941", c0: [29.8, 61.2], z0: 1.1, c1: [30, 61.2], z1: 1.22, date: "SUMMER 1941",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin40", FI), reg("karelia", GOLD), reg("karelia", "rgba(63,138,224,0.9)", { t: wf(278, "September") - 0.4 }), { arrow: A([[28.2, 61.6], [29.2, 61.2], [30, 60.8]]), color: "#fff", w: 14, t: wf(277, "getting") - 0.2, dur: 1.4 }, { arrow: A([[29.6, 62.4], [30.8, 62.1], [31.8, 61.7]]), color: "#fff", w: 14, t: wf(277, "getting"), dur: 1.4 }, name([29.7, 60.95], "TAKEN BACK", 50, { t: wf(278, "had") - 0.1 }), city("leningrad", "Leningrad", 16, -14), city("viipuri", "Viipuri", -120, 40)],
  },
  {
    b: 279, kind: "map", map: "karelia", note: "Map: the army goes on past the old border into East Karelia", c0: [31, 61.4], z0: 1.12, c1: [32, 61.5], z1: 1.08, date: "LATE 1941",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin39", "rgba(63,138,224,0.7)"), reg("ekarelia", "rgba(232,144,58,0.72)", { t: wf(280, "took") - 0.3 }), { arrow: A([[31.2, 61.9], [32.8, 61.9], [34.1, 61.8]]), color: "#fff", w: 16, t: wf(279, "kept") - 0.2, dur: 1.6 }, { arrow: A([[31.8, 61.3], [32.8, 61.1], [33.9, 61]]), color: "#fff", w: 16, t: wf(279, "kept"), dur: 1.6 }, name([33.5, 62.4], "NEVER PART OF FINLAND", 46, { t: wf(280, "never") - 0.2 }), name([28.4, 62.3], "FINLAND", 54), city("petrozavodsk", "Petrozavodsk", -60, 48)],
  },
  { b: 281, kind: "draw", note: "Archive photo: Soviet women in a Finnish camp, April 1942; about 24,000 civilians", draw: camps, sfx: [[0.02, "archive"]] },
  { b: 282, kind: "draw", note: "Candle: more than 3,500 died", draw: hunger },
  {
    b: 284, kind: "map", map: "isthmus", note: "Map: Leningrad, the Germans to the south, the Finns to the north", c0: [30.1, 60.13], z0: 1.05, c1: [30.1, 60.12], z1: 1.13, date: "AUTUMN 1941",
    layers: [reg("ussr39", "rgba(200,38,44,0.4)"), reg("fin39", "rgba(63,138,224,0.55)"), city("leningrad", "Leningrad", 18, -10), { line: A([[29.55, 59.86], [29.95, 59.8], [30.35, 59.78], [30.8, 59.82], [31.1, 59.93]]), color: "#e8ecf2", w: 13, t: wf(284, "Germans") - 0.1, dur: 1.2 }, name([30.25, 59.69], "GERMANS", 52, { t: wf(284, "Germans") }), { line: A([[29.95, 60.2], [30.1, 60.32], [30.45, 60.36], [30.75, 60.42]]), color: "#8fd0ff", w: 13, t: wf(285, "Finns") - 0.1, dur: 1 }, name([30.05, 60.43], "FINNS, ABOUT 20 MILES OUT", 46, { t: wf(285, "twenty") - 0.3 })],
  },
  { b: 286, kind: "draw", note: "Archive photos: Leningrad under siege", draw: ring, sfx: [[0.02, "archive"], [0.6, "archive"]] },
  { b: 287, kind: "draw", note: "Zhdanov in the frozen city", draw: boss },
  { b: 288, kind: "draw", note: "Archive photo: Hitler, Mannerheim and Ryti in June 1942; host", draw: friends, sfx: [[0.02, "archive"]] },
  { b: 289, kind: "card", note: "Host card: what is true about the separate war", title: "ALSO TRUE", host: "l", mood: "grumpy", body: { list: ["Never signed Hitler’s main alliance", "Stayed a democracy", "Jewish Finns served with full rights"] } },
  { b: 290, kind: "draw", note: "A street in Leningrad in the snow", draw: street },
  { b: 291, kind: "draw", note: "December 1941: a British declaration of war", draw: declared, sfx: [[0.2, "paper"]] },
  { b: 291, w: 8, kind: "draw", note: "Finland walks down the steps, one at a time", draw: steps, sfx: [[0.2, "pin"], [0.42, "pin"], [0.65, "pin"], [0.88, "pin"]] },
  {
    b: 292, kind: "map", map: "east", note: "Map: Stalingrad, early 1943", c0: [35, 50.5], z0: 1.15, c1: [36, 50.2], z1: 1.35, date: "EARLY 1943",
    layers: [reg("ussr45", "rgba(200,38,44,0.5)"), { pulse: [44.5, 48.7], color: P.gold, t: wf(292, "destroyed") - 0.6 }, name([41, 50.4], "STALINGRAD", 58, { color: P.goldLight, t: wf(292, "Stalingrad") - 0.9 }), { arrow: A([[43.6, 48.9], [38, 49.6], [32.4, 50.2]]), color: "#e8ecf2", w: 18, t: wf(292, "Stalingrad"), dur: 1.4 }],
  },
  { b: 293, kind: "draw", note: "Helsinki: the government understands", draw: understood },
];
