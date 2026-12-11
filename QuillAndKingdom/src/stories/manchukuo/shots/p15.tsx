// Part 15 (35:00–37:30): b250 → b264 — Unit 731. Told, never shown (story rule): the benign name plate, Pingfang on the
// map, the compound's size, the lumber-mill cover story, the prisoners named only in a ledger ("maruta"), the programme as
// lines in a secret file, a ceramic bomb casing as a blueprint, the historians' estimates on host cards, aircraft over
// fields and a well for the field attacks. No victims, bodies, procedures or injuries on screen. Host in about half.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { PL } from "../kit";
import { Chip, Fig, INK, Narrator, Plane, Stage, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const ISHII = { ...look("ishii") };
const SENTRY = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "fieldcap" as const, hatColor: KHAKI, mood: "stern" as const };

/** the walled compound seen from a raised angle: blocks, a chimney, the rail spur, the airstrip */
const Compound: React.FC<{ k?: number; sec: number }> = ({ k = 1, sec }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b4a0" />
    <rect x={-40} y={-40} width={2000} height={260} fill="#c8d4dc" />
    {/* airstrip */}
    <path d="M 1180 250 L 1900 250 L 1960 360 L 1240 360 Z" fill="#8a8a86" stroke={INK} strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1280 + i * 110} y={300} width={60} height={8} fill="#e8e4d8" />)}
    {/* the wall */}
    <path d="M 120 330 L 1140 330 L 1180 960 L 60 960 Z" fill="#a09a88" stroke={INK} strokeWidth={6} />
    <path d="M 160 360 L 1110 360 L 1144 930 L 100 930 Z" fill="#cfc8b4" />
    {/* blocks */}
    {Array.from({ length: 18 }, (_, i) => {
      const r = Math.floor(i / 6), q = i % 6;
      const x = 180 + q * 150 + r * 20, y = 420 + r * 160;
      return <g key={i} opacity={Math.min(1, Math.max(0, k * 18 - i))}><rect x={x} y={y} width={110} height={90} fill="#6a6660" stroke={INK} strokeWidth={4} /><rect x={x} y={y} width={110} height={18} fill="#4a4640" /></g>;
    })}
    {/* the central square block */}
    <rect x={460} y={400} width={300} height={70} fill="#5a5650" stroke={INK} strokeWidth={4} />
    {/* power plant chimney */}
    <rect x={980} y={260} width={50} height={240} fill="#7a4a3a" stroke={INK} strokeWidth={4} />
    {[0, 1].map((j) => { const t = (sec * 0.3 + j / 2) % 1; return <circle key={j} cx={1005 + t * 90} cy={240 - t * 140} r={24 + t * 34} fill="#8a8a90" opacity={0.6 * (1 - t)} />; })}
    {/* rail spur */}
    <path d="M -40 1000 Q 600 1000 900 930" fill="none" stroke="#5a4a3a" strokeWidth={14} />
    <path d="M -40 1000 Q 600 1000 900 930" fill="none" stroke="#c8c0b0" strokeWidth={4} strokeDasharray="10 16" />
  </g>
);

// ---------------------------------------------------------------- b250: 1936 — the benign-sounding name
const namePlate = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, Math.min(wf(250, "Epidemic") - 0.6, c.from + 0.5), 1);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1936 · UNDER IMPERIAL AUTHORIZATION" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="AN OFFICIALLY BENIGN-SOUNDING NAME" o={ramp(c.abs, wf(250, "benign") - 0.3)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b4a8" />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a8478" stroke={INK} strokeWidth={5} />
      {/* the building front with its double door */}
      <rect x={300} y={180} width={1320} height={680} fill="#d8d0bc" stroke={INK} strokeWidth={6} />
      <rect x={820} y={600} width={280} height={260} fill="#5a4a3a" stroke={INK} strokeWidth={5} />
      <line x1={960} y1={600} x2={960} y2={860} stroke={INK} strokeWidth={4} />
      {[400, 600, 1240, 1440].map((x) => <rect key={x} x={x} y={620} width={110} height={140} fill="#8ab0c8" stroke={INK} strokeWidth={4} />)}
      {/* the plate goes up over the door */}
      <g transform={`translate(0 ${lerp(120, 0, up)})`} opacity={up}>
        <rect x={420} y={300} width={1080} height={220} rx={10} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
        <text x={960} y={370} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>EPIDEMIC PREVENTION AND</text>
        <text x={960} y={424} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>WATER PURIFICATION DEPARTMENT</text>
        <text x={960} y={482} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.crimson}>KWANTUNG ARMY</text>
      </g>
      <Fig x={200} y={990} scale={0.86} {...ISHII} holdR="clipboard" rightArm={osc(s, 1.6, 100, 125)} facing={1} mood="smug" />
      <Fig x={1720} y={990} scale={0.72} {...SENTRY} holdR="rifle" rightArm={20} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b252: Pingfang — the scale of the place
