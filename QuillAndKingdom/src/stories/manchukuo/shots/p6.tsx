// Part 6 (12:30–15:00): b93 → b112 — "do not resist", Mukden falls, Tokyo's halt order ignored, the Korean Army crosses the
// Yalu, the "Chinese threat" leapfrog north, war fever at home, every city by Feb 1932, the annexation trap, the Stimson
// Doctrine, the staged "spontaneous" independence. Deaths told, not shown. Host about half the part.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import { Chip, Fig, INK, Narrator, Plane, Stage, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const YOUNG = { ...look("zhangXueliang"), holdR: "none" as const };
const NE = { ...look("neSoldier") };
const JP = { ...look("jpSoldier") };
const ISHIWARA = { ...look("ishiwara"), holdR: "none" as const };
const ITAGAKI = { ...look("itagaki"), holdR: "none" as const };
const MINISTER = (c: string, hair = "#2a201a") => ({ outfit: "suit" as const, coat: c, trim: "#5a5a64", hair: "parted" as const, hairColor: hair, beard: "moustache" as const, mood: "worried" as const });
const CITIZEN = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "parted" as const, mood: "happy" as const });

/** Japanese national flag on a pole */
const JpFlag: React.FC<{ x: number; y: number; h?: number; wave?: number; s?: number }> = ({ x, y, h = 300, wave = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <line x1={0} y1={0} x2={0} y2={-h} strokeWidth={8} />
    <path d={`M 0 ${-h} Q 80 ${-h + wave} 160 ${-h} L 160 ${-h + 110} Q 80 ${-h + 110 + wave} 0 ${-h + 110} Z`} fill="#fbfaf6" />
    <circle cx={80} cy={-h + 55 + wave / 2} r={30} fill="#d1262c" strokeWidth={0} />
  </g>
);

// ---------------------------------------------------------------- b93: Zhang, in hospital in Beijing — "do not resist"
const hospital = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Chip text="BEIJING · SEPTEMBER 1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="ZHANG XUELIANG · IN HOSPITAL WITH TYPHOID" o={ramp(c.abs, wf(93, "hospitalized"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8eef0" />
      <rect x={1200} y={160} width={400} height={300} fill="#bfe0f2" stroke={INK} strokeWidth={5} />
      <rect x={-40} y={820} width={2000} height={340} fill="#cfd6d8" stroke={INK} strokeWidth={5} />
      {/* bed */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={360} y={760} width={640} height={60} rx={10} fill="#f6f6f2" />
        <rect x={340} y={620} width={40} height={260} fill="#8a9096" />
        <rect x={980} y={700} width={40} height={180} fill="#8a9096" />
        <rect x={560} y={720} width={420} height={60} rx={20} fill="#9ac0e0" />
      </g>
      <Fig x={480} y={800} scale={0.78} {...YOUNG} hat="none" hair="parted" outfit="mao" coat="#e8e4f0" pose="sit" rightArm={osc(s, 1.6, 85, 105)} mood="worried" />
      <Fig x={1200} y={960} scale={0.74} outfit="frock" coat="#2a3a5a" trim={P.crimson} hat="peaked" hatColor="#5a6878" hatBand="#2a55b8" hatStar="#fbfaf6" holdR="papers" rightArm={70} facing={-1} lean={10} mood="worried" />
      {c.abs > wf(93, "ordered") && (
        <g transform={`translate(1180 560) rotate(-6) scale(${lerp(1.6, 1, Math.min(1, (c.abs - wf(93, "ordered")) / 0.22))})`}>
          <rect x={-250} y={-50} width={500} height={90} rx={10} fill="#fff" fillOpacity={0.7} stroke={P.crimson} strokeWidth={8} />
          <text y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson}>"DO NOT RESIST"</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b94: hundreds cut down or driven out without firing back
const drivenOut = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={1035} text="HUNDREDS KILLED OR DRIVEN OUT — WITHOUT FIRING BACK" o={ramp(c.abs, c.from + 0.6)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3040" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={1500 + i * 70 + s * 10} cy={300 - i * 50 - s * 8} r={90 + i * 30} fill="#5a5060" opacity={0.6} />)}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1200} y={460} width={640} height={340} fill="#5a5048" />
        <path d="M 1180 460 L 1520 380 L 1860 460 Z" fill="#3a3430" />
        <rect x={1460} y={620} width={120} height={180} fill="#1d1712" />
      </g>
      <rect x={-40} y={800} width={2000} height={360} fill="#2c3628" />
      {/* soldiers leave without their rifles, heads down */}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(1450 - i * 60, 200 + i * 260, Math.min(1, Math.max(0, s - i * 0.5) / 4))} y={940 + (i % 2) * 24} scale={0.66} {...NE} holdR="none" facing={-1} walk={s * 5 + i} nod={10} mood="worried" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b95: by dawn, Mukden in Japanese hands
const dawnMukden = (c: Ctx) => {
  const s = c.sec;
  const up = ramp(c.abs, c.from + 0.4, 2.6);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Chip text="DAWN · 19 SEPTEMBER 1931 · MUKDEN" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#f2c890" />
      <circle cx={1500} cy={640} r={180} fill="#ffb050" opacity={0.9} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={-40} y={480} width={2000} height={320} fill="#9a8a6a" />
        {Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 60 - 30} y={450} width={34} height={34} fill="#9a8a6a" />)}
        <rect x={760} y={260} width={400} height={540} fill="#8a7a5a" />
        <path d="M 720 270 Q 780 240 790 200 L 1130 200 Q 1140 240 1200 270 Z" fill="#3d4a5c" />
        <path d="M 860 800 L 860 620 Q 960 530 1060 620 L 1060 800 Z" fill="#2a1d14" />
      </g>
      <JpFlag x={960} y={200} h={lerp(40, 260, up)} wave={Math.sin(s * 3) * 10} />
      <rect x={-40} y={800} width={2000} height={360} fill="#b8a07a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => <Fig key={i} x={260 + i * 340} y={980} scale={0.66} {...JP} walk={s * 4 + i} facing={i % 2 ? -1 : 1} mood="stern" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b96–b97: Tokyo — Wakatsuki reads the cables; HALT · LOCALIZE
const cables = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TOKYO · 19 SEPTEMBER 1931" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={560} y={1035} text="PRIME MINISTER WAKATSUKI REIJIRŌ" o={ramp(c.abs, wf(96, "Wakatsuki"))} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e9e2cf" />
      {[300, 960, 1620].map((x) => <rect key={x} x={x - 90} y={120} width={180} height={300} rx={8} fill="#bfe0f2" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={820} width={2000} height={340} fill="#9a6a42" stroke={INK} strokeWidth={5} />
      <Fig x={560} y={960} scale={0.88} {...MINISTER("#24222a", "#9a948a")} holdR="papers" rightArm={osc(s, 2, 100, 115)} mood="surprised" />
      <Fig x={940} y={970} scale={0.78} {...MINISTER("#3a3a40")} holdR="none" rightArm={osc(s, 1.6, 20, 40)} leftArm={20} facing={-1} />
      {c.abs > wf(97, "halt") - 0.3 && (
        <g transform={`translate(1450 600) scale(${popIn(c.abs, wf(97, "halt") - 0.3)})`} stroke={INK} strokeWidth={5}>
          <rect x={-260} y={-160} width={520} height={300} rx={8} fill="#fbf6e6" />
          <text y={-100} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">CABINET ORDER</text>
          <text y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson} stroke="none">HALT</text>
          <text y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson} stroke="none">LOCALIZE IT</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b98: Ishiwara and Itagaki simply ignore the orders
const ignored = (c: Ctx) => {
  const s = c.sec;
  const toss = ramp(c.abs, c.from + 1.0, 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="ORDERS · IGNORED" o={ramp(c.abs, wf(98, "ignored"))} size={32} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a5a4a" />
      <rect x={-40} y={860} width={2000} height={300} fill="#3a2e24" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <path d="M 1060 860 L 1080 760 L 1200 760 L 1220 860 Z" fill="#8a7a5a" />
      </g>
      {/* the crumpled order flies into the bin */}
      <circle cx={lerp(560, 1140, toss)} cy={lerp(680, 760, toss) - Math.sin(toss * Math.PI) * 220} r={26} fill="#fbf6e6" stroke={INK} strokeWidth={4} />
      <Fig x={520} y={980} scale={0.9} {...ISHIWARA} rightArm={lerp(150, 60, toss)} mood="smug" />
      <Fig x={1420} y={980} scale={0.88} {...ITAGAKI} facing={-1} rightArm={osc(s, 1.4, 20, 40)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b99 (end): Tokyo fears a military coup
const coupFear = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[960, 600]} over={<Tag x={960} y={150} text="TOKYO FEARED A MILITARY COUP" o={ramp(c.abs, wf(99, "coup") - 0.6)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      {[300, 960, 1620].map((x, i) => (
        <g key={x}>
          <rect x={x - 110} y={180} width={220} height={340} rx={8} fill="#6a7a8a" stroke={INK} strokeWidth={5} />
          <g opacity={0.75}>
            <circle cx={x} cy={310 + Math.sin(s + i) * 6} r={50} fill="#2a2a32" />
            <rect x={x - 60} y={350} width={120} height={170} fill="#2a2a32" />
            <line x1={x + 70} y1={520} x2={x + 90} y2={220} stroke="#2a2a32" strokeWidth={10} />
            <path d={`M ${x + 82} 222 L ${x + 92} 170 L ${x + 100} 224 Z`} fill="#c9cdd2" />
          </g>
        </g>
      ))}
      <rect x={-40} y={820} width={2000} height={340} fill="#7a5232" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Fig key={i} x={520 + i * 440} y={980} scale={0.78} {...MINISTER(["#24222a", "#3a3a40", "#2e2c33"][i])} holdR="none" rightArm={osc(s, 1.4, 20, 40, i)} look={i === 1 ? 0 : i ? 1 : -1} nod={-4} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b101–b102: war fever in the newspapers
const warFever = (c: Ctx) => {
  const s = c.sec;
  const heads: [string, number, number, number][] = [["戰勝!", 380, -6, c.from + 0.4], ["滿洲事變", 960, 4, c.from + 1.2], ["萬歲", 1520, -3, wf(102, "erupted")]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="THE PRESS ERUPTS IN WAR FEVER" o={ramp(c.abs, wf(102, "erupted"))} size={26} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8c8a8" />
      {heads.map(([h, x, r, at]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={h} transform={`translate(${x} 360) rotate(${r}) scale(${k})`} stroke={INK} strokeWidth={5}>
            <rect x={-240} y={-200} width={480} height={360} fill="#f1ece0" />
            <rect x={-220} y={-180} width={440} height={90} fill="#2a2420" />
            <text y={-112} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={64} fill="#f1ece0" stroke="none">{h}</text>
            {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-210} y1={-50 + i * 40} x2={210} y2={-50 + i * 40} stroke="#8a8478" strokeWidth={6} />)}
          </g>
        ) : null;
      })}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={300 + i * 330} y={1000} scale={0.6} {...CITIZEN(["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a8a"][i])} holdR={i % 2 ? "newspaper" : "flagJP"} rightArm={i % 2 ? 80 : osc(s, 1.2, 140, 165, i)} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b103: citizens donate coins to buy warplanes
const donations = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={150} text="CITIZENS DONATE COINS FOR WARPLANES" o={ramp(c.abs, c.from + 0.4)} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={820} width={2000} height={340} fill="#c8b890" stroke={INK} strokeWidth={5} />
      <Plane x={1300} y={500} s={0.55} facing={-1} mark="jp" body="#c8c0a0" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={760} y={720} width={240} height={180} rx={8} fill="#8a3a2a" />
        <rect x={830} y={720} width={100} height={14} fill="#2a1d14" />
        <text x={880} y={830} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={44} fill={P.goldLight} stroke="none">献金</text>
      </g>
      {[0, 1, 2].map((i) => {
        const ph = (s + i * 0.7) % 2.1;
        return <circle key={i} cx={880 + (i - 1) * 20} cy={lerp(560, 720, Math.min(1, ph / 0.8))} r={12} fill={P.gold} stroke={INK} strokeWidth={3} opacity={ph < 0.8 ? 1 : 0} />;
      })}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={180 + i * 150} y={980} scale={0.6} {...CITIZEN(["#5b6f93", "#8a6a4a", "#5a8a6a", "#a65a4a"][i])} facing={1} walk={i === 3 ? s * 4 : undefined} rightArm={i === 3 ? 90 : 20} />)}
      <Fig x={1120} y={980} scale={0.6} {...CITIZEN("#5a7a9a")} facing={-1} rightArm={osc(s, 2.1, 80, 120)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b106: a trap of his own making
const trap = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 640]} over={<Tag x={960} y={150} text="A TRAP OF HIS OWN MAKING" o={ramp(c.abs, wf(106, "trap"))} size={32} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3a48" />
      <rect x={-40} y={860} width={2000} height={300} fill="#2a2a32" />
      {/* walls of his own papers close in */}
      {[0, 1].map((side) => (
        <g key={side}>
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={side ? lerp(1700, 1300, ramp(c.abs, c.from, 3)) + (i % 2) * 20 : lerp(80, 460, ramp(c.abs, c.from, 3)) - (i % 2) * 20} y={860 - (i + 1) * 90} width={160} height={84} fill="#fbf6e6" stroke={INK} strokeWidth={4} transform={`rotate(${(i % 3 - 1) * 3} 960 500)`} />
          ))}
        </g>
      ))}
      <Fig x={960} y={980} scale={0.95} {...ISHIWARA} rightArm={osc(s, 1.2, 100, 130)} leftArm={osc(s, 1.2, 130, 100)} look={osc(s, 2, -1, 1)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b108–b109: the Stimson Doctrine
const UsFlag: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 300 }) => {
  const h = w * 0.55;
  return (
    <g stroke={INK} strokeWidth={4}>
      <rect x={x} y={y} width={w} height={h} fill="#fbfaf6" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x} y={y + (i * 2 * h) / 13} width={w} height={h / 13} fill="#c8282e" strokeWidth={0} />)}
      <rect x={x} y={y} width={w * 0.42} height={(h * 7) / 13} fill="#1f3a8a" strokeWidth={0} />
      <rect x={x} y={y} width={w} height={h} fill="none" />
    </g>
  );
};
const stimson = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 600]} over={<>
      <Chip text="WASHINGTON · 7 JANUARY 1932" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="SECRETARY OF STATE HENRY STIMSON" o={ramp(c.abs, wf(109, "Henry"))} size={26} />
      <Tag x={760} y={1035} text="NO RECOGNITION OF LAND SEIZED BY FORCE" o={ramp(c.abs, wf(109, "refuse"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8d0c0" />
      <UsFlag x={1180} y={220} w={360} />
      <rect x={-40} y={820} width={2000} height={340} fill="#6a4a32" stroke={INK} strokeWidth={5} />
      <Fig x={740} y={960} scale={0.8} outfit="suit" coat="#2a2a30" trim="#2a55b8" hair="parted" hairColor="#9a948a" beard="moustache" beardColor="#9a948a" holdR="papers" rightArm={osc(s, 1.8, 100, 130)} leftArm={20} mood="stern" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={540} y={870} width={400} height={110} fill="#7a4a26" />
        <rect x={520} y={850} width={440} height={30} fill="#8a5a2b" />
      </g>
      {c.abs > wf(109, "Doctrine") && (
        <g transform={`translate(1360 640) rotate(-6) scale(${lerp(1.6, 1, Math.min(1, (c.abs - wf(109, "Doctrine")) / 0.22))})`}>
          <rect x={-300} y={-55} width={600} height={100} rx={12} fill="#fff" fillOpacity={0.7} stroke={P.royal} strokeWidth={9} />
          <text y={18} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.royal}>STIMSON DOCTRINE</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b111–b112: the answer — a "spontaneous" independence, staged
const staged = (c: Ctx) => {
  const s = c.sec;
  const cheer = ramp(c.abs, wf(112, "spontaneous") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="DON'T ANNEX IT — STAGE AN 'INDEPENDENCE'" o={ramp(c.abs, wf(111, "annex"))} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a1d24" />
      <rect x={180} y={160} width={1300} height={560} fill="#8fd0f0" stroke={INK} strokeWidth={6} />
      <rect x={180} y={520} width={1300} height={200} fill="#f2c41f" stroke={INK} strokeWidth={6} />
      <rect x={-40} y={720} width={2000} height={420} fill="#7a4a26" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={240 + i * 180} cy={760} r={12} fill="#ffe7a0" stroke={INK} strokeWidth={3} />)}
      {/* actors with INDEPENDENCE banners; the two officers prompt from the wings */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Fig x={520 + i * 300} y={900} scale={0.66} {...CITIZEN(["#5b6f93", "#8a6a4a", "#5a8a6a"][i])} hair="queue" holdR="flag" rightArm={lerp(30, osc(s, 1, 140, 165, i), cheer)} mood={cheer > 0.5 ? "happy" : "calm"} />
        </g>
      ))}
      <g opacity={cheer}>
        <rect x={430} y={300} width={800} height={110} rx={10} fill={P.cream} stroke={INK} strokeWidth={5} />
        <text x={830} y={375} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson}>"INDEPENDENCE!"</text>
      </g>
      <Fig x={160} y={980} scale={0.72} {...ISHIWARA} holdR="papers" rightArm={osc(s, 1.6, 100, 120)} facing={1} mood="sly" />
      <Fig x={1560} y={980} scale={0.72} {...ITAGAKI} holdR="none" rightArm={osc(s, 1.2, 120, 150)} facing={-1} mood="smug" />
    </Stage>
  );
};

