// Part 5 (10:00–12:30): end of chapter 1 (the new name, the "dispatch from Heaven", why he wasn't ignored) and the
// start of chapter 2 "Fire in the Thistle Mountains" (the Qing balance sheet, the Opium War, the broken south, Guangxi,
// Feng Yunshan) — beats 81–104. Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { PL } from "../kit";
import {
  CJK, Chip, Clouds, Coin, Desk, Fig, INK, Idol, Karst, Panel, Schoolroom, Ship, Stage, Stamp, Tag, Village, lerp, look, osc, popIn, ramp, wf,
} from "../draw";
import { ELDER, FATHER, GoldSky, HONG } from "./common";

const FENG = { ...look("feng"), outfit: "gown" as const, hat: "none" as const, hair: "queue" as const, coat: P.royal, trim: "#e9dcc0", holdR: "book" as const };
const PORTER = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#6a7a5a", "#7a5a6a"][i % 4] });
const TOUGH = { ...look("farmer"), coat: "#3a3a40", trim: P.crimson, hat: "redwrap" as const };

// ---------------------------------------------------------------- b81: 洪火秀 → 洪秀全
const rename = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(81, "changed"), 0.8);
  const nk = ramp(c.abs, wf(81, "Xiuquan") - 0.2, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={1300} y={960} text="HONG XIUQUAN · 洪秀全" o={nk} />}>
      <Schoolroom tablet={false} />
      <Desk x={520} y={800} w={380} />
      <Fig x={380} y={1000} scale={1.15} {...HONG} pose="sit" lean={16} nod={10} holdR="brush" rightArm={osc(s, 0.8, 62, 80)} leftArm={50} mood="calm" />
      <Panel x={1000} y={150} w={600} h={720} fill="#fbf3dc">
        {Array.from("洪火秀").map((ch, i) => (
          <text key={i} x={1180} y={330 + i * 190} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={INK} opacity={i === 1 ? 1 - k : 1 - nk * 0.6}>{ch}</text>
        ))}
        {k > 0 && <line x1={1090} y1={470} x2={1270} y2={470} stroke={P.crimson} strokeWidth={12} opacity={k * (1 - nk)} />}
        {Array.from("洪秀全").map((ch, i) => (
          <text key={i} x={1440} y={330 + i * 190} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={P.crimsonDeep} opacity={ramp(c.abs, wf(81, "Hong") + i * 0.2, 0.3)}>{ch}</text>
        ))}
      </Panel>
    </Stage>
  );
};

// ---------------------------------------------------------------- b82: 洪 = the word for Noah's flood
const flood = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(82, "Noah's"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} over={<Tag x={1400} y={940} text="洪水 · “THE FLOOD”" o={k} />}>
      <rect width={1920} height={1080} fill="#5a6a8a" />
      {Array.from({ length: 30 }, (_, i) => <line key={i} x1={(i * 73 + s * 300) % 1920} y1={(i * 137 + s * 900) % 700} x2={(i * 73 + s * 300) % 1920 - 10} y2={(i * 137 + s * 900) % 700 + 40} stroke="#cfe6f5" strokeWidth={3} opacity={0.7} />)}
      {/* the ark rides the flood; Noah hauls on a rope */}
      <g transform={`translate(760 ${640 + 14 * Math.sin(s * 1.5)}) rotate(${3 * Math.sin(s * 1.2)})`} stroke={INK} strokeWidth={6}>
        <path d="M -380 0 L 380 0 Q 340 130 260 150 L -260 150 Q -340 130 -380 0 Z" fill="#8a5a2b" />
        <rect x={-240} y={-160} width={420} height={160} fill="#a06a36" />
        <path d="M -270 -160 L -30 -240 L 210 -160 Z" fill="#6b3f1e" />
        {[-170, -60, 50].map((x) => <rect key={x} x={x} y={-110} width={60} height={50} fill="#3a2414" />)}
      </g>
      <Fig x={1050} y={640 + 14 * Math.sin(s * 1.5)} scale={0.6} {...look("roberts")} beard="long" beardColor="#e8e4dc" rightArm={osc(s, 1.2, 100, 150)} leftArm={osc(s, 1.2, 150, 100)} mood="stern" />
      <path d={`M -20 760 Q 240 ${720 + 20 * Math.sin(s * 2)} 480 760 T 960 760 T 1440 760 T 1940 760 L 1940 1080 L -20 1080 Z`} fill="#3f7fb0" stroke={INK} strokeWidth={5} />
      <g transform={`translate(1480 400) scale(${popIn(c.abs, wf(82, "Hong"))})`}>
        <circle r={150} fill={P.cream} stroke={INK} strokeWidth={8} />
        <text x={0} y={58} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={170} fill={P.crimsonDeep}>洪</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b83–84: not poetry — a dispatch from Heaven
