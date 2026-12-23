// Part 10 (22:30–25:00) = chapter 5 "The Scribes Who Outlived the Swords": the chancery, Nizam al-Mulk, sword vs pen,
// Persian beyond Iran, the Mongols (one short beat), the Ilkhans' Persian historians, Timur and the Timurids, the poets
// (b217–b234). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { AncientHall, Chip, Fig, Narrator, OpenBook, Plain, Sky, Smoke, Stage, Tag, INK, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b217–b219: the chancery · Nizam al-Mulk
const chancery = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="THE CHANCERY · PERSIAN SCRIBES, ACCOUNTANTS, MINISTERS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={180} text="NIZAM AL-MULK · VIZIER FOR ~30 YEARS" o={ramp(c.abs, wf(218, "Nizam") - 0.3)} size={26} />
      <Tag x={1350} y={260} text="TAX REGISTERS · COLLEGES · A HANDBOOK FOR KINGS" o={ramp(c.abs, wf(219, "tax") - 0.3)} size={22} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <rect x={300} y={820} width={560} height={50} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
      {[340, 420, 500, 580, 660, 740].map((x, i) => <rect key={x} x={x} y={790 - (i % 2) * 12} width={60} height={30} rx={6} fill="#f2e2b8" stroke={INK} strokeWidth={3} />)}
      <Fig x={420} y={1010} scale={0.58} {...look("dabir")} facing={1} rightArm={osc(s, 0.9, 70, 95)} />
      <Fig x={740} y={1010} scale={0.58} {...look("scholar")} facing={-1} rightArm={osc(s + 0.4, 0.9, 70, 95)} />
      <Fig x={1150} y={1010} scale={0.7} {...look("nizam")} facing={-1} rightArm={osc(s, 2, 40, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b220–b222: sword and throne · pen and ledger
const swordPen = (c: Ctx) => {
  const a = popIn(c.abs, wf(221, "sword") - 0.1);
  const b = popIn(c.abs, wf(222, "pen") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Tag x={960} y={110} text="A COLD DIVISION OF LABOUR" o={ramp(c.abs, c.from + 0.2)} size={34} />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <line x1={960} y1={200} x2={960} y2={1000} stroke={INK} strokeWidth={6} strokeDasharray="20 14" />
      {/* lesson (Part 10 re-render): both sides wait dimmed from the first frame, then pop in on their words */}
      {(
        <g opacity={a > 0 ? 1 : 0.28} transform={`translate(520 600) scale(${a > 0 ? a : 1}) translate(-520 -600)`}>
          <Fig x={520} y={900} scale={0.8} {...look("seljuk")} facing={1} rightArm={osc(c.sec, 2, 60, 90)} />
          <text x={520} y={980} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={P.crimson}>THE SWORD · THE THRONE</text>
          <text x={520} y={1030} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#6b5536">the Turkic elite</text>
        </g>
      )}
      {/* lesson (Part 10 re-render): both sides wait dimmed from the first frame, then pop in on their words */}
      {(
        <g opacity={b > 0 ? 1 : 0.28} transform={`translate(1400 600) scale(${b > 0 ? b : 1}) translate(-1400 -600)`}>
          <Fig x={1400} y={900} scale={0.8} {...look("nizam")} facing={-1} rightArm={osc(c.sec, 0.9, 70, 95)} />
          <text x={1400} y={980} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill="#2a55b8">THE PEN · THE LEDGER</text>
          <text x={1400} y={1030} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#6b5536">the Persian bureaucrats</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b224–b226: 1219, the sky fell in
const mongols = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
      <Chip text="1219 · THE MONGOLS" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1350} y={170} text="NISHAPUR · MERV · DESTROYED" o={ramp(c.abs, wf(226, "Nishapur") - 0.3)} size={28} />
      <Tag x={1350} y={250} text="IRRIGATION WRECKED FOR CENTURIES" o={ramp(c.abs, wf(226, "irrigation") - 0.3)} size={24} />
    </>}>
      <Sky id="cxSmoke" />
      <Plain y={880} c="#a89270" hills="#7a6a52" />
      {[300, 900, 1500].map((x, i) => <Smoke key={x} x={x} y={600} s={1.4} sec={s + i} />)}
      {[0, 1, 2].map((i) => <Fig key={i} x={420 + i * 380} y={1010} scale={0.62} {...look("mongol")} facing={1} walk={s * 6 + i} rightArm={osc(s + i, 1.1, 20, 60)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b229–b231: even the khans needed the scribes · Rashid al-Din · the Great Mongol Shahnameh
const ilkhans = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={560} y={160} text="EVEN KHANS NEEDED TAXES" o={ramp(c.abs, wf(229, "taxes") - 0.3)} size={28} />
      <Tag x={1350} y={160} text="RASHID AL-DIN · A HISTORY OF THE WORLD · IN PERSIAN" o={ramp(c.abs, wf(230, "Rashid") - 0.3)} size={22} />
      <Tag x={1350} y={240} text="1295 · GHAZAN · ILLUSTRATED SHAHNAMEHS" o={ramp(c.abs, wf(231, "Ghazan") - 0.3)} size={24} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <OpenBook x={1000} y={760} s={0.75} c="#2a6a4a" lines={ramp(c.abs, wf(231, "manuscripts") - 0.3, 2)} />
      <Fig x={430} y={1010} scale={0.66} {...look("mongol")} facing={1} holdR="papers" rightArm={osc(s, 2, 60, 90)} mood="worried" />
      <Fig x={720} y={1010} scale={0.62} {...look("rashid")} facing={-1} rightArm={osc(s, 1.4, 50, 80)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b234: the poets
const poets = (c: Ctx) => {
  const names: [string, string, string][] = [["OMAR KHAYYAM", "Nishapur", "Omar"], ["RUMI", "born in Balkh", "Rumi"], ["SAADI", "Shiraz", "Saadi"], ["HAFEZ", "Shiraz", "Hafez"]];
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={110} text="IRAN'S GREATEST POETS · UNDER TURKS AND MONGOLS" o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={960} y={1040} text="STILL QUOTED BY HEART · 700 YEARS LATER" o={ramp(c.abs, wf(234, "quote") - 0.3)} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#2a4a5a" />
      {names.map(([n, sub, w], i) => {
        const k = popIn(c.abs, wf(234, w) - 0.1);
        const x = 270 + i * 460;
        // lesson (Part 8): never open on an empty board — the four poets wait as dim silhouettes, then pop in on their names
        return k > 0 ? (
          <g key={n}>
            <g transform={`translate(${x} 860) scale(${k}) translate(${-x} -860)`}>
              <Fig x={x} y={860} scale={0.62} {...look("poet")} facing={1} rightArm={osc(c.sec + i, 1.6, 50, 90)} />
            </g>
            <text x={x} y={930} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill="#f7e8c6" opacity={Math.min(1, k)}>{n}</text>
            <text x={x} y={975} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={28} fill="#cdd8de" opacity={Math.min(1, k)}>{sub}</text>
          </g>
        ) : (
          <g key={n} opacity={0.28}>
            <Fig x={x} y={860} scale={0.62} {...look("poet")} facing={1} rightArm={osc(c.sec + i, 1.6, 50, 90)} />
            <text x={x} y={930} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill="#f7e8c6">?</text>
          </g>
        );
      })}
    </Stage>
  );
};

export const p10: Shot[] = [
  { b: 217, kind: "draw", note: "A hall of scribes: two clerks write at a table of scrolls while the vizier Nizam al-Mulk directs; chip THE CHANCERY; NIZAM AL-MULK · VIZIER FOR ~30 YEARS · TAX REGISTERS · COLLEGES · A HANDBOOK FOR KINGS; host", draw: chancery },
  { b: 220, kind: "draw", note: "A COLD DIVISION OF LABOUR: split screen — a Seljuk lord (THE SWORD · THE THRONE, the Turkic elite) and Nizam al-Mulk (THE PEN · THE LEDGER, the Persian bureaucrats) pop in", draw: swordPen, sfx: [[0.3, "card"], [0.7, "card"]] },
  {
    b: 223,
    kind: "terrain",
    note: "3D map: Persian spreads as the court language — Anatolia, Central Asia, then towards Mughal India (arrows); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 50.0, lat: 36.0, dist: 4400, pitch: 55 },
      { at: 1, lon: 54.0, lat: 34.0, dist: 5200, pitch: 54 },
    ],
    date: "11th – 17th c.",
    host: "r",
    mood: "happy",
    layers: [
      { label: [53.0, 33.5], text: "PERSIAN", size: 48, at: 0.05 },
      { route: [[50.0, 35.0], [43.0, 38.5], [34.0, 39.0]], color: P.gold, t: wf(223, "Anatolia") - 0.4, dur: 1.2, w: 8 },
      { label: [33.0, 40.3], text: "ANATOLIA", size: 28, t: wf(223, "Anatolia") - 0.2 },
      { route: [[55.0, 36.0], [60.0, 38.5], [65.0, 40.0]], color: P.gold, t: wf(223, "Central") - 0.4, dur: 1.2, w: 8 },
      { label: [65.0, 41.5], text: "CENTRAL ASIA", size: 28, t: wf(223, "Central") - 0.2 },
      { route: [[60.0, 33.0], [66.0, 31.0], [72.0, 29.0]], color: P.gold, t: wf(223, "Mughal") - 0.4, dur: 1.2, w: 8 },
      { label: [67.0, 32.2], text: "MUGHAL INDIA", size: 28, t: wf(223, "Mughal") - 0.2 },
    ],
  },
  { b: 224, kind: "draw", note: "1219: smoke over a ruined plain; Mongol horsemen march through; NISHAPUR · MERV · DESTROYED · IRRIGATION WRECKED FOR CENTURIES", draw: mongols },
  {
    b: 227,
    kind: "terrain",
    note: "3D map: Hulagu takes Baghdad (1258) and founds the Ilkhanate, based in Iran (approx. label); host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 46.0, lat: 35.0, dist: 3400, pitch: 56 },
      { at: 1, lon: 50.0, lat: 35.5, dist: 3800, pitch: 56 },
    ],
    date: "1258",
    host: "r",
    mood: "grumpy",
    layers: [
      { pin: PL.baghdad, title: "BAGHDAD · 1258", sub: "Hulagu, grandson of Genghis Khan", box: [40.5, 30.0], t: wf(227, "Baghdad") - 0.3 },
      { city: PL.tabriz, text: "TABRIZ", capital: true, t: wf(227, "Ilkhanate") - 0.4 },
      { label: [52.0, 33.5], text: "THE ILKHANATE", size: 44, t: wf(227, "Ilkhanate") - 0.2 },
    ],
  },
  { b: 228, kind: "close", note: "Host close-up: THE LEDGER SNAPS BACK", heading: "THE LEDGER SNAPS BACK", mood: "smug" },
  { b: 229, kind: "draw", note: "A Mongol khan juggles tax papers; the historian Rashid al-Din writes; a big illustrated Shahnameh fills in; EVEN KHANS NEEDED TAXES · RASHID AL-DIN · A HISTORY OF THE WORLD · IN PERSIAN · 1295 · GHAZAN · ILLUSTRATED SHAHNAMEHS; host", draw: ilkhans },
  {
    b: 232,
    kind: "terrain",
    note: "3D map: Timur ravages Iran — ISFAHAN 1387 (skull towers); then the Timurids make Herat and Samarkand centres of Persian art; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 54.0, lat: 34.0, dist: 3600, pitch: 56 },
      { at: 1, lon: 61.0, lat: 37.0, dist: 3400, pitch: 57 },
    ],
    date: "1380s – 1500",
    host: "r",
    mood: "grumpy",
    layers: [
      { pin: PL.isfahan, title: "ISFAHAN · 1387", sub: "Timur's towers of skulls", t: wf(232, "Isfahan") - 0.3 },
      { city: PL.herat, text: "HERAT", capital: true, t: wf(233, "Herat") - 0.2 },
      { city: PL.samarkand, text: "SAMARKAND", capital: true, t: wf(233, "Samarkand") - 0.2 },
      { label: [62.5, 32.6], text: "PAINTING · TILEWORK · POETRY", size: 26, color: P.goldLight, t: wf(233, "painting") - 0.3 },
    ],
  },
  { b: 234, kind: "draw", note: "IRAN'S GREATEST POETS · UNDER TURKS AND MONGOLS: OMAR KHAYYAM (Nishapur) · RUMI (born in Balkh) · SAADI · HAFEZ (Shiraz) pop in on their names; STILL QUOTED BY HEART · 700 YEARS LATER", draw: poets, sfx: [[0.15, "card"], [0.3, "card"], [0.5, "card"], [0.6, "card"]] },
];
