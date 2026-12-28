// Part 10 (22:30–25:00) = how a fleet decays at Hell-Ville: coal, weed, fever, monkeys, mutiny, bad shooting, Mukden;
// then the Indian Ocean, Nebogatov's "self-sinkers" and the speed they cost (b234–b259).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, track } from "../kit";
import { Chip, CoalHeap, Deck, F, INK, Island, Letter, Merchant, Narrator, Photo, Rail, Sea, SeaFront, SeaSky, Splash, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { Monkey, PalaceRoom } from "../sets2";
import { BigGun } from "../sets3";
import { CoalNet, Cross, DryDock, FoulHull, Hammock, Target, UnderSea } from "../sets4";
import { Mug, Parrot, Torpedo } from "../sets5";

// ---------------------------------------------------------------- b235–b239: coal, weed, no dock
const turnAway = (c: Ctx) => {
  const v = wf(236, "refused") - 0.3, away = Math.max(0, c.abs - v), f = away > 0 ? 1 : -1;
  return (
    <Sea c={c} mood="tropic" hy={560} y0={890} z1={1.04} behind={<Island x={420} y={566} s={0.8} sec={c.sec} />} over={<>
      <Tags c={c} t={[[960, 130, "COLLIERS WON'T GO FURTHER EAST", wf(236, "refused"), 36], [960, 215, "NEW DEALS NEEDED", wf(236, "deals") - 0.2, 32]]} />
      <Narrator c={c} mood="grumpy" side="l" />
    </>}>
      <Merchant x={1500 + (away > 0 ? away * 34 : -c.sec * 10)} y={650} s={0.4} facing={f} kind="collier" flag="de" sec={c.sec} />
      <Warship x={740} y={860} s={0.74} kind="borodino" sec={c.sec} smoke={0.12} />
      <Merchant x={1435 + (away > 0 ? away * 40 : -c.sec * 14)} y={850} s={0.7} facing={f} kind="collier" flag="de" sec={c.sec + 2} />
    </Sea>
  );
};
const weed = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[960, 420]} over={<Tags c={c} t={[[960, 940, "WEEKS IN WARM WATER", wf(238, "warm") - 0.4, 36], [960, 1025, "WEED + BARNACLES", wf(238, "weed"), 36]]} />}>
    <UnderSea y={-70} bed={1120} sec={c.sec} tropic />
    <FoulHull y={250} k={ramp(c.abs, wf(238, "Weeks"), 3.4)} sec={c.sec} />
  </Stage>
);
const noDock = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.04} focus={[860, 640]} over={<>
    <Tags c={c} t={[[860, 130, "ONLY A DRY DOCK CAN CLEAN THEM", wf(239, "dry"), 36], [860, 215, "“NONE AVAILABLE IN THIS PART OF THE WORLD”", wf(239, "none"), 32]]} />
    <Narrator c={c} mood="surprised" />
  </>}>
    <DryDock y={840} />
    <F k="politovsky" x={420} y={1050} s={1} holdR="papers" rightArm={osc(c.sec, 2, 50, 66)} nod={osc(c.sec, 1.6, 0, 8)} />
    <Cross x={860} y={700} r={150} o={ramp(c.abs, wf(239, "none") - 0.1)} />
  </Stage>
);
// ---------------------------------------------------------------- b240–b243: the men
const sickBay = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 795]} over={<Tag x={960} y={120} text="FEVER AND HEAT" o={ramp(c.abs, wf(240, "Fever") - 0.2)} size={38} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#d8cfb8" />
    {[200, 700, 1200, 1700].map((x) => <g key={x} stroke={INK} strokeWidth={6}><circle cx={x} cy={330} r={82} fill="#d8ad48" /><circle cx={x} cy={330} r={62} fill="#7cc6f4" /><path d={`M ${x - 61} 340 Q ${x} 326 ${x + 61} 340 A 62 62 0 0 1 ${x - 61} 340 Z`} fill="#1fb0b8" /></g>)}
    <rect x={-60} y={190} width={2040} height={34} fill="#6a6e78" stroke={INK} strokeWidth={5} />
    {[40, 540, 1040].map((x) => <rect key={x} x={x - 14} y={224} width={28} height={720} fill="#a8a294" stroke={INK} strokeWidth={5} />)}
    <rect x={-60} y={940} width={2040} height={260} fill="#a8733f" stroke={INK} strokeWidth={6} />
    {[[290, 640], [790, 660]].map(([x, y], i) => (
      <Hammock key={x} x={x} y={y} w={470} sec={c.sec + i}><g transform="rotate(-84) translate(0 130)"><F k="gunner" x={0} y={0} s={0.72} hat="none" mood="worried" leftArm={12} rightArm={12} nod={osc(c.sec + i, 1.4, -5, 5)} /></g></Hammock>
    ))}
    <F k="ruSailor" x={1230} y={1055} s={1} facing={-1} holdR="none" rightArm={osc(c.sec, 1.6, 78, 96)} mood="worried" /><Mug x={1092} y={820} s={1.1} />
    <F k="politovsky" x={1600} y={1055} s={1} facing={-1} holdR="papers" nod={osc(c.sec, 2, 0, 9)} />
  </Stage>
);
const ashore = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Tags c={c} t={[[560, 130, "ASHORE: DRINK…", wf(241, "drank"), 36], [1380, 130, "…AND FIGHTS", wf(241, "fought"), 36]]} />}>
    <SeaSky mood="tropic" hy={600} /><Warship x={420} y={640} s={0.3} sec={c.sec} smoke={0.1} /><SeaFront mood="tropic" y0={650} sec={c.sec} rows={3} />
    <Island x={1320} y={760} s={1.25} town sec={c.sec} />
    <path d="M -60 800 Q 500 740 1100 772 T 1980 760 L 1980 1200 L -60 1200 Z" fill="#ecd9a4" stroke={INK} strokeWidth={6} />
    <F k="ruSailor" x={300} y={1040} s={1} holdR="none" mood="happy" rightArm={osc(c.sec, 1.3, 100, 145)} lean={osc(c.sec, 2, -7, 7)} />
    <F k="gunner" x={680} y={1050} s={1} facing={-1} mood="happy" rightArm={osc(c.sec + 0.5, 1.3, 100, 145)} leftArm={20} lean={osc(c.sec, 2.2, 7, -7)} />
    <g><rect x={440} y={940} width={110} height={98} rx={10} fill="#a8733f" stroke={INK} strokeWidth={6} /><Mug x={476} y={940} /><Mug x={524} y={940} /></g>
    <F k="gunner" x={1200} y={1045} s={1} mood="angry" rightArm={osc(c.sec, 0.5, 60, 98)} leftArm={70} lean={12} />
    <F k="ruSailor" x={1550} y={1045} s={1} facing={-1} holdR="none" mood="angry" rightArm={osc(c.sec + 0.25, 0.5, 60, 98)} leftArm={70} lean={12} />
  </Stage>
);
const zoo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<Tag x={960} y={130} text="MONKEYS AND BIRDS ABOARD" o={ramp(c.abs, wf(242, "monkeys") - 0.2)} size={38} />}>
    <SeaSky mood="tropic" hy={580} /><Island x={1500} y={586} s={0.6} sec={c.sec} /><SeaFront mood="tropic" y0={620} sec={c.sec} rows={3} />
    <Rail y={870} /><Deck y={870} />
    <Parrot x={300} y={778} s={1} sec={c.sec} /><Parrot x={1700} y={778} s={1} sec={c.sec + 1} c="#dc3b33" />
    <F k="ruSailor" x={560} y={1050} s={1.02} holdR="none" mood="happy" rightArm={osc(c.sec, 1.2, 80, 110)} />
    <Monkey x={880} y={1040} s={1.1} sec={c.sec} hat />
    <F k="gunner" x={1200} y={1050} s={1.02} facing={-1} mood="happy" hat="none" rightArm={osc(c.sec, 0.8, 90, 140)} leftArm={30} />
    <Monkey x={1500} y={1040} s={0.9} sec={c.sec + 0.6} />
  </Stage>
);
const mutiny = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<Tags c={c} t={[[960, 130, "DISCIPLINE CRACKS", wf(243, "cracked") - 0.2, 38], [960, 215, "AT LEAST ONE MUTINY PUT DOWN", wf(243, "mutiny"), 32]]} />}>
    <SeaSky mood="battle" hy={580} /><SeaFront mood="battle" y0={620} sec={c.sec} rows={3} />
    <Rail y={870} /><Deck y={870} />
    {[220, 440, 660].map((x, i) => <F key={x} k={i === 1 ? "mutineer" : "gunner"} x={x} y={1045 + (i % 2) * 12} s={0.98} holdR="none" mood="angry" rightArm={osc(c.sec + i * 0.2, 0.7, 110, 165)} leftArm={osc(c.sec + i * 0.3, 0.8, 100, 150)} />)}
    <F k="rozh" x={1080} y={1050} s={1.12} facing={-1} mood="angry" rightArm={osc(c.sec, 1, 78, 100)} leftArm={20} />
    {[1370, 1610].map((x, i) => <F key={x} k="ruSailor" x={x} y={1045 + i * 10} s={0.98} facing={-1} holdR="rifle" rightArm={84} mood="stern" walk={Math.min(c.sec, 1.4) * 5 + i} />)}
  </Stage>
);
// ---------------------------------------------------------------- b244–b246: the shooting
const gunnery = (c: Ctx) => {
  const u = (c.sec % 2.1) / 2.1, fire = Math.max(0, 1 - u * 5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 690]} over={<Tag x={960} y={130} text="PRACTICE SHOOTS: VERY FEW" o={ramp(c.abs, wf(245, "very") - 0.2)} size={36} />}>
      <SeaSky mood="tropic" hy={560} /><Target x={1640} y={640} s={0.45} sec={c.sec} />
      <Splash x={1200} y={680} t={(c.sec % 2.1) - 0.5} s={0.5} /><SeaFront mood="tropic" y0={700} sec={c.sec} rows={2} />
      <Rail y={880} /><Deck y={880} />
      <BigGun x={640} y={960} s={0.95} up={32} fire={fire} />
      <F k="gunner" x={180} y={1050} s={0.95} mood="worried" rightArm={150} leftArm={150} />
      <F k="ruSailor" x={1130} y={1050} s={0.95} holdR="shell" rightArm={osc(c.sec, 1.4, 58, 84)} walk={c.sec * 3} facing={-1} />
      <F k="politovsky" x={1480} y={1050} s={0.95} holdR="none" glass="eyes" mood="worried" />
    </Stage>
  );
};
const misses = (c: Ctx) => {
  const tp = Math.max(0, c.abs - wf(246, "torpedoes") + 0.3);
  return (
    <Sea c={c} mood="tropic" hy={540} y0={1010} z1={1.05} focus={[1200, 700]} over={<Tags c={c} t={[[1320, 130, "SHELLS: FAR FROM THE TARGET", wf(246, "far") - 0.2, 32], [1320, 215, "TORPEDOES: OFF COURSE", wf(246, "torpedoes"), 32]]} />}>
      <Target x={1480} y={760} s={0.9} sec={c.sec} />
      {[[1140, 640, 0], [1760, 660, 0.7], [1040, 900, 1.2], [1700, 940, 0.4]].map(([x, y, p]) => <Splash key={x} x={x} y={y} t={(c.sec * 0.9 + p) % 2.6} s={0.62} />)}
      <Warship x={480} y={780} s={0.68} kind="oslyabya" sec={c.sec} fire={Math.max(0, 1 - ((c.sec * 0.9) % 1) * 4)} />
      {tp > 0 && <g transform={`translate(${640 + tp * 230} ${880 + tp * tp * 26})`}><Torpedo x={0} y={0} a={Math.min(26, tp * 13)} s={0.8} sec={c.sec} /></g>}
    </Sea>
  );
};
// ---------------------------------------------------------------- b249–b252
const mukdenPhoto = (c: Ctx) => (
  <Photo c={c} img="mukden.jpg" cap="THE RUSSIAN RETREAT AFTER MUKDEN" sub="P. F. Collier & Son · public domain" w={1160} h={740} x={760} zoom={1.1} mood="grumpy" />
);
const lastCard = (c: Ctx) => {
  const k = ramp(c.sec, 0.2, 0.9);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 600]} over={<Tag x={960} y={130} text="THE TSAR'S LAST REAL CARD" o={ramp(c.abs, wf(251, "last") - 0.2)} size={38} />}>
      <PalaceRoom sec={c.sec} />
      <F k="nicholas" x={640} y={960} s={1.15} holdR="none" rightArm={lerp(30, 82, k)} mood="worried" />
      <path d="M 340 890 L 1560 890 L 1610 1140 L 290 1140 Z" fill="#2f7a4a" stroke={INK} strokeWidth={6} /><rect x={310} y={866} width={1280} height={34} rx={10} fill="#a8733f" stroke={INK} strokeWidth={6} />
      <g transform={`translate(${lerp(1010, 1000, k)} ${lerp(900, 640, k)}) rotate(${lerp(-24, 5, k)})`}>
        <rect x={-190} y={-210} width={380} height={420} rx={24} fill="#fbfaf6" stroke={INK} strokeWidth={7} /><rect x={-166} y={-186} width={332} height={372} rx={14} fill="#cfeaf8" stroke={P.gold} strokeWidth={6} />
        <Warship x={0} y={70} s={0.32} kind="borodino" sec={c.sec} smoke={0.5} /><rect x={-163} y={76} width={326} height={107} fill="#2f7fc1" />
      </g>
    </Stage>
  );
};
const seaCoal = (c: Ctx) => {
  const u = (c.sec * 0.4) % 1, k = Math.min(1, u * 1.4), nx = lerp(1300, 760, k * k * (3 - 2 * k));
  return (
    <Sea c={c} mood="day" hy={560} y0={905} z1={1.05} over={<><Chip text="THE INDIAN OCEAN · MARCH 1905" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={215} text="COALING ON THE OPEN SEA" o={ramp(c.abs, wf(252, "coaling") - 0.2)} size={36} /></>}>
      {[240, 900, 1640].map((x, i) => <Warship key={x} x={x + c.sec * 8} y={606 + (i % 2) * 16} s={0.28} kind={i === 1 ? "aurora" : "borodino"} sec={c.sec + i} />)}
      <Merchant x={1400 + 6 * Math.sin(c.sec)} y={868} s={0.95} facing={-1} kind="collier" flag="de" sec={c.sec} />
      <path d={`M 1290 640 L ${nx} 330`} stroke={INK} strokeWidth={13} strokeLinecap="round" /><path d={`M 1290 640 L ${nx} 330`} stroke="#c9a86a" strokeWidth={6} strokeLinecap="round" />
      <g clipPath="url(#p10net)"><CoalNet x={nx} y={500 - 60 * Math.sin(k * Math.PI)} s={0.62} sec={c.sec} /></g><clipPath id="p10net"><rect x={0} y={330} width={1920} height={700} /></clipPath>
      <Warship x={570 + 6 * Math.sin(c.sec + 1)} y={880} s={0.92} kind="borodino" sec={c.sec} />
      <CoalHeap x={560} y={806} w={120} />
    </Sea>
  );
};
// ---------------------------------------------------------------- b254–b258: Nebogatov and the self-sinkers
const nebo = (c: Ctx) => (
  <Photo c={c} img="nebogatov.jpg" cap="REAR ADMIRAL NIKOLAI NEBOGATOV" sub="public domain" w={600} h={840} x={620} focus={[0.5, 0.3]} mood="smug"><Tags c={c} t={[[1330, 260, "9 MAY 1905", wf(254, "May"), 36], [1330, 350, "THE THIRD PACIFIC SQUADRON", wf(254, "Third"), 30]]} /></Photo>
);
const sinkers = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<Tag x={960} y={130} text="“THE SELF-SINKERS”" o={ramp(c.abs, wf(255, "selfsinkers") - 0.3)} size={46} />}>
    <SeaSky mood="tropic" hy={560} /><Island x={300} y={566} s={0.7} sec={c.sec} />
    <Warship x={860} y={690} s={0.52} kind="oldbb" sec={c.sec} /><Warship x={1480} y={680} s={0.5} kind="coastal" sec={c.sec + 1} />
    <SeaFront mood="tropic" y0={720} sec={c.sec} rows={2} /><Rail y={880} /><Deck y={880} />
    <F k="priboy" x={400} y={1050} s={1} holdR="none" mood="happy" rightArm={osc(c.sec, 1.1, 90, 112)} leftArm={20} />
    <F k="gunner" x={760} y={1050} s={1} mood="happy" rightArm={osc(c.sec, 0.9, 95, 120)} leftArm={20} lean={osc(c.sec, 0.8, 0, 9)} />
    <F k="ruSailor" x={1400} y={1050} s={1} facing={-1} holdR="none" mood="happy" rightArm={40} leftArm={40} nod={osc(c.sec, 0.5, 0, 12)} />
  </Stage>
);
const oldShips = (c: Ctx) => {
  const a = [wf(256, "Imperator") - 0.5, wf(257, "old") - 0.4, wf(257, "three") - 0.3], v = (i: number) => ramp(c.abs, a[i], 0.7);
  const lane = (i: number) => (1 - v(i)) * -900;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tags c={c} t={[[480, 570, "IMPERATOR NIKOLAI I", a[0] + 0.4, 30], [1430, 570, "VLADIMIR MONOMAKH", a[1] + 0.4, 30], [960, 960, "3 COASTAL DEFENCE SHIPS", a[2] + 0.4, 34], [960, 1040, "BUILT FOR BALTIC HARBOURS", wf(257, "Baltic"), 30]]} />}>
      <SeaSky mood="day" hy={250} />
      {[330, 560, 700, 960].map((y) => <path key={y} d={`M -60 ${y} ${Array.from({ length: 15 }, (_, i) => `q 35 ${-10 * Math.sin(c.sec * 2 + y + i)} 70 0 t 70 0`).join(" ")}`} fill="none" stroke="#9fd0f2" strokeWidth={5} opacity={0.6} />)}
      <Warship x={480 + lane(0)} y={490} s={0.8} kind="oldbb" sec={c.sec} />
      <Warship x={1430 + lane(1) * 1.9} y={490} s={0.78} kind="aurora" sec={c.sec + 1} />
      {[360, 980, 1600].map((x, i) => <Warship key={x} x={x + lane(2) * 2} y={870} s={0.72} kind="coastal" sec={c.sec + i} />)}
    </Stage>
  );
};
const slowest = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={860} z1={1.05} over={<><Tag x={960} y={130} text="AS FAST AS THE SLOWEST SHIP" o={ramp(c.abs, wf(258, "slowest") - 0.4)} size={40} /></>}>
    <Warship x={1520 + c.sec * 5} y={830} s={0.62} kind="borodino" sec={c.sec} smoke={1} />
    <Warship x={920 + c.sec * 5} y={830} s={0.62} kind="borodino" sec={c.sec + 1} smoke={1} />
    <Warship x={350 + c.sec * 5} y={830} s={0.58} kind="coastal" sec={c.sec + 2} smoke={0.4} />
    {[[1240, 1225], [556, 606]].map(([a, b], i) => <path key={a} d={`M ${a - 40 + c.sec * 5} 792 Q ${(a + b) / 2 + c.sec * 5} ${806 + 5 * Math.sin(c.sec * 8 + i)} ${b + 20 + c.sec * 5} 792`} fill="none" stroke="#e9dcb8" strokeWidth={8} />)}
  </Sea>
);

