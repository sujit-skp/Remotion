// Part 12 (27:30–30:00): b201 → b215 — Kishi Nobusuke and the Five-Year Plan, Ayukawa's Nissan, the industrial map
// (Anshan, Supung, Fushun), the boom, the two hidden pillars (forced labour, the opium monopoly), the demographic
// "nightmare" (35 million, almost all Chinese), exporting a peasantry; chapter 6 opens: August 1936, the Twenty-Year Plan
// for One Million Households. Deaths are told, never shown. Host in about 45%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { Chip, CJK, Fig, INK, Narrator, Rails, Stage, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const KISHI = { ...look("kishi") };
const LABORER = { ...look("laborer") };
const SETTLER = { ...look("settlerMan") };
const SETTLER_W = { ...look("settlerWoman") };
const OFFICER = (c = KHAKI) => ({ outfit: "uniform" as const, coat: c, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const });
const ENGINEER = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#2a55b8", hair: "parted" as const, glasses: true, mood: "happy" as const });
const MINISTER = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#5a5a64", hair: "parted" as const, beard: "moustache" as const, beardColor: "#3a3a3a", mood: "worried" as const });

/** a factory chimney with drifting smoke */
const Chimney: React.FC<{ x: number; y: number; h: number; sec: number; w?: number; c?: string }> = ({ x, y, h, sec, w = 60, c = "#8a4a3a" }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = ((sec * 0.4 + i / 3) % 1);
      return <circle key={i} cx={x + k * 120} cy={y - h - 30 - k * 160} r={30 + k * 50} fill="#8a8a90" opacity={0.55 * (1 - k)} />;
    })}
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={5} />
    <rect x={x - w / 2 - 6} y={y - h} width={w + 12} height={20} fill="#5a3a2a" stroke={INK} strokeWidth={4} />
  </g>
);

/** a ship at a quay, hull facing right */
const Ship: React.FC<{ x: number; y: number; s?: number; name?: string; sec?: number }> = ({ x, y, s = 1, name = "", sec = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(sec * 1.4) * 4}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -420 -120 L 420 -120 L 360 0 L -380 0 Z" fill="#2f3a4a" />
    <rect x={-420} y={-136} width={840} height={20} fill={P.crimson} />
    <rect x={-240} y={-260} width={420} height={124} fill="#e8e4d8" />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-200 + i * 85} cy={-198} r={16} fill="#7ac8f0" strokeWidth={4} />)}
    <rect x={-40} y={-380} width={70} height={120} fill="#c8a050" />
    <rect x={-40} y={-380} width={70} height={22} fill={INK} />
    {name && <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#fbfaf6" stroke="none">{name}</text>}
  </g>
);

