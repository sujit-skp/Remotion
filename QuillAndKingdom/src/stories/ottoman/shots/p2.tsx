// Part 2 (2:30–5:00) = chapter 2 from Osman (b21) to the devshirme (b52); chapter 3 "The bridge to Europe" opens at 4:04.
// Host in about half the shots. Archive: the PD miniature of Orhan (credits.tsv).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, CityWall, Cloud, Fig, Hills, Moon, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, Tree, WheatField, WorldTree, Yurt, INK,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b21: its leader was a man named Osman
const osmanIntro = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[860, 620]} over={<>
      <Chip text="SOGUT · AROUND 1300" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={880} y={170} text="OSMAN · DIED AROUND 1324" o={ramp(c.abs, wf(21, "Osman") - 0.2)} size={34} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1450} y={260} s={0.9} />
      <Hills y={900} c="#a8c27a" c2="#8fae68" />
      <Yurt x={420} y={900} s={0.75} />
      <Yurt x={1380} y={890} s={0.55} c="#efe3c8" />
      <Tree x={1640} y={900} s={0.9} c="#4a8a5a" />
      <Fig x={880} y={1010} scale={0.66} {...look("osman")} rightArm={osc(s, 1.8, 60, 110)} mood="stern" />
      <Fig x={620} y={1015} scale={0.52} {...look("ghazi")} rightArm={osc(s, 1.4, 20, 40)} />
      <Fig x={1150} y={1015} scale={0.52} {...look("byzFarmer")} facing={-1} rightArm={osc(s, 1.6, 20, 60)} lean={8} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b24: the dream — a moon, a world-tree (told as legend)
const dream = (c: Ctx) => {
  const s = c.sec;
  const moonT = ramp(c.abs, wf(24, "sinking") - 0.4, 1.6);
  const treeK = ramp(c.abs, wf(24, "tree") - 0.2, 2.2);
  const mx = lerp(1380, 900, moonT);
  const my = lerp(380, 700, moonT);
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[900, 600]} over={<>
      <Chip text="OSMAN'S DREAM · A LEGEND" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1440} y={160} text="TOLD 100+ YEARS LATER" o={ramp(c.abs, wf(24, "dream") - 0.1)} size={24} />
    </>}>
      <Sky id="cxNight" />
      {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197) % 1900} cy={60 + ((i * 131) % 380)} r={3 + (i % 3)} fill="#fff7d0" opacity={0.5 + 0.5 * Math.sin(s * 2 + i)} />)}
      <path d="M -60 760 L 240 560 L 460 700 L 720 520 L 980 690 L 1240 540 L 1520 700 L 1980 560 L 1980 900 L -60 900 Z" fill="#3a4a6a" stroke={INK} strokeWidth={5} />
      <path d="M -60 840 Q 500 800 960 850 Q 1400 900 1980 840 L 1980 900 L -60 900 Z" fill="#4a7ac0" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={890} width={2040} height={240} fill="#3a5a3a" stroke={INK} strokeWidth={5} />
      <WorldTree x={900} y={930} k={treeK} />
      <Moon x={mx} y={my} r={52} o={1 - ramp(c.abs, wf(24, "Osman's") + 0.4, 0.5)} />
      <Fig x={1380} y={1010} scale={0.55} {...look("sinan")} facing={-1} pose="sit" holdR="none" rightArm={osc(s, 2, 40, 70)} mood="calm" />
      <Fig x={900} y={1010} scale={0.55} {...look("osman")} pose="sit" holdR="none" nod={14} leftArm={10} rightArm={10} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b22: we know frustratingly little (an imagined portrait)
