// Part 5 (10:00–12:30) = the siege of 1453: Urban's great gun, the odds, the guns and the night repairs, the chain, the
// 20 April sea fight, ships over the hill, the final assault, the fall, Hagia Sophia, "Fatih" (chapter 6 opens at 10:36).
// Archive: Le Tavernier's siege miniature (after 1455), a modern statue of Constantine XI, Zonaro's Entry of Mehmed II.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Cannon, Chip, CityMap, CityWall, Fig, Flames, HagiaSophia, Horse, Ladder, Narrator, Ox, Paving, Photo, Ship, Sky, Smoke, Stage, Tag, INK,
  lerp, look, osc, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b118: a gun so large it took dozens of oxen to pull
const bigGun = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 7);
  const dx = lerp(-300, 300, k);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="URBAN'S GREAT GUN" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1200} y={160} text="DOZENS OF OXEN TO PULL IT" o={ramp(c.abs, wf(118, "oxen") - 0.3)} size={30} />
      <Tag x={1200} y={230} text="BY CONTEMPORARY ACCOUNTS" o={ramp(c.abs, wf(118, "contemporary") - 0.3)} size={22} dark={false} />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={860} width={2040} height={280} fill="#c8b07a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${dx} 0)`}>
        <Cannon x={300} y={980} s={1.1} big />
        {[0, 1, 2, 3].map((i) => <Ox key={i} x={760 + i * 300} y={990 - (i % 2) * 10} s={0.6} gait={s * 5 + i} c={["#8a6a4a", "#6a5040", "#a0805a", "#7a5a3a"][i]} />)}
        <line x1={600} y1={900} x2={1700} y2={880} stroke="#6a4426" strokeWidth={5} />
        <Fig x={1880} y={1015} scale={0.5} {...look("ghazi")} walk={s * 5} holdR="pole" rightArm={60} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b122–b123: the great guns fire; the walls begin to break
