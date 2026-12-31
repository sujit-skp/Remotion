// Chapter 2 "Twenty Miles" (1:45–3:54, b24–b45).
import type { Ctx, Shot } from "../../../kit/film";
import { BALT, eastGer, FI, GER, PL, SU, city, name, reg, sreg } from "../kit";
import { Big, Border, Cabinet, Chip, Cloth, Country, Door, DoorHall, F, Flag, Gun, Helsinki, INK, Letter, Narrator, Neva, P, Panel, Photo, Pics, PriceTag, S, Sky, Snap, Stage, TITLE, Tag, Talk, Tank, lerp, osc, popIn, ramp, wf } from "../draw";

const works = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="LENINGRAD · 1939" o={ramp(c.abs, c.from + 0.1)} /><Big c={c} x={1530} y={200} at={wf(25, "third") - 0.2} text="ABOUT 1/3" sub="OF THE COUNTRY’S WEAPONS" size={96} /><Tag x={1530} y={350} text="STALIN’S OWN ESTIMATE" o={ramp(c.abs, wf(26, "own") - 0.3)} size={30} /></>}>
    <Sky id="f2l" a="#8fb8dc" b="#f6e6d6" /><Neva y={760} /><rect x={-60} y={750} width={2040} height={120} fill="#6f9fc0" {...S} /><rect x={-60} y={850} width={2040} height={360} fill="#d8dfe8" {...S} /><path d="M -60 1008 H 1980" stroke="#3a3d42" strokeWidth={40} />
    {[0, 1, 2].map((i) => { const x = ((i * 860 + c.sec * 95) % 2580) - 330; return i === 1 ? <Gun key={i} x={x} y={990} s={0.92} /> : <Tank key={i} x={x} y={990} s={0.86} />; })}<path d="M -60 1026 H 1980" stroke="#8a8f96" strokeWidth={6} strokeDasharray="60 26" strokeDashoffset={-c.sec * 95} />
    <F k="worker" x={330} y={1062} s={1.22} rightArm={osc(c.sec, 0.7, 50, 116)} mood="stern" /><F k="official" x={1500} y={1062} s={1.26} facing={-1} rightArm={osc(c.sec, 1.6, 54, 74)} mood="calm" />
  </Stage>
);
const duchy = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Chip text="FINLAND, UNDER THE TSAR" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1420} y={82} text="ITS OWN LAWS" o={ramp(c.abs, wf(29, "own") - 0.2) * (1 - ramp(c.abs, wf(29, "quieter") - 0.4))} size={40} /><Tag x={1420} y={82} text="A QUIET CORNER" o={ramp(c.abs, wf(29, "quieter") - 0.2)} size={40} /></>}>
    <Helsinki sec={c.sec} /><Flag x={620} y={880} k="ruE" h={96} pole={520} sec={c.sec} />
    <F k="farmer" x={330} y={1060} s={1.34} rightArm={osc(c.sec, 1.3, 24, 78)} lean={osc(c.sec, 1.3, 2, 12)} /><F k="ryti" x={820} y={1060} s={1.34} holdR="book" rightArm={osc(c.sec, 1.7, 46, 70)} mood="calm" nod={osc(c.sec, 2, 0, 9)} />
    <F k="official" x={1500} y={1060} s={1.36} outfit="greatcoat" coat="#5f7a5a" hat="peaked" hatColor="#5f7a5a" hatBand="#c8262c" hatStar="none" beard="full" beardColor="#6a4a2a" holdR="none" rightArm={12} mood="calm" nod={osc(c.sec, 2.8, 4, 20)} lean={osc(c.sec, 2.8, 0, 6)} facing={-1} />
  </Stage>
);
/* rendered in Part 1 with a still camera: never give it a zoom */
const free = (c: Ctx) => {
  const d = popIn(c.abs, wf(30, "Finland") - 0.3), y = ramp(c.abs, wf(30, "agreed") - 0.12, 0.22);
  return (
    <Stage c={c} z0={1} z1={1} focus={[960, 600]} over={<><Tag x={960} y={82} text="THE EMPIRE FALLS APART" o={ramp(c.abs, wf(30, "empire") - 0.2) * (1 - ramp(c.abs, wf(30, "December") - 0.4))} size={46} /><Narrator c={c} mood={y > 0.5 ? "surprised" : "smug"} scale={0.5} /></>}>
      <Cabinet c="#8a6a3a" c2="#987848" dado="#5a3a28"><g transform={`translate(400 700) rotate(${-40 * ramp(c.abs, wf(30, "fell") - 0.2, 0.7)})`}><Flag x={0} y={0} k="ruE" h={110} pole={520} sec={c.sec} /></g>
        <F k="kallio" x={640} y={1020} s={1.34} beard="moustache" beardColor="#5a4632" hairColor="#5a4632" rightArm={osc(c.sec, 0.8, 58, 76)} mood="stern" /><F k="tanner" x={1480} y={1020} s={1.34} facing={-1} hairColor="#4a3426" beardColor="#4a3426" rightArm={osc(c.sec, 1.4, 70, 104)} mood="happy" /></Cabinet>
      {d > 0 && <g transform={`translate(1060 400) scale(${d * 1.12})`}><Letter x={0} y={0} from="HELSINKI, 6 DECEMBER 1917" lines={["Finland is", "independent"]} rot={-2} />{y > 0 && <g transform={`translate(20 118) rotate(-9) scale(${lerp(2, 1, y)})`} opacity={y}><rect x={-222} y={-44} width={444} height={84} rx={10} fill="#fffdf6" stroke="#c8262c" strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#c8262c">RUSSIA AGREES</text></g>}</g>}
    </Stage>
  );
};
const lenin = (c: Ctx) => {
  const b = popIn(c.abs, wf(31, "revolution") - 0.5);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[900, 600]} over={<><Chip text="PETROGRAD · DECEMBER 1917" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1330} y={82} text="HE HOPED IT WOULD COME BACK" o={ramp(c.abs, wf(31, "hoped") - 0.2)} size={36} /></>}>
      <Cabinet c="#8a4a3a" c2="#985646" dado="#5a2e24" back={<g transform="translate(150 190)"><Cloth k="red" h={190} /></g>} front={<g transform="translate(860 868) rotate(-3)"><rect x={-110} y={-20} width={220} height={44} fill="#fdf6e2" {...S} strokeWidth={4} /><path d="M -80 -4 H 60 M -80 10 H 30" stroke="#6b5536" strokeWidth={4} /></g>}><F k="lenin" x={740} y={1015} s={1.5} rightArm={osc(c.sec, 0.55, 42, 54)} nod={osc(c.sec, 2, 2, 8)} /></Cabinet>
      {b > 0 && <g transform={`translate(1380 470) scale(${b})`}><path d="M -330 70 Q -390 -40 -290 -110 Q -250 -240 -80 -200 Q 40 -270 170 -200 Q 330 -210 330 -70 Q 390 40 270 110 Q 190 220 30 170 Q -120 230 -210 150 Q -320 150 -330 70 Z" fill="#fff" {...S} /><circle cx={-350} cy={190} r={30} fill="#fff" {...S} /><circle cx={-420} cy={240} r={16} fill="#fff" {...S} /><Flag x={-190} y={130} k="red" h={92} pole={270} sec={c.sec} /><g transform="translate(110 150)"><F k="worker" x={0} y={0} s={0.72} rightArm={osc(c.sec, 0.7, 110, 150)} mood="happy" /></g></g>}
    </Stage>
  );
};
const split = (c: Ctx) => {
  const k = ramp(c.abs, wf(32, "split") - 0.2, 0.6), g = 26 + 150 * k;
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[960, 700]} over={<><Chip text="FINLAND · 1918" o={ramp(c.abs, c.from + 0.1)} /><Tag x={520} y={210} text="RED WORKERS" o={ramp(c.abs, wf(33, "Red") - 0.2)} size={38} /><Tag x={1400} y={210} text="WHITE FARMERS AND LANDOWNERS" o={ramp(c.abs, wf(33, "White") - 0.2)} size={34} /></>}>
      <Country t="snow" sec={c.sec} id="f2s" />
      {k > 0 && <path d={`M 948 862 L ${952 - g * 0.16} 892 L ${972 - g * 0.12} 918 L ${940 - g * 0.32} 958 L ${962 - g * 0.3} 990 L ${925 - g * 0.55} 1042 L ${946 - g * 0.6} 1084 L ${900 - g} 1200 H ${1020 + g} L ${985 + g * 0.55} 1090 L ${1004 + g * 0.45} 1040 L ${966 + g * 0.34} 996 L ${984 + g * 0.26} 954 L ${958 + g * 0.16} 920 L ${972 + g * 0.08} 890 L 962 862 Z`} fill="#26304a" {...S} />}
      <Flag x={170} y={900} k="red" h={100} pole={470} sec={c.sec} />{[[330, 1010, 1.15], [600, 1060, 1.35]].map(([x, y, z], i) => <F key={x} k="worker" x={x - 40 * k} y={y} s={z} holdR={i ? "rifle" : "hammer"} rightArm={i ? 82 : osc(c.sec, 0.7, 60, 130)} lean={osc(c.sec, 0.9, 0, 6, i)} />)}
      <Flag x={1750} y={900} k="white" h={100} pole={470} sec={c.sec} flip />{[[1600, 1010, 1.15], [1310, 1060, 1.35]].map(([x, y, z], i) => <F key={x} k={i ? "farmer" : "kallio"} x={x + 40 * k} y={y} s={z} facing={-1} holdR="rifle" rightArm={i ? 82 : 60} mood="angry" lean={osc(c.sec, 0.9, 0, 6, i + 2)} />)}
    </Stage>
  );
};
const dead1918 = (c: Ctx) => (
  <Pics c={c} items={[
    { n: "reds1918.jpg", x: 420, y: 590, w: 640, h: 880, rot: -2, cap: "CAPTURED REDS, TAMPERE", at: c.from + 0.1, focus: "50% 70%" },
    { n: "tampere1918.jpg", x: 1300, y: 700, w: 960, h: 640, rot: 1.5, cap: "TAMPERE AFTER THE BATTLE, 1918", at: wf(33, "months") - 0.3 },
  ]}><Big c={c} x={1300} y={210} at={wf(33, "thirty") - 0.1} text="ABOUT 38,000 DEAD" sub="IN A FEW MONTHS" size={110} /></Pics>
);
const marshal = (c: Ctx) => <Photo c={c} n="mannerheim.jpg" cap="GUSTAF MANNERHEIM, GENERAL OF THE WHITES" sub="a later portrait, as marshal; colorized" w={860} h={870} x={760} focus={[0.5, 0.22]} zoom={1.1} />;
const tongue = (c: Ctx) => {
  const a = ramp(c.abs, wf(35, "fluent") - 0.2, 0.5), b = ramp(c.abs, wf(35, "never") - 0.3, 0.8);
  const Bar = ({ y, t, v, col, k }: { y: number; t: string; v: number; col: string; k: number }) => <g opacity={k}><text x={1010} y={y - 26} fontFamily={TITLE} fontWeight={900} fontSize={48} fill={P.cream} stroke={INK} strokeWidth={8} paintOrder="stroke">{t}</text><rect x={1010} y={y} width={740} height={74} rx={14} fill={P.cream} {...S} /><rect x={1018} y={y + 8} width={724 * v * k} height={58} rx={9} fill={col} /></g>;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[760, 600]} over={<Tag x={960} y={82} text="FINLAND’S GENERAL" o={ramp(c.abs, c.from + 0.1)} size={42} />}>
      <Panel c="#2f5a7a" c2="#39688a" dado="#6a4228" floor="#8a4a3a" /><F k="mannerheim18" x={560} y={1050} s={1.42} holdR="book" rightArm={osc(c.sec, 1.4, 62, 84)} mood={b > 0.4 ? "worried" : "smug"} nod={osc(c.sec, 1.6, 0, 8)} />
      <Bar y={420} t="RUSSIAN" v={1} col="#8652c8" k={a} /><Bar y={650} t="FINNISH" v={0.3} col="#2f62a8" k={b} />
    </Stage>
  );
};
const flee = (c: Ctx) => <Stage c={c} z0={1} z1={1.05} focus={[1100, 700]} over={<Tag x={960} y={82} text="THIS WAY TO RUSSIA" o={ramp(c.abs, c.from + 0.3)} size={40} />}><Border sec={c.sec} />{["worker", "communist", "worker"].map((k, i) => <F key={i} k={k} x={150 + i * 250 + 100 * c.sec} y={1060 + (i % 2) * 10} s={1.3} walk={c.sec * 9 + i} holdR={i === 1 ? "suitcase" : "sack"} rightArm={26} mood="worried" lean={8} hatStar="none" />)}</Stage>;
const shelf = (c: Ctx) => {
  const p = ramp(c.abs, wf(37, "Put") - 0.1, 0.9), ph = popIn(c.abs, wf(36, "Otto") - 0.3), x = lerp(560, 1210, p), y = lerp(1040, 560, p);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 560]} over={<Tag x={1300} y={92} text="FOR LATER" o={ramp(c.abs, wf(37, "Stalin") - 0.2)} size={46} />}>
      <Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" />
      <g {...S}><rect x={860} y={556} width={920} height={34} fill="#8a5230" /><path d="M 930 590 V 660 L 1010 590 M 1700 590 V 660 L 1620 590" fill="none" strokeWidth={12} />{[["#c98f52", 940], ["#7a4a86", 1500], ["#c8962e", 1640]].map(([q, bx]) => <g key={bx}><rect x={bx as number} y={436} width={112} height={120} rx={5} fill={q as string} /><rect x={(bx as number) + 18} y={470} width={76} height={40} fill="#fdf6e2" strokeWidth={4} /></g>)}</g>
      <F k="stalin" x={820} y={1060} s={1.36} rightArm={lerp(60, 146, p)} mood="sly" />
      <Snap n="kuusinen_treaty.jpg" ar={981 / 776} x={330} y={370} w={390} h={400} cx={0.92} cy={0.2} z={2.5} rot={-3} cap="OTTO VILLE KUUSINEN" k={ph} />
      <F k="kuusinen" x={x} y={y} s={lerp(1.25, 0.72, p)} rightArm={20} mood={p > 0.5 ? "stern" : "sly"} pose={p > 0.9 ? "sit" : "stand"} walk={p === 0 ? c.sec * 5 : undefined} />
      {p > 0.95 && <PriceTag x={1210} y={600} s={0.62} t="KEEP" />}
    </Stage>
  );
};
const through = (c: Ctx) => {
  const o = 0.15 + 0.7 * ramp(c.abs, wf(39, "come") - 0.6, 1);
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[1200, 620]} over={<Tag x={960} y={92} text={c.abs > wf(39, "He") - 0.1 ? "WHO MIGHT COME THROUGH IT?" : "NOT MUCH AFRAID OF FINLAND"} o={ramp(c.abs, c.from + 0.2)} size={44} />}>
      <DoorHall /><g transform="translate(1290 905) scale(1.3)"><Door x={0} y={0} year="FINLAND" open={o} light="#5a6a94" /></g>
      <clipPath id="f2th"><rect x={1290 - 118 * 1.3 + 230 * 1.3 * (1 - 0.75 * o)} y={300} width={400} height={605} /></clipPath><clipPath id="f2tj"><rect x={1140} y={300} width={303} height={605} /></clipPath><g clipPath="url(#f2th)"><g clipPath="url(#f2tj)">{[1300, 1400].map((x, i) => <F key={x} k="guard" x={x - 10 * c.sec} y={905 + i * 6} s={0.98} ghost="#1d2a4a" walk={c.sec * 6 + i} facing={-1} />)}</g></g>
      <F k="stalin" x={620} y={1056} s={1.46} glass="eyes" lean={osc(c.sec, 2.2, 2, 8)} mood="worried" />
    </Stage>
  );
};
const deal = (c: Ctx) => <Photo c={c} n="pact_stalin_ribbentrop.jpg" cap="STALIN AND HITLER’S FOREIGN MINISTER, RIBBENTROP" sub="the Kremlin, August 1939 · Bundesarchiv" w={760} h={860} x={760} focus={[0.5, 0.3]} zoom={1.12} mood="surprised" />;
const estonia = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<><Chip text="SEPTEMBER 1939" o={ramp(c.abs, wf(43, "Estonia") - 0.3)} /><Tag x={1330} y={82} text="ESTONIA: SOVIET BASES" o={ramp(c.abs, wf(43, "bases") - 0.4)} size={38} /></>}>
    <Talk front={<><g transform="translate(1150 868)"><rect x={-90} y={-18} width={190} height={40} fill="#fdf6e2" {...S} strokeWidth={4} /></g><g transform="translate(1540 640)"><path d="M 0 236 V 0" {...S} strokeWidth={10} /><g transform="translate(4 2)"><Cloth k="ee" h={92} /></g></g></>}><F k="stalin" x={420} y={1010} s={1.42} rightArm={osc(c.sec, 1.2, 80, 100)} mood="smug" /><F k="molotov" x={690} y={1010} s={1.34} rightArm={osc(c.sec, 1.6, 60, 76)} /><F k="balt" x={1280} y={1010} s={1.36} facing={-1} rightArm={c.abs > wf(43, "signed") - 0.4 ? osc(c.sec, 0.4, 46, 60) : 70} /></Talk>
  </Stage>
);
const safe = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<><Chip text="OCTOBER 1939" o={ramp(c.abs, c.from + 0.1)} /><Tag x={1240} y={82} text="“PERFECTLY SAFE”" o={ramp(c.abs, wf(44, "independence") - 0.2)} size={50} /></>}>
    <Panel c="#6a4a3a" c2="#785646" dado="#4a3026" floor="#8a5a3a" />
    {([["ee", "#3a4a5a", wf(44, "Latvia") - 1], ["lv", "#5a3a4a", wf(44, "Latvia") - 0.2], ["lt", "#3f5a3a", wf(44, "Lithuania") - 0.2]] as const).map(([k, col, at], i) => { const q = popIn(c.abs, at); return q <= 0 ? null : <g key={k} transform={`translate(${340 + i * 390} 1050) scale(${q})`}><F k="balt" x={0} y={0} s={1.3} coat={col} hair={i === 1 ? "parted" : "western"} hairColor={["#c9c4ba", "#6a4a2a", "#8a8a8a"][i]} beard={i === 1 ? "moustache" : i ? "none" : "goatee"} beardColor={i === 1 ? "#6a4a2a" : "#c9c4ba"} flag={k} holdR="none" rightArm={osc(c.sec, 1.6, 52, 62, i)} mood="worried" /></g>; })}
    <F k="stalin" x={1610} y={1056} s={1.5} facing={-1} rightArm={osc(c.sec, 0.9, 74, 92)} mood="happy" />
  </Stage>
);
const invite = (c: Ctx) => {
  const k = popIn(c.abs, wf(45, "invitation") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]}>
      <Helsinki sec={c.sec} flag /><F k="official" x={Math.min(560, 260 + 160 * c.sec)} y={1060} s={1.38} walk={c.sec < 1.9 ? c.sec * 9 : undefined} holdR="papers" rightArm={osc(c.sec, 1.2, 70, 92)} mood="calm" /><F k="erkko" x={1420} y={1060} s={1.38} facing={-1} mood="surprised" rightArm={osc(c.sec, 1.1, 50, 84)} />
      {k > 0 && <g transform={`translate(985 400) scale(${k * 1.1})`}><Letter x={0} y={0} from="MOSCOW, 5 OCTOBER 1939" lines={["Invitation", "to talks"]} rot={-3} /></g>}
    </Stage>
  );
};

