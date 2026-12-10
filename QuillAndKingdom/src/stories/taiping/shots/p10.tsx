// Part 10 (22:30–25:00): chapter 3 end — the armed prison camp behind the manifesto, segregation, the kings' hypocrisy,
// the fatal pause of spring 1853, the doomed Northern Expedition (beats 185–203). Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  CJK, Chip, Clouds, Desk, Fig, Horse, INK, Panel, Stage, Tag, lerp, look, osc, ramp, wf,
} from "../draw";

const REBEL = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const GUARD = { ...look("tpSoldier"), holdR: "spear" as const, rightArm: 25 };
const CIV = (i: number) => ({ ...look("farmer"), hair: "long" as const, hat: "redwrap" as const, coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#7a5a6a"][i % 4] });
const WIFE = (i: number) => ({ ...look("hakkaWoman"), hat: "none" as const, coat: ["#2f4f8f", "#7a4a6a", "#4a7a6a"][i % 3] });
const KING = look("hongKing");
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const CANAL: [number, number][] = [PL.nanjing, p(119.4, 32.4), p(119.0, 33.6), p(117.3, 34.3), p(116.6, 35.4), p(115.7, 36.8), p(117.2, 39.1), PL.beijing];

/** a walled city street (Tianjing) with a ground at g */
const Street: React.FC<{ sec: number; g?: number; dim?: number }> = ({ sec, g = 820, dim = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="url(#tpSky)" />
    <Clouds sec={sec} />
    {[160, 560, 960, 1360, 1760].map((x, i) => (
      <g key={x} stroke={INK} strokeWidth={5}>
        <rect x={x - 160} y={g - 330} width={320} height={330} fill={["#e9d3a6", "#f2c98a", "#e8b990", "#efdcb2", "#e9d3a6"][i]} />
        <path d={`M ${x - 190} ${g - 320} L ${x} ${g - 420} L ${x + 190} ${g - 320} Z`} fill="#3d4a5c" />
        <rect x={x - 40} y={g - 150} width={80} height={150} fill="#3a2414" />
      </g>
    ))}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill="#c9a77a" stroke={INK} strokeWidth={5} />
    {dim > 0 && <rect width={1920} height={1080} fill="#1c2030" opacity={dim} />}
  </g>
);

const Bench: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => (
  <g stroke={INK} strokeWidth={4}>
    <rect x={x0} y={y} width={x1 - x0} height={18} rx={6} fill="#8a5a2b" />
    <line x1={x0 + 20} y1={y + 18} x2={x0 + 16} y2={y + 90} strokeWidth={8} /><line x1={x1 - 20} y1={y + 18} x2={x1 - 16} y2={y + 90} strokeWidth={8} />
  </g>
);

// ---------------------------------------------------------------- b185: the manifesto peels away — a militarized reality
const manifesto = (c: Ctx) => {
  const s = c.sec;
  const peel = ramp(c.abs, wf(185, "beneath"), 2.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={960} y={1030} text="A SUFFOCATING, MILITARIZED REALITY" o={ramp(c.abs, wf(185, "militarized"))} />}>
      <Street sec={s} dim={0.15} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={((i * 520 + s * 70) % 2300) - 200} y={960} scale={0.85} {...REBEL(i)} {...GUARD} walk={s * 5 + i} mood="stern" />)}
      <g transform={`translate(0 ${-1200 * peel})`}>
        <rect width={1920} height={1080} fill={P.parch} />
        <text x={960} y={420} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={P.crimson}>天下一家</text>
        <text x={960} y={560} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={INK}>ALL UNDER HEAVEN, ONE FAMILY</text>
        <text x={960} y={640} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#6b5536">the egalitarian manifesto</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b186–188: total segregation — families split
const split = (c: Ctx) => {
  const s = c.sec;
  const sep = ramp(c.abs, wf(187, "separated"), 2.0);
  const wall = ramp(c.abs, wf(188, "Men"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={960} y={120} text="TOTAL GENDER SEGREGATION" o={ramp(c.abs, wf(186, "gender"))} />
      <Tag x={460} y={1030} text="MEN: MILITARY CAMPS · LABOR GUILDS" o={ramp(c.abs, wf(188, "camps"))} size={22} />
      <Tag x={1460} y={1030} text="WOMEN: GUARDED BARRACKS" o={ramp(c.abs, wf(188, "barracks"))} size={22} />
    </>}>
      <Street sec={s} />
      {/* a family pulled apart by two guards; a wall rises between them */}
      <Fig x={lerp(820, 440, sep)} y={960} scale={1.0} facing={-1} {...CIV(0)} walk={sep > 0 && sep < 1 ? s * 4 : undefined} rightArm={lerp(80, 30, sep)} leftArm={lerp(14, 90, sep)} look={1} mood="worried" />
      <Fig x={lerp(640, 240, sep)} y={960} scale={1.0} facing={-1} {...GUARD} {...REBEL(0)} holdR="spear" walk={sep > 0 && sep < 1 ? s * 4 : undefined} mood="stern" />
      <Fig x={lerp(1100, 1480, sep)} y={960} scale={1.0} {...WIFE(0)} walk={sep > 0 && sep < 1 ? s * 4 : undefined} rightArm={lerp(80, 30, sep)} leftArm={lerp(14, 90, sep)} look={-1} mood="worried" />
      <Fig x={lerp(1230, 1620, sep)} y={960} scale={0.62} {...WIFE(1)} hair="bun" walk={sep > 0 && sep < 1 ? s * 4 : undefined} rightArm={osc(s, 1, 120, 150)} look={-1} mood="worried" />
      <Fig x={lerp(1380, 1780, sep)} y={960} scale={1.0} {...look("tpWoman")} walk={sep > 0 && sep < 1 ? s * 4 : undefined} mood="stern" />
      <rect x={930} y={lerp(1000, 520, wall)} width={60} height={lerp(0, 480, wall)} fill="#8f949c" stroke={INK} strokeWidth={5} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b189–190: a word at the doorway, under an officer's eye
const doorway = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<>
      <Tag x={960} y={120} text="MARRIED COUPLES MAY NOT SHARE A ROOM" o={ramp(c.abs, wf(189, "forbidden"))} />
      <Tag x={960} y={1030} text="BREAKING THE DECREE = DEATH" o={ramp(c.abs, wf(190, "death"))} />
    </>}>
      <rect width={1920} height={1080} fill="#d9c08a" />
      <rect x={760} y={260} width={400} height={600} fill="#3a2414" stroke={INK} strokeWidth={6} />
      <rect x={720} y={220} width={480} height={60} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
      <rect x={0} y={860} width={1920} height={220} fill="#9a7048" stroke={INK} strokeWidth={5} />
      <Fig x={1000} y={900} scale={0.95} facing={-1} {...WIFE(2)} rightArm={osc(s, 1.6, 40, 80)} nod={8} mood="worried" />
      <Fig x={640} y={960} scale={1.0} {...CIV(1)} rightArm={osc(s, 1.4, 50, 95)} lean={8} mood="worried" />
      <Fig x={1420} y={960} scale={1.05} facing={-1} {...look("tpWoman")} holdR="spear" rightArm={25} leftArm={osc(s, 3, 60, 80)} nod={osc(s, 2.5, -4, 4)} mood="stern" look={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b191: "only until the Manchus are gone" — an armed prison camp
const prison = (c: Ctx) => {
  const s = c.sec;
  const bars = ramp(c.abs, wf(191, "prison"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={600} y={150} text="“ONLY UNTIL THE MANCHUS ARE DRIVEN OUT”" o={ramp(c.abs, wf(191, "insisted"))} size={24} />
      <Tag x={1400} y={1030} text="LESS ZION — MORE PRISON CAMP" o={bars} />
    </>}>
      <Street sec={s} />
      <Fig x={300} y={980} scale={1.05} {...look("tpSoldier")} outfit="gown" coat="#e8b23a" holdR="scroll" rightArm={osc(s, 2, 120, 150)} mood="stern" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={((i * 300 + s * 60) % 1100) + 440} y={960} scale={0.8} {...CIV(i)} holdR="pole" rightArm={112} walk={s * 5 + i} lean={10} nod={10} mood="worried" />)}
      <Fig x={1780} y={980} scale={1.0} facing={-1} {...GUARD} {...REBEL(1)} holdR="spear" mood="stern" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 170 + 30} y={lerp(-1100, 0, bars)} width={22} height={1080} fill="#2a2a30" opacity={0.85} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b193: millet for the people, a palace for Hong
const hypocrisy = (c: Ctx) => {
  const s = c.sec;
  const pal = ramp(c.abs, wf(193, "Hong"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={480} y={1030} text="RATIONED MILLET · RINGS TO THE TREASURY" o={ramp(c.abs, wf(193, "rationed"))} size={22} />
      <Tag x={1440} y={1030} text="HONG: THE GOVERNOR'S PALACE" o={ramp(c.abs, wf(193, "palace"))} size={22} />
    </>}>
      <rect width={960} height={1080} fill="#c9b08a" />
      <rect x={0} y={820} width={960} height={260} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <Bench x0={110} x1={460} y={900} />
      {[0, 1].map((i) => <Fig key={i} x={180 + i * 200} y={980} scale={0.8} {...CIV(i)} pose="sit" lean={20} nod={14} rightArm={osc(s + i, 0.8, 70, 100)} mood="worried" />)}
      {[0, 1].map((i) => <ellipse key={i} cx={260 + i * 200} cy={830} rx={30} ry={12} fill="#e8d8a8" stroke={INK} strokeWidth={3} />)}
      <Fig x={640} y={980} scale={0.85} {...WIFE(0)} rightArm={lerp(30, 90, osc(s, 2.4, 0, 1))} mood="worried" />
      <Fig x={840} y={980} scale={0.85} facing={-1} {...look("tpSoldier")} outfit="gown" coat="#e8b23a" holdR="none" rightArm={lerp(90, 40, osc(s, 2.4, 0, 1))} mood="stern" />
      <circle cx={740} cy={lerp(780, 760, osc(s, 2.4, 0, 1))} r={10} fill="none" stroke={P.gold} strokeWidth={5} />
      <g opacity={0.25 + 0.75 * pal}>
        <rect x={962} width={958} height={1080} fill="#f4c94a" />
        <rect x={962} y={0} width={958} height={1080} fill="url(#tpGlow)" opacity={0.6} />
        {[1100, 1360, 1620, 1860].map((x) => <rect key={x} x={x - 22} y={0} width={44} height={820} fill="#c8323a" stroke={INK} strokeWidth={4} />)}
        <rect x={962} y={820} width={958} height={260} fill="#a0603a" stroke={INK} strokeWidth={5} />
        <Desk x={1500} y={800} w={420} />
        {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={1360 + i * 90} cy={792} rx={34} ry={14} fill={["#d8503a", "#f7bd2f", "#7fbf6f", "#c8323a"][i]} stroke={INK} strokeWidth={3} />)}
        <Fig x={1240} y={1000} scale={1.0} {...KING} holdL="none" pose="sit" rightArm={osc(s, 1.2, 70, 110)} mood="smug" />
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b194: behind high yellow walls
const yellowWalls = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<Tag x={960} y={1030} text="BEHIND HIGH YELLOW WALLS · DOZENS OF CONCUBINES" o={ramp(c.abs, wf(194, "harem"))} size={26} />}>
      <rect width={1920} height={1080} fill="#a9cfe0" />
      <path d="M 560 300 L 760 180 L 1160 180 L 1360 300 Z" fill="#e0a21c" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={300} width={1960} height={560} fill="#f4c94a" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={i * 100 - 20} y={276} width={70} height={30} fill="#c8323a" stroke={INK} strokeWidth={4} />)}
      <rect x={840} y={560} width={240} height={300} rx={10} fill="#c8323a" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={860} width={1960} height={220} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* attendants carry trays and fans in through the gate; a guard woman closes it */}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={((i * 240 + s * 80) % 1100) - 200} y={980} scale={0.8} {...look("tpWoman")} hair="long" coat={["#e8a0b0", "#f4c94a", "#a0c8e8", "#c8e0a0"][i]} holdR={i % 2 ? "scroll" : "none"} rightArm={i % 2 ? 60 : 100} leftArm={i % 2 ? 20 : 100} walk={s * 5 + i} mood="calm" />
      ))}
      <Fig x={1240} y={980} scale={0.9} facing={-1} {...look("tpWoman")} holdR="spear" rightArm={25} leftArm={osc(s, 2, 70, 110)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b195: the kings' parades — kneel fast or die
const parade = (c: Ctx) => {
  const s = c.sec;
  const late = ramp(c.abs, wf(195, "executed"), 0.8);
  const x0 = lerp(-600, 300, Math.min(1, s / 8));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="LAVISH PALACES · GONGS · YELLOW PARASOLS" o={ramp(c.abs, wf(195, "lavish"))} size={24} />
      <Tag x={1450} y={150} text="KNEEL FAST — OR DIE" o={late} />
    </>}>
      <Street sec={s} />
      {/* gong-beater, Yang under a yellow parasol on a carried chair, guards */}
      <Fig x={x0 + 380} y={970} scale={0.8} {...REBEL(0)} holdR="hammer" rightArm={osc(s, 0.6, 90, 140)} walk={s < 8 ? s * 5 : undefined} mood="stern" />
      <circle cx={x0 + 470} cy={800} r={44} fill={P.gold} stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 ${s < 8 ? -Math.abs(Math.sin(s * 5)) * 5 : 0})`}>
        <line x1={x0 + 150} y1={560} x2={x0 + 150} y2={900} stroke="#6b3f1e" strokeWidth={8} />
        <path d={`M ${x0 + 20} 570 Q ${x0 + 150} 470 ${x0 + 280} 570 Z`} fill={P.gold} stroke={INK} strokeWidth={5} />
        <Fig x={x0 + 120} y={900} scale={0.85} {...look("yang")} pose="sit" rightArm={osc(s, 2, 60, 100)} mood="smug" />
      </g>
      {[-1, 1].map((sd) => <Fig key={sd} x={x0 + 120 + sd * 150} y={980} scale={0.75} {...REBEL(1)} rightArm={150} leftArm={150} walk={s < 8 ? s * 5 + sd : undefined} mood="stern" />)}
      {/* bystanders drop to their knees; one is too slow and is seized */}
      {[0, 1, 2].map((i) => <Fig key={i} x={1060 + i * 160} y={1000} scale={0.8} facing={-1} {...CIV(i)} pose="kneel" lean={30} nod={16} rightArm={20} mood="worried" />)}
      <Fig x={1580} y={1000} scale={0.8} facing={-1} {...CIV(3)} pose={late > 0.5 ? "kneel" : "stand"} rightArm={late > 0 ? 150 : 40} leftArm={late > 0 ? 150 : 20} mood="surprised" />
      <Fig x={lerp(2050, 1730, late)} y={1000} scale={0.85} facing={-1} {...GUARD} {...REBEL(2)} holdR="sword" rightArm={lerp(30, 100, late)} walk={late > 0 && late < 1 ? s * 8 : undefined} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b196: one strategic decision, spring 1853
const decision = (c: Ctx) => {
  const s = c.sec;
  const tok = ramp(c.abs, wf(196, "decision"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 560]} over={<Chip text="TIANJING · SPRING 1853" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#7a5232" />
      <rect x={360} y={560} width={1200} height={60} fill="#6b3f1e" stroke={INK} strokeWidth={6} />
      <Panel x={460} y={300} w={1000} h={260} fill="#e8d8a8">
        <path d="M 520 520 Q 800 420 1000 470 Q 1200 400 1420 340" stroke="#5d9ac2" strokeWidth={14} fill="none" />
        <text x={1340} y={360} fontFamily={CJK} fontWeight={900} fontSize={40} fill={P.crimsonDeep}>北京</text>
        <text x={960} y={470} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={40} fill={P.crimsonDeep}>天京</text>
      </Panel>
      <circle cx={lerp(960, 900, tok)} cy={lerp(430, 470, tok)} r={22} fill={P.gold} stroke={INK} strokeWidth={5} />
      <Fig x={760} y={980} scale={1.1} {...KING} holdL="none" rightArm={lerp(60, 120, osc(s, 2, 0, 1))} lean={14} mood="calm" />
      <Fig x={1200} y={980} scale={1.1} facing={-1} {...look("yang")} rightArm={osc(s, 1.6, 100, 130)} mood="smug" />
      <text x={960} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={48} fill={P.goldLight} opacity={ramp(c.abs, wf(196, "costly"))}>THE MOST COSTLY DECISION</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b197–198: Beijing stood practically naked
const naked = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="BEIJING · 1853" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={500} y={160} text="TREASURY SCRAPED BARE" o={ramp(c.abs, wf(198, "treasury"))} />
      <Tag x={1420} y={160} text="BANNER REGIMENTS SCATTERED" o={ramp(c.abs, wf(198, "scattered"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c9a06a" />
      <rect x={0} y={840} width={1920} height={240} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      {/* an official tips up an empty treasury chest — a moth flies out */}
      <g transform={`rotate(${osc(s, 3, -20, -40)} 620 820)`}>
        <rect x={500} y={680} width={240} height={140} fill="#6b4a2a" stroke={INK} strokeWidth={6} />
      </g>
      <path d={`M ${660 + 40 * Math.sin(s * 3)} ${600 - (s * 30) % 200} l 14 -10 l 14 10 l -14 6 Z`} fill="#ccc" stroke={INK} strokeWidth={2} />
      <Fig x={250} y={990} scale={1.05} {...look("lihz")} hat="official" rightArm={osc(s, 3, 90, 120)} lean={12} mood="worried" />
      {/* banner soldiers lounge, one dozes on his flag */}
      <Bench x0={1110} x1={1540} y={910} />
      <Fig x={1200} y={1000} scale={0.9} {...look("qingSoldier")} coat="#e8c23a" holdR="none" pose="sit" lean={-14} nod={-20} rightArm={20} mood="calm" />
      <Fig x={1450} y={1000} scale={0.9} facing={-1} {...look("qingSoldier")} coat="#e8e4dc" holdR="none" pose="sit" lean={18} nod={14} rightArm={osc(s, 2, 60, 90)} mood="sly" />
      <Fig x={lerp(1650, 2050, (s % 7) / 7)} y={1000} scale={0.9} {...look("qingSoldier")} coat="#2f63b0" holdR="flag" rightArm={30} walk={s * 4} nod={14} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b200: instead — building a New Jerusalem
const newJerusalem = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={1030} text="A NEW JERUSALEM ON THE YANGTZE" o={ramp(c.abs, wf(200, "New"))} />}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      {/* a palace frame going up: builders haul beams and hammer */}
      {[700, 960, 1220].map((x) => <rect key={x} x={x - 18} y={380} width={36} height={460} fill="#c8323a" stroke={INK} strokeWidth={5} />)}
      <rect x={640} y={360} width={640} height={36} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
      <path d={`M 600 360 L 960 ${lerp(360, 220, Math.min(1, s / 4))} L 1320 360 Z`} fill="#e0a21c" stroke={INK} strokeWidth={5} opacity={Math.min(1, s / 2)} />
      <rect x={-20} y={840} width={1960} height={240} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      <Fig x={1180} y={lerp(360, 220, Math.min(1, s / 4)) + (360 - lerp(360, 220, Math.min(1, s / 4))) * (220 / 360) + 4} scale={0.55} {...REBEL(0)} holdR="hammer" rightArm={osc(s, 0.6, 100, 160)} mood="stern" />
      <Fig x={lerp(-200, 600, (s % 5) / 5)} y={960} scale={0.85} {...REBEL(1)} holdR="pole" rightArm={112} walk={s * 5} lean={10} mood="stern" />
      <Fig x={1560} y={980} scale={1.0} facing={-1} {...KING} holdL="none" rightArm={osc(s, 2, 90, 120)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b202: southern troops on the freezing northern plains
const freezing = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="NO WINTER COATS · NO CAVALRY · NO SUPPLY BASES" o={ramp(c.abs, wf(202, "without"))} size={26} />}>
      <rect width={1920} height={1080} fill="#c8d4e0" />
      <path d="M -20 600 Q 960 560 1940 600 L 1940 1080 L -20 1080 Z" fill="#f4f6f8" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={(i * 211 + s * 40) % 1920} cy={(i * 97 + s * 120) % 1080} r={3 + (i % 3)} fill="#fff" />)}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={((i * 420 + s * 45) % 2200) - 200} y={900 + (i % 2) * 60} scale={0.9} {...REBEL(i)} holdR="spear" rightArm={25} leftArm={100} walk={s * 3 + i} lean={18} nod={14} mood="worried" />
      ))}
      <path d="M 1500 900 q 10 -20 20 0" stroke={INK} strokeWidth={3} fill="none" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b203: early 1855 — Sengge Rinchen's Mongol horsemen
const cavalry = (c: Ctx) => {
  const s = c.sec;
  const x0 = lerp(2200, 900, Math.min(1, s / 5));
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="EARLY 1855" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={150} text="SENGGE RINCHEN · MONGOL CAVALRY" o={ramp(c.abs, wf(203, "Sengge"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8d4e0" />
      <path d="M -20 600 Q 960 560 1940 600 L 1940 1080 L -20 1080 Z" fill="#f4f6f8" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => {
        const x = x0 + i * 300;
        const y = 860 + (i % 2) * 120;
        return (
          <g key={i}>
            <Fig x={x - 20} y={y - 190} scale={0.62} facing={-1} {...look("sengge")} {...(i ? { hat: "fur" as const, beard: "none" as const, coat: "#5a7ab0" } : {})} pose="sit" holdR="sword" rightArm={osc(s + i, 0.5, 100, 160)} mood="angry" />
            <Horse x={x} y={y} s={0.9} sec={s + i * 0.3} facing={-1} c={["#8a5a32", "#5a4a3a", "#a07a4a"][i]} />
          </g>
        );
      })}
      {[0, 1, 2].map((i) => <Fig key={`t${i}`} x={lerp(700 - i * 160, -200 - i * 160, Math.max(0, (s - 2) / 4))} y={940} scale={0.85} facing={-1} {...REBEL(i)} holdR="none" rightArm={150} leftArm={150} walk={s * 10 + i} mood="surprised" />)}
    </Stage>
  );
};

export const p10: Shot[] = [
  { b: 185, kind: "draw", note: "The parchment manifesto 天下一家 'All under Heaven, one family' peels away to a street of armed guards marching", draw: manifesto },
  { b: 186, kind: "draw", note: "A family is pulled apart by guards — husband one way, wife and daughter the other — and a wall rises between them", draw: split },
  { b: 189, kind: "draw", note: "At the doorway of the women's hall a husband speaks briefly with his wife while a woman officer watches: BREAKING THE DECREE = DEATH", draw: doorway },
  { b: 191, kind: "draw", note: "An official reads 'only until the Manchus are driven out'; residents carry loads under guard; prison bars slide down over the street", draw: prison },
  { b: 192, kind: "close", note: "Host: at the summit of the kingdom sat a glaring hypocrisy", heading: "THE HYPOCRISY AT THE TOP", mood: "grumpy" },
  { b: 193, kind: "draw", note: "Split: citizens eat rationed millet and hand wedding rings to the Treasury / Hong feasts in the gold-and-red governor's palace", draw: hypocrisy },
  { b: 194, kind: "draw", note: "High yellow palace walls; attendants carry trays and fans in through the red gate; a woman guard at the gate", draw: yellowWalls },
  { b: 195, kind: "draw", note: "Yang's parade: a gong-beater, Yang on a carried chair under a yellow parasol; bystanders kneel, one too slow is seized", draw: parade },
  { b: 196, kind: "draw", note: "Spring 1853: Hong and Yang over a map table, a gold token between 天京 and 北京: THE MOST COSTLY DECISION", draw: decision },
  { b: 197, kind: "draw", note: "Beijing 1853: an official tips up an empty treasury chest (a moth flies out); banner soldiers loll and doze", draw: naked },
  {
    b: 199,
    kind: "terrain",
    note: "3D east China: what if — a dashed arrow straight up the Grand Canal from Nanjing to Beijing",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 118.0, lat: 32.0, dist: 2200, pitch: 62 },
      { at: 1, lon: 117.4, lat: 35.6, dist: 3000, pitch: 58 },
    ],
    date: "1853",
    layers: [
      { city: PL.nanjing, text: "TIANJING (NANJING)", capital: true, at: 0.02 },
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.08 },
      { route: CANAL, color: "#f7bd2f", at: 0.15, dur: 0.45, dash: true },
      { label: [119.6, 35.6], text: "THE GRAND CANAL", size: 34, at: 0.35 },
      { label: [114.6, 38.0], text: "THE QING WOULD HAVE COLLAPSED", size: 30, at: 0.7 },
    ],
  },
  { b: 200, kind: "draw", note: "Instead: builders raise a red-and-gold palace frame in Tianjing, the Heavenly King pointing: A NEW JERUSALEM ON THE YANGTZE", draw: newJerusalem },
  {
    b: 201,
    kind: "terrain",
    note: "3D north China: the small Northern Expedition marches from Nanjing toward Beijing",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 117.0, lat: 33.0, dist: 2600, pitch: 62 },
      { at: 1, lon: 116.4, lat: 36.4, dist: 2800, pitch: 58 },
    ],
    date: "1853–1855",
    layers: [
      { city: PL.nanjing, text: "TIANJING", at: 0.02 },
      { route: [PL.nanjing, p(116.8, 33.9), p(114.3, 34.8), p(113.7, 35.3), p(114.9, 36.6), p(116.6, 38.3), p(116.9, 38.9)], color: "#dc3b33", at: 0.1, dur: 0.6 },
      { city: PL.beijing, text: "BEIJING", capital: true, at: 0.05 },
      { label: [112.6, 37.2], text: "A FEW TENS OF THOUSANDS", size: 32, at: 0.6 },
    ],
  },
  { b: 202, kind: "draw", note: "Snow on the northern plain: thin-clad Taiping soldiers trudge, hunched against the cold: NO WINTER COATS · NO CAVALRY · NO SUPPLY BASES", draw: freezing },
  { b: 203, kind: "draw", note: "Early 1855: Sengge Rinchen's Mongol horsemen gallop in with swords raised; the Taiping soldiers run", draw: cavalry },
];
