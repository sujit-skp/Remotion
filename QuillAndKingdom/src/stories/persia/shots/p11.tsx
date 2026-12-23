// Part 11 (25:00–27:30) = the ledger at 1500 (b235–b240) + chapter 6 "Red Hats and Turquoise Domes": Ismail, the Shia
// state, Chaldiran (from the Iranian side), Shah Abbas, the move to Isfahan (b241–b258). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import { Chip, Cloud, Fig, Horse, Ledger, Narrator, Plain, Sky, Smoke, Stage, Tag, INK, lerp, look, osc, popIn, ramp, wf, wt } from "../draw";

// ---------------------------------------------------------------- b235–b239: the ledger at 1500
const ledger1500 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
    <Tag x={900} y={760} text="NO FIXED BORDERS · RIVAL TURKMEN CONFEDERATIONS" o={ramp(c.abs, wf(236, "borders") - 0.3)} size={26} />
    <Tag x={900} y={840} text="MOSTLY SUNNI · LIKE THE OTTOMANS" o={ramp(c.abs, wf(238, "Sunni") - 0.3)} size={26} />
    <Narrator c={c} mood="smug" />
  </>}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <Ledger x={900} y={160} s={1} era="c. 1500" vals={["TURKMEN CONFEDERATIONS", "PERSIAN", "STILL BURIED IN BABYLON"]} on={[1, 1, ramp(c.abs, wf(239, "Cyrus") - 0.3)]} hi={ramp(c.abs, wf(239, "Cyrus") - 0.3) > 0.5 ? 2 : 0} />
  </Stage>
);

// ---------------------------------------------------------------- b240–b243: a fourteen-year-old rides into Tabriz
const ismail = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(1, c.dur * 0.7));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      {/* b240: the boy rides out of the northwest (chip from the first frame); b243: Tabriz 1501 with the tags */}
      {c.abs < wt(241) ? (
        <Chip text="A 14-YEAR-OLD RIDES OUT OF THE NORTHWEST" o={ramp(c.abs, c.from + 0.1)} />
      ) : (
        <>
          <Chip text="TABRIZ · 1501" o={ramp(c.abs, c.from + 0.1)} />
          <Tag x={1350} y={170} text="ISMAIL · 14 · HEAD OF THE SAFAVID ORDER · ARDABIL" o={ramp(c.abs, wf(243, "Ismail") - 0.3)} size={24} />
          <Tag x={1350} y={250} text="THE QIZILBASH · 'RED HEADS'" o={ramp(c.abs, wf(243, "Qizilbash") - 0.3)} size={26} />
          <Tag x={1350} y={330} text="CROWNS HIMSELF SHAH" o={ramp(c.abs, wf(243, "crowned") - 0.3)} size={28} />
        </>
      )}
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={700} y={190} s={0.8} />
      <Plain y={880} c="#d9c08a" hills="#9a9a6a" />
      <g transform={`translate(${lerp(-200, 700, k)} 0)`}>
        <Horse x={0} y={1000} s={0.8} c="#f2ecdc" facing={1} gait={s * 6} />
        <Fig x={-10} y={800} scale={0.52} {...look("ismail")} pose="sit" facing={1} rightArm={110} />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${lerp(-500 - i * 240, 380 - i * 240, k)} 0)`}>
          <Horse x={0} y={1010} s={0.7} c={["#8a5a2a", "#4a3a2a", "#c9a26a"][i]} facing={1} gait={s * 6 + i} />
          <Fig x={-8} y={835} scale={0.46} {...look("qizilbash")} pose="sit" facing={1} rightArm={30} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b244–b246: Twelver Shia Islam, the religion of the state
const shia = (c: Ctx) => {
  const d = ramp(c.abs, wf(246, "Twelver") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={130} text="A DECISION THAT REWIRED THE MIDDLE EAST" o={ramp(c.abs, c.from + 0.1)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <g opacity={0.3 + 0.7 * ramp(c.abs, wf(245, "Sunni") - 0.3)}>
        <rect x={180} y={300} width={620} height={300} rx={22} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
        <text x={490} y={420} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill="#6a5a4a">MOST SUBJECTS</text>
        <text x={490} y={500} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={60} fill="#2a7a4a">SUNNI</text>
      </g>
      <text x={960} y={470} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={80} fill={INK} opacity={0.3 + 0.7 * d}>→</text>
      <g opacity={0.3 + 0.7 * d} transform={`translate(1430 450) scale(${0.85 + 0.15 * d}) translate(-1430 -450)`}>
        <rect x={1080} y={300} width={700} height={300} rx={22} fill="#fff2b0" stroke={P.crimson} strokeWidth={8} />
        <text x={1430} y={420} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill="#6a5a4a">THE STATE</text>
        <text x={1430} y={500} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={56} fill={P.crimson}>TWELVER SHIA</text>
      </g>
      <Fig x={960} y={1000} scale={0.62} {...look("ismail")} facing={1} rightArm={osc(c.sec, 2, 100, 130)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b253–b254: Chaldiran — cannon beat cavalry
const chaldiran = (c: Ctx) => {
  const s = c.sec;
  const boom = (s * 0.7) % 1;
  return (
    <Stage c={c} z0={1.03} z1={1} focus={[960, 620]} over={<>
      <Chip text="CHALDIRAN · 1514" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={170} text="THE SHAH WAS NOT INVINCIBLE" o={ramp(c.abs, wf(254, "invincible") - 0.3)} size={26} />
      <Tag x={1300} y={250} text="CAVALRY COULD NOT BEAT GUNPOWDER" o={ramp(c.abs, wf(254, "gunpowder") - 0.3)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <Plain y={880} c="#b8a07a" hills="#8a7a5a" />
      {/* Ottoman guns + Janissaries on the right */}
      {[1350, 1600].map((x, i) => (
        <g key={x}>
          <rect x={x - 90} y={930} width={180} height={40} rx={18} fill="#4a4a4a" stroke={INK} strokeWidth={5} transform={`rotate(-8 ${x} 950)`} />
          <circle cx={x - 40} cy={985} r={30} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
          {boom < 0.25 && <circle cx={x - 120} cy={925} r={40 * (1 - boom * 3)} fill="#fff2b0" stroke="#f7a42f" strokeWidth={6} />}
          <Smoke x={x - 140} y={880} s={0.8} sec={s + i} />
        </g>
      ))}
      {[1450, 1730].map((x) => <Fig key={x} x={x} y={1010} scale={0.54} {...look("janissary")} facing={-1} rightArm={15} />)}
      {/* Qizilbash horsemen falling back on the left */}
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${380 + i * 260 - Math.min(1, s / 6) * 120} 0)`}>
          <Horse x={0} y={1000} s={0.7} c={i ? "#8a5a2a" : "#4a3a2a"} facing={-1} gait={s * 6 + i} />
          <Fig x={6} y={830} scale={0.46} {...look("qizilbash")} pose="sit" facing={-1} mood="worried" rightArm={30} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b255–b257: Shah Abbas · the new army · Hormuz · silk