export const p10: Shot[] = [
  { b: 234, kind: "close", note: "Host close-up: HOW A FLEET DECAYS", heading: "HOW A FLEET DECAYS", mood: "grumpy" },
  { b: 235, kind: "draw", note: "At Hell-Ville the German colliers turn away from the waiting battleship; NEW DEALS NEEDED; host", draw: turnAway, sfx: [[0.55, "horn"]] },
  { b: 237, kind: "draw", note: "Under water: weed and barnacles grow over the hull; WEEKS IN WARM WATER", draw: weed },
  { b: 239, kind: "draw", note: "Politovsky: “steam considerably slower and require a greater expenditure of coal”", draw: (c: Ctx) => <Letter c={c} heat={1} size={50} lines={["“… steam considerably", "slower and require", "a greater expenditure", "of coal”"]} at={[wf(239, "steam"), wf(239, "slower"), wf(239, "greater"), wf(239, "of", 0) + 0]} /> },
  { b: 239, at: wf(239, "growth") - 0.4, kind: "draw", note: "An empty dry dock crossed out; “NONE AVAILABLE IN THIS PART OF THE WORLD”; host", draw: noDock },
  { b: 240, kind: "draw", note: "Sick bay: men with fever in hammocks, a sailor brings water; FEVER AND HEAT", draw: sickBay },
  { b: 241, kind: "draw", note: "“Heat, stuffiness, damp, dirt, everywhere beastliness, deadly gloom, uncertainty.”", draw: (c: Ctx) => <Letter c={c} heat={1.4} size={46} lines={["“Heat, stuffiness, damp, dirt, …", "everywhere beastliness,", "deadly gloom,", "uncertainty.”"]} at={[wf(241, "Heat"), wf(241, "everywhere"), wf(241, "deadly"), wf(241, "uncertainty")]} /> },
  { b: 241, at: wf(241, "Sailors") - 0.4, kind: "draw", note: "Ashore at Hell-Ville sailors drink and fight", draw: ashore },
  { b: 242, kind: "draw", note: "On deck a monkey has stolen a sailor's cap, parrots on the rail; MONKEYS AND BIRDS ABOARD", draw: zoo, sfx: [[0.4, "pin"]] },
  { b: 243, kind: "draw", note: "Rozhestvensky and armed sailors face down shouting mutineers; AT LEAST ONE MUTINY PUT DOWN", draw: mutiny },
  { b: 244, kind: "draw", note: "A twelve-inch gun fires at a distant target; PRACTICE SHOOTS: VERY FEW", draw: gunnery, sfx: [[0.02, "gun"], [0.32, "gun"], [0.64, "gun"]] },
  { b: 246, kind: "draw", note: "Shells splash far from the target, a torpedo curves away; OFF COURSE", draw: misses, sfx: [[0.1, "splash"], [0.55, "splash"]] },
  { b: 247, kind: "close", note: "Host close-up: LITTLE AMMUNITION, LITTLE PRACTICE", heading: "FEW SHELLS, LITTLE PRACTICE", mood: "grumpy" },
  {
    b: 248, kind: "terrain", map: "bf-east", note: "3D map: Mukden in Manchuria, February–March 1905; the Russians are driven north; host",
    cam: [{ at: 0, lon: 124.4, lat: 40.6, dist: 1100, pitch: 60 }, { at: 1, lon: 124.0, lat: 41.4, dist: 900, pitch: 58 }],
    date: "February – March 1905", host: "r", mood: "surprised",
    layers: [
      { city: PL.portarthur, text: "PORT ARTHUR", at: 0.02, out: 0.45 }, { city: PL.mukden, text: "MUKDEN", capital: true, dx: 20, t: wf(249, "Manchuria") - 0.1 },
      { route: [[122.6, 39.9], [122.9, 40.8], [123.3, 41.6]], color: P.crimson, t: wf(249, "Japanese") - 0.5, dur: 1.4 },
    ],
  },
  { b: 249, at: wf(249, "largest") - 0.5, kind: "draw", note: "Archive: the Russian army's retreat after Mukden (P. F. Collier & Son, public domain); host", draw: mukdenPhoto, sfx: [[0.02, "archive"]] },
  { b: 251, kind: "draw", note: "Nicholas II plays a card with a battleship on it; THE TSAR'S LAST REAL CARD", draw: lastCard, sfx: [[0.15, "card"]] },
  { b: 252, kind: "draw", note: "The Indian Ocean: coal swings from collier to battleship on the open sea; COALING ON THE OPEN SEA", draw: seaCoal, sfx: [[0.05, "sea"], [0.6, "coal"]] },
  {
    b: 253, kind: "map", map: "vo", note: "Map: across the Indian Ocean to Cam Ranh Bay; host",
    c0: [76, 2], z0: 1.9, c1: [82, 5], z1: 2.05, host: "l", mood: "smug", date: "April 1905",
    layers: [{ city: PL.nosybe, label: "Nosy Be", dx: 18, dy: 30, at: 0.03 }, { route: track("indian"), color: P.gold, at: 0.02, dur: 3.2 }, { pin: PL.camranh, title: "CAM RANH BAY", sub: "French Indochina", t: wf(253, "Cam") - 0.2 }],
  },
  { b: 254, kind: "draw", note: "Archive: Rear Admiral Nebogatov (public domain); 9 MAY 1905 / THE THIRD PACIFIC SQUADRON; host", draw: nebo, sfx: [[0.02, "archive"]] },
  { b: 255, kind: "draw", note: "Sailors laugh at the old ships arriving; “THE SELF-SINKERS”", draw: sinkers },
  { b: 256, kind: "draw", note: "The old ships by name: Imperator Nikolai I, Vladimir Monomakh, 3 coastal defence ships built for Baltic harbours", draw: oldShips, sfx: [[0.05, "horn"]] },
  { b: 258, kind: "draw", note: "A line of battleships tied to the slowest ship; AS FAST AS THE SLOWEST SHIP", draw: slowest },
  { b: 259, kind: "card", note: "Host card, bars: battle-line speed — Russia on paper 18 knots, in battle about 9, Togo about 15", title: "SPEED OF THE BATTLE LINE", host: "r", mood: "surprised", body: { bars: [{ label: "New battleships, on paper", v: 18, shown: "18 knots", c: "#8a8f98" }, { label: "Russian line, in battle", v: 9, shown: "~9 knots", c: P.crimson }, { label: "Togo's line", v: 15, shown: "~15 knots", c: P.royal }], caption: "about 10 against 17 miles an hour" } },
];
