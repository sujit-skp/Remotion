// Part 2 (2:30–5:00) = the end of chapter 1 (b21–b23: the ledger, WHO OWNS CYRUS NOW?) + chapter 2 "The Clay Seal"
// from 539 BC at Babylon to "terror was expensive" (b24–b47). Host in about half the shots.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { PL } from "../kit";
import {
  Chip, CityWall, Cloud, Cylinder, Fig, AncientHall, Ledger, Narrator, Photo, Plain, Sky, Stage, Tag, ThroneP, INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- b21: the ledger's three rows
const ledgerRows = (c: Ctx) => {
  const r1 = ramp(c.abs, wf(21, "who") - 0.1);
  const r2 = ramp(c.abs, wf(21, "language") - 0.1);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="smug" />}>
      <rect width={1920} height={1080} fill="#2a2a3a" />
      <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
      <Cylinder x={360} y={560} s={0.6} glow={0.6} />
      <Ledger x={1060} y={260} s={0.9} vals={["THE SWORD", "THE PEN", "THE CLAY"]} on={[r1, r2, ramp(c.abs, wf(21, "writes"))]} hi={r2 > 0.5 ? 1 : r1 > 0.5 ? 0 : -1} />
      <Tag x={1060} y={760} text="SWORD vs PEN" o={ramp(c.abs, wf(21, "writes") + 0.2)} size={30} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b22–b23: the film's question card
const whoOwns = (c: Ctx) => {
  const q = popIn(c.abs, wf(23, "Who") - 0.1);
  return (
    <Stage c={c} z0={1.06} z1={1} vig={false}>
      <rect width={1920} height={1080} fill="#1f1a2a" />
      {Array.from({ length: 18 }).map((_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 137) % 1080} r={3} fill="#f7e8c6" opacity={0.4} />)}
      <Cylinder x={960} y={420} s={1.1} glow={0.9} rot={osc(c.sec, 6, -2, 2)} />
      {q > 0 && (
        <g transform={`translate(960 760) scale(${q}) translate(-960 -760)`}>
          <rect x={420} y={690} width={1080} height={140} rx={24} fill={P.crimson} stroke={INK} strokeWidth={6} />
          <text x={960} y={786} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={76} fill="#fbfaf6">
            WHO OWNS CYRUS NOW?
          </text>
        </g>
      )}
      <text x={960} y={930} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#f7e8c6" opacity={ramp(c.abs, c.from + 0.3)}>
        every era begins with the same question
      </text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b24: the ledger opens — 539 BC
const ledger539 = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="happy" />}>
    <rect width={1920} height={1080} fill="#2a2a3a" />
    <rect x={0} y={760} width={1920} height={320} fill="#3a3448" />
    <Ledger
      x={900}
      y={230}
      s={1}
      era="539 BC"
      vals={["CYRUS · THE PERSIANS", "BABYLONIAN · ARAMAIC", "BURIED IN BABYLON"]}
      on={[ramp(c.abs, c.from + 0.4), ramp(c.abs, c.from + 1.2), ramp(c.abs, wf(24, "walls") - 0.4)]}
      hi={2}
    />
  </Stage>
);

// ---------------------------------------------------------------- b25: Babylon (archive: the Ishtar Gate reconstruction)
const ishtar = (c: Ctx) => (
  <Photo c={c} img="babylon_ishtar.jpg" cap="BABYLON'S ISHTAR GATE · RECONSTRUCTED IN BERLIN" sub="Pergamon Museum · photo: Sinoulpgc, CC0" w={760} h={900} x={720} focus={[0.4, 0.45]} zoom={1.15} mood="surprised">
    <Tag x={720} y={1048} text="THE GREAT CITY OF THE ANCIENT WORLD" o={ramp(c.abs, wf(25, "great") - 0.2)} size={24} />
  </Photo>
);

