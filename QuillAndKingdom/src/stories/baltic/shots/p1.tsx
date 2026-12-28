// Part 1 (0:00–2:30) = chapter 1 "Square 203": the lit hospital ship, Narukawa's wireless, the voyage in one line, what
// was lost, the comedy version, and Politovsky's letters (b0–b26).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL, track } from "../kit";
import {
  Bridge, Chip, CoalHeap, Deck, F, Flag, Flare, Fog, INK, Letter, Merchant, Narrator, RadioBench, RadioRoom, Rail, Sea, SeaFront, SeaSky, Searchlight, Splash, Stage, Tag, Trawler, Warship, lerp, osc, ramp, wf,
} from "../draw";
import { FleetGrid, Monkey } from "../sets2";

// ---------------------------------------------------------------- b0: the column, doomed before the first shot
const column = (c: Ctx) => {
  const v = c.sec * 9;
  return (
    <Sea c={c} mood="dusk" hy={560} y0={880} z1={1.06} focus={[760, 640]} over={<>
      <Tag x={760} y={110} text="38 RUSSIAN SHIPS · 1905" o={ramp(c.abs, wf(0, "thirty") - 0.3)} size={40} />
      <Tag x={760} y={196} text="DOOMED BEFORE JAPAN FIRED A SHOT" o={ramp(c.abs, wf(0, "seven") - 0.2)} size={30} />
      <Narrator c={c} mood="smug" enter={false} />
    </>}>
      {[90, 380, 690, 1010, 1330, 1650].map((x, k) => <Warship key={x} x={x + v * 0.35} y={584} s={0.24} kind={(["coastal", "oldbb", "aurora", "oslyabya", "borodino", "borodino"] as const)[k]} sec={c.sec + k} smoke={0.8} />)}
      <Warship x={1180 + v} y={700} s={0.5} kind="borodino" sec={c.sec + 2} />
      <Warship x={480 + v} y={840} s={0.82} kind="borodino" sec={c.sec} />
    </Sea>
  );
};

// ---------------------------------------------------------------- b1 (from "a Japanese captain"): peering through the mist
const captain = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[900, 600]} over={<Chip text="THE KOREA STRAIT · BEFORE DAWN · 27 MAY 1905" o={ramp(c.abs, c.from + 0.1)} />}>
    <SeaSky mood="fog" hy={700} />
    <g opacity={0.35 + 0.5 * ramp(c.abs, wf(1, "ship", 0) - 0.3, 1.2)}>
      <Merchant x={1440 + c.sec * 6} y={722} s={0.36} kind="hospital" lights sec={c.sec} />
    </g>
    <Fog k={0.75} sec={c.sec} y={560} />
    <Bridge night />
    <F k="narukawa" x={880} y={1055} s={1} glass="eyes" mood="surprised" nod={osc(c.sec, 3, -4, 5)} />
    <F k="jpSailor" x={1180} y={1060} s={0.92} facing={1} holdR="none" rightArm={osc(c.sec, 2, 84, 100)} leftArm={20} mood="surprised" />
  </Stage>
);

