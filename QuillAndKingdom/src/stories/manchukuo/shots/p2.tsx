// Part 2 (2:30–5:00): the end of the title (b23, in p1) + chapter 1 "The vacuum between three empires" up to b40.
// Host in about half the part (user, 2026-12-10: "host … throughout the film time to time so that the viewer can relate
// that someone is explaining"): Narrator in scenes, host on maps, a close-up.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import { CJK, Chip, Cloud, Fig, INK, Narrator, Rails, Stage, SteamTrain, Tag, Tree, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- looks for this part
const QING_OFFICIAL = { outfit: "official" as const, coat: "#1f2d5c", hat: "official" as const, hair: "queue" as const, beard: "droopy" as const, beardColor: "#4d4843", mood: "stern" as const };
const RUSSIAN_OFFICER = { outfit: "uniform" as const, coat: "#e8e4d8", trim: P.crimson, hat: "peaked" as const, hatColor: "#2a3a5a", hatBand: P.crimson, hatStar: P.gold, beard: "full" as const, beardColor: "#8a5a32", mood: "smug" as const };
const JAPANESE_OFFICER = { ...look("itagaki"), holdR: "none" as const };
const TSAR = { outfit: "uniform" as const, coat: "#2a3a5a", trim: P.gold, hair: "western" as const, hairColor: "#6a4a2a", beard: "full" as const, beardColor: "#6a4a2a", mood: "calm" as const };
const RUS_WORKER = { outfit: "peasant" as const, coat: "#8a3a2a", trim: "#3a2a1c", hat: "fur" as const, hatColor: "#5a4a3a", beard: "full" as const, beardColor: "#6a4a2a", mood: "stern" as const };
const BANNER = (c: string) => ({ outfit: "armour" as const, coat: c, trim: P.gold, hat: "helmet" as const, hatColor: P.crimson, hair: "queue" as const, mood: "stern" as const });
const MIGRANT = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "queue" as const, mood: "worried" as const });

const Parch: React.FC = () => <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />;

/** a simple map of Manchuria as a flat parchment cut-out (for the tug-of-war) */
const ManchuriaCut: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M -230 40 L -250 -60 L -190 -120 L -150 -200 L -40 -230 L 60 -190 L 180 -210 L 250 -120 L 200 -40 L 150 30 L 90 70 L 30 150 L -40 120 L -120 90 Z" fill="#9ccf7a" />
    <path d="M -180 -100 Q -170 -40 -150 20 M 170 -150 Q 140 -60 110 20" fill="none" stroke="#5a7a3a" strokeWidth={10} />
    <text x={0} y={-40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK} stroke="none">MANCHURIA</text>
  </g>
);