// ---------------------------------------------------------------- b201: His name was Kishi Nobusuke
const kishiDesk = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[700, 600]} over={<>
      <Tag x={700} y={150} text="KISHI NOBUSUKE" o={ramp(c.abs, wf(201, "Kishi") - 0.2)} size={40} />
      <Narrator c={c} mood="smug" point={80} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8bca0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* wall chart: the Five-Year Plan, bars climbing */}
      <rect x={160} y={230} width={560} height={420} rx={10} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
      <text x={440} y={290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>FIVE-YEAR PLAN</text>
      {[0, 1, 2, 3, 4].map((i) => {
        const h = (60 + i * 55) * Math.min(1, Math.max(0, (s - i * 0.25) / 1));
        return <rect key={i} x={220 + i * 95} y={620 - h} width={60} height={h} fill={i === 4 ? P.crimson : "#4a7ab8"} stroke={INK} strokeWidth={4} />;
      })}
      {/* his desk, piled with plans */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={860} y={700} width={560} height={44} rx={6} fill="#6a4020" />
        <rect x={890} y={744} width={30} height={150} fill="#4a2c16" />
        <rect x={1360} y={744} width={30} height={150} fill="#4a2c16" />
        {[0, 1, 2].map((i) => <rect key={i} x={1200 + i * 8} y={660 - i * 16} width={160} height={16} fill="#f1ead8" strokeWidth={3} />)}
        <rect x={960} y={680} width={200} height={20} fill="#e8dcc0" strokeWidth={3} />
      </g>
      <Fig x={1060} y={900} scale={0.88} {...KISHI} pose="sit" holdR="brush" rightArm={osc(s, 0.7, 70, 95)} nod={8} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b202: Ayukawa's Nissan moves its headquarters into Manchuria
const nissan = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, wf(202, "moved"), 3);
  const jug = c.abs >= wf(202, "transformed") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="AYUKAWA YOSHISUKE · NISSAN" o={ramp(c.abs, wf(202, "Ayukawa") - 0.3)} size={30} />
      <Tag x={960} y={1035} text={jug ? "A STATE-PLANNED HEAVY-INDUSTRY JUGGERNAUT" : "HEADQUARTERS MOVED INTO MANCHURIA"} o={ramp(c.abs, wf(202, "moved") - 0.2)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={700} width={2000} height={160} fill="#3f7ab0" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M ${((i * 230 + s * 40) % 2200) - 140} ${740 + (i % 3) * 30} q 30 -14 60 0`} stroke="#bfe0f5" strokeWidth={5} fill="none" />)}
      {/* the ship sails off with the head office aboard */}
      <g transform={`translate(${go * 900} 0)`}>
        <Ship x={1120} y={800} s={0.8} name="TO MANCHURIA" sec={s} />
        <g opacity={ramp(c.abs, wf(202, "headquarters") - 0.6)} stroke={INK} strokeWidth={5}>
          <rect x={900} y={520} width={180} height={64} fill="#c8a060" />
          <text x={990} y={565} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">NISSAN</text>
        </g>
      </g>
      {/* quay */}
      <rect x={-40} y={840} width={2000} height={320} fill="#9a8a72" stroke={INK} strokeWidth={5} />
      {/* movers carry the last crates; Ayukawa directs */}
      {[0, 1].map((i) => {
        const sc = 0.66;
        const x = lerp(300 + i * 260, 560 + i * 260, (s * 0.2) % 1);
        return (
          <g key={i}>
            <Fig x={x} y={960} scale={sc} {...LABORER} holdR="none" rightArm={60} leftArm={60} walk={s * 4 + i * 2} />
            <rect x={x - 150 * sc} y={960 - 215 * sc} width={300 * sc} height={110 * sc} rx={6} fill="#c8a060" stroke={INK} strokeWidth={4} />
          </g>
        );
      })}
      <Fig x={180} y={990} scale={0.8} outfit="suit" coat="#4a4a52" trim={P.crimson} hat="fedora" hatColor="#3a3a40" hair="parted" beard="moustache" rightArm={osc(s, 1.4, 85, 115)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b203 (tail): the boom — one of Asia's most industrialized regions
const boom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={1035} text="ONE OF ASIA'S MOST INDUSTRIALIZED REGIONS · OUTSIDE JAPAN" o={ramp(c.abs, wf(203, "most") - 0.3)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8b878" />
      <circle cx={1500} cy={260} r={120} fill="#f7d070" opacity={0.7} />
      {[[300, 520], [480, 600], [1180, 560], [1700, 640]].map(([x, h], i) => <Chimney key={i} x={x} y={860} h={h} sec={s + i * 0.7} />)}
      {/* the blast furnace */}
      <g stroke={INK} strokeWidth={6}>
        <path d="M 640 860 L 680 420 L 960 420 L 1000 860 Z" fill="#5a5a62" />
        <rect x={700} y={360} width={240} height={60} fill="#3d4349" />
        <path d="M 940 700 Q 1040 700 1060 790" fill="none" stroke="#f08a2a" strokeWidth={26} />
        <ellipse cx={1080} cy={830} rx={90} ry={30} fill="#f4a63a" />
      </g>
      <circle cx={1080} cy={820} r={40 + Math.sin(s * 6) * 6} fill="#ffd877" opacity={0.6} />
      <rect x={-40} y={860} width={2000} height={300} fill="#6a5040" stroke={INK} strokeWidth={5} />
      <Fig x={1300} y={960} scale={0.72} {...LABORER} holdR="shovel" rightArm={osc(s, 1.2, 40, 110)} lean={osc(s, 1.2, 4, 18)} facing={-1} />
      <Fig x={420} y={980} scale={0.74} outfit="suit" coat="#3a3a40" trim="#2a55b8" hair="parted" glasses holdR="clipboard" rightArm={osc(s, 2, 80, 100)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b205: two pillars the travel brochures left out
const brochure = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, wf(205, "pillars") - 0.2, 1);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="NOT IN THE TRAVEL BROCHURES" o={ramp(c.abs, wf(205, "brochures") - 0.4)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      {/* the bright brochure */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={120} y={240} width={500} height={600} rx={10} fill="#f2c41f" />
        <circle cx={370} cy={460} r={120} fill="#e8643a" strokeWidth={0} />
        <rect x={150} y={700} width={440} height={110} fill="#1f3a6a" />
      </g>
      <text x={370} y={770} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#fbfaf6">VISIT MANCHUKUO</text>
      <text x={370} y={330} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={46} fill={INK}>満洲国</text>
      {/* behind a curtain: the two dark pillars */}
      {[["FORCED", "LABOR"], ["OPIUM", "MONOPOLY"]].map(([a, b], i) => {
        const x = 860 + i * 380;
        return (
          <g key={a} opacity={open}>
            <rect x={x} y={260} width={220} height={620} fill="#3a3238" stroke={INK} strokeWidth={6} />
            <rect x={x - 20} y={240} width={260} height={40} fill="#2a2228" stroke={INK} strokeWidth={5} />
            <rect x={x - 20} y={860} width={260} height={40} fill="#2a2228" stroke={INK} strokeWidth={5} />
            <text x={x + 110} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>{a}</text>
            <text x={x + 110} y={585} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>{b}</text>
          </g>
        );
      })}
      <g transform={`translate(${open * 760} 0)`}>
        <rect x={760} y={200} width={760} height={700} fill="#a8323a" stroke={INK} strokeWidth={6} />
        {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={820 + i * 120} y1={210} x2={820 + i * 120} y2={890} stroke="#7a2228" strokeWidth={10} />)}
      </g>
      <Fig x={720} y={990} scale={0.76} outfit="suit" coat="#e8e4d8" trim={P.crimson} hat="fedora" hatColor="#5a5048" hair="western" hairColor="#8a5a32" rightArm={osc(s, 1.6, 110, 135)} facing={-1} mood={open > 0.5 ? "surprised" : "happy"} look={open > 0.5 ? 1 : -1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b206: forced and coerced labour (deaths told, not shown)
const labor = (c: Ctx) => {
  const s = c.sec;
  const cold = ramp(c.abs, wf(206, "cold") - 0.3, 1);
  const bottom = c.abs >= wf(206, "tens") - 0.2 ? "TENS OF THOUSANDS DIED · EXHAUSTION, COLD, MINE COLLAPSES" : c.abs >= wf(206, "coal") - 0.2 ? "DIG COAL · POUR CONCRETE · LAY RAIL" : "HARSH QUOTAS";
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={960} y={150} text="MILLIONS OF WORKERS · MANY RECRUITED BY FORCE" o={ramp(c.abs, wf(206, "millions") - 0.3)} size={28} />
      <Tag x={960} y={1035} text={bottom} o={ramp(c.abs, wf(206, "quotas") - 0.3)} size={bottom.length > 40 ? 24 : 28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={cold > 0 ? "#9aa4b0" : "#b8a890"} />
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8a890" opacity={1 - cold} />
      {/* the mine mouth: timber frame over a black tunnel */}
      <path d="M -40 860 L -40 300 Q 300 180 640 320 L 700 860 Z" fill="#6a5a4a" stroke={INK} strokeWidth={6} />
      <path d="M 180 860 L 180 520 Q 330 430 480 520 L 480 860 Z" fill="#1d1712" />
      <g stroke={INK} strokeWidth={6} fill="#9a6a3a">
        <rect x={160} y={500} width={30} height={360} />
        <rect x={470} y={500} width={30} height={360} />
        <rect x={150} y={480} width={360} height={36} />
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#5a4a3e" stroke={INK} strokeWidth={5} />
      <Rails y={900} x0={-40} x1={1960} />
      {/* a coal cart pushed out of the mine */}
      <g transform={`translate(${lerp(300, 900, (s * 0.12) % 1)} 0)`} stroke={INK} strokeWidth={5}>
        <path d="M -90 780 L 90 780 L 70 870 L -70 870 Z" fill="#5a5a62" />
        <path d="M -80 780 Q -40 740 0 760 Q 40 735 80 780 Z" fill="#1d1712" />
        <circle cx={-45} cy={880} r={20} fill="#3d4349" /><circle cx={45} cy={880} r={20} fill="#3d4349" />
      </g>
      <Fig x={lerp(200, 800, (s * 0.12) % 1)} y={960} scale={0.66} {...LABORER} holdR="none" rightArm={80} leftArm={80} lean={22} walk={s * 3} />
      <Fig x={1040} y={960} scale={0.68} {...LABORER} holdR="pickaxe" rightArm={osc(s, 1.1, 30, 150)} lean={osc(s, 1.1, 0, 20)} facing={-1} />
      <Fig x={1260} y={960} scale={0.66} {...LABORER} coat="#6a6a5a" holdR="shovel" rightArm={osc(s, 1.3, 40, 110, 1)} lean={osc(s, 1.3, 4, 18, 1)} />
      <Fig x={1600} y={980} scale={0.76} {...OFFICER("#2a2a3a")} holdR="clipboard" rightArm={osc(s, 2, 80, 100)} facing={-1} mood="angry" />
      {/* the cold: snow */}
      {cold > 0 && Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 397) % 1960} cy={((i * 131 + s * 90) % 1000)} r={5} fill="#fbfdff" opacity={0.8 * cold} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b206 (end) – b207: the state-run opium monopoly
const opium = (c: Ctx) => {
  const s = c.sec;
  const bottom = c.abs >= wf(207, "biggest") - 0.4 ? "ONE OF THE REGIME'S BIGGEST SOURCES OF REVENUE" : "THE PRETEXT: 'GRADUAL SUPPRESSION'";
  const coins = Math.max(0, Math.min(9, Math.floor((c.abs - wf(207, "licensed")) * 1.2)));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="A STATE-RUN OPIUM MONOPOLY" o={ramp(c.abs, c.from + 0.2)} size={32} />
      <Tag x={960} y={1035} text={bottom} o={ramp(c.abs, wf(207, "gradual") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#4a3a3a" />
      {/* the licensed den: shuttered shopfront with a lantern and an official licence */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={140} y={260} width={720} height={600} fill="#6a4a3a" />
        <path d="M 100 270 L 500 190 L 900 270 Z" fill="#2f5a4a" />
        <rect x={240} y={420} width={520} height={440} fill="#2a1d18" />
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={280 + i * 110} y1={420} x2={280 + i * 110} y2={860} stroke="#5a3a2a" strokeWidth={10} />)}
        <ellipse cx={180} cy={400} rx={40} ry={56} fill="#e8463a" />
      </g>
      <circle cx={180} cy={400} r={90 + Math.sin(s * 3) * 6} fill="url(#mkGlow)" opacity={0.6} />
      <g opacity={ramp(c.abs, wf(207, "licensed") - 0.2)} transform={`translate(500 340) scale(${0.85 + 0.15 * popIn(c.abs, wf(207, "licensed") - 0.2)})`}>
        <rect x={-150} y={-44} width={300} height={88} rx={8} fill="#fbfaf6" stroke={P.crimson} strokeWidth={6} />
        <text x={0} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson}>LICENSED</text>
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#3a2a2a" stroke={INK} strokeWidth={5} />
      {/* the government office: an official stamps licences, a clerk counts the money */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1060} y={700} width={720} height={40} rx={6} fill="#7a4a26" />
        <rect x={1080} y={740} width={30} height={140} fill="#4a2c16" />
        <rect x={1730} y={740} width={30} height={140} fill="#4a2c16" />
        {[0, 1, 2].map((i) => <rect key={i} x={1130 + i * 10} y={680 - i * 12} width={150} height={12} fill="#f1ead8" strokeWidth={3} />)}
      </g>
      {Array.from({ length: coins }, (_, i) => <ellipse key={i} cx={1620} cy={690 - i * 14} rx={50} ry={12} fill={P.gold} stroke={INK} strokeWidth={3} />)}
      <text x={1620} y={520} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={64} fill={P.goldLight} opacity={coins > 0 ? 1 : 0}>¥</text>
      <Fig x={1240} y={900} scale={0.74} outfit="gown" coat="#4a5a7a" trim="#e9dcc0" hat="skullcap" hair="queue" pose="sit" holdR="seal" rightArm={osc(s, 0.8, 50, 110)} mood="calm" />
      <Fig x={1500} y={900} scale={0.72} outfit="suit" coat="#33313a" trim={P.crimson} hair="parted" glasses pose="sit" holdR="brush" rightArm={osc(s, 0.6, 60, 85)} facing={1} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b208: 1936 — a demographic nightmare
const nightmare = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(208, "demographic") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1936 · KWANTUNG ARMY HQ" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="A DEMOGRAPHIC NIGHTMARE" o={k} size={32} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b0a0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      {/* wall chart: who lives in Manchukuo — one tall bar, one sliver */}
      <rect x={760} y={180} width={640} height={560} rx={10} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
      <text x={1080} y={236} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>WHO LIVES IN MANCHUKUO?</text>
      <rect x={880} y={700 - 400 * k} width={160} height={400 * k} fill="#4a7ab8" stroke={INK} strokeWidth={4} />
      <rect x={1150} y={700 - 18 * k} width={160} height={18 * k} fill={P.crimson} stroke={INK} strokeWidth={4} />
      <text x={960} y={725} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>CHINESE</text>
      <text x={1230} y={725} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>JAPANESE</text>
      <Fig x={420} y={980} scale={0.82} {...OFFICER()} holdR="none" rightArm={osc(s, 1.8, 120, 140)} mood="worried" look={1} />
      <Fig x={640} y={980} scale={0.8} {...look("itagaki")} holdR="none" rightArm={30} lean={osc(s, 2.4, 0, 10)} nod={osc(s, 2.4, 0, 10)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b210: outnumbered on a sea of people
const sea = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[760, 600]} over={<>
      <Tag x={760} y={150} text="IF WAR CAME WITH THE SOVIET UNION…" o={ramp(c.abs, wf(210, "war") - 0.3)} size={30} />
      <Tag x={760} y={1035} text="JAPANESE SOLDIERS · OUTNUMBERED" o={ramp(c.abs, wf(210, "outnumbered") - 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8c0" />
      {/* the crowd: rows of heads stretching to the horizon */}
      {Array.from({ length: 9 }, (_, row) => {
        const y = 300 + row * 75;
        const r = 14 + row * 4;
        return Array.from({ length: Math.ceil(2000 / (r * 2.6)) }, (_, i) => {
          const x = -20 + i * r * 2.6 + (row % 2) * r * 1.3;
          if (Math.abs(x - 760) < 260 && row > 3) return null;
          return <g key={`${row}-${i}`}><rect x={x - r * 0.9} y={y + r * 0.6 + Math.sin(s * 2 + i + row) * 3} width={r * 1.8} height={r * 1.4} rx={r * 0.6} fill={["#4f6a8a", "#7a6a4a", "#6a7a5a", "#8a5a4a"][(i + row) % 4]} stroke={INK} strokeWidth={2} /><circle cx={x} cy={y + Math.sin(s * 2 + i + row) * 3} r={r} fill="#fbfaf6" stroke={INK} strokeWidth={2.5} /></g>;
        });
      })}
      {/* the small island of soldiers */}
      <ellipse cx={760} cy={920} rx={260} ry={60} fill="#a8946a" stroke={INK} strokeWidth={5} />
      {[620, 760, 900].map((x, i) => <Fig key={x} x={x} y={920} scale={0.62} outfit="uniform" coat={KHAKI} trim={P.crimson} hat="fieldcap" hatColor={KHAKI} holdR="rifle" rightArm={osc(s, 2, 20, 40, i)} facing={i === 0 ? -1 : 1} look={i === 1 ? osc(s, 2, -1, 1) : 0} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b211–b212: export engineers and generals… then a peasantry
const exportShip = (c: Ctx) => {
  const s = c.sec;
  const peas = c.abs >= wf(212, "export") - 0.3;
  const kp = ramp(c.abs, wf(212, "export") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TOKYO" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text={peas ? "…EXPORT AN ENTIRE PEASANTRY" : "NOT ENOUGH: ENGINEERS AND GENERALS"} o={ramp(c.abs, wf(211, "enough") - 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={560} width={2000} height={300} fill="#3f7ab0" />
      <Ship x={1120} y={760} s={0.7} name="FOR MANCHUKUO" sec={s} />
      {/* gangplank */}
      <path d="M 560 860 L 840 650" stroke="#7a5a3a" strokeWidth={22} />
      <rect x={-40} y={840} width={2000} height={320} fill="#9a8a72" stroke={INK} strokeWidth={5} />
      {/* first the engineers and a general, then whole farm families */}
      <g opacity={1 - kp}>
        <Fig x={lerp(280, 600, (s * 0.2) % 1)} y={960} scale={0.7} {...ENGINEER("#3a3a40")} holdR="clipboard" rightArm={90} walk={s * 4} />
        <Fig x={lerp(60, 380, (s * 0.2) % 1)} y={960} scale={0.72} {...OFFICER()} holdR="gunto" rightArm={20} walk={s * 4 + 1} />
      </g>
      <g opacity={kp}>
        {[0, 1, 2, 3].map((i) => {
          const x = lerp(-140 + i * 190, 300 + i * 190, Math.min(1, (c.abs - wf(212, "export")) / 4));
          const l = i % 2 ? { ...SETTLER_W, holdR: "suitcase" as const } : { ...SETTLER, holdR: "hoe" as const };
          return <Fig key={i} x={x} y={960 + (i % 2) * 20} scale={0.66} {...l} rightArm={20} walk={s * 4 + i} mood="happy" />;
        })}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b213: Tokyo, August 1936 — after the failed coup, the cabinet bends
const cabinet = (c: Ctx) => {
  const s = c.sec;
  const unroll = ramp(c.abs, wf(213, "unveiled") - 0.3, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TOKYO · AUGUST 1936" o={ramp(c.abs, c.from + 0.6)} />
      <Tag x={960} y={150} text="MONTHS AFTER A FAILED MILITARY COUP" o={ramp(c.abs, wf(213, "failed") - 0.3)} size={30} />
      <Tag x={960} y={1035} text="ONE OF THE CENTURY'S MOST AMBITIOUS SOCIAL-ENGINEERING SCHEMES" o={ramp(c.abs, wf(213, "social") - 0.6)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#a8a090" />
      <rect x={-40} y={860} width={2000} height={300} fill="#6a4a32" stroke={INK} strokeWidth={5} />
      {/* the long cabinet table */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={260} y={720} width={1400} height={44} rx={8} fill="#5a3a22" />
        <rect x={300} y={764} width={30} height={130} fill="#3a2416" />
        <rect x={1590} y={764} width={30} height={130} fill="#3a2416" />
      </g>
      {/* the plan unrolls across the wall */}
      <g opacity={unroll}>
        <rect x={960 - 380 * unroll} y={240} width={760 * unroll} height={300} fill="#f1ead8" stroke={INK} strokeWidth={6} />
        {unroll > 0.9 && <>
          <text x={960} y={330} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>TWENTY-YEAR PLAN</text>
          <text x={960} y={400} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson}>MIGRATION TO MANCHURIA</text>
          <text x={960} y={470} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={44} fill={INK}>満洲移民</text>
        </>}
      </g>
      {[420, 640].map((x, i) => <Fig key={x} x={x} y={900} scale={0.7} {...MINISTER(["#2a2a30", "#3a3a40"][i])} pose="sit" holdR={i === 0 ? "brush" : "none"} rightArm={i === 0 ? osc(s, 0.7, 60, 85) : 30} nod={10} />)}
      <Fig x={1300} y={900} scale={0.7} {...MINISTER("#34323a")} pose="sit" rightArm={osc(s, 2.2, 20, 40)} nod={osc(s, 2.2, 0, 12)} facing={-1} />
      {/* the army officers stand over them */}
      <Fig x={1520} y={980} scale={0.84} {...OFFICER()} holdR="none" rightArm={osc(s, 1.6, 100, 120)} facing={-1} lean={10} />
      <Fig x={1760} y={980} scale={0.8} {...OFFICER()} holdR="gunto" rightArm={10} leftArm={30} facing={-1} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b215: 1937–1956 — one million households, about five million people
const families = (c: Ctx) => {
  const s = c.sec;
  const top = c.abs >= wf(215, "five") - 0.3 ? "≈ 5 MILLION MEN, WOMEN AND CHILDREN" : "1,000,000 POOR FARMING FAMILIES";
  const plains = ramp(c.abs, wf(215, "northern") - 0.4, 1);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="THE PLAN · 1937 → 1956" o={ramp(c.abs, wf(215, "1937") - 0.3)} />
      <Tag x={760} y={180} text={top} o={ramp(c.abs, wf(215, "one") - 0.3)} size={30} />
      <Tag x={760} y={1035} text="→ THE NORTHERN PLAINS OF MANCHURIA" o={plains} size={30} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      {/* left: crowded terraced rice paddies at home; right: the wide plain across the sea */}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -40 ${420 + i * 90} Q 200 ${400 + i * 90} ${560 - i * 40} ${440 + i * 90} L ${560 - i * 40} ${500 + i * 90} L -40 ${500 + i * 90} Z`} fill={["#6aa84a", "#5a9a42", "#78b452", "#5a9a42", "#6aa84a"][i]} stroke={INK} strokeWidth={4} />)}
      <rect x={560} y={560} width={700} height={300} fill="#3f7ab0" />
      <path d="M 1260 560 L 1960 520 L 1960 860 L 1260 860 Z" fill="#e2c460" stroke={INK} strokeWidth={4} />
      <g opacity={plains}>
        {Array.from({ length: 8 }, (_, i) => <line key={i} x1={1300 + i * 80} y1={600 + (i % 2) * 30} x2={1300 + i * 80} y2={860} stroke="#c8a040" strokeWidth={6} />)}
      </g>
      <Ship x={lerp(800, 1050, ramp(c.abs, wf(215, "transplant") - 0.4, 3))} y={780} s={0.42} sec={s} />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      {/* a family walks to the harbour with their bundles */}
      {[
        { l: { ...SETTLER, holdR: "hoe" as const }, sc: 0.74, dx: 0 },
        { l: { ...SETTLER_W, holdR: "suitcase" as const }, sc: 0.7, dx: -200 },
        { l: { ...look("youth"), outfit: "peasant" as const, hat: "none" as const, hair: "parted" as const, holdR: "none" as const }, sc: 0.5, dx: -370 },
        { l: { outfit: "peasant" as const, coat: "#6a5a4a", trim: "#3a2a1c", hair: "parted" as const, hairColor: "#d8d0c0", beard: "moustache" as const, beardColor: "#d8d0c0", holdR: "cane" as const, mood: "calm" as const }, sc: 0.68, dx: -540 },
      ].map(({ l, sc, dx }, i) => (
        <Fig key={i} x={lerp(560, 1060, Math.min(1, s / 12)) + dx} y={970 + (i % 2) * 14} scale={sc} {...l} rightArm={i === 2 ? 60 : 20} walk={s < 12 ? s * 4 + i : undefined} mood="happy" />
      ))}
    </Stage>
  );
};