const abbas = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<>
      <Chip text="SHAH ABBAS I · ON THE THRONE IN 1587, AGED 16" o={ramp(c.abs, wf(255, "Abbas") - 0.3)} />
      <Tag x={1350} y={170} text="A LOYAL ARMY · MUSKETS AND GUNS" o={ramp(c.abs, wf(256, "musketeers") - 0.3)} size={26} />
      <Tag x={1350} y={250} text="GEORGIAN · ARMENIAN · CIRCASSIAN CONVERTS" o={ramp(c.abs, wf(256, "Georgian") - 0.3)} size={22} />
      <Tag x={1350} y={330} text="HORMUZ · SILK" o={ramp(c.abs, wf(257, "Hormuz") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#d9c890" hills="#a8b070" />
      <Fig x={520} y={1010} scale={0.74} {...look("abbas")} facing={1} rightArm={osc(s, 2, 40, 70)} />
      {[820, 980, 1140].map((x, i) => <Fig key={x} x={x} y={1005} scale={0.56} {...look("musketeer")} facing={-1} rightArm={osc(s + i, 1.5, 10, 25)} />)}
      {/* bales of silk */}
      {[260, 330].map((x, i) => <rect key={x} x={x - 30} y={930 - i * 30} width={90} height={50} rx={12} fill={i ? "#c8202a" : "#2a7a4a"} stroke={INK} strokeWidth={4} />)}
    </Stage>
  );
};

