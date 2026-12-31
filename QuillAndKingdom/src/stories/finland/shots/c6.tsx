// Chapter 6 "A Drink to Go with the Food" (10:34–12:36, b130–b155).
import type { Ctx, Shot } from "../../../kit/film";
import { MLINE, city, name, sreg } from "../kit";
import { Big, Bottle, Cabinet, Calendar, Country, Drum, F, Factory, Fire, INK, Kitchen, March, Narrator, P, Panel, Photo, Pics, RaateRoad, S, Snap, Snow, Stage, Stamp, TITLE, Tag, Tank, Trench, lerp, osc, popIn, ramp, wf } from "../draw";
import { Cake, Loaf } from "./c4";

const waiting = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Big c={c} x={420} y={170} at={wf(132, "hundred") - 0.2} text="130,000" sub="FINNS, ABOUT" size={110} color="#26508f" /><Tag x={1330} y={120} text="OWN CLOTHES, ONE BADGE" o={ramp(c.abs, wf(133, "own") - 0.2)} size={40} /></>}>
    <Trench sec={c.sec} />{([["fin", 330, 1], ["reservist", 760, 1], ["reservist", 1170, 1], ["reservist", 1580, -1]] as const).map(([k, x, f], i) => <F key={i} k={k} x={x} y={1058} s={1.36} facing={f} {...(i === 2 ? { coat: "#5a6a3a" } : i === 3 ? { coat: "#5a4a6a", hat: "fur", hatColor: "#6a4a2a" } : {})} rightArm={i === 1 ? osc(c.sec, 1, 84, 96) : 18} nod={osc(c.sec, 1.7, -3, 6, i)} mood={i === 1 ? "stern" : "worried"} />)}<Snow sec={c.sec} n={50} wind={80} />
  </Stage>
);
const terror = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[960, 640]} over={<Tag x={960} y={82} text="ALMOST NOTHING TO STOP THEM WITH" o={ramp(c.abs, wf(134, "little") - 0.3)} size={40} />}>
    <Trench sec={c.sec} tanks={<g>{[0, 1, 2].map((i) => <Tank key={i} x={1700 + i * 520 - 170 * Math.max(0, c.abs - wf(134, "tanks") + 1.6)} y={694} s={0.95} flip snow />)}</g>} />
    {["fin", "reservist", "fin"].map((k, i) => <F key={i} k={k} x={330 + i * 330} y={1062} s={1.34} holdR="rifle" rightArm={18} mood={c.abs > wf(134, "tanks") ? "surprised" : "worried"} lean={c.abs > wf(134, "tanks") ? osc(c.sec, 0.35, -4, 0, i) : 0} />)}
  </Stage>
);
const lone = (c: Ctx) => <Photo c={c} n="soviet_tank.jpg" cap="A SOVIET TANK TAKEN BY THE FINNS, 1940" sub="a BT-5, now with a Finnish owner" w={1240} h={820} x={740} focus={[0.5, 0.5]} zoom={1.12} mood="smug" />;
const blind = (c: Ctx) => {
  const x = lerp(-260, 1250, Math.min(1, c.sec / 5.4));
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 700]} over={<Tag x={960} y={82} text="ALONE IN A FOREST, A TANK IS BLIND" o={ramp(c.abs, wf(136, "blind") - 0.8)} size={42} />}>
      <RaateRoad sec={c.sec} fall /><Tank x={x} y={960} s={1.15} snow />{c.abs > wf(136, "blind") - 0.3 && <g transform={`translate(${x} ${560 + 8 * Math.sin(c.sec * 5)})`}><text textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={170} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">?</text></g>}
      <F k="ski" x={330} y={1070} s={1.3} pose="kneel" rightArm={osc(c.sec, 1.2, 60, 80)} /><F k="bottler" x={720} y={1080} s={1.3} pose="kneel" rightArm={osc(c.sec, 1.5, 50, 74)} />
    </Stage>
  );
};
const log = (c: Ctx) => {
  const k = ramp(c.abs, wf(137, "log") - 0.2, 0.7), b = popIn(c.abs, wf(138, "bottle") - 0.25);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1100, 760]} over={<Tag x={960} y={82} text={b > 0 ? "…OR A BOTTLE" : "ONE LOG IN THE WHEELS…"} o={ramp(c.abs, wf(137, "log") - 0.2)} size={46} />}>
      <RaateRoad sec={0} /><Tank x={1230 + (k < 1 ? 2.5 * Math.sin(c.sec * 40) : 0)} y={1010} s={1.9} snow /><g transform={`translate(${lerp(560, 900, k)} 930) rotate(-12)`} {...S}><rect x={-330} y={-26} width={620} height={52} rx={5} fill="#8a5a34" /><ellipse cx={290} cy={0} rx={13} ry={26} fill="#d9a968" /><path d="M -260 -8 H 180 M -200 10 H 240" strokeWidth={4} stroke="#5a3a22" /></g>
      <F k="fin" x={lerp(210, 460, k)} y={1066} s={1.4} holdR={b > 0 ? "bottle" : "none"} rightArm={b > 0 ? osc(c.sec, 1.1, 110, 136) : 78} lean={b > 0 ? -4 : 14} mood={b > 0 ? "sly" : "stern"} walk={k > 0 && k < 1 ? c.sec * 9 : undefined} />
    </Stage>
  );
};
const recipe = (c: Ctx) => {
  const L: [string, number, number, number, string][] = [["GASOLINE", 1330, 590, 700, "gasoline"], ["A LITTLE TAR", 1330, 760, 850, "tar"], ["TWO STORM MATCHES", 1330, 420, 480, "matches"]];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 560]} over={<Tag x={960} y={82} text="ONE SERVING" o={ramp(c.abs, c.from + 0.1)} size={48} />}>
      <Panel c="#3f6a8a" c2="#4a7898" dado="#2f5068" floor="#a8693c" /><rect x={560} y={920} width={420} height={50} fill="#8a5230" {...S} />{L.map(([t, x, y, ty, w]) => <path key={t} d={`M ${x - 290} ${y} L ${t.startsWith("TWO") ? 905 : 800} ${ty}`} {...S} strokeWidth={6} opacity={ramp(c.abs, wf(139, w) - 0.2, 0.35)} />)}<Bottle x={760} y={590} s={1.55} />
      <Snap n="molotov_bottle.jpg" ar={762 / 1293} x={270} y={520} w={330} h={560} cx={0.5} cy={0.5} rot={-3} cap="A REAL ONE" k={popIn(c.abs, c.from + 0.3)} />
      {L.map(([t, x, y, , w]) => { const k = ramp(c.abs, wf(139, w) - 0.2, 0.35); return k <= 0 ? null : <g key={t} opacity={k}><rect x={x - 290} y={y - 48} width={620} height={96} rx={14} fill={P.cream} {...S} /><text x={x + 20} y={y + 17} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={43} fill={INK}>{t}</text></g>; })}
    </Stage>
  );
};
const works = (c: Ctx) => <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={60} text="THE STATE ALCOHOL COMPANY" o={ramp(c.abs, c.from + 0.2)} size={42} />}><Factory sec={c.sec} /><F k="mother" x={500} y={1072} s={1.34} holdR="bottle" rightArm={osc(c.sec, 0.9, 56, 86)} mood="stern" /><F k="worker" x={1300} y={1072} s={1.34} facing={-1} holdR="bottle" rightArm={osc(c.sec, 0.9, 56, 86, 2)} mood="sly" /></Stage>;
const served = (c: Ctx) => {
  const k = ramp(c.abs, wf(141, "named") - 0.4, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={82} text={c.abs > wf(142, "Molotov") - 0.2 ? "THE MOLOTOV COCKTAIL" : k > 0.3 ? "AND THE DRINK" : "THE FOOD"} o={ramp(c.abs, wf(141, "food") - 0.3)} size={50} />}>
      <Cabinet c="#8a3a3a" c2="#984646" dado="#5a2a24" front={<g><ellipse cx={620} cy={878} rx={170} ry={22} fill="#e8eef4" {...S} /><g transform="translate(620 846) scale(1.1)"><path d="M -62 40 Q -76 -6 -30 -10 H 30 Q 76 -6 62 40 Q 0 56 -62 40 Z" fill="#d99a4a" transform="translate(0 -22)" {...S} />{[-26, 0, 26].map((q) => <path key={q} d={`M ${q - 8} -20 L ${q + 8} 2`} stroke="#8a5a2b" strokeWidth={6} />)}</g>{k > 0 && <g transform={`translate(${lerp(1300, 1030, k)} 690) scale(0.92)`}><Bottle x={0} y={0} /></g>}</g>}>
        <F k="molotov" x={360} y={1015} s={1.42} holdR="none" rightArm={osc(c.sec, 1.6, 66, 82)} mood={k > 0.5 ? "surprised" : "smug"} /><F k="fin" x={1420} y={1015} s={1.42} facing={-1} holdR="none" rightArm={osc(c.sec, 1.4, 72, 86)} mood="sly" />
      </Cabinet>
    </Stage>
  );
};
const legend = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[1150, 520]} over={<Tag x={960} y={82} text="“STRONGER THAN THE FRENCH FORTS”" o={ramp(c.abs, wf(144, "stronger") - 0.2)} size={42} />}>
    <Country t="snow" sec={c.sec} id="f6l" trees={false} /><g {...S}><path d="M 760 900 V 420 H 860 V 480 H 960 V 420 H 1060 V 480 H 1160 V 420 H 1260 V 480 H 1360 V 420 H 1460 V 480 H 1560 V 420 H 1660 V 480 H 1760 V 420 H 1860 V 900 Z" fill="#8a929c" /><path d="M 760 640 H 1860" strokeWidth={5} />{[880, 1180, 1480, 1740].map((x) => <g key={x}><rect x={x - 60} y={540} width={120} height={44} fill={INK} /><path d={`M ${x - 20} 566 L ${x - 190} 610 L ${x - 184} 632 L ${x - 14} 590 Z`} fill="#5a6270" /></g>)}{[980, 1330, 1640].map((x) => <rect key={x} x={x - 44} y={720} width={88} height={34} fill={INK} />)}</g>
    <F k="official" x={420} y={1060} s={1.46} holdR="newspaper" rightArm={osc(c.sec, 1.3, 60, 92)} mood="surprised" />
  </Stage>
);
const real = (c: Ctx) => (
  <Pics c={c} title="WHAT IT REALLY WAS" host="smug" items={[
    { n: "abatis.jpg", x: 470, y: 600, w: 800, h: 640, rot: -2, cap: "TAIPALE, DECEMBER 1939", at: wf(145, "logs") - 0.4, focus: "50% 60%" },
    { n: "bunker1.jpg", x: 1240, y: 600, w: 660, h: 640, rot: 2, cap: "A BUNKER TODAY", at: wf(145, "concrete") - 1.4 },
  ]}><Stamp x={470} y={940} t="LOGS, WIRE, EARTH" k={ramp(c.abs, wf(145, "wire") - 0.1, 0.25)} size={40} rot={-3} /><Stamp x={1240} y={940} t="ONE PER KILOMETER" k={ramp(c.abs, wf(145, "kilometer") - 0.4, 0.25)} size={40} rot={3} /></Pics>
);
const Line5: React.FC<{ c: Ctx; gone: (i: number) => number }> = ({ c, gone }) => <g>{[0, 1, 2, 3, 4].map((i) => { const g = gone(i), x = 330 + i * 315; return <g key={i}><g opacity={1 - g}><F k={["voroshilov", "timoshenko", "meretskov", "voroshilov", "meretskov"][i]} x={x} y={1050} s={1.3} hair={["western", "none", "parted", "none", "fringe"][i] as "western"} hairColor={["#8a7a68", "#000", "#2a2420", "#000", "#8a8078"][i]} beard={i === 2 ? "moustache" : "none"} rightArm={osc(c.sec, 1.8, 138, 150, i)} mood="worried" /></g>{g > 0 && <g opacity={g * 0.6}><F k="meretskov" x={x} y={1050} s={1.3} ghost="#2a2018" rightArm={14} /></g>}</g>; })}</g>;
const afraid = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={82} text="AFRAID OF HIS OWN GENERALS" o={ramp(c.abs, wf(147, "afraid") - 0.2)} size={46} />}>
    <Panel c="#8a4a3a" c2="#985646" dado="#5a2e24" floor="#7a4a34" />{[1010, 1330, 1650].map((x, i) => <F key={x} k={["timoshenko", "voroshilov", "meretskov"][i]} x={x} y={1050} s={1.3} facing={-1} rightArm={osc(c.sec, 1.9, 138, 150, i)} mood="calm" />)}
    <F k="stalin" x={430} y={1056} s={1.5} rightArm={osc(c.sec, 0.6, 16, 34)} mood="worried" lean={osc(c.sec, 1.6, -7, -2)} />
  </Stage>
);
const purge = (c: Ctx) => {
  const b = ramp(c.abs, wf(148, "two") - 0.4, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<><Tag x={960} y={82} text="3 OF 5 MARSHALS" o={ramp(c.abs, wf(148, "three") - 0.2)} size={54} /><Big c={c} x={960} y={290} at={wf(148, "two") - 0.2} text="220 OF 264" sub="SENIOR COMMANDERS, REMOVED" size={120} /></>}>
      <Panel c="#5a3a34" c2="#66443c" dado="#3a2420" floor="#5a3a2c" /><Line5 c={c} gone={(i) => (i === 0 || i === 4 ? 0 : ramp(c.abs, wf(148, "three") + i * 0.35 - 0.3, 0.7))} />{b > 0 && null}
    </Stage>
  );
};
const obey = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={82} text="THE LESSON" o={ramp(c.abs, wf(149, "lesson") - 0.2)} size={46} />}>
    <Country t="snow" sec={c.sec} id="f6o" /><g transform="translate(1290 1010)" {...S}><rect x={-15} y={-640} width={30} height={640} fill="#8a5a34" /><path d="M -300 -620 H 280 L 360 -550 L 280 -480 H -300 Z" fill={P.cream} /><text x={0} y={-530} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill="#2f7a55" stroke="none">FOLLOW: SAFE</text><g opacity={ramp(c.abs, wf(150, "question") - 0.5)}><path d="M 300 -440 H -280 L -360 -370 L -280 -300 H 300 Z" fill={P.cream} /><text x={0} y={-350} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={50} fill="#c8262c" stroke="none">ASK: NOT SAFE</text></g></g>
    <F k="vinogradov" x={620} y={1060} s={1.5} holdR="papers" rightArm={osc(c.sec, 1.5, 60, 86)} nod={osc(c.sec, 1.2, 0, 10)} /><F k="red39" x={240} y={1056} s={1.3} nod={osc(c.sec, 2, -3, 5)} />
  </Stage>
);
const ice = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<><Tag x={960} y={82} text="ONE ATTACK, ONE HOUR" o={ramp(c.abs, wf(152, "hour") - 0.4)} size={44} /><Big c={c} x={560} y={270} at={wf(152, "thousand") - 0.2} text="1,000" sub="MEN DEAD" size={130} /><Big c={c} x={1360} y={270} at={wf(152, "twenty") - 0.2} text="27" sub="TANKS LEFT BEHIND" size={130} /></>}>
    <Country t="snow" sec={c.sec} id="f6i" trees={false} y={780} /><rect x={-60} y={800} width={2040} height={400} fill="#cfe4f2" {...S} />{[[80, 930], [620, 1000], [1240, 900], [1500, 1040]].map(([x, y]) => <path key={x} d={`M ${x} ${y} l 90 -14 l 60 22 l 120 -10 M ${x + 150} ${y + 8} l 30 40`} stroke="#8fb4cc" strokeWidth={5} fill="none" />)}
    {([[260, 850, 0.62, 0], [760, 900, 0.8, 1], [1290, 850, 0.62, 0], [1610, 930, 0.86, 1]] as const).map(([x, y, s, f], i) => <g key={x}><Tank x={x} y={y} s={s} snow flip={!!f} c="#5a6248" />{i % 2 === 1 && <g><Fire x={x} y={y - 200 * s} s={0.9} sec={c.sec + i} />{[0, 1, 2].map((q) => <ellipse key={q} cx={x + 26 * q + 10 * Math.sin(c.sec + q)} cy={y - 330 * s - q * 60} rx={52 + q * 18} ry={36 + q * 10} fill="#5a5560" opacity={0.5 - q * 0.12} />)}</g>}</g>)}<Snow sec={c.sec} n={90} wind={170} />
  </Stage>
);
const noparade = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 600]}>
    <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" /><g transform="translate(470 440) rotate(-3) scale(1.85)"><Calendar x={0} y={0} m="DECEMBER" d="21" note="PARADE" /></g><Stamp x={470} y={650} t="NO PARADE" k={ramp(c.abs, wf(154, "no") - 0.1, 0.25)} size={66} rot={-9} />
    <F k="stalin" x={1050} y={1056} s={1.46} rightArm={osc(c.sec, 1.8, 14, 24)} mood={c.abs > wf(154, "no") - 0.2 ? "angry" : "calm"} /><g transform="translate(1500 1040)"><rect x={-200} y={-250} width={400} height={250} rx={5} fill="#8a5230" {...S} /><Cake x={0} y={-262} s={0.95} sec={c.sec} /></g>
  </Stage>
);
const party = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<Tag x={960} y={82} text="STILL PACKED FOR THE PARTY" o={ramp(c.abs, wf(155, "packed") - 0.2)} size={44} />}>
    <RaateRoad sec={c.sec} fall /><Kitchen x={260 + 40 * c.sec} y={940} s={0.9} /><March c={c} k="band39" n={4} x={520} y={1060} gap={290} s={1.28} v={40} o={{ rightArm: 58 }} /><Drum x={420 + 40 * c.sec} y={1062} s={0.95} />
  </Stage>
);
void Narrator; void Loaf;