export const p12: Shot[] = [
  { b: 201, kind: "draw", note: "Kishi Nobusuke at his desk writes out the plan; a wall chart FIVE-YEAR PLAN with climbing bars; KISHI NOBUSUKE; host introduces him", draw: kishiDesk },
  { b: 202, kind: "draw", note: "A quay: movers carry crates as Ayukawa directs; a ship TO MANCHURIA with the NISSAN head office aboard sails off; A STATE-PLANNED HEAVY-INDUSTRY JUGGERNAUT", draw: nissan },
  {
    b: 203,
    kind: "terrain",
    note: "Map: ANSHAN · STEEL, SUPUNG DAM · YALU, FUSHUN · COAL, + SYNTHETIC FUEL PLANTS",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.6, lat: 40.8, dist: 2000, pitch: 76 },
      { at: 1, lon: 122.0, lat: 41.0, dist: 1900, pitch: 78 },
    ],
    host: "r",
    mood: "happy",
    layers: [
      { city: [122.99, 41.11], text: "ANSHAN · STEEL", t: wf(203, "Anshan") - 0.2 },
      { city: [124.95, 40.45], text: "SUPUNG DAM · YALU", t: wf(203, "Supung") - 0.2 },
      { city: [123.95, 41.88], text: "FUSHUN · COAL", t: wf(203, "Fushun") - 0.2 },
      { label: [118.8, 40.3], text: "+ SYNTHETIC FUEL PLANTS", size: 34, t: wf(203, "synthetic") - 0.2 },
    ],
  },
  { b: 203, at: wf(203, "turning") - 0.3, kind: "draw", note: "Smokestacks and a blast furnace pour molten iron; a worker shovels, an engineer checks his clipboard; ONE OF ASIA'S MOST INDUSTRIALIZED REGIONS", draw: boom },
  { b: 204, kind: "close", note: "Host: how was the boom paid for, and who did the work?", heading: "WHO PAID — AND WHO DID THE WORK?", mood: "grumpy" },
  { b: 205, kind: "draw", note: "A bright VISIT MANCHUKUO brochure; a red curtain slides away from two dark pillars, FORCED LABOR and OPIUM MONOPOLY; the tourist turns, surprised; host explains", draw: brochure },
  { b: 206, kind: "draw", note: "A mine mouth: labourers push a coal cart, swing pickaxes and shovel while an overseer with a clipboard watches; snow begins; MILLIONS OF WORKERS · TENS OF THOUSANDS DIED (told, not shown)", draw: labor },
  { b: 206, at: wf(206, "buried") - 0.3, kind: "card", note: "Host card: the dead were buried in mass pits the locals called 'ten-thousand-man graves'", title: "BURIED IN MASS PITS", host: "r", mood: "grumpy", body: { quote: "'Ten-thousand-man graves'", who: "wanrenkeng · what local people called them" } },
  { b: 206, at: wf(206, "Second") - 0.2, kind: "draw", note: "A shuttered den under a red lantern gets a LICENSED plate; in the office an official stamps licences and a clerk records the takings as the yen pile rises; 'GRADUAL SUPPRESSION' → ONE OF THE BIGGEST SOURCES OF REVENUE", draw: opium },
  { b: 208, kind: "draw", note: "1936, Kwantung Army HQ: two officers stare at a wall chart — one tall CHINESE bar, one sliver JAPANESE; A DEMOGRAPHIC NIGHTMARE; host explains", draw: nightmare },
  { b: 209, kind: "card", note: "Host card: Manchukuo held more than 35 million people, almost all Chinese", title: "MANCHUKUO", host: "r", mood: "surprised", body: { num: "35,000,000+", caption: "people — almost all of them Chinese" } },
  { b: 210, kind: "draw", note: "Three nervous Japanese soldiers on a small island in a sea of heads stretching to the horizon; IF WAR CAME WITH THE SOVIET UNION… OUTNUMBERED; host explains", draw: sea },
  { b: 211, kind: "draw", note: "Tokyo quay: an engineer and a general walk up to a ship FOR MANCHUKUO, then whole farm families take their place; …EXPORT AN ENTIRE PEASANTRY; host explains", draw: exportShip },
  { b: 213, kind: "draw", note: "Tokyo, August 1936: ministers at the cabinet table nod and sign while army officers stand over them; a scroll unrolls: TWENTY-YEAR PLAN · MIGRATION TO MANCHURIA", draw: cabinet },
  { b: 214, kind: "card", note: "Host card: the Twenty-Year Plan for the Migration of One Million Households", title: "AUGUST 1936", host: "r", mood: "smug", body: { quote: "The Twenty-Year Plan for the Migration of One Million Households", who: "Japanese government" } },
  { b: 215, kind: "draw", note: "A farm family with a hoe, a suitcase, a boy and a grandfather walks from crowded terraced paddies to the harbour; a ship crosses to a wide golden plain; 1,000,000 FAMILIES → ≈ 5 MILLION PEOPLE → THE NORTHERN PLAINS; host explains", draw: families },
];
