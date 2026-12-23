// Part 9 (20:00–22:30) = the beard grows back, coffee houses, Mehmed III's brothers, the Cage, succession, the Valide
// Sultans and Kosem, the Janissaries change, Osman II killed (1622), Murad IV (chapter 10 "The palace and the cage" at 20:38).
// Archive: Melling's coffee house (early 1800s), a later portrait of Murad IV.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, CityWall, Fig, Narrator, Paving, Photo, Ship, Sky, Stage, Tag, INK, lerp, look, osc, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b231: within about a year, a new fleet
const shipyard = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="ISTANBUL ARSENAL · 1571–72" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="WITHIN ABOUT A YEAR · A NEW FLEET" o={ramp(c.abs, wf(231, "year") - 0.4)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <rect x={-60} y={780} width={2040} height={360} fill="#3f7fc0" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <Ship key={i} x={360 + i * 470} y={900 + (i % 2) * 30} s={0.5} sec={s + i} flag={P.crimson} oars />)}
      <rect x={-60} y={760} width={2040} height={40} fill="#a8875a" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <Fig key={i} x={300 + i * 470} y={762} scale={0.36} {...look("ghazi")} holdR="hammer" rightArm={osc(s + i, 0.7, 60, 160)} lean={12} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b233–b234: coffee (Melling's coffee house)
const coffeePrint = (c: Ctx) => (
  <Photo c={c} img="coffeehouse.jpg" cap="AN ISTANBUL COFFEE HOUSE" sub="Antoine-Ignace Melling, early 1800s · public domain" w={1100} h={700} x={800} focus={[0.5, 0.55]} zoom={1.15} mood="happy">
    <Tag x={800} y={1046} text="FROM THE MID-1500s · SOON EVERYWHERE" o={ramp(c.abs, wf(234, "mid-1500s") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b235–b236: scholars worried, sultans closed them, men kept going
const coffeeHouse = (c: Ctx) => {
  const s = c.sec;
  const closed = wf(236, "closed");
  const kept = wf(236, "kept");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={500} y={140} text="SCHOLARS WORRIED" o={ramp(c.abs, wf(235, "worried") - 0.4)} size={26} />
      <Tag x={960} y={210} text="SULTANS SOMETIMES CLOSED THEM" o={ramp(c.abs, closed - 0.4)} size={26} />
      <Tag x={1420} y={280} text="MEN KEPT GOING ANYWAY" o={ramp(c.abs, kept - 0.3)} size={26} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#d8c09a" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a6040" stroke={INK} strokeWidth={5} />
      <rect x={1500} y={430} width={220} height={450} fill="#5a3a22" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <rect key={i} x={360 + i * 300} y={300} width={200} height={240} rx={10} fill="#cfe6f2" stroke={INK} strokeWidth={5} />)}
      <rect x={520} y={860} width={360} height={24} rx={6} fill="#7a5232" stroke={INK} strokeWidth={4} />
      <rect x={600} y={832} width={110} height={28} fill="#f2e6c8" stroke={INK} strokeWidth={3} />
      {[0, 1].map((i) => <path key={i} d={`M ${780 + i * 40} 860 l -10 -26 l 24 0 l -4 26 Z`} fill="#fbfaf6" stroke={INK} strokeWidth={3} />)}
      <Fig x={460} y={1010} scale={0.5} {...look("drinker")} pose="sit" rightArm={osc(s, 1.4, 60, 100)} mood="happy" />
      <Fig x={960} y={1010} scale={0.5} {...look("ghazi")} pose="sit" facing={-1} leftArm={osc(s, 1.8, 40, 90)} mood="happy" />
      <Fig x={1200} y={1012} scale={0.52} {...look("muteferrika")} holdR="book" rightArm={osc(s, 1, 80, 140)} mood="happy" />
      <Fig x={1610} y={1012} scale={0.54} {...look(c.abs > closed && c.abs < kept ? "janissary" : "sinan")} facing={-1} rightArm={c.abs > closed && c.abs < kept ? 90 : 40} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b238: 1595, Mehmed III
const mehmed3Draw = (c: Ctx) => (
  <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<Chip text="1595 · MEHMED III" o={ramp(c.abs, c.from + 0.2)} />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill="#3a2a2a" />
    <path d="M 820 880 L 820 520 Q 960 430 1100 520 L 1100 880" fill="#7a2a2a" stroke={INK} strokeWidth={6} />
    <rect x={860} y={760} width={200} height={120} rx={10} fill={P.gold} stroke={INK} strokeWidth={5} />
    <rect x={-60} y={880} width={2040} height={300} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
    <Fig x={960} y={1012} scale={0.66} {...look("mehmed3")} mood="stern" />
  </Stage>
);

// ---------------------------------------------------------------- b241: the coffins carried out; the city horrified
const horrified = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 5);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Tag x={960} y={150} text="THE CITY WAS HORRIFIED" o={ramp(c.abs, wf(241, "horrified") - 0.4)} size={32} />}>
      <Sky id="cxDusk" />
      <CityWall x={960} y={880} w={1900} h={260} c="#b8a888" />
      <Paving y={880} c="#9a8a6a" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${lerp(820 - i * 260, 1400 - i * 260, k)} 960)`}>
          <rect x={-60} y={-40} width={120} height={36} rx={8} fill="#2f6a4a" stroke={INK} strokeWidth={4} />
          <line x1={-90} y1={-4} x2={90} y2={-4} stroke="#7a5232" strokeWidth={8} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={200 + i * 420} y={1040} scale={0.44} {...look(i % 2 ? "villageMother" : "drinker")} leftArm={120} rightArm={120} nod={10} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b243: 1603 — Ahmed I spared his brother
const spared = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="1603 · AHMED I SPARED HIS BROTHER" o={ramp(c.abs, wf(243, "spared") - 0.4)} size={30} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8d6b0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b08860" stroke={INK} strokeWidth={5} />
      <Fig x={820} y={1010} scale={0.62} {...look("mehmed3")} coat="#2a6a7a" beard="goatee" rightArm={80} mood="calm" />
      <Fig x={1080} y={1012} scale={0.58} {...look("prince")} facing={-1} leftArm={osc(s, 2, 30, 50)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b245–b247: the Cage (kafes)
const cage = (c: Ctx) => {
  const s = c.sec;
  const knock = wf(247, "visitor");
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 620]} over={<>
      <Tag x={760} y={140} text="'THE CAGE' · A LATER EUROPEAN NAME" o={ramp(c.abs, wf(246, "Cage") - 0.4)} size={28} />
      <Tag x={760} y={210} text="THE CROWN — OR THE EXECUTIONER?" o={ramp(c.abs, wf(247, "crown") - 0.3)} size={26} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#b8a888" />
      <rect x={200} y={160} width={1400} height={720} fill="#d8cbb0" stroke={INK} strokeWidth={6} />
      <rect x={-60} y={880} width={2040} height={300} fill="#7a6a5a" stroke={INK} strokeWidth={5} />
      <rect x={1180} y={300} width={260} height={220} fill="#3a4a6a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={1200 + i * 52} y1={300} x2={1200 + i * 52} y2={520} stroke={INK} strokeWidth={8} />)}
      <rect x={1500} y={520} width={150} height={360} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <circle cx={1520} cy={710} r={8} fill={P.gold} />
      <Fig x={640} y={1010} scale={0.6} {...look("prince")} pose="sit" holdR="book" rightArm={osc(s, 3, 50, 70)} nod={c.abs > knock ? -6 : 10} mood={c.abs > knock ? "surprised" : "worried"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b253: Kosem Sultan — regent, murdered 1651
const kosem = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={960} y={140} text="KOSEM SULTAN · MOTHER OF TWO SULTANS · REGENT" o={ramp(c.abs, wf(253, "Kosem") - 0.3)} size={26} />
      <Tag x={960} y={210} text="MURDERED IN THE PALACE · 1651" o={ramp(c.abs, wf(253, "murdered") - 0.3)} size={26} dark={false} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e6d0b0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#a8573e" stroke={INK} strokeWidth={5} />
      <path d="M 700 880 L 700 420 Q 960 300 1220 420 L 1220 880" fill="#c89a7a" stroke={INK} strokeWidth={5} />
      <Fig x={960} y={1010} scale={0.66} {...look("kosem")} holdR="seal" rightArm={osc(s, 2.4, 60, 90)} mood="sly" />
      <Fig x={700} y={1012} scale={0.46} {...look("murad4")} beard="none" mood="calm" leftArm={20} />
      <Fig x={1240} y={1012} scale={0.46} {...look("osman2")} coat="#7a4a2a" facing={-1} mood="calm" leftArm={20} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b254–b255: the Janissaries change — married, shopkeepers
const janShop = (c: Ctx) => {
  const s = c.sec;
  const now = wf(255, "married");
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={760} y={140} text="ONCE: UNMARRIED SLAVE SOLDIERS" o={ramp(c.abs, wf(254, "unmarried") - 0.4) * (1 - ramp(c.abs, now - 0.4, 0.3))} size={28} />
      <Tag x={760} y={140} text="NOW: MARRIED · SHOPKEEPERS · JOBS PASSED ON" o={ramp(c.abs, now - 0.2)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c="#d8cdb6" />
      <rect x={600} y={480} width={720} height={400} fill="#e8d8b8" stroke={INK} strokeWidth={6} />
      <path d="M 560 480 L 1360 480 L 1300 400 L 620 400 Z" fill="#c8302a" stroke={INK} strokeWidth={5} />
      <rect x={640} y={720} width={640} height={60} fill="#8a5a32" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={690 + i * 125} cy={706} rx={46} ry={20} fill="#d8a85a" stroke={INK} strokeWidth={3} />)}
      <Fig x={c.abs > now ? 860 : lerp(-100, 860, Math.min(1, s / 2))} y={1010} scale={0.58} {...look("janissary")} holdR="none" walk={c.abs > now ? undefined : s * 5} rightArm={c.abs > now ? osc(s, 1.6, 60, 90) : 15} mood="happy" />
      {c.abs > now && <Fig x={1080} y={1012} scale={0.54} {...look("villageMother")} facing={-1} leftArm={50} mood="happy" />}
      {c.abs > now && <Fig x={1220} y={1012} scale={0.4} {...look("devBoy")} facing={-1} rightArm={60} mood="happy" />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b256: late pay or debased coins → riots
const riot = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 640]} over={<Tag x={960} y={150} text="LATE PAY · DEBASED COINS → RIOTS" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <Sky id="cxSmoke" />
      <CityWall x={960} y={880} w={1900} h={240} c="#b8a888" />
      <Paving y={880} c="#9a8a6a" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={360 + i * 380} y={1012} scale={0.54} {...look("janissary")} holdR="none" rightArm={osc(s + i, 0.5, 130, 175)} leftArm={osc(s + i, 0.5, 100, 160, 1)} mood="angry" />)}
      {[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 380} cy={760 - ((s * 120 + i * 60) % 200)} r={16} fill="#9a9a9a" stroke={INK} strokeWidth={3} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b258: 1622 — they rose against Osman II
const osman2 = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="1622 · THE YOUNG OSMAN II · WHO WANTED TO REFORM THEM" o={ramp(c.abs, wf(258, "Osman") - 0.4)} size={26} />}>
      <Sky id="cxDusk" />
      <CityWall x={960} y={880} w={1900} h={260} c="#b8a888" />
      <Paving y={880} c="#9a8a6a" />
      <Fig x={960} y={1010} scale={0.6} {...look("osman2")} leftArm={60} rightArm={60} mood="worried" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={[480, 640, 1280, 1440][i]} y={1012} scale={0.54} {...look("janissary")} facing={i < 2 ? 1 : -1} rightArm={osc(s + i, 0.8, 100, 150)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b261: Murad IV (a later portrait) → night patrols in disguise
const murad4Portrait = (c: Ctx) => (
  <Photo c={c} img="murad4.jpg" cap="MURAD IV · A LATER PORTRAIT" sub="Commons, public domain" w={700} h={880} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1050} text="BANNED COFFEE HOUSES AND TOBACCO" o={ramp(c.abs, wf(261, "banned") - 0.3)} size={26} />
  </Photo>
);
const nightPatrol = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={960} y={140} text="BY CONTEMPORARY ACCOUNTS · NIGHT PATROLS IN DISGUISE" o={ramp(c.abs, c.from + 0.3)} size={24} />
      <Tag x={960} y={210} text="SOME OFFENDERS EXECUTED ON THE SPOT" o={ramp(c.abs, wf(261, "executed") - 0.4)} size={24} dark={false} />
    </>}>
      <Sky id="cxNight" />
      <rect x={-60} y={300} width={500} height={580} fill="#3a3448" stroke={INK} strokeWidth={5} />
      <rect x={1480} y={260} width={500} height={620} fill="#3a3448" stroke={INK} strokeWidth={5} />
      <rect x={200} y={480} width={120} height={140} fill="#ffd76a" opacity={0.8} />
      <Paving y={880} c="#4a4458" />
      <Fig x={lerp(300, 1000, Math.min(1, s / 6))} y={1012} scale={0.6} {...look("drinker")} coat="#2a2a3a" beard="full" beardColor="#1f1a17" holdR="lantern" walk={s * 3} rightArm={60} mood="sly" />
      <Fig x={1300} y={1012} scale={0.5} {...look("ghazi")} pose="sit" facing={-1} rightArm={osc(s, 1.4, 70, 110)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- portraits added from the archive retry
const mehmed3Mini = (c: Ctx) => (
  <Photo c={c} img="mehmed3.jpg" cap="PRINCE MEHMED'S FESTIVAL, 1582" sub="Surname-i Humayun · Nakkas Osman · public domain" w={700} h={880} x={780} focus={[0.5, 0.45]} zoom={1.15} mood="grumpy">
    <Tag x={780} y={1050} text="1595 · MEHMED III BECOMES SULTAN" o={ramp(c.abs, wf(238, "Mehmed") - 0.3)} size={26} />
  </Photo>
);
const kosemPortrait = (c: Ctx) => (
  <Photo c={c} img="kosem.jpg" cap="KOSEM SULTAN · A EUROPEAN PORTRAIT" sub="Kuefstein collection, 1600s · public domain" w={680} h={860} x={780} focus={[0.5, 0.35]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1050} text="MOTHER OF TWO SULTANS" o={ramp(c.abs, wf(253, "mother") - 0.3)} size={26} />
  </Photo>
);
const osman2Print = (c: Ctx) => (
  <Photo c={c} img="osman2.jpg" cap="OSMAN II · ENGRAVING, 1621" sub="National Library of Wales · public domain" w={680} h={880} x={780} focus={[0.5, 0.4]} zoom={1.12} mood="surprised">
    <Tag x={780} y={1050} text="1622 · THE UNTHINKABLE" o={ramp(c.abs, c.from + 0.3)} size={28} />
  </Photo>
);

export const p9: Shot[] = [
  { b: 230, kind: "close", note: "Host close-up (wry): A BEARD GROWS BACK", heading: "A BEARD GROWS BACK.", mood: "smug" },
  { b: 231, kind: "draw", note: "Istanbul arsenal: workers hammer on the quay as three new galleys float; WITHIN ABOUT A YEAR · A NEW FLEET; host", draw: shipyard },
  {
    b: 232,
    kind: "terrain",
    note: "3D map: Cyprus pinned — OTTOMAN FOR THREE CENTURIES; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.4, lat: 35.6, dist: 750, pitch: 60 },
      { at: 1, lon: 33.4, lat: 35.2, dist: 680, pitch: 62 },
    ],
    date: "1571 →",
    host: "r",
    mood: "smug",
    layers: [{ pin: PL.nicosia, title: "CYPRUS", sub: "Ottoman for three centuries", t: wf(232, "Cyprus") - 0.2 }],
  },
  { b: 233, kind: "draw", note: "Archive: Melling's engraving of an Istanbul coffee house (PD), framed; host; FROM THE MID-1500s · SOON EVERYWHERE", draw: coffeePrint, sfx: [[0.02, "archive"]] },
  { b: 235, kind: "draw", note: "A coffee house: men sit with cups, a storyteller gestures; at the door first a frowning scholar, then a Janissary closing it, then the regulars again; SCHOLARS WORRIED / SULTANS SOMETIMES CLOSED THEM / MEN KEPT GOING ANYWAY", draw: coffeeHouse },
  { b: 237, kind: "close", note: "Host close-up (wry): WHICH WAS A PROBLEM", heading: "WHICH WAS A PROBLEM", mood: "smug" },
  { b: 238, kind: "draw", note: "Archive: the 1582 festival miniature of Prince Mehmed (Surname-i Humayun, PD), framed; host; 1595 · MEHMED III BECOMES SULTAN", draw: mehmed3Mini, sfx: [[0.02, "archive"]] },
  { b: 239, kind: "text", note: "Text card (grave): nineteen brothers put to death; some were children", lines: ["1595", "Nineteen brothers were put to death. Some of them were children."] },
  { b: 241, kind: "draw", note: "Dusk at the palace wall: three small draped coffins carried out; townspeople cover their faces; THE CITY WAS HORRIFIED", draw: horrified },
  { b: 242, kind: "close", note: "Host close-up: THE END OF THE OLD SYSTEM", heading: "THE END OF THE OLD SYSTEM", mood: "grumpy" },
  { b: 243, kind: "draw", note: "1603: Sultan Ahmed I with his hand out to his younger brother, who looks up worried; 1603 · AHMED I SPARED HIS BROTHER; host", draw: spared },
  { b: 244, kind: "card", note: "Host card vs: BEFORE — princes governed provinces | AFTER — kept inside the palace", title: "A NEW WAY TO RAISE PRINCES", host: "r", mood: "grumpy", body: { vs: [{ h: "BEFORE", lines: ["sent out to govern", "provinces", "learned the job"] }, { h: "AFTER", lines: ["kept in a secluded", "part of the harem"], c: P.crimson }] } },
  { b: 245, kind: "draw", note: "A closed palace room with a barred window and a door; a prince sits reading, then looks up at the door; 'THE CAGE' · A LATER EUROPEAN NAME / THE CROWN — OR THE EXECUTIONER?", draw: cage },
  { b: 248, kind: "close", note: "Host close-up: SOME CAME OUT UNPREPARED", heading: "SOME CAME OUT UNPREPARED TO RULE", mood: "grumpy" },
  { b: 249, kind: "card", note: "Host card list: the throne now passed to the oldest male of the family — not the sultan's son", title: "A NEW RULE OF SUCCESSION", host: "r", mood: "smug", body: { list: ["The throne passed to the oldest male of the family", "— not to the sultan's son"] } },
  { b: 250, kind: "close", note: "Host close-up: POWER MOVED TO THOSE AROUND THE SULTAN", heading: "POWER MOVED AROUND THE THRONE", mood: "smug" },
  { b: 251, kind: "card", note: "Host card: icons THE VALIDE SULTAN · THE SULTAN'S MOTHER — 'the Sultanate of Women' (a later name)", title: "'THE SULTANATE OF WOMEN'", host: "r", mood: "surprised", body: { icons: [["crown", "VALIDE SULTANS"], ["people", "MOTHERS OF SULTANS"], ["paper", "A LATER WRITERS' NAME"]] } },
  { b: 253, kind: "draw", note: "Archive: a 1600s European portrait of Kosem Sultan (PD), framed; host; MOTHER OF TWO SULTANS", draw: kosemPortrait, sfx: [[0.02, "archive"]] },
  { b: 253, w: 11, kind: "draw", note: "Kosem Sultan with a seal, between two young sultans; KOSEM SULTAN · MOTHER OF TWO SULTANS · REGENT / MURDERED IN THE PALACE · 1651; host", draw: kosem },
  { b: 254, kind: "draw", note: "A Janissary walks to a bread shop and becomes its shopkeeper, his wife and son beside him; ONCE: UNMARRIED SLAVE SOLDIERS → NOW: MARRIED · SHOPKEEPERS · JOBS PASSED ON", draw: janShop },
  { b: 256, kind: "draw", note: "Smoke sky: Janissaries shake their fists before the wall, grey coins fly; LATE PAY · DEBASED COINS → RIOTS", draw: riot },
  { b: 257, kind: "draw", note: "Archive: 1621 engraving of the young Osman II (PD), framed; host; 1622 · THE UNTHINKABLE", draw: osman2Print, sfx: [[0.02, "archive"]] },
  { b: 258, kind: "draw", note: "Dusk: young Osman II stands surrounded by angry Janissaries; 1622 · THE YOUNG OSMAN II · WHO WANTED TO REFORM THEM", draw: osman2 },
  { b: 259, kind: "card", note: "Host card: 1622 — the first time Ottoman subjects killed their own sultan", title: "A FIRST", host: "r", mood: "grumpy", body: { num: "1622", caption: "the first time Ottoman subjects killed their own sultan", still: true } },
  { b: 260, kind: "close", note: "Host close-up: SOME SULTANS FOUGHT BACK", heading: "SOME SULTANS FOUGHT BACK", mood: "smug" },
  { b: 261, kind: "draw", note: "Archive: a later portrait of Murad IV (PD), framed; host; BANNED COFFEE HOUSES AND TOBACCO", draw: murad4Portrait, sfx: [[0.02, "archive"]] },
  { b: 261, w: 19, kind: "draw", note: "Night street: a man in a dark cloak with a lantern (Murad IV in disguise) walks past a smoker who freezes; BY CONTEMPORARY ACCOUNTS · NIGHT PATROLS IN DISGUISE / SOME OFFENDERS EXECUTED ON THE SPOT", draw: nightPatrol },
];

void mehmed3Draw;
