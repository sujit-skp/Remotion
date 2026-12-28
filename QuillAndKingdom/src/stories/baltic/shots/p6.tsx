// Part 6 (12:30–15:00) = the Dogger Bank shooting, Aurora hit by her own fleet, Hull, the Paris commission (b125–b152).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL, track } from "../kit";
import { Bridge, Chip, Destroyer, F, Fog, INK, Letter, Photo, Sea, SeaFront, SeaSky, Searchlight, Splash, Stage, Tag, Tags, Trawler, Warship, lerp, osc, ramp, wf } from "../draw";
import { HullStreet } from "../sets";
import { Blast, PalaceRoom } from "../sets2";
import { FrontPage, Net } from "../sets3";

const lightsOn = (c: Ctx) => {
  const o = ramp(c.abs, wf(125, "snapped") - 0.15, 0.12);
  return (
    <Sea c={c} mood="night" hy={560} y0={880} z1={1.05} focus={[900, 640]}>
      <Warship x={330} y={800} s={0.72} kind="borodino" night sec={c.sec} />
      <Searchlight x={560} y={600} a={14 + 4 * Math.sin(c.sec * 2)} len={1300} o={0.75 * o} />
      <Searchlight x={450} y={590} a={24 + 3 * Math.sin(c.sec * 1.6)} len={1200} o={0.6 * o} />
      <Trawler x={1330} y={800} s={0.7} sec={c.sec} num="H" lit={o > 0.5} />
      <Trawler x={1690} y={680} s={0.42} sec={c.sec + 2} />
    </Sea>
  );
};
const lookalike = (c: Ctx) => {
  const P2 = (x: number, t: string, k: number, body: React.ReactNode) => (
    <g opacity={ramp(c.abs, k, 0.4)}>
      <clipPath id={`lk${x}`}><rect x={x} y={250} width={840} height={600} rx={18} /></clipPath>
      <g clipPath={`url(#lk${x})`}>
        <rect x={x} y={250} width={840} height={600} fill="#3a4c66" /><rect x={x} y={620} width={840} height={230} fill="#22344c" />
        {body}
        <g transform={`translate(${x - 200} 120)`}><Fog k={0.8} sec={c.sec} y={330} c="#a8b4c8" /></g>
      </g>
      <rect x={x} y={250} width={840} height={600} rx={18} fill="none" stroke={P.gold} strokeWidth={8} />
      <Tag x={x + 420} y={930} text={t} size={34} />
    </g>
  );
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={140} text="IN THE FOG, AT NIGHT" o={ramp(c.abs, wf(126, "fog") - 0.3)} size={38} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#101c33" />
      {P2(80, "HULL TRAWLER", c.from - 1, <Trawler x={500 + c.sec * 6} y={660} s={0.95} sec={c.sec} />)}
      {P2(1000, "TORPEDO BOAT", wf(126, "torpedo") - 0.4, <Destroyer x={1410 + c.sec * 6} y={660} s={0.95} navy="jp" tb sec={c.sec} />)}
    </Stage>
  );
};
const line = (c: Ctx, tag?: React.ReactNode) => {
  const f = (o: number) => Math.max(0, Math.sin(c.sec * 6 + o));
  return (
    <Sea c={c} mood="night" hy={540} y0={900} z0={1} z1={1.06} focus={[960, 640]} over={tag}>
      {[260, 760].map((x, i) => <Warship key={x} x={x} y={590 + i * 8} s={0.32} kind="borodino" night sec={c.sec + i} fire={f(i * 2)} />)}
      <Searchlight x={620} y={680} a={11} len={1300} o={0.55} />
      <Warship x={420} y={850} s={0.86} kind="borodino" night sec={c.sec} fire={f(1)} />
      <Trawler x={1430} y={800 + 5 * Math.sin(c.sec * 2)} s={0.62} sec={c.sec} hit={0.6} lit />
      <Trawler x={1720} y={650} s={0.36} sec={c.sec + 1} lit />
      {[0, 0.7, 1.4, 2.1].map((o, i) => <Splash key={i} x={1180 + i * 170} y={840 - (i % 2) * 110} t={(c.sec * 1.1 + o) % 2.6} s={0.75} />)}
    </Sea>
  );
};
const helpless = (c: Ctx) => (
  <Sea c={c} mood="night" hy={540} y0={880} z0={1.02} z1={1.12} focus={[1000, 700]} over={<Tag x={960} y={120} text="“ALL THE SHIPS OF OUR DIVISION WERE ABLAZE”" o={ramp(c.abs, wf(129, "ships") - 0.3)} size={34} />}>
    {[180, 560, 1500, 1800].map((x, i) => <Warship key={x} x={x} y={580} s={0.26} kind="borodino" night sec={c.sec + i} fire={Math.max(0, Math.sin(c.sec * 6 + i * 1.7))} facing={i > 1 ? -1 : 1} />)}
    <Searchlight x={300} y={540} a={22} len={1100} o={0.5} />
    <g transform={`rotate(${9 * Math.sin(c.sec * 1.5)} 1000 850)`}><Trawler x={1000} y={850} s={1.05} sec={c.sec} hit={1} lit /></g>
    {[0, 1.2].map((o, i) => { const t = (c.sec + o) % 2.4; return <Blast key={i} x={820 + i * 330} y={740} s={0.34} t={t} />; })}
    <Splash x={560} y={860} t={(c.sec * 0.9) % 2.4} s={0.9} /><Splash x={1480} y={860} t={(c.sec * 0.9 + 1.2) % 2.4} s={0.9} />
  </Sea>
);
const nets = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tags c={c} t={[[960, 120, "ABOUT 20 MINUTES", wf(132, "twenty"), 38], [560, 1010, "HELD IN PLACE BY THEIR NETS", wf(132, "nets"), 34]]} />}>
    <SeaSky mood="night" hy={420} sec={c.sec} />
    {[200, 1640].map((x, i) => <Warship key={x} x={x} y={440} s={0.25} kind="borodino" night facing={i ? -1 : 1} sec={c.sec} fire={Math.max(0, Math.sin(c.sec * 5 + i * 2))} />)}
    <rect x={-60} y={620} width={2040} height={580} fill="#1c4a78" /><rect x={-60} y={860} width={2040} height={340} fill="#143a62" />
    <Trawler x={1130} y={620} s={0.95} sec={c.sec} hit={0.5} lit />
    <Net x={960} y={620} s={1.05} sec={c.sec} />
    <path d="M -60 620 Q 480 608 960 620 T 1980 620" fill="none" stroke="#9fd0f2" strokeWidth={8} />
    <Splash x={600} y={626} t={(c.sec) % 2.2} s={0.9} /><Splash x={1500} y={626} t={(c.sec + 1.1) % 2.2} s={0.9} />
  </Stage>
);
const ownFleet = (c: Ctx) => {
  const hit = wf(135, "hit") - 0.1;
  return (
    <Sea c={c} mood="night" hy={560} y0={880} z1={1.06} focus={[1000, 680]} over={<Tags c={c} t={[[1010, 120, "TAKEN FOR THE ENEMY", wf(135, "taken"), 36], [900, 1020, "AURORA", wf(135, "Aurora"), 32], [1500, 760, "DMITRII DONSKOI", wf(135, "Dmitrii"), 28]]} />}>
      <Warship x={1500} y={650} s={0.42} kind="aurora" night sec={c.sec + 1} />
      <Searchlight x={-20} y={520} a={14} len={1500} o={0.7 * ramp(c.abs, wf(135, "searchlights") - 0.3, 0.2)} />
      <Warship x={920} y={860} s={0.92} kind="aurora" night sec={c.sec} damage={0.25 * ramp(c.abs, hit)} />
      <Blast x={780} y={760} s={0.5} t={c.abs - hit} /><Blast x={1090} y={740} s={0.45} t={c.abs - hit - 0.6} />
      <Splash x={420} y={880} t={(c.sec) % 2.4} s={0.8} />
    </Sea>
  );
};
const auroraPhoto = (c: Ctx) => (
  <Photo c={c} img="aurora_1903.jpg" cap="THE CRUISER AURORA · 1903" sub="public domain" w={1080} h={760} x={740} focus={[0.5, 0.5]} zoom={1.08} mood="surprised">
    <Tags c={c} t={[[1640, 260, "HIT SEVERAL TIMES", wf(136, "several"), 28], [1640, 345, "2 DEAD", wf(137, "died"), 28]]} />
  </Photo>
);
const cease = (c: Ctx) => {
  const go = ramp(c.abs, wf(138, "steamed") - 0.2, 3);
  return (
    <Stage c={c} z0={1.02} z1={1.08} focus={[900, 987]} over={<Tags c={c} t={[[700, 130, "CEASE FIRE", wf(138, "cease"), 40], [1340, 130, "NO HELP SENT", wf(138, "without"), 40]]} />}>
      <SeaSky mood="night" hy={660} sec={c.sec} />
      <g transform={`translate(${-100 * go} 0)`}><Trawler x={1650} y={690} s={0.5} sec={c.sec} hit={1} /></g>
      <SeaFront mood="night" y0={712} sec={c.sec} rows={3} />
      <Bridge night />
      <F k="rozh" x={840} y={1058} s={1.06} mood={go > 0.1 ? "stern" : "surprised"} rightArm={lerp(osc(c.sec, 1, 130, 155), 14, go)} facing={go > 0.1 ? -1 : 1} />
      <F k="ruSailor" x={1180} y={1062} s={0.95} facing={-1} holdR="none" rightArm={osc(c.sec, 0.6, 90, 160)} leftArm={osc(c.sec, 0.6, 160, 90)} mood="surprised" />
      <F k="politovsky" x={330} y={1062} s={0.95} mood="worried" leftArm={150} rightArm={150} nod={6} />
    </Stage>
  );
};
const crane = (c: Ctx) => {
  const k = ramp(c.abs, c.from + 0.3, 12);
  return (
    <Sea c={c} mood="night" hy={540} y0={870} z1={1.08} focus={[900, 680]} over={<>
      <Chip text="THE TRAWLER CRANE" o={ramp(c.abs, c.from + 0.1)} />
      <Tags c={c} t={[[1400, 220, "GEORGE HENRY SMITH · SKIPPER", wf(140, "George"), 30], [1400, 305, "WILLIAM LEGGETT · THIRD HAND", wf(140, "William"), 30]]} />
    </>}>
      <Trawler x={1560 - c.sec * 14} y={620} s={0.36} facing={-1} hit={0.6} sec={c.sec} lit />
      <Trawler x={260 + c.sec * 14} y={640} s={0.42} hit={0.4} sec={c.sec + 2} lit />
      <g transform={`rotate(${-14 * k} 820 850)`}><Trawler x={820} y={850} s={1.05} sec={c.sec} hit={1} sink={95 * k} /></g>
      {[0, 1, 2].map((i) => { const u = (c.sec * 0.5 + i / 3) % 1; return <circle key={i} cx={760 + i * 60} cy={860 - 8 * u} r={10 + 14 * u} fill="none" stroke="#9fd0f2" strokeWidth={4} opacity={(1 - u) * k} />; })}
    </Sea>
  );
};
const wounded = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<Tag x={960} y={130} text="SEVERAL WOUNDED · A THIRD MAN DIED LATER" o={ramp(c.abs, wf(141, "several") - 0.2)} size={34} />}>
    <SeaSky mood="dusk" hy={600} />
    <Trawler x={1500} y={630} s={0.42} sec={c.sec} hit={0.6} /><Trawler x={640} y={640} s={0.42} sec={c.sec + 1} hit={0.4} />
    <SeaFront mood="dusk" y0={650} sec={c.sec} rows={3} />
    <rect x={-60} y={900} width={2040} height={300} fill="#8a5a34" stroke={INK} strokeWidth={6} /><rect x={-60} y={850} width={2040} height={56} fill="#3a4a5a" stroke={INK} strokeWidth={6} />
    <F k="fisher2" x={790} y={1050} s={1.05} holdR="none" mood="worried" lean={12} rightArm={128} leftArm={18} />
    <F k="fisher" x={1120} y={1050} s={1.1} facing={-1} rightArm={osc(c.sec, 1.6, 88, 100)} leftArm={70} lean={-4} mood="worried" />
    <F k="fisher2" x={400} y={1050} s={0.98} coat="#5a4a3a" holdR="lantern" rightArm={osc(c.sec, 2, 70, 90)} mood="worried" />
  </Stage>
);
const hull = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
    <Chip text="HESSLE ROAD, HULL" o={ramp(c.abs, c.from + 0.1)} />
    <FrontPage x={1590} y={470} s={1.05} head="PIRATES" sub="RUSSIAN FLEET FIRES ON FISHERMEN" rot={4} o={ramp(c.abs, wf(143, "newspapers") - 0.4)} />
  </>}>
    <HullStreet statue={false} />
    <F k="hullWife" x={330} y={1040} s={1.02} mood="angry" rightArm={osc(c.sec, 0.7, 120, 165)} />
    <F k="fisher" x={600} y={1045} s={1.05} mood="angry" rightArm={osc(c.sec, 1, 60, 100)} holdR="shell" />
    <F k="worker" x={880} y={1040} s={1} mood="angry" holdR="newspaper" rightArm={osc(c.sec, 0.8, 90, 150)} />
    <F k="hullWife" x={1170} y={1045} s={0.98} holdR="none" coat="#7a4a3a" hatColor="#3f5a7a" facing={-1} mood="angry" rightArm={osc(c.sec, 0.6, 110, 160)} />
  </Stage>
);
const paris = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
    <Chip text={c.abs < wf(147, "Russia") - 0.3 ? "FRANCE STEPS IN" : "THE COMMISSION OF INQUIRY · PARIS"} o={ramp(c.abs, c.from + 0.1)} />
    <Tags c={c} t={[[400, 215, "RUSSIA", wf(146, "Russia"), 32], [1470, 215, "BRITAIN", wf(146, "Britain"), 32], [960, 215, "FRANCE", wf(146, "France"), 32]]} />
  </>}>
    <PalaceRoom sec={0} />
    <F k="rozh" x={420} y={1000} s={1} hat="none" hair="parted" hairColor="#6a5a4a" mood="stern" rightArm={osc(c.sec, 1.8, 50, 90)} />
    <F k="witte" x={960} y={1000} s={1.05} beard="goatee" beardColor="#3a2a1c" mood="happy" leftArm={osc(c.sec, 1.6, 80, 104)} rightArm={osc(c.sec, 1.6, 104, 80)} holdR="none" />
    <F k="ballin" x={1480} y={1000} s={1} hat="none" hair="parted" hairColor="#8a6a3a" facing={-1} mood="angry" rightArm={osc(c.sec, 1, 70, 120)} />
    <path d="M 640 900 L 1280 900 L 1330 1100 L 590 1100 Z" fill="#7a4c2a" stroke={INK} strokeWidth={6} />
    <rect x={620} y={876} width={680} height={34} fill="#a8733f" stroke={INK} strokeWidth={6} />
    <g opacity={ramp(c.abs, wf(147, "international") - 0.3)}>{[700, 900, 1090].map((x) => <path key={x} d={`M ${x} 874 l 16 -34 l 110 0 l -8 34 z`} fill="#fbfaf6" stroke={INK} strokeWidth={4} />)}</g>
  </Stage>
);
const vigo = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<><Chip text="VIGO, SPAIN" o={ramp(c.abs, c.from + 0.1)} /><Tag x={960} y={215} text="LEFT BEHIND AS WITNESSES" o={ramp(c.abs, wf(148, "officers") - 0.2)} size={34} /></>}>
    <SeaSky mood="day" hy={600} />
    <path d="M -60 600 Q 200 420 520 500 Q 760 430 1000 600 Z" fill="#7fae6a" stroke={INK} strokeWidth={5} />
    {[1150, 1480, 1800].map((x, i) => <Warship key={x} x={x + c.sec * 22} y={640} s={0.32} kind="borodino" sec={c.sec + i} />)}
    <SeaFront mood="day" y0={656} sec={c.sec} rows={4} />
    <rect x={-60} y={890} width={2040} height={320} fill="#c9b79a" stroke={INK} strokeWidth={6} />
    {[520, 800, 1080].map((x, i) => <F key={x} k="politovsky" x={x} y={1050} s={0.98} beard={i === 1 ? "none" : "moustache"} beardColor={i ? "#3a2a1c" : "#8a6a3a"} holdL="suitcase" leftArm={14} rightArm={osc(c.sec + i * 0.3, 0.9, 120, 160)} mood={i === 1 ? "worried" : "calm"} />)}
  </Stage>
);
const statue = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[960, 825]} over={<><Chip text="HESSLE ROAD, HULL · 1906" o={ramp(c.abs, wf(150, "memorial") - 0.3)} /><Tag x={1490} y={215} text="PAID FOR BY PUBLIC DONATIONS" o={ramp(c.abs, wf(150, "donations") - 0.2)} size={28} /></>}>
    <HullStreet statue />
    <g style={{ filter: "grayscale(1) sepia(0.25) brightness(0.92)" }}><F k="fisher" x={960} y={694} s={0.95} mood="calm" holdR="none" rightArm={24} coat="#c9c2b0" hatColor="#c9c2b0" trim="#a8a294" beardColor="#a8a294" /></g>
    <F k="hullWife" x={420} y={1040} s={0.98} holdR="none" mood="worried" nod={10} rightArm={osc(c.sec, 2, 40, 60)} />
    <F k="fisher" x={1500} y={1045} s={1.02} facing={-1} holdR="none" mood="worried" rightArm={osc(c.sec, 2, 120, 140)} />
    <F k="worker" x={180} y={1050} s={0.95} hat="none" hair="parted" hairColor="#5a3a22" holdR="none" mood="worried" nod={10} leftArm={40} rightArm={osc(c.sec, 2.4, 36, 50)} />
  </Stage>
);

