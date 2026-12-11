// Part 10 (22:30–25:00): b169 → b185 — Puyi believes the dynasty is back; the 1932 secret letter; he can't choose his own
// visitors; chapter 4: Xinjing — the showroom (visitors, the plan, Datong Plaza, buried services, half a million people,
// the Kōa style "wearing heritage like a hat"), and the Asia Express. Host in about 45%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import { AsiaExpress, Chip, Cloud, Fig, INK, Ministry, Narrator, Rails, Stage, Tag, Tree, lerp, look, osc, popIn, ramp, wf } from "../draw";

const KANGDE = { ...look("puyiKangde"), holdR: "none" as const };
const VISITOR = (c: string, hat = true) => ({ outfit: "suit" as const, coat: c, trim: P.crimson, hair: "western" as const, hairColor: "#8a5a32", hat: hat ? ("fedora" as const) : ("none" as const), hatColor: "#5a5048", mood: "happy" as const });
const ARCHITECT = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#2a55b8", hair: "parted" as const, glasses: true, mood: "happy" as const });
const CITIZEN = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "parted" as const, mood: "happy" as const });

const Sky: React.FC = () => <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />;

// ---------------------------------------------------------------- b169: he believed the dynasty had returned
const believed = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1.08} focus={[960, 560]}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c23a2e" />
      <rect x={-40} y={860} width={2000} height={300} fill="#d8b46a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <path d="M 810 860 L 810 500 Q 810 450 860 450 L 1060 450 Q 1110 450 1110 500 L 1110 860 Z" fill="#d8a32a" />
        <rect x={780} y={720} width={360} height={44} rx={8} fill="#e8b83a" />
      </g>
      <Bean x={960} y={760} scale={0.8} {...KANGDE} pose="sit" rightArm={osc(s, 1.6, 120, 150)} mood="happy" />
      {/* a dream bubble: the Qing dragon flag, the dynasty restored */}
      <g opacity={ramp(c.abs, c.from + 0.3)} stroke={INK} strokeWidth={5}>
        <circle cx={1180} cy={380} r={16} fill="#fbfaf6" />
        <circle cx={1230} cy={320} r={24} fill="#fbfaf6" />
        <ellipse cx={1440} cy={220} rx={250} ry={150} fill="#fbfaf6" />
        <path d="M 1310 140 L 1570 210 L 1310 290 Z" fill={P.gold} />
        <path d="M 1340 240 Q 1380 190 1420 220 Q 1460 250 1500 210" fill="none" stroke="#2a55b8" strokeWidth={9} />
        <text x={1440} y={355} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} stroke="none">THE QING IS BACK?</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b170: the 1932 secret letter
const secretLetter = (c: Ctx) => {
  const items: [string, number][] = [
    ["NATIONAL DEFENSE", wf(170, "defense")],
    ["RAILWAYS", wf(170, "railways")],
    ["PORTS + WATERWAYS", wf(170, "ports")],
    ["APPOINTING OFFICIALS", wf(170, "appointment")],
  ];
  const toKA = ramp(c.abs, wf(170, "commander") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="grumpy" />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3040" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={180} y={140} width={760} height={820} rx={8} fill="#fbf6e6" />
        <text x={560} y={220} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK} stroke="none">SECRET LETTER · 1932</text>
        <text x={560} y={270} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill="#6b5536" stroke="none">PUYI → THE KWANTUNG ARMY</text>
      </g>
      {items.map(([t, at], i) => {
        const k = popIn(c.abs, at);
        const on = ramp(c.abs, at, 0.3);
        return (
          <g key={t} transform={`translate(250 ${360 + i * 140})`}>
            <rect x={0} y={-40} width={56} height={56} rx={8} fill="#fbfaf6" stroke={INK} strokeWidth={5} />
            {k > 0 && <path d="M 10 -14 L 26 4 L 52 -34" fill="none" stroke={P.crimson} strokeWidth={9} strokeLinecap="round" transform={`translate(28 -12) scale(${k}) translate(-28 12)`} />}
            <text x={80} y={4} fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK} opacity={0.3 + 0.7 * on}>{t}</text>
          </g>
        );
      })}
      <g opacity={toKA}>
        <path d="M 960 560 L 1180 560 L 1180 520 L 1260 590 L 1180 660 L 1180 620 L 960 620 Z" fill={P.crimson} stroke={INK} strokeWidth={5} />
        <Bean x={1420} y={820} scale={0.9} {...look("ishiwara")} hat="peaked" hatColor="#8f8150" hatBand={P.crimson} beard="moustache" holdR="papers" rightArm={110} mood="smug" />
        <rect x={1190} y={880} width={440} height={56} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
        <text x={1410} y={918} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>KWANTUNG ARMY COMMANDER</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b172: outside the palace wall — a city to astonish the world