const scale = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string, number, number][] = [
    ["~6 KM²", "six", 300, 260],
    ["150+ BUILDINGS", "hundred", 620, 160],
    ["POWER PLANT", "power", 1000, 150],
    ["RAILWAY SPUR", "railway", 360, 1040],
    ["OWN AIRFIELD", "airfield", 1500, 180],
  ];
  const staff = ramp(c.abs, wf(252, "three") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      {items.map(([t, w, x, y]) => {
        const k = popIn(c.abs, wf(252, w) - 0.2);
        return k > 0 ? <g key={t} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-t.length * 12 - 24} y={-34} width={t.length * 24 + 48} height={60} rx={10} fill={INK} stroke={P.goldLight} strokeWidth={3} /><text x={0} y={8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>{t}</text></g> : null;
      })}
      <Tag x={760} y={1035} text="~3,000 STAFF · DOCTORS FROM JAPAN'S LEADING MEDICAL SCHOOLS" o={staff} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Compound k={ramp(c.abs, wf(252, "hundred") - 0.4, 2)} sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b254: the cover story — a lumber mill
const lumberMill = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="THE COVER STORY FOR LOCAL RESIDENTS: A LUMBER MILL" o={ramp(c.abs, c.from + 0.2)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d4dc" />
      <rect x={-40} y={300} width={2000} height={420} fill="#a09a88" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 21 }, (_, i) => <line key={i} x1={i * 96} y1={300} x2={i * 96} y2={200} stroke="#2a2a30" strokeWidth={8} />)}
      {[0, 1, 2].map((r) => <line key={r} x1={-40} y1={220 + r * 28} x2={1960} y2={220 + r * 28} stroke="#8a8a96" strokeWidth={3} />)}
      <rect x={760} y={420} width={400} height={300} fill="#5a4a3a" stroke={INK} strokeWidth={6} />
      <rect x={740} y={330} width={440} height={80} rx={8} fill="#e8d8b0" stroke={INK} strokeWidth={5} />
      <text x={960} y={384} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>LUMBER MILL</text>
      <rect x={-40} y={720} width={2000} height={440} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {/* a stack of logs by the gate */}
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i} stroke={INK} strokeWidth={4}><rect x={1240 + (i % 3) * 60 + (i > 2 ? 30 : 0)} y={i > 2 ? 610 : 660} width={60} height={60} rx={30} fill="#a8783a" /><circle cx={1270 + (i % 3) * 60 + (i > 2 ? 30 : 0)} cy={i > 2 ? 640 : 690} r={12} fill="#d8b878" /></g>)}
      {/* a local farmer passes with his cart */}
      <g transform={`translate(${lerp(-200, 500, Math.min(1, s / 4))} 0)`} stroke={INK} strokeWidth={5}>
        <rect x={-80} y={860} width={200} height={70} fill="#9a7a4a" />
        <circle cx={-40} cy={940} r={28} fill="#5a3a22" /><circle cx={90} cy={940} r={28} fill="#5a3a22" />
      </g>
      <Fig x={lerp(-60, 640, Math.min(1, s / 4))} y={960} scale={0.68} {...look("farmerCN")} holdR="none" rightArm={70} leftArm={70} lean={14} walk={s < 4 ? s * 4 : undefined} look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b255: a ledger — who the prisoners were, and the euphemism
