// Part 1 (0:00–2:30): chapter 0 "The tunnel under Heaven" (cold open) + the first shot of chapter 1.
// Bean scenes ("draw" shots) — every figure acts (user, 2026-12-10). First minute faster (~7 s a shot, VIDEO-RULES §3).
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Icon } from "../../../kit/icons";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import {
  Banner, CJK, Chip, CityWall, Clouds, Fig, Flames, Fuse, INK, Kegs, Panel, Shophouse, Stage, Stamp, Tablet, Tag, Tunnel,
  look, lerp, osc, popIn, ramp, wf, wt,
} from "../draw";

const SAPPER = { ...look("xiangSoldier"), holdR: "none" as const };

// ---------------------------------------------------------------- b0: the mine under Nanjing
const tunnel0 = (c: Ctx) => {
  const s = c.sec;
  const walkX = lerp(160, 800, Math.min(1, s / 8.5));
  return (
    <Stage c={c} z0={1.04} z1={1.12} focus={[1100, 700]} over={<>
      <Chip text="NANJING · 19 JULY 1864" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={1520} y={420} text="≈ 40,000 LB OF BLACK POWDER" o={ramp(c.abs, wf(0, "forty"))} />
    </>}>
      <Tunnel sec={s} />
      <Kegs x={1330} y={900} n={4} />
      <Fuse x0={120} x1={1290} y={890} burn={0} sec={s} />
      {/* one sapper carries a keg in, one kneels laying the fuse, one stacks */}
      <Fig x={walkX} y={900} scale={0.9} {...SAPPER} walk={s * 5.5} rightArm={72} holdR="keg" leftArm={20} mood="stern" />
      <Fig x={1150} y={900} scale={0.9} facing={-1} {...SAPPER} pose="kneel" lean={8} nod={12} rightArm={osc(s, 1.6, 30, 55)} leftArm={40} mood="calm" />
      <Fig x={1760} y={900} scale={0.9} facing={-1} {...SAPPER} hat="none" hair="queue" rightArm={osc(s, 2.2, 95, 150)} holdR="keg" leftArm={osc(s, 2.2, 95, 150)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: up through the earth to the walls of the Heavenly Capital
const wallTop = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from, 3.2);
  const dy = lerp(-560, 0, k);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="TIANJING · THE HEAVENLY CAPITAL" o={ramp(c.abs, c.from + 3.0)} />
      <Tag x={1450} y={1010} text="A NATION ON NO MODERN MAP" o={ramp(c.abs, wf(1, "nation"))} />
    </>}>
      <g transform={`translate(0 ${dy})`}>
        <rect x={0} y={-200} width={1920} height={900} fill="url(#tpSky)" />
        <Clouds sec={s} />
        {/* roofs of the city behind the wall */}
        {[120, 520, 900, 1300, 1680].map((x, i) => (
          <path key={x} d={`M ${x - 170} 430 Q ${x - 120} 400 ${x - 110} 330 L ${x + 110} 330 Q ${x + 120} 400 ${x + 170} 430 Z`} fill={i % 2 ? "#c9a24a" : "#d8b45a"} stroke={INK} strokeWidth={5} />
        ))}
        <Banner x={330} y={470} h={420} text="太平" wave={s * 2.4} />
        <Banner x={1590} y={470} h={420} text="天國" wave={s * 2.4 + 1} dir={-1} />
        {/* defenders on the walk: a patrol marching, a lookout pointing, a flag-waver */}
        <Fig x={lerp(520, 980, (s % 9) / 9)} y={470} scale={0.72} {...look("tpSoldier")} walk={s * 5} mood="stern" />
        <Fig x={1190} y={470} scale={0.72} facing={-1} {...look("tpSoldier")} holdR="none" rightArm={osc(s, 3, 95, 110)} mood="angry" look={-1} />
        <Fig x={1400} y={470} scale={0.72} {...look("tpWoman")} holdR="flag" rightArm={osc(s, 1.4, 140, 165)} mood="happy" />
        <CityWall top={520} foot={1100} />
        <rect x={0} y={1100} width={1920} height={60} fill="#6d8f4a" stroke={INK} strokeWidth={5} />
        <rect x={0} y={1160} width={1920} height={500} fill="#4a3424" />
        <path d="M -20 1330 Q 960 1300 1940 1330 L 1940 1700 L -20 1700 Z" fill="#2a1d14" stroke={INK} strokeWidth={6} />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={30 + i * 300} y={1322} width={250} height={26} fill="#9a6a34" stroke={INK} strokeWidth={5} />
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b2: its own coins, its own Bible
const workshop = (c: Ctx) => {
  const s = c.sec;
  const hammer = osc(s, 0.9, 100, 160);
  const coinK = popIn(c.abs, wf(2, "coins"));
  const bookK = popIn(c.abs, wf(2, "Bible"));
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Chip text="INSIDE THE HEAVENLY KINGDOM" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#b8864f" />
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={i * 220 - 20} y={0} width={30} height={780} fill="#8a5a2b" stroke={INK} strokeWidth={4} />
      ))}
      <rect x={0} y={780} width={1920} height={300} fill="#7a5232" stroke={INK} strokeWidth={5} />
      {/* minting: anvil + a stack of coins */}
      <rect x={330} y={790} width={150} height={110} fill="#4a4f57" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.min(9, Math.floor(s * 1.1)) }, (_, i) => (
        <ellipse key={i} cx={560} cy={890 - i * 12} rx={40} ry={12} fill={P.gold} stroke={INK} strokeWidth={3} />
      ))}
      <Fig x={240} y={960} scale={0.95} {...look("tpSoldier")} outfit="peasant" coat="#c7643a" trim={P.gold} hat="redwrap" holdR="hammer" rightArm={hammer} leftArm={60} lean={8} mood="stern" />
      {/* printing: a woodblock press and a stack of yellow books */}
      <rect x={1180} y={770} width={300} height={130} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <rect x={1210} y={osc(s, 1.3, 700, 740)} width={240} height={60} fill="#9a6a34" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.min(7, Math.floor(s * 0.9)) }, (_, i) => (
        <rect key={i} x={1560} y={880 - i * 26} width={130} height={24} rx={4} fill={P.gold} stroke={INK} strokeWidth={3} />
      ))}
      <Fig x={1060} y={960} scale={0.95} {...look("tpWoman")} lean={osc(s, 1.3, 4, 22)} rightArm={osc(s, 1.3, 70, 95)} leftArm={osc(s, 1.3, 70, 95)} holdR="none" mood="stern" />
      {/* the two things the line names, popping up big */}
      {coinK > 0 && (
        <g transform={`translate(560 360) scale(${coinK})`}>
          <circle r={150} fill={P.gold} stroke={INK} strokeWidth={8} />
          <circle r={118} fill="none" stroke={P.goldDeep} strokeWidth={5} />
          <rect x={-40} y={-40} width={80} height={80} fill="#b8864f" stroke={INK} strokeWidth={6} />
          {[["太", 0, -80], ["平", 0, 104], ["天", 80, 14], ["國", -80, 14]].map(([ch, x, y]) => (
            <text key={String(ch)} x={Number(x)} y={Number(y)} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={INK}>
              {ch}
            </text>
          ))}
          <text x={0} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>THEIR OWN COINS</text>
        </g>
      )}
      {bookK > 0 && (
        <g transform={`translate(1380 360) scale(${bookK})`}>
          <rect x={-120} y={-150} width={240} height={300} rx={10} fill={P.gold} stroke={INK} strokeWidth={8} />
          <rect x={-120} y={-150} width={34} height={300} fill={P.goldDeep} stroke={INK} strokeWidth={6} />
          <text x={16} y={-30} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={64} fill={P.crimson}>聖</text>
          <text x={16} y={50} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={64} fill={P.crimson}>書</text>
          <text x={0} y={210} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK}>THEIR OWN BIBLE</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b3: the fuse is lit — the sappers run
const tunnel1 = (c: Ctx) => {
  const s = c.sec;
  const burn = Math.min(0.92, s / 11);
  return (
    <Stage c={c} z0={1.1} z1={1.0} focus={[900, 700]} over={<Tag x={1520} y={420} text="LESS THAN 30 SECONDS" o={ramp(c.abs, wf(3, "less"))} />}>
      <Tunnel sec={s} />
      <Kegs x={1330} y={900} n={4} />
      <Fuse x0={120} x1={1290} y={890} burn={burn} sec={s} />
      <Fig x={lerp(760, -200, Math.min(1, s / 7))} y={900} scale={0.9} facing={-1} {...SAPPER} walk={s * 11} rightArm={osc(s, 0.55, 20, 80)} leftArm={osc(s, 0.55, 80, 20)} lean={12} mood="surprised" />
      <Fig x={lerp(1060, -200, Math.min(1, Math.max(0, s - 0.6) / 7.5))} y={900} scale={0.9} facing={-1} {...SAPPER} hat="none" hair="queue" walk={s * 11 + 1} rightArm={osc(s, 0.55, 80, 20)} leftArm={osc(s, 0.55, 20, 80)} lean={12} mood="surprised" />
      {/* the one who lit it, hesitating, then gone */}
      <Fig x={lerp(300, -200, Math.min(1, Math.max(0, s - 4) / 4))} y={900} scale={0.9} facing={-1} {...SAPPER} holdR="torch" rightArm={60} walk={s > 4 ? s * 11 : undefined} mood="worried" look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b6–b7: rewind 28 years; no cannons, no gunboats, no trenches
const rewind = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from + 0.2, 2.6);
  const year = Math.round(lerp(1864, 1836, k));
  const icons: ["cannon" | "ship" | "mountain", string, number][] = [
    ["cannon", "CANNONS", wf(7, "cannons")],
    ["ship", "GUNBOATS", wf(7, "gunboats")],
    ["mountain", "SIEGE TRENCHES", wf(7, "siege")],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <rect width={1920} height={1080} fill={P.parch} />
      {/* rewind streaks */}
      {Array.from({ length: 14 }, (_, i) => (
        <rect key={i} x={((i * 263 - s * 900) % 2400 + 2400) % 2400 - 240} y={80 + i * 70} width={220} height={6} fill={P.parchDeep} opacity={1 - k * 0.8} />
      ))}
      <g transform="translate(960 300)">
        <circle r={150} fill={P.cream} stroke={INK} strokeWidth={8} />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1={Math.sin((i * Math.PI) / 6) * 120} y1={-Math.cos((i * Math.PI) / 6) * 120} x2={Math.sin((i * Math.PI) / 6) * 136} y2={-Math.cos((i * Math.PI) / 6) * 136} stroke={INK} strokeWidth={6} />
        ))}
        <line x1={0} y1={0} x2={Math.sin(-k * 40) * 100} y2={-Math.cos(-k * 40) * 100} stroke={INK} strokeWidth={10} strokeLinecap="round" />
        <line x1={0} y1={0} x2={Math.sin(-k * 4) * 64} y2={-Math.cos(-k * 4) * 64} stroke={P.crimson} strokeWidth={12} strokeLinecap="round" />
        <circle r={12} fill={INK} />
      </g>
      <text x={960} y={590} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={150} fill={INK}>{year}</text>
      <text x={960} y={650} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimsonDeep} opacity={ramp(c.abs, c.from + 0.6)}>REWIND 28 YEARS</text>
      {icons.map(([name, label, at], i) => {
        const o = popIn(c.abs, at);
        const x = 520 + i * 440;
        return o > 0 ? (
          <g key={name} transform={`translate(${x} 850) scale(${o})`}>
            <Icon name={name} x={-70} y={-90} size={140} />
            <text x={0} y={100} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{label}</text>
            {ramp(c.abs, at + 0.35, 0.25) > 0 && (
              <g stroke={P.crimson} strokeWidth={16} strokeLinecap="round" opacity={ramp(c.abs, at + 0.35, 0.25)}>
                <line x1={-90} y1={-100} x2={90} y2={60} />
                <line x1={90} y1={-100} x2={-90} y2={60} />
              </g>
            )}
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b8: Canton, spring 1836 — the pamphlets
const canton = (c: Ctx) => {
  const s = c.sec;
  const take = wf(8, "accepts"); // "accepts"
  const hongIn = Math.min(1, s / 3.4);
  const reach = ramp(c.abs, take - 0.8, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.07} focus={[1150, 700]} over={<>
      <Chip text="CANTON · SPRING 1836" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={600} y={1040} text="EDWIN STEVENS" o={ramp(c.abs, wf(8, "preachers"))} size={22} />
      <Tag x={1000} y={1040} text="LIANG FA" o={ramp(c.abs, wf(8, "preachers"))} size={22} />
      <Tag x={1380} y={1040} text="HONG, 22 · A VILLAGE TEACHER" o={ramp(c.abs, wf(8, "nervous"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <Shophouse x={-60} w={420} h={430} wall="#e9d3a6" sign="茶行" lantern={s * 1.7} />
      <Shophouse x={420} w={360} h={500} wall="#f2c98a" sign="書坊" lantern={s * 1.7 + 1} />
      <Shophouse x={1140} w={380} h={460} wall="#e8b990" sign="絲綢" lantern={s * 1.7 + 2} />
      <Shophouse x={1580} w={400} h={410} wall="#efdcb2" sign="藥" />
      <rect x={0} y={780} width={1920} height={300} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d={`M ${i * 130 - 40} 1080 L ${i * 130 + 60} 780`} stroke="#b08f62" strokeWidth={4} />
      ))}
      {/* street life behind: a porter with a carrying pole, a woman with a basket */}
      <Fig x={lerp(-200, 2100, (s % 14) / 14)} y={830} scale={0.62} {...look("farmer")} mood="calm" walk={s * 6} holdR="pole" rightArm={112} leftArm={112} />
      <Fig x={lerp(2050, -150, (s % 17) / 17)} y={840} scale={0.6} facing={-1} {...look("hakkaWoman")} walk={s * 6 + 2} rightArm={60} holdR="tracts" mood="happy" />
      {/* Stevens preaching with his book up, Liang Fa holding out the tracts, Hong walking up and taking them */}
      <Fig x={600} y={990} scale={1.15} {...look("stevens")} rightArm={osc(s, 2.6, 125, 150)} holdR="book" leftArm={osc(s, 1.8, 30, 70)} mood="happy" look={1} />
      <Fig x={1000} y={990} scale={1.15} {...look("liangFa")} rightArm={lerp(45, 70, reach)} mood="happy" look={1} nod={osc(s, 2, -3, 3)} />
      <Fig x={lerp(1780, 1370, hongIn)} y={990} scale={1.15} facing={-1} {...look("hongYoung")} holdR="none" walk={hongIn < 1 ? s * 6 : undefined} rightArm={lerp(14, 62, reach)} leftArm={20} mood={reach > 0.5 ? "calm" : "worried"} look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b9: he barely glances at them
const glance = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[700, 600]}>
      <rect width={1920} height={1080} fill="#e9c38f" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#tpShade)" />
      <Bean x={640} y={1390} scale={2.3} {...look("hongYoung")} rightArm={78} holdR="tracts" look={osc(s, 1.4, 0.3, 1)} nod={10} mood="calm" />
      <Panel x={1080} y={170} w={680} h={700}>
        <rect x={1230} y={230} width={380} height={470} rx={8} fill="#e8d29a" stroke={INK} strokeWidth={6} />
        {Array.from("勸世良言").map((ch, i) => (
          <text key={i} x={1420} y={330 + i * 96} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={84} fill={P.crimsonDeep} opacity={ramp(c.abs, c.from + 0.1 + i * 0.12, 0.25)}>
            {ch}
          </text>
        ))}
        <text x={1420} y={770} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>"GOOD WORDS FOR</text>
        <text x={1420} y={810} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>EXHORTING THE AGE"</text>
        <text x={1420} y={846} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={24} fill="#6b5536">Liang Fa · nine booklets</text>
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b10: onto a shelf for seven years
const shelf = (c: Ctx) => {
  const s = c.sec;
  const put = ramp(c.abs, c.from + 1.8, 0.8);
  const leave = ramp(c.abs, c.from + 3.0, 0.4);
  const yearsK = ramp(c.abs, wf(10, "seven"), 1.6);
  const x = s < 1.8 ? lerp(300, 1050, s / 1.8) : s < 3.0 ? 1050 : lerp(1050, 240, Math.min(1, (s - 3) / 2.2));
  const walking = s < 1.8 || s > 3.0;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text={`HUA COUNTY · ${Math.round(lerp(1836, 1843, yearsK))}`} o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#c99a64" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={i * 170} y1={0} x2={i * 170} y2={780} stroke="#b0844f" strokeWidth={5} />
      ))}
      <rect x={180} y={160} width={300} height={260} fill="#9fd2f0" stroke={INK} strokeWidth={6} />
      <path d="M 330 160 L 330 420 M 180 290 L 480 290" stroke={INK} strokeWidth={6} />
      <rect x={0} y={780} width={1920} height={300} fill="#8a6640" stroke={INK} strokeWidth={5} />
      {/* the shelf */}
      <rect x={1180} y={470} width={460} height={22} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <rect x={1180} y={300} width={460} height={22} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      {[1210, 1250, 1290].map((bx) => (
        <rect key={bx} x={bx} y={190} width={34} height={110} fill="#5a6f9a" stroke={INK} strokeWidth={4} />
      ))}
      {put > 0.9 && (
        <g>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={1420 + i * 4} y={430 - i * 6} width={60} height={40} rx={3} fill="#e8d29a" stroke={INK} strokeWidth={3} opacity={1 - yearsK * 0.35} />
          ))}
          {/* dust and a cobweb as the years pass */}
          <path d="M 1640 322 L 1560 322 Q 1600 360 1640 400 Z M 1640 322 L 1580 362 M 1640 322 L 1610 382" fill="none" stroke="#fff" strokeWidth={2.5} opacity={yearsK * 0.9} />
          <rect x={1410} y={420} width={84} height={50} fill="#9a8a70" opacity={yearsK * 0.35} />
        </g>
      )}
      <Fig x={x} y={980} scale={1.1} facing={s > 3.0 ? -1 : 1} {...look("hongYoung")} holdR={put < 0.9 ? "tracts" : "none"} rightArm={s < 3.0 ? lerp(40, 140, put) : lerp(140, 18, leave)} walk={walking ? s * 6 : undefined} mood="calm" />
      <Tag x={1410} y={560} text="7 YEARS" o={yearsK} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b11: the usual version, as a three-panel joke
