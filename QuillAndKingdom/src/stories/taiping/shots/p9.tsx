// Part 9 (20:00–22:30): chapter 3 — the floating nation, Nanjing stormed (March 1853), the Manchu garrison killed,
// Tianjing, the Land System, the Sacred Treasury, the bans, women's roles, the new exams (beats 168–184).
// The killing in the Manchu citadel is told without gore: smoke, a stamp, a number card.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  Banner, Books, CJK, Chip, CityWall, Clouds, Desk, ExamCells, Fig, Flames, INK, Karst, Panel, Sedan, Ship, Stage, Stamp, Tag, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

const REBEL = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const TPOFF = { ...look("tpSoldier"), outfit: "gown" as const, hat: "redwrap" as const, coat: "#e8b23a", holdR: "none" as const };
const CIV = (i: number) => ({ ...look("farmer"), hair: "long" as const, hat: "redwrap" as const, coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a6a"][i % 4] });
const WOMAN = (i: number) => ({ ...look("tpWoman"), coat: i % 2 ? "#2f4f8f" : "#f3b82c", holdR: "none" as const });

// ---------------------------------------------------------------- b168: boatmen, smugglers, tenant farmers flood in
const recruits = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="BOATMEN · SMUGGLERS · STARVING TENANT FARMERS" o={ramp(c.abs, wf(168, "boatmen"))} size={26} />}>
      <rect width={1920} height={1080} fill="#b8d8e8" />
      <rect x={-20} y={560} width={1960} height={140} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      <Ship x={300} y={620} sec={s} s={0.45} junk flag={P.gold} />
      <Ship x={1600} y={630} sec={s + 1} s={0.45} junk flag={P.gold} />
      <rect x={-20} y={700} width={1960} height={380} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      <Desk x={1500} y={820} w={300} />
      {[0, 1, 2].map((i) => <rect key={i} x={1420 + i * 50} y={796} width={40} height={24} rx={4} fill={P.crimson} stroke={INK} strokeWidth={3} />)}
      <Fig x={1680} y={1000} scale={1.0} facing={-1} {...TPOFF} rightArm={osc(s, 1.2, 60, 100)} mood="happy" />
      {[0, 1, 2, 3].map((i) => {
        const x = lerp(-200 + i * 250, 300 + i * 260, Math.min(1, s / 5));
        return <Fig key={i} x={x} y={1000} scale={0.9} {...look("farmer")} coat={["#3a5a7a", "#3a3632", "#6a5a48", "#5a6a4a"][i]} holdR={i === 0 ? "pole" : "none"} rightArm={i === 0 ? 160 : s < 5 ? osc(s + i, 1.4, 20, 50) : osc(s + i, 1.6, 60, 95)} walk={s < 5 ? s * 6 + i : undefined} mood={i % 2 ? "worried" : "happy"} />;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b169: a floating nation of half a million
const floating = (c: Ctx) => {
  const s = c.sec;
  const n = Math.round(lerp(20000, 500000, ramp(c.abs, wf(169, "swelled"), 2.4)));
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 500]} over={<>
      <Chip text={`${n.toLocaleString("en-US")} PEOPLE`} o={ramp(c.abs, wf(169, "twenty"))} />
      <Tag x={1400} y={1030} text="10,000 BOATS · MILES OF THE YANGTZE" o={ramp(c.abs, wf(169, "ten"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8dcea" />
      <path d="M -20 360 Q 600 300 1200 340 Q 1600 320 1940 350 L 1940 420 L -20 420 Z" fill="#8fae9a" stroke={INK} strokeWidth={4} />
      <rect x={-20} y={410} width={1960} height={670} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 9 + r * 2 }, (_, i) => {
          const sc = 0.18 + r * 0.1;
          const y = 450 + r * r * 32 + r * 40;
          const x = ((i * (2100 / (9 + r * 2)) + s * (10 + r * 8)) % 2200) - 150;
          return <Ship key={`${r}${i}`} x={x} y={y} sec={s + i + r} s={sc} junk flag={P.gold} />;
        }),
      )}
      <Fig x={((s * 26) % 2300) - 200} y={1040} scale={0.55} {...CIV(1)} holdR="pole" rightArm={160} leftArm={150} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b170a: 19 March 1853 — mines under the wall, Nanjing stormed
const storm = (c: Ctx) => {
  const s = c.sec;
  const boom = ramp(c.abs, wf(170, "detonating"), 0.4);
  const fade = ramp(c.abs, wf(170, "detonating") + 0.6, 1.2);
  const rush = ramp(c.abs, wf(170, "stormed"), 1.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<Chip text="NANJING · 19 MARCH 1853" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#a8c0d0" />
      <CityWall top={360} foot={900} />
      {boom > 0 && <path d="M 800 900 L 820 520 L 900 420 L 1020 420 L 1100 520 L 1120 900 Z" fill="#a8c0d0" stroke={INK} strokeWidth={6} />}
      {boom > 0 && (
        <g opacity={1 - fade}>
          <circle cx={960} cy={640} r={420 * boom} fill="#ffcf5a" opacity={0.8} />
          <circle cx={960} cy={640} r={280 * boom} fill="#fff4c8" />
        </g>
      )}
      {boom > 0 && Array.from({ length: 4 }, (_, i) => <circle key={i} cx={880 + i * 50} cy={lerp(760, 300, fade) - i * 40} r={60 + i * 20} fill="#888" opacity={0.6 * (1 - fade * 0.6)} />)}
      <rect x={-20} y={900} width={1960} height={180} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} opacity={1 - ramp(c.abs, wf(170, "stormed") + 1.6 + i * 0.25, 0.6)}><Fig x={lerp(-100 + i * 200, 780 + i * 90, rush)} y={lerp(1040, 900, rush)} scale={lerp(0.9, 0.6, rush)} {...REBEL(i)} holdR={i === 2 ? "flag" : "spear"} rightArm={i === 2 ? osc(s, 1, 130, 160) : 40} walk={rush > 0 && rush < 1 ? s * 10 + i : undefined} lean={12} mood="angry" /></g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b171: inside the Manchu citadel — "demons"
const citadel = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} vig={false} over={<Stamp x={1400} y={190} year="HONG'S THEOLOGY" text="妖 · DEMONS" k={ramp(c.abs, wf(171, "merciless"), 0.3)} />}>
      <rect width={1920} height={1080} fill="#2a1414" />
      <rect x={-20} y={420} width={1960} height={480} fill="#4a4048" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 21 }, (_, i) => <rect key={i} x={i * 96 - 20} y={380} width={60} height={42} fill="#5a5058" stroke={INK} strokeWidth={4} />)}
      <Flames x={0} y={430} w={1920} h={160} sec={s} />
      {[300, 900, 1500].map((x, i) => <circle key={x} cx={x + 40 * Math.sin(s * 0.5 + i)} cy={260 - ((s * 30 + i * 60) % 120)} r={160} fill="#555" opacity={0.45} />)}
      <rect width={1920} height={1080} fill="#c8323a" opacity={0.12} />
      <text x={600} y={760} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.cream} opacity={ramp(c.abs, wf(171, "citadel"))}>THE MANCHU CITADEL</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b173: the gilded sedan chair; Nanjing becomes Tianjing
