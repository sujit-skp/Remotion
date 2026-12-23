// Part 17 (40:00–42:30) = chapter 8, second half + chapter 9 opening: Khomeini in Najaf, the irony, the 1976 imperial
// calendar, the oil boom, 1978 in the streets, concessions / martial law, the oil strike, 16 January 1979, Khomeini's
// return, the referendum, the ledger (throne empty), "they were wrong", 2010: the crate, the cylinder's life, the National
// Museum (b363–b383). Host in about half the shots. Every pop-in shot shows its title and dimmed items from frame 1.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { Plane } from "../../manchukuo/sets";
import { Refinery } from "./p15";
import { AncientHall, Chip, Cloud, Cylinder, Emblem, Fig, Ledger, Narrator, Photo, Plain, Sky, Smoke, Stage, Tag, ThroneP, Vitrine, INK, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- b363: Khomeini in exile, Najaf
const najaf = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Chip text="NAJAF, IRAQ · IN EXILE SINCE 1964" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={180} text="AYATOLLAH RUHOLLAH KHOMEINI" o={ramp(c.abs, wf(363, "Ayatollah") - 0.3)} size={30} />
      <Tag x={1300} y={260} text="THE CELEBRATION: 'UN-ISLAMIC AND WASTEFUL'" o={ramp(c.abs, wf(363, "condemned") - 0.3)} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#d8c4a0" />
      <rect x={-60} y={860} width={2040} height={280} fill="#a8865a" stroke={INK} strokeWidth={5} />
      {/* a plain room: an arched window, a rug, a low desk of books */}
      <path d="M 1180 300 L 1180 620 L 1440 620 L 1440 300 Q 1310 180 1180 300 Z" fill="#9ad0e8" stroke={INK} strokeWidth={6} />
      <path d="M 1310 210 L 1310 620" stroke={INK} strokeWidth={5} />
      <rect x={420} y={900} width={760} height={90} rx={10} fill="#8a2a2a" stroke={INK} strokeWidth={5} />
      <rect x={620} y={820} width={360} height={60} fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      {[650, 700, 750].map((x, i) => <rect key={x} x={x} y={790 - i * 6} width={40} height={30 + i * 6} fill={["#2a6a4a", "#7a2a2a", "#2a4a7a"][i]} stroke={INK} strokeWidth={3} />)}
      <Fig x={860} y={1000} scale={0.68} {...look("khomeini")} holdR="book" rightArm={osc(s, 2.4, 60, 90)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b364: the irony — a human-rights charter, full prisons
const irony = (c: Ctx) => {
  const s = c.sec;
  const pr = ramp(c.abs, wf(364, "SAVAK") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Tag x={960} y={70} text="SECULAR CRITICS: THE IRONY" o={ramp(c.abs, c.from + 0.1)} size={32} />}>
      <rect width={960} height={1080} fill="#f7efd6" />
      <rect x={960} width={960} height={1080} fill="#2a2a34" />
      <Emblem x={480} y={500} s={1.1} />
      <text x={480} y={820} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={36} fill={INK}>'A CHARTER OF HUMAN RIGHTS'</text>
      <g opacity={0.3 + 0.7 * pr}>
        <text x={1440} y={220} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={P.crimson}>SAVAK FILLED THE PRISONS</text>
        <rect x={1090} y={300} width={700} height={600} fill="#3a3a44" stroke={INK} strokeWidth={6} />
        {[1200, 1440, 1680].map((x, i) => <Fig key={x} x={x} y={870} scale={0.5} {...look(["student", "cleric", "protester"][i])} holdR="none" rightArm={osc(s + i, 3, 5, 20)} mood="worried" />)}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={1115 + i * 88} y={300} width={16} height={600} fill="#9a9aa4" stroke={INK} strokeWidth={3} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b365–b368: 1976, the imperial calendar
const calendar = (c: Ctx) => {
  const s = c.sec;
  const flip = ramp(c.abs, wf(367, "became") - 0.2, 0.5);
  const bel = ramp(c.abs, wf(368, "millions") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[760, 520]} over={<>
      <Chip text="1976 · A NEW IMPERIAL CALENDAR" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={760} y={140} text="COUNTED FROM THE START OF CYRUS'S REIGN" o={ramp(c.abs, wf(366, "counted") - 0.3)} size={28} />
      <Tag x={1300} y={1040} text="TO MILLIONS OF BELIEVERS: ISLAM WRITTEN OUT OF IRAN'S HISTORY" o={ramp(c.abs, wf(368, "write") - 0.3)} size={22} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#e8d8b8" />
      <rect x={-60} y={880} width={2040} height={260} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      {/* the wall calendar: 1355 flips to 2535 */}
      <rect x={480} y={220} width={560} height={560} rx={16} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      <rect x={480} y={220} width={560} height={110} rx={16} fill={P.crimson} stroke={INK} strokeWidth={6} />
      {[560, 680, 800, 920].map((x) => <circle key={x} cx={x} cy={220} r={14} fill="#6a6a6a" stroke={INK} strokeWidth={3} />)}
      <text x={760} y={295} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={44} fill="#fbf3dc">{flip < 0.5 ? "ISLAMIC CALENDAR" : "IMPERIAL CALENDAR"}</text>
      <g transform={`translate(760 560) scale(1 ${Math.abs(1 - 2 * flip)})`}>
        <text x={0} y={60} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={180} fill={flip < 0.5 ? "#2a7a4a" : "#2a55b8"}>{flip < 0.5 ? "1355" : "2535"}</text>
      </g>
      <Fig x={1200} y={1000} scale={0.6} {...look("shah")} facing={-1} rightArm={osc(s, 2, 70, 95)} />
      <g opacity={0.25 + 0.75 * bel}>
        <Fig x={1420} y={1000} scale={0.54} {...look("cleric")} facing={-1} holdR="book" rightArm={osc(s, 1.4, 40, 70)} />
        <Fig x={1580} y={1000} scale={0.52} {...look("protesterW")} facing={-1} rightArm={osc(s + 1, 1.4, 120, 150)} />
      </g>
      <Fig x={240} y={1000} scale={0.52} {...look("bazaari")} facing={1} rightArm={osc(s, 1.6, 90, 120)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b369: the 1973 oil boom — inflation, power cuts, corruption
const boom = (c: Ctx) => {
  const s = c.sec;
  const bad = ramp(c.abs, wf(369, "inflation") - 0.3, 0.5);
  const dark = ramp(c.abs, wf(369, "power") - 0.2, 0.3) * (osc(s, 0.4, 0, 1) > 0.5 ? 1 : 0.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="1973 · THE OIL BOOM" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={180} text="MONEY FASTER THAN THE COUNTRY COULD ABSORB IT" o={ramp(c.abs, wf(369, "faster") - 0.3)} size={24} />
      <Tag x={1350} y={260} text="INFLATION · POWER CUTS · GLARING CORRUPTION" o={bad} size={26} />
    </>}>
      <Sky id="cxDay" />
      <Plain y={880} c="#d9c39a" hills="#b8a27a" />
      <Refinery x={420} y={880} s={0.75} sec={s} />
      {/* coins raining on the city */}
      {Array.from({ length: 16 }, (_, i) => {
        const x = 700 + ((i * 173) % 1100);
        const y = ((s * 260 + i * 97) % 700) + 120;
        return <ellipse key={i} cx={x} cy={y} rx={22} ry={8} fill={P.gold} stroke={INK} strokeWidth={2} />;
      })}
      {[900, 1150, 1400, 1650].map((x, i) => (
        <g key={x}>
          <rect x={x} y={880 - 180 - i * 30} width={180} height={180 + i * 30} fill="#c9b08a" stroke={INK} strokeWidth={5} />
          {[0, 1].map((r) => <rect key={r} x={x + 40} y={880 - 150 - i * 30 + r * 70} width={100} height={40} fill={dark > 0.5 ? "#2a2a34" : "#ffe07a"} stroke={INK} strokeWidth={3} />)}
        </g>
      ))}
      <g opacity={bad}>
        <rect x={980} y={940} width={300} height={90} rx={10} fill="#fbf3dc" stroke={P.crimson} strokeWidth={6} />
        <text x={1130} y={1000} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={P.crimson}>PRICES ↑</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b370: 1978 — the streets fill
const GROUPS: [string, string, string][] = [["MERCHANTS", "merchants", "bazaari"], ["STUDENTS", "students", "student"], ["WORKERS", "workers", "oilWorker"], ["NATIONALISTS", "nationalists", "crowdMan"], ["THE MOSQUES", "mosques", "cleric"]];
const streets = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Chip text="1978 · TEHRAN" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1450} y={170} text="THE STREETS · BY THE MILLIONS" o={ramp(c.abs, wf(370, "millions") - 0.4)} size={30} />
    </>}>
      <Sky id="cxDusk" />
      {[[-40, 420], [400, 360], [780, 440], [1220, 380], [1600, 420]].map(([x, h]) => (
        <rect key={x} x={x} y={880 - h} width={380} height={h} fill="#b8926a" stroke={INK} strokeWidth={5} />
      ))}
      <rect x={-60} y={880} width={2040} height={260} fill="#a89a86" stroke={INK} strokeWidth={5} />
      {GROUPS.map(([n, w, k], i) => {
        const p = popIn(c.abs, wf(370, w) - 0.15);
        const x = 220 + i * 370;
        return (
          <g key={n} opacity={p > 0 ? 1 : 0.3}>
            <g transform={`translate(${x} 960) scale(${p > 0 ? p : 1}) translate(${-x} -960)`}>
              <Fig x={x} y={960} scale={0.54} {...look(k)} facing={1} holdR={k === "cleric" ? "book" : "flag"} rightArm={osc(s + i, 0.9, 120, 160)} mood="angry" />
            </g>
            <rect x={x - 130} y={985} width={260} height={50} rx={8} fill={P.cream} stroke={INK} strokeWidth={3} />
            <text x={x} y={1020} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={24} fill={INK}>{p > 0 ? n : "…"}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b371: concessions ↔ martial law (a see-saw)
const seesaw = (c: Ctx) => {
  const s = c.sec;
  const tilt = osc(s, 2.2, -14, 14);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={80} text="THE SHAH · SECRETLY ILL WITH CANCER" o={ramp(c.abs, c.from + 0.1)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect width={1920} height={1080} fill="#e9dcc0" />
      <rect x={-60} y={880} width={2040} height={260} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      <path d="M 860 880 L 900 760 L 940 880 Z" fill="#6a4a2a" stroke={INK} strokeWidth={5} />
      <g transform={`rotate(${tilt} 900 760)`}>
        <rect x={300} y={740} width={1200} height={30} rx={8} fill="#8a6a3a" stroke={INK} strokeWidth={5} />
        <rect x={330} y={630} width={320} height={100} rx={12} fill="#fbf3dc" stroke="#2a7a4a" strokeWidth={6} />
        <text x={490} y={695} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill="#2a7a4a">CONCESSIONS</text>
        <rect x={1150} y={630} width={320} height={100} rx={12} fill="#fbf3dc" stroke={P.crimson} strokeWidth={6} />
        <text x={1310} y={695} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={34} fill={P.crimson}>MARTIAL LAW</text>
        <Fig x={900} y={740} scale={0.56} {...look("shah")} holdR="none" leftArm={osc(s, 1.1, 60, 100)} rightArm={osc(s, 1.1, 100, 60)} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b372: the oil workers shut down production; the state freezes
const strike = (c: Ctx) => {
  const s = c.sec;
  const off = ramp(c.abs, wf(372, "shut") - 0.2, 0.8);
  const frz = ramp(c.abs, wf(372, "froze") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[900, 600]} over={<>
      <Chip text="LATE 1978 · THE OIL WORKERS STRIKE" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1300} y={200} text="PRODUCTION SHUT DOWN" o={off} size={30} />
      {frz > 0 && (
        <g transform={`translate(1300 330) scale(${popIn(c.abs, wf(372, "froze") - 0.3)}) rotate(-4)`}>
          <rect x={-300} y={-60} width={600} height={100} rx={12} fill="#e8f4fb" stroke="#2a6ab8" strokeWidth={7} />
          <text x={0} y={10} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={50} fill="#2a6ab8">THE STATE FROZE</text>
        </g>
      )}
    </>}>
      <Sky id={off > 0.5 ? "cxDusk" : "cxDay"} />
      <Plain y={880} c="#d9c39a" hills="#b8a27a" />
      <g opacity={1 - 0.5 * off}><Refinery x={700} y={880} s={1} sec={off > 0.6 ? 0 : s} /></g>
      {[1180, 1360, 1540].map((x, i) => <Fig key={x} x={x} y={1010} scale={0.54} {...look("oilWorker")} facing={-1} holdR={i === 1 ? "flag" : "hammer"} rightArm={off > 0.5 ? (i === 1 ? osc(s, 0.9, 130, 160) : 10) : osc(s + i, 1.1, 40, 90)} mood={off > 0.5 ? "stern" : "calm"} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b373: 16 January 1979 — the shah leaves
const leaves = (c: Ctx) => {
  const s = c.sec;
  const walk = ramp(c.abs, wf(373, "walked") - 0.2, 3.5);
  const fly = ramp(c.abs, wf(373, "flew") - 0.2, 2.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="16 JANUARY 1979 · THE SHAH FLIES OUT OF IRAN" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={280} text="NEVER TO RETURN" o={ramp(c.abs, wf(373, "never") - 0.3)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={1500} y={420} s={0.6} c="#e8eef4" />
      <rect x={-60} y={860} width={2040} height={280} fill="#9a9a94" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 340} y={960} width={180} height={14} fill="#f2ecdc" />)}
      <Plane x={lerp(1080, 2400, fly)} y={lerp(800, 380, fly)} s={1.2} facing={1} body="#e8e4dc" mark="none" sec={s} tilt={-12 * fly} gear={fly < 0.3} />
      {fly < 0.2 && (
        <g>
          <Fig x={lerp(300, 820, walk)} y={1010} scale={0.6} {...look("shah")} holdR="none" facing={1} walk={walk > 0 && walk < 1 ? s * 5 : undefined} rightArm={15} mood="worried" />
          <Fig x={lerp(170, 690, walk)} y={1010} scale={0.56} {...look("empress")} facing={1} walk={walk > 0 && walk < 1 ? s * 5 + 1 : undefined} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b373 (to "flew"): the real departure photo · b374: Khomeini's return (real)
const leavesPhoto = (c: Ctx) => (
  <Photo c={c} img="shah_leaves.jpg" cap="16 JANUARY 1979 · MEHRABAD AIRPORT" sub="The shah and Empress Farah leave Iran · photo: public domain" w={600} h={710} x={720} focus={[0.5, 0.3]} zoom={1.08} mood="surprised">
    <Tag x={1350} y={420} text="TEARS IN HIS EYES" o={ramp(c.abs, wf(373, "tears") - 0.3)} size={30} />
  </Photo>
);
const returnPhoto = (c: Ctx) => (
  <Photo c={c} img="khomeini_returns.jpg" cap="1 FEBRUARY 1979 · KHOMEINI RETURNS FROM PARIS" sub="Air France Flight 4721, Tehran · photo: public domain" w={580} h={700} x={720} focus={[0.5, 0.45]} zoom={1.08} mood="surprised">
    <Tag x={1350} y={420} text="CHEERING CROWDS OF MILLIONS" o={ramp(c.abs, wf(374, "cheering") - 0.3)} size={26} />
  </Photo>
);

// ---------------------------------------------------------------- b375: the referendum — the monarchy abolished
const referendum = (c: Ctx) => {
  const s = c.sec;
  const ab = ramp(c.abs, wf(375, "abolished") - 0.3, 0.5);
  const ir = popIn(c.abs, wf(375, "Islamic") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={80} text="SPRING 1979 · A REFERENDUM" o={ramp(c.abs, c.from + 0.1)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect width={1920} height={1080} fill="#e9dcc0" />
      <rect x={-60} y={880} width={2040} height={260} fill="#b89a6a" stroke={INK} strokeWidth={5} />
      <rect x={300} y={600} width={260} height={280} fill="#fbf3dc" stroke={INK} strokeWidth={6} />
      <rect x={370} y={590} width={120} height={20} fill={INK} />
      <rect x={400} y={lerp(460, 600, osc(s, 1.2, 0, 1))} width={60} height={80} fill="#fbfaf6" stroke={INK} strokeWidth={3} />
      <g transform="translate(860 520)">
        <ThroneP x={0} y={360} s={0.7} />
        <g opacity={ab}>
          <circle cx={0} cy={180} r={170} fill="none" stroke={P.crimson} strokeWidth={16} />
          <line x1={-120} y1={60} x2={120} y2={300} stroke={P.crimson} strokeWidth={16} />
          <text x={0} y={-40} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={40} fill={P.crimson}>THE MONARCHY ABOLISHED</text>
        </g>
      </g>
      {ir > 0 && (
        <g transform={`translate(1430 560) scale(${ir})`}>
          <rect x={-300} y={-80} width={600} height={160} rx={16} fill="#fbf3dc" stroke="#2a7a4a" strokeWidth={7} />
          <text x={0} y={-12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={36} fill="#2a7a4a">THE ISLAMIC REPUBLIC</text>
          <text x={0} y={42} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={36} fill="#2a7a4a">OF IRAN</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b376–b379: the ledger, 1979 — and "they were wrong"
const ledger1979 = (c: Ctx) => {
  const w = popIn(c.abs, wf(379, "wrong") - 0.4);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={900} y={760} text="7 YEARS 3 MONTHS AFTER 'WE ARE AWAKE'" o={ramp(c.abs, wf(377, "Seven") - 0.3)} size={28} />
      <Tag x={900} y={840} text="BURIED A SECOND TIME?" o={ramp(c.abs, wf(378, "buried") - 0.3)} size={30} />
      {w > 0 && (
        <g transform={`translate(900 960) scale(${w}) rotate(-4)`}>
          <rect x={-330} y={-60} width={660} height={100} rx={12} fill="#fbf3dc" stroke={P.crimson} strokeWidth={8} />
          <text x={0} y={12} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={900} fontSize={52} fill={P.crimson}>THEY WERE WRONG</text>
        </g>
      )}
      <Narrator c={c} mood="smug" />
    </>}>
      <rect width={1920} height={1080} fill="#2a2a3a" />
      <Ledger x={900} y={160} s={1} era="1979" vals={["THE THRONE · EMPTY", "PERSIAN", "BEHIND GLASS · LONDON"]} on={[ramp(c.abs, wf(377, "throne") - 0.3), 1, ramp(c.abs, wf(377, "Cylinder") - 0.3)]} hi={c.abs < wf(377, "Cylinder") - 0.3 ? 0 : 2} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b380: September 2010 — a sealed crate arrives in Tehran
const crate = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(380, "arrived") - 0.2, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 620]} over={<>
      <Chip text="TEHRAN · SEPTEMBER 2010 · 31 YEARS AFTER THE REVOLUTION" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={960} y={180} text="A SEALED CRATE FROM THE BRITISH MUSEUM" o={ramp(c.abs, wf(380, "sealed") - 0.3)} size={30} />
      <Narrator c={c} mood="happy" />
    </>}>
      <AncientHall />
      <g transform="translate(960 900)">
        <rect x={-260} y={-260} width={520} height={260} fill="#c9a26a" stroke={INK} strokeWidth={6} />
        {[-180, 0, 180].map((x) => <line key={x} x1={x} y1={-260} x2={x} y2={0} stroke="#8a6a3a" strokeWidth={6} />)}
        <text x={0} y={-110} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={30} fill="#4a3a2a">BRITISH MUSEUM · FRAGILE</text>
        <g transform={`translate(${-260 - 40 * open} ${-260 - 160 * open}) rotate(${-25 * open})`}>
          <rect x={0} y={-30} width={520} height={30} fill="#b8925a" stroke={INK} strokeWidth={5} />
        </g>
        {open > 0.3 && (
          <g transform={`translate(0 ${-280 - 140 * open}) scale(0.55)`} opacity={open}>
            <Cylinder x={0} y={0} glow={0.5 + 0.3 * osc(s, 1.5, 0, 1)} />
          </g>
        )}
      </g>
      <Fig x={520} y={1010} scale={0.58} {...look("curator")} facing={1} rightArm={osc(s, 2, 40, 70)} />
      <Fig x={1400} y={1010} scale={0.58} {...look("visitor2010")} facing={-1} rightArm={osc(s, 1.6, 60, 100)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b382–b384: years of argument · the National Museum of Iran
const museum = (c: Ctx) => {
  const s = c.sec;
  const show = ramp(c.abs, wf(383, "show") - 0.3, 0.8);
  const q = (c.abs - wf(383, "show")) * 30;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 620]} over={<>
      <Chip text="YEARS OF ARGUMENT · IRAN THREATENED TO CUT TIES" o={ramp(c.abs, c.from + 0.1)} />
      <Tag x={1350} y={200} text="NATIONAL MUSEUM OF IRAN · UNTIL APRIL 2011" o={ramp(c.abs, wf(383, "National") - 0.3)} size={26} />
      <Tag x={1350} y={280} text="CLOSE TO 200,000 VISITORS" o={ramp(c.abs, wf(384, "two") - 0.3)} size={28} />
    </>}>
      <Sky id="cxDay" />
      <Cloud x={300} y={150} s={0.7} />
      <rect x={-60} y={880} width={2040} height={260} fill="#c8b89a" stroke={INK} strokeWidth={5} />
      {/* a brick museum front with a great arch */}
      <rect x={260} y={300} width={1000} height={580} fill="#b8704a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, r) => <line key={r} x1={260} y1={340 + r * 45} x2={1260} y2={340 + r * 45} stroke="#9a5a3a" strokeWidth={3} />)}
      <path d="M 560 880 L 560 520 Q 760 300 960 520 L 960 880 Z" fill="#3a2a2a" stroke={INK} strokeWidth={6} />
      <g opacity={show}><Vitrine x={760} y={880} s={0.45} glow={0.8} /></g>
      {Array.from({ length: 7 }, (_, i) => {
        const x = 1060 + i * 120 - Math.max(0, Math.min(60, q % 60));
        return <Fig key={i} x={x} y={1010 - (i % 2) * 10} scale={0.44} {...look(i % 2 ? "visitorW" : "visitor2010")} facing={-1} rightArm={osc(s + i, 2.5, 10, 30)} mood={i % 3 ? "happy" : "surprised"} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b383 (from "It went on show"): the real museum (photo)
const museumPhoto = (c: Ctx) => (
  <Photo c={c} img="national_museum.jpg" cap="THE NATIONAL MUSEUM OF IRAN · TEHRAN" sub="Photo: Wojciech Kocot, CC BY-SA 4.0" w={1100} h={730} x={780} focus={[0.45, 0.5]} zoom={1.08} mood="happy">
    <Tag x={780} y={1040} text="SEPTEMBER 2010 → APRIL 2011" o={ramp(c.abs, wf(383, "April") - 0.4)} size={28} />
  </Photo>
);

export const p17: Shot[] = [
  { b: 363, kind: "draw", note: "Najaf: a plain room with an arched window; Khomeini in a black turban reads at a low desk of books; chip NAJAF, IRAQ · IN EXILE SINCE 1964; AYATOLLAH RUHOLLAH KHOMEINI · THE CELEBRATION: 'UN-ISLAMIC AND WASTEFUL'; host", draw: najaf },
  { b: 364, kind: "draw", note: "SECULAR CRITICS: THE IRONY — left the 1971 emblem, 'A CHARTER OF HUMAN RIGHTS'; right (dim until SAVAK) SAVAK FILLED THE PRISONS: three prisoners behind bars", draw: irony, sfx: [[0.6, "card"]] },
  { b: 365, kind: "draw", note: "1976 · A NEW IMPERIAL CALENDAR: a wall calendar flips from ISLAMIC CALENDAR 1355 to IMPERIAL CALENDAR 2535; the shah beside it; a cleric and a woman in a chador frown (dim until 'millions'); COUNTED FROM THE START OF CYRUS'S REIGN · TO MILLIONS OF BELIEVERS: ISLAM WRITTEN OUT OF IRAN'S HISTORY; host", draw: calendar, sfx: [[0.55, "card"]] },
  { b: 369, kind: "draw", note: "1973 · THE OIL BOOM: a refinery, gold coins raining on a city whose windows flicker dark; PRICES ↑; MONEY FASTER THAN THE COUNTRY COULD ABSORB IT · INFLATION · POWER CUTS · GLARING CORRUPTION", draw: boom },
  { b: 370, kind: "draw", note: "1978 · Tehran at dusk: five marchers (dim from the start) pop in on their words — MERCHANTS · STUDENTS · WORKERS · NATIONALISTS · THE MOSQUES; THE STREETS · BY THE MILLIONS", draw: streets, sfx: [[0.15, "card"], [0.3, "card"], [0.45, "card"], [0.6, "card"], [0.75, "card"]] },
  { b: 371, kind: "draw", note: "The shah on a see-saw between CONCESSIONS and MARTIAL LAW; THE SHAH · SECRETLY ILL WITH CANCER; host", draw: seesaw },
  { b: 372, kind: "draw", note: "Late 1978: oil workers stop the refinery (the flare dies, the sky dims), one waves a flag; PRODUCTION SHUT DOWN; stamp THE STATE FROZE", draw: strike, sfx: [[0.8, "card"]] },
  { b: 373, kind: "draw", note: "Archive: the shah and Empress Farah at Mehrabad airport, 16 January 1979 (PD), framed; TEARS IN HIS EYES; host", draw: leavesPhoto, sfx: [[0.02, "archive"]] },
  { b: 373, w: 18, kind: "draw", note: "Mehrabad: the shah and the empress by an airliner, which takes off; NEVER TO RETURN; host", draw: leaves },
  { b: 374, kind: "draw", note: "Archive: Khomeini steps down from Air France Flight 4721, Tehran, 1 February 1979 (PD), framed; CHEERING CROWDS OF MILLIONS; host", draw: returnPhoto, sfx: [[0.02, "archive"]] },
  { b: 375, kind: "draw", note: "SPRING 1979 · A REFERENDUM: a ballot box; an empty throne struck through — THE MONARCHY ABOLISHED; THE ISLAMIC REPUBLIC OF IRAN pops in; host", draw: referendum, sfx: [[0.5, "card"], [0.8, "card"]] },
  { b: 376, kind: "draw", note: "THE LEDGER · 1979: THE THRONE · EMPTY / PERSIAN / BEHIND GLASS · LONDON; 7 YEARS 3 MONTHS AFTER 'WE ARE AWAKE' · BURIED A SECOND TIME?; stamp THEY WERE WRONG; host", draw: ledger1979, sfx: [[0.1, "card"], [0.5, "card"], [0.95, "card"]] },
  { b: 380, kind: "draw", note: "Tehran, September 2010: a British Museum crate in a hall; the lid lifts and the glowing cylinder rises; A SEALED CRATE FROM THE BRITISH MUSEUM; host", draw: crate },
  { b: 381, kind: "card", note: "Host card: the cylinder's life — 539 BC IN BABYLON'S WALL · 1879 DUG UP · 1971 AN EMBLEM · 2010 TEHRAN", title: "NINE INCHES OF CLAY", host: "r", mood: "happy", body: { timeline: [["539 BC", "IN BABYLON'S WALL"], ["1879", "DUG UP"], ["1971", "AN EMBLEM"], ["2010", "TEHRAN"]] } },
  { b: 382, kind: "draw", note: "A brick museum front with a great arch, the glass case inside; a queue of visitors shuffles forward; chip YEARS OF ARGUMENT · IRAN THREATENED TO CUT TIES; NATIONAL MUSEUM OF IRAN · UNTIL APRIL 2011 · CLOSE TO 200,000 VISITORS", draw: museum },
  { b: 383, w: 3, kind: "draw", note: "Archive: the National Museum of Iran's brick arch, Tehran (Wojciech Kocot, CC BY-SA 4.0), framed; SEPTEMBER 2010 → APRIL 2011; host", draw: museumPhoto, sfx: [[0.02, "archive"]] },
  { b: 384, kind: "draw", note: "Back to the drawn museum: the queue of visitors shuffles forward to the glowing case; CLOSE TO 200,000 VISITORS", draw: museum },
];

void Smoke;