const dispatch = (c: Ctx) => {
  const s = c.sec;
  const down = ramp(c.abs, wf(84, "imperial"), 1.6);
  const poetry = ramp(c.abs, c.from + 0.3, 0.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Tag x={420} y={150} text="POETRY" o={poetry} />
      <Tag x={1400} y={150} text="AN IMPERIAL DISPATCH FROM HEAVEN" o={ramp(c.abs, wf(84, "dispatch"))} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <circle cx={960} cy={60} r={360} fill="url(#tpGlow)" opacity={0.7} />
      <line x1={260} y1={140} x2={580} y2={160} stroke={P.crimson} strokeWidth={10} opacity={ramp(c.abs, wf(83, "poetry") + 0.3, 0.3)} />
      {/* the scroll with a great seal comes down on a beam of light; Hong kneels and lifts his hands */}
      <rect x={880} y={0} width={160} height={lerp(0, 700, down)} fill="#fff6c9" opacity={0.35} />
      <g transform={`translate(960 ${lerp(-200, 420, down)})`} stroke={INK} strokeWidth={6}>
        <rect x={-200} y={-40} width={400} height={170} fill="#f6ecd2" />
        <rect x={-230} y={-60} width={30} height={210} rx={10} fill="#8a5a2b" />
        <rect x={200} y={-60} width={30} height={210} rx={10} fill="#8a5a2b" />
        <rect x={-50} y={0} width={100} height={100} rx={8} fill={P.crimson} />
        <text x={0} y={70} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={60} fill={P.cream} stroke="none">天</text>
      </g>
      <rect x={-20} y={880} width={1960} height={200} fill="#b9925c" stroke={INK} strokeWidth={5} />
      <Fig x={960} y={1000} scale={1.1} {...HONG} pose="kneel" lean={lerp(30, -6, down)} nod={lerp(16, -10, down)} rightArm={lerp(40, 160, down)} leftArm={lerp(40, 160, down)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b85–86: not a failed candidate — the second son of God
const sonOfGod = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(86, "second") - 0.3, 0.8);
  const cleanse = ramp(c.abs, wf(86, "cleanse"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={480} y={1030} text="A FAILED CANDIDATE FROM HUA COUNTY" o={(1 - k) * ramp(c.abs, c.from + 0.2)} size={22} />
      <Tag x={1240} y={130} text="GOD'S SECOND SON · YOUNGER BROTHER OF JESUS" o={ramp(c.abs, wf(86, "younger"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#d9b88a" />
      <g opacity={1 - k}>
        <rect x={0} y={0} width={960} height={1080} fill="#8a7a6a" />
        <Fig x={480} y={980} scale={1.2} {...HONG} lean={10} nod={14} rightArm={20} leftArm={20} mood="worried" walk={s * 3} />
        <Stamp x={480} y={340} year="1827 · 1836 · 1837 · 1843" text="FAILED" k={1} />
      </g>
      <g opacity={k}>
        <GoldSky />
        <rect x={0} y={880} width={1920} height={200} fill="#e9c86a" stroke={INK} strokeWidth={5} />
        <Fig x={960} y={720} scale={0.9} {...FATHER} rightArm={lerp(40, 120, osc(s, 2.4, 0, 1))} leftArm={lerp(40, 120, osc(s, 2.4, 0.5, 1))} mood="stern" />
        <Fig x={560} y={990} scale={1.05} {...ELDER} holdR="sword" rightArm={osc(s, 2.2, 120, 150)} />
        <Fig x={1360} y={990} scale={1.05} facing={-1} {...HONG} holdR="sword" rightArm={lerp(60, 160, cleanse)} leftArm={40} mood={cleanse > 0 ? "angry" : "happy"} />
        {[1600, 1780].map((x, i) => <Idol key={x} x={x} y={900} s={0.7} broken={ramp(c.abs, wf(86, "idols") + i * 0.3, 0.5)} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b87–88: self-made prophets, ignored in their villages
const prophets = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="NEARLY ALL DIE IGNORED" o={ramp(c.abs, wf(88, "ignored"))} />}>
      <Village sec={s} g={880} />
      {/* villagers walk straight past */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(i % 2 ? 2050 : -150, i % 2 ? -150 : 2050, ((s * 0.09 + i * 0.33) % 1))} y={860} scale={0.5} facing={i % 2 ? -1 : 1} {...(i === 1 ? look("hakkaWoman") : look("farmer"))} walk={s * 6 + i} holdR={i === 0 ? "pole" : "none"} rightArm={i === 0 ? 112 : 20} mood="calm" />
      ))}
      {[260, 720, 1180, 1640].map((x, i) => (
        <g key={x}>
          <rect x={x - 70} y={900} width={140} height={90} fill="#8a5a2b" stroke={INK} strokeWidth={5} />
          <Fig x={x} y={900} scale={0.8} {...look("farmer")} coat={["#7a5a6a", "#5a6a7a", "#6a7a5a", "#8a6a4a"][i]} hair={i % 2 ? "long" : "queue"} beard={i % 2 ? "full" : "none"} rightArm={osc(s + i, 0.9, 120, 165)} leftArm={osc(s + i, 1.1, 30, 90)} mood={i % 2 ? "angry" : "surprised"} />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b92: chapter 2 — the Qing balance sheet
const ledger = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Chip text="1844 · SOUTHERN CHINA" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect width={1920} height={1080} fill="#7a5232" />
      <rect x={0} y={0} width={1920} height={760} fill="#c99a64" />
      <Panel x={560} y={140} w={1000} h={600} fill="#fbf3dc">
        <line x1={1060} y1={160} x2={1060} y2={720} stroke="#b9a37a" strokeWidth={4} />
        <text x={810} y={220} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={INK}>IN</text>
        <text x={1310} y={220} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson}>OUT</text>
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i} opacity={ramp(s, 0.4 + i * 0.4, 0.3)}>
            <rect x={640} y={270 + i * 70} width={300 - i * 30} height={22} rx={6} fill="#6b5536" />
            <rect x={1140} y={270 + i * 70} width={160 + i * 40} height={22} rx={6} fill={P.crimson} />
          </g>
        ))}
        <text x={1060} y={700} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimsonDeep} opacity={ramp(c.abs, wf(92, "balance"))}>THE QING BALANCE SHEET</text>
      </Panel>
      {/* a clerk works the abacus, another carries in more ledgers */}
      <Fig x={360} y={1000} scale={1.1} {...look("lihz")} coat="#3a4a6a" pose="sit" lean={16} nod={10} rightArm={osc(s, 0.5, 60, 80)} leftArm={osc(s, 0.6, 80, 60)} mood="worried" />
      <rect x={560} y={820} width={220} height={70} rx={8} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => <circle key={i} cx={590 + i * 40 + (i % 2) * osc(s, 0.5, 0, 14)} cy={855} r={11} fill={P.gold} stroke={INK} strokeWidth={3} />)}
      <Fig x={lerp(2000, 1700, Math.min(1, s / 3))} y={1000} scale={1.0} facing={-1} {...look("farmer")} coat="#5a6a7a" holdR="book" rightArm={100} leftArm={100} walk={s < 3 ? s * 6 : undefined} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b94–95a: the First Opium War — iron steamers vs the forts
