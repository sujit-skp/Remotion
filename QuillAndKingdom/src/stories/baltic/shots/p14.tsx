// Part 14 (32:30–35:00) = the rest of chapter 8: Aleksandr III, Borodino, Oryol, the night attacks, the surrender,
// the ships that got away (b334–b355).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Deck, Destroyer, F, INK, Merchant, Narrator, Photo, Rail, Sea, SeaFront, SeaSky, Searchlight, Splash, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { Blast } from "../sets2";
import { Sinking, Torpedo } from "../sets5";
import { Bandage, PlanSea, PlanText, TopShip } from "../sets6";

const photo = (img: string, cap: string, sub: string, w: number, h: number, o: { x?: number; mood?: "grumpy" | "surprised" | "smug" | "happy"; focus?: [number, number]; zoom?: number } = {}) => (c: Ctx) => (
  <Photo c={c} img={img} cap={cap} sub={sub} w={w} h={h} x={o.x ?? 760} focus={o.focus ?? [0.5, 0.5]} zoom={o.zoom ?? 1.08} mood={o.mood ?? "grumpy"} />
);

const capsize = (c: Ctx) => {
  const v = wf(335, "swung") - 0.3, k = Math.min(1, Math.max(0, (c.abs - v) / 5.2));
  return (
    <Sea c={c} mood="dusk" hy={560} y0={905} z1={1.05} over={<Tags c={c} t={[[960, 120, "ABOUT 7 P.M.", wf(335, "seven") - 0.3, 40], [960, 205, "NOT ONE MAN SURVIVED", wf(336, "Not"), 40]]} />}>
      <Warship x={300} y={620} s={0.28} kind="borodino" sec={c.sec} damage={0.3} /><Warship x={1650} y={625} s={0.28} kind="borodino" sec={c.sec + 1} damage={0.4} />
      <Sinking x={960} y={lerp(830, 870, k)} s={1.05} kind="borodino" sec={c.sec} damage={0.7} k={k * 0.72} tilt={-82} />
      {k < 0.3 && <Blast x={1180} y={740} s={0.7} t={c.sec - 0.4} />}<Splash x={360} y={880} t={(c.sec * 0.9) % 2.4} s={0.8} />
    </Sea>
  );
};
const borodinoEnd = (c: Ctx) => {
  const v = wf(338, "blew") - 0.2, u = c.abs - v;
  return (
    <Sea c={c} mood="dusk" hy={560} y0={905} z1={1.06} over={<Tag x={960} y={120} text="THE FIRE REACHES HER AMMUNITION" o={ramp(c.abs, wf(337, "ammunition") - 0.8)} size={38} />}>
      <Sinking x={960} y={870} s={1.08} kind="borodino" sec={c.sec} damage={Math.min(1, 0.4 + c.sec * 0.1)} k={Math.min(0.7, Math.max(0, (u - 0.5) / 2.2))} tilt={62} />
      <Blast x={820} y={760} s={0.6} t={c.sec - 0.6} /><Blast x={1130} y={740} s={0.6} t={c.sec - 2} />
      <Blast x={960} y={650} s={1.9} t={u} />
      {u > 0 && u < 3 && Array.from({ length: 12 }, (_, i) => { const a = -Math.PI * (0.08 + (i / 11) * 0.84), d = 520 * Math.min(1, u) + 120 * u; return <rect key={i} x={960 + Math.cos(a) * d - 18} y={680 + Math.sin(a) * d * 0.9 + 210 * u * u - 10} width={36} height={20} fill="#2a2a30" stroke={INK} strokeWidth={4} transform={`rotate(${u * 300 + i * 40} ${960 + Math.cos(a) * d} ${680 + Math.sin(a) * d * 0.9 + 210 * u * u})`} />; })}
    </Sea>
  );
};
const nightfall = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={900} z1={1.06} over={<Tag x={960} y={120} text="NIGHT: THE TORPEDO CRAFT GO IN" o={ramp(c.abs, wf(341, "destroyers") - 0.4)} size={38} />}>
    {[0, 1, 2].map((i) => <Destroyer key={i} x={lerp(-260, 560, Math.min(1, c.sec / 5)) + i * 400} y={636 + (i % 2) * 22} s={0.55} tb={i === 1} night sec={c.sec + i} wake={1} />)}
    {[0, 1].map((i) => <Destroyer key={i} x={lerp(-420, 520, Math.min(1, c.sec / 4.6)) + i * 720} y={860} s={0.95} night sec={c.sec + i * 2} wake={1} />)}
  </Sea>
);
const hunt = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={950} z1={1.05}>
    {[[330, 640, 0.3], [980, 625, 0.26], [1640, 650, 0.3]].map(([x, y, s], i) => <Warship key={x} x={x + c.sec * 10} y={y} s={s} kind={i === 1 ? "oldbb" : "borodino"} night sec={c.sec + i} smoke={0.5} />)}
    <Destroyer x={420 + c.sec * 120} y={890} s={0.9} night tb sec={c.sec} wake={1} /><Destroyer x={1720 - c.sec * 90} y={790} s={0.65} facing={-1} night sec={c.sec + 1} wake={1} />
  </Sea>
);
const lights = (c: Ctx) => {
  const on = ramp(c.abs, wf(343, "switched") - 0.4), slip = ramp(c.abs, wf(343, "stayed") - 0.6, 0.6), go = Math.max(0, c.abs - wf(343, "drew") + 0.6), hit = c.abs - wf(343, "themselves") - 0.1;
  return (
    <Sea c={c} mood="night" hy={560} y0={905} z1={1.04} over={<Tags c={c} t={[[560, 120, "LIGHTS ON: FOUND", wf(343, "drew"), 38], [1500, 120, "DARK: SLIPS AWAY", wf(343, "slipped") - 0.5, 38]]} />}>
      <Searchlight x={620} y={610} a={osc(c.sec, 6, 2, 13)} len={1050} o={on} /><Searchlight x={400} y={630} a={osc(c.sec, 5, 171, 180)} len={600} o={on} />
      <Warship x={520} y={840} s={0.8} kind="oldbb" night sec={c.sec} />
      {[0, 1, 2].map((i) => <Destroyer key={i} x={Math.max(960 + i * 120, 1560 + i * 190 - go * 150)} y={720 + i * 88} s={0.55} facing={-1} tb night={false} sec={c.sec + i} wake={1} />)}
      {go > 1.6 && hit < 0 && <Torpedo x={Math.max(820, 1100 - (go - 1.6) * 110)} y={880} a={180} s={0.6} sec={c.sec} />}
      <Blast x={760} y={800} s={0.8} t={hit} />
      <g opacity={slip}><Warship x={1500 + c.sec * 14} y={636} s={0.32} kind="borodino" night sec={c.sec} smoke={0} /></g>
    </Sea>
  );
};
const four = (c: Ctx) => {
  const S4: [string, string, number, number, "oldbb" | "aurora"][] = [["NAVARIN", "Navarin", 420, 556, "oldbb"], ["SISSOI VELIKY", "Sissoi", 1430, 556, "oldbb"], ["ADMIRAL NAKHIMOV", "Admiral", 480, 900, "aurora"], ["VLADIMIR MONOMAKH", "Vladimir", 1420, 900, "aurora"]];
  return (
    <Sea c={c} mood="night" hy={420} y0={960} z1={1.04} over={<>{S4.map(([n, w, x, y]) => <Tag key={n} x={x} y={y + 74} text={n} o={ramp(c.abs, wf(344, w) - 0.2)} size={28} />)}<Tag x={960} y={110} text="TORPEDOED: SUNK OR SCUTTLED" o={ramp(c.abs, wf(344, "torpedoed") - 0.2)} size={38} /></>}>
      {S4.map(([n, w, x, y, kind], i) => { const u = c.abs - wf(344, "torpedoed") - i * 0.35; return <g key={n}><Warship x={x} y={y} s={0.52} kind={kind} night sec={c.sec + i} smoke={0.4} roll={Math.min(14, Math.max(0, u) * 5) * (i % 2 ? 1 : -1)} damage={Math.max(0, Math.min(0.5, u * 0.3))} /><Blast x={x + 90} y={y - 30} s={0.6} t={u} /></g>; })}
    </Sea>
  );
};
const ringed = (c: Ctx) => {
  const v = wf(346, "surrounded") - 1, L: [string, string, number][] = [["IMPERATOR NIKOLAI I", "Imperator", 330], ["ORYOL", "Oryol", 450], ["2 COASTAL DEFENCE SHIPS", "two", 610]];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 520]} over={<><Tags c={c} t={[[960, 1015, "OUT OF REACH OF THE RUSSIAN GUNS", wf(346, "beyond") - 0.1, 38]]} /><Narrator c={c} mood="surprised" side="l" /></>}>
      <PlanSea sec={c.sec} />
      <circle cx={960} cy={490} r={300} fill="#fff" opacity={0.1 * ramp(c.abs, wf(346, "beyond") - 0.5)} /><circle cx={960} cy={490} r={300} fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="20 16" opacity={ramp(c.abs, wf(346, "beyond") - 0.5)} />
      {[330, 450, 570, 690].map((y, i) => <TopShip key={y} x={800 + 4 * Math.sin(c.sec + i)} y={y} a={-78} s={0.95} navy="ru" />)}
      {L.map(([t, w, y]) => <PlanText key={t} x={t.length > 20 ? 1050 : t.length > 8 ? 1040 : 960} y={y + 12} text={t} size={t.length > 20 ? 22 : 28} o={ramp(c.abs, wf(346, w) - 0.2)} />)}
      {Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2 + c.sec * 0.02, k = ramp(c.abs, v + i * 0.12, 1.2), rx = lerp(1300, 690, k), ry = lerp(900, 410, k);
        const x = 960 + Math.cos(a) * rx, y = 500 + Math.sin(a) * ry, u = (c.sec * 0.6 + i * 0.37) % 1;
        return <g key={i} opacity={k}>{c.abs > wf(346, "hit") - 0.3 && i % 2 === 0 && <circle cx={lerp(x, 800, u)} cy={lerp(y, 510, u)} r={9} fill="#ffd84a" stroke={INK} strokeWidth={3} />}<TopShip x={x} y={y} a={(Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 180) / Math.PI} s={0.86} navy="jp" wake={false} /></g>;
      })}
    </Stage>
  );
};
const surrender = (c: Ctx) => (
  <Sea c={c} mood="day" hy={560} y0={905} z1={1.05} over={<Tags c={c} t={[[960, 110, "28 MAY 1905", c.from + 0.6, 38], [960, 1010, "NEBOGATOV SURRENDERS", wf(347, "surrender") - 0.4, 42]]} />}>
    {[185, 440, 1490, 1740].map((x, i) => <Warship key={x} x={x} y={615} s={0.2} navy="jp" kind={i % 2 ? "mikasa" : "jcruiser"} facing={i > 1 ? -1 : 1} sec={c.sec + i} />)}
    <Warship x={960} y={870} s={1.1} kind="oldbb" flag={c.abs > wf(347, "raised") - 0.1 ? "white" : "ru"} sec={c.sec} smoke={0.5} damage={0.2} />
  </Sea>
);
const nebMen = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 750]} over={<Tag x={960} y={130} text="A FIGHT THEY COULD NOT WIN" o={ramp(c.abs, wf(348, "fight") - 0.2)} size={42} />}>
    <SeaSky mood="day" hy={600} />{[170, 405].map((x, i) => <Warship key={x} x={x} y={640} s={0.2} navy="jp" kind="mikasa" facing={-1} sec={c.sec + i} />)}<SeaFront mood="day" y0={680} sec={c.sec} rows={3} /><Rail /><Deck y={860} />
    <F k="nebogatov" x={620} y={1050} s={1.2} mood="worried" holdR="none" rightArm={osc(c.sec, 2.2, 70, 100)} leftArm={30} nod={osc(c.sec, 2.2, 0, 6)} />
    {[1020, 1290, 1560].map((x, i) => <F key={x} k="ruSailor" x={x} y={1050 - (i % 2) * 16} s={1} facing={-1} holdR="none" mood={i === 1 ? "calm" : "worried"} rightArm={i === 1 ? osc(c.sec, 1.6, 20, 60) : 16} nod={osc(c.sec, 1.8 + i * 0.3, 0, 10)} />)}
  </Stage>
);
const ushakov = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.06} over={<Tags c={c} t={[[960, 120, "ADMIRAL USHAKOV: REFUSED", wf(349, "Ushakov") + 0.3, 40]]} />}>
    {[1450, 1710].map((x, i) => <Warship key={x} x={x} y={620} s={0.24} navy="jp" kind="jcruiser" facing={-1} sec={c.sec + i} fire={Math.max(0, 1 - ((c.sec + i * 0.7) % 1.6) * 3)} />)}
    <Sinking x={780} y={870} s={1.1} kind="coastal" sec={c.sec} damage={Math.min(0.6, c.sec * 0.15)} k={Math.min(0.66, Math.max(0, (c.abs - wf(349, "refused")) / 3.4))} tilt={-48} />
    <Splash x={360} y={870} t={(c.sec * 0.9) % 2.4} s={0.9} /><Splash x={1220} y={880} t={(c.sec * 0.9 + 1.2) % 2.4} s={0.8} /><Blast x={860} y={760} s={0.6} t={c.sec - 1.2} />
  </Sea>
);
const donskoi = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={905} z1={1.06} over={<Tags c={c} t={[[960, 120, "DMITRII DONSKOI: FOUGHT INTO THE NIGHT", wf(350, "Donskoi"), 36], [960, 205, "SCUTTLED", wf(350, "scuttled") - 0.2, 38]]} />}>
    {[230, 1745].map((x, i) => <Warship key={x} x={x} y={626} s={0.2} navy="jp" kind="jcruiser" facing={i ? -1 : 1} night sec={c.sec + i} fire={Math.max(0, 1 - ((c.sec + i * 0.8) % 1.7) * 3)} />)}
    <Warship x={960} y={870} s={1} kind="aurora" night sec={c.sec} fire={Math.max(0, 1 - (c.sec % 1.5) * 3)} elev={12} damage={0.3} /><Splash x={420} y={880} t={(c.sec * 0.9) % 2.4} s={0.8} /><Splash x={1560} y={880} t={(c.sec * 0.9 + 1) % 2.4} s={0.8} />
  </Sea>
);
const izuEnd = (c: Ctx) => {
  const u = c.abs - wf(351, "blew") + 0.1;
  return (
    <Sea c={c} mood="north" hy={560} y0={905} z1={1.06} behind={<g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M 1120 800 Q 1290 560 1480 500 Q 1640 440 1780 520 Q 1900 560 2000 540 L 2000 800 Z" fill="#5f8a6a" /><path d="M 1180 800 Q 1400 690 1620 700 Q 1840 680 2000 716 L 2000 800 Z" fill="#7fa878" />
      {[[1395, 600, 0.8], [1490, 560, 0.9], [1600, 540, 1], [1710, 550, 0.9], [1810, 590, 0.85]].map(([x, y, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${k})`} strokeWidth={5}><rect x={-7} y={60} width={14} height={34} fill="#6a4a2a" /><path d="M 0 -60 L 34 0 L 16 0 L 44 62 L -44 62 L -16 0 L -34 0 Z" fill="#2f6a4a" /></g>)}</g>} over={<Tag x={760} y={120} text="AGROUND, THEN BLOWN UP BY HER CREW" o={ramp(c.abs, wf(351, "aground") - 0.3)} size={36} />}
      front={<g stroke={INK} strokeWidth={6} strokeLinejoin="round" fill="#6a6e78"><path d="M 980 950 l 60 -80 l 70 30 l 50 -60 l 90 110 z" /><path d="M 700 980 l 40 -50 l 60 10 l 40 40 z" /></g>}>
      <Warship x={820} y={850} s={0.95} kind="aurora" sec={0} smoke={0} roll={-6} damage={Math.max(0, Math.min(0.9, u * 0.6))} />
      <Blast x={760} y={730} s={1.5} t={u} />
      {[0, 1, 2].map((i) => <F key={i} k="ruSailor" x={1400 + i * 150 + c.sec * 14} y={776 + (i % 2) * 12} s={0.36} holdR="none" walk={c.sec * 8 + i} rightArm={osc(c.sec, 0.6, 20, 80, i)} leftArm={osc(c.sec, 0.6, 80, 20, i)} mood="surprised" />)}
    </Sea>
  );
};
const captured = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[900, 750]} over={<Tag x={960} y={130} text="THE ADMIRAL, A PRISONER" o={ramp(c.abs, wf(352, "captured") - 0.2)} size={42} />}>
    <SeaSky mood="day" hy={600} /><Destroyer x={lerp(560, 480, c.t)} y={670} s={0.8} facing={-1} sec={c.sec} wake={0.6} /><SeaFront mood="day" y0={700} sec={c.sec} rows={3} /><Rail /><Deck y={860} />
    <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M 360 1010 L 360 1060 M 860 1010 L 860 1060" strokeWidth={12} /><rect x={320} y={978} width={590} height={34} rx={8} fill="#8a5f36" /><rect x={336} y={946} width={556} height={36} rx={14} fill="#f4f1e6" /></g>
    <g transform={`rotate(-90 860 905) translate(0 ${osc(c.sec, 2.6, 0, 3)})`}><F k="rozh" x={860} y={905} s={1} hat="none" mood="worried" glass={undefined} leftArm={10} rightArm={12} /><Bandage x={860} y={905} s={1} /></g>
    <F k="ruSailor" x={1060} y={1050} s={0.98} facing={-1} holdR="none" mood="worried" rightArm={osc(c.sec, 2, 50, 74)} nod={10} />
    <F k="narukawa" x={1400} y={1050} s={1.08} facing={-1} mood="stern" glass={undefined} rightArm={osc(c.sec, 2, 60, 90)} /><F k="jpSailor" x={1660} y={1050} s={1} facing={-1} holdR="rifle" rightArm={15} mood="stern" nod={osc(c.sec, 2.2, 0, 7)} />
  </Stage>
);
const hospShip = (c: Ctx) => (
  <Sea c={c} mood="fog" hy={560} y0={905} z1={1.05} over={<Tag x={960} y={120} text="THE LIT HOSPITAL SHIP, TAKEN" o={ramp(c.abs, wf(353, "taken") - 0.2)} size={38} />}>
    <Warship x={lerp(1610, 1510, c.t)} y={680} s={0.46} navy="jp" kind="jcruiser" facing={-1} sec={c.sec} />
    <Merchant x={700 + c.sec * 8} y={870} s={1.05} kind="hospital" sec={c.sec} lights />
  </Sea>
);

export const p14: Shot[] = [
  { b: 334, kind: "draw", note: "Archive: the battleship Imperator Aleksandr III, 1904–05 (public domain); host", draw: photo("aleksandr3.jpg", "IMPERATOR ALEKSANDR III", "1904–05 · public domain", 1160, 770), sfx: [[0.02, "archive"]] },
  { b: 335, kind: "draw", note: "Dusk: Aleksandr III swings out of line and capsizes; ABOUT 7 P.M. / NOT ONE MAN SURVIVED", draw: capsize, sfx: [[0.1, "gun"], [0.6, "splash"]] },
  { b: 337, kind: "draw", note: "Archive: the battleship Borodino at Kronstadt, 1904 (public domain); host", draw: photo("borodino.jpg", "THE BATTLESHIP BORODINO", "Kronstadt, 1904 · public domain", 1160, 754), sfx: [[0.02, "archive"]] },
  { b: 337, at: wf(337, "light") - 0.5, kind: "draw", note: "Borodino on fire at dusk blows up and sinks", draw: borodinoEnd, sfx: [[0.15, "gun"], [0.35, "gun"], [0.75, "gun"]] },
  { b: 339, kind: "card", note: "Host card: BORODINO — 1 survivor out of more than 800", title: "BORODINO", host: "r", mood: "surprised", body: { num: "1", caption: "survivor, from a crew of more than 800", still: true } },
  { b: 340, kind: "draw", note: "Archive: the damaged battleship Oryol, 1905 (public domain); host", draw: photo("oryol.jpg", "THE BATTLESHIP ORYOL, AFTER THE BATTLE", "1905 · public domain", 1180, 618), sfx: [[0.02, "archive"]] },
  { b: 340, at: wf(340, "battered") - 0.4, kind: "draw", note: "Archive: shell holes in Oryol's side, June 1905 (public domain); host", draw: photo("orel_damage.jpg", "SHELL HOLES IN ORYOL'S SIDE", "June 1905 · public domain", 1060, 762), sfx: [[0.02, "archive"]] },
  { b: 341, kind: "draw", note: "Night: Japanese destroyers and torpedo boats go in", draw: nightfall, sfx: [[0.1, "sea"]] },
  { b: 342, kind: "draw", note: "Torpedo craft hunt the scattered Russian ships in the dark", draw: hunt },
  { b: 343, kind: "draw", note: "A ship with searchlights on draws the torpedo boats and is hit; a dark one slips away", draw: lights, sfx: [[0.15, "pin"], [0.62, "gun"]] },
  { b: 344, kind: "draw", note: "Navarin, Sissoi Veliky, Admiral Nakhimov, Vladimir Monomakh; TORPEDOED: SUNK OR SCUTTLED", draw: four, sfx: [[0.72, "gun"], [0.8, "splash"]] },
  { b: 345, kind: "card", note: "Host card: 3 — Japanese torpedo boats lost in the night attacks", title: "THE NIGHT ATTACKS", host: "r", mood: "surprised", body: { num: "3", caption: "Japanese torpedo boats lost", still: true } },
  { b: 346, kind: "draw", note: "From above: Nebogatov's four ships ringed by the Japanese fleet; OUT OF REACH OF THE RUSSIAN GUNS; host", draw: ringed, sfx: [[0.7, "gun"], [0.85, "gun"]] },
  { b: 347, kind: "draw", note: "28 May 1905: a white flag goes up on Imperator Nikolai I; NEBOGATOV SURRENDERS", draw: surrender, sfx: [[0.6, "pin"]] },
  { b: 348, kind: "draw", note: "Nebogatov talks to his sailors on deck; A FIGHT THEY COULD NOT WIN", draw: nebMen },
  { b: 349, kind: "draw", note: "Admiral Ushakov goes down with her flag flying; REFUSED", draw: ushakov, sfx: [[0.15, "gun"], [0.7, "splash"]] },
  { b: 350, kind: "draw", note: "The old cruiser Dmitrii Donskoi fights at night; SCUTTLED", draw: donskoi, sfx: [[0.1, "gun"], [0.45, "gun"]] },
  { b: 351, kind: "draw", note: "Archive: the cruiser Izumrud (public domain); host", draw: photo("izumrud.jpg", "THE CRUISER IZUMRUD", "public domain", 1160, 716, { mood: "smug" }), sfx: [[0.02, "archive"]] },
  { b: 351, at: wf(351, "until") - 0.4, kind: "draw", note: "Izumrud aground on the Russian coast; her crew blow her up", draw: izuEnd, sfx: [[0.7, "gun"]] },
  { b: 352, kind: "draw", note: "On the captured destroyer the bandaged Rozhestvensky lies on a cot as a Japanese officer comes aboard", draw: captured },
  { b: 353, kind: "draw", note: "The hospital ship is taken by a Japanese cruiser", draw: hospShip, sfx: [[0.1, "horn"]] },
  {
    b: 354, kind: "terrain", map: "bf-east", note: "3D map: from the strait to Vladivostok; ONLY 3 OF 38 SHIPS; host",
    cam: [{ at: 0, lon: 131.5, lat: 37.0, dist: 1500, pitch: 64 }, { at: 1, lon: 131.8, lat: 38.6, dist: 1400, pitch: 62 }], date: "28 – 31 May 1905", host: "l", mood: "surprised",
    layers: [{ label: [127.6, 36.6], text: "KOREA", at: 0.03 }, { label: [138.0, 36.6], text: "JAPAN", at: 0.03 }, { route: [[130.0, 34.8], [131.4, 37.4], [132.4, 40.2], [131.95, 42.7]], color: P.gold, t: wf(354, "only") - 0.4, dur: 2.6 }, { pin: PL.vladivostok, title: "VLADIVOSTOK", sub: "only 3 of 38 ships", t: wf(354, "reached") - 0.1 }],
  },
  {
    b: 355, kind: "map", map: "vo", note: "Map: Aurora and two more cruisers escape south to Manila; host",
    c0: [124, 26], z0: 3.1, c1: [122.5, 23], z1: 3.3, host: "l", mood: "smug", date: "June 1905",
    layers: [{ route: [[129.6, 34.2], [127.2, 31.0], [124.4, 27.0], [122.8, 22.6], [119.8, 19.0], [119.2, 15.6], [120.5, 14.4]], color: P.crimson, at: 0.05, dur: 3 }, { pin: PL.manila, title: "MANILA", sub: "3 cruisers disarmed", t: wf(355, "Manila") - 0.1 }],
  },
];
