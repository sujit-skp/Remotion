// Chapter 3 "A Mere Matter of Marching" (4:22–8:04, b61–b109).
import type { Ctx, Shot } from "../../../kit/film";
import { CA, COL1791, PL, US, reg } from "../kit";
import { Big, Chip, Country, F, Fir, Fort, INK, March, P, Photo, River, Room, S, Say, Sheet, Stage, Stamp, TITLE, Table, Tag, Words, lerp, osc, ramp, wf } from "../draw";

const napoleon = (c: Ctx) => <Photo c={c} n="am_napoleon.jpg" cap="NAPOLEON" sub="the reason Britain had few soldiers to spare" w={1000} h={840} focus={[0.5, 0.04]} zoom={1.12} />;
const jefferson = (c: Ctx) => <Photo c={c} n="am_jefferson.jpg" cap="THOMAS JEFFERSON" x={420} w={660} h={840} focus={[0.5, 0.3]} host={false}><Words c={c} x={860} y={300} w={1000} size={70} color={P.crimson} lines={["“A MERE MATTER", "OF MARCHING”"]} at={[wf(64, "mere"), wf(64, "marching")]} who="Jefferson, letter of August 1812" /></Photo>;
const hullP = (c: Ctx) => <Photo c={c} n="hull.jpg" cap="GENERAL WILLIAM HULL" sub="governor of Michigan, and in charge of the marching" w={680} h={850} focus={[0.5, 0.3]} zoom={1.12} />;
const Boat: React.FC<{ x: number; y: number; children?: React.ReactNode }> = ({ x, y, children }) => <g transform={`translate(${x} ${y})`}>{children}<path d="M -400 -40 Q -360 70 -280 84 H 280 Q 360 70 400 -40 Q 200 0 0 0 Q -200 0 -400 -40 Z" fill="#a8693c" {...S} /><path d="M -330 10 Q 0 46 330 10" fill="none" {...S} strokeWidth={4} /></g>;
const cross = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Chip text="DETROIT RIVER · JULY 1812" o={ramp(c.abs, c.from + 0.1)} />}>
    <River sec={c.sec} /><Boat x={640 + 70 * c.sec} y={960 + 6 * Math.sin(c.sec * 2)}><F k="usReg" x={-230} y={70} s={1.16} /><F k="hull" x={20} y={70} s={1.24} rightArm={osc(c.sec, 1.6, 90, 116)} mood="smug" /><F k="usReg" x={250} y={70} s={1.16} holdR="pole" rightArm={osc(c.sec, 1.2, 60, 100)} /></Boat>
  </Stage>
);
const proclaim = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[420, 640]} over={<Words c={c} x={720} y={130} w={1140} size={54} color="#26508f" lines={["“YOU WILL BE EMANCIPATED FROM", "TYRANNY AND OPPRESSION AND", "RESTORED TO THE DIGNIFIED", "STATION OF FREEMEN”"]} at={[wf(68, "You"), wf(68, "tyranny"), wf(68, "restored"), wf(68, "station")]} who="General Hull to the people of Canada, July 1812" />}>
    <Country sec={c.sec} id="c3p" trees={false} /><F k="hull" x={400} y={1070} s={1.5} holdR="scroll" rightArm={osc(c.sec, 1.5, 76, 100)} leftArm={osc(c.sec, 1.9, 30, 60)} mood="smug" />
  </Stage>
);
const threat = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 740]} over={<Words c={c} x={330} y={40} w={1260} size={54} color={P.crimson} lines={["“THE HORRORS, AND", "CALAMITIES OF WAR”"]} at={[wf(70, "the"), wf(70, "calamities")]} who="and no prisoners taken, for any white man found fighting beside an Indian" />}>
    <Country t="dusk" sec={c.sec} id="c3t" /><F k="farmer" x={760} y={1070} s={1.42} holdR="papers" rightArm={osc(c.sec, 1.4, 64, 80)} mood="worried" /><F k="warrior" x={1190} y={1070} s={1.42} facing={-1} mood="angry" rightArm={18} leftArm={osc(c.sec, 1.6, 60, 84)} />
  </Stage>
);
const farmers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 660]} over={<Tag x={960} y={92} text={c.abs < wf(73, "They") - 0.3 ? "MANY WERE BORN IN THE UNITED STATES" : "THEY CAME FOR THE CHEAP LAND"} o={ramp(c.abs, wf(72, "born") - 0.4)} size={38} />}>
    <Country sec={c.sec} id="c3f" y={820} />{[0, 1, 2, 3].map((r) => <path key={r} d={`M -60 ${890 + r * 60} H 1980`} stroke="#4f8a3a" strokeWidth={10} />)}
    <F k="farmer" x={480} y={1060} s={1.4} rightArm={osc(c.sec, 1.2, 30, 80)} lean={osc(c.sec, 1.2, 4, 16)} mood="calm" /><F k="farmer" x={1000} y={1070} s={1.4} coat="#a8604a" holdR="papers" rightArm={osc(c.sec, 1.5, 60, 76)} mood="worried" /><F k="loyalistW" x={1500} y={1065} s={1.36} facing={-1} coat="#5a8a6a" holdR="wateringcan" rightArm={osc(c.sec, 1.3, 40, 60)} mood="calm" />
    <Say c={c} x={1000} y={490} at={wf(73, "left")} lines={["PLEASE LEAVE", "ME ALONE"]} size={34} />
  </Stage>
);
const tecP = (c: Ctx) => <Photo c={c} n="tecumseh.jpg" cap="TECUMSEH, SHAWNEE LEADER" sub="a later painting: no confirmed portrait from life exists" w={680} h={850} focus={[0.5, 0.3]} zoom={1.12} />;
const Lodge: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...S}><path d="M -190 0 V -120 Q -190 -250 0 -250 Q 190 -250 190 -120 V 0 Z" fill="#b98a55" />{[-120, -40, 40, 120].map((q) => <path key={q} d={`M ${q} 0 V -222`} strokeWidth={3} />)}<path d="M -186 -80 H 186 M -180 -160 H 180" strokeWidth={3} /><path d="M -44 0 V -90 Q 0 -124 44 -90 V 0 Z" fill="#4a3020" /></g>;
const home = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.09} focus={[960, 680]} over={<Tag x={960} y={92} text="A WAR ABOUT HOME" o={ramp(c.abs, wf(77, "home") - 0.5)} size={46} />}>
    <Country t="autumn" sec={c.sec} id="c3h" /><Lodge x={400} y={890} /><Lodge x={1520} y={890} s={0.95} /><F k="tecumseh" x={960} y={1065} s={1.46} rightArm={osc(c.sec, 1.5, 80, 110)} leftArm={osc(c.sec, 1.8, 30, 50)} /><F k="warrior" x={560} y={1060} s={1.2} holdR="none" rightArm={osc(c.sec, 1.8, 30, 50)} /><F k="metisW" x={1330} y={1060} s={1.2} facing={-1} coat="#a8604a" rightArm={osc(c.sec, 1.6, 30, 60)} />
  </Stage>
);
const brockP = (c: Ctx) => <Photo c={c} n="brock.jpg" cap="MAJOR GENERAL ISAAC BROCK" sub="few soldiers, a great deal of nerve" w={700} h={850} focus={[0.5, 0.25]} zoom={1.12} />;
const meet = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[960, 640]} over={<Tag x={960} y={92} text="ABOUT 600 WARRIORS" o={ramp(c.abs, wf(78, "six") - 0.3)} size={44} />}>
    <Country t="dusk" sec={c.sec} id="c3m" />{[120, 330, 540].map((x, i) => <F key={x} k="warrior" x={x} y={1010 + (i % 2) * 24} s={1.12} hatColor={["#3f6a8a", "#8a3a3a", "#5a7a4a"][i]} coat={["#6a7a8a", "#a8713a", "#5a5a6a"][i]} nod={osc(c.sec, 1.8, -3, 3, i)} />)}
    <F k="tecumseh" x={840} y={1070} s={1.44} rightArm={osc(c.sec, 1.2, 72, 90)} mood="calm" /><F k="brock" x={1180} y={1070} s={1.42} facing={-1} rightArm={osc(c.sec, 1.2, 72, 90)} mood="happy" /><F k="redcoat" x={1530} y={1020} s={1.12} facing={-1} /><F k="redcoat" x={1740} y={1040} s={1.12} facing={-1} />
  </Stage>
);
const odds = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<><Big c={c} x={480} y={190} at={wf(80, "twenty") - 0.2} text="2,500" sub="HULL, IN A STRONG FORT" color="#26508f" /><Big c={c} x={1440} y={190} at={wf(81, "thirteen") - 0.2} text="1,300" sub="BROCK AND TECUMSEH" /></>}>
    <Fort sec={c.sec} /><F k="hull" x={430} y={1070} s={1.34} rightArm={osc(c.sec, 1.6, 40, 70)} mood="worried" /><F k="usReg" x={700} y={1060} s={1.24} /><F k="tecumseh" x={1320} y={1070} s={1.34} facing={-1} rightArm={osc(c.sec, 1.7, 70, 100)} /><F k="brock" x={1610} y={1070} s={1.34} facing={-1} rightArm={osc(c.sec, 1.4, 30, 60)} />
  </Stage>
);
const bluff = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<><Tag x={960} y={92} text="THE WARRIORS MIGHT BE “BEYOND CONTROL”" o={ramp(c.abs, wf(83, "control") - 0.8)} size={38} /></>}>
    <Room c="#5a4a3a" c2="#64543f" win /><F k="brock" x={620} y={1010} s={1.44} holdR="pen" rightArm={osc(c.sec, 0.8, 52, 66)} nod={6} mood="sly" /><F k="tecumseh" x={1240} y={1010} s={1.4} facing={-1} mood="sly" rightArm={osc(c.sec, 1.5, 40, 80)} /><Table y={920} /><path d="M 690 950 L 730 888 L 1010 888 L 998 950 Z" fill="#fdf6e2" {...S} /><path d="M 752 906 H 980 M 742 926 H 900" stroke="#24407a" strokeWidth={4} />
  </Stage>
);
const parade = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={960} y={92} text="AS THE STORY GOES" o={ramp(c.abs, c.from + 0.2)} size={38} />}>
    <Country t="dusk" sec={c.sec} id="c3pa" trees={false} />{Array.from({ length: 9 }, (_, i) => { const x = ((i * 300 + c.sec * 210) % 2700) - 300; return <F key={i} k="warrior" x={x} y={960} s={1.16} walk={c.sec * 8 + i} hatColor={["#3f6a8a", "#8a3a3a", "#5a7a4a"][i % 3]} coat={["#6a7a8a", "#a8713a", "#5a5a6a"][i % 3]} />; })}
    {[-20, 170, 360, 1500, 1690, 1880].map((x, i) => <Fir key={x} x={x} y={1080 - (i % 2) * 30} s={1.9} c={["#1f5a3a", "#2a6a44"][i % 2]} />)}
    <Say c={c} x={960} y={360} at={wf(84, "thousands") - 0.4} lines={["THOUSANDS OF THEM!"]} size={42} />
  </Stage>
);
const sheet = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 460]} over={<><Chip text="FORT DETROIT · AUGUST 16, 1812" o={ramp(c.abs, c.from + 0.1)} /></>}>
    <Fort sec={c.sec} white={ramp(c.abs, wf(85, "bedsheet") - 0.7, 2)} /><F k="brock" x={420} y={1070} s={1.4} mood="surprised" rightArm={osc(c.sec, 1.4, 60, 90)} /><F k="tecumseh" x={1500} y={1070} s={1.4} facing={-1} mood="smug" rightArm={30} nod={osc(c.sec, 1.6, 0, 8)} />
  </Stage>
);
const queenston = (c: Ctx) => <Photo c={c} n="queenston.jpg" cap="QUEENSTON HEIGHTS, OCTOBER 13, 1812" sub="“Push on, brave York volunteers”, a later painting" focus={[0.5, 0.55]} w={1140} zoom={1.16} />;
const refuse = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[700, 640]} over={<Tag x={960} y={92} text={c.abs < wf(92, "men") - 0.2 ? "THE NEW YORK MILITIA WILL NOT CROSS" : "THE MEN ALREADY ACROSS WERE CAPTURED"} o={ramp(c.abs, wf(90, "refused") - 0.5)} size={36} />}>
    <River sec={c.sec} /><F k="usReg" x={1010} y={1050} s={1.2} facing={-1} holdR="sword" rightArm={osc(c.sec, 0.8, 90, 140)} mood="angry" />{[130, 390, 650].map((x, i) => <F key={x} k="militia" x={x} y={1065 + (i % 2) * 10} s={1.36} coat={["#4a6a9a", "#7a5a3a", "#5a7a5a"][i]} leftArm={i === 1 ? 75 : 20} rightArm={i === 1 ? 75 : osc(c.sec, 1.4, 30, 70, i)} nod={osc(c.sec, 0.9, -6, 6, i)} />)}
    <Say c={c} x={390} y={470} dx={300} at={wf(91, "duty") - 0.2} lines={["WE DEFEND NEW YORK.", "NOT ONTARIO."]} size={32} till={wf(92, "men") - 0.2} />
  </Stage>
);
const york = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[960, 560]} over={<><Chip text="YORK, NOW TORONTO · APRIL 1813" o={ramp(c.abs, c.from + 0.1)} /></>}>
    <Country t="dusk" sec={c.sec} id="c3y" trees={false} /><g transform="translate(960 880)" {...S}>{[-420, 420].map((x) => <g key={x} transform={`translate(${x} 0)`}><rect x={-230} y={-260} width={460} height={260} fill="#b8604a" /><path d="M -256 -256 L 0 -380 L 256 -256 Z" fill="#5a4632" />{[-170, -60, 50, 140].map((q) => <rect key={q} x={q} y={-190} width={56} height={90} fill="#ffb84a" strokeWidth={4} />)}</g>)}<g stroke="none">{[-560, -420, -290, 300, 430, 560].map((x, i) => { const f = 1 + 0.16 * Math.sin(c.sec * 9 + i * 2); return <g key={x} transform={`translate(${x} -270) scale(1.2 ${1.3 * f})`}><path d="M -58 20 Q -70 -70 -14 -150 Q -6 -96 22 -120 Q 70 -50 54 20 Z" fill="#ff8a2a" /><path d="M -30 20 Q -36 -34 -4 -84 Q 34 -30 28 20 Z" fill="#ffe07a" /></g>; })}</g></g>
    <F k="loyalistW" x={960 + 40 * c.sec} y={1065} s={1.36} walk={c.sec * 7} mood="worried" /><F k="usReg" x={400} y={1065} s={1.36} holdR="torch" rightArm={osc(c.sec, 1.2, 80, 110)} mood="stern" /><F k="usReg" x={680} y={1070} s={1.32} holdR="sack" rightArm={30} walk={c.sec * 5} mood="sly" />
  </Stage>
);
const burning = (c: Ctx) => <Photo c={c} n="burning.jpg" cap="WASHINGTON BURNS, AUGUST 1814" sub="an engraving printed soon after" focus={[0.5, 0.5]} w={1200} zoom={1.12} mood="surprised" />;
const ghent = (c: Ctx) => <Photo c={c} n="ghent.jpg" cap="THE TREATY OF GHENT" sub="signed December 24, 1814 · painted a century later" focus={[0.5, 0.45]} w={1200} zoom={1.12} />;
const thames = (c: Ctx) => <Photo c={c} n="thames.png" cap="THE BATTLE OF THE THAMES, OCTOBER 5, 1813" sub="where Tecumseh was killed · a later print" focus={[0.5, 0.55]} w={1240} zoom={1.14} mood="grumpy" />;
const talks = (c: Ctx) => {
  const no = ramp(c.abs, wf(101, "refused") - 0.3), go = ramp(c.abs, wf(101, "go") - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={92} text="A NATIVE COUNTRY BETWEEN THE TWO?" o={ramp(c.abs, wf(100, "Native") - 0.4)} size={40} />}>
      <Room c="#3f6a5a" c2="#4a7868" win /><F k="envoyGB" x={480} y={1010} s={1.42} rightArm={osc(c.sec, 1.4, 74, 92)} mood={go > 0.5 ? "smug" : "calm"} /><F k="envoy" x={1440} y={1010} s={1.42} facing={-1} mood={no > 0.5 ? "stern" : "calm"} rightArm={no > 0.5 ? osc(c.sec, 0.7, 70, 110) : 40} nod={no > 0.5 ? osc(c.sec, 0.6, -6, 6) : 0} /><Table y={900} />
      <g transform="translate(960 850)"><path d="M -330 60 L -280 -120 H 280 L 330 60 Z" fill="#fdf6e2" {...S} /><path d="M -292 -80 H 292 L 302 -46 H -302 Z" fill="#f0a8a0" stroke="none" /><path d={`M -302 -44 H 302 L 312 4 H -312 Z`} fill="#5fae52" opacity={1 - go} /><path d="M -314 8 H 314 L 326 54 H -326 Z" fill="#9ab8e6" stroke="none" /></g>
    </Stage>
  );
};
const promise = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Stamp x={960} y={790} s={1.4} k={ramp(c.abs, wf(103, "not") - 0.15, 0.22)} lines={["NOT KEPT"]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#7a4c2a" /><rect x={470} y={90} width={980} height={920} fill="#fdf6e2" {...S} /><text x={960} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={52} fill={INK}>TREATY OF GHENT</text><text x={960} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#6b5536">ARTICLE THE NINTH</text>
    {["To restore to the Native nations", "“all the possessions, rights,", "and privileges” they had in 1811,", "before the war."].map((l, i) => <text key={l} x={960} y={370 + i * 72} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={44} fill="#24407a" opacity={ramp(c.abs, c.from + 0.2 + i * 0.7)}>{l}</text>)}{[0, 1, 2].map((i) => <path key={i} d={`M 620 ${800 + i * 50} H ${1300 - i * 60}`} stroke="#c9bd9c" strokeWidth={7} />)}
  </Stage>
);
const together = (c: Ctx) => {
  const L: [string, string, Record<string, unknown>][] = [["habitant", "French", {}], ["farmer", "American", { holdR: "musket", rightArm: 18 }], ["redcoat", "Scots", { hat: "forage", hatColor: "#3a6a4a", holdR: "none", rightArm: 60 }], ["warrior", "Mohawk", {}], ["redcoat", "British", {}]];
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 680]} over={<Tag x={960} y={92} text="THE SAME SIDE OF THE RIVER" o={ramp(c.abs, wf(106, "same") - 0.4)} size={44} />}>
      <Country sec={c.sec} id="c3s" /><rect x={-60} y={650} width={2040} height={130} fill="#3f9ad0" {...S} strokeWidth={4} />
      {L.map(([k, w, o], i) => <g key={i} opacity={ramp(c.abs, wf(106, w) - 0.4, 0.4)}><F k={k} x={230 + i * 365} y={1065 + (i % 2) * 12} s={1.4} mood="stern" nod={osc(c.sec, 1.8, -3, 3, i)} {...o} /></g>)}
    </Stage>
  );
};
const villain = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[760, 640]} over={<Tag x={960} y={92} text="IT LIVED JUST ACROSS THE WATER" o={ramp(c.abs, wf(109, "across") - 0.5)} size={42} />}>
    <River sec={c.sec} l="gb" r="us15" /><F k="habitant" x={150} y={1060} s={1.3} mood="stern" rightArm={osc(c.sec, 1.5, 84, 104)} /><F k="farmer" x={410} y={1070} s={1.3} mood="stern" holdR="none" rightArm={osc(c.sec, 1.8, 70, 96)} /><F k="usReg" x={1660} y={1060} s={1.3} facing={-1} mood="surprised" />
  </Stage>
);
void March; void Sheet; void lerp;

