// Part 4 (7:30–10:00): b61 → b77 — Manchuria by 1930, Zhang Zuolin, Japan's patronage, rival railways and the Northern
// Expedition, Kōmoto's 1928 bomb, the Young Marshal, Tokyo's failure to punish, the lethal precedent; chapter 2 opens on
// Ishiwara. Killing told, not shown (smoke + flash). Host in about a third of the part.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import { Chip, Cloud, Fig, INK, Narrator, Rails, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

// ---------------------------------------------------------------- looks
const ZHANG = { ...look("zhangZuolin") };
const YOUNG = { ...look("zhangXueliang"), holdR: "none" as const };
const KOMOTO = { ...look("komoto"), holdR: "none" as const };
const ISHIWARA = { ...look("ishiwara") };
const ITAGAKI = { ...look("itagaki"), holdR: "none" as const };
const GENERAL = (c: string) => ({ outfit: "uniform" as const, coat: c, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, beard: "moustache" as const, mood: "stern" as const });
const TANAKA = { outfit: "suit" as const, coat: "#24222a", trim: "#5a5a64", hair: "parted" as const, hairColor: "#9a948a", beard: "moustache" as const, beardColor: "#9a948a", mood: "angry" as const };
const BODYGUARD = { outfit: "uniform" as const, coat: "#5a6878", trim: "#2a55b8", hat: "fieldcap" as const, hatColor: "#5a6878", hatStar: "#fbfaf6", holdR: "rifle" as const, rightArm: 12, mood: "stern" as const };
const NE_WORKER = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "western" as const, mood: "calm" as const });

const Sky: React.FC = () => <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />;

/** money bag */
const Bag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>
    <path d="M -40 0 Q -50 -60 -14 -70 L 14 -70 Q 50 -60 40 0 Z" fill="#c8a050" />
    <path d="M -16 -70 L -24 -88 L 24 -88 L 16 -70" fill="#c8a050" />
    <text x={0} y={-22} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill={INK} stroke="none">¥</text>
  </g>
);

/** Republic of China flag (red field, blue canton, white sun) */
const RocFlag: React.FC<{ x: number; y: number; w?: number; wave?: number }> = ({ x, y, w = 240, wave = 0 }) => {
  const h = w * 0.66;
  return (
    <g stroke={INK} strokeWidth={4}>
      <path d={`M ${x} ${y} Q ${x + w / 2} ${y + wave} ${x + w} ${y} L ${x + w} ${y + h} Q ${x + w / 2} ${y + h + wave} ${x} ${y + h} Z`} fill="#d1262c" />
      <rect x={x} y={y} width={w / 2} height={h / 2} fill="#1f3a9a" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6;
        const cx = x + w / 4, cy = y + h / 4, r = h * 0.17;
        return <path key={i} d={`M ${cx + Math.cos(a - 0.2) * r * 0.7} ${cy + Math.sin(a - 0.2) * r * 0.7} L ${cx + Math.cos(a) * r * 1.4} ${cy + Math.sin(a) * r * 1.4} L ${cx + Math.cos(a + 0.2) * r * 0.7} ${cy + Math.sin(a + 0.2) * r * 0.7} Z`} fill="#fbfaf6" strokeWidth={0} />;
      })}
      <circle cx={x + w / 4} cy={y + h / 4} r={h * 0.12} fill="#fbfaf6" strokeWidth={2} />
    </g>
  );
};