const entry = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-300, 900, Math.min(1, s / 6));
  const ren = ramp(c.abs, wf(173, "renamed"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={620} y={150} text="TIANJING 天京 · THE HEAVENLY CAPITAL" o={ren} />}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <rect x={1180} y={240} width={760} height={560} fill="#8f949c" stroke={INK} strokeWidth={5} />
      <path d="M 1420 800 L 1420 560 Q 1560 460 1700 560 L 1700 800 Z" fill="#2a1d14" stroke={INK} strokeWidth={5} />
      <g transform="translate(1560 400)">
        <rect x={-130} y={-60} width={260} height={110} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
        <text x={0} y={22} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.crimsonDeep} opacity={1 - ren}>南京</text>
        <text x={0} y={22} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.crimsonDeep} opacity={ren}>天京</text>
      </g>
      <rect x={-20} y={800} width={1960} height={280} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* the gilded chair on long poles, bearers front and back */}
      <g transform={`translate(0 ${s < 6 ? -Math.abs(Math.sin(s * 5)) * 6 : 0})`}>
        <Sedan x={x} y={760} s={0.9}>
          <rect x={-110} y={-210} width={220} height={250} fill={P.gold} stroke={INK} strokeWidth={5} />
          <path d="M -130 -200 L 0 -260 L 130 -200 Z" fill={P.crimson} stroke={INK} strokeWidth={5} />
          <rect x={-70} y={-170} width={140} height={110} fill="#1a1530" stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-110} r={40} fill="#efeae0" stroke={INK} strokeWidth={4} />
        </Sedan>
      </g>
      {[-1, 1].map((sd) => [0, 1, 2].map((j) => (
        <Fig key={`${sd}${j}`} x={x + sd * (200 + j * 50)} y={960 + j * 20} scale={0.7} {...REBEL(j)} hat="redwrap" rightArm={150} leftArm={150} walk={s < 6 ? s * 6 + j : undefined} lean={s < 6 ? 0 : 6} mood="stern" />
      )))}
      {[0, 1, 2].map((i) => <Fig key={`k${i}`} x={1500 + i * 140} y={1040} scale={0.6} facing={-1} {...CIV(i)} pose="kneel" lean={osc(s + i, 2, 20, 40)} rightArm={20} mood="calm" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b174: a peasant walks in — the world turned upside down
const upsideDown = (c: Ctx) => {
  const s = c.sec;
  const flip = ramp(c.abs, wf(174, "turned"), 1.3);
  return (
    <Stage c={c} z0={1} z1={1.02} focus={[960, 540]} over={<>
      <Chip text="TIANJING · 1853" o={ramp(c.abs, c.from + 0.2)} />
      <Fig x={lerp(300, 960, Math.min(1, s / 4))} y={1000} scale={1.1} {...look("farmer")} walk={s < 4 ? s * 6 : undefined} rightArm={s > 4 ? osc(s, 1.4, 100, 150) : 20} look={osc(s, 1.6, -1, 1)} mood="surprised" />
    </>}>
      <g transform={`rotate(${180 * flip} 960 540)`}>
        <rect width={1920} height={1080} fill="url(#tpSky)" />
        <Clouds sec={s} />
        {[160, 560, 960, 1360, 1760].map((x, i) => (
          <g key={x} stroke={INK} strokeWidth={5}>
            <rect x={x - 150} y={460} width={300} height={300} fill={["#e9d3a6", "#f2c98a", "#e8b990", "#efdcb2", "#e9d3a6"][i]} />
            <path d={`M ${x - 180} 470 L ${x} 380 L ${x + 180} 470 Z`} fill="#3d4a5c" />
          </g>
        ))}
        <Banner x={600} y={760} h={400} text="天" wave={s * 2} />
        <rect x={-20} y={760} width={1960} height={340} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b175–176: the Land System of the Heavenly Dynasty
const landSystem = (c: Ctx) => {
  const s = c.sec;
  const tear = ramp(c.abs, wf(176, "abolished"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      <Tag x={1300} y={1030} text="DECADES BEFORE MARXISM REACHED EAST ASIA" o={ramp(c.abs, wf(175, "Marxism"))} size={24} />
      <Tag x={500} y={1030} text="PRIVATE LAND ABOLISHED — ON PAPER" o={tear} size={24} />
    </>}>
      <rect width={1920} height={1080} fill={P.parch} />
      <Panel x={980} y={120} w={760} h={760} fill="#fbf3dc">
        {Array.from("天朝田畝制度").map((ch, i) => <text key={i} x={1640 - Math.floor(i / 3) * 120} y={280 + (i % 3) * 140} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={110} fill={P.crimsonDeep}>{ch}</text>)}
        <text x={1360} y={760} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>THE LAND SYSTEM OF</text>
        <text x={1360} y={806} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>THE HEAVENLY DYNASTY</text>
      </Panel>
      {/* an official tears up a landlord's deeds; the landlord protests */}
      <Fig x={520} y={980} scale={1.1} {...TPOFF} rightArm={lerp(80, 115, tear)} leftArm={lerp(60, 30, tear)} mood="stern" />
      <g transform={`translate(${730 - tear * 50} ${720 + tear * 120}) rotate(${-tear * 30})`}><rect x={-60} y={-80} width={60} height={140} fill="#f4e8c8" stroke={INK} strokeWidth={4} /></g>
      <g transform={`translate(${730 + tear * 50} ${720 + tear * 120}) rotate(${tear * 30})`}><rect x={0} y={-80} width={60} height={140} fill="#f4e8c8" stroke={INK} strokeWidth={4} /></g>
      <Fig x={180} y={990} scale={1.0} {...look("lihz")} hat="skullcap" coat="#6a4a3a" rightArm={osc(s, 0.8, 90, 140)} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b177: nine grades of land, shared by headcount — women as equals
const plots = (c: Ctx) => {
  const s = c.sec;
  const eq = ramp(c.abs, wf(177, "women"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={110} text="9 GRADES OF FARMLAND" o={ramp(c.abs, wf(177, "nine"))} />
      <Tag x={1400} y={110} text="SHARED BY HEADCOUNT · WOMEN = MEN" o={eq} />
    </>}>
      <rect width={1920} height={1080} fill="#a9cfe0" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M ${i * 214 - 20} 300 L ${(i + 1) * 214 - 20} 300 L ${(i + 1) * 214 + 40} 1080 L ${i * 214 + 40} 1080 Z`} fill={`hsl(${95 + i * 4}, ${30 + i * 5}%, ${58 - i * 3}%)`} stroke={INK} strokeWidth={4} opacity={ramp(c.abs, wf(177, "graded") + i * 0.1, 0.3)} />
      ))}
      {/* a man and a woman each drive a stake into an equal plot; a clerk measures */}
      <Fig x={520} y={980} scale={1.0} {...CIV(0)} holdR="hammer" rightArm={osc(s, 0.8, 100, 160)} mood="happy" />
      <Fig x={1000} y={980} scale={1.0} {...WOMAN(1)} holdR="hammer" rightArm={osc(s + 0.4, 0.8, 100, 160)} mood="happy" />
      <Fig x={1500} y={980} scale={1.0} facing={-1} {...TPOFF} holdR="scroll" rightArm={osc(s, 2, 60, 90)} mood="calm" />
      {[620, 1100].map((x) => <rect key={x} x={x} y={880} width={16} height={100} fill="#8a5a2b" stroke={INK} strokeWidth={3} />)}
      <g opacity={eq}>
        <text x={760} y={620} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={110} fill={P.crimson}>=</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b178: the surplus to the Sacred Treasury; weddings, funerals, care
const treasury = (c: Ctx) => {
  const s = c.sec;
  const uses: [string, number, string][] = [
    ["WEDDINGS", wf(178, "weddings"), P.crimson],
    ["FUNERALS", wf(178, "funerals"), "#e8e4dc"],
    ["SICKNESS & OLD AGE", wf(178, "sickness"), "#7fbf8f"],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Tag x={760} y={1030} text="聖庫 · THE SACRED TREASURY" o={ramp(c.abs, wf(178, "Sacred"))} />}>
      <rect width={1920} height={1080} fill="#d9c08a" />
      <rect x={0} y={860} width={1920} height={220} fill="#9a7a50" stroke={INK} strokeWidth={5} />
      <rect x={520} y={380} width={480} height={480} fill="#a06a36" stroke={INK} strokeWidth={6} />
      <path d="M 480 390 L 760 230 L 1040 390 Z" fill="#6b3f1e" stroke={INK} strokeWidth={6} />
      <rect x={680} y={640} width={160} height={220} fill="#3a2414" stroke={INK} strokeWidth={5} />
      <rect x={640} y={440} width={240} height={90} rx={8} fill={P.gold} stroke={INK} strokeWidth={5} />
      <text x={760} y={505} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={64} fill={P.crimsonDeep}>聖庫</text>
      {/* families carry in rice, silk and coin */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(-150 + i * 160, 560 + i * 20, ((s * 0.14 + i * 0.3) % 1))} y={1000} scale={0.85} {...(i === 1 ? WOMAN(0) : CIV(i))} holdR={i === 1 ? "pole" : "keg"} rightArm={i === 1 ? 112 : 100} leftArm={i === 1 ? 14 : 100} walk={s * 6 + i} mood="calm" />
      ))}
      {uses.map(([t, at, col], i) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${1260 + (i % 2) * 360} ${280 + i * 200}) scale(${k})`}>
            <circle r={70} fill={col} stroke={INK} strokeWidth={6} />
            <text x={0} y={20} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={INK}>{["囍", "奠", "養"][i]}</text>
            <text x={0} y={110} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b179–181: the bans
const BANS: [string, string][] = [["OPIUM = DEATH", "Opium"], ["GAMBLING", "Gambling"], ["ALCOHOL", "alcohol"], ["TOBACCO", "tobacco"], ["SLAVERY", "slavery"], ["PROSTITUTION", "prostitution"], ["BRIDE-BUYING", "bride-buying"]];
const bans = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 540]} over={<Tag x={960} y={90} text="OUTLAWED IN THE HEAVENLY KINGDOM" o={ramp(c.abs, wf(179, "outlawed"))} />}>
      <rect width={1920} height={1080} fill="#8f949c" />
      <rect x={0} y={880} width={1920} height={200} fill="#b59a72" stroke={INK} strokeWidth={5} />
      <Panel x={120} y={160} w={1160} h={640} fill="#fbf3dc">
        {BANS.map(([t, w], i) => {
          const at = wf(i === 0 ? 180 : 181, w);
          const k = ramp(c.abs, at, 0.3);
          const x = 200 + (i % 2) * 540;
          const y = 260 + Math.floor(i / 2) * 140;
          return (
            <g key={t} opacity={0.15 + 0.85 * k}>
              <text x={x} y={y + 30} fontFamily={TITLE} fontWeight={900} fontSize={i === 0 ? 46 : 42} fill={i === 0 ? P.crimson : INK}>{t}</text>
              <line x1={x - 10} y1={y + 16} x2={x + t.length * 30} y2={y + 16} stroke={P.crimson} strokeWidth={8} opacity={ramp(c.abs, at + 0.3, 0.2)} />
            </g>
          );
        })}
      </Panel>
      {/* an official pastes up the edict; a man smashes a wine jar; another snaps a pipe */}
      <Fig x={1420} y={990} scale={1.0} facing={-1} {...TPOFF} rightArm={osc(s, 1.2, 120, 160)} mood="stern" />
      <Fig x={1700} y={990} scale={0.95} facing={-1} {...CIV(2)} holdR="hammer" rightArm={osc(s, 0.7, 165, 80)} mood="angry" />
      <path d="M 1560 990 L 1590 900 Q 1620 880 1650 900 L 1680 990 Z" fill="#8a6a4a" stroke={INK} strokeWidth={4} opacity={osc(s, 0.7, 0, 1) > 0.8 ? 0.4 : 1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b182: foot-binding abolished
const feet = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(182, "foot-binding"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<Tag x={960} y={150} text="FOOT-BINDING ABOLISHED" o={ramp(c.abs, wf(182, "abolished"))} size={36} />}>
      <rect width={1920} height={1080} fill="#e6cf9e" />
      <rect x={0} y={860} width={1920} height={220} fill="#9a7048" stroke={INK} strokeWidth={5} />
      <rect x={570} y={872} width={150} height={20} rx={6} fill="#8a5a2b" stroke={INK} strokeWidth={4} />
      <line x1={590} y1={892} x2={585} y2={980} stroke={INK} strokeWidth={8} /><line x1={700} y1={892} x2={705} y2={980} stroke={INK} strokeWidth={8} />
      {/* a seated woman unwinds the long binding cloth and throws it aside; another walks off freely */}
      <Fig x={640} y={980} scale={1.1} {...WOMAN(1)} hat="none" hair="bun" pose="sit" lean={lerp(28, 4, k)} nod={lerp(16, 0, k)} rightArm={osc(s, 0.6, 30, 120)} leftArm={osc(s, 0.7, 120, 30)} mood={k > 0.6 ? "happy" : "calm"} />
      <path d={`M 760 950 Q ${900 + 100 * k} ${900 - 120 * k} ${1100 + 160 * k} ${960 - 40 * k}`} stroke="#f4ede0" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M 760 950 Q ${900 + 100 * k} ${900 - 120 * k} ${1100 + 160 * k} ${960 - 40 * k}`} stroke={INK} strokeWidth={3} fill="none" strokeDasharray="10 14" />
      <Fig x={lerp(1300, 2150, Math.min(1, s / 7))} y={990} scale={1.0} {...WOMAN(0)} walk={s * 6} rightArm={osc(s, 0.5, 20, 40)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b183: women officials and all-female combat units
const women = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={480} y={1020} text="WOMEN'S ADMINISTRATIVE OFFICES" o={ramp(c.abs, wf(183, "administrative"))} size={24} />
      <Tag x={1440} y={1020} text="ALL-FEMALE COMBAT UNITS" o={ramp(c.abs, wf(183, "all-female"))} size={24} />
    </>}>
      <rect width={960} height={1080} fill="#e6cf9e" />
      <rect x={0} y={840} width={960} height={240} fill="#9a7048" stroke={INK} strokeWidth={5} />
      {[0, 1].map((i) => (
        <g key={i}>
          <Desk x={300 + i * 380} y={760} w={260} />
          <Fig x={190 + i * 380} y={960} scale={0.95} {...WOMAN(i)} hat="none" pose="sit" lean={14} nod={10} holdR="brush" rightArm={osc(s + i * 0.4, 0.8, 60, 78)} mood="stern" />
        </g>
      ))}
      <g transform="translate(960 0)">
        <Karst sec={s} g={840} />
        {[0, 1, 2].map((i) => <Fig key={i} x={200 + i * 260} y={980} scale={0.9} {...look("tpWoman")} holdR="spear" rightArm={osc(s + i * 0.1, 1.1, 25, 95)} lean={osc(s, 1.1, 0, 14)} mood="angry" />)}
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b184: new exams — Hong's annotated Bible replaces the classics
const newExams = (c: Ctx) => {
  const s = c.sec;
  const swap = ramp(c.abs, wf(184, "scrapped"), 1.0);
  const bible = ramp(c.abs, wf(184, "Bible"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={150} text="THE CLASSICS OUT · HONG'S BIBLE IN" o={swap} />}>
      <g opacity={0.45}><ExamCells sec={s} rows={2} cols={6} /></g>
      <rect x={0} y={820} width={1920} height={260} fill="#a9774a" stroke={INK} strokeWidth={5} />
      {/* an official tips the Confucian books into a basket and hands out yellow Bibles */}
      <path d="M 380 980 L 360 860 L 560 860 L 540 980 Z" fill="#c9a06a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(${lerp(700, 460, swap)} ${lerp(760, 860, swap)}) rotate(${swap * 70})`}><Books x={0} y={0} n={4} /></g>
      <Fig x={760} y={1000} scale={1.05} {...TPOFF} rightArm={lerp(110, 30, swap)} leftArm={lerp(40, 100, bible)} holdL={bible > 0 ? "book" : "none"} mood="stern" />
      <Fig x={1200} y={1000} scale={1.0} facing={-1} {...look("hongYoung")} coat="#6aa088" rightArm={lerp(20, 95, bible)} mood="calm" />
      <Fig x={1450} y={1000} scale={1.0} facing={-1} {...look("hongYoung")} coat="#8a7aa8" holdR={bible > 0.5 ? "book" : "none"} rightArm={bible > 0.5 ? 60 : 30} nod={10} mood="worried" />
    </Stage>
  );
};

export const p9: Shot[] = [
  { b: 168, kind: "draw", note: "A Taiping recruiting table by the river: an officer hands out red headcloths as boatmen, smugglers and farmers walk up", draw: recruits },
  { b: 169, kind: "draw", note: "Rows of yellow-flagged junks fill the Yangtze to the horizon; counter 20,000 → 500,000 PEOPLE; 10,000 BOATS", draw: floating },
  { b: 170, kind: "draw", note: "Nanjing, 19 March 1853: a mine blows a breach in the wall; Taiping soldiers rush through the smoke", draw: storm },
  {
    b: 170,
    w: 15,
    kind: "terrain",
    note: "3D lower Yangtze: Nanjing — the old Ming southern capital, the last native Han dynasty before the Manchu conquest",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 117.2, lat: 30.4, dist: 1500, pitch: 60 },
      { at: 1, lon: 118.6, lat: 31.4, dist: 700, pitch: 54 },
    ],
    date: "19 March 1853",
    layers: [
      { pulse: PL.nanjing, color: "#f7bd2f", at: 0.1 },
      { city: PL.nanjing, text: "NANJING", capital: true, at: 0.15 },
      { label: [118.8, 32.75], text: "THE MING SOUTHERN CAPITAL", size: 34, at: 0.45 },
    ],
  },
  { b: 171, kind: "draw", note: "Night: the walls of Nanjing's Manchu citadel in fire and smoke, red-tinted; stamp 妖 DEMONS — HONG'S THEOLOGY (no figures, no gore)", draw: citadel },
  { b: 172, kind: "card", note: "The Manchu garrison and tens of thousands of Manchu men, women and children killed", title: "THE MANCHU CITADEL", host: "r", mood: "grumpy", body: { num: "tens of thousands", caption: "Manchu soldiers, men, women and children killed", note: "branded 'demons', not enemies" } },
  { b: 173, kind: "draw", note: "Hong rides in a gilded sedan chair carried by a dozen bearers; townspeople kneel; the gate plaque 南京 becomes 天京 TIANJING", draw: entry },
  { b: 174, kind: "draw", note: "A peasant walks into Tianjing and looks around as the whole street turns upside down", draw: upsideDown },
  { b: 175, kind: "draw", note: "The document 天朝田畝制度 THE LAND SYSTEM OF THE HEAVENLY DYNASTY; an official tears a landlord's deeds: PRIVATE LAND ABOLISHED — ON PAPER", draw: landSystem },
  { b: 177, kind: "draw", note: "Farmland in nine graded strips; a man and a woman each hammer a stake into an equal plot, a clerk records: WOMEN = MEN", draw: plots },
  { b: 178, kind: "draw", note: "Families carry rice, silk and coin into the 聖庫 Sacred Treasury; WEDDINGS 囍 / FUNERALS 奠 / SICKNESS & OLD AGE 養 pop up", draw: treasury, sfx: [[0.6, "card"], [0.75, "card"], [0.88, "card"]] },
  { b: 179, kind: "draw", note: "An edict board: OPIUM = DEATH, GAMBLING, ALCOHOL, TOBACCO, SLAVERY, PROSTITUTION, BRIDE-BUYING struck through one by one; a man smashes a wine jar", draw: bans },
  { b: 182, kind: "draw", note: "A seated woman unwinds her binding cloth and flings it away; another strides past: FOOT-BINDING ABOLISHED", draw: feet },
  { b: 183, kind: "draw", note: "Split: women officials writing at desks / an all-female unit drilling with spears", draw: women },
  { b: 184, kind: "draw", note: "Exam hall: an official tips the Confucian classics into a basket and hands candidates yellow Bibles: THE CLASSICS OUT · HONG'S BIBLE IN", draw: newExams },
];