const outsideWall = (c: Ctx) => {
  const s = c.sec;
  const grow = ramp(c.abs, c.from + 0.5, 6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<Tag x={960} y={150} text="A CITY DESIGNED TO ASTONISH THE WORLD" o={ramp(c.abs, wf(172, "astonish") - 0.6)} size={30} />}>
      <Sky />
      <Cloud x={300} y={170} s={1} />
      <g transform={`translate(0 600) scale(1 ${0.3 + grow * 0.7}) translate(0 -600)`}>
        <Ministry x={600} y={600} s={0.55} />
        <Ministry x={1360} y={600} s={0.5} wall="#e8d8b8" roof="#3a6a8a" />
      </g>
      {[[300, 260], [1000, 220], [1680, 280]].map(([x, top], i) => (
        <g key={i} stroke={INK} strokeWidth={6}>
          <line x1={x} y1={600} x2={x} y2={top} stroke="#e8a83a" strokeWidth={12} />
          <line x1={x - 100} y1={top + 10} x2={x + 140} y2={top + 10} stroke="#e8a83a" strokeWidth={10} />
          <line x1={x + 80 + Math.sin(s + i) * 40} y1={top + 12} x2={x + 80 + Math.sin(s + i) * 40} y2={top + 140} strokeWidth={3} />
        </g>
      ))}
      {/* the palace wall in front; Puyi peers over it */}
      <rect x={-40} y={600} width={2000} height={560} fill="#c23a2e" stroke={INK} strokeWidth={6} />
      <path d="M -60 610 Q 960 560 1980 610 L 1980 580 Q 960 530 -60 580 Z" fill={P.gold} stroke={INK} strokeWidth={5} />
      <Bean x={960} y={900} scale={0.8} {...KANGDE} rightArm={150} leftArm={150} mood="surprised" />
      <rect x={-40} y={700} width={2000} height={460} fill="#c23a2e" stroke={INK} strokeWidth={0} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b173: foreign visitors marvel — forget the cliché
const visitors = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="XINJING · THE 1930s" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="NOT THE CLICHÉ OF A BLEAK OCCUPATION" o={ramp(c.abs, wf(173, "cliché") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky />
      <Ministry x={960} y={700} s={0.7} />
      {[200, 1720].map((x) => <Tree key={x} x={x} y={700} s={1} />)}
      <rect x={-40} y={700} width={2000} height={460} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={960} scale={0.76} {...VISITOR("#e8e4d8")} holdR="clipboard" rightArm={110} lean={6} mood="happy" />
      <Fig x={680} y={970} scale={0.74} {...VISITOR("#5a5048")} hat="none" rightArm={osc(s, 1.6, 130, 160)} mood="surprised" look={1} />
      <Fig x={1240} y={960} scale={0.76} {...VISITOR("#3a3a40")} rightArm={95} facing={-1} mood="happy" />
      {/* the camera one of them is using */}
      <g stroke={INK} strokeWidth={4}>
        <rect x={1100} y={700} width={70} height={50} rx={6} fill="#2a2a2e" />
        <circle cx={1135} cy={725} r={14} fill="#8a9096" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b174–b175: Changchun becomes Xinjing — a blank canvas
const blankCanvas = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from + 0.2, Math.max(3.5, wf(175, "Xinjing") + 2 - c.from));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="CHANGCHUN → XINJING · 'NEW CAPITAL'" o={ramp(c.abs, wf(175, "Xinjing"))} size={30} />
      <Tag x={760} y={1035} text="A BLANK CANVAS THEY COULD NEVER HAVE AT HOME" o={ramp(c.abs, wf(175, "blank") - 0.3)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#1f4f8f" />
      {Array.from({ length: 34 }, (_, i) => <line key={i} x1={i * 60} y1={-40} x2={i * 60} y2={1120} stroke="#4a7ab8" strokeWidth={1.5} />)}
      {Array.from({ length: 20 }, (_, i) => <line key={`h${i}`} x1={-40} y1={i * 60} x2={1960} y2={i * 60} stroke="#4a7ab8" strokeWidth={1.5} />)}
      {/* the plan draws itself: a big circle, radial avenues, a grid */}
      <g stroke="#fbfaf6" fill="none" strokeLinecap="round">
        <circle cx={760} cy={560} r={120 * k} strokeWidth={8} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={760 + Math.cos(a) * 120} y1={560 + Math.sin(a) * 120} x2={760 + Math.cos(a) * (120 + 340 * k)} y2={560 + Math.sin(a) * (120 + 340 * k)} strokeWidth={6} />;
        })}
        {Array.from({ length: 6 }, (_, i) => <line key={`g${i}`} x1={300} y1={260 + i * 110} x2={300 + 920 * k} y2={260 + i * 110} strokeWidth={2} strokeDasharray="10 8" opacity={0.6} />)}
      </g>
      <g stroke={INK} strokeWidth={5}>
        <rect x={1300} y={700} width={460} height={30} rx={6} fill="#8a5a2b" />
        <rect x={1320} y={730} width={20} height={200} fill="#6a4020" />
        <rect x={1720} y={730} width={20} height={200} fill="#6a4020" />
      </g>
      <Fig x={1420} y={960} scale={0.8} {...ARCHITECT("#5a5048")} holdR="brush" rightArm={osc(s, 0.8, 60, 90)} lean={14} />
      <Fig x={1680} y={960} scale={0.78} {...ARCHITECT("#3a3a40")} holdR="papers" rightArm={osc(s, 1.6, 100, 130)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b177: radial boulevards and Datong Plaza (from above)
const plaza = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.1} z1={1} focus={[960, 540]} over={<>
      <Tag x={960} y={150} text="BOULEVARDS WIDER THAN ANY IN TOKYO" o={ramp(c.abs, wf(177, "wider") - 0.3)} size={28} />
      <Tag x={960} y={1035} text="DATONG PLAZA" o={ramp(c.abs, wf(177, "Datong"))} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#8fbf6a" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <line key={i} x1={960} y1={540} x2={960 + Math.cos(a) * 1400} y2={540 + Math.sin(a) * 1400} stroke="#c8c0b0" strokeWidth={110} />;
      })}
      <circle cx={960} cy={540} r={260} fill="#c8c0b0" stroke={INK} strokeWidth={6} />
      <circle cx={960} cy={540} r={150} fill="#6fa84a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI) / 5;
        return <circle key={i} cx={960 + Math.cos(a) * 110} cy={540 + Math.sin(a) * 110} r={22} fill="#3f8a46" stroke={INK} strokeWidth={3} />;
      })}
      {/* cars circle the plaza */}
      {[0, 1, 2, 3].map((i) => {
        const a = s * 0.6 + i * (Math.PI / 2);
        return <rect key={i} x={960 + Math.cos(a) * 205 - 20} y={540 + Math.sin(a) * 205 - 12} width={40} height={24} rx={6} fill={["#d1262c", "#2a55b8", "#f2c41f", "#1d1d22"][i]} stroke={INK} strokeWidth={3} transform={`rotate(${(a * 180) / Math.PI + 90} ${960 + Math.cos(a) * 205} ${540 + Math.sin(a) * 205})`} />;
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i * Math.PI) / 8 + Math.PI / 8;
        return <circle key={`t${i}`} cx={960 + Math.cos(a) * 420} cy={540 + Math.sin(a) * 420} r={30} fill="#3f8a46" stroke={INK} strokeWidth={3} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b178–b179: what's under the street — power, sewers, water; parks above
const underStreet = (c: Ctx) => {
  const layers: [string, number, number, string][] = [
    ["POWER LINES · UNDERGROUND", wf(178, "power"), 700, "#f2c41f"],
    ["MODERN SEWERS", wf(179, "sewers"), 810, "#7a6a5a"],
    ["PIPED CLEAN WATER", wf(179, "piped"), 920, "#4aa0e8"],
  ];
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={1450} y={150} text="VAST PUBLIC PARKS" o={ramp(c.abs, wf(179, "parks"))} size={28} />}>
      <Sky />
      <Tree x={1300} y={600} s={1.1} />
      <Tree x={1520} y={600} s={1.2} c="#3f8a46" />
      <Tree x={1740} y={600} s={1.0} />
      <rect x={-40} y={560} width={2000} height={60} fill="#c8c0b0" stroke={INK} strokeWidth={5} />
      <rect x={-40} y={620} width={2000} height={540} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {layers.map(([t, at, y, col]) => {
        const k = ramp(c.abs, at - 0.2, 0.8);
        return (
          <g key={t}>
            <rect x={-40} y={y - 22} width={2000 * k} height={44} rx={22} fill={col} stroke={INK} strokeWidth={5} />
            {k > 0.6 && (
              <g>
                <rect x={60} y={y - 26} width={t.length * 22 + 44} height={52} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
                <text x={80} y={y + 10} fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{t}</text>
              </g>
            )}
          </g>
        );
      })}
      <Fig x={lerp(200, 900, Math.min(1, s / 10))} y={590} scale={0.5} {...CITIZEN("#5b6f93")} walk={s * 4} />
      <Fig x={lerp(-60, 620, Math.min(1, s / 10))} y={590} scale={0.48} {...CITIZEN("#a65a4a")} outfit="qipao" hair="bob" walk={s * 4 + 1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b181–b182: the Kōa style — industry wearing heritage like a hat
const koa = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 540]} over={<>
      <Tag x={960} y={150} text="KŌA-SHIKI · THE 'RISING ASIA' STYLE" o={ramp(c.abs, wf(181, "Kōa-shiki") - 0.3)} size={30} />
      <Tag x={960} y={1035} text="STATE COUNCIL · MINISTRIES · KWANTUNG ARMY HQ" o={ramp(c.abs, wf(182, "State"))} size={24} />
    </>}>
      <Sky />
      <Cloud x={1600} y={140} s={1.2} />
      <Ministry x={960} y={820} s={1.15} />
      <rect x={-40} y={820} width={2000} height={340} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(200, 520, Math.min(1, s / 8))} y={980} scale={0.6} {...ARCHITECT("#5a5048")} hat="fedora" hatColor="#3a332c" walk={s * 4} rightArm={110} />
    </Stage>
  );
};
const hatMetaphor = (c: Ctx) => {
  const s = c.sec;
  const drop = ramp(c.abs, c.from + 0.6, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="INDUSTRIAL POWER WEARING HERITAGE LIKE A HAT" o={ramp(c.abs, wf(182, "hat") - 1.2)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      {/* a steel-and-concrete block; a pagoda roof drops onto it like a hat */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={560} y={480} width={560} height={420} fill="#b8b0a0" />
        {Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, q) => <rect key={`${r}${q}`} x={600 + q * 104} y={510 + r * 96} width={60} height={60} fill="#6f9ab8" strokeWidth={3} />))}
        <g transform={`translate(0 ${lerp(-420, 0, drop) + (drop >= 1 ? 0 : 0)})`}>
          <path d="M 470 490 Q 560 470 580 400 L 1100 400 Q 1120 470 1210 490 Q 840 450 470 490 Z" fill="#2f7a6a" />
          <path d="M 600 400 Q 650 370 660 320 L 1020 320 Q 1030 370 1080 400 Z" fill="#2f7a6a" />
          <circle cx={840} cy={300} r={16} fill={P.gold} />
        </g>
      </g>
      <rect x={-40} y={900} width={2000} height={260} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <rect x={620} y={676} width={440} height={60} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
      <text x={840} y={720} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>STEEL + CONCRETE</text>
      <Fig x={1320} y={1000} scale={0.7} {...ARCHITECT("#3a3a40")} rightArm={osc(s, 1.6, 120, 150)} facing={-1} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b183: the showroom — and the sports car out front
const showroom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="THE SHOWROOM · AND THE SPORTS CAR OUT FRONT" o={ramp(c.abs, wf(183, "sports") - 0.4)} size={28} />}>
      <Sky />
      <Ministry x={760} y={640} s={0.74} />
      <rect x={-40} y={640} width={2000} height={60} fill="#cfc2a8" stroke={INK} strokeWidth={4} />
      <AsiaExpress x={lerp(2400, 1700, ramp(c.abs, wf(183, "Asia") - 0.4, 1.6))} y={720} s={0.5} coaches={2} sec={s} />
      <Rails y={720} />
      <rect x={-40} y={780} width={2000} height={380} fill="#d8cdb6" stroke={INK} strokeWidth={4} />
      <Fig x={400} y={980} scale={0.7} {...VISITOR("#e8e4d8")} rightArm={osc(s, 1.4, 120, 150)} mood="happy" />
      <Fig x={1100} y={990} scale={0.7} {...CITIZEN("#5b6f93")} rightArm={95} look={1} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b184: November 1934 — the Asia Express is launched