// ---------------------------------------------------------------- b61: no longer an empty preserve — fields and villages
const fullLand = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Chip text="MANCHURIA · 1930" o={ramp(c.abs, c.from + 0.3)} />}>
      <Sky />
      <Cloud x={1500} y={140} s={1.2} />
      <rect x={-40} y={480} width={2000} height={700} fill="#a8c860" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M -40 ${560 + i * 60} Q 960 ${540 + i * 60} 1960 ${560 + i * 60}`} fill="none" stroke="#7aa040" strokeWidth={10} />)}
      {[200, 560, 1340, 1720].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={4}>
          <rect x={x - 60} y={430 + (i % 2) * 30} width={120} height={70} fill="#e8d8a8" />
          <path d={`M ${x - 76} ${436 + (i % 2) * 30} L ${x} ${390 + (i % 2) * 30} L ${x + 76} ${436 + (i % 2) * 30} Z`} fill="#8a6a4a" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={300 + i * 420} y={900 + (i % 2) * 40} scale={0.62} {...NE_WORKER(["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a8a"][i])} holdR={i % 2 ? "hoe" : "none"}
          lean={osc(s, 1.1 + i * 0.1, 6, 24)} rightArm={osc(s, 1.1 + i * 0.1, 40, 90)} leftArm={i % 2 ? 30 : osc(s, 1.1, 90, 40)} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b62 (end): Zhang Zuolin, the Old Marshal
const oldMarshal = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="ZHANG ZUOLIN · 'THE OLD MARSHAL'" o={ramp(c.abs, wf(62, "Zhang"))} size={30} />
      <Tag x={960} y={1035} text="FORMER BANDIT · RUTHLESS WARLORD" o={ramp(c.abs, wf(62, "bandit") - 0.3)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#8a2e24" />
      {[200, 560, 1360, 1720].map((x) => <rect key={x} x={x - 36} y={-40} width={72} height={900} fill="#6a1e18" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#c8a060" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={6}>
        <rect x={760} y={560} width={400} height={300} rx={14} fill="#d8a32a" />
        <rect x={720} y={760} width={480} height={50} rx={10} fill="#e8b83a" />
      </g>
      <Fig x={960} y={950} scale={0.92} {...ZHANG} rightArm={osc(s, 2, 60, 95)} leftArm={20} />
      <Fig x={420} y={980} scale={0.74} {...BODYGUARD} facing={1} />
      <Fig x={1500} y={980} scale={0.74} {...BODYGUARD} facing={-1} walk={s * 3} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b63: Japan props him up with money and weapons
const patron = (c: Ctx) => {

  const give = ramp(c.abs, wf(63, "money") - 0.3, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="MONEY + WEAPONS · 'PROTECT MANTETSU'" o={ramp(c.abs, wf(63, "money"))} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <Sky />
      <rect x={-40} y={700} width={2000} height={460} fill="#c9b86a" />
      <Rails y={720} />
      <SteamTrain x={1700} y={740} s={0.34} coaches={2} smoke={false} />
      <Fig x={520} y={960} scale={0.86} {...ZHANG} rightArm={lerp(20, 80, give)} mood={give > 0.5 ? "happy" : "smug"} />
      <Fig x={980} y={960} scale={0.84} {...look("komoto")} holdR="none" facing={-1} lean={10} rightArm={lerp(20, 80, give)} mood="sly" />
      <Bag x={lerp(880, 650, give)} y={900} s={0.8} />
      <g opacity={ramp(c.abs, wf(63, "weapons") - 0.2)} stroke={INK} strokeWidth={4}>
        <rect x={1160} y={880} width={220} height={80} rx={6} fill="#7a5a3a" />
        {[0, 1, 2].map((i) => <line key={i} x1={1180 + i * 60} y1={870} x2={1260 + i * 60} y2={800} stroke="#8a5a2b" strokeWidth={10} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b64: Zhang builds rival railways
const rivalRails = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Chip text="BY 1928" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="RIVAL CHINESE RAILWAYS" o={ramp(c.abs, wf(64, "rival"))} size={30} />
    </>}>
      <Sky />
      <rect x={-40} y={520} width={2000} height={640} fill="#c9b86a" />
      <Rails y={600} />
      <SteamTrain x={lerp(2300, 1500, Math.min(1, s / 6))} y={620} s={0.32} coaches={2} sec={s} />
      <Tag x={300} y={540} text="JAPANESE · MANTETSU" size={20} dark={false} />
      <Rails y={820} x0={-40} x1={lerp(500, 1500, Math.min(1, s / 10))} />
      <Tag x={300} y={760} text="CHINESE · NEW LINE" size={20} dark={false} />
      <Fig x={lerp(560, 1520, Math.min(1, s / 10))} y={900} scale={0.62} {...NE_WORKER("#4f6a8a")} pose="kneel" holdR="hammer" rightArm={osc(s, 0.7, 70, 150)} lean={18} />
      <Fig x={lerp(380, 1340, Math.min(1, s / 10))} y={920} scale={0.62} {...NE_WORKER("#8a6a4a")} rightArm={110} leftArm={110} lean={10} walk={s * 4} />
      <Fig x={1760} y={980} scale={0.72} {...look("jpSoldier")} holdR="none" outfit="suit" coat="#33313a" trim="#2a55b8" hat="none" hair="parted" glasses facing={-1} rightArm={osc(s, 1.2, 90, 110)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b65: Kōmoto decides diplomacy is finished
const komotoDecides = (c: Ctx) => {

  const tear = ramp(c.abs, wf(65, "finished") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[960, 600]} over={<Tag x={960} y={1035} text="COLONEL KŌMOTO DAISAKU · KWANTUNG ARMY" o={ramp(c.abs, wf(65, "Kōmoto"))} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a5a4a" />
      <rect x={1240} y={200} width={460} height={340} fill="#e8d8a8" stroke={INK} strokeWidth={6} />
      <path d="M 1300 300 L 1400 250 L 1500 330 L 1620 280" fill="none" stroke={P.crimson} strokeWidth={6} />
      <text x={1470} y={480} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>MUKDEN</text>
      <rect x={-40} y={860} width={2000} height={300} fill="#4a3a2a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={360} y={700} width={640} height={40} rx={6} fill="#7a4a26" />
        <rect x={400} y={740} width={26} height={130} fill="#5a3a1c" />
        <rect x={934} y={740} width={26} height={130} fill="#5a3a1c" />
      </g>
      {/* the DIPLOMACY paper is torn in two */}
      <g stroke={INK} strokeWidth={4}>
        <g transform={`translate(${-tear * 80} ${tear * 60}) rotate(${-tear * 25} 660 640)`}>
          <rect x={600} y={580} width={60} height={100} fill="#fbf6e6" />
          <text x={630} y={640} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={14} fill={INK} stroke="none">DIPLO-</text>
        </g>
        <g transform={`translate(${tear * 80} ${tear * 60}) rotate(${tear * 25} 720 640)`}>
          <rect x={660} y={580} width={60} height={100} fill="#fbf6e6" />
          <text x={690} y={640} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={14} fill={INK} stroke="none">MACY</text>
        </g>
      </g>
      <Fig x={700} y={980} scale={0.95} {...KOMOTO} rightArm={lerp(110, 60, tear)} leftArm={lerp(110, 60, tear)} mood={tear > 0.5 ? "angry" : "sly"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b66: without Tokyo, the PM or the Emperor — explosives at the crossing
const Overpass: React.FC<{ y: number }> = ({ y }) => (
  <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={560} y={y - 300} width={70} height={300} fill="#8a8478" />
    <rect x={1290} y={y - 300} width={70} height={300} fill="#8a8478" />
    <rect x={500} y={y - 360} width={920} height={70} fill="#6d757d" />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={520 + i * 76} y1={y - 360} x2={560 + i * 76} y2={y - 290} strokeWidth={4} />)}
    <rect x={500} y={y - 380} width={920} height={20} fill="#8a9096" />
  </g>
);
const packing = (c: Ctx) => {
  const s = c.sec;
  const nots: [string, number, number][] = [
    ["TOKYO", wf(66, "Tokyo"), 340],
    ["THE PRIME MINISTER", wf(66, "Prime"), 960],
    ["THE EMPEROR", wf(66, "Emperor"), 1580],
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      {nots.map(([t, at, x]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${x} 130) scale(${k})`}>
            <rect x={-280} y={-40} width={560} height={70} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text y={8} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{`WITHOUT ${t}`}</text>
            <line x1={-270} y1={-30} x2={270} y2={22} stroke={P.crimson} strokeWidth={6} opacity={0.8} />
          </g>
        ) : null;
      })}
      <Tag x={960} y={1035} text="A RAILWAY CROSSING OUTSIDE MUKDEN" o={ramp(c.abs, wf(66, "crossing"))} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      <rect x={-40} y={760} width={2000} height={400} fill="#3a3a32" />
      <Rails y={800} night />
      <Overpass y={800} />
      {/* sappers carry crates to the bridge piers and pack them */}
      {[0, 1].map((i) => (
        <Fig key={i} x={lerp(-80 + i * 160, 300 + i * 150, Math.min(1, s / 5))} y={920 + i * 30} scale={0.66} {...look("jpSoldier")} holdR="none" walk={s < 5 ? s * 5 + i : undefined} rightArm={150} leftArm={150} lean={8} mood="stern" />
      ))}
      <g stroke={INK} strokeWidth={4}>
        {[0, 1].map((i) => <rect key={i} x={lerp(-130 + i * 160, 250 + i * 150, Math.min(1, s / 5))} y={830 + i * 30} width={100} height={50} fill="#9a6232" />)}
        {[0, 1, 2].map((i) => <rect key={i} x={640 + i * 34} y={720 - i * 12} width={60} height={40} fill="#9a6232" opacity={ramp(c.abs, c.from + 2 + i)} />)}
      </g>
      <Fig x={720} y={880} scale={0.66} {...look("jpSoldier")} holdR="none" pose="kneel" lean={20} rightArm={osc(s, 1, 60, 90)} leftArm={osc(s, 1, 90, 60)} facing={1} mood="stern" />
      <Fig x={1600} y={920} scale={0.72} {...KOMOTO} facing={-1} rightArm={95} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b67–b68: 4 June 1928 — the blast; the warlord dies within hours