const war = (c: Ctx) => {
  const s = c.sec;
  const boom = (t: number) => Math.max(0, 1 - Math.abs(((s + t) % 1.8) - 0.3) * 4);
  const fort = ramp(c.abs, wf(95, "shattered"), 1.0);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Chip text="THE FIRST OPIUM WAR · 1839–1842" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#b8cfe0" />
      <rect x={0} y={620} width={1920} height={460} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {/* iron steamers: dark hulls, smoking funnels */}
      {[[420, 700, 0.9], [900, 760, 0.75]].map(([x, y, sc], i) => (
        <g key={i}>
          <Ship x={x} y={y} sec={s} s={sc} flag="#c8323a" />
          <rect x={x + 20 * sc} y={y - 180 * sc} width={40 * sc} height={140 * sc} fill="#2a2a30" stroke={INK} strokeWidth={4} />
          {[0, 1, 2].map((j) => <circle key={j} cx={x + 40 * sc - j * 40 - s * 20 % 40} cy={y - 210 * sc - j * 40} r={26 + j * 8} fill="#555" opacity={0.6 - j * 0.15} />)}
          <circle cx={x + 170 * sc} cy={y - 40 * sc} r={50 * boom(i * 0.9)} fill="#ffcf5a" opacity={boom(i * 0.9)} />
        </g>
      ))}
      {/* the Qing fort on the headland crumbles; a soldier fires back, another runs */}
      <path d="M 1200 640 Q 1500 480 1940 500 L 1940 1080 L 1200 1080 Z" fill="#8a9a6a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(1560 560)`}>
        <rect x={-240} y={-160 + fort * 40} width={480} height={160 - fort * 40} fill="#9a8a70" stroke={INK} strokeWidth={5} />
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={-240 + i * 84} y={-196 + fort * (i % 2 ? 90 : 30)} width={50} height={38} fill="#a89a80" stroke={INK} strokeWidth={4} transform={`rotate(${fort * (i % 2 ? 30 : -15)} ${-215 + i * 84} -180)`} />)}
        {fort > 0 && [0, 1, 2].map((i) => <circle key={i} cx={-120 + i * 120} cy={-160} r={40 + 20 * fort} fill="#777" opacity={0.6 * fort} />)}
      </g>
      <Fig x={1420} y={640} scale={0.6} facing={-1} {...look("qingSoldier")} rightArm={80} leftArm={80} lean={6} mood="angry" />
      <Fig x={lerp(1700, 2000, fort)} y={640} scale={0.6} {...look("qingSoldier")} holdR="none" walk={fort > 0 ? s * 9 : undefined} rightArm={osc(s, 0.5, 20, 80)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b96–97: the overland trade to Canton that fed the south
const haulers = (c: Ctx, empty: boolean) => {
  const s = c.sec;
  const leave = empty ? ramp(c.abs, wf(99, "drifted"), 2.5) : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={empty ? <>
      <Tag x={1450} y={150} text="TRADE MOVES NORTH TO SHANGHAI" o={ramp(c.abs, wf(98, "shifted"))} />
      <Tag x={960} y={1020} text="UNEMPLOYED · DRIFTING INTO THE HILLS" o={ramp(c.abs, wf(99, "unemployed"))} />
    </> : <>
      <Tag x={960} y={150} text="PORTERS · BOATMEN · WAREHOUSE GUARDS" o={ramp(c.abs, wf(97, "porters"))} />
      <Tag x={1500} y={1020} text="TEA AND SILK → CANTON" o={ramp(c.abs, wf(97, "tea"))} />
    </>}>
      <Village sec={s} g={700} houses={false} />
      <rect x={-20} y={850} width={1960} height={240} fill="#5d9ac2" stroke={INK} strokeWidth={5} />
      <path d="M -20 700 Q 960 740 1940 690 L 1940 760 Q 960 800 -20 770 Z" fill="#d9c38a" stroke={INK} strokeWidth={4} />
      {!empty ? (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <Fig key={i} x={((s * 70 + i * 480) % 2300) - 200} y={760} scale={0.6} {...PORTER(i)} walk={s * 6 + i} holdR="pole" rightArm={112} lean={8} mood="stern" />
          ))}
          <g transform={`translate(${((s * 50) % 2400) - 300} 900)`}>
            <path d="M -160 0 L 160 0 Q 130 50 90 56 L -100 56 Q -140 40 -160 0 Z" fill="#8a5a2b" stroke={INK} strokeWidth={5} />
            {[0, 1, 2].map((j) => <rect key={j} x={-90 + j * 60} y={-44} width={50} height={44} fill={j % 2 ? "#7a9a4a" : "#d8c090"} stroke={INK} strokeWidth={4} />)}
          </g>
          <Fig x={((s * 50) % 2400) - 300 + 130} y={900} scale={0.55} {...PORTER(1)} holdR="pole" rightArm={160} leftArm={150} lean={10} mood="calm" />
          <Fig x={1700} y={760} scale={0.6} facing={-1} {...look("qingSoldier")} holdR="spear" rightArm={25} lean={osc(s, 3, 0, 8)} nod={osc(s, 3, -4, 6)} mood="stern" look={-1} />
        </g>
      ) : (
        <g>
          {/* the same road: poles dropped, the men walk off toward the hills */}
          {[0, 1, 2].map((i) => <line key={i} x1={300 + i * 520} y1={748} x2={520 + i * 520} y2={758} stroke="#8a5a2b" strokeWidth={8} />)}
          {[0, 1, 2, 3].map((i) => (
            <Fig key={i} x={lerp(400 + i * 380, 300 + i * 420, leave)} y={lerp(760, 640, leave)} scale={lerp(0.62, 0.4, leave)} facing={i % 2 ? -1 : 1} {...TOUGH} coat={["#3a3a40", "#4a3a30", "#3a4a40", "#5a3a3a"][i]} walk={s * 5 + i} rightArm={osc(s + i, 2, 10, 30)} mood="angry" />
          ))}
          <g opacity={ramp(c.abs, wf(98, "shifted"), 0.6)}>
            <path d="M 1500 600 L 1500 360" stroke={P.crimson} strokeWidth={18} strokeLinecap="round" />
            <path d="M 1460 390 L 1500 320 L 1540 390 Z" fill={P.crimson} stroke={P.crimson} strokeWidth={6} strokeLinejoin="round" />
          </g>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b100: silver drains out — twice the rice for the same tax
const silverTax = (c: Ctx) => {
  const s = c.sec;
  const drain = ramp(c.abs, wf(100, "drained"), 1.4);
  const crash = ramp(c.abs, wf(100, "crashing"), 0.8);
  const twice = ramp(c.abs, wf(100, "twice"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Tag x={420} y={150} text="SILVER DRAINS OUT" o={ramp(c.abs, wf(100, "drained"))} />
      <Tag x={1000} y={150} text="COPPER COINS LOSE VALUE" o={crash} />
      <Tag x={1500} y={980} text="TWICE THE RICE · SAME SILVER TAX" o={twice} />
    </>}>
      <rect width={1920} height={1080} fill="#d9b88a" />
      <rect x={0} y={820} width={1920} height={260} fill="#8a6640" stroke={INK} strokeWidth={5} />
      {/* silver ingots slide off toward an opium ship at the left edge */}
      <Ship x={lerp(260, 120, drain)} y={520} sec={s} s={0.55} />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} transform={`translate(${lerp(700 + i * 60, 240, Math.min(1, drain * 1.2 - i * 0.1))} ${lerp(420, 470, drain)})`} d="M -30 0 Q -34 -26 -14 -26 L 14 -26 Q 34 -26 30 0 Z" fill="#d7dde3" stroke={INK} strokeWidth={4} opacity={1 - Math.max(0, drain * 1.2 - i * 0.1 - 0.85) * 6} />
      ))}
      {/* the farmer piles up sacks of rice at the magistrate's table */}
      <Desk x={1480} y={760} w={360} />
      <Fig x={1640} y={960} scale={1.05} facing={-1} {...look("lihz")} coat="#3a3a5a" pose="sit" rightArm={osc(s, 1.6, 70, 110)} mood="stern" />
      <Coin x={1420} y={748} r={22} />
      {Array.from({ length: Math.round(lerp(2, 6, twice)) }, (_, i) => (
        <ellipse key={i} cx={1000 + (i % 3) * 110} cy={900 - Math.floor(i / 3) * 70} rx={56} ry={40} fill="#e8d8a8" stroke={INK} strokeWidth={5} />
      ))}
      <Fig x={lerp(600, 820, osc(s, 2.4, 0, 1))} y={980} scale={1.05} {...look("farmer")} holdR="keg" rightArm={100} leftArm={100} walk={s * 5} lean={14} mood="worried" />
      <text x={700} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={crash}>1 SILVER TAEL = MORE AND MORE COPPER</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b101–102: Guangxi — the law gone, the roads owned by triads