const launchDay = (c: Ctx) => {
  const s = c.sec;
  const go = ramp(c.abs, c.from + 4.0, 5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="DALIAN · NOVEMBER 1934" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="THE ASIA EXPRESS · あじあ号" o={ramp(c.abs, wf(184, "Ajia-gō") - 0.2)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8e4" />
      {/* station canopy */}
      <g stroke={INK} strokeWidth={5}>
        <path d="M -40 200 L 1960 200 L 1960 260 L -40 260 Z" fill="#6a7a8a" />
        {[200, 700, 1200, 1700].map((x) => <rect key={x} x={x - 12} y={260} width={24} height={460} fill="#5a6a7a" />)}
      </g>
      <AsiaExpress x={lerp(1500, 2900, go * go)} y={720} s={0.62} coaches={2} sec={s * (1 + go * 3)} />
      <Rails y={720} />
      <rect x={-40} y={780} width={2000} height={380} fill="#b8aa96" stroke={INK} strokeWidth={5} />
      {/* bunting */}
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${i * 125} 290 L ${i * 125 + 60} 290 L ${i * 125 + 30} 340 Z`} fill={["#d1262c", "#f2c41f", "#2a55b8", "#fbfaf6"][i % 4]} stroke={INK} strokeWidth={2} />)}
      {[0, 1, 2, 3, 4].map((i) => <Fig key={i} x={220 + i * 330} y={990} scale={0.62} {...(i % 2 ? VISITOR(["#5a5048", "#3a3a40"][i >> 1]) : CITIZEN(["#5b6f93", "#8a6a4a", "#5a8a6a"][i >> 1]))} holdR={i % 2 ? "none" : "flagMK"} rightArm={osc(s, 1, 130, 165, i)} />)}
    </Stage>
  );
};

export const p10: Shot[] = [
  { b: 169, kind: "draw", note: "On the orchid throne, Puyi beams; a dream bubble shows the Qing dragon flag: THE QING IS BACK?", draw: believed },
  { b: 170, kind: "draw", note: "A SECRET LETTER · 1932 (Puyi → the Kwantung Army): NATIONAL DEFENSE, RAILWAYS, PORTS + WATERWAYS, APPOINTING OFFICIALS ticked off, an arrow to the KWANTUNG ARMY COMMANDER; host explains", draw: secretLetter, sfx: [[0.15, "pin"], [0.3, "pin"], [0.45, "pin"], [0.6, "pin"]] },
  { b: 171, kind: "close", note: "Host: he could not even choose his own visitors", heading: "HE COULDN'T EVEN CHOOSE HIS VISITORS", mood: "smug" },
  { b: 172, kind: "draw", note: "Behind the red palace wall a new city rises with cranes; Puyi peers over the wall; A CITY DESIGNED TO ASTONISH THE WORLD", draw: outsideWall },
  { b: 173, kind: "draw", note: "Foreign visitors with notebook and camera admire a pagoda-roofed ministry on a tree-lined street; NOT THE CLICHÉ OF A BLEAK OCCUPATION; host explains", draw: visitors },
  { b: 174, kind: "draw", note: "Blueprint: a radial city plan draws itself while two architects work at a drafting table; CHANGCHUN → XINJING · 'NEW CAPITAL'", draw: blankCanvas },
  { b: 176, kind: "card", note: "Host card: the 1932 Capital Construction Plan, designed from scratch to rival Washington, Paris and Canberra", title: "1932 CAPITAL CONSTRUCTION PLAN", host: "r", mood: "happy", body: { list: ["built from scratch", "to rival Washington, D.C.", "Paris and Canberra"] } },
  { b: 177, kind: "draw", note: "From above: Datong Plaza — a round park, eight radial boulevards, cars circling, rows of trees", draw: plaza },
  { b: 178, kind: "draw", note: "Street cross-section: power lines, sewers and water mains slide in under the pavement; parks and trees above; pedestrians walk", draw: underStreet },
  { b: 180, kind: "card", note: "Host card: within a decade Xinjing's population passed half a million", title: "XINJING", host: "r", mood: "surprised", body: { num: "500,000+", caption: "people within a single decade" } },
  { b: 181, kind: "draw", note: "A grand pagoda-roofed ministry on the ceremonial axis; an architect walks past; KŌA-SHIKI · THE 'RISING ASIA' STYLE", draw: koa },
  { b: 182, at: wf(182, "gleaming") - 0.3, kind: "draw", note: "A steel-and-concrete block; a pagoda roof drops onto it like a hat; INDUSTRIAL POWER WEARING HERITAGE LIKE A HAT; host explains", draw: hatMetaphor },
  { b: 183, kind: "draw", note: "The ministry (the showroom) with the streamlined Asia Express gliding in out front; visitors gape", draw: showroom },
  { b: 184, kind: "draw", note: "Dalian, November 1934: bunting under a station canopy, crowds wave flags as the Asia Express pulls out", draw: launchDay },
  {
    b: 185,
    kind: "terrain",
    note: "Map: Dalian → Xinjing (1934) → Harbin (1935); 80 MPH · 586 MILES IN ~13.5 HOURS",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.8, lat: 41.0, dist: 2600, pitch: 78 },
      { at: 1, lon: 121.8, lat: 43.2, dist: 2700, pitch: 80 },
    ],
    host: "r",
    mood: "happy",
    date: "1934–1935",
    layers: [
      { city: PL.dalian, text: "DALIAN", at: 0.02 },
      { route: [[121.6, 38.9], [122.2, 40.6], [123.4, 41.8], [124.4, 43.1], [125.3, 43.9]], color: "#4a9fd0", dur: 3, w: 10, dash: false, at: 0.06 },
      { city: PL.xinjing, text: "XINJING", at: 0.3 },
      { label: [118.2, 41.2], text: "UP TO 80 MPH", size: 36, t: wf(185, "eighty") },
      { route: [[125.3, 43.9], [125.9, 44.8], [126.6, 45.75]], color: "#4a9fd0", dur: 1.6, w: 10, dash: false, t: wf(185, "Harbin") - 0.6 },
      { city: PL.harbin, text: "HARBIN · 1935", t: wf(185, "Harbin") },
      { label: [118.6, 44.0], text: "586 MILES · ~13.5 HOURS", size: 36, t: wf(185, "586") },
    ],
  },
];
