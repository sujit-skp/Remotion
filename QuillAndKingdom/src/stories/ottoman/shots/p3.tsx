// Part 3 (5:00–7:30) = the palace school and the Janissaries, local rule, Kosovo 1389, Bayezid the Thunderbolt, Nicopolis,
// Timur and Ankara 1402 (chapter 4 "The thunderbolt in a cage" opens at 6:12). Archive: Suleymanname recruitment, Bellini's
// Janissary, Stefanovic's Kosovo, Caprioli's Bayezid, the Theodosian Walls, Timur's envoy (1401 miniature), the cage legend.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  BellChurch, Chip, CityWall, Cloud, Fig, Hills, Horse, Narrator, Paving, Photo, Sky, SplitEmblem, Stage, Tag, Trebuchet, INK,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b53: the palace school (Suleymanname recruitment miniature)
const recruitMini = (c: Ctx) => (
  <Photo c={c} img="devshirme_mini.jpg" cap="RECRUITING BOYS FOR THE SULTAN" sub="Suleymanname, 1558 · Ali Amir Beg · Commons, public domain" w={760} h={880} x={780} focus={[0.5, 0.6]} zoom={1.15} mood="grumpy">
    <Tag x={780} y={1050} text="THE MOST PROMISING · THE PALACE SCHOOL" o={ramp(c.abs, wf(53, "palace") - 0.3)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b54: the Janissaries, "the new troops"
const janissaries = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="A STANDING INFANTRY" o={ramp(c.abs, c.from + 0.2)} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1400} y={220} s={0.9} />
      <CityWall x={960} y={880} w={1700} h={200} gate={false} c="#d8c6a0" />
      <Paving y={880} c="#d6c9a8" />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = lerp(-200 - i * 200, 300 + i * 270, Math.min(1, s / 3.2));
        return <Fig key={i} x={x} y={1012} scale={0.54} {...look("janissary")} walk={s * 5} rightArm={15} />;
      })}
    </Stage>
  );
};
const bellini = (c: Ctx) => (
  <Photo c={c} img="janissary_bellini.jpg" cap="A JANISSARY · DRAWN FROM LIFE" sub="Gentile Bellini, c. 1480 · Commons, public domain" w={680} h={860} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="smug">
    <Tag x={780} y={1050} text="'YENICERI' · THE NEW TROOPS" o={ramp(c.abs, c.from + 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b55: for families, a terrible loss
const loss = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1.0} focus={[960, 640]} over={<Tag x={960} y={160} text="FOR FAMILIES · A TERRIBLE LOSS" o={ramp(c.abs, c.from + 0.3)} size={32} />}>
      <Sky id="cxDusk" />
      <Hills y={900} c="#9fae7a" c2="#879868" />
      <Fig x={520} y={1015} scale={0.6} {...look("villageMother")} leftArm={osc(s, 1.4, 100, 140)} rightArm={osc(s, 1.4, 90, 130, 1)} mood="worried" />
      <Fig x={lerp(900, 1500, Math.min(1, s / 3))} y={1012} scale={0.58} {...look("ibrahim")} walk={s * 4} holdR="papers" rightArm={40} />
      <Fig x={lerp(780, 1360, Math.min(1, s / 3))} y={1012} scale={0.46} {...look("devBoy")} facing={-1} walk={s * 4} leftArm={60} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b58–b59: local lords keep land and faith — if they pay and fight
const vassal = (c: Ctx) => {
  const s = c.sec;
  const pay = wf(59, "paid");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Tag x={760} y={150} text="KEEP YOUR LAND AND YOUR FAITH" o={ramp(c.abs, wf(59, "keep") - 0.2)} size={30} />
      <Tag x={760} y={225} text="…IF YOU PAY AND FIGHT" o={ramp(c.abs, pay - 0.2)} size={30} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Hills y={900} c="#a8c27a" c2="#8fae68" />
      <BellChurch x={420} y={900} s={0.6} />
      <Fig x={760} y={1012} scale={0.58} {...look("lazar")} hat="none" holdR="none" rightArm={c.abs > pay ? 80 : 30} mood="calm" />
      {c.abs > pay && (
        <g transform={`translate(${lerp(860, 1040, ramp(c.abs, pay, 1))} 880) scale(${popIn(c.abs, pay)})`}>
          <path d="M -40 0 Q -50 -60 0 -70 Q 50 -60 40 0 Z" fill="#c9a060" stroke={INK} strokeWidth={4} />
          {[-14, 12].map((x) => <circle key={x} cx={x} cy={-74} r={11} fill={P.gold} stroke={INK} strokeWidth={3} />)}
        </g>
      )}
      <Fig x={1120} y={1012} scale={0.58} {...look("ibrahim")} facing={-1} holdR="papers" rightArm={osc(s, 2, 40, 70)} mood="smug" />
      <Fig x={1380} y={1015} scale={0.52} {...look("knight")} facing={-1} hat="none" holdR="spear" rightArm={20} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b61–b62: Kosovo — Stefanovic's 1870 painting
const kosovoPainting = (c: Ctx) => (
  <Photo c={c} img="kosovo_battle.jpg" cap="THE BATTLE OF KOSOVO, 1389" sub="Adam Stefanovic, 1870 · Commons, public domain" w={1100} h={640} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="surprised">
    <Tag x={800} y={1046} text="BOTH RULERS DIED THAT DAY" o={ramp(c.abs, wf(61, "Both") - 0.2) * (1 - ramp(c.abs, wf(62, "according") - 0.3, 0.3))} size={26} />
    <Tag x={800} y={1046} text="SERBIAN TRADITION: A KNIGHT STABBED THE SULTAN" o={ramp(c.abs, wf(62, "according"))} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b63: for Serbs, a sacred story still told today
const sacred = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={1240} y={160} text="FOR SERBS · A SACRED STORY" o={ramp(c.abs, c.from + 0.3)} size={32} />}>
      <Sky id="cxDusk" />
      <Hills y={900} c="#8fa868" c2="#7a9458" />
      {Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${120 + i * 130} ${950 + (i % 3) * 30})`}><circle r={18} fill="#c8202a" stroke={INK} strokeWidth={3} /><line x1={0} y1={18} x2={0} y2={60} stroke="#3a6a3a" strokeWidth={5} /></g>)}
      <BellChurch x={1400} y={900} s={0.65} swing={osc(s, 2, -10, 10)} />
      <Fig x={500} y={1010} scale={0.6} ghost="#ffe7a0" {...look("lazar")} rightArm={60} />
      <Fig x={820} y={1015} scale={0.56} {...look("greekPriest")} holdR="book" rightArm={osc(s, 2, 50, 80)} mood="calm" />
      <Fig x={1060} y={1020} scale={0.52} {...look("villageMother")} leftArm={osc(s, 2, 60, 90)} nod={6} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b65–b66: Bayezid, the Thunderbolt (Caprioli engraving)
const bayezidPortrait = (c: Ctx) => (
  <Photo c={c} img="bayezid_portrait.jpg" cap="BAYEZID I · 'YILDIRIM'" sub="Engraving by Aliprando Caprioli, 1500s · Commons, CC0" w={760} h={860} x={780} focus={[0.5, 0.42]} zoom={1.3} mood="surprised">
    <Tag x={780} y={1050} text="NICKNAME: THE THUNDERBOLT" o={ramp(c.abs, wf(66, "Thunderbolt") - 0.3)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b70: Nicopolis, 1396
const nicopolis = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 620]} over={<>
      <Chip text="NICOPOLIS · 1396" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="A CRUSADE DESTROYED" o={ramp(c.abs, wf(70, "destroyed") - 0.2)} size={32} />
    </>}>
      <Sky id="cxSmoke" />
      <path d="M -60 760 Q 500 720 960 770 Q 1400 820 1980 760 L 1980 830 L -60 830 Z" fill="#4a7ac0" stroke={INK} strokeWidth={4} />
      <rect x={-60} y={820} width={2040} height={320} fill="#b8a878" stroke={INK} strokeWidth={5} />
      <Horse x={lerp(300, 520, Math.min(1, s / 2))} y={1000} s={0.74} c="#3a2a2a" gait={s < 2 ? s * 9 : undefined} />
      <Fig x={lerp(300, 520, Math.min(1, s / 2)) + 8} y={1000 - 186} scale={0.42} {...look("bayezid")} pose="sit" rightArm={osc(s, 1.1, 90, 150)} />
      {[0, 1, 2].map((i) => <Fig key={i} x={780 + i * 150} y={1012} scale={0.52} {...look("janissary")} holdR="sword" rightArm={osc(s + i, 0.8, 70, 150)} lean={8} />)}
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1900, 1350 + i * 160, Math.min(1, s / 1.6))} y={1012} scale={0.52} {...look("knight")} facing={-1} rightArm={osc(s + i, 0.9, 60, 150)} lean={-6} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b72: the richest nobles held for ransom
const ransom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<Tag x={1180} y={160} text="NOBLES HELD FOR ENORMOUS RANSOMS" o={ramp(c.abs, wf(72, "ransoms") - 0.5)} size={30} />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8d7b0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <Fig x={520} y={1010} scale={0.6} {...look("knight")} hat="crown" holdR="none" pose="sit" leftArm={20} rightArm={20} nod={10} mood="worried" />
      <Fig x={1300} y={1010} scale={0.6} {...look("bayezid")} facing={-1} rightArm={osc(s, 2, 60, 100)} mood="smug" />
      {[0, 1, 2].map((i) => {
        const k = popIn(c.abs, wf(72, "enormous") + i * 0.25);
        return k > 0 ? (
          <g key={i} transform={`translate(${820 + i * 130} 1000) scale(${k})`}>
            <rect x={-55} y={-60} width={110} height={64} rx={8} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
            {[-28, 0, 28].map((x) => <circle key={x} cx={x} cy={-70} r={14} fill={P.gold} stroke={INK} strokeWidth={3} />)}
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b73: siege engines turned on Constantinople
const siege1390s = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="CONSTANTINOPLE · 1390s" o={ramp(c.abs, c.from + 0.2)} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <CityWall x={1350} y={880} w={1100} h={320} c="#c8b28a" />
      <Paving y={880} c="#cdbf9a" />
      <Trebuchet x={420} y={990} s={0.7} arm={(s % 3) / 3} />
      <Fig x={720} y={1012} scale={0.5} {...look("ghazi")} holdR="hammer" rightArm={osc(s, 0.8, 60, 150)} lean={10} />
      <Fig x={1300} y={880 - 320 - 90} scale={0.34} {...look("byzSoldier")} facing={-1} rightArm={osc(s, 1.6, 20, 50)} mood="worried" />
    </Stage>
  );
};
const wallsToday = (c: Ctx) => (
  <Photo c={c} img="theodosian_walls.jpg" cap="THE THEODOSIAN WALLS · ISTANBUL TODAY" sub="Photo: -jha- (German Wikipedia), CC BY-SA 3.0" w={1060} h={660} x={800} focus={[0.5, 0.5]} zoom={1.1} mood="grumpy">
    <Tag x={800} y={1046} text="WALLS, A FEW VILLAGES — AND A FAMOUS NAME" o={ramp(c.abs, wf(74, "walls") - 0.2)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b76: far to the east, another conqueror was watching
const eastWatch = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1380, 640]} over={<Tag x={760} y={160} text="FAR TO THE EAST…" o={ramp(c.abs, wf(76, "east") - 0.3)} size={34} />}>
      <Sky id="cxDusk" />
      <path d="M -60 900 Q 700 820 1200 660 Q 1500 560 1980 620 L 1980 1140 L -60 1140 Z" fill="#a8946a" stroke={INK} strokeWidth={5} />
      <Horse x={1440} y={700} s={0.6} c="#2a2420" facing={-1} cloth="#4a2a5a" />
      <Fig x={1432} y={700 - 150} scale={0.34} {...look("timur")} facing={-1} pose="sit" holdR="none" rightArm={osc(s, 2, 70, 100)} />
      {[0, 1, 2].map((i) => <Fig key={i} x={1580 + i * 90} y={650 + i * 6} scale={0.28} {...look("mongol")} facing={-1} rightArm={20} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b78–b80: letters full of insults (1401 miniature)
const envoyMini = (c: Ctx) => (
  <Photo c={c} img="janissaries_mini.jpg" cap="TIMUR'S ENVOY BEFORE BAYEZID, 1401" sub="Ottoman miniature · Commons, public domain" w={640} h={880} x={780} focus={[0.5, 0.35]} zoom={1.2} mood="smug">
    <Tag x={780} y={1050} text="LETTERS FULL OF INSULTS" o={ramp(c.abs, wf(78, "letters") - 0.2) * (1 - ramp(c.abs, wf(80, "Neither") - 0.3, 0.3))} size={26} />
    <Tag x={780} y={1050} text="NEITHER WOULD BEND" o={ramp(c.abs, wf(80, "Neither"))} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b82: Anatolian troops change sides mid-battle
const switchSides = (c: Ctx) => {
  const s = c.sec;
  const sw = wf(82, "changed");
  const k = ramp(c.abs, sw, 2.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="ANKARA · 28 JULY 1402" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={160} text="PART OF HIS ARMY CHANGED SIDES" o={ramp(c.abs, sw - 0.3)} size={30} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={860} width={2040} height={280} fill="#c8b07a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={1012} scale={0.58} {...look("bayezid")} rightArm={osc(s, 1, 80, 150)} mood={c.abs > sw ? "surprised" : "angry"} />
      <Fig x={480} y={1012} scale={0.5} {...look("janissary")} rightArm={osc(s, 1, 20, 40)} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(720 + i * 140, 1280 + i * 120, k)} y={1012 + (i % 2) * 8} scale={0.5} {...look("ghazi")} facing={c.abs > sw ? 1 : -1} walk={k > 0 && k < 1 ? s * 6 : undefined} rightArm={30} mood="sly" />)}
      <Fig x={1720} y={1012} scale={0.58} {...look("timur")} facing={-1} rightArm={osc(s, 2, 60, 100)} holdR="none" mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b83: the Thunderbolt captured
const captured = (c: Ctx) => (
  <Stage c={c} z0={1.02} z1={1.08} focus={[960, 700]} over={<Tag x={960} y={160} text="THE THUNDERBOLT, CAPTURED" o={ramp(c.abs, c.from + 0.3)} size={34} />}>
    <Sky id="cxSmoke" />
    <rect x={-60} y={860} width={2040} height={280} fill="#c8b07a" stroke={INK} strokeWidth={5} />
    <Fig x={820} y={1020} scale={0.62} {...look("bayezid")} holdR="none" pose="kneel" leftArm={20} rightArm={20} nod={12} mood="worried" />
    <Fig x={1120} y={1012} scale={0.62} {...look("timur")} facing={-1} rightArm={osc(c.sec, 2, 50, 70)} mood="smug" />
    <Fig x={1360} y={1015} scale={0.52} {...look("mongol")} facing={-1} rightArm={20} />
  </Stage>
);

// ---------------------------------------------------------------- b84–b85: the iron cage — a later legend (German album, 1500s)
const cageLegend = (c: Ctx) => (
  <Photo c={c} img="timur_bayezid.jpg" cap="THE IRON CAGE · AS EUROPE TOLD IT" sub="German album illustration, mid-1500s · Commons, public domain" w={700} h={880} x={780} focus={[0.6, 0.75]} zoom={1.3} mood="smug">
    <Tag x={780} y={1050} text="PROBABLY A LEGEND" o={ramp(c.abs, wf(85, "legend") - 0.3)} size={28} />
  </Photo>
);

// ---------------------------------------------------------------- b86: Bayezid dies in captivity; the empire falls apart
const fallApart = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} focus={[960, 560]} over={<>
    <Tag x={960} y={150} text="1403 · BAYEZID DIES IN CAPTIVITY" o={ramp(c.abs, wf(86, "died") - 0.3)} size={32} />
    <Narrator c={c} mood="surprised" />
  </>}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#efe0bd" />
    <SplitEmblem x={900} y={580} r={230} split={ramp(c.abs, wf(86, "left") - 0.3, 1.6)} />
  </Stage>
);

export const p3: Shot[] = [
  { b: 53, kind: "draw", note: "Archive: Suleymanname (1558) miniature of boys recruited for the sultan (PD), framed; host; THE MOST PROMISING · THE PALACE SCHOOL", draw: recruitMini, sfx: [[0.02, "archive"]] },
  { b: 54, kind: "draw", note: "Five Janissaries in white borks and blue kaftans march in step before a long wall; A STANDING INFANTRY; host", draw: janissaries },
  { b: 54, w: 8, kind: "draw", note: "Archive: Gentile Bellini's seated Janissary, c. 1480 (PD), framed; host; 'YENICERI' · THE NEW TROOPS", draw: bellini, sfx: [[0.02, "archive"]] },
  { b: 55, kind: "draw", note: "Dusk: a mother raises her hands as an official leads her son away over the hill; FOR FAMILIES · A TERRIBLE LOSS", draw: loss },
  { b: 56, kind: "card", note: "Host card: chain SHEPHERD'S SON → JANISSARY → GOVERNOR → GRAND VIZIER", title: "A LADDER WITH NO CEILING", host: "r", mood: "surprised", body: { chain: ["SHEPHERD'S SON", "JANISSARY", "GOVERNOR", "GRAND VIZIER"] } },
  { b: 58, kind: "draw", note: "A Christian lord before his church hands a purse of coins to an Ottoman official; his knight stands with a spear; KEEP YOUR LAND AND YOUR FAITH / …IF YOU PAY AND FIGHT; host", draw: vassal },
  {
    b: 60,
    kind: "terrain",
    note: "3D map of the Balkans: Kosovo field pinned; the Ottoman lands c. 1370 in red to the south-east; KOSOVO · 1389; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 23.5, lat: 41.6, dist: 950, pitch: 58 },
      { at: 1, lon: 22.0, lat: 42.4, dist: 820, pitch: 62 },
    ],
    date: "15 JUNE 1389",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "e1370", fill: "rgba(220,59,51,0.42)", at: 0 },
      { pin: PL.kosovo, title: "KOSOVO FIELD", sub: "Ottomans vs a coalition under Prince Lazar", t: wf(60, "Kosovo") - 0.2 },
      { city: PL.edirne, text: "EDIRNE", capital: true, at: 0.05 },
    ],
  },
  { b: 61, kind: "draw", note: "Archive: Adam Stefanovic's Battle of Kosovo (1870, PD), framed; host; BOTH RULERS DIED THAT DAY → SERBIAN TRADITION: A KNIGHT STABBED THE SULTAN", draw: kosovoPainting, sfx: [[0.02, "archive"]] },
  { b: 63, kind: "draw", note: "A field of red peonies at dusk; Lazar's glowing ghost; a priest reads, a woman listens; a church bell swings; FOR SERBS · A SACRED STORY", draw: sacred },
  {
    b: 64,
    kind: "terrain",
    note: "3D map: a gold arrow from Kosovo north to the Danube; THE ROAD TO THE DANUBE; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 22.0, lat: 42.6, dist: 900, pitch: 60 },
      { at: 1, lon: 23.0, lat: 43.4, dist: 820, pitch: 62 },
    ],
    date: "AFTER 1389",
    host: "r",
    mood: "smug",
    layers: [
      { region: "e1370", fill: "rgba(220,59,51,0.42)", at: 0 },
      { route: [[21.1, 42.7], [21.8, 43.6], [22.6, 44.3]], color: P.gold, at: 0.1, dur: 1.4 },
      { label: [24.5, 44.1], text: "THE DANUBE", size: 44, t: wf(64, "Danube") - 0.3 },
    ],
  },
  { b: 65, kind: "close", note: "Host close-up: MURAD'S SON TAKES OVER — ON THE BATTLEFIELD", heading: "A NEW SULTAN, ON THE BATTLEFIELD", mood: "surprised" },
  { b: 66, kind: "draw", note: "Archive: Caprioli's engraving of Bayezid I (CC0), framed; host; NICKNAME: THE THUNDERBOLT", draw: bayezidPortrait, sfx: [[0.02, "archive"]] },
  { b: 67, kind: "close", note: "Host close-up: ONE CONQUEROR MEETS A BIGGER ONE", heading: "ONE CONQUEROR, A BIGGER ONE", mood: "smug" },
  {
    b: 68,
    kind: "terrain",
    note: "3D map: Bayezid's lands c. 1400 on both continents; quick gold arrows dart between Europe and Asia; YILDIRIM; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 29.0, lat: 39.5, dist: 1700, pitch: 58 },
      { at: 1, lon: 28.0, lat: 40.5, dist: 1500, pitch: 62 },
    ],
    date: "1390s",
    host: "r",
    mood: "happy",
    layers: [
      { region: "e1402", fill: "rgba(220,59,51,0.45)", at: 0 },
      { route: [[24.0, 42.5], [27.0, 41.2], [31.0, 40.0], [35.0, 39.2]], color: P.gold, t: wf(69, "Europe") - 0.3, dur: 1.0, w: 10 },
      { route: [[36.0, 38.6], [32.0, 39.0], [27.5, 40.8], [23.0, 43.0]], color: P.gold, t: wf(69, "Asia"), dur: 1.0, w: 10 },
      { label: [31.0, 41.8], text: "YILDIRIM", size: 48, t: wf(69, "faster") - 0.2 },
    ],
  },
  { b: 70, kind: "draw", note: "Nicopolis 1396 on the Danube: Bayezid rides in, Janissaries swing swords, French and Hungarian knights fall back; smoke sky; A CRUSADE DESTROYED", draw: nicopolis },
  { b: 71, kind: "text", note: "Text card (grave): Thousands of prisoners were killed after the battle.", lines: ["Nicopolis, 1396", "Thousands of prisoners were killed after the battle."] },
  { b: 72, kind: "draw", note: "A crowned noble prisoner sits, head bowed; Bayezid gestures; chests of gold pop up; NOBLES HELD FOR ENORMOUS RANSOMS", draw: ransom, sfx: [[0.5, "card"]] },
  { b: 73, kind: "draw", note: "Constantinople in the 1390s: a trebuchet swings at the walls, a worker hammers, a Byzantine soldier on the battlements; host", draw: siege1390s },
  { b: 74, kind: "draw", note: "Archive: the Theodosian Walls today (CC BY-SA), framed; host; WALLS, A FEW VILLAGES — AND A FAMOUS NAME", draw: wallsToday, sfx: [[0.02, "archive"]] },
  { b: 75, kind: "close", note: "Host close-up: ONLY A MATTER OF TIME?", heading: "ONLY A MATTER OF TIME?", mood: "smug" },
  { b: 76, kind: "draw", note: "Dusk: on a far ridge to the east a rider (Timur) and his horsemen watch; FAR TO THE EAST…", draw: eastWatch },
  {
    b: 77,
    kind: "terrain",
    note: "3D map: Timur's empire c. 1400 in purple from Central Asia to Iran, beside Bayezid's red lands; TIMUR (TAMERLANE); host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 42.0, lat: 37.0, dist: 3000, pitch: 58 },
      { at: 1, lon: 44.0, lat: 37.5, dist: 2800, pitch: 60 },
    ],
    date: "c. 1400",
    host: "r",
    mood: "surprised",
    layers: [
      { region: "e1402", fill: "rgba(220,59,51,0.45)", at: 0 },
      { region: "timur1400", fill: "rgba(120,60,160,0.5)", stroke: "#e0c8ff", t: wf(77, "Timur") },
      { label: [55.0, 36.5], text: "TIMUR", size: 52, t: wf(77, "Tamerlane") - 0.2 },
      { label: [33.0, 39.0], text: "BAYEZID", size: 40, t: wf(77, "empire") },
    ],
  },
  { b: 78, kind: "draw", note: "Archive: Ottoman miniature of Timur's envoy before Bayezid, 1401 (PD), framed; host; LETTERS FULL OF INSULTS → NEITHER WOULD BEND", draw: envoyMini, sfx: [[0.02, "archive"]] },
  {
    b: 81,
    kind: "terrain",
    note: "3D map: Ankara pinned; a purple arrow from the east (Timur) meets a red arrow from the west (Bayezid); ANKARA · 28 JULY 1402; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 34.0, lat: 39.2, dist: 1300, pitch: 60 },
      { at: 1, lon: 33.2, lat: 39.6, dist: 1150, pitch: 62 },
    ],
    date: "28 JULY 1402",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[40.5, 39.8], [37.0, 39.8], [33.4, 39.95]], color: "#a878e0", dash: false, w: 11, at: 0.05, dur: 1.4 },
      { route: [[28.5, 40.2], [31.0, 40.0], [32.4, 39.95]], color: P.crimson, dash: false, w: 11, at: 0.15, dur: 1.4 },
      { pin: PL.ankara, title: "ANKARA", sub: "Timur vs Bayezid · 28 July 1402", t: wf(81, "Ankara") - 0.2 },
    ],
  },
  { b: 82, kind: "draw", note: "Ankara: Bayezid and a Janissary hold the line; three Anatolian Turkish soldiers turn and walk over to Timur's side; PART OF HIS ARMY CHANGED SIDES", draw: switchSides },
  { b: 83, kind: "draw", note: "Bayezid kneels, head bowed, before a smug Timur and a guard; THE THUNDERBOLT, CAPTURED", draw: captured },
  { b: 84, kind: "draw", note: "Archive: German album illustration (mid-1500s) of Bayezid in Timur's cage (PD), framed; host; PROBABLY A LEGEND", draw: cageLegend, sfx: [[0.02, "archive"]] },
  { b: 86, kind: "draw", note: "A red crescent-and-star emblem cracks into four quarters drifting apart; 1403 · BAYEZID DIES IN CAPTIVITY; host", draw: fallApart },
];