export const p6: Shot[] = [
  { b: 125, kind: "draw", note: "Searchlights snap on from the battleships and pin a trawler", draw: lightsOn, sfx: [[0.3, "pin"]] },
  { b: 126, kind: "draw", note: "Side by side in the fog: HULL TRAWLER / TORPEDO BOAT", draw: lookalike },
  { b: 127, kind: "draw", note: "The battle line opens fire on the trawlers", draw: (c: Ctx) => line(c, <Tag x={960} y={120} text="OPEN FIRE" o={ramp(c.abs, wf(127, "opened") - 0.2)} size={44} />), sfx: [[0.35, "gun"], [0.7, "gun"]] },
  { b: 128, kind: "draw", note: "Politovsky writes: “What it was, words fail to describe!”", draw: (c: Ctx) => <Letter c={c} night size={52} lines={["“What it was,", "words fail to describe!”"]} at={[wf(128, "what"), wf(128, "words")]} /> },
  { b: 129, kind: "draw", note: "One small steamer rolls helplessly under shell after shell; “ALL THE SHIPS OF OUR DIVISION WERE ABLAZE”", draw: helpless, sfx: [[0.1, "gun"], [0.45, "gun"], [0.8, "gun"]] },
  { b: 130, kind: "draw", note: "“Imagine the feelings of the people in these ships! They were, no doubt, fishermen.”", draw: (c: Ctx) => <Letter c={c} night size={44} lines={["“Imagine the feelings of", "the people in these ships!", "… They were, no doubt,", "fishermen.”"]} at={[wf(130, "Imagine"), wf(130, "people"), wf(131, "They"), wf(131, "fishermen")]} /> },
  { b: 132, kind: "draw", note: "Cutaway: the trawler is held by its net under water while shells fall; ABOUT 20 MINUTES / HELD IN PLACE BY THEIR NETS", draw: nets, sfx: [[0.3, "splash"], [0.7, "gun"]] },
  { b: 133, kind: "draw", note: "Archive: 1904 postcard of the Dogger Bank shooting (public domain)", draw: (c: Ctx) => <Photo c={c} img="dogger_card.jpg" cap="A BRITISH POSTCARD OF THE ATTACK" sub="1904 · public domain" w={1160} h={670} x={720} focus={[0.5, 0.5]} zoom={1.06} mood="surprised" />, sfx: [[0.02, "archive"]] },
  { b: 134, kind: "card", note: "Host card: 500 shells from Oryol alone, by one account", title: "ONE BATTLESHIP: ORYOL", host: "r", mood: "surprised", body: { num: "500", caption: "shells fired, by one account" } },
  { b: 135, kind: "draw", note: "Aurora is caught in a searchlight and hit by her own fleet, Dmitrii Donskoi behind; TAKEN FOR THE ENEMY", draw: ownFleet, sfx: [[0.75, "gun"], [0.86, "gun"]] },
  { b: 136, kind: "draw", note: "Archive: Aurora, 1903 (public domain); HIT SEVERAL TIMES / 2 DEAD; host", draw: auroraPhoto, sfx: [[0.02, "archive"]] },
  { b: 138, kind: "draw", note: "Rozhestvensky signals CEASE FIRE, turns away; the burning trawlers fall astern; NO HELP SENT", draw: cease },
  { b: 139, kind: "draw", note: "The Crane sinks; GEORGE HENRY SMITH · SKIPPER / WILLIAM LEGGETT · THIRD HAND", draw: crane, sfx: [[0.1, "sea"]] },
  { b: 141, kind: "draw", note: "Fishermen care for a wounded man on deck, dusk; SEVERAL WOUNDED · A THIRD MAN DIED LATER", draw: wounded },
  { b: 142, kind: "draw", note: "Archive: the damaged trawlers back in St Andrew's Dock, Hull, 1904 postcard (public domain)", draw: (c: Ctx) => <Photo c={c} img="dogger_dock.jpg" cap="BACK IN ST ANDREW'S DOCK, HULL" sub="1904 postcard · public domain" w={1120} h={700} x={720} focus={[0.5, 0.5]} zoom={1.06} mood="grumpy" />, sfx: [[0.02, "archive"]] },
  { b: 142, at: wf(142, "Britain") - 0.4, kind: "draw", note: "Hessle Road, Hull: furious crowd, a newspaper front page: PIRATES", draw: hull, sfx: [[0.72, "archive"]] },
  { b: 144, kind: "card", note: "Host card: 1902 — Britain and Japan, formal allies", title: "BRITAIN AND JAPAN", host: "r", mood: "smug", body: { num: "1902", caption: "a signed, formal alliance", still: true } },
  {
    b: 145, kind: "map", map: "vo", note: "Map: British cruisers shadow the Russian track down the Channel to Vigo; host",
    c0: [0, 50], z0: 4.6, c1: [-3, 47.5], z1: 4.7, host: "r", mood: "surprised", date: "Late October 1904",
    layers: [
      { city: PL.hull, label: "Hull", dx: -80, dy: -6, at: 0.02 },
      { route: track("vigo"), color: P.gold, at: 0.05, dur: 4 },
      { line: [[-1.1, 50.75], [-3.4, 49.5], [-6.6, 47.6], [-10.4, 44.4], [-10.2, 42.8]], color: P.crimson, w: 7, t: wf(145, "British") - 0.1, dur: 2 },
      { text: [-8.4, 49.6], label: "British cruisers", size: 38, color: "#ffd7d0", t: wf(145, "British") },
      { city: PL.vigo, label: "Vigo", dx: 20, dy: 34, t: wf(145, "Spain") - 0.4 },
    ],
  },
  { b: 146, kind: "draw", note: "France stands between Russia and Britain; then the commission's table in Paris", draw: paris },
  { b: 147, at: wf(147, "later") - 0.3, kind: "card", note: "Host card: £66,000 paid to the fishermen and their families", title: "RUSSIA PAYS", host: "r", mood: "grumpy", body: { num: "£66,000", caption: "to the fishermen and their families", still: true } },
  { b: 148, kind: "draw", note: "On the quay at Vigo officers with suitcases wave as the fleet leaves; LEFT BEHIND AS WITNESSES", draw: vigo },
  { b: 149, kind: "card", note: "Host card: THE VERDICT — no torpedo boats that night; the firing was not justified", title: "THE COMMISSION'S VERDICT", host: "r", mood: "smug", body: { list: ["No torpedo boats on the Dogger Bank", "The firing was not justified"] } },
  { b: 150, kind: "draw", note: "Hull: the fishermen's memorial on Hessle Road, people bow; PAID FOR BY PUBLIC DONATIONS", draw: statue },
  { b: 152, kind: "close", note: "Host close-up: BRITAIN NEVER FIRED A SHOT", heading: "BRITAIN NEVER FIRED A SHOT", mood: "smug" },
];
void Destroyer; void TITLE;