export const p11: Shot[] = [
  { b: 235, kind: "draw", note: "THE LEDGER · c. 1500: TURKMEN CONFEDERATIONS / PERSIAN / STILL BURIED IN BABYLON (highlighted when Cyrus is named); NO FIXED BORDERS · RIVAL TURKMEN CONFEDERATIONS · MOSTLY SUNNI · LIKE THE OTTOMANS; host", draw: ledger1500, sfx: [[0.1, "card"], [0.6, "card"]] },
  { b: 240, kind: "draw", note: "A teenage Ismail on a white horse rides in with Qizilbash horsemen in red-baton turbans; chip A 14-YEAR-OLD RIDES OUT OF THE NORTHWEST; host", draw: ismail },
  {
    b: 241,
    kind: "terrain",
    note: "3D map: RESET THE MAP — the Safavid state c. 1600 (approx.) fills Iran from the Caucasus to Herat; TABRIZ; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 50.0, lat: 34.0, dist: 3800, pitch: 55 },
      { at: 1, lon: 52.0, lat: 34.5, dist: 3400, pitch: 57 },
    ],
    date: "1501 →",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.tabriz, text: "TABRIZ", capital: true, t: wf(242, "dynasties") - 0.3 },
      { region: "saf1600", fill: "rgba(200,32,42,0.42)", t: wf(242, "borders") - 0.6 },
      { label: [54.0, 32.5], text: "RELIGION · A CITY · BORDERS", size: 34, color: P.goldLight, t: wf(242, "religion") - 0.3 },
    ],
  },
  { b: 243, kind: "draw", note: "Tabriz 1501: Ismail on a white horse rides in again with the Qizilbash; chip TABRIZ · 1501; ISMAIL · 14 · HEAD OF THE SAFAVID ORDER · ARDABIL · THE QIZILBASH · 'RED HEADS' · CROWNS HIMSELF SHAH; host", draw: ismail },
  { b: 244, kind: "draw", note: "A DECISION THAT REWIRED THE MIDDLE EAST: card MOST SUBJECTS · SUNNI → THE STATE · TWELVER SHIA; Ismail raises his arm; host", draw: shia, sfx: [[0.4, "card"], [0.75, "card"]] },
  {
    b: 247,
    kind: "terrain",
    note: "3D map: the Sunni Ottomans to the west, the Sunni Uzbeks to the north-east; a 'wall of belief' line around the Safavid plateau; ONE STATE AGAIN · 850 YEARS AFTER THE SASANIANS; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 50.0, lat: 35.0, dist: 4400, pitch: 54 },
      { at: 1, lon: 51.0, lat: 34.0, dist: 4200, pitch: 55 },
    ],
    date: "1500s",
    host: "r",
    mood: "smug",
    layers: [
      { label: [36.0, 39.0], text: "OTTOMANS · SUNNI", size: 34, t: wf(248, "Ottoman") - 0.2 },
      { label: [64.0, 40.5], text: "UZBEKS · SUNNI", size: 34, t: wf(249, "Uzbeks") - 0.2 },
      { region: "saf1600", fill: "rgba(200,32,42,0.38)", t: wf(250, "wall") - 0.6 },
      { label: [53.0, 33.0], text: "A WALL OF BELIEF", size: 40, t: wf(250, "wall") - 0.2 },
      { label: [53.0, 31.3], text: "ONE STATE AGAIN · 850 YEARS AFTER THE SASANIANS", size: 24, color: P.goldLight, t: wf(251, "eight") - 0.3 },
    ],
  },
  { b: 252, kind: "draw", note: "Chaldiran 1514: Ottoman cannon fire through smoke, Janissaries hold the line; Qizilbash horsemen fall back; THE SHAH WAS NOT INVINCIBLE · CAVALRY COULD NOT BEAT GUNPOWDER", draw: chaldiran },
  { b: 255, kind: "draw", note: "Shah Abbas I with his new musketeers and bales of silk; chip SHAH ABBAS I · ON THE THRONE IN 1587, AGED 16; A LOYAL ARMY · MUSKETS AND GUNS · GEORGIAN · ARMENIAN · CIRCASSIAN CONVERTS · HORMUZ · SILK; host", draw: abbas },
  {
    b: 258,
    kind: "terrain",
    note: "3D map: 1598 — the capital moves from the Ottoman frontier (Tabriz/Qazvin) to the heart of Iran: ISFAHAN; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 49.0, lat: 35.5, dist: 2600, pitch: 57 },
      { at: 1, lon: 51.7, lat: 32.8, dist: 1500, pitch: 60 },
    ],
    date: "1598",
    host: "r",
    mood: "happy",
    layers: [
      { city: PL.tabriz, text: "TABRIZ", at: 0.02 },
      { route: [PL.tabriz, [49.5, 36.2], [50.5, 34.5], PL.isfahan], color: P.gold, t: wf(258, "moved") - 0.2, dur: 2.0, w: 8 },
      { city: PL.isfahan, text: "ISFAHAN", capital: true, t: wf(258, "Isfahan") - 0.3 },
    ],
  },
];

void Smoke; void popIn;
