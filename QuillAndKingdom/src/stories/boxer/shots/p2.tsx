// Part 2 (2:30–5:00) = chapter 2 "The river that broke the sky": the Yellow River's jump north, floods, drought,
// Japan 1895, the Juye Incident, Jiaozhou Bay, the scramble for concessions, the cake cartoon, railways (b17–b41).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { PL } from "../kit";
import {
  Chapel, Chip, Cloud, Cracks, Fig, Ironclad, Lake, Loco, MudHouse, Narrator, Photo, Pole, Sky, Smoke, Stage, Tag, Track, Tree, Well,
  INK, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// Yellow River courses (approximate): before 1855 east to the Yellow Sea through north Jiangsu; after 1855 north-east
// across Shandong to the Bohai Gulf.
const OLD: [number, number][] = [[113.6, 34.8], [114.8, 34.9], [116.2, 34.5], [117.2, 34.3], [118.6, 33.9], [119.4, 33.9], [120.3, 34.3]];
const NEW: [number, number][] = [[113.6, 34.8], [114.8, 34.9], [115.6, 35.6], [116.3, 36.3], [117.0, 36.7], [117.9, 37.3], [118.95, 37.75]];

// ---------------------------------------------------------------- b19: the Grand Canal silts up; boats stuck, boatmen idle
const Junk: React.FC<{ x: number; y: number; s?: number; tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M -200 -40 Q -210 20 -150 30 L 150 30 Q 210 20 210 -50 Z" fill="#8a5a2b" />
    <rect x={-120} y={-110} width={150} height={70} fill="#c9a777" />
    <line x1={60} y1={-40} x2={60} y2={-300} strokeWidth={8} />
    <path d="M 64 -290 L 170 -270 L 170 -100 L 64 -90 Z" fill="#d9c9a0" />
  </g>
);
const canal = (c: Ctx) => {
  const s = c.sec;
  const mud = ramp(c.abs, wf(19, "silted"), 1.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 700]} over={<>
      <Chip text="THE GRAND CANAL" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="SILTED UP · THOUSANDS OUT OF WORK" o={ramp(c.abs, wf(19, "thousands") - 0.3)} size={26} />
    </>}>
      <Sky />
      <Cloud x={1500} y={150} />
      <Tree x={160} y={720} s={0.9} />
      <Tree x={1780} y={720} s={0.8} />
      <rect x={-60} y={700} width={2040} height={120} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      <rect x={-60} y={820} width={2040} height={140} fill={mud > 0.5 ? "#8a7a5a" : "#5fb6d8"} stroke={INK} strokeWidth={5} />
      <rect x={-60} y={820} width={2040} height={140} fill="#7a6a4a" opacity={mud} />
      <Junk x={600} y={880} s={0.6} tilt={mud * 6} />
      <Junk x={1300} y={880} s={0.55} tilt={-mud * 5} />
      <rect x={-60} y={960} width={2040} height={200} fill="#c9b98a" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={1030} scale={0.5} {...look("boatman")} pose="kneel" rightArm={osc(s, 2, 10, 30)} mood="worried" />
      <Fig x={940} y={1030} scale={0.5} {...look("boatman")} facing={-1} holdR="pole" rightArm={osc(s, 1.4, 20, 60)} lean={10} mood="worried" />
      <Fig x={lerp(1500, 1800, Math.min(1, s / 8))} y={1040} scale={0.5} {...look("farmer")} holdR="pole" rightArm={20} walk={s * 5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b20–b21: the river keeps breaking out
const Dike: React.FC<{ y: number; brk: number }> = ({ y, brk }) => (
  <g stroke={INK} strokeWidth={5}>
    <path d={`M -60 ${y} L 700 ${y} L ${700 + 30 * brk} ${y + 120} L -60 ${y + 120} Z`} fill="#b8a070" />
    <path d={`M ${960 + 200 * brk} ${y} L 1980 ${y} L 1980 ${y + 120} L ${940 + 200 * brk} ${y + 120} Z`} fill="#b8a070" />
  </g>
);
const breaks = (c: Ctx) => {
  const s = c.sec;
  const brk = Math.min(1, Math.max(0, (s - 0.6) / 1.5));
  const years = ["1882", "1883", "1887", "1890", "1892", "1895", "1898"];
  const yi = Math.min(years.length - 1, Math.floor(Math.max(0, c.abs - wf(21, "1880s")) * 1.8));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      {c.abs >= wf(21, "1880s") - 0.2 && (
        <g transform="translate(1560 160)">
          <rect x={-180} y={-70} width={360} height={130} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
          <text x={0} y={30} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={76} fill={P.crimson}>{years[yi]}</text>
        </g>
      )}
      <Tag x={700} y={140} text="BREAKING ITS BANKS AGAIN AND AGAIN" o={ramp(c.abs, wf(20, "refused") - 0.3)} size={28} />
    </>}>
      <Sky id="cxSmoke" />
      <rect x={-60} y={380} width={2040} height={320} fill="url(#cxWater)" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${-60 + ((s * 120 + k * 400) % 2200) - 200} ${470 + k * 70} q 60 -24 120 0 t 120 0`} fill="none" stroke="#cfeefc" strokeWidth={5} />)}
      <Dike y={700} brk={brk} />
      <path d={`M ${760} 700 Q ${880} ${760 + brk * 200} ${980 + brk * 300} ${820 + brk * 280} L ${700 + brk * 200} 1100 L 820 1100 Z`} fill="#4fa0c8" opacity={brk} stroke={INK} strokeWidth={4} />
      <rect x={-60} y={820} width={2040} height={300} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      <path d={`M 760 820 Q 900 ${900 + brk * 60} ${1300 + brk * 300} ${960} L ${1300 + brk * 300} 1100 L 700 1100 Z`} fill="#4fa0c8" opacity={brk * 0.9} />
      <MudHouse x={1500} y={960} s={0.5} />
      <Fig x={lerp(660, 330, Math.min(1, Math.max(0, s - 0.8) / 3))} y={1040} scale={0.48} {...look("farmWife")} facing={-1} walk={s * 6} leftArm={120} mood="surprised" />
      <Fig x={lerp(580, 200, Math.min(1, Math.max(0, s - 1) / 3))} y={1050} scale={0.48} {...look("farmer")} facing={-1} walk={s * 6} rightArm={150} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b22–b23: August 1898, the great flood; refugees
const flood = (c: Ctx) => {
  const s = c.sec;
  const lvl = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1.03} z1={1} focus={[960, 640]} over={<>
      <Chip text="AUGUST 1898" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="DOZENS OF COUNTIES UNDER WATER" o={ramp(c.abs, wf(23, "counties") - 0.3)} size={26} />
      {(() => {
        const k = popIn(c.abs, wf(23, "million") - 0.3);
        return k > 0 ? (
          <g transform={`translate(1500 200) scale(${k})`}>
            <rect x={-280} y={-90} width={560} height={190} rx={16} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={-4} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={58} fill={P.crimson}>~1 MILLION+</text>
            <text x={0} y={50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK}>REFUGEES · SOME ESTIMATES</text>
          </g>
        ) : null;
      })()}
    </>}>
      <Sky id="cxSmoke" />
      <MudHouse x={300} y={860} s={0.8} />
      <MudHouse x={760} y={850} s={0.7} c="#bf9a6a" />
      <MudHouse x={1250} y={860} s={0.75} />
      <rect x={-60} y={lerp(980, 760, lvl)} width={2040} height={600} fill="url(#cxWater)" stroke={INK} strokeWidth={5} opacity={0.92} />
      {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${((s * 90 + k * 500) % 2300) - 200} ${lerp(1000, 790, lvl) + k * 60} q 50 -20 100 0 t 100 0`} fill="none" stroke="#cfeefc" strokeWidth={5} />)}
      <Fig x={300} y={lerp(860, 676, lvl)} scale={0.42} {...look("farmWife")} leftArm={osc(s, 1, 130, 160)} mood="surprised" />
      <Fig x={1250} y={lerp(860, 676, lvl)} scale={0.42} {...look("farmer")} rightArm={osc(s, 1.2, 130, 160)} mood="surprised" />
      <Fig x={lerp(2000, 1620, Math.min(1, s / 3))} y={1040} scale={0.5} {...look("farmWife")} facing={-1} walk={s * 5} leftArm={20} mood="worried" />
      <Fig x={lerp(2100, 1770, Math.min(1, s / 3))} y={1050} scale={0.46} {...look("boatman")} facing={-1} walk={s * 5} holdR="pole" rightArm={20} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b24: bark from elm trees, grass ground into flour