const guangxi = (c: Ctx) => {
  const s = c.sec;
  const rob = ramp(c.abs, wf(102, "Triads"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Chip text="GUANGXI PROVINCE" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="TRIADS · RIVER PIRATES · OPIUM SMUGGLERS" o={rob} />
    </>}>
      <Karst sec={s} g={860} />
      <rect x={-20} y={920} width={1960} height={160} fill="#5d9ac2" stroke={INK} strokeWidth={5} />
      {/* bandits stop a traveller on the road; pirates pole a boat along the river */}
      <Fig x={lerp(900, 980, rob)} y={880} scale={0.8} facing={-1} {...look("farmer")} coat="#8a7aa8" outfit="gown" holdR={rob > 0.5 ? "none" : "pole"} rightArm={rob > 0.5 ? 160 : 112} leftArm={rob > 0.5 ? 160 : 14} mood={rob > 0 ? "surprised" : "calm"} walk={rob < 0.5 ? s * 6 : undefined} />
      <Fig x={lerp(500, 760, rob)} y={880} scale={0.85} {...TOUGH} holdR="sword" rightArm={osc(s, 1, 90, 130)} walk={rob > 0 && rob < 1 ? s * 8 : undefined} mood="sly" />
      <Fig x={lerp(1500, 1200, rob)} y={880} scale={0.85} facing={-1} {...TOUGH} coat="#4a3a30" holdR="spear" rightArm={60} walk={rob > 0 && rob < 1 ? s * 8 : undefined} mood="angry" />
      <g transform={`translate(${((s * 40) % 2300) - 200} 960)`}>
        <path d="M -150 0 L 150 0 Q 120 40 80 46 L -90 46 Q -130 30 -150 0 Z" fill="#3a2a20" stroke={INK} strokeWidth={5} />
      </g>
      <Fig x={((s * 40) % 2300) - 200 + 40} y={960} scale={0.45} {...TOUGH} holdR="pole" rightArm={160} leftArm={150} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b103: Punti and Hakka feud over water and soil
const feud = (c: Ctx) => {
  const s = c.sec;
  const clash = (i: number) => osc(s + i * 0.3, 0.7, 70, 150);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={420} y={150} text="PUNTI 本地" o={ramp(c.abs, wf(103, "Punti"))} />
      <Tag x={1500} y={150} text="HAKKA 客家" o={ramp(c.abs, wf(103, "Hakka"))} />
      <Tag x={960} y={1020} text="FIGHTING OVER WATER AND HILLSIDE SOIL" o={ramp(c.abs, wf(103, "water"))} />
    </>}>
      <Village sec={s} g={820} houses />
      {/* the irrigation channel between them */}
      <path d="M 900 760 Q 960 900 920 1080 L 1000 1080 Q 1040 900 980 760 Z" fill="#5d9ac2" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => (
        <Fig key={`p${i}`} x={520 + i * 140} y={960 + (i % 2) * 40} scale={0.85} {...look("farmer")} coat={["#a8603a", "#8a5a3a", "#b0703a"][i]} holdR={i === 1 ? "spear" : "shovel"} rightArm={clash(i)} lean={10} mood="angry" />
      ))}
      {[0, 1, 2].map((i) => (
        <Fig key={`h${i}`} x={1400 - i * 140} y={960 + (i % 2) * 40} scale={0.85} facing={-1} {...(i === 1 ? look("hakkaWoman") : look("farmer"))} coat={i === 1 ? "#2f4f8f" : "#3f5f9f"} holdR={i === 1 ? "spear" : "pole"} rightArm={clash(i + 1)} lean={10} mood="angry" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b104: into the powder keg — Hong and Feng Yunshan
const intoKeg = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1000, 640]} over={<>
      <Tag x={1350} y={1010} text="FENG YUNSHAN · THE ORGANIZER" o={ramp(c.abs, wf(104, "organizer"))} />
      <Tag x={600} y={1010} text="HONG XIUQUAN" o={ramp(c.abs, wf(104, "Hong"))} />
    </>}>
      <Karst sec={s} g={900} dusk />
      {/* a powder keg in the hills, its fuse fizzing */}
      <g transform="translate(1560 640)" stroke={INK} strokeWidth={5}>
        <path d="M -90 0 Q -110 -100 -90 -190 L 90 -190 Q 110 -100 90 0 Z" fill="#8f5a2e" />
        <path d="M -100 -150 L 100 -150 M -100 -40 L 100 -40" stroke="#3a3a3a" strokeWidth={8} />
        <path d="M 0 -190 Q 30 -240 70 -250" fill="none" stroke="#d9c38a" strokeWidth={6} />
        <circle cx={70} cy={-250} r={18 + 6 * Math.sin(s * 30)} fill="url(#tpGlow)" stroke="none" />
      </g>
      <Fig x={lerp(200, 760, k)} y={lerp(1040, 960, k)} scale={lerp(1.05, 0.9, k)} {...HONG} walk={s * 5} rightArm={osc(s, 2, 100, 130)} mood="stern" />
      <Fig x={lerp(20, 560, k)} y={lerp(1060, 980, k)} scale={lerp(1.05, 0.9, k)} {...FENG} walk={s * 5 + 1} rightArm={50} mood="calm" />
    </Stage>
  );
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const PORTS = { amoy: p(118.09, 24.48), fuzhou: p(119.3, 26.08), ningbo: p(121.55, 29.87), hk: p(114.17, 22.28) };

