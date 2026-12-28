// Part 11 (25:00–27:30) = the last leg, Fölkersahm's secret death, the question to the viewer; chapter 7 "A Different
// Century": May 1905 logbook, Togo, gap one: radio (b261–b281).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL, track } from "../kit";
import { Cabin, Chip, Deck, F, Flag, HarbourHills, INK, Log, Merchant, Narrator, Photo, RadioBench, RadioRoom, Rail, Sea, SeaFront, SeaSky, Stage, Tag, Tags, Warship, osc, ramp, wf } from "../draw";
import { BigGun } from "../sets3";
import { SchoolShip } from "../sets4";
import { Coffin } from "../sets5";
import { Fog, Splash } from "../ships";

const folkPhoto = (c: Ctx) => (
  <Photo c={c} img="folkersahm.jpg" cap="REAR ADMIRAL DMITRY VON FÖLKERSAHM" sub="public domain" w={620} h={780} x={620} focus={[0.5, 0.3]} mood="grumpy"><Tags c={c} t={[[1330, 260, "SECOND IN COMMAND", wf(262, "second"), 32], [1330, 350, "DIED 24 MAY 1905", wf(262, "died"), 36]]} /></Photo>
);
const secret = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 750]} over={<Tag x={960} y={120} text="KEEP IT SECRET" o={ramp(c.abs, wf(263, "secret") - 0.3)} size={42} />}>
    <Cabin sec={c.sec} port={[960, 380]} />
    <F k="rozh" x={700} y={1050} s={1.2} mood="stern" rightArm={osc(c.sec, 1.4, 92, 108)} leftArm={20} />
    <F k="politovsky" x={1230} y={1050} s={1.12} facing={-1} holdR="papers" hair="none" beard="none" mood="worried" nod={osc(c.sec, 1.1, 0, 12)} />
  </Stage>
);
const flagUp = (c: Ctx) => {
  const f = ramp(c.abs, wf(264, "flag") - 0.5, 0.6);
  return (
    <Sea c={c} mood="day" hy={560} y0={900} z1={1.05} focus={[1100, 600]} over={<Tags c={c} t={[[500, 780, "THE COLD STORE", wf(264, "cold") - 0.1, 30], [1330, 110, "HIS FLAG KEEPS FLYING", wf(264, "flag") - 0.1, 36]]} />}>
      <Warship x={1370 + c.sec * 6} y={870} s={0.9} kind="oslyabya" sec={c.sec} />
      <g opacity={f}><circle cx={1579 + c.sec * 6} cy={514} r={80 + 5 * Math.sin(c.sec * 4)} fill="none" stroke={P.gold} strokeWidth={9} /></g>
      <g transform="translate(120 250)">
        <clipPath id="p11cold"><rect width={760} height={470} rx={20} /></clipPath>
        <g clipPath="url(#p11cold)">
          <rect width={760} height={470} fill="#a9c6d6" />{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={i * 150} y1={0} x2={i * 150} y2={390} stroke="#8fb0c2" strokeWidth={6} />)}
          <rect y={380} width={760} height={90} fill="#7f98a6" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M ${i * 62} 0 L ${i * 62 + 18} ${40 + (i % 3) * 18} L ${i * 62 + 36} 0 Z`} fill="#eef8fd" stroke={INK} strokeWidth={4} />)}
          <Coffin x={390} y={420} s={0.95} />
          <F k="ruSailor" x={680} y={440} s={0.62} facing={-1} holdR="lantern" rightArm={osc(c.sec, 2, 60, 74)} mood="worried" />
        </g>
        <rect width={760} height={470} rx={20} fill="none" stroke={P.gold} strokeWidth={9} />
      </g>
    </Sea>
  );
};
const notTold = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[860, 839]} over={<><Tags c={c} t={[[700, 130, "NEBOGATOV: NEXT IN COMMAND", wf(265, "next"), 34], [700, 215, "NOT TOLD", wf(265, "not"), 40]]} /><Narrator c={c} mood="surprised" /></>}>
    <SeaSky mood="day" hy={560} />{[420, 1300].map((x, i) => <Warship key={x} x={x + c.sec * 8} y={606} s={0.34} kind={i ? "oslyabya" : "borodino"} sec={c.sec + i} />)}<SeaFront mood="day" y0={640} sec={c.sec} rows={3} />
    <Rail y={880} /><Deck y={880} />
    <F k="nebogatov" x={700} y={1055} s={1.15} holdR="none" glass="eyes" mood="calm" />
    <F k="ruSailor" x={1120} y={1055} s={1} facing={-1} holdR="flag" rightArm={osc(c.sec, 1, 90, 140)} />
  </Stage>
);
const mist = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.1} focus={[960, 640]} over={<Tag x={960} y={130} text="A NAVY FROM A DIFFERENT CENTURY" o={ramp(c.abs, wf(269, "different") - 0.4)} size={38} />}>
    <SeaSky mood="fog" hy={560} />
    {[260, 760, 1260, 1720].map((x, i) => <Warship key={x} x={x - c.sec * 9} y={640 + (i % 2) * 16} s={0.42} facing={-1} navy="jp" kind={i % 2 ? "jcruiser" : "mikasa"} sec={c.sec + i} />)}
    <Fog k={0.9} sec={c.sec} y={600} /><Warship x={1160 - c.sec * 16} y={880} s={0.98} facing={-1} navy="jp" kind="mikasa" sec={c.sec} />
    <SeaFront mood="fog" y0={900} sec={c.sec} rows={4} /><Fog k={0.55} sec={c.sec + 9} y={860} />
  </Stage>
);
const may = (c: Ctx) => <Log c={c} date="MAY 1905" mood="grumpy" rows={[["MILES TO GO", "under 2,000", wf(270, "under")], ["SPEED", "about nine knots", wf(271, "about")], ["COAL", "last loads, taken at sea", wf(271, "last")], ["READINESS", "a handful of practice shoots", wf(272, "handful")]]} />;
const togoPhoto = (c: Ctx) => (
  <Photo c={c} img="togo_us.jpg" cap="ADMIRAL TOGO HEIHACHIRO, 1911" sub="Bain News Service · Library of Congress · public domain" w={1100} h={780} x={740} focus={[0.5, 0.35]} zoom={1.14} mood="smug" />
);
const school = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[1100, 839]} over={<><Chip text="BRITAIN · THE 1870s" o={ramp(c.abs, c.from + 0.1)} /><Tags c={c} t={[[700, 215, "SEVEN YEARS OF TRAINING", wf(276, "seven"), 34]]} /></>}>
    <SeaSky mood="north" hy={600} />
    <path d="M -60 606 Q 300 540 700 590 Q 1200 530 1980 596 L 1980 640 L -60 640 Z" fill="#7a9a6a" stroke={INK} strokeWidth={5} />
    <SchoolShip x={1330} y={790} s={0.92} /><Flag x={920} y={520} kind="uk" w={86} sec={c.sec} /><line x1={920} y1={514} x2={936} y2={630} stroke={INK} strokeWidth={6} />
    <SeaFront mood="north" y0={780} sec={c.sec} rows={3} />
    <path d="M -60 930 L 1060 930 L 1100 1200 L -60 1200 Z" fill="#a29c94" stroke={INK} strokeWidth={7} />
    <F k="jpSailor" x={360} y={1055} s={1.05} holdR="book" rightArm={osc(c.sec, 2, 50, 62)} nod={osc(c.sec, 2, 0, 9)} mood="calm" />
    <F k="ballin" x={760} y={1055} s={1.05} facing={-1} coat="#1f2a4a" hat="peaked" hatColor="#1f2a4a" hatBand="#141414" beardColor="#b0632e" holdR="none" rightArm={osc(c.sec, 1.4, 70, 120)} mood="happy" />
  </Stage>
);
const mikasaPhoto = (c: Ctx) => <Photo c={c} img="mikasa_1905.jpg" cap="MIKASA · TOGO'S FLAGSHIP" sub="built at Barrow-in-Furness · public domain" w={1180} h={720} x={760} zoom={1.1} mood="happy" />;
const learned = (c: Ctx) => {
  const w = wf(278, "spent") - 0.2, u = Math.max(0, c.abs - w), fire = c.abs > w ? Math.max(0, 1 - ((u % 1.7) / 1.7) * 5) : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 690]} over={<Tags c={c} t={[[960, 130, "TAUGHT BY THE BEST", wf(278, "best") - 0.4, 38], [960, 215, "A YEAR AND A HALF OF REAL WAR", wf(278, "year"), 34]]} />}>
      <SeaSky mood="battle" hy={560} /><Warship x={1450} y={625} s={0.25} facing={-1} kind="oldbb" sec={c.sec} smoke={0.6} damage={u > 1 ? 0.4 : 0} /><Splash x={1290} y={670} t={(u % 1.7) - 0.5} s={0.45} /><SeaFront mood="battle" y0={690} sec={c.sec} rows={3} />
      <Rail y={880} c="#8a919c" /><Deck y={880} c="#b08a58" />
      <BigGun x={640} y={960} s={0.95} up={32} fire={fire} />
      <F k="jpSailor" x={200} y={1050} s={0.98} holdR="shell" rightArm={osc(c.sec, 1.1, 58, 88)} />
      <F k="jpSailor" x={1130} y={1050} s={0.98} facing={-1} holdR="shell" rightArm={osc(c.sec + 0.5, 1.1, 58, 88)} walk={c.sec * 3} />
      <F k="togo" x={1730} y={1050} s={1.05} facing={-1} mood="calm" glass="eyes" />
    </Stage>
  );
};
// ---------------------------------------------------------------- b279–b281: radio, the grid, the fleet at anchor
const type36 = (c: Ctx) => {
  const on = Math.max(0, Math.sin(c.sec * 9)) * (c.sec > 1 ? 1 : 0);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1200, 600]} over={<Tags c={c} t={[[960, 110, "GAP ONE: RADIO", wf(279, "radio") - 0.1, 42], [1500, 350, "TYPE 36", wf(279, "Type"), 36], [420, 235, "KIMURA SHUNKICHI · ENGINEER", wf(279, "Kimura"), 30]]} />}>
      <RadioRoom sec={c.sec} />
      <F k="operator" x={960} y={1010} s={1.25} facing={-1} rightArm={62 + 6 * on} leftArm={62} mood="stern" />
      <F k="kimura" x={520} y={1010} s={1.25} holdR="papers" rightArm={osc(c.sec, 1.8, 48, 70)} nod={osc(c.sec, 1.8, 0, 8)} />
      <RadioBench sec={c.sec} spark={on} />
    </Stage>
  );
};
const anchor = (c: Ctx) => {
  const N: [string, number, number, number][] = [["MIKASA", 1500, 640, wf(281, "Mikasa")], ["SHIKISHIMA", 560, 640, wf(281, "Shikishima")], ["FUJI", 1500, 930, wf(281, "Fuji")], ["ASAHI", 560, 930, wf(281, "Asahi")]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<><Chip text="THE JAPANESE BASE · KOREA" o={ramp(c.abs, c.from + 0.1)} /><Tags c={c} t={[...N.map(([t, x, y, w]) => [x, y + 46, t, w, 28] as [number, number, string, number, number]), [960, 200, "CLEAN BOILERS · RESTED CREWS", wf(281, "clean"), 36]]} /></>}>
      <SeaSky mood="day" hy={430} /><HarbourHills y={430} fort={false} />
      {[1040, 260].map((x, i) => <Warship key={x} x={x} y={480} s={0.26} navy="jp" kind="jcruiser" sec={c.sec + i} smoke={0.2} />)}
      {N.map(([t, x, y], i) => <Warship key={t} x={x} y={y} s={0.5} navy="jp" kind="mikasa" sec={c.sec + i} smoke={0.25} />)}
    </Stage>
  );
};
const GRID = { lon: [126, 127, 128, 129, 130], lat: [31, 32, 33, 34] };

export const p11: Shot[] = [
  {
    b: 261, kind: "map", map: "vo", note: "Map: north from Indochina, the last leg; host",
    c0: [114, 18], z0: 2.7, c1: [116, 21], z1: 2.8, host: "l", mood: "grumpy", date: "14 May 1905",
    layers: [{ city: PL.camranh, label: "Cam Ranh Bay", dx: 18, dy: 10, at: 0.02 }, { route: track("north"), color: P.gold, t: wf(261, "sailed") - 1.4, dur: 3 }, { city: PL.shanghai, label: "Shanghai", dx: -130, dy: -12, at: 0.05 }],
  },
  { b: 262, kind: "draw", note: "Archive: Rear Admiral von Fölkersahm (public domain); DIED 24 MAY 1905; host", draw: folkPhoto, sfx: [[0.02, "archive"]] },
  { b: 263, kind: "draw", note: "Rozhestvensky swears an officer to silence; KEEP IT SECRET", draw: secret },
  { b: 264, kind: "draw", note: "Oslyabya steams on under the dead admiral's flag; inset: the coffin in the cold store", draw: flagUp, sfx: [[0.6, "pin"]] },
  { b: 265, kind: "draw", note: "Nebogatov on his bridge, unaware; NEXT IN COMMAND / NOT TOLD; host", draw: notTold },
  { b: 266, kind: "card", note: "Host card: YOU ARE ROZHESTVENSKY — Port Arthur gone / hulls fouling / orders: keep going", title: "YOU ARE ROZHESTVENSKY", host: "r", mood: "grumpy", body: { list: ["Port Arthur: gone", "hulls: fouling", "orders: keep going"] } },
  { b: 267, kind: "close", note: "Host close-up: OBEY, OR TURN BACK?", heading: "OBEY, OR TURN BACK?", mood: "surprised" },
  { b: 269, kind: "draw", note: "The Japanese fleet waits in the mist; A NAVY FROM A DIFFERENT CENTURY", draw: mist, sfx: [[0.3, "horn"]] },
  { b: 270, kind: "draw", note: "Logbook, May 1905: under 2,000 / about nine knots / last loads taken at sea / a handful of practice shoots; host", draw: may, sfx: [[0.2, "pin"], [0.38, "pin"], [0.52, "pin"], [0.78, "pin"]] },
  { b: 273, kind: "card", note: "Host card: FOUR GAPS — radio, finding the range, shells, the ships", title: "FOUR GAPS", host: "r", mood: "smug", body: { list: ["radio", "finding the range", "the shells", "the ships themselves"] } },
  { b: 274, kind: "draw", note: "Archive: Admiral Togo, 1911 (Bain / Library of Congress); host", draw: togoPhoto, sfx: [[0.02, "archive"]] },
  { b: 276, kind: "draw", note: "Britain in the 1870s: young Togo studies beside a school ship; SEVEN YEARS OF TRAINING", draw: school },
  { b: 277, kind: "draw", note: "Archive: the battleship Mikasa (public domain); host", draw: mikasaPhoto, sfx: [[0.02, "archive"]] },
  { b: 278, kind: "draw", note: "A Japanese gun crew fires in earnest; TAUGHT BY THE BEST / A YEAR AND A HALF OF REAL WAR", draw: learned, sfx: [[0.55, "gun"], [0.82, "gun"]] },
  { b: 279, kind: "draw", note: "Kimura and an operator at the wireless; GAP ONE: RADIO / TYPE 36", draw: type36, sfx: [[0.12, "morse"], [0.6, "morse"]] },
  {
    b: 280, kind: "terrain", map: "bf-strait", note: "3D map: the sea south of the strait in numbered squares, scouts spread across it; host",
    cam: [{ at: 0, lon: 128.4, lat: 33.0, dist: 720, pitch: 62 }, { at: 1, lon: 128.4, lat: 32.9, dist: 660, pitch: 60 }], host: "l", mood: "smug", date: "May 1905",
    layers: [
      ...GRID.lon.map((x, i) => ({ route: [[x, 31], [x, 34]] as [number, number][], color: "#ffe9a8", t: wf(280, "numbered") - 0.6 + i * 0.12, dur: 0.6, w: 3 })),
      ...GRID.lat.map((y, i) => ({ route: [[126, y], [130, y]] as [number, number][], color: "#ffe9a8", t: wf(280, "numbered") - 0.5 + i * 0.12, dur: 0.6, w: 3 })),
      { label: [128.5, 33.5], text: "203", size: 40, t: wf(280, "squares") }, { label: [129.35, 34.55], text: "TSUSHIMA", size: 34, at: 0.03 },
      { pulse: [127.5, 32.5], color: P.crimson, t: wf(280, "scouts") }, { pulse: [128.5, 32.4], color: P.crimson, t: wf(280, "scouts") + 0.2 }, { pulse: [129.4, 32.6], color: P.crimson, t: wf(280, "scouts") + 0.4 }, { pulse: [126.6, 32.7], color: P.crimson, t: wf(280, "scouts") + 0.6 },
      { label: [128.5, 32.15], text: "SHINANO MARU", size: 34, t: wf(280, "Shinano") },
    ],
  },
  { b: 281, kind: "draw", note: "Mikasa, Shikishima, Fuji and Asahi at anchor; CLEAN BOILERS · RESTED CREWS", draw: anchor },
];
void Merchant;