export const c6: Shot[] = [
  {
    b: 130, kind: "map", map: "isthmus", note: "Map: the neck of land between the sea and the lake; 250,000 men come up it", c0: [29.6, 60.4], z0: 1.02, c1: [29.6, 60.35], z1: 1.16, date: "DECEMBER 1939", host: "r", mood: "surprised",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("leningrad", "Leningrad", -180, 4), city("viipuri", "Viipuri", 16, 40), name([28.4, 60.22], "THE SEA", 48, { t: wf(130, "sea") - 0.2 }), name([30.95, 60.68], "THE LAKE", 48, { t: wf(130, "lake") - 0.2 }), name([29.25, 60.72], "KARELIAN ISTHMUS", 50, { t: wf(131, "Karelian") - 0.1 }), ...[[[30.25, 60.05], [29.75, 60.27], [29.25, 60.42]], [[30.45, 60.1], [30.05, 60.36], [29.75, 60.52]], [[30.6, 60.2], [30.45, 60.42], [30.35, 60.56]]].map((arrow, i) => ({ arrow: arrow as [number, number][], color: "#ffd24a", w: 13, t: wf(131, "two") - 0.2 + i * 0.15 })), name([29.05, 60.05], "250,000 MEN", 60, { color: P.goldLight, t: wf(131, "two") })],
  },
  { b: 132, kind: "draw", note: "Finns in the trench in their own winter clothes", draw: waiting, sfx: [[0.1, "card"]] },
  { b: 134, kind: "draw", note: "The tanks roll up; the men in the trench are terrified", draw: terror, sfx: [[0.5, "boom"]] },
  { b: 135, kind: "draw", note: "Archive photo: a captured Soviet BT-5; host", draw: lone, sfx: [[0.02, "archive"]] },
  { b: 136, kind: "draw", note: "A tank rolls past hidden Finns in the forest", draw: blind },
  { b: 137, kind: "draw", note: "A log in the wheels, then a bottle", draw: log, sfx: [[0.35, "stamp"], [0.8, "card"]] },
  { b: 139, kind: "draw", note: "The recipe: gasoline, tar, two storm matches; a photo of a real one", draw: recipe, sfx: [[0.05, "archive"], [0.25, "pin"], [0.45, "pin"], [0.7, "pin"]] },
  { b: 140, kind: "draw", note: "The bottle factory", draw: works },
  { b: 141, kind: "draw", note: "Molotov's bread on the table, a Finn adds the drink", draw: served, sfx: [[0.35, "card"]] },
  {
    b: 143, kind: "map", map: "isthmus", note: "Map: the Mannerheim Line across the isthmus", c0: [29.55, 60.5], z0: 1.15, c1: [29.55, 60.52], z1: 1.3, date: "DECEMBER 1939",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.55)"), city("viipuri", "Viipuri", -140, 0), city("summa", "Summa", 14, 44), { line: MLINE, color: "#fff", w: 11, t: wf(143, "line") - 0.2, dur: 1.4 }, name([29.7, 60.74], "THE MANNERHEIM LINE", 56, { t: wf(143, "Mannerheim") - 0.3 })],
  },
  { b: 144, kind: "draw", note: "Soviet newspapers imagine a giant fortress", draw: legend },
  { b: 145, kind: "draw", note: "Archive photos: tree barriers at Taipale, a bunker today; host", draw: real, sfx: [[0.25, "archive"], [0.6, "archive"]] },
  { b: 146, kind: "draw", note: "Stalin, afraid of his own saluting generals", draw: afraid },
  { b: 148, kind: "draw", note: "Five marshals, three fade away; 220 of 264 senior commanders", draw: purge, sfx: [[0.45, "card"]] },
  { b: 149, kind: "draw", note: "A commander before a signpost: follow is safe, ask is not", draw: obey, sfx: [[0.8, "pin"]] },
  { b: 151, kind: "draw", note: "The frozen lake after one attack: tanks left on the ice", draw: ice },
  { b: 153, kind: "text", note: "Text card with a candle: they had been told they came to set people free", lines: ["They had been told", "that they were coming to set people free."] },
  { b: 154, kind: "draw", note: "21 December: Stalin, his cake, NO PARADE", draw: noparade, sfx: [[0.75, "stamp"]] },
  { b: 155, kind: "draw", note: "Far north: a division on a forest road, with its band", draw: party },
];