export const c3: Shot[] = [
  {
    b: 61, kind: "map", map: "east", note: "Map 1812: the United States in blue, the British colonies in red; host", c0: [-78, 43.6], z0: 1.2, c1: [-79, 43.8], z1: 1.4, date: "1812", host: "r", mood: "smug",
    layers: [reg("us1812", US), ...COL1791(CA), { text: [-80.5, 40.2], label: "UNITED STATES", size: 54, t: wf(61, "America") }, { text: [-77.5, 46.9], label: "BRITISH CANADA", size: 54, t: wf(61, "Canada") - 0.2 }, { arrow: [[-78.6, 41.9], [-78.9, 43.0], [-79.5, 44.4]], color: "#4f8fff", w: 16, t: wf(61, "walk") - 0.5 }],
  },
  { b: 62, w: 3, kind: "draw", note: "Archive: Napoleon; host", draw: napoleon, sfx: [[0.03, "archive"]] },
  { b: 63, kind: "card", note: "Bars: over 7 million Americans, perhaps half a million in the colonies; host", title: "PEOPLE, AROUND 1812", host: "r", mood: "smug", body: { bars: [{ label: "United States", v: 7.2, shown: "over 7 million", c: "#26508f" }, { label: "Canadian colonies", v: 0.5, shown: "perhaps half a million", c: "#c8322c" }] } },
  { b: 64, kind: "draw", note: "Archive: Thomas Jefferson; the quote card", draw: jefferson, sfx: [[0.03, "archive"], [0.6, "card"]] },
  { b: 65, kind: "close", note: "Host close-up: GUESS HOW THAT WENT", heading: "GUESS HOW THAT WENT", mood: "smug" },
  { b: 66, kind: "draw", note: "Archive: General William Hull; host", draw: hullP, sfx: [[0.03, "archive"]] },
  { b: 67, kind: "draw", note: "Hull's boat crosses the river", draw: cross, sfx: [[0.05, "sea"]] },
  { b: 68, kind: "draw", note: "Hull reads his proclamation; the quote builds line by line", draw: proclaim, sfx: [[0.05, "paper"]] },
  { b: 69, kind: "close", note: "Host close-up: THEN THE LETTER TURNED", heading: "THEN THE LETTER TURNED", mood: "grumpy" },
  { b: 70, kind: "draw", note: "A farmer and a Shawnee warrior read the threat side by side", draw: threat, sfx: [[0.3, "stamp"]] },
  { b: 71, kind: "draw", note: "Upper Canada farmers at work; one wants to be left alone", draw: farmers, sfx: [[0.3, "card"], [0.8, "card"]] },
  { b: 74, kind: "draw", note: "Archive: Tecumseh, a later painting; host", draw: tecP, sfx: [[0.05, "archive"]] },
  { b: 76, kind: "draw", note: "A Shawnee village in autumn; Tecumseh speaks: A WAR ABOUT HOME", draw: home, sfx: [[0.7, "card"]] },
  { b: 78, kind: "draw", note: "Archive: Isaac Brock; host", draw: brockP, sfx: [[0.03, "archive"]] },
  { b: 78, at: wf(78, "side"), kind: "draw", note: "Tecumseh and Brock shake on it, warriors and redcoats behind", draw: meet, sfx: [[0.1, "card"]] },
  { b: 79, kind: "draw", note: "Fort Detroit: 2,500 against 1,300", draw: odds, sfx: [[0.3, "card"], [0.7, "card"]] },
  { b: 82, kind: "draw", note: "Brock writes the bluff, Tecumseh approves", draw: bluff, sfx: [[0.4, "paper"]] },
  { b: 84, kind: "draw", note: "Warriors pass the same gap in the trees again and again", draw: parade, sfx: [[0.8, "card"]] },
  { b: 85, kind: "draw", note: "The white bedsheet goes up over Fort Detroit", draw: sheet, sfx: [[0.5, "paper"]] },
  {
    b: 86, kind: "map", map: "east", note: "Map: Michigan turns from blue to red", c0: [-84.5, 43.6], z0: 2.0, c1: [-84.2, 43.8], z1: 2.3, date: "August 1812",
    layers: [reg("us1812", US), reg("on", CA), reg("mi", "rgba(222,44,48,0.8)", { t: wf(86, "Michigan") - 0.3 }), { pulse: PL.detroit, at: 0.05 }, { text: [-85.0, 45.5], label: "MICHIGAN: LOST", size: 58, color: "#fff", t: wf(86, "Michigan") }],
  },
  { b: 87, w: 9, kind: "close", note: "Host close-up: HE LOST MICHIGAN", heading: "HE LOST MICHIGAN", mood: "smug" },
  { b: 88, kind: "map", map: "niag", note: "Map: Queenston on the Niagara River", c0: [-79.4, 43.3], z0: 3.2, c1: [-79.2, 43.25], z1: 3.9, date: "October 1812", layers: [reg("us1812", US), reg("on", CA), { text: [-78.55, 43.55], label: "LAKE ONTARIO", size: 38, italic: true, at: 0 }, { text: [-79.55, 42.78], label: "LAKE ERIE", size: 38, italic: true, at: 0 }, { line: [[-78.92, 42.9], [-79.02, 43.05], [-79.05, 43.16], [-79.06, 43.27]], color: "#8fd8ff", w: 9, at: 0 }, { pulse: PL.queenston, t: wf(88, "Queenston") - 0.2 }, { city: PL.queenston, label: "Queenston", dx: -190, dy: 8, t: wf(88, "Queenston") }] },
  { b: 89, kind: "draw", note: "Archive: the painting of Queenston Heights; host", draw: queenston, sfx: [[0.03, "archive"]] },
  { b: 90, kind: "draw", note: "New York militiamen stand on the bank and refuse to cross", draw: refuse, sfx: [[0.3, "card"], [0.6, "card"]] },
  { b: 93, kind: "draw", note: "York: the parliament buildings burn, a soldier carries off a sack", draw: york, sfx: [[0.05, "boom"]] },
  { b: 95, kind: "draw", note: "Archive: engraving of the burning of Washington; host", draw: burning, sfx: [[0.03, "archive"]] },
  { b: 96, kind: "draw", note: "Archive: the signing at Ghent; host", draw: ghent, sfx: [[0.03, "archive"]] },
  { b: 97, kind: "card", note: "Number card: 2½ years, and the border back where it was", host: "r", mood: "grumpy", body: { num: "2½ YEARS", still: true, caption: "and the line had not moved" } },
  { b: 98, kind: "draw", note: "Archive: the Battle of the Thames, where Tecumseh was killed; host", draw: thames, sfx: [[0.03, "archive"]] },
  { b: 100, kind: "draw", note: "Ghent: the British point at a green strip on a map, the Americans refuse, the strip fades", draw: talks, sfx: [[0.3, "card"]] },
  { b: 102, kind: "draw", note: "Article IX of the treaty; stamp NOT KEPT", draw: promise, sfx: [[0.72, "stamp"]] },
  {
    b: 104, kind: "map", map: "east", note: "THE MAP, 2: the same lines after 1814", c0: [-75.5, 46], z0: 1.2, c1: [-76.5, 45.8], z1: 1.3, date: "1815",
    layers: [reg("us1812", US), ...COL1791(CA), { text: [-78.5, 48.2], label: "SAME LINES", size: 66, color: "#fff", t: wf(105, "same") - 0.1 }, { text: [-78.5, 46.7], label: "DIFFERENT PEOPLE", size: 66, color: P.goldLight, t: wf(105, "people") - 0.2 }],
  },
  { b: 106, kind: "draw", note: "A French Canadian, a farmer, a Scot, a Mohawk warrior and a redcoat line up on one bank", draw: together, sfx: [[0.05, "pin"], [0.2, "pin"], [0.3, "pin"], [0.42, "pin"], [0.55, "pin"]] },
  { b: 107, kind: "close", note: "Host close-up: NOW THEY HAD A STORY", heading: "NOW THEY HAD A STORY", mood: "smug" },
  { b: 109, kind: "draw", note: "Two Canadians point across the river at an American soldier", draw: villain, sfx: [[0.3, "card"]] },
];