// ---------------------------------------------------------------- b26: walls wide enough to turn a chariot on top
const walls = (c: Ctx) => {
  const k = ramp(c.abs, wf(26, "chariot") - 0.3, 2.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={960} y={140} text="HERODOTUS: A FOUR-HORSE CHARIOT COULD TURN ON TOP" o={ramp(c.abs, wf(26, "Herodotus") - 0.2)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={220} s={0.9} />
      <Plain y={900} c="#d9c38a" hills="#c4a86a" />
      <CityWall x={960} y={900} w={1700} h={330} c="#3a6ab8" gate={false} />
      {/* chariot circling on the wall top */}
      <g transform={`translate(${lerp(420, 1500, k)} 562) scale(${k < 0.5 ? 1 : -1} 1)`}>
        <rect x={-50} y={-60} width={90} height={50} fill="#c9902a" stroke={INK} strokeWidth={5} />
        <circle cx={-20} cy={-8} r={26} fill="#8a5a2a" stroke={INK} strokeWidth={5} />
        {[60, 100, 140, 180].map((hx) => (
          <g key={hx}>
            <ellipse cx={hx} cy={-60} rx={30} ry={18} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
            <line x1={hx - 14} y1={-46} x2={hx - 18 + osc(c.sec + hx, 0.4, -8, 8)} y2={0} stroke={INK} strokeWidth={6} />
            <line x1={hx + 14} y1={-46} x2={hx + 18 - osc(c.sec + hx, 0.4, -8, 8)} y2={0} stroke={INK} strokeWidth={6} />
          </g>
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b27: inside — Nabonidus and the angry priests of Marduk
const nabonidus = (c: Ctx) => (
  <Stage c={c} z0={1.04} z1={1} focus={[900, 640]} over={<>
    <Chip text="INSIDE BABYLON · KING NABONIDUS" o={ramp(c.abs, c.from + 0.2)} />
    <Tag x={600} y={250} text="10 YEARS AWAY IN THE ARABIAN DESERT" o={ramp(c.abs, wf(27, "ten") - 0.2)} size={26} />
    <Tag x={1340} y={250} text="THE PRIESTS OF MARDUK: OFFENDED" o={ramp(c.abs, wf(27, "offended") - 0.2)} size={26} />
  </>}>
    <AncientHall />
    <ThroneP x={600} y={940} s={0.9} />
    <Fig x={600} y={960} scale={0.66} {...look("nabonidus")} pose="sit" mood="worried" />
    <Fig x={1200} y={1000} scale={0.62} {...look("marduk")} facing={-1} rightArm={osc(c.sec, 1.4, 60, 120)} mood="angry" />
    <Fig x={1420} y={1010} scale={0.6} {...look("marduk")} facing={-1} leftArm={osc(c.sec, 1.7, 50, 110)} rightArm={30} mood="angry" />
  </Stage>
);

// ---------------------------------------------------------------- b28: outside — Cyrus, a Persian king from the highlands
const cyrusOutside = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 640]} over={<>
      <Chip text="OUTSIDE · CYRUS THE SECOND" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1200} y={200} text="A PERSIAN KING FROM THE HIGHLANDS OF IRAN" o={ramp(c.abs, wf(28, "Persian") - 0.2)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={190} s={0.8} />
      <Plain y={880} c="#dcc58c" />
      <CityWall x={1500} y={880} w={900} h={300} c="#3a6ab8" s={0.8} />
      <Fig x={620} y={1010} scale={0.74} {...look("cyrus")} facing={1} rightArm={osc(s, 2.4, 40, 70)} />
      {[300, 420, 860].map((x, i) => <Fig key={x} x={x} y={1000 - (i === 2 ? 10 : 0)} scale={0.56} {...look("persianSoldier")} facing={1} rightArm={osc(s + i, 2, 15, 25)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b30: Opis, then into Babylon
const intoBabylon = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / Math.max(1, c.dur * 0.8));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="OCTOBER 539 BC" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1250} y={170} text="BABYLON TAKEN WITH HARDLY A FIGHT" o={ramp(c.abs, wf(30, "hardly") - 0.2)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#dcc58c" />
      <CityWall x={1450} y={880} w={1000} h={320} c="#3a6ab8" s={0.85} />
      <rect x={1330} y={740} width={140} height={140} fill="#2a1d12" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(260 + i * 150, 960 + i * 150, k)} y={1000 + (i % 2) * 10} scale={0.56} {...look(i === 1 ? "cyrus" : "persianSoldier")} facing={1} walk={s * 5 + i} />
      ))}
      <Fig x={1720} y={1010} scale={0.54} {...look("marduk")} facing={-1} leftArm={osc(s, 1.6, 90, 140)} rightArm={osc(s, 1.6, 90, 140, 1)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b31–b32: Nabonidus captured · temples spared
const spared = (c: Ctx) => (
  <Stage c={c} z0={1.03} z1={1} focus={[960, 620]} over={<>
    <Tag x={520} y={190} text="NABONIDUS CAPTURED" o={ramp(c.abs, wf(31, "captured") - 0.2)} size={28} />
    <Tag x={1320} y={190} text="TEMPLES LEFT ALONE" o={ramp(c.abs, wf(31, "temples") - 0.2)} size={28} />
    <Tag x={1320} y={270} text="NO NEIGHBOURHOODS BURNED" o={ramp(c.abs, wf(32, "neighbourhoods") - 0.2)} size={28} />
    <Narrator c={c} mood="surprised" />
  </>}>
    <Sky id="cxDay" />
    <Plain y={880} c="#dcc58c" />
    {/* a ziggurat temple, untouched */}
    <g transform="translate(1220 880)">
      {[[620, 80], [500, 80], [380, 80], [260, 80]].map(([w, h], i) => <rect key={i} x={-w / 2} y={-80 * (i + 1)} width={w} height={h} fill={i % 2 ? "#d8b47a" : "#c9a26a"} stroke={INK} strokeWidth={5} />)}
      <rect x={-70} y={-400} width={140} height={80} fill={P.gold} stroke={INK} strokeWidth={5} />
    </g>
    <Fig x={420} y={1010} scale={0.6} {...look("nabonidus")} facing={1} leftArm={20} rightArm={20} mood="worried" />
    <Fig x={600} y={1010} scale={0.6} {...look("persianSoldier")} facing={-1} rightArm={20} />
  </Stage>
);

// ---------------------------------------------------------------- b33–b35: the press release, pressed into clay
const pressRelease = (c: Ctx) => {
  const lines = ramp(c.abs, wf(35, "cuneiform") - 0.4, Math.max(1, c.from + c.dur - wf(35, "cuneiform")));
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 600]} over={<>
      <Tag x={960} y={130} text="A PRESS RELEASE · IN BABYLONIAN CUNEIFORM" o={ramp(c.abs, wf(34, "press") - 0.2)} size={30} />
      <Tag x={960} y={210} text="NOT PAPER · NOT PERSIAN" o={ramp(c.abs, wf(35, "Not") - 0.2)} size={26} />
      <Tag x={900} y={860} text="A BARREL OF CLAY · ABOUT 22 CM" o={ramp(c.abs, wf(35, "barrel") - 0.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <AncientHall />
      <rect x={420} y={700} width={960} height={60} fill="#7a4a2a" stroke={INK} strokeWidth={5} />
      <Cylinder x={900} y={600} s={0.9} lines={lines} />
      <Fig x={600} y={1010} scale={0.62} {...look("scribe")} facing={1} rightArm={osc(c.sec, 0.8, 70, 95)} lean={6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b36–b38: buried in the wall — a foundation deposit
const deposit = (c: Ctx) => {
  const d = ramp(c.abs, c.from + 0.3, 2.0);
  const fut = ramp(c.abs, wf(38, "future") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={520} y={150} text="A FOUNDATION DEPOSIT" o={ramp(c.abs, wf(38, "foundation") - 0.2)} size={30} />
      <Tag x={1340} y={150} text="NOT MEANT FOR VISITORS" o={ramp(c.abs, wf(37, "visitors") - 0.2)} size={28} />
      <Tag x={1340} y={230} text="FOR A FUTURE KING TO FIND" o={ramp(c.abs, wf(38, "future") - 0.2)} size={28} />
    </>}>
      <Sky id="cxDay" />
      {/* cut-away of the wall: bricks above ground, earth below */}
      <rect x={-60} y={560} width={2040} height={600} fill="#a8804a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }).map((_, r) =>
        Array.from({ length: 14 }).map((__, k) => <rect key={`${r}-${k}`} x={-40 + k * 150 + (r % 2) * 75} y={260 + r * 50} width={140} height={46} fill="#3a6ab8" stroke={INK} strokeWidth={3} />),
      )}
      <rect x={760} y={720} width={400} height={170} fill="#8a6238" stroke={INK} strokeWidth={5} />
      <Cylinder x={960} y={lerp(470, 805, d)} s={0.55} glow={0.5} />
      <g opacity={fut}>
        <Fig x={1500} y={1010} scale={0.6} {...look("darius")} facing={-1} rightArm={osc(c.sec, 1.2, 100, 140)} mood="surprised" />
        <Tag x={1500} y={620} text="'READ CYRUS'S NAME · HONOUR HIM'" o={fut} size={22} dark={false} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b44: what it does say
const doesSay = (c: Ctx) => {
  const items: [string, string][] = [["ENDED FORCED LABOUR", "labour"], ["REPAIRED SHRINES", "shrines"], ["SENT GODS AND PEOPLE HOME", "sent"]];
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Narrator c={c} mood="happy" />}>
      <rect width={1920} height={1080} fill="#f3e2b8" />
      <Cylinder x={420} y={520} s={0.75} glow={0.5} />
      <text x={420} y={720} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill={INK}>WHAT IT DOES SAY</text>
      {items.map(([t, w], i) => {
        const o = popIn(c.abs, wf(44, w) - 0.1);
        return o > 0 ? (
          <g key={t} transform={`translate(1130 ${330 + i * 170}) scale(${o})`}>
            <rect x={-420} y={-60} width={840} height={110} rx={16} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
            <circle cx={-360} cy={-5} r={30} fill={P.gold} stroke={INK} strokeWidth={4} />
            <text x={-300} y={8} fontFamily="Cinzel, serif" fontWeight={900} fontSize={38} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b43: Marduk chose Cyrus — the god's light on the king
const chosen = (c: Ctx) => {
  const beam = ramp(c.abs, wf(43, "chose") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 600]} over={<>
      <Tag x={960} y={130} text="IN THE VOICE OF A BABYLONIAN KING" o={ramp(c.abs, wf(43, "traditional") - 0.2)} size={28} />
      <Tag x={960} y={210} text="“MARDUK CHOSE CYRUS BY NAME”" o={beam} size={30} />
    </>}>
      <Sky id="cxDusk" />
      <Plain y={900} c="#d9b98a" hills="#b8925a" />
      <path d={`M 1100 0 L 1500 0 L ${1010 + 60} 1010 L ${850 - 60} 1010 Z`} fill="#fff2b0" opacity={0.35 * beam} />
      <g opacity={0.75}>
        <Fig x={1450} y={760} scale={0.9} {...look("marduk")} ghost="#f7e8c6" />
      </g>
      <Fig x={930} y={1010} scale={0.74} {...look("cyrus")} facing={1} mood={beam > 0.5 ? "happy" : "calm"} />
      <Fig x={420} y={1010} scale={0.6} {...look("nabonidus")} facing={1} mood="worried" />
      <Tag x={420} y={640} text="NABONIDUS: OUT OF FAVOUR" o={ramp(c.abs, wf(43, "angry") - 0.2)} size={22} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b45: the exiles go home (the Hebrew Bible)
const goHome = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} pan={[-40, 0]} over={<>
      <Tag x={960} y={140} text="THE HEBREW BIBLE: CYRUS LETS THE EXILES GO HOME" o={ramp(c.abs, wf(45, "Hebrew") - 0.2)} size={28} />
      <Tag x={1580} y={300} text="JERUSALEM" o={ramp(c.abs, wf(45, "Jerusalem") - 0.3)} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={500} y={200} s={0.8} />
      <Plain y={880} c="#dccb94" />
      {/* Jerusalem on its hill */}
      <g transform="translate(1600 860)">
        <path d="M -260 0 Q 0 -160 260 0 Z" fill="#c9b07a" stroke={INK} strokeWidth={5} />
        {[-120, -40, 40, 120].map((x, i) => <rect key={x} x={x - 30} y={-120 - (i % 2) * 30} width={60} height={70 + (i % 2) * 30} fill="#e8dcc0" stroke={INK} strokeWidth={4} />)}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={260 + i * 210 + Math.min(1, s / 8) * 120} y={1000 + (i % 2) * 14} scale={0.56} {...look(i % 2 ? "exileW" : "exile")} facing={1} walk={s * 4.5 + i} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b46: Assyria ruled by terror — whole peoples moved across the map
const assyria = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.03} z1={1} focus={[960, 620]} over={<>
      <Chip text="BEFORE CYRUS · ASSYRIA" o={ramp(c.abs, wf(46, "Assyria") - 0.3)} />
      <Tag x={1250} y={170} text="RULE BY TERROR" o={ramp(c.abs, wf(46, "terror") - 0.2)} size={30} />
      <Tag x={1250} y={250} text="LOCAL GODS SMASHED · PEOPLES DEPORTED" o={ramp(c.abs, wf(46, "smashing") - 0.2)} size={24} />
    </>}>
      <Sky id="cxSmoke" />
      <Plain y={880} c="#b8a07a" hills="#8a7a5a" />
      {/* a broken idol */}
      <g transform="translate(300 900)" opacity={0.9}>
        <rect x={-50} y={-160} width={100} height={160} fill="#9a9a8a" stroke={INK} strokeWidth={5} transform="rotate(-24)" />
        <circle cx={90} cy={-20} r={34} fill="#9a9a8a" stroke={INK} strokeWidth={5} />
      </g>
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={620 + i * 210 + Math.min(1, s / 8) * 140} y={1005 + (i % 2) * 10} scale={0.54} {...look(i === 1 ? "exileW" : "exile")} facing={1} walk={s * 3 + i} mood="worried" />
      ))}
      <Fig x={1380 + Math.min(1, s / 8) * 140} y={1010} scale={0.6} {...look("assyrian")} facing={-1} rightArm={osc(s, 1.2, 20, 50)} />
    </Stage>
  );
};

export const p2: Shot[] = [
  { b: 21, kind: "draw", note: "THE LEDGER card fills: WHO RULES IRAN — THE SWORD, LANGUAGE OF THE COURT — THE PEN, WHERE IS CYRUS? — THE CLAY; the cylinder glows on the left; SWORD vs PEN; host", draw: ledgerRows, sfx: [[0.15, "card"], [0.55, "card"]] },
  { b: 22, kind: "draw", note: "Night sky: the glowing cylinder turns slowly; WHO OWNS CYRUS NOW? pops in on a crimson bar; 'every era begins with the same question'", draw: whoOwns, sfx: [[0.6, "card"]] },
  { b: 24, kind: "draw", note: "THE LEDGER · 539 BC: CYRUS · THE PERSIANS / BABYLONIAN · ARAMAIC / BURIED IN BABYLON (highlighted); host", draw: ledger539, sfx: [[0.1, "card"]] },
  { b: 25, kind: "draw", note: "Archive: Babylon's Ishtar Gate, reconstructed in Berlin (CC0), framed; host; THE GREAT CITY OF THE ANCIENT WORLD", draw: ishtar, sfx: [[0.02, "archive"]] },
  { b: 26, kind: "draw", note: "Babylon's huge blue brick wall; a four-horse chariot runs along its top and turns; HERODOTUS: A FOUR-HORSE CHARIOT COULD TURN ON TOP", draw: walls },
  { b: 27, kind: "draw", note: "Inside the palace: Nabonidus sits worried on his throne; two priests of Marduk gesture angrily; 10 YEARS AWAY IN THE ARABIAN DESERT · THE PRIESTS OF MARDUK: OFFENDED", draw: nabonidus },
  { b: 28, kind: "draw", note: "Outside the blue walls: Cyrus with Persian soldiers in felt caps; A PERSIAN KING FROM THE HIGHLANDS OF IRAN; host", draw: cyrusOutside },
  {
    b: 29,
    kind: "terrain",
    note: "3D map: Persis (Pasargadae) in the south-west of Iran; arrows north to the Medes (Ecbatana) and far west to Lydia (Sardis); Babylon pin; host",
    map: "pe-iran",
    cam: [
      { at: 0, lon: 49.0, lat: 33.0, dist: 3200, pitch: 56 },
      { at: 1, lon: 45.0, lat: 34.5, dist: 4200, pitch: 57 },
    ],
    date: "c. 550 – 540 BC",
    host: "r",
    mood: "smug",
    layers: [
      { city: PL.pasargadae, text: "PASARGADAE", capital: true, at: 0.02 },
      { route: [PL.pasargadae, [50.5, 32.8], PL.ecbatana], color: P.gold, t: wf(29, "Medes") - 0.6, dur: 1.2 },
      { city: PL.ecbatana, text: "ECBATANA · THE MEDES", t: wf(29, "Medes") - 0.1 },
      { route: [PL.ecbatana, [42.0, 37.5], [36.0, 38.6], PL.sardis], color: P.gold, t: wf(29, "Lydia") - 0.8, dur: 1.4 },
      { city: PL.sardis, text: "SARDIS · LYDIA", t: wf(29, "Lydia") - 0.1 },
      { city: PL.babylon, text: "BABYLON", t: c0(29) },
    ],
  },
  { b: 30, kind: "draw", note: "Cyrus and his soldiers march up to Babylon's open gate; a priest of Marduk waves them in; chip OCTOBER 539 BC; BABYLON TAKEN WITH HARDLY A FIGHT", draw: intoBabylon },
  { b: 31, kind: "draw", note: "Nabonidus stands captured beside a Persian soldier; a ziggurat temple stands untouched; NABONIDUS CAPTURED · TEMPLES LEFT ALONE · NO NEIGHBOURHOODS BURNED; host", draw: spared, sfx: [[0.1, "card"], [0.45, "card"], [0.8, "card"]] },
  { b: 33, kind: "draw", note: "A Babylonian scribe presses wedge-shaped lines into a big clay barrel on a bench; A PRESS RELEASE · IN BABYLONIAN CUNEIFORM · NOT PAPER · NOT PERSIAN · ABOUT 22 CM; host", draw: pressRelease },
  { b: 36, kind: "draw", note: "Cut-away of Babylon's blue brick wall: the cylinder sinks into a pit in the foundations; NOT MEANT FOR VISITORS · A FOUNDATION DEPOSIT; a later king appears, FOR A FUTURE KING TO FIND", draw: deposit },
  { b: 39, kind: "close", note: "Host close-up: SO WHAT DOES IT SAY?", heading: "SO WHAT DOES IT SAY?", mood: "surprised" },
  { b: 41, kind: "card", note: "Host card: list — NO 'HUMAN RIGHTS' · NO END OF SLAVERY · NO DEMOCRACY", title: "WHAT IT DOESN'T SAY", host: "r", mood: "grumpy", body: { list: ["NO 'HUMAN RIGHTS'", "NO END OF SLAVERY", "NO DEMOCRACY"] } },
  { b: 43, kind: "draw", note: "Dusk: a beam of light falls on Cyrus from the ghostly figure of Marduk; Nabonidus stands aside; IN THE VOICE OF A BABYLONIAN KING · MARDUK CHOSE CYRUS BY NAME · NABONIDUS: OUT OF FAVOUR", draw: chosen },
  { b: 44, kind: "draw", note: "WHAT IT DOES SAY: beside the glowing cylinder, three cards pop in on the words — ENDED FORCED LABOUR · REPAIRED SHRINES · SENT GODS AND PEOPLE HOME; host", draw: doesSay, sfx: [[0.2, "card"], [0.45, "card"], [0.7, "card"]] },
  { b: 45, kind: "draw", note: "Judean exiles with bundles walk home across the plain towards Jerusalem on its hill; THE HEBREW BIBLE: CYRUS LETS THE EXILES GO HOME", draw: goHome },
  { b: 46, kind: "draw", note: "Smoky sky: an Assyrian soldier drives deported people along; a local idol lies smashed; BEFORE CYRUS · ASSYRIA; RULE BY TERROR · LOCAL GODS SMASHED · PEOPLES DEPORTED", draw: assyria },
  { b: 47, kind: "close", note: "Host close-up: TERROR WAS EXPENSIVE", heading: "TERROR WAS EXPENSIVE", mood: "smug" },
];

/** start time of beat b (for terrain layers that should show from the start) */
function c0(b: number) {
  return wf(b, "He");
}
