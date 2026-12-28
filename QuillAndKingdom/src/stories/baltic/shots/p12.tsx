// Part 12 (27:30–30:00) = the four gaps: Russian radio, finding the range, the shells, the ships; Politovsky's last
// letter (b282–b307).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, track } from "../kit";
import { Chip, CoalHeap, Deck, F, INK, Letter, Merchant, Narrator, RadioBench, RadioRoom, Rail, Sea, SeaFront, SeaSky, Splash, Stage, Tag, Tags, Warship, Bridge, lerp, osc, ramp, wf } from "../draw";
import { Blast } from "../sets2";
import { BigGun } from "../sets3";
import { DistLine, Lead, Rangefinder, ShellCut, SplitView } from "../sets6";

const Waves: React.FC<{ x: number; y: number; sec: number; c?: string; o?: number; r?: number }> = ({ x, y, sec, c = "#ffe27a", o = 1, r = 150 }) => <g fill="none" stroke={c} strokeWidth={8} opacity={o}>{[0, 1, 2].map((i) => { const u = (sec * 0.7 + i / 3) % 1; return <circle key={i} cx={x} cy={y} r={20 + u * r} opacity={1 - u} />; })}</g>;

const ruRadio = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[1100, 600]} over={<><Tags c={c} t={[[960, 110, "RUSSIAN SETS: GERMAN-MADE", wf(282, "German") - 0.3, 38], [1500, 340, "USED BADLY", wf(283, "badly") - 0.2, 38]]} /></>}>
    <RadioRoom sec={c.sec} />
    <F k="ruSailor" x={960} y={1010} s={1.25} facing={-1} holdR="none" rightArm={osc(c.sec, 1.1, 60, 130)} leftArm={62} mood="worried" />
    <F k="politovsky" x={520} y={1010} s={1.25} holdR="papers" rightArm={osc(c.sec, 1.5, 50, 74)} nod={osc(c.sec, 0.9, -6, 6)} mood="surprised" />
    <RadioBench sec={c.sec} />
  </Stage>
);
const ural = (c: Ctx) => {
  const sig = ramp(c.abs, wf(284, "signals") - 0.6);
  return (
    <Sea c={c} mood="fog" hy={560} y0={900} z1={1.05} over={<><Chip text="27 MAY 1905 · MORNING" o={ramp(c.abs, wf(284, "morning") - 0.3)} /><Tags c={c} t={[[640, 1010, "AUXILIARY CRUISER URAL", wf(284, "Ural"), 32], [960, 215, "ASKS TO JAM THEM", wf(284, "permission"), 40]]} /></>}>
      <Warship x={1690 - c.sec * 8} y={620} s={0.24} navy="jp" kind="jcruiser" facing={-1} sec={c.sec} /><Waves x={1670 - c.sec * 8} y={500} sec={c.sec} c="#dc3b33" o={sig} />
      <Merchant x={640 + c.sec * 8} y={860} s={1} kind="liner" flag="ru" sec={c.sec} />
      <Waves x={762 + c.sec * 8} y={500} sec={c.sec + 0.4} o={ramp(c.abs, wf(284, "asked") - 0.2)} r={190} />
    </Sea>
  );
};
const refusedJam = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 892]} over={<Tag x={960} y={130} text="PERMISSION REFUSED" o={ramp(c.abs, wf(285, "refused") - 0.2)} size={42} />}>
    <SeaSky mood="fog" hy={600} /><SeaFront mood="fog" y0={640} sec={c.sec} rows={3} /><Bridge night={false} />
    <F k="rozh" x={860} y={1058} s={1.18} mood="stern" rightArm={osc(c.sec, 0.9, 82, 128)} leftArm={20} nod={osc(c.sec, 0.9, -5, 5)} />
    <F k="ruSailor" x={1210} y={1058} s={1} facing={-1} holdR="papers" rightArm={osc(c.sec, 1.4, 74, 90)} mood="worried" />
  </Stage>
);
const shadowed = (c: Ctx) => (
  <Sea c={c} mood="fog" hy={560} y0={905} z1={1.04} over={<Tag x={960} y={130} text="COURSE AND SPEED, HOUR AFTER HOUR" o={ramp(c.abs, wf(285, "hours") - 0.2)} size={36} />}>
    {[175, 480, 780].map((x, i) => <Warship key={x} x={x + c.sec * 10} y={640} s={0.29} kind={(["oldbb", "oslyabya", "borodino"] as const)[i]} sec={c.sec + i} />)}
    <Warship x={1330 + c.sec * 16} y={870} s={0.82} navy="jp" kind="jcruiser" sec={c.sec} /><Waves x={1544 + c.sec * 16} y={560} sec={c.sec} c="#dc3b33" r={240} />
  </Sea>
);
// ---------------------------------------------------------------- gap two: b287–b290
const far = (c: Ctx) => {
  const k = ramp(c.abs, wf(287, "five") - 0.8, 1.6), eye = c.abs > wf(288, "guessing") - 0.3, u = c.abs - wf(288, "guessing");
  return (
    <Sea c={c} mood="day" hy={560} y0={905} z1={1.03} over={<><DistLine x0={500} x1={1660} y={360} k={k} text="5,000–6,000 YARDS" /><Tags c={c} t={[[1045, 430, "THREE MILES AND MORE", wf(287, "three"), 32], [960, 1010, "GUESSING BY EYE: SHELLS IN THE SEA", wf(288, "guessing"), 36]]} /></>}>
      <Warship x={1660} y={640} s={0.26} facing={-1} kind="borodino" sec={c.sec} />
      <Warship x={500} y={870} s={0.8} navy="jp" kind="mikasa" sec={c.sec} fire={eye ? Math.max(0, 1 - ((u % 1.6) / 1.6) * 5) : 0} />
      {eye && [[1250, 720], [1420, 640], [1800, 690]].map(([x, y], i) => <Splash key={x} x={x} y={y} t={(u - 0.4 - i * 0.6) % 2.6} s={0.5} />)}
    </Sea>
  );
};
const barr = (c: Ctx) => {
  const lock = ramp(c.abs, wf(289, "rangefinders") - 0.8, 2.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 795]} over={<Tags c={c} t={[[700, 130, "BARR & STROUD RANGEFINDER", wf(289, "Barr"), 36], [1600, 640, "HALVES MEET = THE RANGE", wf(289, "rangefinders") + 0.6, 28], [700, 215, "A YEAR OF REAL WAR, A WINTER OF DRILL", wf(289, "year"), 32]]} />}>
      <SeaSky mood="day" hy={560} /><SeaFront mood="day" y0={620} sec={c.sec} rows={3} /><Rail y={880} c="#8a919c" /><Deck y={880} c="#b08a58" />
      <F k="jpSailor" x={620} y={1050} s={1.1} holdR="none" rightArm={96} leftArm={96} mood="stern" />
      <Rangefinder x={620} y={1056} s={1.25} turn={osc(c.sec, 4, -1.4, 1.4)} />
      <F k="jpSailor" x={1172} y={1055} s={1.05} facing={-1} holdR="papers" rightArm={osc(c.sec, 1.2, 50, 72)} nod={osc(c.sec, 1.2, 0, 8)} />
      <SplitView x={1600} y={360} off={lerp(120, 0, lock)} />
    </Stage>
  );
};
const ruRange = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[900, 795]} over={<><Tags c={c} t={[[760, 130, "LITTLE PRACTICE", wf(290, "little") - 0.1, 38], [760, 215, "NO FLEET ACTION EVER", wf(290, "no"), 34]]} /><Narrator c={c} mood="grumpy" /></>}>
    <SeaSky mood="tropic" hy={560} /><SeaFront mood="tropic" y0={620} sec={c.sec} rows={3} /><Rail y={880} /><Deck y={880} />
    <F k="gunner" x={620} y={1050} s={1.1} rightArm={96} leftArm={96} mood="worried" lean={osc(c.sec, 1.6, -4, 4)} />
    <Rangefinder x={620} y={1056} s={1.2} turn={osc(c.sec, 1.6, -9, 9)} />
    <F k="ruSailor" x={1180} y={1055} s={1.02} facing={-1} holdR="none" rightArm={osc(c.sec, 1.3, 40, 130)} mood="worried" nod={osc(c.sec, 0.9, -7, 7)} />
  </Stage>
);
// ---------------------------------------------------------------- gap three: b292–b299
const Wall = () => <><rect x={-60} y={-60} width={2040} height={1200} fill="#f1e4c4" />{Array.from({ length: 13 }, (_, i) => <line key={i} x1={i * 160} y1={-60} x2={i * 160} y2={1140} stroke="#e2d1a8" strokeWidth={4} />)}{Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1={-60} y1={i * 160} x2={1980} y2={i * 160} stroke="#e2d1a8" strokeWidth={4} />)}</>;
const jpShell = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<><Tags c={c} t={[[820, 120, "THE JAPANESE SHELL", c.from + 0.3, 40], [560, 330, "PACKED WITH SHIMOSE (PICRIC ACID)", wf(292, "Shimose"), 32], [1190, 850, "SENSITIVE FUSE: BURSTS ON CONTACT", wf(292, "sensitive"), 32]]} /><Narrator c={c} mood="surprised" /></>}>
    <Wall />
    <Lead a={[560, 352]} b={[640, 540]} o={ramp(c.abs, wf(292, "Shimose"))} />
    <ShellCut x={800} y={590} s={1.15} wall={26} fill="#ffd84a" fuse="nose" body="#5c6470" glow={ramp(c.abs, wf(292, "burst") - 0.2) * (0.6 + 0.4 * Math.sin(c.sec * 9))} />
    <Lead a={[1190, 818]} b={[1316, 602]} o={ramp(c.abs, wf(292, "sensitive"))} />
  </Stage>
);
const tear = (c: Ctx) => {
  const u = c.abs - wf(294, "tore"), d = Math.min(0.8, Math.max(0, u * 0.16));
  return (
    <Sea c={c} mood="battle" hy={600} y0={905} z1={1.06} over={<Tags c={c} t={[[960, 110, "NO NEED TO PIERCE THICK ARMOUR", wf(293, "need") - 0.1, 34], [420, 1010, "FIRES", wf(294, "fires"), 34], [790, 1010, "FUNNELS", wf(294, "funnels"), 34], [1190, 1010, "RANGEFINDERS", wf(294, "rangefinders"), 34], [1610, 1010, "SIGNALS", wf(294, "signal"), 34]]} />}>
      <Warship x={960} y={870} s={1.15} kind="borodino" sec={c.sec} damage={d} smoke={1.2} />
      {[[700, 640, 0], [1230, 590, 1.5], [930, 560, 3], [1120, 690, 4.4], [780, 520, 5.8]].map(([x, y, a]) => <Blast key={a} x={x} y={y} s={0.75} t={u - a} />)}
    </Sea>
  );
};
const gunBurst = (c: Ctx) => {
  const v = wf(296, "burst") - 0.2, on = c.abs > v;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 690]} over={<Tags c={c} t={[[960, 120, "DANGEROUS TO THEIR OWNERS TOO", wf(295, "dangerous"), 36], [960, 205, "SEVERAL GUNS BURST", wf(296, "Several"), 36]]} />}>
      <SeaSky mood="battle" hy={560} /><SeaFront mood="battle" y0={640} sec={c.sec} rows={3} /><Rail y={880} c="#8a919c" /><Deck y={880} c="#b08a58" />
      <clipPath id="p12gun"><rect x={0} y={0} width={on ? 1200 : 1920} height={1100} /></clipPath><g clipPath="url(#p12gun)"><BigGun x={780} y={960} s={1} up={32} fire={0} /></g>
      {on && <g><path d="M 1186 660 l 70 -92 l 6 48 l 52 -44 l -20 62 l 34 14 l -96 46 z" fill="#2a2c34" stroke={INK} strokeWidth={5} /><Blast x={1220} y={640} s={0.95} t={c.abs - v} />{[0, 1, 2, 3].map((i) => { const u = Math.min(1.6, c.abs - v), g = (380 + (260 + i * 40) * 1.6) / 2.56; return <path key={i} d="M -26 -10 L 20 -16 L 28 10 L -18 16 Z" fill="#3a3c44" stroke={INK} strokeWidth={4} transform={`translate(${1220 + (i - 2.4) * 190 * u} ${620 - (260 + i * 40) * u + g * u * u}) rotate(${u * 260 + i * 60})`} />; })}</g>}
      <F k="jpSailor" x={360} y={1050} s={1} holdR="none" mood={on ? "surprised" : "stern"} rightArm={on ? 150 : osc(c.sec, 1, 60, 100)} leftArm={on ? 150 : 20} lean={on ? -12 : 0} />
      <F k="jpSailor" x={1560} y={1050} s={1} facing={-1} holdR="none" mood={on ? "surprised" : "stern"} rightArm={on ? 145 : 60} leftArm={on ? 150 : 20} lean={on ? -14 : 0} />
    </Stage>
  );
};
const ruShell = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[860, 560]} over={<><Tags c={c} t={[[820, 120, "THE RUSSIAN SHELL: BUILT TO PIERCE", wf(297, "armourpiercing"), 38], [520, 330, "SMALL CHARGE", wf(298, "small"), 32], [1010, 330, "KEPT DAMP", wf(298, "damp"), 32], [560, 860, "MANY FUSES FAILED", wf(298, "fuses"), 34]]} /><Narrator c={c} mood="grumpy" /></>}>
    <Wall />
    <ShellCut x={840} y={590} s={1.15} wall={84} fill="#c9b27a" fuse="base" body="#3a3c44" />
    <Lead a={[520, 352]} b={[640, 580]} o={ramp(c.abs, wf(298, "small"))} />
    <Lead a={[560, 828]} b={[388, 604]} o={ramp(c.abs, wf(298, "fuses"))} />
    {[0, 1, 2].map((i) => <path key={i} d="M 0 -26 Q 20 6 0 14 Q -20 6 0 -26 Z" fill="#7cc6f4" stroke={INK} strokeWidth={4} opacity={ramp(c.abs, wf(298, "damp"))} transform={`translate(${850 + i * 80} ${590 + ((c.sec * 40 + i * 20) % 46) - 20})`} />)}
  </Stage>
);
const dud = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<Tag x={960} y={120} text="HIT… AND NEVER EXPLODED" o={ramp(c.abs, wf(299, "never") - 0.3)} size={40} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#7a838f" />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <g key={i}><line x1={i * 320} y1={-60} x2={i * 320} y2={900} stroke="#5c6470" strokeWidth={6} />{[60, 220, 380, 540, 700, 860].map((y) => <circle key={y} cx={i * 320 + 20} cy={y} r={7} fill="#5c6470" />)}</g>)}
    <rect x={-60} y={900} width={2040} height={300} fill="#b08a58" stroke={INK} strokeWidth={7} />
    <path d="M 850 470 L 900 330 L 960 400 L 1050 320 L 1060 450 L 1160 480 L 1070 560 L 1090 660 L 970 610 L 880 670 L 890 560 Z" fill="#2a2c34" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <clipPath id="p12dud"><rect x={0} y={0} width={1010} height={1000} /></clipPath><g clipPath="url(#p12dud)"><g transform="rotate(28 900 470)"><ShellCut x={840} y={470} s={0.62} wall={125} fill="#9aa3ad" fuse="nose" body="#9aa3ad" solid /></g></g><path d="M 1010 420 L 985 500 L 1015 560 L 990 640" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <F k="jpSailor" x={480} y={1050} s={1.1} holdR="none" rightArm={osc(c.sec, 1.2, 96, 118)} mood="surprised" />
    <F k="togo" x={1460} y={1050} s={1.12} facing={-1} mood="calm" rightArm={osc(c.sec, 1.8, 40, 90)} nod={-6} />
  </Stage>
);
// ---------------------------------------------------------------- gap four: b301–b303
const ruLine = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={900} z1={1.03} over={<Tags c={c} t={[[960, 110, "THE RUSSIAN LINE", wf(302, "Russian"), 42], [330, 215, "ABOUT 9 KNOTS", wf(302, "nine"), 32], [330, 300, "FOULED HULLS", wf(302, "fouled"), 32], [1560, 215, "COAL ON DECK", wf(302, "coal"), 32], [1560, 300, "BELT SUNK LOW", wf(302, "sunk"), 32], [960, 1010, "PAINT + WOOD + COAL DUST", wf(302, "paint"), 36]]} />}>
    {[180, 1650].map((x, i) => <Warship key={x} x={x + c.sec * 4} y={620} s={0.3} kind={i ? "borodino" : "oldbb"} sec={c.sec + i} />)}
    <Warship x={940 + c.sec * 5} y={870} s={1.15} kind="borodino" sec={c.sec} sink={22} />
    <g opacity={ramp(c.abs, wf(302, "coal") - 0.2)}><CoalHeap x={830 + c.sec * 5} y={734} w={170} /><CoalHeap x={1030 + c.sec * 5} y={742} w={130} /></g>
  </Sea>
);
const jpLine = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={900} z1={1.03} over={<Tags c={c} t={[[960, 110, "THE JAPANESE LINE", wf(303, "Japanese"), 42], [300, 215, "ABOUT 15 KNOTS", wf(303, "fifteen"), 32], [1560, 215, "FRESH FROM THE DOCKYARD", wf(303, "fresh"), 30], [360, 1010, "RADIO", wf(303, "radio"), 36], [850, 1010, "RANGEFINDERS", wf(303, "rangefinders"), 36], [1480, 1010, "HIGH EXPLOSIVE", wf(303, "highexplosive"), 36]]} />}>
    {[165, 1530].map((x, i) => <Warship key={x} x={x + c.sec * 14} y={620} s={0.27} navy="jp" kind={i ? "mikasa" : "jcruiser"} sec={c.sec + i} />)}
    <Warship x={800 + c.sec * 30} y={870} s={1.05} navy="jp" kind="mikasa" sec={c.sec} />
  </Sea>
);