export const c2: Shot[] = [
  {
    b: 24, kind: "map", map: "pact", note: "Map of 1939: the camera falls towards Leningrad", c0: [26, 60.5], z0: 1.15, c1: [30, 60], z1: 2.3, date: "1939",
    layers: [reg("ussr39", SU), reg("fin39", FI), name([25.4, 61.6], "FINLAND", 64), name([36, 58.6], "SOVIET UNION", 54, { color: "#ffd9d0" }), { pulse: PL.leningrad, color: P.gold, t: wf(24, "find") - 0.1 }, city("leningrad", "Leningrad", 18, 44, { t: wf(24, "Leningrad") - 0.3 })],
  },
  { b: 25, kind: "draw", note: "Leningrad on the Neva: tanks and guns roll off the line", draw: works, sfx: [[0.45, "card"]] },
  {
    b: 26, w: 5, kind: "map", map: "isthmus", note: "Map: the Finnish border, twenty miles from Leningrad; host", c0: [30, 60.2], z0: 1.4, c1: [30, 60.15], z1: 1.65, date: "1939", host: "l", mood: "surprised",
    layers: [sreg("ussr39", "rgba(200,38,44,0.36)"), sreg("fin39", "rgba(63,138,224,0.45)"), city("leningrad", "Leningrad", 18, 40), { line: [PL.leningrad, PL.mainila], color: P.gold, w: 10, at: 0.05, dur: 0.8 }, name([30.42, 60.13], "20 MILES", 66, { color: P.goldLight, at: 0.2 }), name([29.5, 60.4], "FINLAND", 46)],
  },
  {
    b: 27, w: 4, kind: "map", map: "nord", note: "Map: Finland as the eastern half of Sweden", c0: [21.5, 62.6], z0: 1.12, c1: [22.5, 62.4], z1: 1.18, tape: "BEFORE 1809 · BORDERS APPROXIMATE",
    layers: [reg("ussr40", "rgba(134,82,200,0.45)"), reg("swe", "rgba(247,205,70,0.55)"), reg("fin40", "rgba(247,205,70,0.55)"), name([15.6, 63.2], "SWEDEN", 64), name([26, 63.2], "THE EASTERN HALF", 54, { t: wf(27, "eastern") - 0.2 })],
  },
  {
    b: 28, kind: "map", map: "nord", note: "Map: the Russian Empire takes Finland in 1809, to protect Saint Petersburg", c0: [22.5, 62.4], z0: 1.18, c1: [26.5, 61.6], z1: 1.45, tape: "1809 · BORDERS APPROXIMATE",
    layers: [reg("ussr40", "rgba(134,82,200,0.45)"), reg("swe", "rgba(247,205,70,0.55)"), reg("fin40", "rgba(247,205,70,0.55)"), reg("fin40", "rgba(140,92,206,0.86)", { t: wf(28, "Russian") }), name([17.2, 61.4], "SWEDEN", 50), name([33.4, 63.6], "RUSSIAN EMPIRE", 44, { t: wf(28, "Russian") }), name([25.2, 63.2], "FINLAND", 64, { t: wf(28, "took") }), city("leningrad", "Saint Petersburg", 10, 44, { t: wf(28, "same") }), { arrow: [[31.4, 60.9], [28.6, 61.7], [25.8, 62.5]], color: "#ffd24a", t: wf(28, "took") - 0.3 }],
  },
  { b: 29, kind: "draw", note: "Quiet Finland under the tsar: a farmer hoes, a man reads the law, the Russian officer nods off", draw: duchy },
  { b: 30, kind: "draw", note: "The imperial flag falls over; the declaration of December 1917; RUSSIA AGREES; host", draw: free, sfx: [[0.12, "close"], [0.42, "paper"], [0.93, "stamp"]] },
  { b: 31, kind: "draw", note: "Petrograd: Lenin signs; he dreams of a red flag over Finland", draw: lenin, sfx: [[0.1, "paper"], [0.65, "card"]] },
  { b: 32, kind: "draw", note: "1918: the ground splits between red workers and white farmers", draw: split, sfx: [[0.42, "boom"]] },
  { b: 33, w: 7, kind: "draw", note: "Archive photos: captured Reds and Tampere in 1918; about 38,000 dead", draw: dead1918, sfx: [[0.02, "archive"], [0.6, "archive"]] },
  { b: 34, kind: "draw", note: "Archive photo: Gustaf Mannerheim; host", draw: marshal, sfx: [[0.02, "archive"]] },
  { b: 35, kind: "draw", note: "Mannerheim reads: the Russian bar is full, the Finnish bar is short", draw: tongue, sfx: [[0.2, "pin"], [0.65, "pin"]] },
  { b: 36, kind: "draw", note: "The beaten Reds walk over the border in the snow", draw: flee },
  { b: 36, w: 7, kind: "draw", note: "Kuusinen, with his photograph; Stalin puts him on a shelf for later", draw: shelf, sfx: [[0.25, "archive"], [0.68, "card"]] },
  {
    b: 38, kind: "map", map: "pact", note: "Map: what Moscow saw, a small blue country next to Leningrad; host", c0: [29, 60.2], z0: 1.7, c1: [29, 60.3], z1: 1.95, date: "1939", host: "r", mood: "smug",
    layers: [reg("ussr39", SU), reg("fin39", FI), { pulse: PL.leningrad, color: P.gold, t: wf(38, "Twenty") }, city("leningrad", "Leningrad", 18, 44), name([25.6, 62.1], "RUN BY THE WHITES", 50, { t: wf(38, "run") - 0.1 })],
  },
  { b: 39, kind: "draw", note: "Stalin watches a door marked FINLAND; shapes of soldiers behind it", draw: through, sfx: [[0.6, "close"]] },
  { b: 40, kind: "draw", note: "Archive photo: Stalin and Ribbentrop in the Kremlin; host", draw: deal, sfx: [[0.02, "archive"]] },
  {
    b: 41, kind: "map", map: "pact", note: "Map: the secret division of August 1939, Finland last", c0: [24, 56.7], z0: 1.12, c1: [24, 56.8], z1: 1.18, date: "AUGUST 1939", tape: "THE SECRET LIST, AS FIRST AGREED",
    layers: [reg("ussr39", SU), reg("fin39", FI), reg("est", BALT), reg("lat", BALT), reg("lit", BALT), eastGer, reg("pol", BALT), ...["ger", "eprussia", "danzig"].map((r) => reg(r, GER)), ...["est", "lat"].map((r) => reg(r, "rgba(200,38,44,0.78)", { t: wf(41, "secret") })), reg("lit", "rgba(74,80,92,0.9)", { t: wf(41, "secret") + 0.6 }), { ...reg("pol", "rgba(200,38,44,0.8)", { t: wf(41, "divided") }), hatch: "rgba(74,80,92,0.95)" }, reg("fin39", "rgba(200,38,44,0.78)", { t: wf(42, "Finland") }), name([25.4, 61.35], "FINLAND", 56), name([36.5, 57], "STALIN", 56, { color: "#ffd9d0", t: wf(41, "secret") - 0.2 }), name([12.6, 52.6], "HITLER", 56, { color: "#dfe4ec", t: wf(41, "secret") - 0.2 })],
  },
  { b: 43, kind: "draw", note: "Kremlin: the Estonian signs for Soviet bases", draw: estonia, sfx: [[0.8, "pin"]] },
  { b: 44, kind: "draw", note: "Three Baltic leaders with their flags; Stalin promises", draw: safe, sfx: [[0.15, "card"], [0.25, "card"]] },
  { b: 45, kind: "draw", note: "Helsinki: a messenger brings the invitation of 5 October", draw: invite, sfx: [[0.5, "paper"]] },
];