export const p6: Shot[] = [
  { b: 93, kind: "draw", note: "Beijing hospital: Zhang Xueliang sits up in bed with typhoid and dictates; an aide takes the paper; stamp \"DO NOT RESIST\"", draw: hospital },
  { b: 94, kind: "draw", note: "Night: Chinese soldiers file out of the burning barracks without their rifles, heads down (nothing graphic); HUNDREDS KILLED OR DRIVEN OUT", draw: drivenOut },
  { b: 95, kind: "draw", note: "Dawn, 19 September: the Japanese flag rises over Mukden's gate; Japanese soldiers patrol", draw: dawnMukden },
  { b: 96, kind: "draw", note: "Tokyo: PM Wakatsuki reads the cables, stunned; a minister frets; a CABINET ORDER card: HALT · LOCALIZE IT", draw: cables },
  { b: 98, kind: "draw", note: "Ishiwara crumples the order and tosses it into a bin; Itagaki smirks; ORDERS · IGNORED; host explains", draw: ignored },
  {
    b: 99,
    kind: "terrain",
    note: "Map: General Hayashi's Korean Army crosses the Yalu from Korea into Manchuria without imperial authorization",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 124.5, lat: 40.0, dist: 2300, pitch: 74 },
      { at: 1, lon: 123.8, lat: 41.0, dist: 2000, pitch: 70 },
    ],
    host: "r",
    mood: "surprised",
    date: "21 SEPT 1931",
    layers: [
      { river: [[128.1, 41.4], [126.9, 41.8], [126.0, 41.1], [125.2, 40.6], [124.4, 40.1]], w: 7, at: 0.03 },
      { label: [125.9, 39.3], text: "KOREA (JAPANESE)", size: 32, at: 0.08 },
      { route: [[126.6, 38.0], [125.8, 39.0], [124.5, 39.9], [124.0, 40.6], [123.6, 41.4], [123.43, 41.8]], color: P.crimson, dur: 2.8, w: 10, t: wf(99, "marched") },
      { city: PL.mukden, text: "MUKDEN", at: 0.2 },
      { label: [121.6, 40.6], text: "NO IMPERIAL AUTHORIZATION", size: 32, t: wf(99, "imperial") },
    ],
  },
  { b: 99, at: wf(99, "creating") - 0.2, kind: "draw", note: "A Tokyo cabinet room: worried ministers; soldiers' silhouettes with bayonets at every window; TOKYO FEARED A MILITARY COUP", draw: coupFear },
  {
    b: 100,
    kind: "terrain",
    note: "Map: the Kwantung Army leapfrogs north — each 'CHINESE THREAT!' a city further on",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.5, lat: 43.6, dist: 2500, pitch: 76 },
      { at: 1, lon: 121.5, lat: 45.0, dist: 2600, pitch: 78 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { route: [[123.43, 41.8], [124.35, 43.17], [125.32, 43.88], [126.55, 43.84]], color: P.crimson, dur: 3, w: 9, at: 0.05 },
      { label: [119.6, 43.8], text: "'CHINESE THREAT!'", size: 30, at: 0.15, out: 0.5 },
      { route: [[125.32, 43.88], [124.8, 45.2], [123.95, 47.35]], color: P.crimson, dur: 2.4, w: 9, at: 0.45 },
      { label: [120.6, 46.0], text: "'CHINESE THREAT!'", size: 30, at: 0.5 },
      { city: PL.mukden, text: "MUKDEN", at: 0.02 },
      { city: [125.32, 43.88], text: "CHANGCHUN", at: 0.25 },
      { city: [123.95, 47.35], text: "QIQIHAR", at: 0.75 },
    ],
  },
  { b: 101, kind: "draw", note: "Japanese newspapers pop up with war headlines (戰勝! 滿洲事變 萬歲); citizens wave flags and read; host explains", draw: warFever, sfx: [[0.1, "card"], [0.35, "card"], [0.6, "card"]] },
  { b: 103, kind: "draw", note: "Citizens queue to drop coins into a 献金 box under a warplane; CITIZENS DONATE COINS FOR WARPLANES", draw: donations },
  { b: 104, kind: "close", note: "Host: overnight the civilian government lost control of the narrative", heading: "TOKYO LOST CONTROL OF THE STORY", mood: "grumpy" },
  {
    b: 105,
    kind: "terrain",
    note: "Map: by February 1932 every major city and rail hub falls — Jinzhou in the south to Harbin in the north",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 120.5, lat: 44.0, dist: 2900, pitch: 78 },
      { at: 1, lon: 121.5, lat: 45.6, dist: 2720, pitch: 80 },
    ],
    host: "r",
    mood: "grumpy",
    date: "FEB 1932",
    layers: [
      { city: [121.13, 41.1], text: "JINZHOU", t: wf(105, "Jinzhou") },
      { city: PL.mukden, text: "MUKDEN", at: 0.1 },
      { city: [125.32, 43.88], text: "CHANGCHUN", at: 0.2 },
      { city: [126.55, 43.84], text: "JILIN", at: 0.3, dx: 40, dy: 42 },
      { city: [123.95, 47.35], text: "QIQIHAR", at: 0.4 },
      { city: PL.harbin, text: "HARBIN", t: wf(105, "Harbin") },
      { label: [117.4, 45.4], text: "EVERY MAJOR CITY · 5 MONTHS", size: 36, at: 0.15 },
    ],
  },
  { b: 106, kind: "draw", note: "Ishiwara paces as walls of his own papers close in from both sides; A TRAP OF HIS OWN MAKING", draw: trap },
  { b: 107, kind: "card", note: "Host card: if Japan annexed Manchuria outright — embargoes, the Soviets on the Amur, endless guerrilla war", title: "IF JAPAN SIMPLY ANNEXED IT…", host: "r", mood: "grumpy", body: { icons: [["ship", "US + British embargoes"], ["flagRed", "Soviets on the Amur"], ["people", "endless guerrilla war"]] } },
  { b: 108, kind: "draw", note: "Washington: Stimson reads his note at a desk under the US flag; STIMSON DOCTRINE stamp; NO RECOGNITION OF LAND SEIZED BY FORCE", draw: stimson },
  { b: 110, kind: "close", note: "Host: how do you keep a conquered empire while swearing you never conquered it?", heading: "KEEP IT — WITHOUT 'CONQUERING' IT?", mood: "surprised" },
  { b: 111, kind: "draw", note: "A stage: actors wave INDEPENDENCE! banners on cue while Ishiwara and Itagaki prompt from the wings; host explains", draw: staged },
];
