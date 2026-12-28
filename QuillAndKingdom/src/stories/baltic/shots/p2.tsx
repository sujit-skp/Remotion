// Part 2 (2:30–5:00) = end of chapter 1 (why it lost, the logbook) + chapter 2 "The Trap at Port Arthur": ice, the lease,
// the bargain, the night raid, Makarov (b27–b49).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import { Chip, CoalHeap, Destroyer, F, HarbourHills, HullSection, INK, Log, Merchant, Narrator, Photo, Sea, SeaFront, SeaSky, Snow, Stage, Tag, Warship, lerp, osc, ramp, wf } from "../draw";
import { Blast, Ice, Mine, PalaceRoom, Snowfield, Train } from "../sets2";

// ---------------------------------------------------------------- b28: four causes, four panels
const causes = (c: Ctx) => {
  const C: [string, number, React.ReactNode][] = [
    ["COAL IT NEVER OWNED", wf(28, "coal"), <g key="a"><rect width={1920} height={1080} fill="#bfe3f4" /><rect y={820} width={1920} height={260} fill="#c99a5e" /><CoalHeap x={960} y={860} w={1250} /></g>],
    ["ARMOUR UNDER THE SEA", wf(28, "hulls"), <g key="b"><rect width={1920} height={1080} fill={P.parch} /><HullSection x={960} y={620} s={1.35} load={ramp(c.abs, wf(28, "armour") - 0.6, 1.6)} sec={c.sec} /></g>],
    ["RADIO + GUNNERY", wf(28, "gap"), <g key="c"><SeaSky mood="battle" hy={560} /><Warship x={860} y={800} s={1.3} kind="mikasa" navy="jp" sec={c.sec} fire={0.5 + 0.5 * Math.sin(c.sec * 5)} /><SeaFront mood="battle" y0={820} sec={c.sec} /></g>],
    ["ORDERS FROM THE CAPITAL", wf(28, "orders"), <g key="d"><PalaceRoom sec={c.sec} /><F k="nicholas" x={900} y={1040} s={1.7} rightArm={osc(c.sec, 1.4, 70, 110)} /></g>],
  ];
  return (
    <Stage c={c} z0={1} z1={1.02} vig={false}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#16263a" />
      {C.map(([t, at, el], i) => {
        const x = 40 + (i % 2) * 930, y = 30 + Math.floor(i / 2) * 515;
        const o = ramp(c.abs, at - 0.25, 0.4);
        return (
          <g key={t} opacity={0.22 + 0.78 * o}>
            <svg x={x} y={y} width={910} height={495} viewBox="0 60 1920 1044" preserveAspectRatio="xMidYMid slice">{el}</svg>
            <rect x={x} y={y} width={910} height={495} fill="none" stroke={o > 0.5 ? P.gold : "#6a7a8a"} strokeWidth={8} rx={10} />
            <rect x={x + 24} y={y + 22} width={t.length * 25 + 40} height={60} rx={10} fill={INK} stroke={P.goldLight} strokeWidth={3} />
            <text x={x + 44 + (t.length * 25) / 2} y={y + 63} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={31} fill={P.goldLight}>{t}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b29–b30: the empty logbook
const emptyLog = (c: Ctx) => (
  <Log c={c} date="LIBAU → ?" mood="happy" rows={[
    ["MILES TO GO", "how far is left", wf(30, "miles")],
    ["REAL SPEED", "not the speed on paper", wf(30, "speed")],
    ["COAL", "where the next load comes from", wf(30, "coal")],
    ["READINESS", "can it fight?", wf(30, "ready")],
  ]} />
);

// ---------------------------------------------------------------- b32: ice
const iced = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 640]} over={<>
    <Tag x={960} y={150} text="ONE OBSESSION: ICE" o={ramp(c.abs, wf(32, "obsession") - 0.2)} size={42} />
    <Narrator c={c} mood="smug" />
  </>}>
    <SeaSky mood="north" hy={560} />
    <Ice y={560} sec={c.sec} />
    <Warship x={620} y={760} s={0.85} kind="borodino" sec={0} smoke={0.4} />
    <Warship x={1330} y={640} s={0.4} kind="oldbb" sec={0} smoke={0.3} />
    <g><Ice y={775} sec={c.sec} /></g>
    <F k="ruSailor" x={800} y={1010} s={0.7} holdR="pickaxe" rightArm={osc(c.sec, 0.9, 60, 150)} lean={osc(c.sec, 0.9, 4, 18)} />
    <F k="ruSailor" x={1330} y={1030} s={0.7} holdR="pickaxe" rightArm={osc(c.sec + 0.4, 0.9, 60, 150)} lean={osc(c.sec + 0.4, 0.9, 4, 18)} facing={-1} />
    <Snow sec={c.sec} />
  </Stage>
);

// ---------------------------------------------------------------- b36: open land for railways and timber
const openLand = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<>
    <Chip text="AS SEEN FROM ST PETERSBURG" o={ramp(c.abs, c.from + 0.1)} />
    <Tag x={620} y={200} text="RAILWAYS" o={ramp(c.abs, wf(36, "railways") - 0.2)} size={36} />
    <Tag x={1420} y={200} text="TIMBER" o={ramp(c.abs, wf(36, "timber") - 0.2)} size={36} />
  </>}>
    <Snowfield y={720} />
    <rect x={-60} y={860} width={2040} height={14} fill="#6a5a4a" stroke={INK} strokeWidth={4} />
    <Train x={lerp(400, 1080, c.t)} y={860} s={0.95} sec={c.sec} n={2} />
    <F k="worker" x={1310} y={1040} s={0.8} holdR="pickaxe" rightArm={osc(c.sec, 0.9, 60, 140)} />
    <g transform="translate(1660 1040)" stroke={INK} strokeWidth={5}>
      {[[-90, 0], [0, 0], [90, 0], [-45, -62], [45, -62], [0, -124]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y - 34} r={38} fill="#c99a5e" /><circle cx={x} cy={y - 34} r={20} fill="none" stroke="#9a6c3e" /></g>)}
    </g>
  </Stage>
);