// ---------------------------------------------------------------- b24: three empires fighting over an empty land
const tugOfWar = (c: Ctx) => {
  const s = c.sec;
  const pull = osc(s, 2.2, -14, 14);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NORTHEAST ASIA · BEFORE 1932" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="THREE EMPIRES · ONE EMPTY LAND" o={ramp(c.abs, wf(24, "three"))} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Parch />
      <ManchuriaCut x={800 + pull} y={430} s={1.05} rot={pull * 0.15} />
      {/* three ropes from the map to three tugging figures */}
      <g stroke="#8a6a3a" strokeWidth={9} fill="none" strokeLinecap="round">
        <path d={`M ${620 + pull} 400 Q 420 600 270 760`} />
        <path d={`M ${990 + pull} 360 Q 1150 560 1290 760`} />
        <path d={`M ${800 + pull} 560 Q 800 700 800 800`} />
      </g>
      <Fig x={250 + pull * 0.5} y={950} scale={0.78} {...QING_OFFICIAL} facing={-1} lean={-18} rightArm={150} leftArm={150} />
      <Fig x={1310 + pull * 0.5} y={950} scale={0.78} {...RUSSIAN_OFFICER} facing={1} lean={-18} rightArm={150} leftArm={150} />
      <Fig x={800 + pull * 0.3} y={1000} scale={0.72} {...JAPANESE_OFFICER} lean={-14} rightArm={170} leftArm={170} mood="sly" />
      <Tag x={250} y={1040} text="QING CHINA" o={ramp(c.abs, c.from + 1.2)} size={22} dark={false} />
      <Tag x={1310} y={1040} text="RUSSIA" o={ramp(c.abs, c.from + 1.6)} size={22} dark={false} />
      <Tag x={800} y={600} text="JAPAN" o={ramp(c.abs, c.from + 2.0)} size={22} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b26: coal, iron ore and timber under the soil
const riches = (c: Ctx) => {
  const s = c.sec;
  const items: [string, number, number, string][] = [
    ["COAL", wf(26, "coal"), 420, "#2a2a2e"],
    ["IRON ORE", wf(26, "iron"), 960, "#a8543a"],
    ["TIMBER", wf(26, "timber"), 1500, "#8a5a2b"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Cloud x={340} y={140} s={1} />
      {[1240, 1420, 1600, 1760].map((x, i) => <Tree key={x} x={x} y={470} s={0.8 + (i % 2) * 0.15} c={i % 2 ? "#3f7a46" : "#4f9a4a"} />)}
      <rect x={-40} y={470} width={2000} height={60} fill="#6f9a4a" stroke={INK} strokeWidth={5} />
      <rect x={-40} y={530} width={2000} height={600} fill="#4a3424" />
      {/* seams under the soil */}
      <path d="M -40 700 Q 400 660 800 720 L 800 780 Q 400 720 -40 760 Z" fill="#1d1d22" stroke={INK} strokeWidth={4} />
      {[[900, 650], [1020, 700], [960, 760], [1080, 640]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={26} fill="#a8543a" stroke={INK} strokeWidth={4} />)}
      {/* a miner swings a pick at the coal; a logger chops; a surveyor writes */}
      <Fig x={330} y={680} scale={0.62} {...look("laborer")} lean={osc(s, 0.9, 4, 28)} rightArm={osc(s, 0.9, 160, 70)} leftArm={osc(s, 0.9, 160, 70)} />
      <Fig x={1400} y={500} scale={0.6} {...look("farmerCN")} hat="none" hair="queue" holdR="hammer" facing={1} rightArm={osc(s, 0.8, 150, 80)} lean={osc(s, 0.8, 2, 16)} />
      <Fig x={1100} y={500} scale={0.6} outfit="suit" coat="#5a5048" trim={P.crimson} hair="parted" glasses holdR="clipboard" rightArm={osc(s, 2, 80, 100)} nod={8} facing={-1} />
      {items.map(([label, at, x, col]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={label} transform={`translate(${x} 250) scale(${k})`}>
            <circle r={88} fill={P.cream} stroke={INK} strokeWidth={6} />
            <circle r={46} fill={col} stroke={INK} strokeWidth={5} />
            <rect x={-110} y={104} width={220} height={50} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text y={141} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>{label}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b28: 1644 — the Manchu bannermen ride through the Great Wall
const GreatWall: React.FC<{ y: number }> = ({ y }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d={`M -40 ${y - 230} L 1960 ${y - 260} L 1960 ${y} L -40 ${y} Z`} fill="#b9a27a" />
    {Array.from({ length: 34 }, (_, i) => <rect key={i} x={i * 60 - 30} y={y - 262 - (i * 30) / 34 + 0} width={34} height={34} fill="#b9a27a" />)}
    <rect x={780} y={y - 420} width={360} height={420} fill="#a8916a" />
    <path d={`M 740 ${y - 420} Q 790 ${y - 450} 800 ${y - 500} L 1120 ${y - 500} Q 1130 ${y - 450} 1180 ${y - 420} Z`} fill="#3d4a5c" />
    <path d={`M 880 ${y} L 880 ${y - 190} Q 960 ${y - 280} 1040 ${y - 190} L 1040 ${y} Z`} fill="#2a1d14" />
  </g>
);
const bannermen = (c: Ctx) => {
  const s = c.sec;
  const cols = ["#f2c41f", "#f1ede2", P.crimson, P.royal];
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<>
      <Chip text="1644 · THE GREAT WALL" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="THE QING DYNASTY BEGINS" o={ramp(c.abs, wf(28, "Qing"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Cloud x={300} y={150} s={1.2} />
      <Cloud x={1550} y={120} s={1.4} />
      <GreatWall y={840} />
      <rect x={-40} y={840} width={2000} height={300} fill="#c9b86a" stroke={INK} strokeWidth={5} />
      {cols.map((col, i) => {
        const t0 = i * 1.1;
        if (s < t0) return null;
        const x = lerp(960, 180 + i * 420, Math.min(1, (s - t0) / 4));
        return (
          <Fig key={i} x={x} y={980 - (i % 2) * 30} scale={0.72} {...BANNER(col)} facing={-1} holdR="flag" rightArm={30} walk={s * 5 + i} />
        );
      })}
      <Fig x={1600} y={990} scale={0.74} {...QING_OFFICIAL} hat="fur" hatColor="#c43a2e" outfit="deel" coat="#3a6fb0" trim={P.gold} facing={-1} rightArm={osc(s, 1.6, 110, 140)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b29: the Willow Palisade — embankments, willows, gates
const Willow: React.FC<{ x: number; y: number; s?: number; sec: number }> = ({ x, y, s = 1, sec }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <rect x={-8} y={-110} width={16} height={110} fill="#7a4a22" />
    <ellipse cx={0} cy={-150} rx={60} ry={58} fill="#7fb04a" />
    {Array.from({ length: 7 }, (_, i) => {
      const dx = -48 + i * 16;
      const sw = Math.sin(sec * 1.4 + i) * 5;
      return <path key={i} d={`M ${dx} -150 Q ${dx + sw} -90 ${dx + sw * 1.5} -40`} fill="none" stroke="#5a8a3a" strokeWidth={5} />;
    })}
  </g>
);
const palisade = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} pan={[-60, 0]} over={<>
      <Tag x={960} y={150} text="THE WILLOW PALISADE" o={ramp(c.abs, c.from + 0.8)} size={32} />
    </>}>
      <rect x={-40} y={-40} width={2100} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={600} width={2100} height={540} fill="#9ccf7a" />
      <path d="M -40 700 Q 960 640 2060 700 L 2060 780 Q 960 720 -40 780 Z" fill="#a8845a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 13 }, (_, i) => <Willow key={i} x={i * 165 - 20} y={700 - Math.sin((i / 12) * Math.PI) * 30} s={0.8} sec={s} />)}
      {/* a guarded gate */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={880} y={520} width={40} height={250} fill="#7a1f1a" />
        <rect x={1100} y={520} width={40} height={250} fill="#7a1f1a" />
        <path d="M 850 530 Q 1010 470 1170 530 L 1170 560 Q 1010 500 850 560 Z" fill="#2f7a6a" />
        <rect x={960} y={540} width={100} height={36} rx={6} fill={P.gold} />
        <text x={1010} y={567} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={26} fill={INK} stroke="none">柳條邊</text>
      </g>
      <Fig x={850} y={900} scale={0.72} {...BANNER("#f2c41f")} holdR="spear" rightArm={20} facing={1} mood="stern" />
      <Fig x={1170} y={900} scale={0.72} {...BANNER("#f1ede2")} holdR="spear" rightArm={20} facing={-1} mood="stern" />
      {/* labourers plant willows and heap the bank */}
      <Fig x={360} y={960} scale={0.72} {...MIGRANT("#5b6f93")} mood="calm" holdR="shovel" lean={osc(s, 1.1, 6, 30)} rightArm={osc(s, 1.1, 60, 120)} leftArm={osc(s, 1.1, 60, 120)} />
      <Fig x={1560} y={960} scale={0.72} {...MIGRANT("#8a6a4a")} mood="calm" pose="kneel" lean={20} rightArm={osc(s, 1.4, 50, 80)} leftArm={osc(s, 1.4, 80, 50)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b31–b32: Han migration restricted — turned back at the gate
const turnedBack = (c: Ctx) => {
  const s = c.sec;
  const back = ramp(c.abs, wf(31, "restricted"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="HAN CHINESE MIGRATION RESTRICTED" o={ramp(c.abs, wf(31, "migration"))} size={28} />
      <Tag x={760} y={1035} text="FOR TWO CENTURIES · IT LARGELY HELD" o={ramp(c.abs, wf(32, "two"))} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={600} width={2000} height={540} fill="#c9b86a" />
      {Array.from({ length: 6 }, (_, i) => <Willow key={i} x={i * 330 + 80} y={690} s={0.9} sec={s} />)}
      <rect x={-40} y={690} width={2000} height={24} fill="#a8845a" stroke={INK} strokeWidth={4} />
      <Fig x={760} y={940} scale={0.82} {...BANNER("#f2c41f")} holdR="spear" rightArm={20} leftArm={osc(s, 1.6, 85, 100)} facing={-1} mood="angry" />
      {[0, 1, 2].map((i) => {
        const x = lerp(1000 + i * 150, 1220 + i * 150, back);
        return (
          <Fig key={i} x={x} y={960 + (i % 2) * 24} scale={0.72} {...MIGRANT(["#5b6f93", "#8a6a4a", "#5a8a6a"][i])} holdR={i === 1 ? "pole" : "none"} rightArm={i === 1 ? 160 : 20}
            facing={back > 0.1 ? 1 : -1} walk={back > 0.05 && back < 0.95 ? s * 5 + i : undefined} nod={back > 0.5 ? 10 : 0} />
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b33: two industrial powers at the vault — the Qing too weak to guard it
const vault = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={1035} text="THE QING: TOO WEAK TO GUARD THE VAULT" o={ramp(c.abs, wf(33, "weak"))} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3a48" />
      <rect x={-40} y={860} width={2000} height={280} fill="#5a5a68" stroke={INK} strokeWidth={5} />
      {/* the vault door: MANCHURIA */}
      <g stroke={INK} strokeWidth={7}>
        <circle cx={960} cy={480} r={330} fill="#8a9096" />
        <circle cx={960} cy={480} r={270} fill="#a8aeb4" />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4 + s * 0.2;
          return <line key={i} x1={960} y1={480} x2={960 + Math.cos(a) * 120} y2={480 + Math.sin(a) * 120} strokeWidth={14} />;
        })}
        <circle cx={960} cy={480} r={46} fill="#6d757d" />
      </g>
      <rect x={760} y={240} width={400} height={70} rx={12} fill={P.cream} stroke={INK} strokeWidth={5} />
      <text x={960} y={290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK}>MANCHURIA</text>
      {/* the old Qing guard dozes on a stool; Russia and Japan creep up from both sides */}
      <g stroke={INK} strokeWidth={4}>
        <rect x={900} y={900} width={120} height={20} fill="#7a4a26" />
        <line x1={915} y1={920} x2={910} y2={980} />
        <line x1={1005} y1={920} x2={1010} y2={980} />
      </g>
      <Bean x={960} y={1000} scale={0.7} {...QING_OFFICIAL} pose="sit" nod={18} mood="calm" holdR="spear" rightArm={20} />
      <text x={1050} y={560} fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#fbfaf6" opacity={osc(s, 1.6, 0.3, 1)}>z z z</text>
      <Fig x={lerp(-100, 340, Math.min(1, s / 3))} y={990} scale={0.78} {...RUSSIAN_OFFICER} facing={1} walk={s < 3 ? s * 4 : undefined} lean={12} rightArm={80} mood="sly" />
      <Fig x={lerp(2020, 1580, Math.min(1, s / 3.4))} y={990} scale={0.76} {...JAPANESE_OFFICER} facing={-1} walk={s < 3.4 ? s * 4 : undefined} lean={12} rightArm={80} mood="sly" />
      <Tag x={340} y={560} text="RUSSIA" o={ramp(c.abs, c.from + 2.4)} size={22} />
      <Tag x={1580} y={560} text="JAPAN" o={ramp(c.abs, c.from + 2.8)} size={22} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b34–b35: Imperial Russia — the Tsar's Trans-Siberian Railway
const transSib = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1100, 700]} over={<>
      <Chip text="IMPERIAL RUSSIA · 1890s" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1250} y={150} text="TRANS-SIBERIAN RAILWAY · THE LONGEST ON EARTH" o={ramp(c.abs, wf(35, "Trans-Siberian"))} size={28} />
      <Tag x={420} y={1035} text="TSAR NICHOLAS II" o={ramp(c.abs, wf(35, "Tsar"))} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8dcea" />
      <path d="M -40 640 Q 600 600 1200 640 Q 1600 670 1960 620 L 1960 1120 L -40 1120 Z" fill="#f4f8fb" stroke={INK} strokeWidth={5} />
      {[1250, 1450, 1700].map((x) => <Tree key={x} x={x} y={640} s={0.7} c="#2f5a4a" />)}
      <Rails y={820} x0={600} x1={1960} />
      <SteamTrain x={lerp(1500, 1800, Math.min(1, s / 8))} y={850} s={0.42} sec={s} coaches={2} />
      {/* workers spike the rails; the Tsar points the way east */}
      <Fig x={720} y={880} scale={0.66} {...RUS_WORKER} pose="kneel" lean={22} holdR="hammer" rightArm={osc(s, 0.7, 70, 150)} leftArm={50} />
      <Fig x={960} y={900} scale={0.66} {...RUS_WORKER} hat="none" hair="western" hairColor="#8a5a32" lean={16} rightArm={110} leftArm={110} walk={s * 3} />
      <Fig x={420} y={960} scale={0.86} {...TSAR} rightArm={95} leftArm={14} facing={1} />
      {Array.from({ length: 40 }, (_, i) => {
        const sx = ((i * 211 - s * 90) % 2000 + 2000) % 2000 - 40;
        const sy = ((i * 97 + s * 70) % 1120) - 40;
        return <circle key={i} cx={sx} cy={sy} r={4} fill="#fff" opacity={0.8} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b38: 1896 — the secret concession
const concession = (c: Ctx) => {
  const s = c.sec;
  const sign = ramp(c.abs, wf(38, "secret") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[860, 640]} over={<>
      <Chip text="1896 · A SECRET CONCESSION" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={700} y={150} text="AFTER CHINA'S DEFEAT BY JAPAN · 1895" o={ramp(c.abs, wf(38, "humiliating"))} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#7a3a2e" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 210 - 20} y={-40} width={20} height={860} fill="#6a2e24" />)}
      <rect x={-40} y={820} width={2000} height={320} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={420} y={700} width={880} height={40} rx={8} fill="#8a5a2b" />
        <rect x={460} y={740} width={30} height={160} fill="#6a4020" />
        <rect x={1230} y={740} width={30} height={160} fill="#6a4020" />
        <rect x={760} y={650} width={200} height={60} fill="#fbf6e6" strokeWidth={4} transform="rotate(-4 860 680)" />
      </g>
      <text x={860} y={690} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={18} fill={INK} transform="rotate(-4 860 680)">SECRET · RAILWAY RIGHTS</text>
      {sign > 0.6 && <circle cx={920} cy={698} r={14} fill={P.crimson} stroke={INK} strokeWidth={3} />}
      <Fig x={560} y={930} scale={0.82} {...QING_OFFICIAL} holdR="brush" rightArm={lerp(40, 75, sign)} lean={lerp(0, 14, sign)} mood="worried" />
      <Fig x={1180} y={930} scale={0.82} {...RUSSIAN_OFFICER} facing={-1} lean={18} rightArm={osc(s, 1.6, 70, 85)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b40: European cities in the middle of China
const OnionChurch: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-150} y={-260} width={300} height={260} fill="#f1ede2" />
    <rect x={-60} y={-430} width={120} height={180} fill="#f1ede2" />
    <path d="M -70 -430 Q -80 -520 0 -560 Q 80 -520 70 -430 Z" fill="#2f7a6a" />
    <line x1={0} y1={-560} x2={0} y2={-620} strokeWidth={6} />
    <line x1={-20} y1={-600} x2={20} y2={-600} strokeWidth={6} />
    {[-110, 110].map((dx) => (
      <g key={dx}>
        <rect x={dx - 30} y={-330} width={60} height={80} fill="#f1ede2" />
        <path d={`M ${dx - 36} -330 Q ${dx - 40} -380 ${dx} -400 Q ${dx + 40} -380 ${dx + 36} -330 Z`} fill="#2f7a6a" />
      </g>
    ))}
    <path d="M -40 0 L -40 -100 Q 0 -150 40 -100 L 40 0 Z" fill="#5a3a22" />
    {[-110, 110].map((dx) => <rect key={dx} x={dx - 22} y={-200} width={44} height={70} rx={20} fill="#8fd0f0" />)}
  </g>
);
const russianTown = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="RUSSIAN CITIES IN THE MIDDLE OF CHINA" o={ramp(c.abs, wf(40, "European"))} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Cloud x={1600} y={140} s={1.2} />
      <OnionChurch x={960} y={760} s={0.95} />
      {[220, 1680].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 180} y={480} width={360} height={280} fill={i ? "#e8c890" : "#c9d8e8"} />
          <rect x={x - 196} y={460} width={392} height={30} fill="#8a6a4a" />
          {[0, 1, 2].map((k) => <rect key={k} x={x - 140 + k * 100} y={540} width={60} height={90} rx={6} fill="#8fd0f0" />)}
        </g>
      ))}
      <rect x={-40} y={760} width={2000} height={360} fill="#b8aa96" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={(i % 10) * 200 + (Math.floor(i / 10) % 2) * 100} cy={820 + Math.floor(i / 10) * 90} rx={60} ry={16} fill="#a8998a" stroke={INK} strokeWidth={2} />)}
      <Fig x={lerp(300, 700, Math.min(1, s / 5))} y={960} scale={0.72} outfit="frock" coat="#2a3a5a" trim={P.crimson} hat="fedora" hatColor="#3a332c" beard="full" beardColor="#6a4a2a" walk={s * 4} mood="happy" />
      <Fig x={lerp(380, 780, Math.min(1, s / 5))} y={990} scale={0.68} outfit="qipao" coat="#7a3a5a" trim="#e8c890" hat="scarf" hatColor="#d65a4a" hair="bun" hairColor="#8a5a32" walk={s * 4 + 1} mood="happy" />
      <Fig x={lerp(1700, 1300, Math.min(1, s / 5))} y={980} scale={0.7} {...MIGRANT("#4f6a8a")} holdR="pole" rightArm={160} facing={-1} walk={s * 4} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- maps
const AMUR: [number, number][] = [[113.5, 52.0], [118.0, 52.6], [122.5, 52.9], [126.0, 51.2], [127.5, 50.3], [131.0, 48.6], [135.1, 48.5], [134.3, 45.6], [132.6, 44.4], [131.9, 43.1]];
const CER: [number, number][] = [[113.5, 52.0], [117.4, 49.6], [120.0, 49.2], [123.9, 47.3], [126.6, 45.75], [129.6, 44.6], [131.15, 44.4], [131.9, 43.1]];
const SOUTH: [number, number][] = [[126.6, 45.75], [125.3, 43.9], [123.4, 41.8], [122.2, 40.6], [121.6, 38.9], [121.25, 38.8]];
const PALISADE: [number, number][] = [[119.8, 40.0], [120.7, 41.2], [121.8, 42.4], [123.0, 42.9], [124.0, 42.6], [124.6, 41.7], [124.4, 40.8], [124.1, 40.4]];
const PALISADE_NEW: [number, number][] = [[124.0, 42.6], [125.3, 43.6], [126.5, 44.4]];

export const p2: Shot[] = [
  { b: 24, kind: "draw", note: "Parchment: a cut-out map of Manchuria pulled three ways — a Qing official, a Russian officer and a Japanese officer heave on ropes; host explains", draw: tugOfWar },
  {
    b: 25,
    kind: "terrain",
    note: "3D map of Manchuria: the plain in the middle, Greater + Lesser Khingan, Changbai Mountains",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 119.5, lat: 45.4, dist: 3000, pitch: 78 },
      { at: 1, lon: 122.0, lat: 45.2, dist: 2600, pitch: 72 },
    ],
    host: "r",
    mood: "happy",
    layers: [
      { label: [124.8, 45.2], text: "BLACK-EARTH PLAINS", size: 40, t: wf(25, "black-earth") },
      { label: [119.6, 49.6], text: "GREATER KHINGAN", size: 34, t: wf(25, "Greater") },
      { label: [127.8, 49.4], text: "LESSER KHINGAN", size: 34, t: wf(25, "Lesser") },
      { label: [125.0, 41.6], text: "CHANGBAI MOUNTAINS", size: 34, t: wf(25, "Changbai") },
    ],
  },
  { b: 26, kind: "draw", note: "Cross-section: a coal seam and iron ore under the soil, forest above; a miner, a logger, a surveyor; COAL / IRON ORE / TIMBER pop up", draw: riches, sfx: [[0.3, "card"], [0.5, "card"], [0.7, "card"]] },
  { b: 27, kind: "close", note: "Host: for 200 years it was kept nearly empty — on purpose", heading: "KEPT EMPTY — ON PURPOSE", mood: "surprised" },
  { b: 28, kind: "draw", note: "1644: Manchu bannermen in yellow, white, red and blue march out through a Great Wall gate; a Manchu lord waves them on", draw: bannermen },
  { b: 29, kind: "draw", note: "The Willow Palisade: an earth bank planted with willows, a guarded gate 柳條邊, bannermen on guard, labourers dig and plant", draw: palisade },
  {
    b: 30,
    kind: "terrain",
    note: "Map: the Willow Palisade drawn across southern Manchuria; IMPERIAL HUNTING RESERVE",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.0, lat: 42.6, dist: 2400, pitch: 76 },
      { at: 1, lon: 121.4, lat: 42.4, dist: 2200, pitch: 72 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { route: PALISADE, color: "#7fd65a", dur: 2.4, dash: false, w: 9, at: 0.05 },
      { route: PALISADE_NEW, color: "#7fd65a", dur: 1.4, dash: false, w: 9, at: 0.3 },
      { label: [120.2, 41.6], text: "WILLOW PALISADE", size: 38, at: 0.15 },
      { label: [124.2, 45.4], text: "IMPERIAL HUNTING RESERVE", size: 36, t: wf(30, "hunting") },
    ],
  },
  { b: 31, kind: "draw", note: "At the palisade gate a bannerman turns back Han migrants with their bundles and carrying pole; host explains", draw: turnedBack },
  { b: 33, kind: "draw", note: "A great vault door MANCHURIA; an old Qing guard dozes on a stool; a Russian and a Japanese officer creep in from both sides", draw: vault },
  { b: 34, kind: "draw", note: "Snowy steppe: the Tsar points east, workers spike rails, a steam train rolls on; TRANS-SIBERIAN RAILWAY; TSAR NICHOLAS II", draw: transSib },
  {
    b: 36,
    kind: "terrain",
    note: "Map: the long Amur route around Manchuria vs. the shortcut straight across it, both ending at Vladivostok",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 122.5, lat: 45.0, dist: 2700, pitch: 78 },
      { at: 1, lon: 123.0, lat: 45.2, dist: 2500, pitch: 74 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { route: AMUR, color: "#e85a4a", dur: 3.0, w: 8, at: 0.02 },
      { city: [131.9, 43.1], text: "VLADIVOSTOK", at: 0.1 },
      { label: [126.6, 50.2], text: "THE LONG WAY ROUND", size: 32, at: 0.2 },
      { route: CER, color: P.gold, dur: 2.2, w: 9, t: wf(37, "Cutting") },
      { label: [121.5, 46.9], text: "THE SHORTCUT", size: 36, t: wf(37, "shaved") },
    ],
  },
  { b: 38, kind: "draw", note: "1896: at a long table a Qing official stamps a SECRET · RAILWAY RIGHTS paper while a Russian envoy leans in; host explains", draw: concession },
  {
    b: 39,
    kind: "terrain",
    note: "Map: the Chinese Eastern Railway across northern Manchuria (1896), then the southern branch down to Port Arthur (1898)",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 122.5, lat: 45.6, dist: 2700, pitch: 78 },
      { at: 1, lon: 122.0, lat: 43.2, dist: 2500, pitch: 74 },
    ],
    host: "r",
    mood: "happy",
    date: "1896–1898",
    layers: [
      { route: CER, color: P.gold, dur: 2.4, w: 9, at: 0.03 },
      { label: [122.0, 48.6], text: "CHINESE EASTERN RAILWAY", size: 36, at: 0.12 },
      { city: PL.harbin, text: "HARBIN", at: 0.2 },
      { route: SOUTH, color: "#e85a4a", dur: 2.2, w: 9, t: wf(39, "southern") },
      { city: [121.25, 38.8], text: "PORT ARTHUR", t: wf(39, "Port") },
      { label: [121.0, 37.4], text: "ICE-FREE HARBOR", size: 32, t: wf(39, "ice-free") },
    ],
  },
  { b: 40, kind: "draw", note: "A Russian street in China: onion-domed church, Russian shops, a Russian couple stroll, a Chinese porter passes", draw: russianTown },
];
