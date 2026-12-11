// Part 3 (5:00–7:30): chapter 1 continued, b41 → b60 (Harbin, Russia's troops, Japan's fear, 1904–05, Portsmouth, Mantetsu,
// the railway zone, the Kwantung Army, the great migration north). Host in about half the part.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import { Chip, Cloud, Fig, INK, Narrator, Rails, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- looks
const RUS_SOLDIER = { outfit: "uniform" as const, coat: "#d8d2c0", trim: P.crimson, hat: "fur" as const, hatColor: "#3a2a1c", beard: "moustache" as const, beardColor: "#6a4a2a", holdR: "rifle" as const, rightArm: 12, mood: "stern" as const };
const JP1904 = { outfit: "uniform" as const, coat: "#1f2a4a", trim: P.gold, hat: "peaked" as const, hatColor: "#1f2a4a", hatBand: P.gold, holdR: "rifle" as const, rightArm: 12, mood: "stern" as const };
const SAMURAI = { outfit: "gown" as const, coat: "#3a3a5a", trim: "#e9dcc0", hair: "bun" as const, holdR: "gunto" as const, rightArm: 20, mood: "stern" as const };
const DIPLOMAT = (c: string, t: string) => ({ outfit: "suit" as const, coat: c, trim: t, hair: "parted" as const, beard: "moustache" as const, mood: "calm" as const });
const HAN = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "queue" as const, mood: "calm" as const });

const Sky: React.FC = () => <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />;

/** a simple warship, side view, bow toward +x; waterline at y */
const Warship: React.FC<{ x: number; y: number; s?: number; c?: string; smoke?: boolean; sec?: number }> = ({ x, y, s = 1, c = "#5a6470", smoke = true, sec = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    {smoke && [0, 1, 2].map((i) => <circle key={i} cx={-60 - i * 50 - (sec * 30) % 50} cy={-250 - i * 30} r={26 + i * 10} fill="#9a9aa2" opacity={0.6 - i * 0.15} strokeWidth={3} />)}
    <path d="M -320 0 L 300 0 L 360 -70 L -340 -70 Z" fill={c} />
    <rect x={-200} y={-130} width={300} height={60} fill={c} />
    <rect x={-120} y={-190} width={120} height={60} fill={c} />
    {[-90, -20].map((dx) => <rect key={dx} x={dx} y={-260} width={30} height={70} fill="#3a3a40" />)}
    <line x1={100} y1={-100} x2={230} y2={-110} strokeWidth={10} />
    <line x1={-200} y1={-100} x2={-300} y2={-110} strokeWidth={10} />
    {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-260 + i * 70} cy={-38} r={8} fill="#cfeaf6" strokeWidth={3} />)}
  </g>
);