const bombard = (c: Ctx) => {
  const s = c.sec;
  const shots = [wf(122, "fire") - 0.2, wf(123, "break") - 0.3];
  const flash = Math.max(...shots.map((t) => Math.max(0, 1 - Math.abs(c.abs - t) / 0.35)));
  const crack = ramp(c.abs, wf(123, "walls"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 620]} pan={[flash * 8, 0]} over={<Tag x={1300} y={150} text="THE WALLS BEGIN TO BREAK" o={crack} size={32} />}>
      <Sky id="cxSmoke" />
      <CityWall x={1400} y={880} w={1000} h={320} c="#c8b48a" crack={crack} seed={7} shake={flash * 6} />
      <Paving y={880} c="#c8b896" />
      <Cannon x={420} y={1000} s={0.95} big fire={flash} />
      {crack > 0 && <Smoke x={1200} y={600} s={0.9} sec={s} />}
      <Fig x={180} y={1015} scale={0.5} {...look("janissary")} holdR="torch" rightArm={osc(s, 1.2, 60, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b124–b125: from 6 April, day after day
const dayAfterDay = (c: Ctx) => {
  const s = c.sec;
  const f = Math.max(0, 1 - ((s % 1.8) / 0.3));
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[1100, 640]} over={<>
      <Chip text="FROM 6 APRIL 1453" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={160} text="DAY AFTER DAY" o={ramp(c.abs, wf(125, "Day") - 0.2)} size={32} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={1300} y={880} w={1100} h={320} c="#c8b48a" crack={1} seed={9} />
      <Paving y={880} c="#c8b896" />
      <Cannon x={360} y={1000} s={0.8} big fire={f} />
      <Cannon x={760} y={1010} s={0.6} fire={Math.max(0, 1 - (((s + 0.9) % 1.8) / 0.3))} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b126: night after night, the defenders fill the holes
const nightRepair = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={160} text="NIGHT AFTER NIGHT · EARTH, TIMBER, BARRELS" o={ramp(c.abs, wf(126, "earth") - 0.3)} size={30} />}>
      <Sky id="cxNight" />
      <CityWall x={960} y={880} w={1700} h={320} c="#8a8070" crack={1} seed={9} />
      <Paving y={880} c="#6a6458" />
      <Flames x={1600} y={860} s={0.45} sec={s} />
      <g transform="translate(600 880)">{[0, 1, 2].map((i) => <rect key={i} x={-60 + i * 50} y={-90 - (i % 2) * 40} width={46} height={90} rx={10} fill="#8a5a2a" stroke={INK} strokeWidth={4} />)}</g>
      <Fig x={lerp(300, 520, Math.min(1, s / 2))} y={1012} scale={0.54} {...look("byzSoldier")} holdR="none" walk={s < 2 ? s * 5 : undefined} leftArm={110} rightArm={110} lean={10} />
      <Fig x={900} y={1012} scale={0.54} {...look("byzFarmer")} holdR="shovel" rightArm={osc(s, 1, 40, 130)} lean={osc(s, 1, 6, 20)} />
      <Fig x={1180} y={1015} scale={0.52} {...look("villageMother")} leftArm={osc(s, 1.3, 90, 130)} rightArm={osc(s, 1.3, 90, 130, 1)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b127–b128: the chain across the Golden Horn
const chain = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1300, 400]} over={<>
      <Tag x={1100} y={140} text="A GREAT CHAIN ACROSS THE GOLDEN HORN" o={ramp(c.abs, wf(127, "chain") - 0.3)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <CityMap walls={1} chain={ramp(c.abs, wf(127, "chain") - 0.2, 0.6)} />
      {[0, 1, 2, 3].map((i) => <Ship key={i} x={1780 + (i % 2) * 70} y={500 + i * 90} s={0.16} sec={s + i} flag={P.crimson} oars />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b129: 20 April — four ships fight through the whole fleet
const seaFight = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 620]} over={<>
      <Chip text="20 APRIL 1453" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="FOUR SHIPS VS THE WHOLE FLEET" o={ramp(c.abs, wf(129, "four") - 0.2)} size={30} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={640} width={2040} height={500} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <Ship key={i} x={lerp(-200 + i * 160, 1300 + i * 160, k)} y={860 + (i % 2) * 70} s={0.55} sec={s + i} flag="#c8a02a" sail="#fbfaf6" />)}
      {Array.from({ length: 7 }, (_, i) => <Ship key={`o${i}`} x={150 + i * 270} y={720 + (i % 3) * 30} s={0.26} sec={s + i * 0.7} flag={P.crimson} oars />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b130: Mehmed rode his horse into the sea (eyewitness)
const intoSea = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[800, 640]} over={<Tag x={1240} y={160} text="ACCORDING TO AN EYEWITNESS" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={780} width={2040} height={360} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={760} width={500} height={60} fill="#d6c49a" stroke={INK} strokeWidth={4} />
      <Horse x={lerp(260, 700, Math.min(1, s / 2.5))} y={1000} s={0.8} c="#f0ece0" gait={s < 2.5 ? s * 9 : undefined} />
      <Fig x={lerp(260, 700, Math.min(1, s / 2.5)) + 8} y={1000 - 200} scale={0.44} {...look("mehmed")} pose="sit" holdR="none" rightArm={osc(s, 0.6, 100, 170)} mood="angry" />
      <rect x={-60} y={960} width={2040} height={180} fill="#3f7fc0" opacity={0.85} />
      {Array.from({ length: 4 }, (_, i) => <Ship key={i} x={1100 + i * 220} y={820 + (i % 2) * 40} s={0.3} sec={s + i} flag={P.crimson} oars />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b131–b132: the ships reach the harbour; the city cheers
const cheer = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={760} y={150} text="THE CITY CHEERED" o={ramp(c.abs, wf(132, "cheered") - 0.3)} size={32} />
      <Tag x={760} y={220} text="THE SULTAN NEEDED A NEW IDEA" o={ramp(c.abs, wf(132, "idea") - 0.4)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={960} y={760} w={1900} h={260} c="#c8b48a" gate={false} />
      <rect x={-60} y={760} width={2040} height={380} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={300 + i * 330} y={760 - 262} scale={0.34} {...look(i % 2 ? "byzFarmer" : "byzSoldier")} leftArm={osc(s + i, 0.6, 130, 170)} rightArm={osc(s + i, 0.6, 130, 170, 1)} mood="happy" />)}
      {[0, 1].map((i) => <Ship key={i} x={700 + i * 420} y={950} s={0.4} sec={s + i} flag="#c8a02a" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b134: ~70 ships hauled over the hill behind Galata
const overland = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(134, "hauled") - 0.3, 5);
  const path = (t: number) => {
    // Bosphorus (1820, 220) → over the hill behind Galata (1400, 80) → into the Golden Horn (1050, 330)
    const a = Math.min(1, t * 2);
    const b = Math.max(0, t * 2 - 1);
    return t < 0.5 ? [lerp(1820, 1400, a), lerp(220, 80, a)] : [lerp(1400, 1050, b), lerp(80, 330, b)];
  };
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1400, 300]} over={<>
      <Chip text="22 APRIL 1453" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={900} y={180} text="SOME 70 SHIPS OVER THE HILL" o={ramp(c.abs, wf(134, "seventy") - 0.3)} size={30} />
      <Narrator c={c} mood="happy" />
    </>}>
      <CityMap walls={1} chain={1}>
        <path d="M 1820 220 L 1400 80 L 1050 330" fill="none" stroke="#7a5232" strokeWidth={10} strokeDasharray="22 12" opacity={ramp(c.abs, wf(134, "rails") - 0.3)} />
        {[0, 0.12, 0.24, 0.36].map((d, i) => {
          const t = Math.max(0, Math.min(1, k - d));
          const [x, y] = path(t);
          return t > 0 ? <Ship key={i} x={x} y={y} s={0.12} sec={s + i} flag={P.crimson} oars /> : null;
        })}
      </CityMap>
    </Stage>
  );
};

// ---------------------------------------------------------------- b135: Le Tavernier's miniature — ships inside the harbour
const tavernier = (c: Ctx) => (
  <Photo c={c} img="siege_1453.jpg" cap="THE SIEGE OF 1453 · SHIPS CARRIED OVERLAND" sub="Jean Le Tavernier, after 1455 · Commons, public domain" w={700} h={880} x={780} focus={[0.45, 0.6]} zoom={1.25} mood="surprised">
    <Tag x={780} y={1050} text="ENEMY SHIPS INSIDE THE HARBOUR" o={ramp(c.abs, wf(135, "inside") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b136: before dawn, 29 May — the final assault
const assault = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.07} focus={[1000, 560]} over={<Chip text="BEFORE DAWN · 29 MAY 1453" o={ramp(c.abs, c.from + 0.2)} />}>
      <Sky id="cxNight" />
      <CityWall x={1200} y={880} w={1400} h={330} c="#8a8070" crack={1} seed={9} />
      <Paving y={880} c="#5a5448" />
      <Ladder x={760} y={880} h={340} lean={70} />
      <Ladder x={1350} y={880} h={340} lean={60} />
      <Flames x={1700} y={860} s={0.5} sec={s} />
      {[0, 1, 2, 3, 4].map((i) => <Fig key={i} x={lerp(-200, 260 + i * 170, Math.min(1, (s - i * 0.3) / 2.5))} y={1012} scale={0.5} {...look(i % 2 ? "janissary" : "ghazi")} walk={s * 6} rightArm={osc(s + i, 0.8, 90, 160)} holdR="sword" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b138: a Genoese commander wounded and carried away
const wounded = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={1100} y={160} text="A GENOESE COMMANDER WOUNDED · HIS MEN LOST HEART" o={ramp(c.abs, wf(138, "wounded") - 0.3)} size={26} />}>
      <Sky id="cxNight" />
      <CityWall x={960} y={880} w={1900} h={300} c="#8a8070" gate={false} />
      <Paving y={880} c="#5a5448" />
      <g transform={`translate(${lerp(0, 700, k)} 0)`}>
        <Fig x={720} y={1012} scale={0.52} {...look("byzSoldier")} walk={s * 4} leftArm={120} rightArm={120} />
        <Fig x={980} y={1012} scale={0.52} {...look("byzSoldier")} walk={s * 4 + 1} leftArm={120} rightArm={120} />
        <g transform="translate(850 790) rotate(-90)"><Fig x={0} y={0} scale={0.46} {...look("knight")} hat="helmet" hatColor={P.crimson} holdR="none" mood="worried" /></g>
      </g>
      <Fig x={360} y={1015} scale={0.5} {...look("knight")} leftArm={osc(s, 1.6, 40, 80)} nod={10} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b139–b140: Ottoman soldiers on the walls; the defence collapses
const onWalls = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={150} text="THE DEFENCE COLLAPSED" o={ramp(c.abs, wf(140, "collapsed") - 0.3)} size={34} />}>
      <Sky id="cxDusk" />
      <CityWall x={960} y={880} w={1900} h={330} c="#a8987a" crack={1} seed={9} />
      <Paving y={880} c="#8a7a66" />
      {[0, 1, 2].map((i) => <Fig key={i} x={560 + i * 380} y={880 - 332} scale={0.38} {...look("janissary")} holdR="sword" rightArm={osc(s + i, 0.9, 110, 170)} mood="angry" />)}
      <g transform="translate(1520 548)"><line x1={0} y1={0} x2={0} y2={-180} stroke={INK} strokeWidth={6} /><path d={`M 0 -180 Q 60 ${-170 + Math.sin(s * 4) * 8} 120 -160 L 120 -110 Q 60 ${-120 + Math.sin(s * 4) * 8} 0 -110 Z`} fill={P.crimson} stroke={INK} strokeWidth={4} /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b141–b142: Constantine XI (modern statue, CC0)
const constantineStatue = (c: Ctx) => (
  <Photo c={c} img="constantine11.jpg" cap="CONSTANTINE XI · A MODERN STATUE" sub="Photo: Vouliagmeni · Commons, CC0" w={660} h={860} x={780} focus={[0.5, 0.35]} zoom={1.15} mood="grumpy">
    <Tag x={780} y={1050} text="HIS BODY WAS NEVER IDENTIFIED WITH CERTAINTY" o={ramp(c.abs, wf(142, "never") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b144: Mehmed rides to Hagia Sophia (Zonaro)
const zonaro = (c: Ctx) => (
  <Photo c={c} img="mehmed_entry.jpg" cap="MEHMED II ENTERS THE CITY" sub="Fausto Zonaro, c. 1903 · imagined 450 years later · public domain" w={760} h={860} x={780} focus={[0.6, 0.45]} zoom={1.15} mood="surprised">
    <Tag x={780} y={1050} text="TO HAGIA SOPHIA" o={ramp(c.abs, wf(144, "Hagia") - 0.3)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b145–b146: a mosque — minarets later
const minarets = (c: Ctx) => {
  const m = ramp(c.abs, wf(146, "minarets") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={140} text="CHURCH → MOSQUE · 1453" o={ramp(c.abs, wf(145, "mosque") - 0.3)} size={34} />
      <Tag x={960} y={215} text="MOSAICS PLASTERED · MINARETS ADDED LATER" o={ramp(c.abs, wf(146, "plastered") - 0.3)} size={24} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <g opacity={1 - m}><HagiaSophia x={960} y={900} s={0.75} minarets={0} /></g>
      <g opacity={m}><HagiaSophia x={960} y={900} s={0.75} minarets={4} /></g>
      <Paving y={900} c="#d8cdb6" />
    </Stage>
  );
};

export const p5: Shot[] = [
  { b: 118, kind: "draw", note: "Four oxen haul Urban's giant bronze gun across a plain; DOZENS OF OXEN TO PULL IT / BY CONTEMPORARY ACCOUNTS", draw: bigGun },
  {
    b: 119,
    kind: "terrain",
    note: "3D map of the straits: red arrows from the west close on Constantinople; SPRING 1453; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 28.6, lat: 40.75, dist: 240, pitch: 58 },
      { at: 1, lon: 28.9, lat: 40.95, dist: 170, pitch: 62 },
    ],
    date: "APRIL 1453",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[26.6, 41.6], [27.8, 41.2], [28.85, 41.03]], color: P.crimson, dash: false, w: 11, at: 0.05, dur: 1.6 },
      { route: [[27.4, 40.9], [28.3, 41.0], [28.88, 40.99]], color: P.crimson, dash: false, w: 11, at: 0.2, dur: 1.6 },
      { city: PL.istanbul, text: "CONSTANTINOPLE", capital: true, at: 0.1 },
      { city: PL.edirne, text: "EDIRNE", at: 0.05 },
    ],
  },
  { b: 120, kind: "card", note: "Host card: 50,000–80,000 — the sultan's army (modern estimates)", title: "THE SULTAN'S ARMY", host: "r", mood: "surprised", body: { num: "50,000–80,000", caption: "most modern historians' estimate", still: true } },
  { b: 121, kind: "card", note: "Host card vs: OTTOMANS 50–80k | DEFENDERS ~7–8k, Greeks + a few hundred Italians", title: "THE ODDS", host: "r", mood: "grumpy", body: { vs: [{ h: "OTTOMANS", lines: ["50,000–80,000", "great guns, a fleet"], c: P.crimson }, { h: "DEFENDERS", lines: ["perhaps 7,000–8,000", "Greeks + a few hundred Italians"], c: "#6a2a7a" }] } },
  { b: 122, kind: "draw", note: "The great gun fires twice (flash, shake); the wall cracks and smokes; a Janissary with a torch; THE WALLS BEGIN TO BREAK", draw: bombard },
  { b: 124, kind: "draw", note: "From 6 April: two guns fire in turn at the broken wall; DAY AFTER DAY; host", draw: dayAfterDay },
  { b: 126, kind: "draw", note: "Night: defenders carry barrels, shovel earth and pass timber into the breach by firelight; NIGHT AFTER NIGHT · EARTH, TIMBER, BARRELS", draw: nightRepair },
  { b: 127, kind: "draw", note: "Flat plan: a chain stretches across the mouth of the Golden Horn; Ottoman galleys wait outside in the Bosphorus; host", draw: chain },
  { b: 129, kind: "draw", note: "20 April: four tall Christian ships sail through a crowd of small Ottoman galleys; FOUR SHIPS VS THE WHOLE FLEET", draw: seaFight },
  { b: 130, kind: "draw", note: "Mehmed rides his white horse into the surf, sword arm waving; galleys offshore; ACCORDING TO AN EYEWITNESS", draw: intoSea },
  { b: 131, kind: "draw", note: "Defenders cheer on the sea walls as the ships reach the harbour; THE CITY CHEERED / THE SULTAN NEEDED A NEW IDEA; host", draw: cheer },
  { b: 133, kind: "close", note: "Host close-up (wry): SO HE WENT AROUND IT", heading: "SO HE WENT AROUND IT", mood: "smug" },
  { b: 134, kind: "draw", note: "Flat plan: a timber track appears behind Galata; galleys slide from the Bosphorus over the hill into the Golden Horn past the chain; SOME 70 SHIPS OVER THE HILL; host", draw: overland },
  { b: 135, kind: "draw", note: "Archive: Jean Le Tavernier's miniature of the 1453 siege with ships carried overland (PD), framed; host; ENEMY SHIPS INSIDE THE HARBOUR", draw: tavernier, sfx: [[0.02, "archive"]] },
  { b: 136, kind: "draw", note: "Before dawn, 29 May: ladders against the broken wall; Janissaries and irregulars charge with swords; fires; chip", draw: assault },
  { b: 137, kind: "card", note: "Host card: chain IRREGULARS → ANATOLIAN REGIMENTS → JANISSARIES", title: "THE ASSAULT CAME IN WAVES", host: "r", mood: "grumpy", body: { chain: ["IRREGULARS", "ANATOLIAN REGIMENTS", "JANISSARIES"] } },
  { b: 138, kind: "draw", note: "Two defenders carry a wounded Genoese commander (red plume) away from the wall; a knight lowers his head; A GENOESE COMMANDER WOUNDED · HIS MEN LOST HEART", draw: wounded },
  { b: 139, kind: "draw", note: "Janissaries stand on top of the walls, a red banner flies; THE DEFENCE COLLAPSED", draw: onWalls },
  { b: 141, kind: "draw", note: "Archive: a modern statue of Constantine XI (CC0), framed; host; HIS BODY WAS NEVER IDENTIFIED WITH CERTAINTY", draw: constantineStatue, sfx: [[0.02, "archive"]] },
  { b: 143, kind: "text", note: "Text card (grave): 29 May 1453 — the city was sacked", lines: ["29 May 1453", "The city was sacked, as the custom of war allowed."] },
  { b: 144, kind: "draw", note: "Archive: Fausto Zonaro's Entry of Mehmed II (c. 1903, PD), framed; host; TO HAGIA SOPHIA", draw: zonaro, sfx: [[0.02, "archive"]] },
  { b: 145, kind: "draw", note: "Hagia Sophia without minarets; on 'minarets' four minarets appear; CHURCH → MOSQUE · 1453 / MOSAICS PLASTERED · MINARETS ADDED LATER; host", draw: minarets },
  { b: 147, kind: "card", note: "Host card: 21 — Mehmed's age; 'Fatih', the Conqueror", title: "FATIH · THE CONQUEROR", host: "r", mood: "happy", body: { num: "21", caption: "Mehmed's age when he took the city", still: true } },
  { b: 149, kind: "close", note: "Host close-up: NOT A RUIN — A CAPITAL", heading: "NOT A RUIN — A CAPITAL", mood: "smug" },
];