// ---------------------------------------------------------------- b38–b39: the offer, and the stalling
const offer = (c: Ctx) => {
  const a = ramp(c.abs, wf(38, "Korea") - 0.4), b = ramp(c.abs, wf(38, "Manchuria") - 0.6), st = ramp(c.abs, wf(39, "stalled") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="TOKYO'S OFFER · 1903–04" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1470} y={210} text="RUSSIA STALLED" o={st} size={40} />
    </>}>
      <PalaceRoom sec={c.sec} />
      <F k="komura" x={430} y={960} s={1.05} rightArm={osc(c.sec, 1.5, 72, 92)} />
      <F k="witte" x={1480} y={965} s={1.05} facing={-1} holdR="none" beard="moustache" outfit="frock" coat="#1f2a4a" trim={P.gold} rightArm={osc(c.sec, 1.6, 95, 125)} mood="smug" />
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <path d="M 520 850 L 1400 850 L 1470 930 L 450 930 Z" fill="#a8733f" />
        <rect x={470} y={930} width={980} height={150} fill="#8a5a34" />
      </g>
      {[["KOREA", "→ JAPAN", 760, a, "#dc3b33"], ["MANCHURIA", "→ RUSSIA", 1140, b, "#2552c4"]].map(([t, u, x, o, col]) => (
        <g key={t as string} opacity={o as number} transform={`translate(${x} ${lerp(700, 660, o as number)})`}>
          <rect x={-170} y={-90} width={340} height={180} rx={14} fill="#fdf6e2" stroke={INK} strokeWidth={5} />
          <text y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK}>{t}</text>
          <text y={52} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={col as string}>{u}</text>
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b40–b41: the Tsar's court
const court = (c: Ctx) => {
  const wrong = ramp(c.abs, wf(41, "wrong") - 0.35, 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[760, 640]} over={<>
      <Chip text="ST PETERSBURG · THE WINTER PALACE" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={820} y={190} text="“THEY WOULD NOT DARE”" o={ramp(c.abs, wf(40, "dare") - 0.4) * (1 - wrong)} size={38} />
      <Tag x={820} y={190} text="THEY WERE WRONG" o={wrong} size={46} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <PalaceRoom sec={c.sec} />
      <F k="nicholas" x={800} y={1020} s={1.12} holdR="none" rightArm={osc(c.sec, 1.6, 60, 100)} leftArm={20} mood="smug" />
      <F k="guard" x={390} y={1030} s={0.95} outfit="uniform" coat="#1f2a4a" trim={P.gold} holdR="cane" rightArm={22} mood="happy" nod={osc(c.sec, 0.6, -5, 5)} hat="none" />
      <F k="witte" x={1240} y={1030} s={0.95} outfit="frock" facing={-1} holdR="none" rightArm={osc(c.sec, 0.9, 80, 120)} mood="happy" nod={osc(c.sec + 0.3, 0.6, -5, 5)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b43: ten destroyers in the dark
const sneak = (c: Ctx) => {
  const v = c.sec * 34;
  return (
    <Sea c={c} mood="night" hy={600} y0={970} z1={1.06} behind={<HarbourHills y={600} night />} over={<>
      <Chip text="PORT ARTHUR · NIGHT OF 8 FEBRUARY 1904" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={1040} text="TEN JAPANESE DESTROYERS · WAR NOT YET DECLARED" o={ramp(c.abs, wf(43, "ten") - 0.2)} size={30} />
    </>}>
      {[[-40, 680, 0.42], [330, 690, 0.42], [700, 680, 0.42], [1070, 692, 0.42]].map(([x, y, s], i) => <Destroyer key={x} x={x + v * 0.6} y={y} s={s} night sec={c.sec + i} wake={0.4} />)}
      {[[120, 800, 0.72], [760, 810, 0.72], [1380, 795, 0.72]].map(([x, y, s], i) => <Destroyer key={x} x={x + v * 0.8} y={y} s={s} night sec={c.sec + i + 2} wake={0.5} />)}
      {[[-60, 955, 1.1], [760, 960, 1.1]].map(([x, y, s], i) => <Destroyer key={x} x={x + v} y={y} s={s} night sec={c.sec + i + 4} wake={0.6} />)}
    </Sea>
  );
};

// ---------------------------------------------------------------- b44–b46: lit ships, sixteen torpedoes, three hits
const raid = (c: Ctx) => {
  const go = wf(45, "fired") - 0.2;
  const k = Math.min(1, Math.max(0, (c.abs - go) / 2.6));
  const H: [number, string, string, number][] = [[400, "TSESAREVICH", "borodino", wf(46, "Tsesarevich")], [960, "RETVIZAN", "oslyabya", wf(46, "Retvizan")], [1530, "PALLADA", "aurora", wf(46, "Pallada")]];
  return (
    <Sea c={c} mood="night" hy={560} y0={900} z1={1.05} focus={[960, 640]} behind={<HarbourHills y={560} night />} over={<>
      <Chip text="THE OUTER ANCHORAGE · JUST BEFORE MIDNIGHT" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={1030} text="16 TORPEDOES · 3 HITS" o={ramp(c.abs, wf(45, "sixteen") - 0.2)} size={36} />
      {H.map(([x, t, , at]) => <Tag key={t} x={x} y={205} text={t} o={ramp(c.abs, at - 0.15, 0.3)} size={30} />)}
    </>}>
      {H.map(([x, t, kind, at], i) => (
        <g key={t}>
          <Warship x={x} y={740} s={0.58} kind={kind as "borodino"} night sec={c.sec + i} smoke={0} roll={-5 * ramp(c.abs, at, 1.2)} sink={26 * ramp(c.abs, at, 1.6)} damage={0.3 * ramp(c.abs, at, 0.5)} />
          <Blast x={x + 90} y={720} s={0.75} t={c.abs - at + 0.1} />
        </g>
      ))}
      {[250, 520, 830, 1110, 1390, 1660].map((x, i) => <path key={x} d={`M ${x} 900 L ${lerp(x, 960 + (x - 960) * 0.94, k)} ${lerp(900, 756, k)}`} stroke="#dff2ff" strokeWidth={8} strokeDasharray="4 20" strokeLinecap="round" opacity={k > 0 && k < 1 ? 1 : 0} strokeDashoffset={-i * 7} />)}
    </Sea>
  );
};

// ---------------------------------------------------------------- b47: repairs for weeks, mines at the mouth
const mining = (c: Ctx) => {
  const m = wf(47, "mined");
  return (
    <Sea c={c} mood="day" hy={560} y0={900} z1={1.05} behind={<HarbourHills y={560} />} over={<>
      <Tag x={520} y={150} text="NO DRY DOCK BIG ENOUGH" o={ramp(c.abs, wf(47, "dry") - 0.3)} size={32} />
      <Tag x={1420} y={150} text="JAPAN MINES THE HARBOUR MOUTH" o={ramp(c.abs, m - 0.3)} size={28} />
    </>} front={<>{[980, 1180, 1390, 1600].map((x, i) => <g key={x} opacity={ramp(c.abs, m - 1.2 + i * 0.35, 0.3)}><Mine x={x} y={960 + (i % 2) * 50} s={1} sec={c.sec} /></g>)}</>}>
      <Warship x={470} y={760} s={0.75} kind="borodino" sec={c.sec} smoke={0} roll={-6} sink={34} />
      <g stroke={INK} strokeWidth={6} fill="none"><path d="M 230 890 L 230 640 M 300 890 L 300 650 M 210 660 L 330 660" /></g>
      <rect x={190} y={866} width={360} height={34} fill="#a8733f" stroke={INK} strokeWidth={5} />
      <F k="worker" x={250} y={872} s={0.42} holdR="hammer" rightArm={osc(c.sec, 0.5, 60, 130)} />
      <F k="worker" x={450} y={872} s={0.42} holdR="hammer" rightArm={osc(c.sec + 0.3, 0.5, 60, 130)} coat="#3f5a4a" />
      {[960, 1290, 1620].map((x, i) => <Warship key={x} x={x + c.sec * 6} y={590} s={0.3} kind={i ? "jcruiser" : "mikasa"} navy="jp" sec={c.sec + i} />)}
      <Destroyer x={1330 + c.sec * 12} y={820} s={0.7} sec={c.sec} wake={0.3} />
    </Sea>
  );
};

const makarovPhoto = (c: Ctx) => <Photo c={c} img="makarov.jpg" cap="VICE ADMIRAL STEPAN MAKAROV" sub="Norwegian National Library, public domain" w={720} h={860} focus={[0.5, 0.3]} zoom={1.08} mood="happy" />;

export const p2: Shot[] = [
  { b: 27, kind: "close", note: "Host close-up: NOT BECAUSE ITS SAILORS WERE COWARDS", heading: "NOT BECAUSE THEY WERE COWARDS", mood: "grumpy" },
  { b: 28, kind: "draw", note: "Four panels light up one by one: COAL IT NEVER OWNED / ARMOUR UNDER THE SEA / RADIO + GUNNERY / ORDERS FROM THE CAPITAL", draw: causes, sfx: [[0.2, "card"], [0.35, "card"], [0.6, "card"], [0.72, "card"]] },
  { b: 29, kind: "draw", note: "The fleet logbook opens: MILES TO GO · REAL SPEED · COAL · READINESS; host", draw: emptyLog, sfx: [[0.3, "pin"], [0.5, "pin"], [0.7, "pin"], [0.88, "pin"]] },
  {
    b: 31, kind: "terrain", map: "bf-east", note: "3D map: Manchuria and Port Arthur, February 1904; host",
    cam: [{ at: 0, lon: 127, lat: 40, dist: 1900, pitch: 62 }, { at: 1, lon: 122.4, lat: 39.4, dist: 900, pitch: 58 }],
    date: "February 1904", host: "r", mood: "surprised",
    layers: [
      { label: [125.4, 44.2], text: "MANCHURIA", size: 50, at: 0.05 },
      { city: PL.portarthur, text: "PORT ARTHUR", capital: true, at: 0.3 },
      { pulse: PL.portarthur, color: P.crimson, at: 0.4 },
    ],
  },
  { b: 32, kind: "draw", note: "A frozen Russian harbour: battleships locked in the ice, sailors hack at it, snow falls; ONE OBSESSION: ICE; host", draw: iced },
  {
    b: 33, kind: "map", map: "vo", note: "World map: Russia's ports — frozen (St Petersburg, Archangel, Vladivostok) or behind someone else's straits (Black Sea)",
    c0: [76, 54], z0: 1.72, c1: [77, 54], z1: 1.78, host: "r", mood: "grumpy",
    layers: [
      { city: [40.5, 64.5], label: "Archangel: ice", t: wf(33, "froze") - 0.3 },
      { city: PL.petersburg, label: "St Petersburg: ice", dx: 20, dy: 34, t: wf(33, "froze") },
      { city: PL.odessa, label: "Odessa: Turkish Straits", dx: 20, dy: 36, t: wf(33, "straits") - 1 },
      { city: PL.vladivostok, label: "Vladivostok: ice", dx: -250, dy: -22, t: wf(34, "Vladivostok") - 0.2 },
      { pulse: PL.vladivostok, color: "#9fd8ff", t: wf(34, "iced") },
    ],
  },
  {
    b: 35, kind: "terrain", map: "bf-east", note: "3D map: the Liaodong Peninsula, Port Arthur leased from China 1898, WARM WATER; host",
    cam: [{ at: 0, lon: 123.5, lat: 40.0, dist: 1400, pitch: 60 }, { at: 1, lon: 121.8, lat: 39.3, dist: 620, pitch: 56 }],
    date: "1898", host: "r", mood: "smug",
    layers: [
      { label: [119.4, 41.0], text: "QING CHINA", size: 44, t: wf(35, "Qing") - 0.2 },
      { label: [122.9, 40.2], text: "LIAODONG", size: 34, t: wf(35, "Liaodong") - 0.2 },
      { pin: PL.portarthur, title: "PORT ARTHUR", sub: "leased to Russia, 1898: warm water", t: wf(35, "Port") - 0.2, box: [118.9, 38.4] },
    ],
  },
  { b: 36, kind: "draw", note: "Manchuria as St Petersburg saw it: a train crosses the snow, men cut timber; RAILWAYS / TIMBER", draw: openLand },
  {
    b: 37, kind: "terrain", map: "bf-east", note: "3D map as Japan saw it: Russian arrows push from Manchuria toward Korea, Tokyo pulses: A PISTOL POINTED AT TOKYO; host",
    cam: [{ at: 0, lon: 131, lat: 39.5, dist: 1900, pitch: 60 }, { at: 1, lon: 131.5, lat: 38.4, dist: 1700, pitch: 58 }],
    date: "as seen from Japan", host: "l", mood: "grumpy",
    layers: [
      { label: [128.6, 42.4], text: "RUSSIAN ARMY", size: 44, t: wf(37, "Russian") - 0.2 },
      { route: [[125.2, 42.6], [126.2, 41.0], [127, 38.4], [128.6, 35.6]], color: P.crimson, dash: false, w: 12, t: wf(37, "eyeing") - 0.3, dur: 1.6 },
      { label: [127.6, 37.0], text: "KOREA", size: 40, t: wf(37, "Korea") - 0.2 },
      { city: PL.tokyo, text: "TOKYO", capital: true, t: wf(37, "pistol") - 0.6 },
      { pulse: PL.tokyo, color: P.crimson, t: wf(37, "pistol") },
    ],
  },
  { b: 38, kind: "draw", note: "A Japanese and a Russian diplomat at a table: KOREA → JAPAN, MANCHURIA → RUSSIA; the Russian waves it off: RUSSIA STALLED", draw: offer, sfx: [[0.3, "card"], [0.6, "card"]] },
  { b: 40, kind: "draw", note: "The Winter Palace: Nicholas II and two laughing courtiers; “THEY WOULD NOT DARE” flips to THEY WERE WRONG; host", draw: court },
  { b: 42, kind: "card", note: "Host card: 6 FEBRUARY 1904 — Japan breaks off relations", title: "THE TALKING ENDS", host: "r", mood: "surprised", body: { num: "6 FEB 1904", caption: "Japan breaks off relations with Russia", still: true } },
  { b: 43, kind: "draw", note: "Night: Japanese destroyers slip toward Port Arthur; TEN JAPANESE DESTROYERS · WAR NOT YET DECLARED", draw: sneak, sfx: [[0.02, "sea"]] },
  { b: 44, kind: "draw", note: "The lit Russian anchorage: torpedo wakes run in, TSESAREVICH, RETVIZAN and PALLADA are hit in turn; 16 TORPEDOES · 3 HITS", draw: raid, sfx: [[0.62, "gun"], [0.84, "gun"], [0.95, "gun"]] },
  { b: 47, kind: "draw", note: "Port Arthur by day: a listing battleship under repair without a dock; Japanese ships watch and drop mines", draw: mining, sfx: [[0.7, "splash"], [0.85, "splash"]] },
  { b: 48, kind: "draw", note: "Archive: Vice Admiral Stepan Makarov (public domain), framed; host", draw: makarovPhoto, sfx: [[0.02, "archive"]] },
];
void Merchant;