const comic = (c: Ctx) => {
  const s = c.sec;
  const a1 = wf(11, "fails"); // "fails a test"
  const a2 = wf(11, "hallucinates"); // "hallucinates"
  const a3 = wf(11, "burns"); // "and accidentally burns down"
  const k1 = popIn(c.abs, a1);
  const k2 = popIn(c.abs, a2);
  const k3 = popIn(c.abs, a3);
  const panel = (i: number, k: number, cap: string, body: React.ReactNode) => {
    const fr = popIn(c.abs, c.from + 0.3 + i * 0.35);
    return fr > 0 ? (
      <g transform={`translate(${340 + i * 620} 560) scale(${fr}) translate(${-(340 + i * 620)} -560)`}>
        <Panel x={70 + i * 620} y={230} w={540} h={600} clip={`cmc${i}`}>
          {k > 0 ? <g opacity={Math.min(1, k)}>{body}</g> : <text x={340 + i * 620} y={590} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={160} fill={P.parchDeep}>?</text>}
        </Panel>
        <text x={340 + i * 620} y={890} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={INK} opacity={Math.min(1, k)}>{cap}</text>
      </g>
    ) : null;
  };
  return (
    <Stage c={c} z0={1} z1={1.02}>
      <rect width={1920} height={1080} fill={P.parch} />
      <text x={960} y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={INK}>THE USUAL VERSION</text>
      <text x={960} y={190} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={32} fill="#6b5536">"a dark historical joke"</text>
      {panel(0, k1, "1. FAILS A TEST", (
        <g>
          <rect x={70} y={230} width={540} height={600} fill="#cfe6f5" />
          <Bean x={300} y={800} scale={1.05} {...look("hongYoung")} holdR="none" rightArm={osc(s, 0.8, 70, 90)} leftArm={70} mood="worried" />
          <g transform={`translate(${460} ${520}) rotate(8)`}>
            <rect x={-70} y={-90} width={140} height={180} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
            {[0, 1, 2, 3].map((r) => <line key={r} x1={-46} y1={-56 + r * 30} x2={46} y2={-56 + r * 30} stroke="#8a7a60" strokeWidth={5} />)}
            <path d="M -50 -60 L 50 60 M 50 -60 L -50 60" stroke={P.crimson} strokeWidth={14} strokeLinecap="round" />
          </g>
        </g>
      ))}
      {panel(1, k2, "2. SEES VISIONS", (
        <g>
          <rect x={690} y={230} width={540} height={600} fill="#2a2450" />
          <Bean x={1090} y={760} scale={0.85} ghost="#f2c14e" />
          <Bean x={850} y={800} scale={1.0} {...look("hongYoung")} holdR="none" rightArm={osc(s, 1.6, 120, 150)} leftArm={osc(s, 1.6, 130, 160)} mood="surprised" look={1} />
        </g>
      ))}
      {panel(2, k3, "3. BURNS AN EMPIRE", (
        <g>
          <rect x={1310} y={230} width={540} height={600} fill="#ffb36b" />
          <path d="M 1380 620 L 1380 470 Q 1580 400 1780 470 L 1780 620 Z" fill="#c43a2e" stroke={INK} strokeWidth={6} />
          <path d="M 1350 480 Q 1580 360 1810 480 L 1790 450 Q 1580 340 1370 450 Z" fill="#3d4a5c" stroke={INK} strokeWidth={6} />
          <Flames x={1340} y={640} w={480} h={200} sec={s} />
          <Bean x={1580} y={810} scale={0.95} {...look("hongKing")} holdL="none" rightArm={osc(s, 0.9, 120, 160)} mood="angry" />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b14: two men, one exam
const twoPaths = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 7.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Tag x={430} y={1030} text="HONG XIUQUAN" o={ramp(c.abs, c.from + 1)} />
      <Tag x={1490} y={1030} text="ZENG GUOFAN" o={ramp(c.abs, c.from + 1.6)} />
    </>}>
      <rect width={960} height={1080} fill="#26408f" />
      <rect x={960} width={960} height={1080} fill="#b48a55" />
      {/* the examination hall gate */}
      <path d="M 560 520 L 560 260 L 1360 260 L 1360 520 Z" fill="#c43a2e" stroke={INK} strokeWidth={6} />
      <path d="M 480 270 Q 560 240 580 170 L 1340 170 Q 1360 240 1440 270 Q 960 230 480 270 Z" fill="#2d3a4e" stroke={INK} strokeWidth={6} />
      <rect x={810} y={290} width={300} height={90} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
      <text x={960} y={358} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.crimsonDeep}>貢院</text>
      <rect x={880} y={400} width={160} height={120} fill="#2a1d14" stroke={INK} strokeWidth={5} />
      <text x={960} y={120} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={52} fill={P.cream}>TWO MEN · ONE EXAM</text>
      {/* two paths up to the gate */}
      <path d="M 120 1080 Q 500 800 900 520 L 960 520 L 960 1080 Z" fill="#f7bd2f" opacity={0.55} />
      <path d="M 1800 1080 Q 1420 800 1020 520 L 960 520 L 960 1080 Z" fill="#f3e2c0" opacity={0.6} />
      <Fig x={lerp(260, 640, k)} y={lerp(1000, 820, k)} scale={lerp(0.85, 0.66, k)} {...look("hongYoung")} holdR="book" rightArm={50} walk={s * 5} mood="worried" />
      <Fig x={lerp(1660, 1280, k)} y={lerp(1000, 820, k)} scale={lerp(0.85, 0.66, k)} facing={-1} {...look("zeng")} hat="skullcap" outfit="gown" coat="#5b6c8a" beard="none" holdR="book" rightArm={50} walk={s * 5 + 1} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b15–b16: the failure who smashes; the success who breaks the rules
const split = (c: Ctx) => {
  const s = c.sec;
  const years = ["1827", "1836", "1837", "1843"];
  const f0 = wf(15, "failed");
  const st = [f0, f0 + 0.5, f0 + 1.0, f0 + 1.5];
  const smash = wf(15, "smashed"); // "smashed"
  const swing = ramp(c.abs, smash - 0.5, 0.45);
  const crack = ramp(c.abs, smash - 0.05, 0.3);
  const zOn = ramp(c.abs, wt(16, 0) - 0.3, 0.6);
  const pass = popIn(c.abs, wf(16, "passed")); // "passed"
  const tear = ramp(c.abs, wf(16, "break"), 0.6); // "break"
  return (
    <Stage c={c} z0={1} z1={1.02} vig={false}>
      <rect width={960} height={1080} fill="#1f3b8f" />
      <circle cx={480} cy={420} r={420} fill="url(#tpGlow)" opacity={0.35} />
      <rect x={960} width={960} height={1080} fill="#c9a06a" />
      <rect x={960} width={960} height={1080} fill="#000" opacity={0.45 * (1 - zOn)} />
      <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={10} />
      {/* left: four stamps, then the tablet smashed */}
      {years.map((y, i) => (
        <Stamp key={y} x={250 + (i % 2) * 280} y={170 + Math.floor(i / 2) * 130} year={y} text="FAILED" k={ramp(c.abs, st[i], 0.22)} rot={i % 2 ? 6 : -8} />
      ))}
      <Tablet x={720} y={960} crack={crack} s={0.95} />
      <Fig x={360} y={1000} scale={1.05} {...look("hongYoung")} holdR="sword" rightArm={lerp(165, 75, swing)} lean={lerp(-4, 14, swing)} mood={crack > 0 ? "angry" : "worried"} />
      {/* right: Zeng at his desk, the PASSED stamp, the rulebook torn */}
      <g opacity={0.4 + 0.6 * zOn}>
        <rect x={1180} y={760} width={520} height={30} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
        <rect x={1220} y={790} width={24} height={210} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
        <rect x={1640} y={790} width={24} height={210} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
        <rect x={1100} y={850} width={150} height={20} fill="#8a5a2b" stroke={INK} strokeWidth={4} />
        <Bean x={1170} y={1000} scale={1.0} {...look("zeng")} pose="sit" holdR={tear > 0 ? "none" : "brush"} rightArm={tear > 0 ? 95 : osc(s, 0.9, 62, 80)} leftArm={tear > 0 ? 95 : 40} lean={tear > 0 ? 0 : 10} nod={tear > 0 ? 0 : 8} mood={tear > 0 ? "stern" : "calm"} />
        <rect x={1340} y={740} width={160} height={18} fill="#fbf3dc" stroke={INK} strokeWidth={3} />
        <Stamp x={1620} y={230} year="JINSHI · 1838" text="PASSED" k={pass} color="#1f7a3a" rot={-6} />
        {tear > 0 && (
          <g>
            <g transform={`translate(${1460 - tear * 90} ${560 + tear * 40}) rotate(${-tear * 25})`}>
              <rect x={-90} y={-110} width={90} height={200} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
              <text x={-45} y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>ARMY</text>
            </g>
            <g transform={`translate(${1460 + tear * 90} ${560 + tear * 40}) rotate(${tear * 25})`}>
              <rect x={0} y={-110} width={90} height={200} fill="#fbf3dc" stroke={INK} strokeWidth={5} />
              <text x={45} y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>RULES</text>
            </g>
          </g>
        )}
      </g>
      <text x={480} y={1060} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.goldLight} opacity={ramp(c.abs, smash)}>SMASH IT ALL</text>
      <text x={1440} y={1060} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={tear}>BREAK THE RULES</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b17: title — a pamphlet, a fever dream, two paper empires
const title = (c: Ctx) => {
  const s = c.sec;
  const reveal = ramp(c.abs, c.from + 0.2, 1.4);
  const items: [string, number][] = [
    ["A PAMPHLET", wf(17, "pamphlet")],
    ["A FEVER DREAM", wf(17, "fever")],
    ["TWO PAPER EMPIRES", wf(17, "paper")],
  ];
  return (
    <Stage c={c} z0={1.03} z1={1} vig={false}>
      <rect width={1920} height={1080} fill="#141a2e" />
      <circle cx={960} cy={360} r={560} fill="url(#tpGlow)" opacity={0.28} />
      <defs>
        <clipPath id="tpTitleClip">
          <rect x={0} y={0} width={1920 * reveal} height={1080} />
        </clipPath>
      </defs>
      <g clipPath="url(#tpTitleClip)">
        <path d={`M 340 330 Q 960 ${290 + 10 * Math.sin(s)} 1580 330`} stroke={P.crimson} strokeWidth={120} strokeLinecap="round" fill="none" opacity={0.85} />
        <text x={960} y={378} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={170} fill={P.gold} stroke={INK} strokeWidth={4} letterSpacing={18}>TAIPING</text>
        <text x={960} y={490} textAnchor="middle" fontFamily={TITLE} fontWeight={700} fontSize={46} fill={P.cream} letterSpacing={4}>THE HEAVENLY KINGDOM THAT NEARLY TOOK CHINA</text>
      </g>
      {items.map(([label, at], i) => {
        const k = popIn(c.abs, at);
        const x = 480 + i * 480;
        return k > 0 ? (
          <g key={label} transform={`translate(${x} 760) scale(${k})`}>
            {i === 0 && (
              <g stroke={INK} strokeWidth={5}>
                {[0, 1, 2].map((j) => <rect key={j} x={-60 + j * 8} y={-80 - j * 10} width={100} height={130} rx={5} fill={j === 2 ? "#f3e2b4" : "#e8d29a"} />)}
                <text x={6} y={10} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={P.crimsonDeep} stroke="none">勸</text>
              </g>
            )}
            {i === 1 && (
              <g>
                <circle r={100} fill="url(#tpGlow)" />
                <path d="M -90 30 Q -110 -30 -50 -40 Q -30 -95 25 -68 Q 95 -80 88 -14 Q 120 30 66 42 Z" fill="#2a2450" stroke={P.goldLight} strokeWidth={5} />
                {[[-40, -10, 9], [10, -38, 7], [46, 0, 10], [-6, 18, 6]].map(([x, y, r]) => (
                  <path key={`${x}`} d={`M ${x} ${y - r * 1.6} L ${x + r * 0.45} ${y - r * 0.45} L ${x + r * 1.6} ${y} L ${x + r * 0.45} ${y + r * 0.45} L ${x} ${y + r * 1.6} L ${x - r * 0.45} ${y + r * 0.45} L ${x - r * 1.6} ${y} L ${x - r * 0.45} ${y - r * 0.45} Z`} fill={P.goldLight} />
                ))}
                <circle cx={-96} cy={70} r={14} fill="#2a2450" stroke={P.goldLight} strokeWidth={4} />
                <circle cx={-114} cy={100} r={8} fill="#2a2450" stroke={P.goldLight} strokeWidth={3} />
              </g>
            )}
            {i === 2 && (
              <g stroke={INK} strokeWidth={5}>
                <path d={`M -100 -70 L -6 -70 L -16 -20 L -2 20 L -12 70 L -100 70 Z`} fill={P.gold} transform={`translate(${-osc(s, 2, 4, 14)} 0) rotate(-4)`} />
                <path d={`M 100 -70 L 6 -70 L -4 -20 L 10 20 L 0 70 L 100 70 Z`} fill="#c9a06a" transform={`translate(${osc(s, 2, 4, 14)} 0) rotate(4)`} />
              </g>
            )}
            <text x={0} y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream}>{label}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "The mine: a timbered tunnel under Nanjing's wall, sappers carrying, laying the fuse, stacking powder kegs", draw: tunnel0 },
  { b: 1, kind: "draw", note: "Camera rises from the tunnel up the wall face to the battlements: Taiping patrol, lookout, flag-waver, 太平 天國 banners", draw: wallTop },
  { b: 2, kind: "draw", note: "Taiping workshop: a man hammering coins, a woman working the woodblock press; THEIR OWN COINS (太平天國) / THEIR OWN BIBLE pop up", draw: workshop, sfx: [[0.25, "card"], [0.55, "card"]] },
  {
    b: 2,
    w: 15,
    kind: "terrain",
    note: "3D East Asia: China, the Qing Empire; Nanjing pulses; 17 provinces at war",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 108, lat: 33, dist: 4600, pitch: 70 },
      { at: 1, lon: 114, lat: 29, dist: 2600, pitch: 58 },
    ],
    date: "1851–1864",
    layers: [
      { label: [104.5, 36.5], text: "QING EMPIRE", size: 80, at: 0.05 },
      { city: PL.nanjing, text: "NANJING", at: 0.2 },
      { pulse: PL.nanjing, color: "#f7bd2f", at: 0.25 },
      { label: [113.5, 26.5], text: "17 PROVINCES AT WAR", size: 54, at: 0.5 },
    ],
  },
  { b: 3, kind: "draw", note: "The fuse is lit and sparks race along the tunnel floor; the sappers run for their lives", draw: tunnel1 },
  { b: 4, kind: "card", note: "20–30 million dead (standard estimates)", title: "THE COST", host: "r", mood: "grumpy", body: { num: "20–30 million", caption: "dead — standard historical estimates", note: "the deadliest civil war in recorded history" } },
  { b: 5, kind: "card", note: "Counting famine, ruined dikes and epidemics: up to 70 million", title: "OR EVEN MORE", host: "r", mood: "surprised", body: { bars: [{ label: "Standard estimates", v: 30, shown: "20–30 million" }, { label: "With famine, dikes and epidemics", v: 70, shown: "up to 70 million", c: P.crimson }], caption: "estimates vary widely" } },
  { b: 6, kind: "draw", note: "Rewind: the clock runs backwards, 1864 → 1836; cannons, gunboats and siege trenches crossed out", draw: rewind, sfx: [[0.45, "pin"], [0.6, "pin"], [0.75, "pin"]] },
  { b: 8, kind: "draw", note: "Canton street, spring 1836: Stevens preaching with his book up, Liang Fa holding out tracts, young Hong walks up and takes them; a porter and a woman pass", draw: canton },
  { b: 9, kind: "draw", note: "Close: Hong flips through the booklets; the cover 勸世良言 'Good Words for Exhorting the Age'", draw: glance },
  { b: 10, kind: "draw", note: "Hong's room: he puts the tracts on the shelf and walks off; dust and a cobweb, 1836 → 1843, 7 YEARS", draw: shelf },
  { b: 11, kind: "draw", note: "The usual version as a three-panel strip: fails a test / sees visions / burns an empire", draw: comic, sfx: [[0.2, "card"], [0.45, "card"], [0.8, "card"]] },
  { b: 12, kind: "close", note: "Host: that version misses almost everything", heading: "IT MISSES ALMOST EVERYTHING", mood: "grumpy" },
  { b: 13, kind: "card", note: "What one teacher could not do alone: an army of 500,000, 30 million ruled for a decade, a 200-year dynasty on the edge", title: "NOT ONE MAN ALONE", host: "r", mood: "smug", body: { icons: [["people", "500,000 soldiers"], ["crown", "30 million ruled"], ["fire", "a dynasty shaken"]] } },
  { b: 14, kind: "draw", note: "Two men, one exam: the exam hall gate 貢院; young Hong (blue side) and young Zeng (sepia side) walk up two paths", draw: twoPaths },
  { b: 15, kind: "draw", note: "Split: left, four FAILED stamps (1827/1836/1837/1843) then Hong smashes a Confucian tablet; right, Zeng writes, PASSED (jinshi 1838), tears the army rulebook", draw: split, sfx: [[0.12, "pin"], [0.17, "pin"], [0.22, "pin"], [0.27, "pin"], [0.58, "card"]] },
  { b: 17, kind: "draw", note: "Title: TAIPING — The Heavenly Kingdom That Nearly Took China; a pamphlet, a fever dream, two paper empires", draw: title, sfx: [[0.35, "card"], [0.55, "card"], [0.8, "card"]] },
];
