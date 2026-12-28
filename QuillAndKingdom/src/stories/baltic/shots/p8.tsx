// Part 8 (17:30–20:00) = the cut cable at Tangier, coaling in the tropics, the heat, the overload and what it did to the
// armour belt (b182–b203).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, track } from "../kit";
import { Bridge, Cabin, Chip, CoalHeap, Deck, F, HullSection, INK, Island, Letter, Merchant, Narrator, Rail, Sea, SeaFront, SeaSky, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { BoilerRoom } from "../sets3";
import { Anchor, CoalNet, Thermo, UnderSea } from "../sets4";

const cable = (c: Ctx) => {
  const cut = wf(183, "cut") - 0.1;
  const x = lerp(1560, 760, Math.min(1, Math.max(0, (c.abs - c.from) / (cut - c.from))));
  const after = Math.max(0, c.abs - cut);
  const ax = x - Math.min(80, after * 40);
  const drop = Math.min(150, after * 170);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 700]} over={<>
      <Chip text="TANGIER · NOVEMBER 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tags c={c} t={[[1230, 215, "TELEGRAPH CABLE TO EUROPE", wf(183, "telegraph"), 32], [1330, 1010, "TANGIER CUT OFF FOR DAYS", wf(183, "leaving"), 34]]} />
    </>}>
      <SeaSky mood="day" hy={400} />
      <UnderSea y={400} bed={940} sec={c.sec} />
      <Warship x={ax - 250} y={404} s={0.6} facing={-1} kind="oldbb" sec={c.sec} />
      <path d={`M ${ax - 60} 390 Q ${ax + 60} 560 ${ax} 716`} fill="none" stroke={INK} strokeWidth={9} strokeDasharray="16 7" />
      <path d={after > 0 ? `M -60 900 Q 300 890 560 ${890} Q 660 ${840 + drop * 0.4} 700 ${800 + drop}` : `M -60 900 Q 400 880 760 868 T 1980 900`} fill="none" stroke={INK} strokeWidth={24} strokeLinecap="round" />
      <path d={after > 0 ? `M -60 900 Q 300 890 560 ${890} Q 660 ${840 + drop * 0.4} 700 ${800 + drop}` : `M -60 900 Q 400 880 760 868 T 1980 900`} fill="none" stroke="#c98a3a" strokeWidth={13} strokeLinecap="round" />
      {after > 0 && <g fill="none" strokeLinecap="round"><path d={`M 1980 900 Q 1300 880 980 890 Q 880 ${850 + drop * 0.4} 830 ${810 + drop}`} stroke={INK} strokeWidth={24} /><path d={`M 1980 900 Q 1300 880 980 890 Q 880 ${850 + drop * 0.4} 830 ${810 + drop}`} stroke="#c98a3a" strokeWidth={13} /></g>}
      {after > 0 && after < 1.2 && [0, 1, 2, 3, 4].map((i) => <path key={i} d="M 0 -14 L 5 -4 L 16 0 L 5 4 L 0 14 L -5 4 L -16 0 L -5 -4 Z" fill="#ffe27a" stroke={INK} strokeWidth={2} transform={`translate(${765 + Math.cos(i * 1.3) * after * 120} ${860 + Math.sin(i * 1.3) * after * 110}) scale(${1.5 - after})`} />)}
      <Anchor x={ax} y={730} s={1} rot={14 + 4 * Math.sin(c.sec * 3)} />
    </Stage>
  );
};
const south = (c: Ctx) => (
  <Sea c={c} mood="tropic" hy={560} y0={890} z1={1.05} over={<Tag x={960} y={130} text="COALING BECAME THE VOYAGE" o={ramp(c.abs, wf(184, "coaling") - 0.2)} size={40} />}>
    {[200, 700, 1200, 1650].map((x, i) => <Warship key={x} x={x + c.sec * 10} y={600 + (i % 2) * 14} s={0.3} kind={i === 2 ? "oslyabya" : "borodino"} sec={c.sec + i} />)}
    <Merchant x={1400 + c.sec * 12} y={740} s={0.5} kind="collier" flag="de" sec={c.sec} />
    <Warship x={620 + c.sec * 16} y={860} s={0.95} kind="borodino" sec={c.sec} />
  </Sea>
);
// ---------------------------------------------------------------- b186–b187: sacks, nets, deck, below
const inHold = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 839]} over={<Tags c={c} t={[[540, 120, "NO DOCKSIDE CRANES", wf(186, "no") + 0.1, 34], [1350, 120, "SHOVELLED BY HAND INTO SACKS", wf(187, "shovelled"), 34]]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3f3c" />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={i * 190 - 30} y={-60} width={26} height={900} fill="#5f524d" stroke={INK} strokeWidth={5} />)}
    <rect x={600} y={-60} width={720} height={120} fill="#bfe6ff" stroke={INK} strokeWidth={8} />
    <path d="M 640 60 L 380 1140 L 1540 1140 L 1280 60 Z" fill="#fff2c0" opacity={0.12} />
    <CoalHeap x={330} y={960} w={900} /><CoalHeap x={1600} y={960} w={840} />
    <rect x={-60} y={940} width={2040} height={260} fill="#2a2528" stroke={INK} strokeWidth={6} />
    <F k="stoker" x={560} y={1050} s={1} holdL="none" holdR="shovel" rightArm={osc(c.sec, 1, 40, 105)} leftArm={40} lean={osc(c.sec, 1, 14, -6)} />
    <F k="stoker" x={830} y={1055} s={1} facing={-1} holdR="none" holdL="sack" leftArm={osc(c.sec, 2, 60, 80)} mood="worried" />
    <F k="stoker" x={1130} y={1050} s={1} holdL="none" holdR="shovel" rightArm={osc(c.sec + 0.5, 1, 40, 105)} leftArm={40} lean={osc(c.sec + 0.5, 1, 14, -6)} />
    <F k="stoker" x={1420} y={1055} s={1} holdR="none" walk={c.sec * 4} mood="angry" />
  </Stage>
);
const nets = (c: Ctx) => {
  const u = (c.sec * 0.36) % 1, k = Math.min(1, u * 1.5);
  const nx = lerp(1450, 640, k * k * (3 - 2 * k)), ny = 420 - 120 * Math.sin(k * Math.PI);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 680]} over={<Tags c={c} t={[[520, 120, "SWUNG ACROSS IN NETS", wf(187, "swung"), 34], [1330, 120, "DUMPED ON DECK", wf(187, "dumped"), 34]]} />}>
      <SeaSky mood="tropic" hy={600} />
      <Island x={420} y={606} s={0.6} sec={c.sec} />
      <Merchant x={1560} y={860} s={1.05} facing={-1} kind="collier" flag="de" sec={c.sec} />
      <SeaFront mood="tropic" y0={870} sec={c.sec} rows={3} />
      <path d={`M 1560 600 L ${nx} 60`} stroke={INK} strokeWidth={16} /><path d={`M 1560 600 L ${nx} 60`} stroke="#c9a86a" strokeWidth={8} />
      <path d="M -60 900 L 1180 900 L 1100 1200 L -60 1200 Z" fill="#26262c" stroke={INK} strokeWidth={7} /><rect x={-60} y={876} width={1250} height={34} fill="#c99a5e" stroke={INK} strokeWidth={6} />
      <CoalHeap x={720} y={900} w={300 + 60 * c.t} />
      <CoalNet x={nx} y={ny} s={0.9} sec={c.sec} />
      <F k="stoker" x={300} y={900} s={0.8} holdL="none" holdR="shovel" rightArm={osc(c.sec, 0.9, 40, 105)} leftArm={40} />
      <F k="stoker" x={1010} y={900} s={0.8} facing={-1} holdL="none" holdR="none" rightArm={osc(c.sec, 1.4, 130, 160)} leftArm={130} mood="surprised" />
    </Stage>
  );
};
const below = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tags c={c} t={[[640, 120, "CARRIED BELOW", wf(187, "carried"), 34], [1290, 120, "EVERY DOOR AND PORTHOLE SHUT", wf(187, "shut") - 0.4, 34]]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#8a7a6a" />
    {[260, 760, 1260, 1760].map((x) => <g key={x} stroke={INK} strokeWidth={6}><circle cx={x} cy={400} r={96} fill="#d8ad48" /><circle cx={x} cy={400} r={74} fill="#3a3436" /><path d={`M ${x - 60} 344 L ${x + 60} 456 M ${x + 60} 344 L ${x - 60} 456`} stroke="#6a5f5a" strokeWidth={12} /></g>)}
    <rect x={-60} y={150} width={2040} height={40} fill="#6a6e78" stroke={INK} strokeWidth={5} />
    <rect x={-60} y={900} width={2040} height={300} fill="#5f4a38" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => <F key={i} k="stoker" x={((i * 440 + c.sec * 90) % 2200) - 120} y={1045} s={0.98} holdR="none" walk={c.sec * 5 + i} lean={12} mood={i % 2 ? "worried" : "angry"} />)}
    {Array.from({ length: 34 }, (_, i) => <circle key={i} cx={(i * 171 + c.sec * 24) % 1960} cy={260 + ((i * 97 + c.sec * 14) % 620)} r={5 + (i % 5) * 3} fill="#1e1a1c" opacity={0.28} />)}
  </Stage>
);
const collapse = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<Tag x={960} y={130} text="MEN COLLAPSED ON WATCH" o={ramp(c.abs, wf(191, "collapsed") - 0.2)} size={38} />}>
    <SeaSky mood="tropic" hy={560} /><circle cx={1600} cy={200} r={90 + 4 * Math.sin(c.sec * 3)} fill="#ffe27a" stroke="#ffb84a" strokeWidth={14} />
    <SeaFront mood="tropic" y0={600} sec={c.sec} rows={4} />
    <Rail y={870} /><Deck y={870} />
    <g transform={`translate(${c.sec * 34} 0)`}>
      <F k="ruSailor" x={520} y={1045} s={1} holdR="none" walk={c.sec * 4} rightArm={74} leftArm={30} mood="worried" />
      <g transform="rotate(84 760 890)"><F k="gunner" x={760} y={1020} s={0.86} mood="worried" leftArm={10} rightArm={14} /></g>
      <F k="ruSailor" x={1000} y={1045} s={1} facing={-1} holdR="none" walk={c.sec * 4 + 1} rightArm={74} leftArm={30} mood="worried" />
    </g>
    <F k="politovsky" x={1560} y={1045} s={1} facing={-1} mood="surprised" rightArm={osc(c.sec, 1, 110, 140)} />
  </Stage>
);
const thermo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 750]} over={<Tag x={560} y={130} text="TOP OF THE ENGINE ROOM" o={ramp(c.abs, wf(192, "top") - 0.2)} size={34} />}>
    <BoilerRoom sec={c.sec} heat={2} />
    <F k="politovsky" x={620} y={1050} s={1.12} mood="surprised" rightArm={osc(c.sec, 1.6, 84, 96)} leftArm={osc(c.sec, 0.9, 120, 150)} />
    <Thermo x={1180} y={640} s={1.5} k={ramp(c.abs, wf(192, "thermometer") - 0.4, 2)} text={c.abs > wf(192, "hundred") - 0.4 ? "~170 °F" : undefined} />
  </Stage>
);
const deckSleep = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 740]} over={<Tag x={960} y={130} text="TOO HOT TO SLEEP BELOW" o={ramp(c.abs, wf(193, "slept") - 0.2)} size={36} />}>
    <SeaSky mood="night" hy={560} sec={c.sec} /><circle cx={1560} cy={220} r={70} fill="#fdf6e2" stroke={INK} strokeWidth={5} />
    <SeaFront mood="night" y0={600} sec={c.sec} rows={4} />
    <Rail y={860} /><Deck y={860} c="#8a6a44" />
    {[330, 1000, 1640].map((x, i) => <g key={x} transform={`translate(${x} 980)`}><rect x={-190} y={-8} width={380} height={34} rx={14} fill="#c9b79a" stroke={INK} strokeWidth={5} /><g transform={`rotate(-86) translate(0 ${140 + 2 * Math.sin(c.sec * 2 + i)})`}><F k="gunner" x={26} y={0} s={0.72} mood="calm" leftArm={12} rightArm={12} /></g></g>)}
    <F k="ruSailor" x={680} y={1050} s={0.95} holdR="none" rightArm={osc(c.sec, 1.6, 120, 150)} mood="happy" />
    <g transform="translate(790 900)"><rect x={-40} y={-20} width={90} height={110} rx={10} fill="#a8733f" stroke={INK} strokeWidth={5} /><path d="M -40 14 L 50 14 M -40 60 L 50 60" stroke={INK} strokeWidth={5} /></g>
  </Stage>
);
const moreCoal = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 943]} over={<Tags c={c} t={[[960, 130, "TAKE ALL YOU CAN CARRY", wf(194, "take"), 40], [960, 215, "FAR MORE THAN THE BUNKERS HOLD", wf(194, "far"), 32]]} />}>
    <SeaSky mood="tropic" hy={620} /><Merchant x={1500} y={650} s={0.45} facing={-1} kind="collier" flag="de" sec={c.sec} /><SeaFront mood="tropic" y0={660} sec={c.sec} rows={3} />
    <Bridge night={false} />
    <CoalHeap x={300} y={1000} w={lerp(300, 620, c.t)} /><CoalHeap x={1660} y={1000} w={lerp(260, 560, c.t)} />
    <F k="rozh" x={930} y={1058} s={1.1} mood="angry" rightArm={osc(c.sec, 1.2, 70, 140)} leftArm={20} />
    <F k="stoker" x={620} y={1062} s={0.95} holdR="none" walk={c.sec * 3} mood="worried" /><F k="stoker" x={1240} y={1062} s={0.95} facing={-1} holdL="none" holdR="shovel" rightArm={osc(c.sec, 1, 40, 100)} leftArm={40} />
  </Stage>
);
const everywhere = (c: Ctx) => {
  const k = (w: string, i = 0) => ramp(c.abs, wf(195, w, i) - 0.3);
  const cell = (x: number, y: number, t: string, o: number, body: React.ReactNode) => (
    <g key={t}><clipPath id={`ev${x}${y}`}><rect x={x} y={y} width={890} height={470} rx={14} /></clipPath><g clipPath={`url(#ev${x}${y})`}><g transform={`translate(${x} ${y})`}>{body}</g><rect x={x} y={y} width={890} height={470} fill="#0a1020" opacity={0.6 * (1 - o)} /></g><rect x={x} y={y} width={890} height={470} rx={14} fill="none" stroke={P.gold} strokeWidth={7} /><Tag x={x + 445} y={y + 52} text={t} o={o} size={30} /></g>
  );
  return (
    <Stage c={c} z0={1} z1={1.02}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#10203a" />
      {cell(50, 40, "PASSAGEWAYS", k("passageways"), <><rect width={890} height={470} fill="#a8a294" /><path d="M 0 0 L 300 130 L 300 340 L 0 470 M 890 0 L 590 130 L 590 340 L 890 470 M 300 130 L 590 130 M 300 340 L 590 340" fill="none" stroke={INK} strokeWidth={6} /><CoalHeap x={230} y={460} w={420} /><CoalHeap x={690} y={460} w={360} /></>)}
      {cell(980, 40, "MESS DECKS", k("mess"), <><rect width={890} height={470} fill="#c9b79a" /><rect y={400} width={890} height={80} fill="#7a5a3a" stroke={INK} strokeWidth={5} /><path d="M 220 260 L 680 260 L 700 290 L 200 290 Z M 250 290 L 250 420 M 650 290 L 650 420" fill="#a8733f" stroke={INK} strokeWidth={6} /><CoalHeap x={450} y={262} w={300} /><CoalHeap x={130} y={440} w={260} /><CoalHeap x={780} y={440} w={260} /></>)}
      {cell(50, 560, "CABINS", k("cabins"), <><g transform="scale(0.46) translate(0 -40)"><Cabin sec={c.sec} /></g><CoalHeap x={250} y={450} w={430} /><CoalHeap x={700} y={330} w={200} /></>)}
      {cell(980, 560, "THE OPEN DECK", k("open"), <><g transform="scale(0.47)"><SeaSky mood="tropic" hy={520} /><Rail y={760} /><Deck y={760} /></g><CoalHeap x={280} y={440} w={460} /><CoalHeap x={690} y={440} w={330} /></>)}
    </Stage>
  );
};
// ---------------------------------------------------------------- b198–b203: the belt, going under
const belt = (c: Ctx, sink0: number, sink1: number, tags: React.ReactNode, warn = false) => {
  const k = lerp(sink0, sink1, c.t * c.t * (3 - 2 * c.t));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>{tags}</>}>
      <SeaSky mood="day" hy={760} />
      <Warship x={960} y={740} s={1.55} kind="borodino" belt sink={k * 58} sec={0} smoke={0.7} />
      <rect x={-60} y={750} width={2040} height={450} fill="#2f7fc1" />
      <g opacity={0.45}><rect x={960 - 0.42 * 880 * 1.55} y={740 - 34 * 1.55 + k * 58 * 1.55} width={0.84 * 880 * 1.55} height={58 * 1.55} fill={warn ? P.crimson : "#dfe6ec"} stroke={INK} strokeWidth={5} strokeDasharray="16 10" clipPath="url(#bfUnder)" /></g>
      <clipPath id="bfUnder"><rect x={-60} y={752} width={2040} height={400} /></clipPath>
      <path d={`M -60 750 ${Array.from({ length: 15 }, (_, i) => `q 35 ${-9 * Math.sin(c.sec * 2 + i)} 70 0 t 70 0`).join(" ")}`} fill="none" stroke="#dff0fa" strokeWidth={8} />
    </Stage>
  );
};
const topple = (c: Ctx) => {
  const load = ramp(c.abs, c.from, 2), roll = ramp(c.abs, wf(203, "topheavy") - 0.6, 3.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 640]} over={<>
      <Tags c={c} t={[[1540, 260, "WEIGHT UP HIGH", wf(202, "high"), 32], [1540, 345, "CENTRE OF GRAVITY UP", wf(202, "centre"), 32], [1540, 430, "WATER ON THE UPPER DECKS…", wf(203, "water"), 32], [1540, 515, "…AND SHE ROLLS OVER", wf(203, "roll"), 32]]} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <SeaSky mood="day" hy={680} />
      <rect x={-60} y={680} width={2040} height={520} fill="#2f7fc1" />
      <HullSection x={700} y={680} s={1.15} load={load} flood={roll * 2.2 + 0.05 * Math.sin(c.sec * 2)} sec={c.sec} water={false} />
      <rect x={-60} y={680} width={2040} height={520} fill="#2f7fc1" opacity={0.5} />
      <path d={`M -60 680 ${Array.from({ length: 15 }, (_, i) => `q 35 ${-9 * Math.sin(c.sec * 2 + i)} 70 0 t 70 0`).join(" ")}`} fill="none" stroke="#dff0fa" strokeWidth={8} />
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 183, kind: "draw", note: "Under water at Tangier: a dragged anchor catches the telegraph cable and snaps it; TANGIER CUT OFF FOR DAYS", draw: cable, sfx: [[0.6, "pin"]] },
  { b: 184, kind: "draw", note: "The main fleet steams into the tropics; COALING BECAME THE VOYAGE", draw: south, sfx: [[0.05, "sea"]] },
  {
    b: 185, kind: "map", map: "vo", note: "Map of Africa's west coast: coaling stops Dakar, Gabon, Angola, Lüderitz Bay light up; host",
    c0: [2, -4], z0: 2.1, c1: [4, -6], z1: 2.2, host: "l", mood: "smug", date: "Nov – Dec 1904",
    layers: [
      { route: track("dakar", "luderitz"), color: P.gold, at: 0.02, dur: 5.5 },
      { city: PL.dakar, label: "Dakar (French)", dx: 20, dy: -14, t: wf(185, "Dakar") - 0.1 }, { city: PL.gabon, label: "Gabon", dx: 20, dy: 10, t: wf(185, "Gabon") - 0.1 },
      { city: PL.angola, label: "Angola (Portuguese)", dx: 20, dy: 10, t: wf(185, "Portuguese") - 0.1 }, { city: PL.luderitz, label: "Lüderitz Bay (German)", dx: 20, dy: 10, t: wf(185, "Lüderitz") - 0.1 },
    ],
  },
  { b: 186, kind: "draw", note: "In a collier's hold: men shovel coal into sacks by hand; NO DOCKSIDE CRANES", draw: inHold, sfx: [[0.3, "coal"], [0.7, "coal"]] },
  { b: 187, at: wf(187, "swung") - 0.4, kind: "draw", note: "Nets of sacks swing across from the German collier and land on deck", draw: nets, sfx: [[0.5, "coal"]] },
  { b: 187, at: wf(187, "carried") - 0.4, kind: "draw", note: "Below decks: a line of men carries sacks past shut portholes, dust in the air", draw: below },
  { b: 188, kind: "draw", note: "“Everything is black with coal-dust. Faces are black as soot, and only teeth gleam white.”", draw: (c: Ctx) => <Letter c={c} size={44} mood="worried" lines={["“Everything is black", "with coal-dust. …", "Faces are black as soot,", "and only teeth gleam white.”"]} at={[wf(188, "Everything"), wf(188, "with"), wf(189, "Faces"), wf(189, "only")]} /> },
  { b: 189, at: wf(189, "Coal") - 0.3, kind: "card", note: "Host card: COAL DUST GOT INTO — lungs, eyes, food, gun mechanisms", title: "COAL DUST GOT INTO…", host: "r", mood: "grumpy", body: { list: ["lungs", "eyes", "food", "gun mechanisms"] } },
  { b: 190, kind: "draw", note: "Before the equator Politovsky predicted it would “positively be hell.”", draw: (c: Ctx) => <Letter c={c} heat={1} size={58} mood="worried" chip="NEARING THE EQUATOR" lines={["it would “positively", "be hell.”"]} at={[wf(190, "positively") - 0.3, wf(190, "hell") - 0.2]} /> },
  { b: 191, kind: "draw", note: "Under a blazing sun two sailors carry a collapsed man along the deck", draw: collapse },
  { b: 192, kind: "draw", note: "Politovsky points at the thermometer above the boilers: about 170 °F", draw: thermo },
  { b: 193, kind: "draw", note: "Night: sailors asleep on deck, one drinks by the water barrel; TOO HOT TO SLEEP BELOW", draw: deckSleep },
  { b: 194, kind: "draw", note: "Rozhestvensky orders more coal as heaps grow round the bridge; TAKE ALL YOU CAN CARRY", draw: moreCoal, sfx: [[0.6, "coal"]] },
  { b: 195, kind: "draw", note: "Four panels: coal in passageways, mess decks, cabins and on the open deck", draw: everywhere, sfx: [[0.25, "coal"], [0.45, "coal"], [0.62, "coal"], [0.8, "coal"]] },
  { b: 196, kind: "draw", note: "“… among the coal, like the crew.”", draw: (c: Ctx) => <Letter c={c} chip="ABOARD BORODINO" size={50} lines={["officers asleep on deck", "“among the coal,", "like the crew.”"]} at={[wf(196, "officers"), wf(196, "among"), wf(196, "like")]} /> },
  { b: 196, at: wf(196, "new") - 0.5, kind: "card", note: "Host card: 2,200 tons of coal each, roughly double the normal load", title: "COAL IN EACH NEW BATTLESHIP", host: "r", mood: "surprised", body: { num: "2,200", caption: "tons, by one estimate: roughly double the normal load" } },
  { b: 197, kind: "close", note: "Host close-up: WHAT THAT DID TO THE SHIP", heading: "WHAT THAT DID TO THE SHIP", mood: "grumpy" },
  { b: 198, kind: "draw", note: "A Borodino with her steel belt drawn in at the waterline; 7½ INCHES OF HARDENED STEEL / BUT NARROW", draw: (c: Ctx) => belt(c, 0, 0, <Tags c={c} t={[[850, 90, "THE ARMOUR BELT", wf(198, "belt"), 40], [960, 940, "UP TO 7½ INCHES OF HARDENED STEEL", wf(198, "seven"), 34], [960, 1025, "BUT NARROW", wf(199, "narrow"), 34]]} />) },
  { b: 200, kind: "draw", note: "She settles, the belt slides under the sea and turns red; MOST OF THE BELT IS UNDER WATER", draw: (c: Ctx) => belt(c, 0, 1, <Tags c={c} t={[[850, 90, "LOWER AND LOWER", wf(200, "lower"), 38], [960, 960, "MOST OF THE BELT IS UNDER WATER", wf(200, "most"), 36], [960, 1040, "ABOVE IT: THINNER ARMOUR, BARE HULL", wf(201, "thinner"), 32]]} />, true) },
  { b: 202, kind: "draw", note: "Cross-section: weight up high, water on the decks, she rolls over; host", draw: topple },
];