const blast = (c: Ctx) => {
  const s = c.sec;
  const at = wf(67, "blast");
  const b = ramp(c.abs, at - 0.1, 0.25);
  const trainX = lerp(-300, 900, Math.min(1, (c.abs - c.from) / Math.max(0.1, at - c.from)));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="4 JUNE 1928 · HUANGGUTUN, NEAR MUKDEN" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="ZHANG ZUOLIN DIED WITHIN HOURS" o={ramp(c.abs, wf(68, "died"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8a880" />
      <rect x={-40} y={760} width={2000} height={400} fill="#8a7a5a" />
      <Rails y={800} />
      <SteamTrain x={b > 0 ? 900 : trainX} y={820} s={0.42} sec={b > 0 ? 0 : s} coaches={3} smoke={b <= 0} />
      <Overpass y={800} />
      {b > 0 && (
        <g>
          <circle cx={900} cy={560} r={160 + b * 220} fill="url(#mkGlow)" />
          {Array.from({ length: 9 }, (_, i) => {
            const a = (i / 9) * Math.PI * 2;
            const r = 120 + b * 160 + Math.sin(s * 2 + i) * 10;
            return <circle key={i} cx={900 + Math.cos(a) * r * 0.8} cy={520 + Math.sin(a) * r * 0.5 - b * 60} r={90 + (i % 3) * 30} fill={i % 2 ? "#6a6470" : "#8a8490"} stroke={INK} strokeWidth={4} opacity={0.92} />;
          })}
          <circle cx={900} cy={500 - b * 60} r={110} fill="#5a5460" stroke={INK} strokeWidth={4} />
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b69: the Young Marshal joins Chiang's Nationalists
const youngMarshal = (c: Ctx) => {
  const s = c.sec;
  const raise = ramp(c.abs, wf(69, "pledged") - 0.4, 2.2);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={760} y={150} text="ZHANG XUELIANG · 'THE YOUNG MARSHAL'" o={ramp(c.abs, wf(69, "Young"))} size={28} />
      <Tag x={760} y={1035} text="DECEMBER 1928 · THE NORTHEAST JOINS THE NATIONALISTS" o={ramp(c.abs, wf(69, "pledged"))} size={24} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <Sky />
      <rect x={-40} y={800} width={2000} height={360} fill="#c8b890" stroke={INK} strokeWidth={5} />
      <line x1={960} y1={800} x2={960} y2={200} stroke={INK} strokeWidth={12} />
      <circle cx={960} cy={196} r={12} fill={P.gold} stroke={INK} strokeWidth={4} />
      <RocFlag x={968} y={lerp(640, 220, raise)} w={250} wave={Math.sin(s * 3) * 10} />
      <Fig x={830} y={960} scale={0.86} {...YOUNG} rightArm={lerp(150, 110, raise)} leftArm={lerp(150, 110, raise)} mood="calm" />
      {[340, 520, 1260, 1440].map((x, i) => <Fig key={x} x={x} y={980} scale={0.64} {...BODYGUARD} holdR="none" rightArm={i < 2 ? 150 : 14} leftArm={14} facing={x < 960 ? 1 : -1} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b71–b72: Tokyo — the army closes ranks; Tanaka falls
const closeRanks = (c: Ctx) => {
  const s = c.sec;
  const wall = ramp(c.abs, wf(71, "closed") - 0.3, 1.0);
  const fall = ramp(c.abs, wf(72, "fell") - 0.2, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TOKYO · 1928–1929" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={420} y={1035} text="PRIME MINISTER TANAKA GIICHI" o={ramp(c.abs, wf(71, "Tanaka"))} size={22} />
      <Tag x={1400} y={1035} text="ONLY AN ADMINISTRATIVE SUSPENSION" o={ramp(c.abs, wf(72, "suspension") - 0.6)} size={22} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e9e2cf" />
      {[300, 960, 1620].map((x) => <rect key={x} x={x - 90} y={120} width={180} height={300} rx={8} fill="#bfe0f2" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={820} width={2000} height={340} fill="#9a6a42" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(420, -240, fall)} y={960} scale={0.84} {...TANAKA} rightArm={fall > 0.05 ? 20 : osc(s, 1.2, 85, 100)} facing={fall > 0.05 ? -1 : 1} walk={fall > 0.05 && fall < 1 ? s * 5 : undefined} mood={fall > 0.05 ? "worried" : "angry"} />
      <Fig x={1460} y={960} scale={0.82} {...KOMOTO} facing={-1} mood="smug" rightArm={20} />
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(1700 + i * 140, 800 + i * 195, wall)} y={980} scale={0.78} {...GENERAL(["#9a8a55", "#8a7a4a", "#a8985f"][i])} facing={-1} rightArm={lerp(14, 60, wall)} leftArm={lerp(14, 60, wall)} walk={wall > 0 && wall < 1 ? s * 5 + i : undefined} />
      ))}
      {c.abs > wf(71, "court-martial") && (
        <g transform={`translate(960 260) rotate(-6) scale(${lerp(1.6, 1, Math.min(1, (c.abs - wf(71, "court-martial")) / 0.22))})`}>
          <rect x={-390} y={-55} width={780} height={100} rx={12} fill="#fff" fillOpacity={0.6} stroke={P.crimson} strokeWidth={9} />
          <text y={20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.crimson}>NO COURT-MARTIAL</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b74: three years later — two far smarter officers
const twoOfficers = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[860, 620]} over={<>
      <Chip text="THREE YEARS LATER" o={ramp(c.abs, c.from + 0.3)} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a2a34" />
      <circle cx={860} cy={420} r={420} fill="url(#mkGlow)" opacity={0.6} />
      <line x1={860} y1={-40} x2={860} y2={250} stroke={INK} strokeWidth={4} />
      <path d="M 800 250 L 920 250 L 890 300 L 830 300 Z" fill="#ffd36b" stroke={INK} strokeWidth={4} />
      <rect x={-40} y={820} width={2000} height={340} fill="#3a2e24" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={520} y={700} width={680} height={40} rx={6} fill="#7a4a26" />
        <rect x={600} y={640} width={520} height={70} fill="#e8d8a8" />
        <path d="M 640 690 L 720 660 L 820 680 L 940 650 L 1080 670" fill="none" stroke={P.crimson} strokeWidth={5} />
      </g>
      <Fig x={560} y={960} scale={0.86} {...ISHIWARA} holdR="none" lean={14} rightArm={osc(s, 2, 70, 90)} mood="stern" />
      <Fig x={1160} y={960} scale={0.86} {...ITAGAKI} facing={-1} lean={14} rightArm={osc(s, 2.4, 60, 85)} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b75: a crude assassin vs an apocalyptic visionary
const crudeVsVisionary = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(75, "visionary") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="LATE 1928 · KWANTUNG ARMY HQ" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      <rect x={80} y={160} width={820} height={820} rx={18} fill="#e8d0c0" stroke={INK} strokeWidth={6} />
      <text x={490} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>A CRUDE ASSASSIN</text>
      <Fig x={490} y={900} scale={0.9} {...look("komoto")} holdR="dynamite" rightArm={osc(s, 1.6, 60, 90)} mood="sly" />
      <g opacity={k} transform={`translate(${(1 - k) * 60} 0)`}>
        <rect x={1020} y={160} width={820} height={820} rx={18} fill="#d8e4f0" stroke={INK} strokeWidth={6} />
        <text x={1430} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>A VISIONARY</text>
        <circle cx={1430} cy={520} r={200} fill="url(#mkGlow)" opacity={0.7} />
        <Fig x={1430} y={900} scale={0.9} {...ISHIWARA} holdR="book" rightArm={osc(s, 2, 100, 120)} mood="stern" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b76: Ishiwara Kanji — eccentric, brilliant, Nichiren Buddhist
const ishiwaraPortrait = (c: Ctx) => {
  const s = c.sec;
  const tags: [string, number, number][] = [["ECCENTRIC", wf(76, "eccentric"), 300], ["FIERCELY INTELLIGENT", wf(76, "fiercely"), 380], ["NICHIREN BUDDHIST", wf(76, "Nichiren"), 460]];
  return (
    <Stage c={c} z0={1.04} z1={1.1} focus={[700, 560]} over={<>
      <Tag x={700} y={1035} text="LT. COLONEL ISHIWARA KANJI" o={ramp(c.abs, wf(76, "Ishiwara"))} size={28} />
      {tags.map(([t, at, y]) => <Tag key={t} x={1450} y={y} text={t} o={ramp(c.abs, at)} size={26} dark={false} />)}
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a4a6a" />
      <rect x={300} y={140} width={220} height={520} fill="#f3e2b4" stroke={INK} strokeWidth={5} />
      <text x={410} y={220} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={44} fill={P.crimsonDeep}>南無</text>
      <text x={410} y={290} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={44} fill={P.crimsonDeep}>妙法</text>
      <text x={410} y={360} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={44} fill={P.crimsonDeep}>蓮華</text>
      <text x={410} y={430} textAnchor="middle" fontFamily="'Microsoft YaHei','SimHei',sans-serif" fontWeight={900} fontSize={44} fill={P.crimsonDeep}>經</text>
      <rect x={-40} y={860} width={2000} height={300} fill="#2a2a34" />
      <Fig x={760} y={1000} scale={1.1} {...ISHIWARA} holdR="book" rightArm={osc(s, 2.2, 95, 115)} nod={osc(s, 3, -4, 6)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b77: Germany after WWI — studying total war
const germany = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Chip text="GERMANY · EARLY 1920s" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="STUDYING EUROPE'S TOTAL WAR" o={ramp(c.abs, wf(77, "total") - 0.4)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4a3a" />
      {[0, 1, 2, 3].map((r) => (
        <g key={r}>
          <rect x={60} y={120 + r * 170} width={1300} height={20} fill="#3a2a1c" />
          {Array.from({ length: 22 }, (_, i) => <rect key={i} x={80 + i * 58} y={30 + r * 170} width={44} height={90} fill={["#7a3a3a", "#3a5a7a", "#5a7a3a", "#8a7a3a"][(i + r) % 4]} stroke={INK} strokeWidth={2} />)}
        </g>
      ))}
      <rect x={-40} y={820} width={2000} height={340} fill="#3a2a1c" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={380} y={700} width={720} height={40} rx={6} fill="#7a4a26" />
        <rect x={480} y={660} width={240} height={50} fill="#f3e2b4" />
        <rect x={760} y={650} width={260} height={60} fill="#e8d8a8" />
        <path d="M 780 690 L 840 670 L 900 690 L 960 672 L 1000 690" fill="none" stroke={P.crimson} strokeWidth={4} />
      </g>
      <g stroke={INK} strokeWidth={5}>
        <rect x={560} y={866} width={130} height={22} rx={5} fill="#6a4020" />
        <line x1={572} y1={888} x2={568} y2={960} strokeWidth={8} />
        <line x1={678} y1={888} x2={682} y2={960} strokeWidth={8} />
        <rect x={562} y={780} width={18} height={90} fill="#6a4020" />
      </g>
      <Fig x={600} y={960} scale={0.86} {...ISHIWARA} holdR="none" pose="sit" nod={12} rightArm={osc(s, 1.8, 60, 80)} leftArm={70} />
      <Fig x={1200} y={960} scale={0.78} outfit="uniform" coat="#5a6a6a" trim="#2a2a2a" hat="peaked" hatColor="#5a6a6a" hatBand="#2a2a2a" hatStar="#c9cdd2" beard="moustache" facing={-1} holdR="papers" rightArm={osc(s, 1.6, 90, 110)} mood="calm" />
    </Stage>
  );
};

export const p4: Shot[] = [
  { b: 61, kind: "draw", note: "Fields and villages to the horizon; farmers hoe and harvest", draw: fullLand },
  { b: 62, kind: "card", note: "Host card: by 1930 about 30 million people lived in Manchuria, overwhelmingly Han Chinese", title: "MANCHURIA · 1930", host: "r", mood: "surprised", body: { num: "~30 million", caption: "people in Manchuria by 1930", note: "overwhelmingly Han Chinese" } },
  { b: 62, at: wf(62, "ruled") - 0.2, kind: "draw", note: "Zhang Zuolin, the Old Marshal, on a gilded seat in his red hall; bodyguards at the door", draw: oldMarshal },
  { b: 63, kind: "draw", note: "A Japanese officer hands Zhang a bag of yen and a crate of rifles beside the Mantetsu line; host explains", draw: patron },
  { b: 64, kind: "draw", note: "Two tracks: the Japanese Mantetsu line, and a new Chinese line being laid beside it; a Japanese official fumes", draw: rivalRails },
  {
    b: 64,
    at: wf(64, "Chiang") - 0.2,
    kind: "terrain",
    note: "Map: Chiang Kai-shek's Nationalist armies march north from Guangzhou to Beijing (1926–28)",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 114.5, lat: 31.0, dist: 3600, pitch: 72 },
      { at: 1, lon: 115.5, lat: 33.0, dist: 3200, pitch: 68 },
    ],
    host: "r",
    mood: "smug",
    date: "1926–1928",
    layers: [
      { route: [[113.26, 23.13], [113.0, 28.2], [114.3, 30.6], [117.2, 31.8], [118.8, 32.06], [117.0, 36.6], [116.4, 39.9]], color: "#2a55b8", dur: 2.6, w: 10, at: 0.05 },
      { label: [109.5, 27.0], text: "NATIONALISTS MARCH NORTH", size: 36, at: 0.1 },
      { city: PL.beijing, text: "BEIJING", at: 0.6 },
    ],
  },
  { b: 65, kind: "draw", note: "Colonel Kōmoto at his desk under a map of Mukden tears a paper DIPLO-MACY in two", draw: komotoDecides },
  { b: 66, kind: "draw", note: "Night at a railway crossing outside Mukden: soldiers carry crates under the overpass, one packs them; WITHOUT TOKYO / THE PRIME MINISTER / THE EMPEROR crossed-out cards", draw: packing, sfx: [[0.3, "card"], [0.5, "card"], [0.7, "card"]] },
  { b: 67, kind: "draw", note: "4 June 1928: Zhang's train rolls under the bridge; a flash and a towering cloud of smoke (nothing graphic); ZHANG ZUOLIN DIED WITHIN HOURS", draw: blast },
  { b: 69, kind: "draw", note: "The Young Marshal hoists the Nationalist flag; guards salute; host explains", draw: youngMarshal },
  { b: 70, kind: "close", note: "Host: the aftermath inside Japan was far more dangerous", heading: "THE REAL DANGER WAS IN TOKYO", mood: "grumpy" },
  { b: 71, kind: "draw", note: "Tokyo: PM Tanaka points at Kōmoto; three generals step in front of him; NO COURT-MARTIAL stamp; Tanaka walks out; ONLY AN ADMINISTRATIVE SUSPENSION", draw: closeRanks },
  { b: 73, kind: "card", note: "Host card: the lethal precedent — a junior officer could murder a head of state, defy Tokyo and walk away unpunished", title: "A LETHAL PRECEDENT", host: "r", mood: "grumpy", body: { list: ["murder a head of state", "defy Tokyo", "walk away unpunished"] } },
  { b: 74, kind: "draw", note: "Lamplight: Ishiwara and Itagaki lean over a map of Manchuria; host explains", draw: twoOfficers },
  { b: 75, kind: "draw", note: "Two panels: A CRUDE ASSASSIN (Kōmoto with dynamite) vs A VISIONARY (Ishiwara with a book, in a glow)", draw: crudeVsVisionary },
  { b: 76, kind: "draw", note: "Ishiwara reads under a Nichiren scroll 南無妙法蓮華經; ECCENTRIC / FIERCELY INTELLIGENT / NICHIREN BUDDHIST", draw: ishiwaraPortrait },
  { b: 77, kind: "draw", note: "A German library: Ishiwara studies war maps while a German officer brings papers; STUDYING EUROPE'S TOTAL WAR; host explains", draw: germany },
];
