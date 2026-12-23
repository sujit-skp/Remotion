// Part 12 (27:30–30:00) = Selim III and the New Order, Mahmud II ends the Janissaries (1826), the fez, nationalism, Greece,
// Navarino, Muhammad Ali, the Tanzimat (1839), the "sick man" (1853), the Crimean War (chapter 13 opens at 28:26).
// Archive: Selim III (Warnia-Zarzecki), Mahmud II (Schlesinger), Delacroix's Chios, Garneray's Navarino, Muhammad Ali (Couder).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Cannon, Chip, Fig, Flames, Hills, Narrator, Paving, Photo, Sky, Smoke, Stage, Tag, Tree, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

const flashAt = (sec: number, period: number, ph = 0) => Math.max(0, 1 - (((sec + ph) % period) / 0.3));

// ---------------------------------------------------------------- b316: the New Order drills; Janissaries glare
const newOrder = (c: Ctx) => {
  const s = c.sec;
  const step = Math.floor(s * 2) % 2;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="NIZAM-I CEDID · 'THE NEW ORDER'" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1240} y={160} text="A THREAT TO THEIR VERY EXISTENCE" o={ramp(c.abs, wf(316, "threat") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Paving y={880} c="#cdbd98" />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={260 + i * 150} y={1012} scale={0.48} {...look("nizam")} rightArm={step ? 15 : 35} leftArm={step ? 30 : 10} lean={step ? 2 : -2} />
      ))}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={1200 + i * 170} y={1012} scale={0.5} {...look("janissary")} facing={-1} holdR="sword" rightArm={osc(s + i * 0.4, 1.4, 60, 110)} mood="angry" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b320: June 1826 — the Janissaries overturn their soup cauldrons