export const p5: Shot[] = [
  { b: 81, kind: "draw", note: "Hong at his desk; on the scroll 洪火秀 — the 火 is struck out — and 洪秀全 HONG XIUQUAN is written beside it", draw: rename },
  { b: 82, kind: "draw", note: "Rain; Noah's ark on the flood, Noah hauling a rope; 洪 = 洪水 'the flood'", draw: flood },
  { b: 83, kind: "draw", note: "POETRY struck out; a scroll with Heaven's seal 天 descends on a beam of light; Hong kneels and lifts his hands: AN IMPERIAL DISPATCH FROM HEAVEN", draw: dispatch },
  { b: 85, kind: "draw", note: "Grey: the failed candidate (FAILED 1827·1836·1837·1843) → gold: the Father above, the Elder Brother and Hong with swords, idols toppling — GOD'S SECOND SON", draw: sonOfGod },
  { b: 87, kind: "draw", note: "Four would-be prophets shout from crates in a village square while villagers walk straight past: NEARLY ALL DIE IGNORED", draw: prophets },
  { b: 89, kind: "close", note: "Host: so why didn't Hong die ignored? Why did nine tracts ignite half an empire?", heading: "WHY WASN'T HE IGNORED?", mood: "surprised" },
  {
    b: 91,
    kind: "terrain",
    note: "3D south China: from Hua County the camera swings 300 miles west into Guangxi; the answer lies there",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.2, lat: 22.6, dist: 900, pitch: 60 },
      { at: 1, lon: 111.0, lat: 22.9, dist: 1100, pitch: 56 },
    ],
    layers: [
      { city: PL.huaxian, text: "HUA COUNTY", at: 0.05 },
      { route: [PL.huaxian, PL.jintian], color: "#dc3b33", at: 0.4, dur: 0.35 },
      { label: [110.2, 24.4], text: "GUANGXI", size: 60, at: 0.55 },
      { label: [111.7, 22.8], text: "300 MILES WEST", size: 32, at: 0.7 },
    ],
  },
  { b: 92, kind: "draw", note: "Chapter 2: a clerk works an abacus beside the giant Qing ledger (IN / OUT, the red column growing); a porter brings more ledgers", draw: ledger },
  { b: 93, kind: "card", note: "Population 1750 → 1850: more than doubled past 400 million; farmland barely grew", title: "TOO MANY MOUTHS", host: "r", mood: "grumpy", body: { bars: [{ label: "Population, 1750", v: 45, shown: "under 200 million" }, { label: "Population, 1850", v: 100, shown: "over 400 million", c: P.crimson }], caption: "while usable farmland barely expanded" } },
  { b: 94, kind: "draw", note: "First Opium War 1839–42: British iron steamers with smoking funnels fire; the Qing fort on the headland crumbles, a soldier fires back, another runs", draw: war },
  {
    b: 95,
    w: 7,
    kind: "terrain",
    note: "3D China coast: Hong Kong seized; five treaty ports open — Canton, Amoy, Fuzhou, Ningbo, Shanghai",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 115.5, lat: 24.5, dist: 2400, pitch: 62 },
      { at: 1, lon: 117.5, lat: 26.5, dist: 2600, pitch: 58 },
    ],
    layers: [
      { city: PORTS.hk, text: "HONG KONG (SEIZED)", dy: 40, t: 679.6 },
      { city: PL.canton, text: "CANTON", t: 681.1 },
      { city: PORTS.amoy, text: "AMOY", t: 681.3 },
      { city: PORTS.fuzhou, text: "FUZHOU", t: 681.5 },
      { city: PORTS.ningbo, text: "NINGBO", t: 681.7 },
      { city: PL.shanghai, text: "SHANGHAI", capital: true, t: 682.8 },
    ],
  },
  { b: 96, kind: "draw", note: "The old overland trade: porters with carrying poles on the road to Canton, a boatman poling tea and silk downriver, a guard at the post", draw: (c) => haulers(c, false) },
  { b: 98, kind: "draw", note: "The same road empty, poles dropped; trade moves north to Shanghai (arrow); tough, unemployed men drift off into the hills", draw: (c) => haulers(c, true) },
  { b: 100, kind: "draw", note: "Silver ingots slide off to an opium ship; copper loses value; a farmer piles twice the rice sacks before the magistrate for the same silver tax", draw: silverTax },
  { b: 101, kind: "draw", note: "Guangxi karst peaks in mist: bandits with red headbands stop a traveller on the road, pirates pole a boat down the river", draw: guangxi },
  { b: 103, kind: "draw", note: "Punti (orange) and Hakka (blue) villagers fight with poles and spears across an irrigation channel", draw: feud },
  { b: 104, kind: "draw", note: "Dusk in the karst hills: Hong and his friend Feng Yunshan walk toward a giant powder keg with a fizzing fuse", draw: intoKeg },
];