export const p12: Shot[] = [
  { b: 282, kind: "draw", note: "The Russian wireless cabin: German-made sets, USED BADLY", draw: ruRadio, sfx: [[0.2, "morse"]] },
  { b: 284, kind: "draw", note: "The auxiliary cruiser Ural hears Japanese signals; ASKS TO JAM THEM", draw: ural, sfx: [[0.45, "morse"], [0.7, "morse"]] },
  { b: 285, kind: "draw", note: "Rozhestvensky shakes his head on the bridge; PERMISSION REFUSED", draw: refusedJam },
  { b: 285, at: wf(285, "hours") - 0.6, kind: "draw", note: "A Japanese cruiser keeps pace and keeps signalling; COURSE AND SPEED, HOUR AFTER HOUR", draw: shadowed, sfx: [[0.2, "morse"]] },
  { b: 286, kind: "close", note: "Host close-up: GAP TWO: FINDING THE RANGE", heading: "GAP TWO: FINDING THE RANGE", mood: "smug" },
  { b: 287, kind: "draw", note: "Two fleets 5,000–6,000 yards apart; guessing by eye = shells in the sea", draw: far, sfx: [[0.62, "gun"], [0.8, "splash"]] },
  { b: 289, kind: "draw", note: "A Japanese crew at a Barr & Stroud rangefinder; inset: the two image halves slide together", draw: barr, sfx: [[0.35, "pin"]] },
  { b: 290, kind: "draw", note: "A Russian crew struggles with the same instrument; LITTLE PRACTICE / NO FLEET ACTION EVER; host", draw: ruRange },
  { b: 291, kind: "close", note: "Host close-up: GAP THREE: THE SHELLS", heading: "GAP THREE: THE SHELLS", mood: "surprised" },
  { b: 292, kind: "draw", note: "A Japanese shell cut open: thin wall, packed with Shimose, sensitive nose fuse; host", draw: jpShell },
  { b: 293, kind: "draw", note: "Bursts tear up a battleship's upper works: FIRES / FUNNELS / RANGEFINDERS / SIGNALS", draw: tear, sfx: [[0.25, "gun"], [0.45, "gun"], [0.7, "gun"]] },
  { b: 295, kind: "draw", note: "A shell goes off inside a Japanese barrel; SEVERAL GUNS BURST", draw: gunBurst, sfx: [[0.45, "gun"]] },
  { b: 297, kind: "draw", note: "A Russian shell cut open: thick wall, small damp charge, base fuse; MANY FUSES FAILED; host", draw: ruShell },
  { b: 299, kind: "draw", note: "Togo and a sailor look at an unexploded shell stuck in the hull; HIT… AND NEVER EXPLODED", draw: dud, sfx: [[0.1, "pin"]] },
  { b: 300, kind: "close", note: "Host close-up: GAP FOUR: THE SHIPS", heading: "GAP FOUR: THE SHIPS", mood: "grumpy" },
  { b: 301, kind: "draw", note: "The Russian line: about 9 knots, fouled hulls, coal on deck, belt sunk low, paint + wood + coal dust", draw: ruLine, sfx: [[0.3, "pin"]] },
  { b: 303, kind: "draw", note: "The Japanese line: about 15 knots, fresh from the dockyard, radio, rangefinders, high explosive", draw: jpLine, sfx: [[0.1, "horn"]] },
  { b: 304, kind: "close", note: "Host close-up: TOGO CHOOSES WHERE AND WHEN", heading: "TOGO CHOOSES WHERE AND WHEN", mood: "surprised" },
  { b: 305, kind: "draw", note: "Politovsky's last letter: “There are twelve hundred miles left to Vladivostok.”", draw: (c: Ctx) => <Letter c={c} chip="THE SOUTH CHINA SEA" size={54} mood="calm" lines={["“There are", "twelve hundred miles", "left to Vladivostok.”"]} at={[wf(306, "There"), wf(306, "twelve"), wf(306, "left")]} /> },
  {
    b: 307, kind: "map", map: "vo", note: "Map: the last 1,200 miles to Vladivostok, “six or seven days”; host",
    c0: [126, 34], z0: 3.6, c1: [127, 35], z1: 3.8, host: "l", mood: "smug", date: "May 1905",
    layers: [{ route: [...track("north").slice(4), [131.4, 38.8], [131.9, 43.0]], color: P.gold, at: 0.02, dur: 2.6 }, { pin: PL.vladivostok, title: "VLADIVOSTOK", sub: "“in six or seven days”", t: wf(307, "six") - 0.3, dy: 0 }],
  },
];