// ---------------------------------------------------------------- b41: Harbin — onion domes, cobbles, banks, Cyrillic signs
const harbin = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[860, 600]} over={<>
      <Chip text="HARBIN · FROM 1898" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="ONION DOMES · COBBLESTONES · RUSSIAN BANKS" o={ramp(c.abs, wf(41, "onion-domed"))} size={24} />
      <Narrator c={c} side="r" mood="happy" />
    </>}>
      <Sky />
      <Cloud x={420} y={150} s={1.1} />
      {/* cathedral */}
      <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <rect x={180} y={420} width={360} height={340} fill="#c9783a" />
        <rect x={290} y={300} width={140} height={130} fill="#c9783a" />
        <path d="M 270 300 Q 270 190 360 150 Q 450 190 450 300 Z" fill="#2f7a6a" />
        <line x1={360} y1={150} x2={360} y2={90} strokeWidth={6} />
        <line x1={340} y1={110} x2={380} y2={110} strokeWidth={6} />
        {[230, 490].map((x) => <path key={x} d={`M ${x - 40} 420 Q ${x - 40} 350 ${x} 330 Q ${x + 40} 350 ${x + 40} 420 Z`} fill="#2f7a6a" />)}
        <path d="M 320 760 L 320 640 Q 360 600 400 640 L 400 760 Z" fill="#5a3a22" />
      </g>
      {/* the bank with its Cyrillic sign */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={760} y={440} width={460} height={320} fill="#e8dcc0" />
        <path d="M 740 440 L 990 360 L 1240 440 Z" fill="#d8c8a0" />
        {[800, 880, 1100, 1180].map((x) => <rect key={x} x={x - 14} y={520} width={28} height={240} fill="#f6efe0" />)}
        <rect x={860} y={460} width={260} height={50} rx={6} fill="#1f3a6a" />
        <text x={990} y={496} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={P.goldLight} stroke="none">БАНКЪ</text>
        <rect x={950} y={620} width={80} height={140} fill="#5a3a22" />
      </g>
      {/* street sign on a post */}
      <g stroke={INK} strokeWidth={4} opacity={ramp(c.abs, wf(41, "Cyrillic") - 0.2)}>
        <line x1={1360} y1={760} x2={1360} y2={560} strokeWidth={8} />
        <rect x={1290} y={540} width={220} height={50} rx={6} fill="#1f3a6a" />
        <text x={1400} y={575} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={24} fill="#fbfaf6" stroke="none">КИТАЙСКАЯ</text>
      </g>
      <rect x={-40} y={760} width={2000} height={360} fill="#a8998a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 36 }, (_, i) => <ellipse key={i} cx={(i % 12) * 170 + (Math.floor(i / 12) % 2) * 85} cy={810 + Math.floor(i / 12) * 90} rx={52} ry={15} fill="#988a7a" stroke={INK} strokeWidth={2} />)}
      {/* a banker counts coins, a lady strolls, a droshky driver walks his load */}
      <Fig x={1000} y={900} scale={0.66} outfit="frock" coat="#2a2a30" trim={P.crimson} hair="western" hairColor="#5a4030" beard="full" beardColor="#5a4030" holdR="papers" rightArm={osc(s, 1.6, 70, 95)} mood="smug" />
      <Fig x={lerp(200, 640, Math.min(1, s / 9))} y={960} scale={0.68} outfit="qipao" coat="#5a2a4a" trim="#e8c890" hat="scarf" hatColor="#f1ede2" hair="bun" hairColor="#c8904a" walk={s * 4} mood="happy" />
      <Fig x={lerp(1640, 1240, Math.min(1, s / 9))} y={980} scale={0.68} {...HAN("#4f6a8a")} holdR="pole" rightArm={160} facing={-1} walk={s * 4} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b42: tens of thousands of troops guard the tracks
const guards = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="TENS OF THOUSANDS OF RUSSIAN TROOPS · ON QING SOIL" o={ramp(c.abs, wf(42, "tens"))} size={26} />}>
      <Sky />
      <rect x={-40} y={600} width={2000} height={540} fill="#c9b86a" />
      <Rails y={720} />
      <SteamTrain x={lerp(-200, 2400, Math.min(1, s / 5))} y={740} s={0.38} sec={s} coaches={3} />
      {Array.from({ length: 7 }, (_, i) => (
        <Fig key={i} x={((i * 280 + s * 60) % 2100) - 90} y={960} scale={0.62} {...RUS_SOLDIER} walk={s * 5 + i} facing={1} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b44: Meiji Japan — feudal islands to industrial power
const meiji = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(44, "transforming") - 0.3, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="MEIJI JAPAN · 1868 →" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      {/* left: feudal Japan */}
      <rect x={60} y={170} width={820} height={780} rx={18} fill="#e8d8b0" stroke={INK} strokeWidth={6} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={300} y={430} width={340} height={220} fill="#f6efe0" />
        <path d="M 250 440 Q 470 360 690 440 Z" fill="#3d4a5c" />
        <path d="M 300 360 Q 470 290 640 360 L 600 380 L 340 380 Z" fill="#3d4a5c" />
      </g>
      <Fig x={300} y={880} scale={0.72} {...SAMURAI} rightArm={osc(s, 1.8, 20, 40)} />
      <Fig x={620} y={880} scale={0.66} {...HAN("#6a5a48")} hair="bun" holdR="hoe" rightArm={osc(s, 1.2, 40, 70)} lean={osc(s, 1.2, 4, 16)} />
      <text x={470} y={935} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>1868 · FEUDAL ISLANDS</text>
      {/* arrow */}
      <path d="M 900 560 L 1000 560 L 1000 530 L 1050 580 L 1000 630 L 1000 600 L 900 600 Z" fill={P.crimson} stroke={INK} strokeWidth={5} />
      {/* right: industrial power */}
      <g opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
        <rect x={1060} y={170} width={820} height={780} rx={18} fill="#cfe0ec" stroke={INK} strokeWidth={6} />
        <g stroke={INK} strokeWidth={5}>
          <rect x={1300} y={420} width={420} height={230} fill="#9a5a3a" />
          {[1340, 1440, 1540].map((x) => <rect key={x} x={x} y={250} width={44} height={180} fill="#6a3a2a" />)}
          {[1360, 1460, 1560].map((x, i) => <circle key={x} cx={x + 10 * i} cy={210 - ((s * 30 + i * 20) % 60)} r={26} fill="#9a9aa2" opacity={0.6} strokeWidth={3} />)}
        </g>
        <Fig x={1200} y={880} scale={0.7} {...JP1904} walk={s * 5} />
        <Fig x={1650} y={880} scale={0.66} {...HAN("#4f6a8a")} hair="parted" pose="kneel" holdR="hammer" rightArm={osc(s, 0.7, 70, 150)} lean={14} facing={-1} />
        <text x={1470} y={935} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>1900 · INDUSTRIAL POWER</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b46: Manchuria and Korea — a dagger pointed at Tokyo
type LL = [number, number];
const pj = ([lon, lat]: LL): [number, number] => [80 + (lon - 112) * 52, (52.5 - lat) * 52];
const poly = (pts: LL[]) => pts.map((p, i) => `${i ? "L" : "M"} ${pj(p)[0].toFixed(0)} ${pj(p)[1].toFixed(0)}`).join(" ") + " Z";
const MAINLAND: LL[] = [[108, 56], [142, 56], [140.6, 48.5], [138.2, 46.4], [135.3, 43.7], [132.0, 43.2], [130.6, 42.3], [129.7, 42.4], [128.2, 41.9], [126.0, 41.4], [124.6, 40.0], [122.3, 40.5], [121.1, 38.9], [121.9, 40.6], [121.0, 40.9], [119.5, 39.9], [118.5, 39.2], [117.7, 38.9], [118.9, 37.5], [120.7, 37.8], [122.5, 37.0], [120.3, 36.0], [119.2, 34.8], [120.8, 32.0], [121.9, 30.9], [121.5, 28.5], [108, 28.5]];
const KOREA: LL[] = [[124.6, 40.0], [126.0, 41.4], [128.2, 41.9], [129.7, 42.4], [130.6, 42.3], [129.6, 40.9], [128.4, 38.6], [129.4, 37.0], [129.3, 35.3], [128.4, 34.8], [126.5, 34.4], [126.3, 35.6], [126.7, 37.0], [126.0, 37.7], [125.3, 37.7], [124.7, 38.2], [125.4, 39.3]];
const HONSHU: LL[] = [[130.9, 34.0], [132.4, 34.2], [134.0, 34.6], [135.3, 34.6], [135.1, 33.8], [136.8, 34.3], [137.2, 34.7], [138.8, 34.6], [139.8, 35.0], [140.9, 35.7], [140.6, 36.9], [141.0, 38.3], [141.5, 39.4], [141.6, 40.6], [140.3, 41.2], [139.9, 40.0], [140.0, 39.0], [139.3, 38.0], [138.5, 37.4], [137.3, 36.8], [136.7, 37.3], [136.0, 36.0], [135.5, 35.6], [133.0, 35.6], [131.4, 34.5]];
const KYUSHU: LL[] = [[129.9, 33.5], [130.9, 33.9], [131.6, 33.2], [131.4, 31.4], [130.6, 31.2], [130.2, 32.1], [129.7, 32.8]];
const SHIKOKU: LL[] = [[132.6, 33.9], [134.2, 34.2], [134.7, 33.8], [133.6, 33.4], [132.9, 32.8]];
const HOKKAIDO: LL[] = [[140.0, 41.5], [141.2, 41.8], [143.2, 42.0], [145.5, 43.3], [144.3, 44.1], [141.6, 45.4], [141.4, 43.8], [140.4, 43.2]];
const dagger = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(46, "dagger") - 0.4, 0.8);
  const [tx, ty] = pj([139.7, 35.7]);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 600]} over={<>
      <Tag x={760} y={1035} text="'A DAGGER POINTED AT THE HEART OF TOKYO'" o={ramp(c.abs, wf(46, "dagger"))} size={26} />
      <Narrator c={c} side="l" mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#8fc8e8" />
      <path d={poly(MAINLAND)} fill="#e8d8a8" stroke={INK} strokeWidth={5} />
      <path d={poly(KOREA)} fill="#f0c890" stroke={INK} strokeWidth={5} />
      {[HONSHU, KYUSHU, SHIKOKU, HOKKAIDO].map((p, i) => <path key={i} d={poly(p)} fill="#f2a6a0" stroke={INK} strokeWidth={5} />)}
      <circle cx={tx} cy={ty} r={14} fill={P.crimson} stroke={INK} strokeWidth={4} />
      <text x={tx + 22} y={ty + 46} fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>TOKYO</text>
      <text x={pj([124.5, 47.2])[0]} y={pj([124.5, 47.2])[1]} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>MANCHURIA</text>
      <text x={pj([127.6, 38.6])[0]} y={pj([127.6, 38.6])[1]} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>KOREA</text>
      {/* the dagger: hilt in Manchuria, blade down Korea, aimed at Tokyo */}
      {k > 0 && (() => {
        const [hx, hy] = pj([126.2, 45.0]);
        const ang = (Math.atan2(ty - hy, tx - hx) * 180) / Math.PI;
        const len = Math.hypot(tx - hx, ty - hy) * 0.78 * k;
        return (
          <g transform={`translate(${hx} ${hy}) rotate(${ang})`} stroke={INK} strokeWidth={5} opacity={0.9}>
            <rect x={-70} y={-14} width={70} height={28} rx={8} fill="#5a3a22" />
            <rect x={-6} y={-40} width={20} height={80} rx={6} fill={P.gold} />
            <path d={`M 14 -20 L ${len} 0 L 14 20 Z`} fill="#dfe5ea" />
          </g>
        );
      })()}
      <Fig x={760} y={1000} scale={0.62} {...JP1904} holdR="papers" rightArm={osc(s, 1.4, 120, 140)} mood="worried" facing={-1} />
      <Fig x={940} y={1010} scale={0.6} {...JP1904} hat="peaked" holdR="none" rightArm={95} leftArm={14} mood="surprised" facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b47: February 1904 — torpedoes at Port Arthur
const torpedo = (c: Ctx) => {
  const s = c.sec;
  const boom = ramp(c.abs, wf(47, "torpedo") + 0.6, 0.3);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1300, 620]} over={<Chip text="PORT ARTHUR · FEBRUARY 1904" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 380} r={2.5} fill="#fff" opacity={0.7} />)}
      <path d="M -40 560 L 300 470 L 600 540 L 900 500 L 900 640 L -40 640 Z" fill="#2a2a3a" stroke={INK} strokeWidth={4} />
      <rect x={-40} y={640} width={2000} height={500} fill="#1d2a4a" />
      <Warship x={1200} y={700} s={0.8} c="#4a5460" sec={s} />
      <Warship x={1700} y={720} s={0.6} c="#4a5460" sec={s} />
      {/* Japanese torpedo boats and their wakes */}
      {[0, 1].map((i) => {
        const bx = lerp(-200, 360 + i * 160, Math.min(1, s / 3));
        return (
          <g key={i} transform={`translate(${bx} ${880 + i * 90}) scale(0.55)`} stroke={INK} strokeWidth={5}>
            <path d="M -200 0 L 200 0 L 240 -40 L -220 -40 Z" fill="#3a3a44" />
            <rect x={-60} y={-90} width={90} height={50} fill="#3a3a44" />
            <rect x={-30} y={-140} width={20} height={50} fill="#2a2a30" />
            <path d={`M -220 -10 L -${420 + (s * 120) % 80} -10`} stroke="#cfe0f0" strokeWidth={10} opacity={0.6} />
          </g>
        );
      })}
      {s > 1.4 && [0, 1].map((i) => {
        const k = Math.min(1, (s - 1.4 - i * 0.3) / 1.6);
        if (k <= 0) return null;
        return <line key={i} x1={lerp(560, 1080, k) - 60} y1={lerp(880 + i * 90, 730, k)} x2={lerp(560, 1080, k)} y2={lerp(880 + i * 90, 730, k)} stroke="#ffffff" strokeWidth={8} strokeLinecap="round" opacity={0.85} />;
      })}
      {boom > 0 && (
        <g opacity={1 - Math.max(0, (c.abs - wf(47, "torpedo") - 1.6) / 1.2)}>
          <circle cx={1150} cy={680} r={70 + boom * 90} fill="url(#mkGlow)" />
          <path d="M 1150 600 L 1180 650 L 1240 640 L 1195 680 L 1230 730 L 1160 705 L 1120 760 L 1120 700 L 1060 690 L 1110 660 Z" fill="#ffb347" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b48: nineteen months of trench warfare
const trenches = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={150} text="19 MONTHS · A DRESS REHEARSAL FOR WORLD WAR I" o={ramp(c.abs, wf(48, "dress") - 0.5)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b0a0" />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={300 + i * 360 + Math.sin(s + i) * 20} cy={300 + (i % 2) * 60} r={80 + (i % 3) * 30} fill="#8a8478" opacity={0.5} />)}
      <rect x={-40} y={560} width={2000} height={600} fill="#8a7a5a" />
      {/* two trench lines facing each other across no-man's-land */}
      <path d="M -40 640 L 760 640 L 760 720 L -40 720 Z" fill="#5a4a32" stroke={INK} strokeWidth={5} />
      <path d="M 1160 640 L 1960 640 L 1960 720 L 1160 720 Z" fill="#5a4a32" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${800 + i * 25} 660 l 10 -16 l 10 16`} fill="none" stroke="#3a3a3a" strokeWidth={3} />)}
      {[120, 360, 600].map((x, i) => (
        <g key={x}>
          <Fig x={x} y={760} scale={0.6} {...JP1904} rightArm={90} facing={1} lean={osc(s, 1.2 + i * 0.2, 4, 12)} mood="angry" />
          {Math.floor(s * 1.5 + i) % 3 === 0 && <circle cx={x + 150} cy={655} r={16} fill="#fff3c4" opacity={0.8} />}
        </g>
      ))}
      {[1320, 1560, 1800].map((x, i) => (
        <g key={x}>
          <Fig x={x} y={760} scale={0.6} {...RUS_SOLDIER} rightArm={90} facing={-1} lean={osc(s, 1.3 + i * 0.2, 4, 12)} mood="angry" />
          {Math.floor(s * 1.5 + i + 1) % 3 === 0 && <circle cx={x - 150} cy={655} r={16} fill="#fff3c4" opacity={0.8} />}
        </g>
      ))}
      <rect x={-40} y={760} width={2000} height={400} fill="#7a6a4a" stroke={INK} strokeWidth={5} />
      <Tag x={380} y={900} text="JAPAN" size={24} dark={false} />
      <Tag x={1560} y={900} text="RUSSIA" size={24} dark={false} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b50: the Treaty of Portsmouth
const portsmouth = (c: Ctx) => {
  const s = c.sec;
  const sign = ramp(c.abs, c.from + 1.6, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Chip text="PORTSMOUTH, NEW HAMPSHIRE · SEPTEMBER 1905" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="MANCHURIA: STILL CHINESE SOIL" o={ramp(c.abs, wf(50, "legally"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8c8a8" />
      {[300, 960, 1620].map((x) => <rect key={x} x={x - 120} y={140} width={240} height={360} rx={10} fill="#bfe0f2" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={820} width={2000} height={320} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={460} y={700} width={1000} height={40} rx={8} fill="#8a5a2b" />
        <rect x={500} y={740} width={30} height={160} fill="#6a4020" />
        <rect x={1390} y={740} width={30} height={160} fill="#6a4020" />
        <rect x={860} y={652} width={200} height={56} fill="#fbf6e6" strokeWidth={4} />
      </g>
      {sign > 0.5 && <circle cx={1020} cy={690} r={12} fill={P.crimson} stroke={INK} strokeWidth={3} />}
      <Fig x={620} y={930} scale={0.8} {...DIPLOMAT("#24222a", "#5a5a64")} glasses holdR="brush" rightArm={lerp(30, 70, sign)} lean={lerp(0, 12, sign)} mood="smug" />
      <Fig x={1300} y={930} scale={0.8} {...DIPLOMAT("#2a3a5a", P.crimson)} beard="full" beardColor="#8a6a4a" facing={-1} rightArm={osc(s, 1.6, 30, 60)} mood="worried" />
      <Fig x={960} y={1000} scale={0.7} {...DIPLOMAT("#3a3a40", "#2a55b8")} glasses rightArm={osc(s, 2, 100, 130)} mood="happy" />
      <Tag x={620} y={600} text="JAPAN" size={22} />
      <Tag x={1300} y={600} text="RUSSIA" size={22} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b52: a railroad on paper, a government in practice
const twoFaces = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(52, "functioned") - 0.3, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="1906 · A NEW COMPANY" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      <rect x={60} y={170} width={860} height={800} rx={18} fill="#e8eef2" stroke={INK} strokeWidth={6} />
      <text x={490} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>ON PAPER: A RAILROAD</text>
      <defs>
        <clipPath id="mkPanelL">
          <rect x={66} y={176} width={848} height={788} rx={14} />
        </clipPath>
      </defs>
      <g clipPath="url(#mkPanelL)">
        <Rails y={760} x0={60} x1={920} />
        <SteamTrain x={lerp(180, 860, Math.min(1, s / 6))} y={780} s={0.34} sec={s} coaches={1} />
      </g>
      <Fig x={300} y={920} scale={0.62} outfit="uniform" coat="#2a3a5a" trim={P.gold} hat="peaked" hatColor="#2a3a5a" hatBand={P.gold} rightArm={osc(s, 1.2, 120, 150)} mood="happy" />
      <g opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
        <rect x={1000} y={170} width={860} height={800} rx={18} fill="#f2e0d8" stroke={INK} strokeWidth={6} />
        <text x={1430} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>IN PRACTICE: A GOVERNMENT</text>
        <g stroke={INK} strokeWidth={5}>
          <rect x={1120} y={600} width={320} height={40} rx={6} fill="#8a5a2b" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={1160 + i * 12} y={560 - i * 14} width={100} height={20} fill="#fbf6e6" strokeWidth={3} />)}
        </g>
        <Fig x={1240} y={900} scale={0.62} outfit="suit" coat="#33313a" trim={P.crimson} hair="parted" glasses holdR="brush" rightArm={osc(s, 0.6, 60, 90)} mood="stern" />
        <Fig x={1600} y={900} scale={0.62} outfit="uniform" coat="#2a2a3a" trim={P.crimson} hat="peaked" hatColor="#2a2a3a" hatBand={P.crimson} holdR="cane" rightArm={30} walk={s * 4} facing={-1} mood="stern" />
        <Tag x={1600} y={990} text="POLICE" size={20} dark={false} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b55–b56: Fushun coal and Anshan iron
const mines = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={520} y={160} text="FUSHUN · OPEN-PIT COAL" o={ramp(c.abs, wf(56, "Fushun"))} size={26} />
      <Tag x={1500} y={160} text="ANSHAN · IRONWORKS" o={ramp(c.abs, wf(56, "Anshan"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d4dc" />
      {/* terraced open pit */}
      {Array.from({ length: 5 }, (_, i) => (
        <path key={i} d={`M ${60 + i * 60} ${360 + i * 110} L ${960 - i * 60} ${360 + i * 110} L ${940 - i * 60} ${470 + i * 110} L ${80 + i * 60} ${470 + i * 110} Z`} fill={i % 2 ? "#3a3a40" : "#4a4a52"} stroke={INK} strokeWidth={4} />
      ))}
      <Fig x={300} y={580} scale={0.5} {...look("laborer")} lean={osc(s, 0.9, 6, 30)} rightArm={osc(s, 0.9, 160, 70)} leftArm={osc(s, 0.9, 160, 70)} />
      <Fig x={lerp(240, 700, (s % 6) / 6)} y={800} scale={0.5} {...look("laborer")} holdR="none" coat="#5a6a7a" walk={s * 5} rightArm={70} leftArm={70} lean={14} />
      <g stroke={INK} strokeWidth={4}>
        <rect x={lerp(260, 720, (s % 6) / 6) + 60} y={760} width={90} height={40} fill="#5a3a22" />
        <circle cx={lerp(260, 720, (s % 6) / 6) + 80} cy={804} r={10} fill="#2a2a2e" />
        <circle cx={lerp(260, 720, (s % 6) / 6) + 130} cy={804} r={10} fill="#2a2a2e" />
      </g>
      {/* blast furnace */}
      <g stroke={INK} strokeWidth={5}>
        <path d="M 1340 900 L 1380 420 L 1560 420 L 1600 900 Z" fill="#6a4a3a" />
        <rect x={1420} y={220} width={60} height={200} fill="#5a3a2a" />
        <rect x={1640} y={300} width={50} height={600} fill="#5a3a2a" />
        <circle cx={1470} cy={760} r={50} fill="#ff9a2e" />
        {[0, 1, 2].map((i) => <circle key={i} cx={1450 + i * 30} cy={170 - ((s * 40 + i * 30) % 90)} r={30} fill="#9a9aa2" opacity={0.55} strokeWidth={3} />)}
      </g>
      <rect x={-40} y={900} width={2000} height={260} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      <Fig x={1760} y={1000} scale={0.6} {...look("laborer")} holdR="shovel" facing={-1} lean={osc(s, 1, 10, 30)} rightArm={osc(s, 1, 60, 120)} leftArm={osc(s, 1, 60, 120)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b57: hotels, hospitals, labs, a research department
const empireTree = (c: Ctx) => {
  const items: [string, string, number, number, number][] = [
    ["HOTELS", "🏨", wf(57, "hotels"), 470, 300],
    ["HOSPITALS", "✚", wf(57, "hospitals"), 840, 230],
    ["FARM LABS", "🌱", wf(57, "agricultural"), 1210, 300],
    ["RESEARCH DEPT", "📚", wf(57, "Research"), 840, 520],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={840} y={1035} text="'IT DID NOT JUST RUN LOCOMOTIVES'" o={ramp(c.abs, c.from + 0.2)} size={24} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#1f4f8f" />
      {Array.from({ length: 34 }, (_, i) => <line key={i} x1={i * 60} y1={-40} x2={i * 60} y2={1120} stroke="#4a7ab8" strokeWidth={1.5} />)}
      {Array.from({ length: 20 }, (_, i) => <line key={`h${i}`} x1={-40} y1={i * 60} x2={1960} y2={i * 60} stroke="#4a7ab8" strokeWidth={1.5} />)}
      {/* trunk = the railway */}
      <rect x={810} y={640} width={60} height={320} fill="#8a9096" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={790} y={660 + i * 50} width={100} height={14} fill="#7a5a3a" stroke={INK} strokeWidth={3} />)}
      <text x={840} y={1000} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill="#fbfaf6">満鉄 MANTETSU</text>
      {items.map(([label, , at, x, y]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={label}>
            <line x1={840} y1={640} x2={x} y2={y + 70} stroke="#cfe2f8" strokeWidth={6} strokeDasharray="14 10" opacity={Math.min(1, k)} />
            <g transform={`translate(${x} ${y}) scale(${k})`}>
              <rect x={-150} y={-70} width={300} height={140} rx={16} fill={P.cream} stroke={INK} strokeWidth={6} />
              {label === "HOTELS" && <g stroke={INK} strokeWidth={4}><rect x={-40} y={-50} width={80} height={60} fill="#e8c890" />{[0, 1].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={-32 + q * 24} y={-42 + r * 26} width={16} height={18} fill="#8fd0f0" strokeWidth={2} />))}</g>}
              {label === "HOSPITALS" && <g stroke={INK} strokeWidth={4}><rect x={-12} y={-50} width={24} height={64} fill={P.crimson} /><rect x={-32} y={-30} width={64} height={24} fill={P.crimson} /></g>}
              {label === "FARM LABS" && <g stroke={INK} strokeWidth={4}><path d="M 0 10 Q -4 -20 0 -50" fill="none" stroke="#3f8a5a" strokeWidth={6} /><ellipse cx={-16} cy={-30} rx={16} ry={9} fill="#5fbf6a" /><ellipse cx={16} cy={-40} rx={16} ry={9} fill="#5fbf6a" /></g>}
              {label === "RESEARCH DEPT" && <g stroke={INK} strokeWidth={4}>{[0, 1, 2].map((i) => <rect key={i} x={-44 + i * 30} y={-50} width={26} height={60} fill={["#5a6f9a", "#9a5a4a", "#5a8a6a"][i]} />)}</g>}
              <text y={50} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{label}</text>
            </g>
          </g>
        ) : null;
      })}
      {(() => {
        const k = ramp(c.abs, wf(57, "thousands"));
        return k > 0 ? <text x={1120} y={700} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={P.goldLight} opacity={k}>THOUSANDS OF STAFF</text> : null;
      })()}
    </Stage>
  );
};

// ---------------------------------------------------------------- b58: the railway zone — police, courts, a garrison
const zone = (c: Ctx) => {
  const s = c.sec;
  const tags: [string, number, number][] = [
    ["JAPANESE POLICE", wf(58, "police"), 420],
    ["JAPANESE COURTS", wf(58, "courts"), 960],
    ["AN ARMY GARRISON", wf(58, "garrison"), 1500],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="THE SOUTH MANCHURIA RAILWAY ZONE" o={ramp(c.abs, wf(58, "Zone") - 0.6)} size={30} />
      {tags.map(([t, at, x]) => <Tag key={t} x={x} y={1035} text={t} o={ramp(c.abs, at)} size={24} />)}
    </>}>
      <Sky />
      <rect x={-40} y={560} width={2000} height={600} fill="#c9b86a" />
      {/* the narrow zone either side of the track */}
      <rect x={-40} y={620} width={2000} height={300} fill="#e8d8a8" stroke={P.crimson} strokeWidth={6} strokeDasharray="22 14" />
      <Rails y={700} />
      {/* police box, courthouse, barracks */}
      <g stroke={INK} strokeWidth={5} opacity={ramp(c.abs, wf(58, "police") - 0.3)}>
        <rect x={300} y={420} width={200} height={200} fill="#f1ede2" />
        <path d="M 280 420 L 400 360 L 520 420 Z" fill="#3d4a5c" />
        <circle cx={400} cy={470} r={22} fill={P.crimson} />
      </g>
      <g stroke={INK} strokeWidth={5} opacity={ramp(c.abs, wf(58, "courts") - 0.3)}>
        <rect x={800} y={400} width={320} height={220} fill="#e8dcc0" />
        <path d="M 780 400 L 960 320 L 1140 400 Z" fill="#d8c8a0" />
        {[840, 920, 1000, 1080].map((x) => <rect key={x} x={x - 12} y={450} width={24} height={170} fill="#f6efe0" />)}
      </g>
      <g stroke={INK} strokeWidth={5} opacity={ramp(c.abs, wf(58, "garrison") - 0.3)}>
        <rect x={1340} y={440} width={340} height={180} fill="#9a8a55" />
        <path d="M 1320 440 L 1510 380 L 1700 440 Z" fill="#6a5a3a" />
        {[1390, 1470, 1550, 1630].map((x) => <rect key={x} x={x - 18} y={480} width={36} height={40} fill="#cfeaf6" strokeWidth={3} />)}
      </g>
      <Fig x={lerp(200, 560, (s % 8) / 8)} y={900} scale={0.62} outfit="uniform" coat="#2a2a3a" trim={P.crimson} hat="peaked" hatColor="#2a2a3a" hatBand={P.crimson} holdR="cane" rightArm={30} walk={s * 4} mood="stern" />
      <Fig x={960} y={900} scale={0.62} outfit="labcoat" coat="#1d1d22" trim="#fbfaf6" hair="parted" glasses holdR="papers" rightArm={osc(s, 1.6, 90, 110)} mood="stern" />
      <Fig x={1500} y={900} scale={0.62} {...look("jpSoldier")} rightArm={12} mood="stern" />
      <Fig x={1680} y={910} scale={0.62} {...look("jpSoldier")} rightArm={12} walk={s * 5} facing={-1} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b60: millions of Han peasants pour north
const migration = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} pan={[-80, 0]} over={<>
      <Chip text="AFTER 1912 · THE GREAT MIGRATION NORTH" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="MILLIONS FROM SHANDONG AND HEBEI" o={ramp(c.abs, wf(60, "Shandong") - 0.4)} size={26} />
      <Narrator c={c} mood="happy" />
    </>}>
      <Sky />
      <Cloud x={300} y={150} s={1} />
      <rect x={-40} y={540} width={2100} height={600} fill="#a8c860" />
      {/* sea and a junk on the left, a train behind */}
      <rect x={-40} y={540} width={520} height={160} fill="#5aa0d8" stroke={INK} strokeWidth={4} />
      <g transform={`translate(${lerp(-60, 260, Math.min(1, s / 10))} 640)`} stroke={INK} strokeWidth={4}>
        <path d="M -90 0 L 90 0 L 110 -30 L -110 -30 Z" fill="#8a5a2b" />
        <path d="M -10 -30 L -10 -170 L 70 -60 Z" fill="#e8c890" />
      </g>
      <Rails y={720} x0={480} x1={2100} />
      <SteamTrain x={lerp(900, 2300, Math.min(1, s / 12))} y={740} s={0.34} sec={s} coaches={3} />
      {/* families walk north with bundles; one clears scrub with a hoe; one plants soybeans */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(160 + i * 150, 620 + i * 150, Math.min(1, s / 12))} y={930 + (i % 2) * 30} scale={0.62} {...HAN(["#5b6f93", "#8a6a4a", "#5a8a6a"][i])} hair="western" holdR={i === 1 ? "pole" : "none"} rightArm={i === 1 ? 160 : 20} walk={s * 4 + i} />
      ))}
      <Fig x={1200} y={950} scale={0.64} {...HAN("#7a6a4a")} hair="western" holdR="hoe" rightArm={osc(s, 1, 40, 80)} lean={osc(s, 1, 6, 22)} />
      <Fig x={1330} y={960} scale={0.62} outfit="jacketW" coat="#a65a4a" trim="#e8c890" hat="scarf" hatColor="#3f6fa8" hair="bun" pose="kneel" lean={24} rightArm={osc(s, 1.3, 50, 80)} mood="calm" />
      {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={1390 + i * 36} cy={1000} r={8} fill="#5a8a3a" stroke={INK} strokeWidth={2} opacity={ramp(c.abs, c.from + 2 + i * 0.8)} />)}
    </Stage>
  );
};

export const p3: Shot[] = [
  { b: 41, kind: "draw", note: "Harbin street: onion-domed cathedral, a bank БАНКЪ, a Cyrillic street sign; a banker, a lady strolling, a porter; host explains", draw: harbin },
  { b: 42, kind: "draw", note: "Russian railway troops in fur hats march beside the track as a train passes; TENS OF THOUSANDS OF RUSSIAN TROOPS", draw: guards },
  { b: 43, kind: "close", note: "Host: watching from across the Sea of Japan, Tokyo panicked", heading: "TOKYO PANICKED", mood: "surprised" },
  { b: 44, kind: "draw", note: "Two panels: 1868 feudal islands (samurai, farmer, castle) → 1900 industrial power (factory chimneys, a soldier marching, a worker hammering)", draw: meiji },
  { b: 45, kind: "card", note: "Host card: Japan's weak spot — little iron ore, no oil, not enough farmland", title: "JAPAN'S WEAK SPOT", host: "r", mood: "grumpy", body: { icons: [["mountain", "little iron ore"], ["oil", "almost no oil"], ["wheat", "not enough farmland"]] } },
  { b: 46, kind: "draw", note: "Flat map: Manchuria and Korea with a dagger (hilt in Manchuria, blade down Korea) pointed at Tokyo; Japanese officers worry; host explains", draw: dagger },
  { b: 47, kind: "draw", note: "Night, Port Arthur, February 1904: Japanese torpedo boats race in; torpedoes streak to a Russian battleship; a flash", draw: torpedo },
  { b: 48, kind: "draw", note: "Trenches facing across wire: Japanese and Russian riflemen fire, smoke drifts; 19 MONTHS · A DRESS REHEARSAL FOR WWI", draw: trenches },
  { b: 49, kind: "card", note: "Host card: September 1905 — Japan defeats a European empire", title: "SEPTEMBER 1905", host: "r", mood: "surprised", body: { num: "Japan wins", caption: "an Asian power defeats a major European empire", note: "the world is shocked" } },
  { b: 50, kind: "draw", note: "Portsmouth, New Hampshire: the Japanese and Russian envoys sign at a long table, an American host between them; MANCHURIA: STILL CHINESE SOIL", draw: portsmouth },
  {
    b: 51,
    kind: "terrain",
    note: "Map: what Japan got — the leased territory around Port Arthur + Dalian and the railway north to Changchun",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 121.5, lat: 42.6, dist: 2500, pitch: 76 },
      { at: 1, lon: 121.8, lat: 41.6, dist: 2200, pitch: 72 },
    ],
    host: "r",
    mood: "smug",
    layers: [
      { region: [[[120.9, 38.7], [122.4, 38.8], [122.4, 39.6], [121.7, 39.9], [121.1, 39.5], [120.9, 38.7]]], fill: "rgba(220,59,51,0.55)", stroke: "#ffb3a8", t: wf(51, "leased") },
      { label: [119.2, 38.3], text: "LEASED TERRITORY", size: 32, t: wf(51, "leased") },
      { city: PL.dalian, text: "DALIAN", t: wf(51, "Dalian") },
      { route: [[121.25, 38.8], [121.6, 38.9], [122.2, 40.6], [123.4, 41.8], [125.3, 43.9]], color: "#e85a4a", dur: 2.2, w: 9, t: wf(51, "railway") },
      { city: PL.xinjing, text: "CHANGCHUN", t: wf(51, "Changchun") },
    ],
  },
  { b: 52, kind: "draw", note: "Two panels: ON PAPER: A RAILROAD (a train, a conductor) vs IN PRACTICE: A GOVERNMENT (an official stamping, police walking)", draw: twoFaces },
  { b: 53, kind: "card", note: "Host card: Mantetsu, the South Manchuria Railway Company — half-owned by the Japanese government, often compared to the East India Company", title: "満鉄 · MANTETSU", host: "r", mood: "smug", body: { num: "Mantetsu", caption: "the South Manchuria Railway Company · half-owned by the Japanese government", note: "often compared to the British East India Company" } },
  { b: 55, kind: "draw", note: "Fushun's terraced open-pit coal mine (miners, a coal cart) and Anshan's blast furnace (a stoker shovelling)", draw: mines },
  { b: 57, kind: "draw", note: "Blueprint tree: the rail trunk 満鉄 branches into HOTELS, HOSPITALS, FARM LABS, RESEARCH DEPT; THOUSANDS OF STAFF; host explains", draw: empireTree, sfx: [[0.1, "card"], [0.3, "card"], [0.5, "card"], [0.7, "card"]] },
  { b: 58, kind: "draw", note: "The railway zone, a dashed strip along the track: a police box, a courthouse, barracks; a policeman patrols, a judge holds papers, soldiers stand watch", draw: zone },
  { b: 59, kind: "close", note: "Host: that garrison was the Kwantung Army", heading: "THE KWANTUNG ARMY", mood: "grumpy" },
  { b: 60, kind: "draw", note: "After 1912: families walk north with bundles, a junk sails in, a train rolls past; farmers clear scrub and plant soybeans; host explains", draw: migration },
];
