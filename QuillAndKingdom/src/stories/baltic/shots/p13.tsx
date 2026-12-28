// Part 13 (30:00–32:30) = chapter 8 "Twenty-Four Hours at Tsushima": the sighting, the turn, crossing the T, the loss of
// Oslyabya and Knyaz Suvorov, Politovsky's end (b308–b333).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { BattleSmoke, Bridge, Cabin, CabinDesk, Destroyer, F, Flag, INK, Narrator, Photo, Sea, SeaFront, SeaSky, Splash, Stage, Tag, Tags, Warship, lerp, osc, ramp, wf } from "../draw";
import { Blast } from "../sets2";
import { Hammock } from "../sets4";
import { Sinking, Torpedo } from "../sets5";
import { Bandage, PlanSea, PlanText, TopShip, along } from "../sets6";

const signal = (c: Ctx) => {
  const k = ramp(c.abs, wf(309, "raised") - 0.5, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 892]} over={<Tags c={c} t={[[700, 130, "THE FATE OF THE EMPIRE IS AT STAKE", wf(309, "fate"), 34], [700, 215, "EVERY MAN: DO YOUR UTMOST", wf(309, "utmost") - 0.8, 34]]} />}>
      <SeaSky mood="day" hy={600} /><Warship x={300} y={650} s={0.28} navy="jp" kind="mikasa" sec={c.sec} /><SeaFront mood="day" y0={690} sec={c.sec} rows={3} />
      <Bridge night={false} />
      <line x1={1610} y1={1000} x2={1610} y2={40} stroke={INK} strokeWidth={22} /><line x1={1610} y1={1000} x2={1610} y2={40} stroke="#a8733f" strokeWidth={12} />
      <Flag x={1600} y={lerp(700, 260, k)} kind="z" w={300} sec={c.sec} />
      <F k="togo" x={760} y={1058} s={1.2} mood="stern" rightArm={osc(c.sec, 2.4, 60, 100)} />
      <F k="jpSailor" x={1110} y={1058} s={1} holdR="none" rightArm={osc(c.sec, 0.6, 110, 160)} mood="stern" />
    </Stage>
  );
};
const bunched = (c: Ctx) => {
  const d = c.sec * 9;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<><Tags c={c} t={[[960, 110, "TWO COLUMNS, BUNCHED TOGETHER", wf(311, "bunched") - 0.2, 36], [960, 1010, "MASKING EACH OTHER'S GUNS", wf(311, "masking"), 36]]} /><Narrator c={c} mood="grumpy" side="l" /></>}>
      <PlanSea sec={c.sec} />
      {[0, 1, 2, 3].map((i) => <TopShip key={i} x={lerp(860, 940, c.t) + d - i * 14} y={330 + i * 160} a={-78 + 3 * Math.sin(i + c.sec * 0.4)} s={1.05} navy="ru" wake={false} />)}
      {[0, 1, 2, 3, 4].map((i) => <TopShip key={i} x={lerp(1180, 1080, c.t) + d - i * 12 + 14 * Math.sin(i * 2)} y={300 + i * 142} a={-84 + 6 * Math.sin(i * 1.7)} s={0.95} navy="ru" wake={false} />)}
      <PlanText x={1420} y={420} text="RUSSIAN FLEET" size={38} />
    </Stage>
  );
};
const opens = (c: Ctx) => {
  const u = c.abs - wf(312, "fired") + 0.1;
  return (
    <Sea c={c} mood="battle" hy={560} y0={905} z1={1.05} over={<Tags c={c} t={[[960, 120, "ABOUT 1:50 P.M.", wf(312, "ten") - 0.1, 40], [960, 1010, "SUVOROV OPENS FIRE · 7,000 YARDS", wf(312, "fired"), 36]]} />}>
      {[1405, 1595, 1785].map((x, i) => <Warship key={x} x={x - c.sec * 5} y={612} s={0.16} navy="jp" kind="mikasa" facing={-1} sec={c.sec + i} />)}
      <Splash x={1400} y={640} t={u - 0.9} s={0.42} /><Splash x={1600} y={650} t={u - 1.4} s={0.42} />
      <Warship x={680 + c.sec * 8} y={870} s={1.1} kind="borodino" sec={c.sec} fire={u > 0 ? Math.max(0, 1 - ((u % 1.8) / 1.8) * 4) : 0} elev={14} />
    </Sea>
  );
};
const order = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.08} focus={[900, 934]} over={<Tag x={960} y={130} text="TOGO TAKES A RISK" o={ramp(c.abs, wf(313, "risk") - 0.3)} size={46} />}>
    <SeaSky mood="day" hy={600} /><Warship x={1690} y={640} s={0.24} facing={-1} sec={c.sec} /><SeaFront mood="day" y0={690} sec={c.sec} rows={3} /><Bridge night={false} />
    <F k="togo" x={860} y={1058} s={1.25} mood="stern" rightArm={lerp(40, 118, ramp(c.sec, 0.5, 0.6))} /><F k="jpSailor" x={1250} y={1058} s={1} facing={-1} holdR="none" mood="surprised" rightArm={osc(c.sec, 1, 60, 90)} />
  </Stage>
);
// the turn: south-west down the picture, then round one point to the east-north-east
const TURN: [number, number][] = [[1500, -560], [820, 330], [770, 400], [762, 450], [790, 486], [850, 490], [1900, 330]];
const turnShot = (c: Ctx) => {
  const lead = 560 + c.sec * 95;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[800, 500]} over={<><Tags c={c} t={[[1370, 925, "ONE AFTER ANOTHER, AT THE SAME SPOT", wf(314, "one"), 34], [1370, 1010, "ABOUT 15 MINUTES IN DANGER", wf(315, "fifteen"), 36]]} /><Narrator c={c} mood="surprised" side="l" /></>}>
      <PlanSea sec={c.sec} />
      <g opacity={ramp(c.abs, wf(314, "same") - 0.3)}><circle cx={775} cy={440} r={92 + 8 * Math.sin(c.sec * 5)} fill="#dc3b33" opacity={0.28} /><circle cx={775} cy={440} r={92 + 8 * Math.sin(c.sec * 5)} fill="none" stroke="#ff6b5e" strokeWidth={8} strokeDasharray="22 14" /></g>
      {Array.from({ length: 12 }, (_, i) => { const p = along(TURN, lead - i * 175); return <TopShip key={i} x={p.x} y={p.y} a={p.a} s={0.86} navy="jp" hi={i === 0} />; })}
      {[0, 1, 2, 3, 4].map((i) => <g key={i}><TopShip x={560 + i * 14 + c.sec * 3} y={820 + i * 120 - c.sec * 6} a={-72} s={0.86} navy="ru" /><TopShip x={780 + i * 14 + c.sec * 3} y={850 + i * 120 - c.sec * 6} a={-72} s={0.86} navy="ru" /></g>)}
      {[0, 1, 2, 3].map((i) => { const u = (c.sec * 0.7 + i * 0.25) % 1; return c.abs > wf(315, "Russians") - 0.4 ? <circle key={i} cx={lerp(600 + (i % 2) * 210, 775 + 40 * Math.sin(i * 3), u)} cy={lerp(800, 440, u)} r={9} fill="#ffd84a" stroke={INK} strokeWidth={3} /> : null; })}
    </Stage>
  );
};
const mikasaHit = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.05} over={<Tags c={c} t={[[960, 120, "MIKASA: HIT AGAIN AND AGAIN", wf(316, "hit") - 0.1, 38], [960, 1010, "NOT ENOUGH TO PUNISH THE TURN", wf(317, "enough") - 0.2, 36]]} />}>
    <Warship x={260} y={620} s={0.3} navy="jp" kind="mikasa" sec={c.sec} />
    <Warship x={940 + c.sec * 14} y={870} s={1.05} navy="jp" kind="mikasa" sec={c.sec} damage={Math.min(0.36, c.sec * 0.2)} />
    {[0.2, 1.1, 2].map((a, i) => <Blast key={a} x={760 + i * 210} y={670 - (i % 2) * 70} s={0.55} t={c.sec - a} />)}
    {[[300, 850, 0], [1660, 830, 0.9], [1480, 900, 1.7]].map(([x, y, p]) => <Splash key={x} x={x} y={y} t={(c.sec + p) % 2.5} s={0.8} />)}
  </Sea>
);
const steaming = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.05} over={<Tag x={960} y={130} text="TOGO CROSSES AHEAD OF THEM" o={ramp(c.abs, wf(318, "across") - 0.2)} size={38} />}>
    {[-60, 420, 900, 1380].map((x, i) => <Warship key={x} x={x + c.sec * 34} y={640} s={0.4} navy="jp" kind={i > 1 ? "mikasa" : "jcruiser"} sec={c.sec + i} smoke={1.2} />)}
    <Warship x={1040 + c.sec * 44} y={870} s={0.98} navy="jp" kind="mikasa" sec={c.sec} smoke={1.2} />
  </Sea>
);
const crossT = (c: Ctx) => {
  const f = ramp(c.abs, wf(319, "broadsides") - 0.5), g = ramp(c.abs, wf(319, "Russian") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 480]} over={<><Tags c={c} t={[[960, 100, "CROSSING THE T", wf(319, "crossing") - 0.1, 48], [1480, 560, "FULL BROADSIDES", wf(319, "broadsides"), 32], [1480, 850, "BARELY FIRE BACK", wf(319, "barely"), 32]]} /><Narrator c={c} mood="surprised" side="l" /></>}>
      <PlanSea sec={c.sec} />
      <g opacity={ramp(c.abs, wf(319, "crossing") - 0.1) * 0.5} stroke={P.gold} strokeWidth={46} strokeLinecap="round"><line x1={330} y1={300} x2={1590} y2={300} /><line x1={960} y1={330} x2={960} y2={1000} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const x = 1480 - i * 220 + c.sec * 10; return <g key={i}>{f > 0 && [0, 1].map((k) => { const u = (c.sec * 0.9 + i * 0.17 + k * 0.5) % 1; return <circle key={k} cx={lerp(x, 960 + (i - 2.5) * 16, u)} cy={lerp(330, 500, u)} r={10} fill="#ffd84a" stroke={INK} strokeWidth={3} opacity={f} />; })}<TopShip x={x} y={300} a={0} s={1.05} navy="jp" />{f > 0 && Math.sin(c.sec * 7 + i * 2) > 0.2 && <circle cx={x + 34} cy={334} r={16} fill="#ff9a2e" stroke="#d8481f" strokeWidth={4} />}</g>; })}
      {[0, 1, 2, 3].map((i) => <TopShip key={i} x={960 + i * 6} y={545 + i * 150} a={-90} s={1.05} navy="ru" hit={i === 0 ? f * (0.6 + 0.4 * Math.sin(c.sec * 8)) : 0} />)}
      {[1, 2, 3].map((i) => <path key={i} d={`M ${1016 + i * 6} ${545 + i * 150 - 20} l 40 40 m 0 -40 l -40 40`} stroke="#ff6b5e" strokeWidth={10} strokeLinecap="round" opacity={g} />)}
    </Stage>
  );
};
const targets = (c: Ctx) => {
  const ring = (x: number, y: number, a: number) => { const o = ramp(c.abs, a, 0.4); return <g opacity={o} transform={`translate(${x} ${y}) scale(${1.5 - 0.5 * o})`} fill="none" stroke={P.crimson} strokeWidth={11}><circle r={240} /><path d="M -290 0 L -190 0 M 190 0 L 290 0 M 0 -290 L 0 -190 M 0 190 L 0 290" /></g>; };
  return (
    <Sea c={c} mood="battle" hy={560} y0={905} z1={1.04} over={<Tags c={c} t={[[500, 1010, "KNYAZ SUVOROV", wf(320, "Knyaz"), 36], [1430, 1010, "OSLYABYA", wf(320, "Oslyabya"), 36]]} />} front={<>{ring(500, 700, wf(320, "Knyaz") - 0.4)}{ring(1430, 700, wf(320, "Oslyabya") - 0.4)}</>}>
      <Warship x={972} y={608} s={0.16} kind="oldbb" sec={c.sec} />
      <Warship x={500} y={860} s={0.8} kind="borodino" sec={c.sec} /><Warship x={1430} y={860} s={0.8} kind="oslyabya" sec={c.sec + 1} />
    </Sea>
  );
};
const oslPhoto = (c: Ctx) => <Photo c={c} img="oslyabya.jpg" cap="THE BATTLESHIP OSLYABYA" sub="public domain" w={1160} h={750} x={760} zoom={1.12} mood="grumpy" />;
const oslSink = (c: Ctx) => {
  const v = wf(323, "poured") - 0.3, k = Math.min(1, Math.max(0, (c.abs - v) / 4.2)), u = c.sec;
  return (
    <Sea c={c} mood="battle" hy={560} y0={905} z1={1.06} focus={[1100, 680]} over={<Tags c={c} t={[[960, 120, "BOW TORN OPEN", wf(322, "bow") - 0.2, 38], [960, 205, "SHE LISTS… AND ROLLS OVER", wf(323, "listed") - 0.1, 36]]} />}>
      <Warship x={260} y={630} s={0.28} sec={c.sec} /><BattleSmoke k={0.7} sec={c.sec} y={480} />
      <Sinking x={960} y={870} s={1.05} kind="oslyabya" sec={c.sec} k={k * 0.62} tilt={70} damage={Math.min(0.7, u * 0.25)} />
      {k < 0.3 && <><Blast x={1330} y={800} s={0.8} t={u - 0.3} /><Blast x={1240} y={740} s={0.6} t={u - 1.6} /></>}<Splash x={1520} y={870} t={(u * 0.9) % 2.5} s={0.8} />
    </Sea>
  );
};
const oslGone = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={880} z1={1.05} over={<><Tags c={c} t={[[800, 120, "ABOUT 3:10 P.M.", wf(324, "ten") - 0.1, 40], [800, 205, "BY MANY ACCOUNTS: FIRST SUNK BY GUNFIRE ALONE", wf(324, "accounts") - 0.2, 32]]} /><Narrator c={c} mood="grumpy" /></>}
    front={<g>{[[380, 900], [760, 960], [1080, 910], [1330, 980]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y + 5 * Math.sin(c.sec * 1.8 + i)}) rotate(${6 * Math.sin(c.sec + i)})`} stroke={INK} strokeWidth={5}>{i % 2 ? <><circle r={40} fill="#fbfaf6" /><circle r={19} fill="#2f6fa8" /><path d="M -38 -8 L -20 -4 M 38 -8 L 20 -4 M -8 -38 L -4 -20" stroke="#c8202a" strokeWidth={12} /></> : <rect x={-70} y={-13} width={140} height={26} fill="#a8733f" />}</g>)}</g>}>
    <Sinking x={960} y={850} s={0.95} kind="oslyabya" sec={c.sec} k={lerp(0.74, 1, Math.min(1, c.sec / 3.5))} tilt={78} depth={620} damage={0.7} />
    <Destroyer x={420 + c.sec * 14} y={650} s={0.5} navy="ru" sec={c.sec} wake={0.8} />
  </Sea>
);
// ---------------------------------------------------------------- b325–b333: the flagship, Politovsky, Kamchatka
const burning = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.07} over={<Tag x={960} y={120} text="KNYAZ SUVOROV: BURNING END TO END" o={ramp(c.abs, wf(325, "burned") - 0.3)} size={38} />}>
    <BattleSmoke k={0.8} sec={c.sec} y={430} /><Warship x={960} y={870} s={1.15} kind="borodino" sec={c.sec} damage={lerp(0.5, 0.84, c.t)} smoke={1} roll={-2} />
    <Splash x={250} y={870} t={(c.sec * 0.9) % 2.4} s={0.9} /><Blast x={820} y={640} s={0.7} t={c.sec - 1} /><Blast x={1180} y={610} s={0.7} t={c.sec - 2.7} />
  </Sea>
);
const wounded = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.06} focus={[960, 839]} over={<Tags c={c} t={[[960, 120, "MASTS GONE · STEERING WRECKED", wf(326, "masts") - 0.1, 36], [960, 205, "ROZHESTVENSKY WOUNDED", wf(326, "wounded") - 0.3, 38]]} />}>
    <SeaSky mood="battle" hy={600} /><BattleSmoke k={0.9} sec={c.sec} y={420} /><SeaFront mood="battle" y0={650} sec={c.sec} rows={2} /><Bridge night={false} />
    <g stroke={INK} strokeWidth={7}><path d="M 1500 1000 L 1760 330" stroke={INK} strokeWidth={30} /><path d="M 1500 1000 L 1760 330" stroke="#8a919c" strokeWidth={17} /><path d="M 190 830 l 50 -70 l 60 40 l 40 -60 l 34 90 z" fill="#2a2c34" /></g>
    <F k="ruSailor" x={720} y={1055} s={1.05} holdR="none" rightArm={84} leftArm={30} mood="worried" walk={c.sec * 3} />
    <g transform="rotate(-9 960 1050)"><F k="rozh" x={960} y={1055} s={1.15} hat="none" mood="worried" rightArm={24} leftArm={64} glass={undefined} /><Bandage x={960} y={1055} s={1.15} /></g>
    <F k="ruSailor" x={1230} y={1055} s={1.05} facing={-1} holdR="none" rightArm={84} leftArm={30} mood="worried" walk={c.sec * 3 + 1} />
  </Stage>
);
const takeOff = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.06} focus={[1000, 700]} over={<Tag x={960} y={120} text="TAKEN OFF BY A DESTROYER" o={ramp(c.abs, wf(327, "destroyer") - 0.2)} size={38} />}>
    <BattleSmoke k={0.6} sec={c.sec} y={430} /><Warship x={820} y={820} s={1} kind="borodino" sec={c.sec} damage={0.95} smoke={0.8} roll={-3} />
    <Destroyer x={lerp(1900, 1180, ramp(c.sec, 0, 3.4))} y={890} s={1.05} facing={-1} navy="ru" sec={c.sec} wake={1 - ramp(c.sec, 2, 1.4)} />
  </Sea>
);
const torpedoed = (c: Ctx) => {
  const v = wf(328, "torpedo") - 0.2;
  return (
    <Sea c={c} mood="dusk" hy={560} y0={1010} z1={1.05} over={<Tag x={960} y={120} text="FINISHED BY TORPEDO BOATS" o={ramp(c.abs, v)} size={38} />}>
      {[1500, 1740].map((x, i) => <Destroyer key={x} x={x - c.sec * 18} y={680 + i * 130} s={0.6} facing={-1} tb navy="jp" sec={c.sec + i} wake={1} />)}
      <Sinking x={620} y={850} s={0.95} kind="borodino" sec={c.sec} damage={1} smoke={0.7} k={Math.min(0.6, Math.max(0, (c.abs - v - 0.8) / 4))} tilt={-54} />
      <Torpedo x={Math.max(980, 1420 - c.sec * 150)} y={900} a={180} s={0.7} sec={c.sec} /><Blast x={860} y={820} s={0.9} t={c.abs - v - 0.6} />
    </Sea>
  );
};
const nobody = (c: Ctx) => (
  <Sea c={c} mood="dusk" hy={560} y0={800} z1={1.06} over={<Tag x={960} y={130} text="NOBODY LEFT ABOARD SURVIVED" o={ramp(c.abs, wf(329, "Nobody"))} size={38} />}
    front={<g transform={`translate(960 ${910 + 7 * Math.sin(c.sec * 1.7)}) rotate(${5 * Math.sin(c.sec * 1.2)}) scale(1.5)`} stroke={INK} strokeWidth={5}><path d="M -92 -6 Q -104 -54 0 -58 Q 104 -54 92 -6 Z" fill="#fbfaf6" /><path d="M -84 -6 L 84 -6 L 80 22 L -80 22 Z" fill="#141414" /><path d="M 80 14 q 60 10 96 34" fill="none" stroke="#141414" strokeWidth={13} /><path d="M -120 26 Q 0 44 120 26" fill="none" stroke="#dff0fa" strokeWidth={8} /></g>}><g /></Sea>
);
const emptyDesk = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.12} focus={[760, 994]} over={<Tag x={1520} y={130} text="EUGENE POLITOVSKY" o={ramp(c.abs, wf(330, "Politovsky") - 0.1)} size={36} />}>
    <Cabin sec={c.sec} port={[985, 330]} heat={1.2} /><g transform="translate(-80 0)"><CabinDesk sec={c.sec} /></g>
    <F k="wife" x={1560} y={1060} s={1.15} facing={-1} mood="worried" rightArm={osc(c.sec, 2.4, 54, 66)} nod={osc(c.sec, 2.4, 4, 12)} />
  </Stage>
);
const sickbay = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.07} focus={[900, 870]} over={<Tags c={c} t={[[620, 130, "“HOW ARE THINGS GOING?”", wf(331, "How"), 38], [1300, 215, "“VERY BADLY.”", wf(332, "Very"), 44]]} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#6a5a4e" /><rect x={-60} y={230} width={2040} height={34} fill="#5c6470" stroke={INK} strokeWidth={5} />
    {[140, 1500, 1820].map((x) => <rect key={x} x={x} y={264} width={26} height={700} fill="#8a8274" stroke={INK} strokeWidth={5} />)}
    <rect x={-60} y={940} width={2040} height={260} fill="#5a4432" stroke={INK} strokeWidth={6} />
    <Hammock x={1674} y={680} w={320} sec={c.sec * 2}><g transform="rotate(-84) translate(0 110)"><F k="gunner" x={0} y={0} s={0.55} hat="none" mood="worried" leftArm={12} rightArm={12} /></g></Hammock>
    {[260, 195, 135, 80].map((q) => <circle key={q} cx={960} cy={330} r={q + 10 * Math.sin(c.sec * 11)} fill="#ffb347" opacity={0.08} />)}<path d={`M 960 264 L 960 310`} stroke={INK} strokeWidth={6} /><circle cx={960} cy={330} r={26} fill="#ffe9a8" stroke={INK} strokeWidth={5} />
    <F k="politovsky" x={640} y={1055} s={1.2} mood="worried" holdR="lantern" rightArm={osc(c.sec, 1.8, 54, 70)} />
    <F k="politovsky" x={1240} y={1055} s={1.2} facing={-1} hair="none" beard="captain" beardColor="#8a8078" mood="stern" holdR="none" rightArm={osc(c.sec, 2, 20, 50)} nod={c.abs > wf(332, "Very") - 0.2 ? osc(c.sec, 0.9, -7, 7) : 0} />
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(i * 171) % 1920} cy={270 + ((i * 97 + c.sec * 70) % 640)} r={5 + (i % 3) * 3} fill="#2a2220" opacity={0.4} />)}
  </Stage>
);
const kam = (c: Ctx) => (
  <Sea c={c} mood="battle" hy={560} y0={905} z1={1.05} over={<Tags c={c} t={[[960, 120, "KAMCHATKA, THE SHIP OF THE FALSE ALARM", wf(333, "Kamchatka"), 34], [960, 205, "SUNK", wf(333, "sunk") - 0.2, 42]]} />}>
    <Warship x={1620} y={640} s={0.32} kind="borodino" sec={c.sec} damage={0.9} /><BattleSmoke k={0.7} sec={c.sec} y={450} />
    <Sinking x={880} y={870} s={1.05} kind="repair" sec={c.sec} damage={Math.min(0.7, c.sec * 0.12)} k={Math.min(0.75, Math.max(0, (c.abs - wf(333, "caught")) / 4.6))} tilt={-40} />
    {[2.5, 4.6, 6].map((a, i) => <Blast key={a} x={700 + i * 190} y={740 - i * 20} s={0.7} t={c.sec - a} />)}<Splash x={1340} y={880} t={(c.sec * 0.9) % 2.5} s={0.85} /><Splash x={330} y={860} t={(c.sec * 0.9 + 1.2) % 2.5} s={0.75} />
  </Sea>
);

export const p13: Shot[] = [
  {
    b: 308, kind: "terrain", map: "bf-strait", note: "3D map: the two fleets meet in the strait, 27 May 1905, about 1:30 p.m.; host",
    cam: [{ at: 0, lon: 129.8, lat: 34.3, dist: 760, pitch: 62 }, { at: 1, lon: 130.0, lat: 34.5, dist: 560, pitch: 58 }], host: "r", mood: "surprised", date: "27 May 1905 · about 1:30 p.m.",
    layers: [
      { label: [127.9, 35.7], text: "KOREA", at: 0.03 }, { label: [130.7, 33.3], text: "JAPAN", at: 0.03 }, { label: [129.3, 34.35], text: "TSUSHIMA", size: 32, at: 0.03 },
      { route: [[128.2, 33.2], [129.2, 33.8], [129.9, 34.45]], color: P.gold, t: wf(308, "two") - 0.4, dur: 2 }, { route: [[128.9, 35.0], [129.7, 35.15], [130.1, 34.75]], color: P.crimson, t: wf(308, "two") - 0.1, dur: 2 },
      { pulse: PL.battle, color: P.crimson, t: wf(308, "sighted") },
    ],
  },
  { b: 309, kind: "draw", note: "Mikasa hoists the Z flag; EVERY MAN: DO YOUR UTMOST", draw: signal, sfx: [[0.3, "pin"]] },
  { b: 310, kind: "draw", note: "From above: the Russian columns bunched together, MASKING EACH OTHER'S GUNS; host", draw: bunched },
  { b: 312, kind: "draw", note: "Suvorov fires first; ABOUT 1:50 P.M. / 7,000 YARDS", draw: opens, sfx: [[0.5, "gun"], [0.85, "gun"]] },
  { b: 313, kind: "draw", note: "Togo raises his arm for the turn; TOGO TAKES A RISK", draw: order },
  { b: 314, kind: "draw", note: "From above: the Japanese ships turn one after another at the same spot; ABOUT 15 MINUTES IN DANGER; host", draw: turnShot, sfx: [[0.6, "gun"], [0.8, "gun"]] },
  { b: 316, kind: "draw", note: "Mikasa under fire; NOT ENOUGH TO PUNISH THE TURN", draw: mikasaHit, sfx: [[0.1, "gun"], [0.4, "splash"]] },
  { b: 318, kind: "draw", note: "Togo's faster line steams across the Russian heads", draw: steaming, sfx: [[0.1, "sea"]] },
  { b: 319, kind: "draw", note: "From above: CROSSING THE T — full broadsides against ships that can barely fire back; host", draw: crossT, sfx: [[0.35, "gun"], [0.55, "gun"], [0.8, "gun"]] },
  { b: 320, kind: "draw", note: "The two targets: KNYAZ SUVOROV and OSLYABYA in gun-sight rings", draw: targets, sfx: [[0.55, "pin"], [0.8, "pin"]] },
  { b: 321, kind: "draw", note: "Archive: the battleship Oslyabya (public domain); host", draw: oslPhoto, sfx: [[0.02, "archive"]] },
  { b: 322, kind: "draw", note: "Oslyabya's bow is torn open, she lists and rolls over", draw: oslSink, sfx: [[0.1, "gun"], [0.3, "gun"], [0.7, "splash"]] },
  { b: 324, kind: "draw", note: "Wreckage where Oslyabya sank; ABOUT 3:10 P.M. / FIRST SUNK BY GUNFIRE ALONE (by many accounts); host", draw: oslGone, sfx: [[0.1, "splash"]] },
  { b: 325, kind: "draw", note: "Knyaz Suvorov burns from end to end", draw: burning, sfx: [[0.2, "gun"], [0.55, "gun"]] },
  { b: 326, kind: "draw", note: "On the wrecked bridge two sailors hold up the wounded Rozhestvensky", draw: wounded },
  { b: 327, kind: "draw", note: "A destroyer comes alongside the burning flagship", draw: takeOff, sfx: [[0.4, "sea"]] },
  { b: 328, kind: "draw", note: "Dusk: Japanese torpedo boats finish Suvorov", draw: torpedoed, sfx: [[0.7, "gun"]] },
  { b: 329, kind: "draw", note: "A sailor's cap floats on the evening sea; NOBODY LEFT ABOARD SURVIVED", draw: nobody },
  { b: 330, kind: "draw", note: "His empty desk; his wife with a letter; EUGENE POLITOVSKY", draw: emptyDesk },
  { b: 331, kind: "draw", note: "The sick bay: “How are things going?” — “Very badly.”", draw: sickbay },
  { b: 333, kind: "draw", note: "The repair ship Kamchatka, the ship of the false alarm, is hit and sinks", draw: kam, sfx: [[0.3, "gun"], [0.6, "gun"], [0.85, "splash"]] },
];