const famine = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 700]} over={<Tag x={760} y={1035} text="BARK FROM ELM TREES · GRASS GROUND INTO FLOUR" o={ramp(c.abs, wf(24, "bark") - 0.3)} size={24} />}>
      <Sky id="cxDusk" />
      <Cracks y={860} />
      <g transform="translate(560 880) scale(1.3)" stroke={INK} strokeWidth={4}>
        <rect x={-30} y={-300} width={60} height={300} fill="#8a6a4a" />
        <rect x={-30} y={-160} width={60} height={90} fill="#e8d8b0" opacity={ramp(c.abs, wf(24, "bark"), 1.5)} />
        <path d="M 0 -300 Q -140 -330 -120 -420 Q -40 -480 0 -400 Q 60 -490 140 -420 Q 150 -330 0 -300 Z" fill="#7aa86a" />
      </g>
      <Fig x={730} y={980} scale={0.56} {...look("farmer")} facing={-1} holdR="hammer" rightArm={osc(s, 0.8, 70, 120)} lean={6} />
      <g transform="translate(1260 930)" stroke={INK} strokeWidth={5}>
        <circle r={90} fill="#a8a090" />
        <circle r={30} fill="#7a7262" />
        <line x1={0} y1={0} x2={Math.cos(s * 1.5) * 150} y2={Math.sin(s * 1.5) * 40} strokeWidth={10} stroke="#7a4a22" />
      </g>
      <Fig x={1420} y={1000} scale={0.54} {...look("farmWife")} facing={-1} leftArm={osc(s, 1.5, 60, 100)} lean={10} />
      <Fig x={1080} y={1010} scale={0.46} {...look("boxerYoung")} hat="none" holdR="none" rightArm={osc(s, 1.1, 20, 60)} pose="kneel" mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b26–b27: drought: a dry well, wheat that never came up
