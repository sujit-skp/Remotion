// Part 4 (7:30–10:00) = the Interregnum, Murad II steps down, the famous letter, Varna 1444, Mehmed II and his obsession,
// the walls of Constantinople, Rumeli Hisari, Urban (chapter 5 "The boy sultan" opens at 8:18).
// Archive: Murad II (Veronese follower), Matejko's Varna, Bellini's Mehmed II, Rumeli Hisari today.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Cannon, Chip, CityMap, CityWall, Fig, Flames, HagiaSophia, Hills, Narrator, Photo, RoundFort, Ship, Sky, Stage, Tag, Tree, INK,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b88–b90: four brothers, four armies, foreign friends
const PRINCES: [string, string][] = [["#2a6a8a", "SULEIMAN"], ["#7a2a2a", "ISA"], ["#3a7a4a", "MUSA"], ["#c8862a", "MEHMED"]];
const brothers = (c: Ctx) => {
  const s = c.sec;
  const army = wf(89, "army");
  const friends = wf(90, "foreign");
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 600]} over={<>
      <Tag x={960} y={120} text="THE INTERREGNUM · 'BETWEEN REIGNS'" o={ramp(c.abs, wf(88, "Interregnum") - 0.3)} size={32} />
      <Tag x={960} y={190} text="EVERY BROTHER: AN ARMY … AND FOREIGN FRIENDS" o={ramp(c.abs, army - 0.2)} size={24} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e9dcc0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#c9b07a" stroke={INK} strokeWidth={5} />
      {PRINCES.map(([col, name], i) => {
        const x = 260 + i * 470;
        return (
          <g key={name}>
            {[0, 1].map((j) => {
              const k = popIn(c.abs, army + i * 0.15 + j * 0.1);
              return k > 0 ? <g key={j} opacity={k}><Fig x={x - 120 + j * 240} y={1000} scale={0.38} {...look("janissary")} coat={col} rightArm={osc(s + i + j, 1.4, 10, 30)} /></g> : null;
            })}
            <Fig x={x} y={1010} scale={0.56} {...look("prince")} coat={col} beard="moustache" holdR="sword" rightArm={osc(s + i, 1.2, 70, 140)} mood="angry" facing={i < 2 ? 1 : -1} />
            <text x={x} y={1065} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{name}</text>
            {popIn(c.abs, friends + i * 0.2) > 0 && (
              <g transform={`translate(${x + 90} 760) scale(${popIn(c.abs, friends + i * 0.2)})`}>
                <line x1={0} y1={0} x2={0} y2={-110} stroke={INK} strokeWidth={5} />
                <path d="M 0 -110 L 80 -95 L 0 -70 Z" fill={["#6a2a7a", "#2a55b8", "#c8a02a", "#3a8a6a"][i]} stroke={INK} strokeWidth={3} />
              </g>
            )}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b91: Byzantium plays them off against each other
const puppets = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={960} y={140} text="BYZANTIUM PLAYED THEM OFF" o={ramp(c.abs, wf(91, "played") - 0.3)} size={32} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDusk" />
      <CityWall x={960} y={700} w={1500} h={200} gate={false} c="#c8b48e" />
      <Fig x={960} y={500} scale={0.55} {...look("byzEmperor")} leftArm={osc(s, 1.2, 110, 140)} rightArm={osc(s, 1.2, 110, 140, 2)} holdR="none" mood="sly" />
      {[[620, osc(s, 1.2, -20, 20)], [1300, osc(s, 1.2, 20, -20)]].map(([x, d], i) => (
        <g key={i}>
          <line x1={i ? 1040 : 880} y1={330} x2={x as number} y2={760 + (d as number)} stroke="#f4ecd8" strokeWidth={3} />
          <Fig x={x as number} y={1010 + (d as number) * 0.3} scale={0.54} {...look("prince")} coat={i ? "#7a2a2a" : "#2a6a8a"} beard="moustache" holdR="sword" facing={i ? -1 : 1} rightArm={90 + (d as number) * 2} mood="angry" />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b97: but first, a city to take
const cityToTake = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<Tag x={960} y={150} text="BUT FIRST · A CITY TO TAKE" o={ramp(c.abs, c.from + 0.3)} size={34} />}>
    <Sky id="cxDusk" />
    <HagiaSophia x={980} y={760} s={0.7} minarets={0} />
    <CityWall x={960} y={900} w={1900} h={230} c="#c8b48e" />
    <rect x={-60} y={900} width={2040} height={240} fill="#4a86c8" stroke={INK} strokeWidth={4} />
  </Stage>
);

// ---------------------------------------------------------------- b98: Murad II (Veronese follower portrait)
const murad2 = (c: Ctx) => (
  <Photo c={c} img="murad2_portrait.jpg" cap="MURAD II" sub="Follower of Paolo Veronese, 1500s · Commons, public domain" w={700} h={860} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1050} text="1444 · SOMETHING ALMOST UNHEARD OF" o={ramp(c.abs, wf(98, "unheard") - 0.4)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b99: he stepped down for his son, aged twelve
const abdication = (c: Ctx) => {
  const s = c.sec;
  const give = wf(99, "gave");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={760} y={150} text="THE THRONE TO MEHMED · AGE 12" o={ramp(c.abs, give)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <path d="M 820 880 L 820 520 Q 960 430 1100 520 L 1100 880" fill="#7a2a2a" stroke={INK} strokeWidth={6} />
      <rect x={860} y={760} width={200} height={120} rx={10} fill={P.gold} stroke={INK} strokeWidth={5} />
      <Fig x={lerp(960, 1500, ramp(c.abs, give + 1.2, 2.5))} y={1010} scale={0.6} {...look("murad2")} facing={c.abs > give + 1.2 ? 1 : -1} walk={c.abs > give + 1.2 ? s * 4 : undefined} rightArm={c.abs < give + 1.2 ? 80 : 20} />
      <Fig x={720} y={1010} scale={0.46} {...look("mehmed")} beard="none" rightArm={c.abs > give ? 80 : 20} holdR="sword" mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b101: the advisers panic and beg the father to come back
const panic = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={960} y={150} text="THE ADVISERS PANICKED" o={ramp(c.abs, wf(101, "panicked") - 0.3)} size={32} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c6a0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <Fig x={960} y={1010} scale={0.46} {...look("mehmed")} beard="none" leftArm={20} rightArm={20} mood="worried" />
      <Fig x={620} y={1012} scale={0.56} {...look("ibrahim")} leftArm={osc(s, 0.5, 100, 160)} rightArm={osc(s, 0.5, 100, 160, 1)} mood="surprised" />
      <Fig x={1300} y={1012} scale={0.56} {...look("sokollu")} facing={-1} holdR="brush" rightArm={osc(s, 0.6, 60, 110)} lean={14} mood="worried" />
      <g transform="translate(1440 930)"><rect x={-80} y={-50} width={160} height={50} fill="#8a6a3a" stroke={INK} strokeWidth={4} /><rect x={-50} y={-90} width={100} height={46} fill="#f4ecd8" stroke={INK} strokeWidth={3} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b104: Varna 1444 (Matejko)
const varna = (c: Ctx) => (
  <Photo c={c} img="varna_battle.png" cap="THE BATTLE OF VARNA, 1444" sub="Jan Matejko, 1879 · Commons, public domain" w={1100} h={640} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="smug">
    <Tag x={800} y={1046} text="MURAD CAME BACK — AND CRUSHED THE CRUSADE" o={ramp(c.abs, wf(104, "crushed") - 0.4)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b106: Mehmed II (Bellini, 1480)
const mehmedBellini = (c: Ctx) => (
  <Photo c={c} img="mehmed_bellini.jpg" cap="MEHMED II · PAINTED IN 1480" sub="Gentile Bellini · National Gallery, London · public domain" w={680} h={860} x={780} focus={[0.5, 0.4]} zoom={1.12} mood="smug">
    <Tag x={780} y={1050} text="1451 · SULTAN AGAIN, AGED 19" o={ramp(c.abs, wf(106, "nineteen") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b108: one obsession — Constantinople (night study)
const obsession = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<Tag x={960} y={150} text="ONE OBSESSION" o={ramp(c.abs, wf(108, "obsession") - 0.3)} size={34} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#2a2440" />
      <circle cx={1200} cy={700} r={420} fill="#ffcf6a" opacity={0.18} />
      <rect x={-60} y={880} width={2040} height={300} fill="#5a4030" stroke={INK} strokeWidth={5} />
      <rect x={880} y={760} width={620} height={120} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <g transform="translate(1190 740) scale(0.18 0.09) translate(-960 -540)"><CityMap /></g>
      <rect x={1400} y={700} width={20} height={60} fill="#f4ecd8" stroke={INK} strokeWidth={3} />
      <path d={`M 1410 ${690 + Math.sin(s * 8) * 3} q -8 -14 0 -26 q 8 12 0 26 Z`} fill="#ffb02e" />
      <Fig x={760} y={1010} scale={0.62} {...look("mehmed")} beard="none" holdR="none" rightArm={osc(s, 2, 80, 110)} lean={12} nod={10} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b109–b111: the city, its triple walls, the sea on every other side
const cityPlan = (c: Ctx) => {
  const w = ramp(c.abs, wf(109, "Theodosian") - 0.2, 0.8);
  const sea = ramp(c.abs, wf(109, "sea") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[800, 600]} over={<>
      <Chip text="CONSTANTINOPLE · 1450" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={330} y={300} text="TRIPLE LAND WALLS" o={w} size={26} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <CityMap walls={0.3 + 0.7 * w}>
        {sea > 0 && [[900, 1050], [1100, 280], [1820, 640]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={60 + 30 * sea} fill="none" stroke="#fff" strokeWidth={5} opacity={sea * 0.7} />)}
      </CityMap>
    </Stage>
  );
};
const ATT: ["sword" | "shield" | "ship", string][] = [["sword", "ARABS"], ["shield", "BULGARS"], ["ship", "RUS"]];
const crusade1204 = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(111, "sea") - 1.2, 2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1100, 500]} over={<Tag x={1100} y={150} text="1204 · THE CRUSADERS CAME BY SEA" o={ramp(c.abs, wf(111, "1204") - 0.3)} size={30} />}>
      <CityMap walls={1} />
      <Ship x={lerp(1950, 1600, k)} y={lerp(180, 360, k)} s={0.3} sec={s} flag="#2a55b8" />
      <Ship x={lerp(2050, 1700, k)} y={lerp(260, 430, k)} s={0.26} sec={s + 1} flag="#2a55b8" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b113: Rumeli Hisari today (CC photo)
const rumeliPhoto = (c: Ctx) => (
  <Photo c={c} img="rumeli_hisari.jpg" cap="RUMELI HISARI · BUILT IN 1452" sub="On the European shore of the Bosphorus · Commons, CC BY-SA 3.0" w={1060} h={660} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="happy">
    <Tag x={800} y={1046} text="BUILT IN A MATTER OF MONTHS" o={ramp(c.abs, wf(113, "months") - 0.4)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b114: guns that could stop any ship
const throat = (c: Ctx) => {
  const s = c.sec;
  const fire = wf(114, "stop");
  const f = Math.max(0, 1 - Math.abs(c.abs - fire - 0.2) / 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<Tag x={1300} y={150} text="NO SHIP GETS PAST" o={ramp(c.abs, fire)} size={32} />}>
      <Sky id="cxDay" />
      <Hills y={620} c="#7aa86a" c2="#6a9858" />
      <RoundFort x={520} y={700} s={0.7} />
      <rect x={-60} y={700} width={2040} height={440} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      <Cannon x={760} y={690} s={0.5} fire={f} />
      <Ship x={lerp(1900, 1500, Math.min(1, s / 3))} y={900} s={0.5} sec={s} flag="#c8a02a" />
      {c.abs > fire + 0.3 && <circle cx={1440} cy={880} r={30 + (c.abs - fire) * 40} fill="#fff" opacity={Math.max(0, 0.8 - (c.abs - fire) * 0.5)} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b116–b117: his second move was a man — Urban
const urban = (c: Ctx) => {
  const s = c.sec;
  const emp = wf(117, "Byzantine");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="URBAN · CANNON FOUNDER" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={160} text="FIRST OFFERED TO BYZANTIUM…" o={ramp(c.abs, emp - 0.3)} size={28} />
      <Tag x={1300} y={230} text="WHO COULD NOT AFFORD HIM" o={ramp(c.abs, wf(117, "afford") - 0.3)} size={28} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3a32" />
      <rect x={-60} y={880} width={2040} height={300} fill="#6a5040" stroke={INK} strokeWidth={5} />
      <Flames x={300} y={860} s={0.8} sec={s} />
      <Cannon x={860} y={900} s={0.75} big />
      <Fig x={500} y={1010} scale={0.62} {...look("urban")} rightArm={osc(s, 0.7, 60, 160)} lean={10} />
      {c.abs > emp - 0.5 && <Fig x={1300} y={1012} scale={0.58} {...look("constantine")} facing={-1} holdR="none" leftArm={osc(s, 1.5, 40, 80)} rightArm={osc(s, 1.5, 40, 80, 1)} mood="worried" />}
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 87, kind: "card", note: "Host card: 11 YEARS — four of Bayezid's sons at war (the Interregnum)", title: "THE INTERREGNUM", host: "r", mood: "grumpy", body: { num: "11 YEARS", caption: "four brothers at war for the throne", still: true } },
  { b: 88, kind: "draw", note: "Four princes (Suleiman, Isa, Musa, Mehmed) with swords; little armies pop up behind each, then foreign banners; THE INTERREGNUM · 'BETWEEN REIGNS' / EVERY BROTHER: AN ARMY … AND FOREIGN FRIENDS", draw: brothers, sfx: [[0.4, "card"], [0.75, "card"]] },
  { b: 91, kind: "draw", note: "On the walls the Byzantine emperor works two quarrelling princes like puppets on strings; BYZANTIUM PLAYED THEM OFF; host", draw: puppets },
  { b: 92, kind: "close", note: "Host close-up: IT ALMOST ENDED RIGHT THERE", heading: "IT ALMOST ENDED RIGHT THERE", mood: "grumpy" },
  {
    b: 93,
    kind: "terrain",
    note: "3D map: the lands on both shores light up again — Mehmed I reunites the state by 1413; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 29.0, lat: 40.0, dist: 1650, pitch: 58 },
      { at: 1, lon: 28.5, lat: 40.6, dist: 1500, pitch: 62 },
    ],
    date: "1413",
    host: "r",
    mood: "happy",
    layers: [
      { region: "e1402", fill: "rgba(220,59,51,0.45)", t: wf(93, "outlasted") },
      { label: [33.5, 39.0], text: "MEHMED I REUNITES THE STATE", size: 40, t: wf(93, "together") - 0.5 },
      { city: PL.edirne, text: "EDIRNE", capital: true, at: 0.1 },
      { city: PL.bursa, text: "BURSA", at: 0.15 },
    ],
  },
  { b: 94, kind: "card", note: "Host card: THE LESSON — ONE THRONE · TOO MANY PRINCES", title: "THE LESSON", host: "r", mood: "grumpy", body: { icons: [["crown", "ONE THRONE"], ["people", "TOO MANY PRINCES"]] } },
  { b: 96, kind: "close", note: "Host close-up: A BRUTAL LAW — LATER", heading: "A BRUTAL LAW · COMING LATER", mood: "grumpy" },
  { b: 97, kind: "draw", note: "Dusk: Constantinople — the great church (no minarets yet) behind long sea walls; BUT FIRST · A CITY TO TAKE", draw: cityToTake },
  { b: 98, kind: "draw", note: "Archive: Murad II, portrait by a follower of Veronese (PD), framed; host; 1444 · SOMETHING ALMOST UNHEARD OF", draw: murad2, sfx: [[0.02, "archive"]] },
  { b: 99, kind: "draw", note: "Palace: Murad gives the throne to 12-year-old Mehmed, then walks off to retire; THE THRONE TO MEHMED · AGE 12; host", draw: abdication },
  {
    b: 100,
    kind: "terrain",
    note: "3D map: a blue crusader arrow from Hungary down to the Black Sea coast at Varna; 1444; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 24.0, lat: 44.0, dist: 1100, pitch: 58 },
      { at: 1, lon: 25.5, lat: 43.6, dist: 980, pitch: 62 },
    ],
    date: "1444",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[20.5, 46.0], [22.5, 44.6], [25.5, 43.6], [27.8, 43.25]], color: "#4a8ae0", dash: false, w: 11, at: 0.1, dur: 2.0 },
      { city: PL.varna, text: "VARNA", t: wf(100, "Black") - 0.2 },
      { label: [23.6, 44.9], text: "CRUSADERS", size: 40, at: 0.25 },
    ],
  },
  { b: 101, kind: "draw", note: "The boy sultan stands worried; one adviser throws up his hands, another hurries to write a letter; THE ADVISERS PANICKED", draw: panic },
  { b: 102, kind: "card", note: "Host quote card: the famous letter (a story, maybe polished)", title: "THE FAMOUS LETTER · A STORY", host: "r", mood: "smug", body: { quote: "If you are the sultan, come and lead your armies. If I am the sultan, I order you to come and lead my armies.", who: "Mehmed to his father, as the story goes" } },
  { b: 104, kind: "draw", note: "Archive: Jan Matejko's Battle of Varna (1879, PD), framed; host; MURAD CAME BACK — AND CRUSHED THE CRUSADE", draw: varna, sfx: [[0.02, "archive"]] },
  { b: 105, kind: "close", note: "Host close-up: MEHMED HAD TO WAIT", heading: "MEHMED HAD TO WAIT", mood: "smug" },
  { b: 106, kind: "draw", note: "Archive: Gentile Bellini's Mehmed II (1480, PD), framed; host; 1451 · SULTAN AGAIN, AGED 19", draw: mehmedBellini, sfx: [[0.02, "archive"]] },
  { b: 107, kind: "close", note: "Host close-up: THEY WERE WRONG", heading: "THEY WERE WRONG", mood: "smug" },
  { b: 108, kind: "draw", note: "Night: young Mehmed leans over a plan of Constantinople by candlelight; ONE OBSESSION", draw: obsession },
  { b: 109, kind: "draw", note: "Flat plan of Constantinople: the triple land walls brighten; the Golden Horn, Bosphorus and Marmara ripple; TRIPLE LAND WALLS; host", draw: cityPlan },
  { b: 110, kind: "card", note: "Host card: ALL HAD TRIED — ARABS · BULGARS · RUS", title: "MANY HAD TRIED", host: "r", mood: "smug", body: { icons: ATT } },
  { b: 111, kind: "draw", note: "Flat plan: two crusader ships sail in from the north-east by sea; 1204 · THE CRUSADERS CAME BY SEA", draw: crusade1204 },
  { b: 112, kind: "close", note: "Host close-up: FIRST MOVE · A FORTRESS", heading: "FIRST MOVE: A FORTRESS", mood: "smug" },
  { b: 113, kind: "draw", note: "Archive: Rumeli Hisari on the Bosphorus today (CC BY-SA), framed; host; BUILT IN A MATTER OF MONTHS", draw: rumeliPhoto, sfx: [[0.02, "archive"]] },
  { b: 114, kind: "draw", note: "The round-towered fortress on the shore; a cannon flashes; a ship on the Bosphorus is hit by a splash; NO SHIP GETS PAST", draw: throat },
  { b: 115, kind: "close", note: "Host close-up (wry): 'THE THROAT CUTTER'", heading: "'THE THROAT CUTTER'", mood: "smug" },
  { b: 116, kind: "draw", note: "A forge: Urban hammers beside a bronze cannon; the Byzantine emperor appears, hands spread — FIRST OFFERED TO BYZANTIUM… / WHO COULD NOT AFFORD HIM", draw: urban },
];

void Tree;