const revolt1826 = (c: Ctx) => {
  const s = c.sec;
  const tip = ramp(c.abs, c.from + 1.2, 0.6);
  return (
    <Stage c={c} z0={1.02} z1={1.06} focus={[960, 640]} over={<>
      <Chip text="ISTANBUL · JUNE 1826" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={160} text="THE JANISSARIES REVOLT ONCE MORE" o={ramp(c.abs, wf(320, "revolted") - 0.4)} size={30} />
      <Tag x={960} y={230} text="THEIR SIGN OF REVOLT: OVERTURNED SOUP CAULDRONS" o={ramp(c.abs, c.from + 1.6)} size={22} dark={false} />
    </>}>
      <Sky id="cxDusk" />
      <Paving y={880} c="#9a8a6a" />
      <g transform={`translate(960 880) rotate(${tip * 100})`}>
        <path d="M -110 -150 L 110 -150 L 90 -20 Q 0 20 -90 -20 Z" fill="#6a6a72" stroke={INK} strokeWidth={6} />
        <rect x={-125} y={-170} width={250} height={28} rx={10} fill="#8a8a92" stroke={INK} strokeWidth={5} />
      </g>
      {tip > 0.6 && <ellipse cx={1150} cy={900} rx={150 * tip} ry={20} fill="#d8b070" opacity={0.8} />}
      {[0, 1].map((i) => <Fig key={i} x={560 - i * 200} y={1012} scale={0.54} {...look("janissary")} holdR="none" rightArm={osc(s + i, 0.7, 120, 165)} leftArm={osc(s + i, 0.7, 100, 150, 0.5)} mood="angry" />)}
      {[0, 1].map((i) => <Fig key={i} x={1460 + i * 200} y={1012} scale={0.54} {...look("janissary")} facing={-1} holdR="sword" rightArm={osc(s + i, 0.8, 110, 160)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b321: loyal gunners shell the barracks
const shelling = (c: Ctx) => {
  const s = c.sec;
  const fl = flashAt(s, 1.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1000, 640]} over={<Tag x={1100} y={160} text="LOYAL TROOPS SHELL THE JANISSARY BARRACKS" o={ramp(c.abs, c.from + 0.3)} size={28} />}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={880} width={2040} height={280} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      <g transform="translate(1380 880)">
        <rect x={-380} y={-300} width={760} height={300} fill="#c8b08a" stroke={INK} strokeWidth={5} />
        <rect x={-400} y={-330} width={800} height={36} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-330 + i * 118} y={-240} width={60} height={90} fill="#3a2a22" stroke={INK} strokeWidth={4} />)}
        <rect x={-50} y={-120} width={100} height={120} fill="#4a3424" stroke={INK} strokeWidth={4} />
      </g>
      <Flames x={1200} y={560} s={0.55} sec={s} />
      <Flames x={1560} y={560} s={0.5} sec={s + 0.6} />
      <Smoke x={1380} y={460} s={0.8} sec={s} />
      <Cannon x={420} y={960} s={0.65} fire={fl} />
      <Fig x={250} y={1012} scale={0.48} {...look("nizam")} holdR="pole" rightArm={osc(s, 1.3, 40, 80)} lean={6} />
      <Fig x={620} y={1012} scale={0.48} {...look("nizam")} facing={-1} holdR="none" rightArm={100} leftArm={osc(s, 1.3, 70, 110)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b324–b325: out went the turban, in came the fez
const fezSwap = (c: Ctx) => {
  const s = c.sec;
  const fez = wf(325, "fez");
  const isFez = c.abs > fez - 0.15;
  return (
    <Stage c={c} z0={1.04} z1={1.08} focus={[960, 620]} over={<>
      <Tag x={960} y={160} text="OUT: THE TURBAN (FOR OFFICIALS)" o={ramp(c.abs, c.from + 0.2) * (1 - ramp(c.abs, fez - 0.5, 0.3))} size={32} />
      <Tag x={960} y={160} text="IN: THE FEZ" o={ramp(c.abs, fez - 0.2)} size={36} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#efe3c8" />
      <rect x={-60} y={880} width={2040} height={300} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      <g transform="translate(960 840)">
        <rect x={-120} y={-420} width={240} height={420} rx={10} fill="#d8c8a8" stroke={INK} strokeWidth={5} />
        <rect x={-95} y={-395} width={190} height={330} rx={8} fill="#cfe6f2" stroke={INK} strokeWidth={4} />
      </g>
      <Fig x={720} y={1012} scale={0.62} {...look("official")} hat={isFez ? "fez" : "sultan"} hatColor={isFez ? P.crimson : undefined} holdR="none" rightArm={isFez ? osc(s, 1.6, 120, 150) : 150} leftArm={isFez ? 40 : 140} mood={isFez ? "happy" : "surprised"} />
      {c.abs > fez - 0.6 && (
        <g transform={`translate(${lerp(720, 420, ramp(c.abs, fez - 0.6, 0.5))} ${lerp(660, 900, ramp(c.abs, fez - 0.6, 0.5))}) rotate(${ramp(c.abs, fez - 0.6, 0.5) * -80})`}>
          <ellipse cx={0} cy={-20} rx={58} ry={46} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
          <path d="M -40 -30 Q 0 -10 40 -30" fill="none" stroke="#cfc6b2" strokeWidth={4} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b330: 1821 — Greeks rise
const greekRising = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<>
      <Chip text="GREECE · 1821" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={900} y={160} text="THE GREEK WAR OF INDEPENDENCE BEGINS" o={ramp(c.abs, wf(330, "revolt") - 0.4)} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Hills y={900} c="#9cc46a" c2="#7fa85e" />
      <Tree x={1500} y={900} s={0.7} c="#6a8a4a" />
      <g transform="translate(620 1012)">
        <line x1={0} y1={0} x2={0} y2={-460} stroke="#6a4426" strokeWidth={10} />
        <g transform={`translate(0 -460) skewY(${osc(s, 1.4, -4, 4)})`}>
          <rect x={0} y={0} width={220} height={140} fill="#2a6ac4" stroke={INK} strokeWidth={4} />
          <rect x={0} y={56} width={220} height={28} fill="#fbfaf6" />
          <rect x={96} y={0} width={28} height={140} fill="#fbfaf6" />
        </g>
      </g>
      <Fig x={560} y={1012} scale={0.5} {...look("greekRebel")} holdR="none" rightArm={140} leftArm={osc(s, 1.4, 90, 130)} mood="angry" />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1000 + i * 160, 860 + i * 160, Math.min(1, s / 2))} y={1012} scale={0.46} {...look("greekRebel")} facing={-1} walk={s < 2 ? s * 5 + i : undefined} rightArm={osc(s + i, 1, 20, 150)} mood="angry" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b343: 1853 — the tsar and the British ambassador
const sickMan = (c: Ctx) => {
  const s = c.sec;
  const sick = wf(343, "sick");
  const bub = popIn(c.abs, sick - 0.3);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="ST PETERSBURG · 1853" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={700} y={160} text="TSAR NICHOLAS I · TO THE BRITISH AMBASSADOR" o={ramp(c.abs, wf(343, "Nicholas") - 0.4)} size={24} />
      <Tag x={1460} y={740} text="'A SICK MAN' · AS REPORTED" o={ramp(c.abs, sick + 0.3)} size={24} dark={false} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#e8dcc0" />
      <rect x={-60} y={880} width={2040} height={300} fill="#8a5a3a" stroke={INK} strokeWidth={5} />
      {[200, 1700].map((x) => <rect key={x} x={x - 40} y={140} width={80} height={740} fill="#d8c8a0" stroke={INK} strokeWidth={5} />)}
      <rect x={580} y={800} width={360} height={30} fill="#6a4426" stroke={INK} strokeWidth={5} />
      <rect x={600} y={830} width={20} height={80} fill="#6a4426" />
      <rect x={900} y={830} width={20} height={80} fill="#6a4426" />
      <Fig x={460} y={1012} scale={0.6} {...look("russian")} coat="#2f5a3a" trim={P.gold} hat="none" hair="parted" hairColor="#8a6a4a" beard="moustache" beardColor="#8a6a4a" holdR="none" rightArm={osc(s, 1.6, 80, 120)} leftArm={30} mood="sly" />
      <Fig x={1060} y={1012} scale={0.58} {...look("diplomat")} facing={-1} holdR="papers" rightArm={60} leftArm={osc(s, 2, 30, 50)} mood={c.abs > sick ? "surprised" : "calm"} />
      {bub > 0 && (
        <g transform={`translate(1380 480) scale(${bub})`}>
          <ellipse cx={0} cy={0} rx={300} ry={190} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <circle cx={-250} cy={220} r={22} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
          <circle cx={-310} cy={270} r={12} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
          <rect x={-200} y={20} width={400} height={60} rx={10} fill="#d8c8a0" stroke={INK} strokeWidth={4} />
          <rect x={-200} y={-20} width={400} height={50} rx={20} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
          <circle cx={-130} cy={-30} r={44} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
          <path d="M -160 -70 L -100 -70 L -108 -112 L -152 -112 Z" fill={P.crimson} stroke={INK} strokeWidth={4} />
          <path d="M -145 -30 l 10 6 M -125 -30 l 10 6" stroke={INK} strokeWidth={4} />
          <path d="M -140 -6 Q -130 -14 -118 -6" fill="none" stroke={INK} strokeWidth={4} />
          <text x={120} y={-60} fontFamily="Cinzel" fontWeight={700} fontSize={44} fill="#4a8a4a">{"\u2715 \u2715"}</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b347: the Crimean War — Britain, France and the Ottomans against Russia
const crimeanWar = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="THE CRIMEAN WAR · 1853–1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={760} y={160} text="BRITAIN · FRANCE · OTTOMANS" o={ramp(c.abs, wf(347, "fought") - 0.4)} size={30} />
      <Tag x={1560} y={160} text="RUSSIA" o={ramp(c.abs, wf(347, "fought") - 0.2)} size={30} dark={false} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={880} width={2040} height={280} fill="#a8a07a" stroke={INK} strokeWidth={5} />
      <Smoke x={1300} y={700} s={0.7} sec={s} c="#7a7270" />
      <Cannon x={200} y={960} s={0.55} fire={flashAt(s, 1.6)} />
      <Fig x={480} y={1012} scale={0.48} {...look("brCrimea")} rightArm={osc(s, 1.2, 15, 40)} lean={4} />
      <Fig x={680} y={1012} scale={0.48} {...look("brCrimea")} coat="#2a3a8a" trim={P.crimson} hat="peaked" hatColor={P.crimson} beard="moustache" rightArm={osc(s, 1.2, 15, 40, 0.3)} lean={4} />
      <Fig x={880} y={1012} scale={0.48} {...look("nizam")} rightArm={osc(s, 1.2, 15, 40, 0.6)} lean={4} />
      {[0, 1].map((i) => <Fig key={i} x={1500 + i * 180} y={1012} scale={0.48} {...look("russian")} facing={-1} rightArm={osc(s + i, 1.2, 15, 40)} lean={4} />)}
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 314, kind: "close", note: "Host close-up: SELIM III SAW THE DANGER", heading: "SELIM III SAW THE DANGER", mood: "surprised" },
  { b: 315, kind: "draw", note: "Archive: Selim III by Joseph Warnia-Zarzecki (PD), framed; host; NIZAM-I CEDID · 'THE NEW ORDER'", draw: (c: Ctx) => (
    <Photo c={c} img="selim3.jpg" cap="SULTAN SELIM III" sub="Joseph Warnia-Zarzecki · public domain" w={600} h={900} x={760} focus={[0.5, 0.35]} zoom={1.1} mood="surprised">
      <Tag x={760} y={1050} text="NIZAM-I CEDID · 'THE NEW ORDER'" o={ramp(c.abs, wf(315, "Nizam-i") - 0.3)} size={26} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 316, kind: "draw", note: "Blue-coated New Order soldiers in fezzes drill in a line; three Janissaries glare with swords; NIZAM-I CEDID / A THREAT TO THEIR VERY EXISTENCE", draw: newOrder },
  { b: 317, kind: "card", note: "Host card timeline: 1807 overthrown → 1808 killed in the palace", title: "THE END OF SELIM III", host: "r", mood: "grumpy", body: { timeline: [["1807", "the Janissaries help overthrow him"], ["1808", "killed in the palace"]] } },
  { b: 319, kind: "draw", note: "Archive: Mahmud II by Henry Guillaume Schlesinger (PD), framed; host; HIS COUSIN · HE WAITED 18 YEARS", draw: (c: Ctx) => (
    <Photo c={c} img="mahmud2.jpg" cap="SULTAN MAHMUD II" sub="Henry Guillaume Schlesinger · public domain" w={680} h={900} x={760} focus={[0.5, 0.3]} zoom={1.1} mood="smug">
      <Tag x={760} y={1050} text="HE WAITED 18 YEARS" o={ramp(c.abs, wf(319, "waited") - 0.3)} size={28} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 320, kind: "draw", note: "Dusk: Janissaries tip over a big soup cauldron and shake their fists; ISTANBUL · JUNE 1826 / THE JANISSARIES REVOLT ONCE MORE / THEIR SIGN OF REVOLT: OVERTURNED SOUP CAULDRONS", draw: revolt1826 },
  { b: 321, kind: "draw", note: "A cannon fires at the burning Janissary barracks; New Order gunners load it; LOYAL TROOPS SHELL THE JANISSARY BARRACKS", draw: shelling },
  { b: 322, kind: "card", note: "Host card: ABOLISHED — the Janissary corps, after more than four centuries", title: "1826", host: "r", mood: "grumpy", body: { num: "ABOLISHED", caption: "the Janissary corps · after more than four centuries · thousands killed", still: true } },
  { b: 323, kind: "close", note: "Host close-up: 'THE AUSPICIOUS INCIDENT'", heading: "'THE AUSPICIOUS INCIDENT'", mood: "smug" },
  { b: 324, kind: "draw", note: "An official by a window: his white turban flies off and a red fez pops on; OUT: THE TURBAN (FOR OFFICIALS) → IN: THE FEZ; host", draw: fezSwap },
  { b: 326, kind: "card", note: "Host card list: the old army gone · build a new state · and pay for it", title: "WHAT NOW?", host: "r", mood: "surprised", body: { list: ["The old army: gone", "Next: build a new state", "…and pay for it"] } },
  { b: 329, kind: "card", note: "Host card: NATIONALISM — an idea more dangerous than any army", title: "THE NINETEENTH CENTURY", host: "r", mood: "grumpy", body: { num: "NATIONALISM", caption: "an idea more dangerous than any army", still: true } },
  { b: 330, kind: "draw", note: "Hills: a Greek fighter raises a blue-and-white cross flag, more fighters run in; GREECE · 1821 / THE GREEK WAR OF INDEPENDENCE BEGINS; host", draw: greekRising },
  { b: 331, kind: "draw", note: "Archive: Delacroix, The Massacre at Chios, 1824 (PD), framed; host; captioned honestly — BOTH SIDES MASSACRED CIVILIANS", draw: (c: Ctx) => (
    <Photo c={c} img="delacroix_chios.jpg" cap="THE MASSACRE AT CHIOS, 1822" sub="Eugene Delacroix, 1824 · one side's victims · public domain" w={720} h={900} x={760} focus={[0.5, 0.55]} zoom={1.1} mood="grumpy">
      <Tag x={760} y={1050} text="BOTH SIDES MASSACRED CIVILIANS" o={ramp(c.abs, wf(331, "massacred") - 0.3)} size={28} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  { b: 331, w: 4, kind: "draw", note: "Archive: Garneray's Battle of Navarino (PD), framed; host; 1827 · BRITAIN, FRANCE AND RUSSIA DESTROY THE OTTOMAN-EGYPTIAN FLEET", draw: (c: Ctx) => (
    <Photo c={c} img="navarino.jpg" cap="THE BATTLE OF NAVARINO, 1827" sub="Ambroise-Louis Garneray · public domain" w={1160} h={734} x={800} focus={[0.5, 0.5]} zoom={1.12} mood="surprised">
      <Tag x={800} y={1046} text="BRITAIN · FRANCE · RUSSIA SINK THE OTTOMAN-EGYPTIAN FLEET" o={ramp(c.abs, wf(331, "destroyed") - 0.3)} size={22} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 332,
    kind: "terrain",
    note: "3D map: Greece pinned — INDEPENDENT · 1830; Serbia labelled — SELF-GOVERNING; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 22.5, lat: 41.0, dist: 2100, pitch: 58 },
      { at: 1, lon: 22.0, lat: 41.5, dist: 1950, pitch: 60 },
    ],
    date: "1830",
    host: "r",
    mood: "grumpy",
    layers: [
      { pin: PL.athens, title: "GREECE", sub: "independent · 1830", t: wf(332, "Greece") - 0.3 },
      { pulse: PL.athens, color: "#4a8ae0", t: wf(332, "independent") - 0.2 },
      { label: [20.9, 44.6], text: "SERBIA · SELF-GOVERNING", size: 36, t: wf(333, "Serbia") - 0.3 },
    ],
  },
  { b: 334, kind: "close", note: "Host close-up: THEN — A THREAT FROM INSIDE", heading: "THEN, A THREAT FROM INSIDE", mood: "surprised" },
  { b: 335, kind: "draw", note: "Archive: Muhammad Ali by Auguste Couder (PD), framed; host; GOVERNOR OF EGYPT · HIS OWN MODERN ARMY", draw: (c: Ctx) => (
    <Photo c={c} img="muhammad_ali.jpg" cap="MUHAMMAD ALI" sub="Auguste Couder, 1841 · public domain" w={700} h={900} x={760} focus={[0.5, 0.35]} zoom={1.1} mood="surprised">
      <Tag x={760} y={1050} text="GOVERNOR OF EGYPT · HIS OWN MODERN ARMY" o={ramp(c.abs, wf(335, "army") - 0.3)} size={24} />
    </Photo>
  ), sfx: [[0.02, "archive"]] },
  {
    b: 336,
    kind: "terrain",
    note: "3D map: a green Egyptian arrow from Cairo north through Syria into Anatolia; KONYA · 1832 and NEZIB · 1839; ONLY EUROPEAN PRESSURE STOPPED HIM; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 33.5, lat: 34.0, dist: 2700, pitch: 58 },
      { at: 1, lon: 34.0, lat: 35.0, dist: 2500, pitch: 60 },
    ],
    date: "1831–1841",
    host: "r",
    mood: "surprised",
    layers: [
      { route: [[31.25, 30.05], [34.4, 31.5], [36.3, 33.5], [37.15, 36.2], [35.0, 37.3], [32.5, 37.87]], color: "#3a8a4a", dash: false, w: 12, at: 0.02, dur: 1.6 },
      { pin: PL.konya, title: "KONYA · 1832", sub: "the sultan's army beaten", box: [27.5, 39.2], at: 0.25 },
      { pin: [37.8, 37.0], title: "NEZIB · 1839", sub: "beaten again", box: [41.0, 34.0], at: 0.4 },
      { label: [28.5, 33.6], text: "ONLY EUROPEAN PRESSURE STOPPED HIM", size: 32, t: wf(337, "European") - 0.4 },
    ],
  },
  { b: 338, kind: "close", note: "Host close-up: THE ANSWER: REFORM", heading: "THE ANSWER: REFORM", mood: "happy" },
  { b: 339, kind: "draw", note: "Topkapi's rose garden: an official reads a decree from a scroll to Muslim and Christian subjects (an Orthodox priest, an Armenian) among rose bushes; 1839 · THE ROSE GARDEN OF TOPKAPI / THE TANZIMAT · 'THE REORGANIZATION'", draw: (c: Ctx) => {
    const s = c.sec;
    return (
      <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
        <Chip text="1839 · THE ROSE GARDEN OF TOPKAPI" o={ramp(c.abs, c.from + 0.2)} />
        <Tag x={960} y={160} text="THE TANZIMAT · 'THE REORGANIZATION'" o={ramp(c.abs, wf(339, "Tanzimat") - 0.3)} size={32} />
      </>}>
        <Sky id="cxDay" />
        <rect x={-60} y={860} width={2040} height={280} fill="#8ab86a" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} transform={`translate(${120 + i * 220} ${880 - (i % 2) * 14})`}>
            <ellipse cx={0} cy={-40} rx={70} ry={50} fill="#3f7a3f" stroke={INK} strokeWidth={4} />
            {[[-30, -60], [20, -70], [0, -30], [40, -40], [-40, -26]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={12 * popIn(c.abs, c.from + 0.2 + i * 0.06)} fill={j % 2 ? "#e0405a" : "#f06a8a"} stroke={INK} strokeWidth={2} />)}
          </g>
        ))}
        <rect x={360} y={780} width={260} height={100} fill="#d8c8a8" stroke={INK} strokeWidth={5} />
        <Fig x={490} y={780} scale={0.52} {...look("official")} rightArm={osc(s, 2, 70, 90)} leftArm={60} mood="calm" />
        <Fig x={900} y={1012} scale={0.48} {...look("muteferrika")} facing={-1} holdR="none" rightArm={osc(s, 1.6, 30, 50)} mood="happy" />
        <Fig x={1080} y={1012} scale={0.48} {...look("greekPriest")} facing={-1} leftArm={osc(s, 1.8, 30, 60)} mood="calm" />
        <Fig x={1260} y={1012} scale={0.48} {...look("armenianM")} facing={-1} holdR="none" rightArm={osc(s, 1.4, 30, 60)} mood="surprised" />
      </Stage>
    );
  } },
  { b: 340, kind: "card", note: "Host card icons: SECURITY OF LIFE + PROPERTY · FAIR TAXES · EQUALITY FOR MUSLIMS AND NON-MUSLIMS (OVER DECADES)", title: "THE PROMISES", host: "r", mood: "happy", body: { icons: [["shield", "SAFE LIFE + PROPERTY"], ["coin", "FAIR TAXES"], ["people", "EQUALITY · OVER DECADES"]] } },
  { b: 341, kind: "card", note: "Host card vs: A GENUINE ATTEMPT — to build a modern state | BUT — many Muslims lost old privileges; nationalism went on", title: "DID IT WORK?", host: "r", mood: "grumpy", body: { vs: [{ h: "A REAL ATTEMPT", lines: ["to build a", "modern state"] }, { h: "BUT", lines: ["many Muslims lost", "old privileges", "nationalism went on"], c: P.crimson }] } },
  { b: 343, kind: "draw", note: "A St Petersburg hall: Tsar Nicholas I talks to the British ambassador; a bubble shows a man in a fez sick in bed; ST PETERSBURG · 1853 / TSAR NICHOLAS I · TO THE BRITISH AMBASSADOR / 'A SICK MAN' · AS REPORTED", draw: sickMan },
  { b: 344, kind: "close", note: "Host close-up: 'THE SICK MAN OF EUROPE'", heading: "'THE SICK MAN OF EUROPE'", mood: "smug" },
  {
    b: 345,
    kind: "terrain",
    note: "3D map: a green Russian arrow aims at Istanbul; Istanbul pulses gold; BRITAIN + FRANCE: NOT ISTANBUL; host",
    map: "ot-med",
    cam: [
      { at: 0, lon: 31.0, lat: 43.0, dist: 2000, pitch: 58 },
      { at: 1, lon: 30.0, lat: 42.5, dist: 1850, pitch: 60 },
    ],
    date: "1853",
    host: "r",
    mood: "grumpy",
    layers: [
      { label: [34.5, 47.8], text: "RUSSIA", size: 46, at: 0.05 },
      { route: [[33.5, 44.6], [31.5, 43.2], [29.6, 41.6], [28.98, 41.0]], color: "#3a9a5a", dash: false, w: 15, at: 0.1, dur: 1.4 },
      { pulse: PL.istanbul, color: P.gold, t: wf(346, "Istanbul") - 0.5 },
      { label: [27.0, 39.6], text: "BRITAIN + FRANCE: NOT ISTANBUL", size: 32, t: wf(346, "want") - 0.3 },
    ],
  },
  { b: 347, kind: "draw", note: "Smoke battlefield: British, French and Ottoman soldiers fire side by side with a cannon; Russian soldiers opposite; THE CRIMEAN WAR · 1853–1856 / BRITAIN · FRANCE · OTTOMANS vs RUSSIA", draw: crimeanWar },
];

void Narrator;