const drought = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 700]} over={<>
      <Chip text="1899 – 1900 · THE NORTH CHINA PLAIN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="WELLS DRIED TO CRACKS · NO WINTER WHEAT" o={ramp(c.abs, wf(27, "Wells") - 0.3)} size={26} />
    </>}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#f7c66a" />
      <circle cx={1580} cy={200} r={110 + 6 * Math.sin(s * 2)} fill="#fff2b0" stroke={INK} strokeWidth={5} />
      <Cracks y={760} c="#d7a96e" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${120 + i * 130} 880 q -10 -40 -30 -50 M ${120 + i * 130} 880 q 10 -30 26 -40`} fill="none" stroke="#a88a4a" strokeWidth={4} />)}
      <Well x={760} y={950} s={0.9} />
      <Fig x={980} y={1010} scale={0.56} {...look("farmer")} facing={-1} rightArm={osc(s, 1.4, 70, 110)} lean={12} mood="worried" />
      <Fig x={420} y={1010} scale={0.52} {...look("farmWife")} pose="kneel" leftArm={osc(s, 1.7, 30, 80)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b28–b29: praying for rain; the world out of balance
const rainPrayer = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<>
      <Tag x={760} y={140} text="A SIGN: THE WORLD OUT OF BALANCE" o={ramp(c.abs, wf(29, "sign") - 0.3)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <Sky id="cxDusk" />
      <g transform="translate(860 880)" stroke={INK} strokeWidth={5}>
        <rect x={-300} y={-260} width={600} height={260} fill="#c0392b" />
        <path d="M -360 -250 Q 0 -360 360 -250 L 330 -300 Q 0 -400 -330 -300 Z" fill="#f2b632" />
        <rect x={-80} y={-170} width={160} height={170} fill="#3a2a1e" />
        <text x={0} y={-200} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={40} fill="#f7d36a" stroke="none">龍王廟</text>
      </g>
      <Cracks y={880} />
      {[0, 1, 2].map((k) => <path key={k} d={`M ${820 + k * 40} 840 q ${12 * Math.sin(s * 2 + k)} -40 0 -80 q ${-12 * Math.sin(s * 2 + k)} -40 0 -80`} fill="none" stroke="#b8b0a8" strokeWidth={5} opacity={0.7} />)}
      <Fig x={480} y={1010} scale={0.54} {...look("farmer")} pose="kneel" lean={osc(s, 2, 0, 6)} rightArm={osc(s, 2, 60, 100)} holdR="none" />
      <Fig x={680} y={1010} scale={0.54} {...look("farmWife")} pose="kneel" lean={osc(s, 2, 0, 6, 1)} leftArm={osc(s, 2, 60, 100, 1)} />
      <Fig x={1150} y={1010} scale={0.54} {...look("magistrate")} holdR="lantern" rightArm={osc(s, 1.6, 40, 70)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b31: 1895, Japan sinks the Qing fleet
const war1895 = (c: Ctx) => {
  const s = c.sec;
  const sink = ramp(c.abs, wf(31, "shattered") + 0.3, 2.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="1895 · THE SINO-JAPANESE WAR" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="CHINA'S MODERN FLEET AND ARMY SHATTERED" o={ramp(c.abs, wf(31, "shattered") - 0.2)} size={26} />
    </>}>
      <Sky id="cxSmoke" />
      <Lake y={700} sec={s} h={500} />
      <g transform={`translate(0 ${sink * 160}) rotate(${sink * 8} 520 700)`}>
        <Ironclad x={520} y={720} s={0.6} flag="qing" smoke={1 - sink} sec={s} />
      </g>
      <Smoke x={520} y={620} s={0.7 * sink} sec={s} />
      <Ironclad x={1400} y={740} s={0.6} facing={-1} flag="jp" sec={s} hull="#2a2e36" />
      <rect x={-60} y={880} width={2040} height={300} fill="url(#cxWater)" opacity={0.6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b31 (second half): a Chinese print of the 1894–95 war (archive)
const warPrint = (c: Ctx) => (
  <Photo c={c} img="war1894_print.jpg" cap="A CHINESE PRINT OF THE 1894–95 WAR" sub="woodblock print, 1894 · Commons, public domain" w={1120} h={640} x={820} focus={[0.5, 0.55]} zoom={1.12} mood="grumpy" />
);

// ---------------------------------------------------------------- b32: European creditors circle a bankrupt estate
const creditors = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 640]} over={<Narrator c={c} mood="smug" />}>
      <rect x={-60} y={-60} width={2040} height={1200} fill="#4a3a36" />
      <rect x={-60} y={880} width={2040} height={300} fill="#6a4a3a" stroke={INK} strokeWidth={5} />
      <g transform="translate(860 760)" stroke={INK} strokeWidth={5}>
        <ellipse rx={380} ry={70} fill="#8a5a3a" />
        <path d="M -150 -40 Q -60 -90 40 -60 Q 150 -80 170 -10 Q 90 40 -40 30 Q -150 20 -150 -40 Z" fill="#f2c41f" />
        <text x={10} y={-10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} stroke="none">CHINA</text>
      </g>
      {["diplomat", "ketteler", "macdonald", "ruSailor"].map((k, i) => {
        const a = (s * 0.35 + i * 1.57) % (2 * Math.PI);
        const x = 860 + Math.cos(a) * 560;
        return <Fig key={k} x={x} y={960 + Math.sin(a) * 20} scale={0.5} {...look(k as "diplomat")} facing={Math.sin(a) > 0 ? -1 : 1} walk={s * 5} rightArm={60} />;
      })}
      <Tag x={860} y={140} text="CREDITORS CIRCLING A BANKRUPT ESTATE" o={ramp(c.abs, wf(32, "creditors") - 0.3)} size={28} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b33–b34: the Juye Incident, November 1897
const juye = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="JUYE · SOUTHERN SHANDONG · NOV 1897" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="TWO GERMAN MISSIONARIES KILLED BY ARMED MEN" o={ramp(c.abs, wf(33, "murdered") - 0.3)} size={24} />
    </>}>
      <Sky id="cxNight" />
      <circle cx={260} cy={180} r={60} fill="#fff6d8" stroke={INK} strokeWidth={4} />
      <Chapel x={960} y={880} s={1.0} />
      <circle cx={960} cy={740} r={120} fill="url(#cxLamp)" />
      <rect x={-60} y={880} width={2040} height={300} fill="#6a6a5a" stroke={INK} strokeWidth={5} />
      <g opacity={0.85}>
        {[0, 1, 2].map((i) => <Fig key={i} x={lerp(1900, 1350 + i * 110, Math.min(1, s / 4))} y={1010} scale={0.5} {...look("boxerSpear")} hat="none" facing={-1} walk={s < 4 ? s * 5 : undefined} holdR={i === 1 ? "torch" : "spear"} rightArm={i === 1 ? 120 : 20} />)}
      </g>
      <Fig x={560} y={1010} scale={0.52} {...look("priest")} rightArm={osc(s, 1.6, 40, 70)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b36: a 99-year lease, railways, mines
const lease = (c: Ctx) => (
  <Stage c={c} z0={1} z1={1.03} over={<Narrator c={c} mood="grumpy" />}>
    <rect x={-60} y={-60} width={2040} height={1200} fill={P.parch} />
    <g transform="translate(560 540)" stroke={INK} strokeWidth={6}>
      <rect x={-330} y={-380} width={660} height={760} rx={10} fill="#f7ecc8" />
      <text x={0} y={-290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={INK} stroke="none">LEASE · 1898</text>
      <text x={0} y={-160} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={120} fill={P.crimson} stroke="none">99</text>
      <text x={0} y={-90} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK} stroke="none">YEARS</text>
      <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#6b5536" stroke="none">JIAOZHOU BAY → GERMANY</text>
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-250} y1={60 + i * 50} x2={250} y2={60 + i * 50} stroke="#c9b98a" strokeWidth={4} />)}
      <circle cx={170} cy={290} r={54} fill={P.crimson} opacity={ramp(c.abs, wf(36, "forced"), 0.4)} />
    </g>
    {[["railways", "train", "RAILWAYS"], ["mines", "mountain", "MINES"]].map(([w, ic, label], i) => {
      const k = popIn(c.abs, wf(36, w));
      return k > 0 ? (
        <g key={w} transform={`translate(${1150 + i * 380} 470) scale(${k})`}>
          <circle r={130} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
          <Icon name={ic as "train"} x={0} y={-6} size={170} />
          <rect x={-130} y={146} width={260} height={56} rx={10} fill={INK} />
          <text y={186} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.goldLight}>{label}</text>
        </g>
      ) : null;
    })}
  </Stage>
);

// ---------------------------------------------------------------- b40: the cake cartoon (Le Petit Journal, 1898)
const cake = (c: Ctx) => (
  <Photo c={c} img="cake_cartoon.jpg" cap="'IN CHINA · THE CAKE OF KINGS… AND OF EMPERORS'" sub="Henri Meyer, Le Petit Journal, January 1898 · public domain" w={760} h={880} x={760} focus={[0.5, 0.45]} zoom={1.15} mood="smug" />
);

// ---------------------------------------------------------------- b41: railway + telegraph across fields and graves
const progress = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={760} y={140} text="TO DIPLOMATS: PROGRESS" o={ramp(c.abs, wf(41, "progress") - 0.3)} size={30} dark={false} />}>
      <Sky />
      <Cloud x={300} y={160} />
      {[300, 760, 1220, 1680].map((x) => <Pole key={x} x={x} y={800} s={0.75} />)}
      <path d="M -60 500 Q 300 510 300 486 Q 530 520 760 486 Q 990 520 1220 486 Q 1450 520 1680 486 Q 1830 510 1980 500" fill="none" stroke="#3a3a3a" strokeWidth={3} />
      <rect x={-60} y={800} width={2040} height={360} fill="#b9c77a" stroke={INK} strokeWidth={5} />
      <Track y={860} />
      <Loco x={lerp(-300, 1500, c.t)} y={860} s={0.6} sec={s} />
      {[[400, 980], [1100, 990], [1600, 985]].map(([x, y], i) => (
        <g key={i} stroke={INK} strokeWidth={4}>
          <path d={`M ${x - 70} ${y} Q ${x} ${y - 70} ${x + 70} ${y} Z`} fill="#9aaa6a" />
          <rect x={x - 12} y={y - 80} width={24} height={44} fill="#d8d0bf" />
        </g>
      ))}
      <Fig x={900} y={1040} scale={0.5} {...look("diplomat")} rightArm={osc(s, 1.4, 70, 110)} mood="happy" holdR="papers" />
    </Stage>
  );
};

// ---------------------------------------------------------------- the shot list (Part 2)
export const p2: Shot[] = [
  {
    b: 17,
    kind: "terrain",
    note: "3D map: the Yellow River's old course east to the Yellow Sea (before 1855), then the 1855 breach and the new course north-east across Shandong to the Bohai",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 117.0, lat: 35.4, dist: 1600, pitch: 64 },
      { at: 1, lon: 117.2, lat: 35.8, dist: 1500, pitch: 60 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { river: OLD, dur: 2.0, w: 9, at: 0.05, out: 0.6 },
      { label: [118.6, 33.5], text: "BEFORE 1855", size: 30, at: 0.1, out: 0.6 },
      { pin: PL.tongwaxiang, title: "1855", sub: "THE DIKES BURST", t: wf(18, "1855"), box: [113.6, 33.6] },
      { river: NEW, dur: 2.5, w: 11, t: wf(18, "swung") },
      { label: [115.4, 37.2], text: "THE NEW COURSE", size: 30, t: wf(18, "carving") },
      { city: PL.jinan, text: "JINAN", t: wf(18, "Shandong") },
    ],
  },
  { b: 19, kind: "draw", note: "The Grand Canal silts to mud; junks tilt and stick; boatmen sit idle, one leaves with his pole; SILTED UP · THOUSANDS OUT OF WORK", draw: canal },
  { b: 20, kind: "draw", note: "The river behind a dike; the dike breaks and water floods the fields; a couple runs; year counter 1882 … 1898; BREAKING ITS BANKS AGAIN AND AGAIN", draw: breaks },
  { b: 22, kind: "draw", note: "August 1898: water rises over a mud village; people on the roofs wave; refugees walk away; DOZENS OF COUNTIES; ~1 MILLION+ REFUGEES · SOME ESTIMATES", draw: flood, sfx: [[0.6, "card"]] },
  { b: 24, kind: "draw", note: "Famine: a man strips bark from an elm; a woman grinds grass at a stone mill; BARK FROM ELM TREES · GRASS GROUND INTO FLOUR", draw: famine },
  { b: 25, kind: "close", note: "Host: and then the rain stopped", heading: "THEN THE RAIN STOPPED", mood: "grumpy" },
  { b: 26, kind: "draw", note: "Drought 1899–1900: a blazing sun, cracked earth, dead wheat shoots; a farmer peers into a dry well; WELLS DRIED TO CRACKS · NO WINTER WHEAT", draw: drought },
  { b: 28, kind: "draw", note: "Villagers kneel and burn incense at a Dragon King temple; a magistrate brings a lantern; host; A SIGN: THE WORLD OUT OF BALANCE", draw: rainPrayer },
  { b: 30, kind: "close", note: "Host: you did not have to look far to find something alien", heading: "SOMETHING ALIEN", mood: "smug" },
  { b: 31, kind: "draw", note: "Archive: a Chinese woodblock print of the 1894–95 war with Japan (Commons PD), framed; host", draw: warPrint, sfx: [[0.02, "archive"]] },
  { b: 31, w: 11, kind: "draw", note: "1895: a Japanese ironclad; a Qing warship sinks in smoke; CHINA'S MODERN FLEET AND ARMY SHATTERED", draw: war1895 },
  { b: 32, kind: "draw", note: "Four foreign envoys walk in a circle around a table with a map of China; host; CREDITORS CIRCLING A BANKRUPT ESTATE", draw: creditors },
  { b: 33, kind: "draw", note: "Juye, Nov 1897: a mission chapel at night, a priest; armed men approach with spears and a torch (no killing shown); TWO GERMAN MISSIONARIES KILLED", draw: juye },
  {
    b: 35,
    kind: "terrain",
    note: "3D map: German warships to Jiaozhou Bay (Qingdao), Nov 1897; host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 120.0, lat: 36.2, dist: 1200, pitch: 64 },
      { at: 1, lon: 120.3, lat: 36.1, dist: 1000, pitch: 60 },
    ],
    host: "r",
    mood: "grumpy",
    layers: [
      { route: [[123.5, 34.8], [121.6, 35.4], [120.6, 35.9], PL.qingdao], color: P.crimson, dur: 2.2, w: 10, at: 0.05 },
      { pin: PL.qingdao, title: "JIAOZHOU BAY", sub: "SEIZED BY GERMANY · 1897", at: 0.45 },
    ],
  },
  { b: 36, kind: "draw", note: "A lease document: 99 YEARS · JIAOZHOU BAY → GERMANY; RAILWAYS and MINES pop; host", draw: lease, sfx: [[0.4, "card"], [0.75, "card"]] },
  {
    b: 37,
    kind: "terrain",
    note: "3D map of the coast: the scramble for concessions 1898 — Qingdao (Germany), Port Arthur (Russia), Weihaiwei (Britain), Guangzhouwan (France); host",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 118.5, lat: 33.0, dist: 3400, pitch: 60 },
      { at: 1, lon: 117.5, lat: 31.0, dist: 3800, pitch: 56 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { pin: PL.qingdao, title: "GERMANY", sub: "QINGDAO", at: 0.02, box: [127.0, 33.6] },
      { pin: PL.portArthur, title: "RUSSIA", sub: "PORT ARTHUR", t: wf(38, "Russia"), box: [112.5, 41.0] },
      { pin: PL.weihaiwei, title: "BRITAIN", sub: "WEIHAIWEI", t: wf(38, "Britain"), box: [129.0, 40.5] },
      { pin: PL.guangzhouwan, title: "FRANCE", sub: "GUANGZHOUWAN", t: wf(39, "France") },
    ],
  },
  { b: 40, kind: "draw", note: "Archive: Henri Meyer's 1898 Le Petit Journal cartoon — kings and emperors carving the China cake (Commons PD), framed; host", draw: cake, sfx: [[0.02, "archive"]] },
  { b: 41, kind: "draw", note: "A train runs along new tracks past grave mounds; telegraph poles and wires; a diplomat beams; TO DIPLOMATS: PROGRESS", draw: progress },
];

void Smoke; void Icon;