const ledger = (c: Ctx) => {
  const rows: [string, string][] = [["CHINESE ANTI-JAPANESE RESISTERS", "Chinese"], ["CIVILIANS SEIZED BY THE KEMPEITAI", "civilians"], ["SOVIET CAPTIVES", "Soviet"], ["KOREANS", "Koreans"]];
  const stamp = popIn(c.abs, wf(255, "maruta") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2e2a30" />
      <circle cx={760} cy={300} r={520} fill="url(#tpLamp)" />
      <g transform="rotate(-2 760 540)">
        <rect x={240} y={120} width={1040} height={860} rx={8} fill="#f1ead8" stroke={INK} strokeWidth={6} />
        <text x={760} y={200} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>PRISONERS · MOSTLY</text>
        <line x1={300} y1={230} x2={1220} y2={230} stroke={INK} strokeWidth={3} />
        {rows.map(([t, w], i) => (
          <g key={t} opacity={ramp(c.abs, wf(255, w) - 0.3, 0.4)}>
            <text x={320} y={320 + i * 90} fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#3a3a6a">{`${i + 1}.  ${t}`}</text>
          </g>
        ))}
        {stamp > 0 && (
          <g transform={`translate(760 800) rotate(-6) scale(${stamp})`}>
            <rect x={-340} y={-70} width={680} height={140} rx={10} fill="none" stroke={P.crimson} strokeWidth={8} />
            <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill={P.crimson}>"MARUTA"</text>
            <text x={0} y={46} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={27} fill={P.crimson}>'LOGS' — THE STAFF'S WORD FOR THEM</text>
          </g>
        )}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b257: what the file records (lines on a page, nothing shown)
const secretFile = (c: Ctx) => {
  const lines: [string, number][] = [
    ["DELIBERATE INFECTION OF PRISONERS", wf(257, "infected")],
    ["PLAGUE · ANTHRAX · CHOLERA · TYPHOID", wf(257, "bubonic")],
    ["TO MEASURE PROGRESSION AND LETHALITY", wf(257, "measure")],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="HUMAN BEINGS TREATED AS LABORATORY MATERIAL" o={ramp(c.abs, wf(257, "Treating") - 0.2)} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3238" />
      <circle cx={960} cy={300} r={560} fill="url(#tpLamp)" />
      <rect x={-40} y={880} width={2000} height={280} fill="#2a2228" />
      {/* the folder on the desk */}
      <g stroke={INK} strokeWidth={6}>
        <path d="M 340 160 L 760 160 L 800 200 L 1580 200 L 1580 900 L 340 900 Z" fill="#c8a060" />
        <rect x={380} y={230} width={1160} height={640} fill="#f1ead8" />
      </g>
      <g transform="translate(1400 300) rotate(8)">
        <rect x={-150} y={-44} width={300} height={88} rx={8} fill="none" stroke={P.crimson} strokeWidth={7} />
        <text x={0} y={16} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson}>SECRET</text>
      </g>
      <text x={460} y={320} fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>UNIT 731 · PINGFANG</text>
      {lines.map(([t, at], i) => {
        const k = ramp(c.abs, at - 0.3, 0.4);
        return (
          <g key={t}>
            <rect x={460} y={428 + i * 120} width={[880, 760, 900][i]} height={40} rx={6} fill="#2a2228" opacity={0.85 * (1 - k)} />
            <text x={460} y={460 + i * 120} fontFamily={TITLE} fontWeight={900} fontSize={38} fill={i === 1 ? P.crimson : INK} opacity={k}>{t}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b258–b259: frostbite tests; a ceramic bomb casing as a blueprint
const coldAndBombs = (c: Ctx) => {
  const s = c.sec;
  const bp = ramp(c.abs, wf(259, "ceramic") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text={bp > 0.5 ? "CERAMIC BOMBS TO SPREAD BACTERIA AND PLAGUE FLEAS" : "FROSTBITE TESTS IN HARBIN'S SUB-ZERO WINTERS"} o={ramp(c.abs, c.from + 0.3)} size={28} />
      {bp > 0.5 && <Tag x={960} y={1035} text="CASINGS THAT WOULD NOT KILL THE PATHOGENS WITH HEAT" o={bp} size={26} />}
      {bp <= 0.5 && <Tag x={960} y={1035} text="FOR A POTENTIAL WAR WITH THE SOVIET UNION" o={ramp(c.abs, wf(258, "potential") - 0.3)} size={26} />}
    </>}>
      {/* winter: the compound wall in snow at night, a thermometer far below zero */}
      <g opacity={1 - bp}>
        <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
        <rect x={-40} y={420} width={2000} height={300} fill="#5a5660" stroke={INK} strokeWidth={6} />
        <rect x={-40} y={720} width={2000} height={440} fill="#e8ecef" />
        <g stroke={INK} strokeWidth={5}>
          <rect x={1500} y={240} width={70} height={420} rx={35} fill="#fbfaf6" />
          <circle cx={1535} cy={690} r={60} fill="#4a8ac0" />
          <rect x={1520} y={520} width={30} height={170} fill="#4a8ac0" strokeWidth={0} />
        </g>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={1580} y1={300 + i * 70} x2={1610} y2={300 + i * 70} stroke="#fbfaf6" strokeWidth={4} />)}
        {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={((i * 397) % 1960) + Math.sin(s + i) * 20} cy={(i * 131 + s * 120) % 1000} r={5} fill="#fbfdff" opacity={0.8} />)}
        <Fig x={500} y={900} scale={0.62} {...SENTRY} outfit="greatcoat" holdR="rifle" rightArm={20} walk={s * 3} />
      </g>
      {/* the blueprint */}
      <g opacity={bp}>
        <rect x={-40} y={-40} width={2000} height={1160} fill="#1f4f8f" />
        {Array.from({ length: 34 }, (_, i) => <line key={i} x1={i * 60} y1={-40} x2={i * 60} y2={1120} stroke="#4a7ab8" strokeWidth={1.5} />)}
        {Array.from({ length: 20 }, (_, i) => <line key={`h${i}`} x1={-40} y1={i * 60} x2={1960} y2={i * 60} stroke="#4a7ab8" strokeWidth={1.5} />)}
        <g stroke="#fbfaf6" strokeWidth={6} fill="none">
          <path d="M 560 540 Q 560 380 760 380 L 1200 380 L 1360 300 L 1360 780 L 1200 700 L 760 700 Q 560 700 560 540 Z" />
          <line x1={760} y1={380} x2={760} y2={700} strokeDasharray="12 10" />
          <line x1={1000} y1={380} x2={1000} y2={700} strokeDasharray="12 10" />
          <line x1={560} y1={820} x2={1360} y2={820} strokeWidth={3} />
        </g>
        <text x={960} y={870} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fbfaf6">CERAMIC CASING · FRAGMENTS ON IMPACT</text>
        <text x={900} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill="#fbfaf6">EXPERIMENTAL</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b263–b264: beyond the walls — field attacks on towns and villages
const fieldAttacks = (c: Ctx) => {
  const s = c.sec;
  const well = ramp(c.abs, wf(264, "contaminating") - 0.4, 0.6);
  const fly = Math.min(1, Math.max(0, (c.abs - wf(264, "dropping") + 1) / 7));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="FROM 1940" o={ramp(c.abs, wf(264, "1940") - 0.3)} />
      <Tag x={960} y={150} text="NOR DID IT STAY INSIDE THE WALLS" o={ramp(c.abs, c.from + 0.2)} size={30} />
      <Tag x={960} y={1035} text={well > 0.5 ? "WELLS AND RESERVOIRS CONTAMINATED: CHOLERA · TYPHOID" : "FIELD TRIALS AND ATTACKS ON CHINESE TOWNS AND VILLAGES"} o={ramp(c.abs, wf(264, "field") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#bcd8ec" />
      <rect x={-40} y={600} width={2000} height={560} fill="#9ab060" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M -40 ${640 + i * 50} L 1960 ${630 + i * 50}`} stroke="#7a9a4a" strokeWidth={6} />)}
      {/* the village */}
      {[300, 560, 1300, 1560].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 100} y={480 + (i % 2) * 20} width={200} height={130} fill="#c8b090" />
          <path d={`M ${x - 130} ${490 + (i % 2) * 20} Q ${x} ${430 + (i % 2) * 20} ${x + 130} ${490 + (i % 2) * 20} L ${x + 110} ${460 + (i % 2) * 20} Q ${x} ${400 + (i % 2) * 20} ${x - 110} ${460 + (i % 2) * 20} Z`} fill="#5a5a62" />
        </g>
      ))}
      {/* the aircraft crosses, a faint trail of falling grain */}
      <Plane x={lerp(-300, 2200, fly)} y={300} s={0.7} facing={1} mark="jp" sec={s} gear={false} />
      {fly > 0 && fly < 1 && Array.from({ length: 24 }, (_, i) => {
        const x = lerp(-300, 2200, fly) - 80 - i * 40;
        const y = 370 + i * 10 + ((s * 200 + i * 37) % 40);
        return <circle key={i} cx={x} cy={y} r={4} fill="#e8d8a0" opacity={0.85 - i * 0.03} />;
      })}
      {/* the village well */}
      <g opacity={well} stroke={INK} strokeWidth={6}>
        <ellipse cx={960} cy={860} rx={150} ry={44} fill="#3a3a42" />
        <path d="M 810 860 L 810 960 Q 960 1010 1110 960 L 1110 860" fill="#a09080" />
        <line x1={840} y1={860} x2={840} y2={700} />
        <line x1={1080} y1={860} x2={1080} y2={700} />
        <rect x={820} y={680} width={280} height={30} fill="#7a5a3a" />
      </g>
    </Stage>
  );
};

export const p15: Shot[] = [
  { b: 250, kind: "draw", note: "1936: a plate EPIDEMIC PREVENTION AND WATER PURIFICATION DEPARTMENT · KWANTUNG ARMY goes up over a door while Ishii checks his clipboard and a sentry stands guard; AN OFFICIALLY BENIGN-SOUNDING NAME", draw: namePlate },
  {
    b: 251,
    kind: "terrain",
    note: "Map: Harbin and Pingfang on its outskirts; UNIT 731 · LATE 1930s",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.6, lat: 44.0, dist: 2600, pitch: 78 },
      { at: 1, lon: 122.0, lat: 44.6, dist: 2500, pitch: 80 },
    ],
    host: "r",
    mood: "grumpy",
    date: "LATE 1930s",
    layers: [
      { city: PL.harbin, text: "HARBIN", at: 0.05 },
      { label: [124.2, 44.7], text: "PINGFANG · UNIT 731", size: 32, t: wf(251, "Pingfang") - 0.3 },
      { label: [119.0, 43.2], text: "A VAST SEALED COMPLEX", size: 34, t: wf(251, "sealed") - 0.3 },
    ],
  },
  { b: 252, kind: "draw", note: "The walled compound from above: blocks appear row by row, a power-plant chimney, the rail spur, an airstrip; labels ~6 KM² · 150+ BUILDINGS · POWER PLANT · RAILWAY SPUR · OWN AIRFIELD; ~3,000 STAFF; host explains", draw: scale },
  { b: 253, kind: "card", note: "Host card: its inner prison blocks could hold up to six hundred detainees at a time", title: "THE INNER PRISON BLOCKS", host: "r", mood: "grumpy", body: { num: "600", caption: "detainees at a time, at most" } },
  { b: 254, kind: "draw", note: "Outside the fenced wall a gate sign reads LUMBER MILL beside a stack of logs; a local farmer pulls his cart past; THE COVER STORY", draw: lumberMill },
  { b: 255, kind: "draw", note: "A ledger under a lamp lists who the prisoners mostly were (Chinese resisters, civilians seized by the Kempeitai, Soviet captives, Koreans); a red stamp \"MARUTA\" — 'LOGS'; host explains", draw: ledger },
  { b: 256, kind: "close", note: "Host: we do not need graphic descriptions to grasp what happened behind the walls", heading: "NO GRAPHIC DETAIL — JUST THE RECORD", mood: "grumpy" },
  { b: 257, kind: "draw", note: "A SECRET folder under a lamp: UNIT 731 · PINGFANG; the lines DELIBERATE INFECTION OF PRISONERS / PLAGUE · ANTHRAX · CHOLERA · TYPHOID / TO MEASURE PROGRESSION AND LETHALITY appear (text only)", draw: secretFile },
  { b: 258, kind: "draw", note: "Night, snow on the compound wall, a thermometer far below zero, a sentry in a greatcoat (frostbite tests told in text); then a blueprint of a ceramic bomb casing (no people)", draw: coldAndBombs },
  { b: 260, kind: "card", note: "Host card: historians Sheldon H. Harris and Hal Gold estimate more than 3,000 prisoners murdered at Pingfang alone, 1940–45", title: "PINGFANG ALONE · 1940–45", host: "r", mood: "grumpy", body: { num: "3,000+", caption: "prisoners murdered", note: "estimates by historians Sheldon H. Harris and Hal Gold" } },
  { b: 261, at: wf(261, "ten") - 0.3, kind: "card", note: "Host card: ten thousand or more perished across Unit 731 and its sister branches", title: "ACROSS UNIT 731 AND ITS BRANCHES", host: "r", mood: "grumpy", body: { num: "10,000+", caption: "perished", note: "historians' estimate" } },
  { b: 262, kind: "close", note: "Host: no prisoner is known to have survived", heading: "NO PRISONER IS KNOWN TO HAVE SURVIVED", mood: "grumpy" },
  { b: 263, kind: "draw", note: "From 1940: a Japanese aircraft crosses over a village and its fields trailing a faint line of falling grain; then the village well; FIELD TRIALS AND ATTACKS · WELLS AND RESERVOIRS CONTAMINATED (no victims shown)", draw: fieldAttacks },
];