const osmanPortrait = (c: Ctx) => (
  <Photo c={c} img="osman_portrait.png" cap="OSMAN I · AN IMAGINED PORTRAIT" sub="Painted centuries after his death · Commons, public domain" w={700} h={860} x={780} focus={[0.5, 0.3]} zoom={1.12} mood="grumpy">
    <Tag x={780} y={1048} text="NO PORTRAIT FROM HIS OWN LIFETIME SURVIVES" o={ramp(c.abs, wf(22, "little") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b36 (from "made"): Bursa today (CC photo)
const bursaToday = (c: Ctx) => (
  <Photo c={c} img="bursa_green.jpg" cap="BURSA · THE FIRST OTTOMAN CAPITAL" sub="The Green Mosque (1420s) · Photo, CC BY-SA 4.0" w={1040} h={680} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="happy" />
);

// ---------------------------------------------------------------- b26: how his descendants wanted to be remembered (PD miniature)
const orhanMini = (c: Ctx) => (
  <Photo c={c} img="orhan_portrait.jpg" cap="HOW THE DYNASTY PICTURED ITS FOUNDERS" sub="Later Ottoman miniature of Orhan Gazi · Commons, public domain" w={720} h={860} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="smug" />
);

// ---------------------------------------------------------------- b30: a weak Christian empire — rich farmland, no army
const farmland = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="BYZANTINE BITHYNIA" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1180} y={160} text="RICH FARMLAND · NO ARMY LEFT" o={ramp(c.abs, wf(30, "rich") - 0.2)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={420} y={200} s={0.9} />
      <Hills y={760} c="#a8c27a" c2="#8fae68" />
      <CityWall x={1500} y={760} w={520} h={170} s={0.8} />
      <WheatField y={860} sec={s} />
      <Fig x={520} y={1010} scale={0.56} {...look("byzFarmer")} holdR="hoe" rightArm={osc(s, 1.2, 40, 120)} lean={osc(s, 1.2, 4, 14)} />
      <Fig x={900} y={1020} scale={0.54} {...look("villageMother")} leftArm={osc(s, 1.6, 30, 80)} lean={10} />
      <Fig x={1320} y={1015} scale={0.54} {...look("byzSoldier")} facing={-1} lean={-6} nod={14} rightArm={osc(s, 3, 5, 15)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b31: warriors come for the faith and for plunder
const recruits = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={760} y={160} text="FOR THE FAITH — AND FOR PLUNDER" o={ramp(c.abs, wf(31, "faith") - 0.2)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Hills y={900} c="#b8c27a" c2="#9fae68" />
      <Yurt x={360} y={900} s={0.7} />
      <Fig x={520} y={1010} scale={0.6} {...look("osman")} facing={1} rightArm={osc(s, 1.6, 70, 100)} holdR="none" mood="happy" />
      {[0, 1, 2].map((i) => {
        const k = Math.min(1, Math.max(0, (s - i * 0.5) / 2.4));
        return <Fig key={i} x={lerp(1900, 820 + i * 220, k)} y={1012} scale={0.54} {...look(i === 1 ? "rider" : "ghazi")} facing={-1} walk={k < 1 ? s * 5 : undefined} rightArm={k < 1 ? 20 : osc(s + i, 1.4, 60, 120)} mood="happy" />;
      })}
      {popIn(c.abs, wf(31, "plunder")) > 0 && (
        <g transform={`translate(700 930) scale(${popIn(c.abs, wf(31, "plunder"))})`}>
          <rect x={-60} y={-60} width={120} height={70} rx={8} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
          <path d="M -60 -60 Q 0 -110 60 -60 Z" fill="#a8703a" stroke={INK} strokeWidth={5} />
          {[-30, 0, 30].map((x) => <circle key={x} cx={x} cy={-70} r={14} fill={P.gold} stroke={INK} strokeWidth={3} />)}
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b32: Byzantine farmers and local lords want protection
const protection = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={960} y={160} text="CHRISTIANS JOINED TOO · FOR PROTECTION" o={ramp(c.abs, wf(32, "protection") - 0.6)} size={30} />}>
      <Sky id="cxDay" />
      <Hills y={900} c="#a8c27a" c2="#8fae68" />
      <Tree x={240} y={900} s={0.9} c="#4a8a5a" />
      <Fig x={760} y={1010} scale={0.6} {...look("osman")} holdR="none" rightArm={osc(s, 2, 60, 80)} mood="smug" />
      <Fig x={1040} y={1015} scale={0.56} {...look("byzSoldier")} facing={-1} lean={22} nod={10} leftArm={70} rightArm={10} mood="calm" />
      <Fig x={1280} y={1015} scale={0.54} {...look("byzFarmer")} facing={-1} lean={osc(s, 2.4, 6, 24)} rightArm={30} mood="happy" />
      <Fig x={1500} y={1020} scale={0.52} {...look("villageMother")} facing={-1} leftArm={osc(s, 1.8, 30, 60)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b36: Orhan takes Bursa after a long blockade (1326)
const bursa = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(36, "blockade") - 0.2, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="BURSA · 1326" o={ramp(c.abs, wf(36, "Bursa") - 0.2)} />
      <Tag x={1180} y={160} text="A LONG BLOCKADE" o={ramp(c.abs, wf(36, "blockade") - 0.3)} size={30} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Sky id="cxDay" />
      <path d="M -60 520 Q 400 300 900 420 Q 1400 260 1980 440 L 1980 900 L -60 900 Z" fill="#7aa06a" stroke={INK} strokeWidth={5} />
      <CityWall x={1120} y={880} w={980} h={260} />
      {open > 0 && <rect x={1120 - 66} y={880 - 180} width={132} height={180} fill="#f2d27a" opacity={open * 0.7} />}
      <Paving y={880} c="#d6c9a8" />
      <Fig x={lerp(300, 520, Math.min(1, s / 3))} y={1010} scale={0.6} {...look("orhan")} walk={s < 3 ? s * 4 : undefined} rightArm={osc(s, 1.6, 70, 120)} />
      <Fig x={220} y={1020} scale={0.52} {...look("ghazi")} rightArm={osc(s, 1.3, 20, 40)} />
      <Fig x={720} y={1025} scale={0.5} {...look("ghazi")} rightArm={osc(s + 1, 1.3, 20, 40)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b41–b43: the Gallipoli earthquake, March 1354
const quake = (c: Ctx) => {
  const s = c.sec;
  const hit = wf(41, "earthquake");
  const sh = c.abs > hit && c.abs < hit + 3.5 ? 10 * Math.sin(s * 40) * (1 - (c.abs - hit) / 3.5) : 0;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} pan={[sh, 0]} over={<>
      <Chip text="GALLIPOLI · MARCH 1354" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="AN EARTHQUAKE" o={ramp(c.abs, hit - 0.2)} size={32} />
    </>}>
      <Sky id="cxDusk" />
      <path d="M -60 760 Q 500 700 960 760 Q 1400 820 1980 740 L 1980 900 L -60 900 Z" fill="#4a7ac0" stroke={INK} strokeWidth={4} />
      <CityWall x={960} y={880} w={1300} h={280} shake={sh} crack={ramp(c.abs, hit + 0.6, 1)} seed={3} />
      {c.abs > hit + 0.8 && <Smoke x={760} y={620} s={0.9} sec={s} />}
      <Paving y={880} c="#cdbf9a" />
      <Fig x={lerp(760, 1700, Math.max(0, Math.min(1, (c.abs - hit - 1) / 3)))} y={1015} scale={0.54} {...look("byzFarmer")} walk={s * 6} leftArm={120} rightArm={120} mood="surprised" />
      <Fig x={lerp(1100, 1900, Math.max(0, Math.min(1, (c.abs - hit - 1.4) / 3)))} y={1020} scale={0.52} {...look("villageMother")} walk={s * 6} leftArm={130} mood="worried" />
    </Stage>
  );
};
const emptied = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={160} text="WALLS DOWN · TOWNS EMPTY" o={ramp(c.abs, c.from + 0.3)} size={32} />}>
      <Sky id="cxDusk" />
      <CityWall x={960} y={880} w={1300} h={280} crack={1} seed={3} />
      <Paving y={880} c="#cdbf9a" />
      <Fig x={lerp(1100, 1950, Math.min(1, s / 3))} y={1015} scale={0.52} {...look("byzFarmer")} facing={1} walk={s * 6} holdR="hoe" rightArm={50} mood="worried" />
      <Fig x={lerp(800, 1800, Math.min(1, s / 3.4))} y={1020} scale={0.5} {...look("villageMother")} walk={s * 6} leftArm={40} mood="worried" />
    </Stage>
  );
};
const movedIn = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={960} y={160} text="ORHAN'S SON SIMPLY MOVED IN" o={ramp(c.abs, wf(43, "moved") - 0.4)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={900} y={880} w={1300} h={280} crack={1} seed={3} />
      <Paving y={880} c="#cdbf9a" />
      {[0, 1, 2, 3].map((i) => {
        const k = Math.min(1, Math.max(0, (s - i * 0.4) / 3));
        return <Fig key={i} x={lerp(-160 - i * 150, 420 + i * 230, k)} y={1012 + (i % 2) * 8} scale={0.54} {...look(i === 0 ? "orhan" : "ghazi")} walk={k < 1 ? s * 5 : undefined} rightArm={k < 1 ? 20 : osc(s + i, 1.5, 40, 110)} mood="happy" />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b44–b45: "give it back" — "an act of God"
const actOfGod = (c: Ctx) => {
  const s = c.sec;
  const god = wf(45, "act");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={560} y={300} text="'CAN WE HAVE IT BACK?'" o={ramp(c.abs, wf(44, "asked") - 0.2) * (1 - ramp(c.abs, god - 0.6, 0.4))} size={28} dark={false} />
      <Tag x={1280} y={300} text="'AN ACT OF GOD'" o={ramp(c.abs, god - 0.2)} size={34} dark={false} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={960} y={860} w={1500} h={260} crack={1} seed={3} />
      <Paving y={860} c="#cdbf9a" />
      <Fig x={560} y={1010} scale={0.6} {...look("byzEmperor")} holdR="none" leftArm={osc(s, 1.2, 60, 100)} rightArm={osc(s, 1.2, 60, 100, 1)} mood="worried" />
      <Fig x={1280} y={1010} scale={0.6} {...look("orhan")} facing={-1} rightArm={c.abs > god ? 160 : 40} leftArm={c.abs > god ? 60 : 20} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b50–b51: the devshirme — boys collected from Balkan villages
const devshirme = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="THE DEVSHIRME · 'THE COLLECTION'" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={170} text="A SHARE OF THE BOYS" o={ramp(c.abs, wf(51, "boys") - 0.4)} size={30} />
    </>}>
      <Sky id="cxDay" />
      <Hills y={900} c="#9fbf7a" c2="#87a868" />
      <g transform="translate(1500 900)">
        <rect x={-170} y={-200} width={340} height={200} fill="#f2e6c8" stroke={INK} strokeWidth={5} />
        <path d="M -200 -200 L 0 -320 L 200 -200 Z" fill="#b8573e" stroke={INK} strokeWidth={5} />
        <rect x={-40} y={-120} width={80} height={120} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={520} y={1010} scale={0.6} {...look("ibrahim")} holdR="papers" rightArm={osc(s, 1.8, 50, 80)} mood="stern" />
      <Fig x={860} y={1012} scale={0.48} {...look("devBoy")} facing={-1} leftArm={osc(s, 2, 10, 40)} mood="worried" />
      <Fig x={1040} y={1012} scale={0.48} {...look("devBoy")} facing={-1} hairColor="#2a211b" rightArm={20} nod={8} mood="worried" />
      <Fig x={1260} y={1015} scale={0.56} {...look("villageMother")} facing={-1} leftArm={osc(s, 1.5, 90, 130)} rightArm={osc(s, 1.5, 80, 120, 1)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b52: converted, taught Turkish, trained
const school = (c: Ctx) => {
  const s = c.sec;
  const W = ["converted", "Turkish", "trained"];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e9dcc0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${300 + i * 520} 880 L ${300 + i * 520} 360 Q ${470 + i * 520} 220 ${640 + i * 520} 360 L ${640 + i * 520} 880`} fill="#d8c6a0" stroke={INK} strokeWidth={5} />)}
      {W.map((w, i) => {
        const k = popIn(c.abs, wf(52, w));
        return k > 0 ? (
          <g key={w} transform={`translate(${470 + i * 520} 300) scale(${k})`}>
            <rect x={-175} y={-36} width={350} height={62} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text y={12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={30} fill={INK}>{["CONVERTED", "TAUGHT TURKISH", "TRAINED"][i]}</text>
          </g>
        ) : null;
      })}
      <Fig x={470} y={1010} scale={0.5} {...look("devBoy")} hat="turban" hatColor="#f6f2e6" hair="none" holdR="book" rightArm={osc(s, 1.6, 40, 70)} nod={8} mood="calm" />
      <Fig x={990} y={1010} scale={0.5} {...look("devBoy")} hat="turban" hatColor="#f6f2e6" hair="none" holdR="brush" rightArm={osc(s, 1.2, 50, 90)} mood="calm" />
      <Fig x={1510} y={1010} scale={0.5} {...look("devBoy")} hat="bork" hair="none" holdR="sword" rightArm={osc(s, 0.9, 60, 150)} mood="stern" />
    </Stage>
  );
};

export const p2: Shot[] = [
  { b: 21, kind: "draw", note: "Osman before his felt tents near Sogut, sword raised; a frontier warrior and a Byzantine farmer beside him; OSMAN · DIED AROUND 1324; host", draw: osmanIntro },
  { b: 22, kind: "draw", note: "Archive: imagined 19th-century portrait of Osman I (PD), framed; host; NO PORTRAIT FROM HIS OWN LIFETIME SURVIVES", draw: osmanPortrait, sfx: [[0.02, "archive"]] },
  { b: 23, kind: "card", note: "Host card: 100+ YEARS between Osman's death and the chronicles", title: "THE SOURCES", host: "r", mood: "grumpy", body: { num: "100+ YEARS", caption: "between Osman's death and the chronicles about him", still: true } },
  { b: 24, kind: "draw", note: "Night: Osman and a holy man sit asleep; a crescent moon drifts from the holy man to Osman; a world-tree grows from Osman, its branches spreading over mountains and a river; OSMAN'S DREAM · A LEGEND", draw: dream },
  { b: 25, kind: "close", note: "Host close-up: A LEGEND, WRITTEN WITH HINDSIGHT", heading: "A LEGEND, WITH HINDSIGHT", mood: "smug" },
  { b: 26, kind: "draw", note: "Archive: later Ottoman miniature of Orhan Gazi (PD), framed; host; HOW THE DYNASTY PICTURED ITS FOUNDERS", draw: orhanMini, sfx: [[0.02, "archive"]] },
  {
    b: 27,
    kind: "terrain",
    note: "3D map: Osman's lordship on the frontier; Byzantine Bithynia (Bursa, Nicaea, Nicomedia) in front of it; THE FRONTIER; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 29.9, lat: 40.0, dist: 300, pitch: 58 },
      { at: 1, lon: 29.6, lat: 40.25, dist: 260, pitch: 60 },
    ],
    date: "c. 1300",
    host: "r",
    mood: "smug",
    layers: [
      { region: "osman1300", fill: "rgba(220,59,51,0.5)", t: wf(27, "know") },
      { city: PL.sogut, text: "OSMAN", t: wf(27, "know") },
      { city: PL.bursa, text: "BURSA", t: wf(28, "position") },
      { city: [29.72, 40.43], text: "NICAEA", t: wf(28, "position") + 0.3 },
      { city: PL.nicomedia, text: "NICOMEDIA", t: wf(28, "position") + 0.6 },
      { label: [29.35, 39.85], text: "THE FRONTIER", size: 42, t: wf(28, "frontier") - 0.2 },
    ],
  },
  {
    b: 29,
    kind: "terrain",
    note: "3D map of Anatolia: gold arrows from the crowded Turkish lands to the east flow west to Osman's frontier; A CROWDED MUSLIM WORLD; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.0, lat: 38.6, dist: 1300, pitch: 60 },
      { at: 1, lon: 31.5, lat: 39.2, dist: 1150, pitch: 62 },
    ],
    date: "c. 1300",
    host: "r",
    mood: "smug",
    layers: [
      { region: "osman1300", fill: "rgba(220,59,51,0.6)", at: 0 },
      { route: [[37.5, 38.5], [34.0, 39.0], [31.0, 39.9]], color: P.gold, at: 0.15, dur: 1.6 },
      { route: [[35.5, 37.4], [32.5, 38.2], [30.6, 39.6]], color: P.gold, at: 0.3, dur: 1.6 },
      { route: [[38.0, 40.2], [34.5, 40.3], [31.2, 40.2]], color: P.gold, at: 0.45, dur: 1.6 },
      { label: [35.5, 38.9], text: "A CROWDED MUSLIM WORLD", size: 40, t: wf(29, "crowded") - 0.2 },
    ],
  },
  { b: 30, kind: "draw", note: "Byzantine Bithynia: ripe wheat fields swaying, a small walled town; a farmer hoes, a woman gathers wheat, one tired Byzantine soldier nods off; RICH FARMLAND · NO ARMY LEFT", draw: farmland },
  { b: 31, kind: "draw", note: "Frontier warriors and a rider walk up to Osman's tent and are welcomed; a chest of gold coins pops up on 'plunder'; FOR THE FAITH — AND FOR PLUNDER; host", draw: recruits },
  { b: 32, kind: "draw", note: "A Byzantine soldier bows to Osman, a farmer and a village woman come too; CHRISTIANS JOINED TOO · FOR PROTECTION", draw: protection },
  {
    b: 33,
    kind: "terrain",
    note: "3D map: Bapheus near Nicomedia, 1302 — a red arrow from Osman's land hits a Byzantine force; pin BAPHEUS · 1302; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 29.9, lat: 40.25, dist: 270, pitch: 60 },
      { at: 1, lon: 29.95, lat: 40.45, dist: 230, pitch: 62 },
    ],
    date: "27 JULY 1302",
    host: "r",
    mood: "happy",
    layers: [
      { region: "osman1300", fill: "rgba(220,59,51,0.5)", at: 0 },
      { route: [[30.2, 40.1], [30.05, 40.45], [29.95, 40.72]], color: P.crimson, dash: false, w: 12, t: wf(33, "Osman's") - 0.2, dur: 1.2 },
      { pin: PL.nicomedia, title: "BAPHEUS", sub: "near Nicomedia · 1302", t: wf(33, "Bapheus") - 0.1 },
    ],
  },
  { b: 34, kind: "close", note: "Host close-up: A SMALL BATTLE, A BIG NAME", heading: "A SMALL BATTLE, A BIG NAME", mood: "happy" },
  { b: 36, kind: "draw", note: "Bursa 1326: Orhan marches up to the walls with frontier warriors; the gate glows open after A LONG BLOCKADE; host", draw: bursa },
  { b: 36, w: 20, kind: "draw", note: "Archive: Bursa today with the Green Mosque (CC BY-SA), framed; host; BURSA · THE FIRST OTTOMAN CAPITAL", draw: bursaToday, sfx: [[0.02, "archive"]] },
  { b: 37, kind: "card", note: "Host card: chain OSMAN → OSMANLI → OTTOMANS", title: "WHERE THE NAME COMES FROM", host: "r", mood: "smug", body: { chain: ["OSMAN", "OSMANLI", "OTTOMANS"] } },
  { b: 39, kind: "close", note: "Host close-up: KEEP MOVING — OR STOP GROWING", heading: "KEEP MOVING, OR STOP GROWING", mood: "smug" },
  {
    b: 40,
    kind: "terrain",
    note: "3D map: the Dardanelles — a narrow strip of water between Asia and Europe; Gallipoli on the far side; THE DARDANELLES; host",
    map: "ot-straits",
    cam: [
      { at: 0, lon: 27.6, lat: 40.0, dist: 330, pitch: 58 },
      { at: 1, lon: 26.8, lat: 40.25, dist: 260, pitch: 62 },
    ],
    date: "MID-1300s",
    host: "r",
    mood: "surprised",
    layers: [
      { city: PL.gallipoli, text: "GALLIPOLI", at: 0.1 },
      { label: [26.5, 40.0], text: "DARDANELLES", size: 40, t: wf(40, "strip") - 0.2 },
      { label: [26.3, 40.75], text: "EUROPE", size: 34, small: true, t: wf(40, "frontier") },
      { label: [27.3, 39.8], text: "ASIA", size: 34, small: true, t: wf(40, "frontier") + 0.2 },
    ],
  },
  { b: 41, kind: "draw", note: "Gallipoli, March 1354: the town wall shakes, cracks, stones fall, dust rises; townspeople flee; AN EARTHQUAKE", draw: quake },
  { b: 42, kind: "draw", note: "The broken wall; a farmer and a woman hurry away with their things; WALLS DOWN · TOWNS EMPTY", draw: emptied },
  { b: 43, kind: "draw", note: "Orhan's son and frontier troops walk in through the broken wall; ORHAN'S SON SIMPLY MOVED IN; host", draw: movedIn },
  { b: 44, kind: "draw", note: "A Byzantine envoy with open hands: 'CAN WE HAVE IT BACK?'; the Ottoman points to the sky: 'AN ACT OF GOD'; host smirks", draw: actOfGod },
  {
    b: 46,
    kind: "terrain",
    note: "3D map: gold arrows from Gallipoli into Thrace; the Ottoman lands c. 1370 light up on both shores; Adrianople → EDIRNE becomes the capital; Constantinople still Byzantine; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 27.5, lat: 40.6, dist: 900, pitch: 58 },
      { at: 1, lon: 27.2, lat: 41.2, dist: 760, pitch: 62 },
    ],
    date: "c. 1369",
    host: "r",
    mood: "happy",
    layers: [
      { region: "e1370", fill: "rgba(220,59,51,0.48)", at: 0.05 },
      { route: [[26.7, 40.45], [26.6, 41.0], [26.55, 41.6]], color: P.gold, at: 0.1, dur: 1.4 },
      { city: PL.edirne, text: "ADRIANOPLE → EDIRNE", capital: true, t: wf(47, "Adrianople") - 0.2 },
      { city: PL.istanbul, text: "CONSTANTINOPLE (BYZANTINE)", t: wf(48, "Constantinople") - 0.4 },
      { city: PL.bursa, text: "BURSA", at: 0.2 },
    ],
  },
  { b: 48, w: 8, kind: "card", note: "Host card: 80+ YEARS — Edirne was the capital in Europe before Constantinople fell", title: "A CAPITAL IN EUROPE FIRST", host: "r", mood: "surprised", body: { num: "80+ YEARS", caption: "Edirne before Constantinople", still: true } },
  { b: 49, kind: "card", note: "Host card: TWO INSTITUTIONS — the devshirme · ruling through local people", title: "TWO INSTITUTIONS", host: "r", mood: "grumpy", body: { icons: [["people", "THE DEVSHIRME"], ["shield", "LOCAL RULERS KEPT"]] } },
  { b: 50, kind: "draw", note: "A Balkan village: an Ottoman official with a register picks boys; two boys stand worried, a mother raises her hands; THE DEVSHIRME · A SHARE OF THE BOYS", draw: devshirme },
  { b: 52, kind: "draw", note: "Palace school arches: CONVERTED · TAUGHT TURKISH · TRAINED pop; three boys read, write and drill with a sword (one already in a Janissary bork); host", draw: school, sfx: [[0.15, "card"], [0.45, "card"], [0.75, "card"]] },
];

void Tree;