// ---------------------------------------------------------------- b2: white, red, white
const lights = (c: Ctx) => {
  const at = [wf(2, "white"), wf(2, "red"), wf(2, "white", 1)];
  const X = [560, 960, 1360], C = ["#fff7d0", "#ff4a3a", "#fff7d0"], N = ["WHITE", "RED", "WHITE"];
  return (
    <Stage c={c} z0={1} z1={1.08}>
      <SeaSky mood="fog" hy={760} />
      <rect x={-60} y={-60} width={2040} height={1200} fill="#1c2836" opacity={0.55} />
      <path d="M 560 330 Q 960 420 1360 330" fill="none" stroke={INK} strokeWidth={6} />
      {X.map((x, i) => {
        const o = ramp(c.abs, at[i] - 0.12, 0.25);
        const y = i === 1 ? 388 : 330;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={170 + 10 * Math.sin(c.sec * 4 + i)} fill={C[i]} opacity={0.22 * o} />
            <circle cx={x} cy={y} r={96} fill={C[i]} opacity={0.35 * o} />
            <circle cx={x} cy={y} r={44} fill={o > 0 ? C[i] : "#5a6470"} stroke={INK} strokeWidth={6} opacity={0.4 + 0.6 * o} />
            <text x={x} y={y + 250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#fbf3dc" opacity={o}>{N[i]}</text>
          </g>
        );
      })}
      <Fog k={0.55} sec={c.sec + 4} y={620} />
      <SeaFront mood="fog" y0={820} sec={c.sec} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b3–b4: Shinano Maru creeps up; the light grows, the crosses show
const creep = (c: Ctx) => {
  const day = ramp(c.abs, wf(4, "light") - 0.6, 2.2);
  const k = ramp(c.abs, c.from, c.dur);
  return (
    <Sea c={c} mood="fog" hy={560} y0={960} z1={1.07} focus={[620, 680]} behind={<>
      {[1050, 1360, 1670].map((x, i) => <g key={x} opacity={0.2 + 0.25 * day}><Warship x={x + k * 60} y={582} s={0.3} kind={i === 1 ? "oslyabya" : "borodino"} night sec={c.sec + i} smoke={0.4} /></g>)}
      <Fog k={0.95 - 0.15 * day} sec={c.sec} y={440} />
    </>} over={<>
      <rect width={1920} height={1080} fill="#0d1a30" opacity={0.42 * (1 - day)} />
      <Tag x={470} y={330} text="HOSPITAL SHIP · LIT, AS THE RULES REQUIRED" o={ramp(c.abs, wf(4, "hospital") - 0.2)} size={27} />
      <Tag x={1380} y={450} text="THE FLEET AHEAD OF HER · NO LIGHTS" o={ramp(c.abs, wf(4, "trailing") - 0.2)} size={26} />
      <Tag x={1240} y={1035} text="SHINANO MARU · ARMED MERCHANT CRUISER" o={ramp(c.abs, wf(3, "Shinano") - 0.2) * (1 - ramp(c.abs, wf(4, "hospital") - 0.5))} size={27} />
    </>}>
      <Merchant x={470 + k * 70} y={700} s={0.72} kind="hospital" lights sec={c.sec} />
      <Fog k={0.35 * (1 - day)} sec={c.sec + 9} y={680} />
      <Merchant x={lerp(980, 1130, k)} y={940} s={0.82} kind="liner" sec={c.sec} />
    </Sea>
  );
};

// ---------------------------------------------------------------- b5–b6: iron shapes come out of the mist
const shapes = (c: Ctx) => {
  const clear = ramp(c.abs, c.from + 0.4, 3);
  const T: [string, string, number][] = [["BATTLESHIPS", "Battleships", 330], ["CRUISERS", "Cruisers", 720], ["DESTROYERS", "Destroyers", 1100], ["TRANSPORTS", "Transports", 1490]];
  return (
    <Sea c={c} mood="fog" hy={540} y0={930} z0={1.02} z1={1.1} focus={[960, 640]} behind={<>
      {[260, 560, 860, 1160, 1460, 1760].map((x, k) => <Warship key={x} x={x} y={566} s={0.26} kind={(["oldbb", "coastal", "oslyabya", "aurora", "oldbb", "aurora"] as const)[k]} sec={c.sec + k} smoke={0.5} />)}
      <Fog k={0.9 - 0.45 * clear} sec={c.sec} y={430} />
    </>} front={<Fog k={0.95 * (1 - clear)} sec={c.sec + 5} y={640} />} over={<>
      {T.map(([t, w, x]) => <Tag key={t} x={x} y={150} text={t} o={ramp(c.abs, wf(6, w) - 0.15, 0.3)} size={34} />)}
      <Tag x={960} y={250} text="38 SHIPS · TWO COLUMNS · TSUSHIMA STRAIT" o={ramp(c.abs, wf(6, "thirty") - 0.2)} size={32} />
    </>}>
      <Warship x={1420} y={700} s={0.52} kind="oslyabya" sec={c.sec + 2} />
      <Warship x={480} y={720} s={0.55} kind="borodino" sec={c.sec + 1} />
      <Warship x={1180} y={900} s={0.8} kind="borodino" sec={c.sec} />
    </Sea>
  );
};

// ---------------------------------------------------------------- b7–b8: he doesn't fire, he doesn't run
const noGun = (c: Ctx) => {
  const a = ramp(c.abs, wf(7, "gun") - 0.2, 0.3), b = ramp(c.abs, wf(8, "race") - 0.2, 0.3);
  return (
    <Stage c={c} z0={1.04} z1={1.1} focus={[900, 640]} over={<>
      <Tag x={440} y={180} text="NO GUNFIRE" o={a} size={38} />
      <Tag x={1400} y={180} text="NO RACE FOR HOME" o={b} size={38} />
    </>}>
      <SeaSky mood="fog" hy={640} />
      <Fog k={0.7} sec={c.sec} y={500} />
      <Rail y={900} />
      <Deck y={900} />
      {/* the deck gun, its crew ready */}
      <g transform="translate(460 960)" stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M -70 0 L -46 -120 L 46 -120 L 70 0 Z" fill="#7a838f" />
        <g transform={`rotate(${-6 + Math.sin(c.sec) * 1.5} 0 -140)`}>
          <rect x={-90} y={-176} width={150} height={56} rx={10} fill="#5c6470" />
          <rect x={56} y={-164} width={250} height={26} rx={8} fill="#3a4048" />
        </g>
      </g>
      <F k="jpSailor" x={250} y={1040} s={0.9} rightArm={osc(c.sec, 1.6, 55, 75)} />
      <F k="narukawa" x={1040} y={1045} s={1.02} mood="stern" glass="chest" facing={-1} rightArm={lerp(20, 100, a)} leftArm={20} />
      <F k="operator" x={1430} y={1045} s={0.92} facing={-1} walk={c.sec * 6} rightArm={osc(c.sec, 0.8, 20, 60)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b9–b10: the wireless room
const wireless = (c: Ctx) => {
  const spark = c.abs > wf(10, "tapped") - 0.2 ? 1 : 0.0001;
  return (
    <Stage c={c} z0={1} z1={1.1} focus={[1000, 620]} over={<>
      <Chip text="SHINANO MARU · THE WIRELESS ROOM" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1530} y={250} text="A WIRELESS SET" o={ramp(c.abs, wf(9, "wireless") - 0.2)} size={34} />
    </>}>
      <RadioRoom sec={c.sec} />
      <F k="narukawa" x={1060} y={925} s={1.06} glass="chest" holdR="papers" rightArm={osc(c.sec, 2.4, 92, 112)} mood="stern" />
      <F k="operator" x={795} y={905} s={1.05} leftArm={60} rightArm={spark > 0.5 ? osc(c.sec, 0.34, 46, 58) : 50} nod={spark > 0.5 ? 4 : 0} />
      <RadioBench sec={c.sec} spark={spark > 0.5 ? 0.5 + 0.5 * Math.abs(Math.sin(c.sec * 14)) : 0} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b11: the message reaches Togo
const message = (c: Ctx) => {
  const W = "ENEMY FLEET SIGHTED IN SQUARE 203".split(" ");
  const at = ["Enemy", "fleet", "sighted", "in", "square", "203"].map((w) => wf(11, w));
  return (
    <Stage c={c} z0={1.03} z1={1.08} focus={[600, 640]}>
      <SeaSky mood="fog" hy={690} />
      <Fog k={0.5} sec={c.sec} y={520} />
      <Bridge night={false} />
      <F k="togo" x={420} y={1050} s={1.05} holdL="none" holdR="papers" rightArm={osc(c.sec, 3, 74, 82)} nod={8} />
      <g transform="translate(820 230) rotate(1.5)">
        <rect x={12} y={14} width={920} height={470} rx={10} fill="#000" opacity={0.25} />
        <rect width={920} height={470} rx={10} fill="#fdf6e2" stroke={INK} strokeWidth={5} />
        <rect x={0} y={0} width={920} height={84} rx={10} fill="#1b1f2e" />
        <text x={460} y={56} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.goldLight}>WIRELESS · IMPERIAL JAPANESE NAVY</text>
        {[["ENEMY FLEET", 0, 2], ["SIGHTED IN", 2, 4], ["SQUARE 203", 4, 6]].map(([, a, b], r) => (
          <text key={r} x={460} y={190 + r * 108} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={80} fill={r === 2 ? P.crimson : INK}>
            {W.slice(a as number, b as number).map((w, i) => <tspan key={i} opacity={ramp(c.abs, at[(a as number) + i] - 0.12, 0.2)}>{w}{i ? "" : " "}</tspan>)}
          </text>
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b15–b16: 38 ships, one by one
const tally = (c: Ctx) => (
  <FleetGrid c={c} title="38 SHIPS ENTERED THE STRAIT" sunk={wf(16, "twenty")} captured={wf(16, "seven")} interned={wf(16, "six")} />
);

// ---------------------------------------------------------------- b17: the dead (quiet)
const dead = (c: Ctx) => (
  <Sea c={c} mood="dusk" hy={470} y0={640} z1={1.08} focus={[960, 760]} over={<>
    <Tag x={960} y={170} text="4,000 – 5,000 RUSSIAN SAILORS DEAD" o={ramp(c.abs, wf(17, "four") - 0.2)} size={40} />
    <Tag x={960} y={262} text="THE SOURCES DISAGREE" o={ramp(c.abs, wf(17, "depending") - 0.1)} size={26} dark={false} />
  </>} front={<>
    {[[560, 800, 1], [1010, 880, 1.25], [1420, 780, 0.9]].map(([x, y, s], i) => (
      <g key={x} transform={`translate(${x + c.sec * 5} ${y + 8 * Math.sin(c.sec * 1.6 + i)}) scale(${s}) rotate(${6 * Math.sin(c.sec * 1.2 + i)})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M -78 -14 Q -84 -56 0 -58 Q 84 -56 78 -14 Z" fill="#fbfaf6" />
        <path d="M -76 -16 Q 0 -30 76 -16 L 76 8 Q 0 -4 -76 8 Z" fill="#141414" />
        <path d="M 70 0 Q 110 16 150 8 M 68 4 Q 104 30 142 28" fill="none" strokeWidth={9} />
        <path d="M -120 14 Q -60 4 0 14 T 120 14" fill="none" stroke="#f2c08a" strokeWidth={6} />
      </g>
    ))}
  </>}>
    <g />
  </Sea>
);

// ---------------------------------------------------------------- b20–b22: the comedy version
const jumpy = (c: Ctx) => (
  <Sea c={c} mood="night" hy={560} y0={880} focus={[900, 640]} over={<Tag x={960} y={130} text="GUNNERS SHOOTING AT FISHERMEN" o={ramp(c.abs, c.from + 0.1)} size={34} />}>
    <Searchlight x={704} y={600} a={12} len={1700} />
    <Warship x={540} y={800} s={0.74} kind="borodino" night fire={0.4 + 0.6 * Math.abs(Math.sin(c.sec * 5))} elev={2} sec={c.sec} smoke={0.6} />
    <Splash x={1090} y={862} t={(c.sec * 1.1) % 2.2} s={0.6} />
    <Trawler x={1440} y={840} s={1} sec={c.sec} lit facing={-1} />
    <Splash x={1740} y={866} t={(c.sec * 1.1 + 0.9) % 2.2} s={0.6} />
    <Flare x={1640} y={420} t={0.5 + c.sec} />
  </Sea>
);
const raging = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.04} focus={[960, 700]} over={<Tag x={960} y={130} text="AN ADMIRAL RAGING ON HIS BRIDGE" o={ramp(c.abs, c.from + 0.1)} size={34} />}>
    <SeaSky mood="day" hy={700} />
    <Bridge night={false} />
    <F k="rozh" x={900} y={1040} s={1.05} mood="angry" glass={undefined} leftArm={osc(c.sec, 0.5, 120, 165)} rightArm={osc(c.sec, 0.5, 165, 120)} nod={osc(c.sec, 0.4, -5, 5)} />
    <F k="gunner" x={300} y={1042} s={0.92} walk={c.sec * 8} leftArm={150} rightArm={150} facing={-1} />
    <F k="ruSailor" x={1590} y={1042} s={0.92} holdR="none" lean={osc(c.sec, 1, 14, 22)} rightArm={130} leftArm={130} mood="surprised" />
  </Stage>
);
const monkeys = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.03} focus={[960, 740]} over={<Tag x={960} y={130} text="MONKEYS LOOSE ON THE DECKS" o={ramp(c.abs, c.from + 0.1)} size={34} />}>
    <SeaSky mood="tropic" hy={600} />
    <Rail y={890} />
    <Deck y={890} />
    <CoalHeap x={1500} y={1050} w={460} />
    <Monkey x={1500} y={870} s={0.95} sec={c.sec} hat />
    <Monkey x={360} y={806} s={0.85} sec={c.sec + 1} />
    <F k="ruSailor" x={760 + 40 * Math.sin(c.sec * 2)} y={1050} s={0.92} holdR="none" rightArm={osc(c.sec, 0.6, 90, 130)} leftArm={osc(c.sec, 0.6, 60, 100)} walk={c.sec * 8} mood="angry" hat="none" />
    <F k="priboy" x={1080} y={1055} s={0.92} rightArm={50} mood="happy" facing={1} />
  </Stage>
);

// ---------------------------------------------------------------- b24–b26: Politovsky
const letters = (c: Ctx) => (
  <Letter c={c} night chip="KNYAZ SUVOROV · A CABIN BELOW THE BRIDGE" size={52}
    lines={["“Take care of my letters.", "They are better", "than any diary.”"]}
    at={[wf(25, "take"), wf(26, "they"), wf(26, "than")]}
    tags={<Tag x={600} y={1035} text="EUGENE POLITOVSKY · 30 · NAVAL ENGINEER" o={ramp(c.abs, wf(24, "Eugene") - 0.2)} size={28} />} />
);

export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Dusk: the Russian column steams across the sea, smoke trailing; 38 RUSSIAN SHIPS · 1905 / DOOMED BEFORE JAPAN FIRED A SHOT; host", draw: column, sfx: [[0.3, "horn"]] },
  {
    b: 1, kind: "terrain", note: "3D map: the strait between Korea and Japan; square 203 pulses west of Kyushu; host", map: "bf-strait",
    cam: [{ at: 0, lon: 129.2, lat: 34.6, dist: 800, pitch: 62 }, { at: 1, lon: 128.9, lat: 33.9, dist: 560, pitch: 58 }],
    date: "27 May 1905", host: "r", mood: "surprised",
    layers: [
      { label: [128.2, 35.6], text: "KOREA", size: 54, at: 0.05 },
      { label: [131.0, 33.2], text: "JAPAN", size: 54, at: 0.05 },
      { label: [129.4, 34.35], text: "TSUSHIMA", size: 28, small: true, at: 0.15 },
      { pulse: PL.sq203, color: P.crimson, at: 0.35 },
    ],
  },
  { b: 1, at: wf(1, "Japanese") - 0.3, kind: "draw", note: "Shinano Maru's bridge in fog: Captain Narukawa with field glasses to his eyes, a sailor points; a ship's lights glow far off", draw: captain },
  { b: 2, kind: "draw", note: "Three lanterns light up in the fog: WHITE · RED · WHITE", draw: lights, sfx: [[0.05, "pin"], [0.4, "pin"], [0.65, "pin"]] },
  { b: 3, kind: "draw", note: "Shinano Maru creeps up on the lit white hospital ship; as the light grows the red crosses show; the dark fleet is ahead of her; labels", draw: creep, sfx: [[0.02, "sea"]] },
  { b: 5, kind: "draw", note: "The mist thins: rows of warships; BATTLESHIPS / CRUISERS / DESTROYERS / TRANSPORTS; 38 SHIPS · TWO COLUMNS", draw: shapes, sfx: [[0.35, "card"], [0.45, "card"], [0.52, "card"], [0.6, "card"]] },
  { b: 7, kind: "draw", note: "Shinano Maru's deck: the gun crew waits, Narukawa holds up his hand; the operator runs; NO GUNFIRE / NO RACE FOR HOME", draw: noGun },
  { b: 9, kind: "draw", note: "The wireless room: the operator taps the key, the spark gap flashes, Narukawa holds the message", draw: wireless, sfx: [[0.55, "morse"], [0.7, "morse"]] },
  {
    b: 10, at: wf(10, "leapt") - 0.3, kind: "terrain", note: "3D map: the message jumps from square 203 to Togo's anchorage on the Korean coast (Chinhae Bay)", map: "bf-strait",
    cam: [{ at: 0, lon: 128.5, lat: 33.6, dist: 560, pitch: 60 }, { at: 1, lon: 128.7, lat: 34.6, dist: 520, pitch: 60 }],
    date: "about 4:45 a.m.",
    layers: [
      { pulse: PL.sq203, color: P.crimson, at: 0 },
      { label: [128.3, 33.0], text: "SHINANO MARU", size: 28, small: true, at: 0 },
      { route: [PL.sq203, [128.2, 34.2], PL.chinhae], color: P.gold, at: 0.08, dur: 1.1, w: 9 },
      { city: PL.chinhae, text: "TOGO'S BATTLE FLEET", capital: true, t: wf(10, "Togo") - 0.2 },
      { pulse: PL.chinhae, color: P.gold, t: wf(10, "Togo") },
    ],
  },
  { b: 11, kind: "draw", note: "Togo reads the wireless form on Mikasa's bridge: ENEMY FLEET SIGHTED IN SQUARE 203, word by word", draw: message, sfx: [[0.05, "morse"], [0.8, "card"]] },
  {
    b: 12, kind: "map", map: "vo", note: "World map: the whole voyage draws from the Baltic round Africa to the strait; ~18,000 NAUTICAL MILES; host",
    c0: [60, 12], z0: 1, c1: [60, 12], z1: 1.05, date: "Oct 1904 – May 1905", host: "l", mood: "surprised",
    layers: [
      { route: track("baltic", "north"), color: P.gold, t: wf(13, "sailed") - 0.4, dur: 6.6 },
      { city: PL.libau, label: "Baltic Sea", dx: 22, dy: 6, at: 0.1 },
      { pulse: PL.libau, color: P.gold, at: 0.1 },
      { city: PL.nosybe, label: "Madagascar", dx: 20, dy: 34, t: wf(13, "Indian") - 0.6 },
      { city: PL.camranh, label: "Vietnam", dx: -160, dy: -6, t: wf(13, "Vietnam") - 0.2 },
      { pulse: PL.battle, color: P.crimson, t: wf(13, "roughly") },
      { pin: [80, -22], title: "~18,000", sub: "nautical miles", t: wf(13, "eighteen") - 0.2 },
    ],
  },
  { b: 14, kind: "close", note: "Host close-up: NO BATTLE FLEET HAD EVER TRIED IT", heading: "NO BATTLE FLEET HAD EVER TRIED IT", mood: "surprised" },
  { b: 15, kind: "draw", note: "A board of 38 little ships: 21 sink, 7 raise the white flag, 6 are chained in neutral ports", draw: tally, sfx: [[0.42, "splash"], [0.68, "card"], [0.82, "card"]] },
  { b: 17, kind: "draw", note: "Quiet dusk sea with three sailors' caps floating; 4,000 – 5,000 RUSSIAN SAILORS DEAD · THE SOURCES DISAGREE", draw: dead },
  { b: 18, kind: "card", note: "Host card: JAPAN LOST 3 torpedo boats, 117 men", title: "JAPAN LOST", host: "r", mood: "surprised", body: { vs: [{ h: "SHIPS", lines: ["3 torpedo boats"], c: P.royal }, { h: "MEN", lines: ["117 dead"], c: P.crimson }] } },
  { b: 19, kind: "close", note: "Host close-up: USUALLY TOLD AS A COMEDY", heading: "USUALLY TOLD AS A COMEDY", mood: "smug" },
  { b: 20, kind: "draw", note: "Night: a battleship blazes away at a trawler; GUNNERS SHOOTING AT FISHERMEN", draw: jumpy, sfx: [[0.2, "gun"]] },
  { b: 21, kind: "draw", note: "Rozhestvensky rages on his bridge, arms flying; sailors run and duck", draw: raging },
  { b: 22, kind: "draw", note: "Monkeys on the deck: one on the coal heap has stolen a sailor's cap, the sailor chases", draw: monkeys },
  { b: 23, kind: "close", note: "Host close-up: STRIP AWAY THE JOKES", heading: "STRIP AWAY THE JOKES…", mood: "grumpy" },
  { b: 24, kind: "draw", note: "Politovsky writes in his cabin, his wife's portrait on the wall; the quote appears on letter paper", draw: letters },
];
void Flag;
