// Part 8 (17:30–20:00): chapter 3 "The march to Zion" — the hollow Qing army, Taiping discipline, the five kings at
// Yongan, the 1852 breakout, Feng and Xiao killed, Yang's monopoly on Heaven, the fleet on the Yangtze (beats 148–167).
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import {
  Banner, CJK, Chip, Coin, Desk, Fig, Flames, INK, Karst, Panel, Ship, Stage, Tag, Village, lerp, look, osc, ramp, wf,
} from "../draw";
import { ELDER, FATHER } from "./common";

const QS = look("qingSoldier");
const REBEL = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
const YONGAN = p(110.52, 24.2);
const YUEYANG = p(113.13, 29.37);

// ---------------------------------------------------------------- b149: the imperial army — a painted corpse
const painted = (c: Ctx) => {
  const s = c.sec;
  const fall = ramp(c.abs, wf(149, "painted"), 0.7);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="A PAINTED CORPSE" o={fall} size={40} />}>
      <Village sec={s} g={880} houses={false} />
      {/* behind the board: soldiers asleep, one smoking a pipe */}
      <Fig x={520} y={1000} scale={0.9} {...QS} holdR="none" pose="sit" lean={-14} nod={-20} rightArm={20} mood="calm" />
      <Fig x={900} y={1000} scale={0.9} facing={-1} {...QS} holdR="none" pose="sit" lean={20} nod={20} rightArm={osc(s, 2.4, 70, 90)} mood="sly" />
      <path d={`M 860 ${720 - osc(s, 2.4, 0, 20)} q 20 -30 0 -60 q -20 -30 0 -60`} stroke="#ccc" strokeWidth={6} fill="none" opacity={0.7} />
      <Fig x={1300} y={1000} scale={0.9} {...QS} holdR="none" pose="sit" lean={-10} nod={-24} rightArm={14} mood="calm" />
      {/* the painted flat of a grand army tips over */}
      <g transform={`translate(0 1000) scale(1 ${1 - 0.94 * fall}) translate(0 -1000)`} opacity={1 - 0.5 * fall}>
        <rect x={260} y={420} width={1400} height={580} fill="#e8d8b0" stroke={INK} strokeWidth={8} />
        {Array.from({ length: 7 }, (_, i) => <Bean key={i} x={380 + i * 200} y={960} scale={0.95} {...QS} holdR="musket" rightArm={20} mood="stern" />)}
        <Banner x={300} y={980} h={520} text="清" wave={0} />
        <Banner x={1620} y={980} h={520} text="兵" wave={0} dir={-1} />
      </g>
      <line x1={600} y1={1000} x2={500} y2={700} stroke="#6b3f1e" strokeWidth={10} opacity={1 - fall} />
      <line x1={1320} y1={1000} x2={1420} y2={700} stroke="#6b3f1e" strokeWidth={10} opacity={1 - fall} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b151–152: hollowed out — phantom soldiers on the pay roll
const phantom = (c: Ctx) => {
  const s = c.sec;
  const ph = ramp(c.abs, wf(152, "phantom"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="CORRUPTION · OPIUM" o={ramp(c.abs, wf(151, "corruption"))} />
      <Tag x={1350} y={150} text="PHANTOM SOLDIERS — ONLY ON PARCHMENT" o={ph} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#c9b08a" />
      <rect x={0} y={860} width={1920} height={220} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      {/* the commander pays himself from the pay chest */}
      <Desk x={460} y={780} w={380} />
      <rect x={330} y={700} width={140} height={80} fill="#6b4a2a" stroke={INK} strokeWidth={5} />
      <Fig x={300} y={980} scale={1.1} {...look("lihz")} coat="#5a3a2a" hat="official" pose="sit" rightArm={osc(s, 0.8, 60, 100)} leftArm={50} mood="sly" />
      {[0, 1, 2].map((i) => <Coin key={i} x={lerp(420, 560, ((s * 0.9 + i * 0.33) % 1))} y={690 - Math.sin(((s * 0.9 + i * 0.33) % 1) * Math.PI) * 60} r={14} />)}
      <circle cx={600} cy={760} r={28} fill="#b8322b" stroke={INK} strokeWidth={4} />
      {/* the ranks: three real men, the rest dashed ghosts */}
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} opacity={i % 3 === 0 ? 1 : 1 - 0.7 * ph}>
          <Fig x={760 + i * 120} y={940} scale={0.7} {...QS} holdR="musket" rightArm={20} mood={i % 3 === 0 ? "worried" : "calm"} lean={i % 3 === 0 ? osc(s + i, 3, 0, 8) : 0} />
        </g>
      ))}
      {/* an opium smoker in the corner */}
      <Fig x={1720} y={1000} scale={0.8} facing={-1} {...QS} holdR="none" pose="sit" lean={-16} nod={-18} rightArm={osc(s, 2.6, 70, 95)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b153: rusted matchlocks, robbed villagers, running at the first volley
const robbers = (c: Ctx) => {
  const s = c.sec;
  const bolt = ramp(c.abs, wf(153, "bolted"), 1.2);
  const volley = c.abs > wf(153, "volley") - 0.4;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={420} y={150} text="RUSTED MATCHLOCKS" o={ramp(c.abs, wf(153, "rusted"))} />
      <Tag x={1000} y={150} text="ROBBING VILLAGERS" o={ramp(c.abs, wf(153, "robbed"))} />
      <Tag x={1560} y={150} text="RUN AT THE FIRST VOLLEY" o={bolt} />
    </>}>
      <Village sec={s} g={880} />
      {volley && [0, 1, 2].map((i) => <circle key={i} cx={1820 - i * 70} cy={640 - i * 50} r={90 + i * 30} fill="#e4e4e4" stroke="#bbb" strokeWidth={4} opacity={0.75} />)}
      {/* a soldier carries off a villager's pig-sack, the villager pulls at it */}
      <Fig x={lerp(800, -200, bolt)} y={990} scale={1.0} facing={-1} {...QS} holdR={bolt > 0 ? "none" : "keg"} rightArm={bolt > 0 ? 150 : 100} leftArm={bolt > 0 ? 150 : 100} walk={bolt > 0 ? s * 10 : undefined} mood={bolt > 0 ? "surprised" : "sly"} />
      <Fig x={1040} y={990} scale={0.95} facing={-1} {...look("farmer")} rightArm={bolt > 0.5 ? osc(s, 0.6, 120, 160) : lerp(90, 20, bolt * 2)} lean={lerp(-14, 0, bolt)} mood="angry" />
      <Fig x={lerp(1400, -100, bolt)} y={990} scale={1.0} facing={-1} {...QS} holdR="musket" rightArm={bolt > 0 ? 150 : 40} walk={bolt > 0 ? s * 10 + 1 : undefined} mood={bolt > 0 ? "surprised" : "calm"} />
      <Fig x={lerp(1650, -250, bolt)} y={990} scale={1.0} facing={-1} {...QS} holdR={bolt > 0 ? "none" : "musket"} rightArm={bolt > 0 ? 150 : 40} walk={bolt > 0 ? s * 10 + 2 : undefined} mood={bolt > 0 ? "surprised" : "sly"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b154–155: the mirror opposite — the Ten Heavenly Commandments
const commandments = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(155, "Ten"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={1030} text="THE TEN HEAVENLY COMMANDMENTS · 十款天條" o={k} />}>
      <Karst sec={s} g={860} />
      <Panel x={1240} y={180} w={460} h={560} fill="#fbf3dc">
        <text x={1470} y={260} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={56} fill={P.crimson}>天條</text>
        {Array.from({ length: 10 }, (_, i) => <rect key={i} x={1300 + (i % 2) * 200} y={300 + Math.floor(i / 2) * 80} width={150} height={16} rx={6} fill="#6b5536" opacity={ramp(c.abs, wf(155, "Ten") + i * 0.12, 0.2)} />)}
      </Panel>
      {/* an officer points line by line; recruits kneel and recite */}
      <Fig x={1100} y={990} scale={1.05} facing={1} {...look("tpSoldier")} holdR="none" rightArm={osc(s, 1.6, 110, 130)} mood="stern" />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={240 + i * 200} y={1000} scale={0.85} {...REBEL(i)} hat="none" pose="kneel" lean={osc(s + i * 0.3, 1.4, 0, 14)} nod={osc(s + i * 0.3, 0.7, -6, 6)} rightArm={20} mood="stern" look={1} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b157: marching in family units, certain of Heaven
const familyMarch = (c: Ctx) => {
  const s = c.sec;
  const h = ramp(c.abs, wf(157, "Heaven") - 0.5, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="TIGHT FAMILY UNITS" o={ramp(c.abs, wf(157, "family"))} />
      <Tag x={1400} y={150} text="DEATH IN BATTLE = HEAVEN" o={h} />
    </>}>
      <Karst sec={s} g={820} />
      <circle cx={1600} cy={140} r={lerp(80, 360, h)} fill="url(#tpGlow)" opacity={0.3 + 0.6 * h} />
      {Array.from({ length: 9 }, (_, i) => {
        const x = ((i * 240 + s * 60) % 2300) - 200;
        const kind = i % 3;
        return <Fig key={i} x={x} y={kind === 1 ? 1000 : 960} scale={kind === 2 ? 0.62 : 0.9} {...(kind === 1 ? look("tpWoman") : REBEL(i))} hat={kind === 2 ? "none" : undefined} holdR={kind === 0 ? "spear" : kind === 1 ? "spear" : "pole"} rightArm={kind === 2 ? 112 : 25} walk={s * 5 + i} mood="stern" />;
      })}
      <Banner x={((4 * 240 + s * 60) % 2300) - 160} y={980} h={500} text="天" wave={s * 3} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b158: Yongan, late 1851 — the five kings
const KINGS: [Parameters<typeof look>[0], string, string, string][] = [
  ["yang", "Yang", "EAST KING · STRATEGIST", "東"],
  ["xiao", "Xiao", "WEST KING", "西"],
  ["feng", "Feng", "SOUTH KING", "南"],
  ["wei", "Wei", "NORTH KING", "北"],
  ["shi", "Shi", "WING KING", "翼"],
];
const fiveKings = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[960, 560]} over={<Chip text="YONGAN · LATE 1851" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#b8864f" />
      <rect x={0} y={0} width={1920} height={260} fill="#8a5a2b" />
      <rect x={0} y={880} width={1920} height={200} fill="#7a5232" stroke={INK} strokeWidth={5} />
      <rect x={810} y={300} width={300} height={300} rx={20} fill="#c8323a" stroke={INK} strokeWidth={6} />
      <Fig x={960} y={640} scale={0.85} {...look("hongKing")} pose="sit" rightArm={osc(s, 2.6, 60, 100)} holdL="seal" leftArm={40} mood="stern" />
      {KINGS.map(([key, word, title], i) => {
        const at = wf(158, word);
        const k = ramp(c.abs, at - 0.3, 0.6);
        const x = [210, 610, 1310, 1710, 960][i];
        const y = i === 4 ? 1040 : 990;
        const bow = ramp(c.abs, at, 0.4) * (1 - ramp(c.abs, at + 1.4, 0.5));
        return k > 0 ? (
          <g key={key} opacity={k}>
            <Fig x={x} y={y} scale={i === 4 ? 0.8 : 0.9} facing={x < 960 ? 1 : -1} {...look(key)} lean={8 + bow * 30} nod={4 + bow * 10} rightArm={70} leftArm={70} />
            <Tag x={x} y={i === 4 ? 700 : 520} text={title} o={k} size={20} />
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b161: Feng and Xiao killed in battle
const fallen = (c: Ctx) => {
  const s = c.sec;
  const fF = ramp(c.abs, wf(161, "Feng"), 0.8);
  const fX = ramp(c.abs, wf(161, "Xiao"), 0.8);
  const mem = ramp(c.abs, wf(161, "killed"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} over={<>
      <Chip text="GUANGXI · CHANGSHA · 1852" o={ramp(c.abs, c.from + 0.2)} />
    </>}>
      <Karst sec={s} g={860} dusk />
      {[300, 900, 1500].map((x, i) => <circle key={x} cx={x} cy={700} r={200} fill="#888" opacity={0.35 + 0.1 * Math.sin(s + i)} />)}
      <Flames x={60} y={880} w={300} h={110} sec={s} />
      <g opacity={1 - mem * 0.8}>
        <g opacity={1 - fF}>
          <Fig x={600} y={990} scale={1.0} {...look("feng")} holdR="book" rightArm={osc(s, 1.2, 60, 120)} mood="stern" />
        </g>
        {fF > 0 && <circle cx={600} cy={800} r={60 + 200 * fF} fill="#9a9a9a" opacity={0.7 * (1 - mem)} />}
        <g opacity={1 - fX}>
          <Fig x={1320} y={990} scale={1.0} facing={-1} {...look("xiao")} holdR="sword" rightArm={osc(s, 0.7, 110, 160)} mood="angry" />
        </g>
        {fX > 0 && <circle cx={1320} cy={800} r={60 + 200 * fX} fill="#9a9a9a" opacity={0.7 * (1 - mem)} />}
        {[0, 1].map((i) => <Fig key={i} x={900 + i * 160} y={1000} scale={0.8} {...REBEL(i)} holdR="spear" rightArm={osc(s + i, 0.6, 30, 100)} lean={12} mood="angry" />)}
      </g>
      {/* memorial tablets */}
      <g opacity={mem}>
        {[["馮雲山", "FENG YUNSHAN", "SOUTH KING", 640], ["蕭朝貴", "XIAO CHAOGUI", "WEST KING", 1280]].map(([cj, en, t, x]) => (
          <g key={String(en)} transform={`translate(${x} 520)`}>
            <rect x={-120} y={-300} width={240} height={420} rx={14} fill="#2a2420" stroke={INK} strokeWidth={6} />
            <rect x={-104} y={-284} width={208} height={388} rx={10} fill="none" stroke={P.gold} strokeWidth={3} />
            {Array.from(String(cj)).map((ch, j) => <text key={j} x={0} y={-180 + j * 100} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={80} fill={P.goldLight}>{ch}</text>)}
            <text x={0} y={180} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.cream}>{en}</text>
            <text x={0} y={220} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={P.goldLight}>{t} · KILLED 1852</text>
          </g>
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b162–163: what disappeared — the counterweight to Yang
const balance = (c: Ctx) => {
  const s = c.sec;
  const gone = ramp(c.abs, wf(163, "gone"), 1.0);
  const jesus = ramp(c.abs, wf(163, "channel"), 0.8);
  const tilt = lerp(0, 18, gone);
  const L: [number, number] = [960 - 420 * Math.cos((tilt * Math.PI) / 180), 420 + 420 * Math.sin((tilt * Math.PI) / 180)];
  const R: [number, number] = [960 + 420 * Math.cos((tilt * Math.PI) / 180), 420 - 420 * Math.sin((tilt * Math.PI) / 180)];
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={960} y={110} text="NOBODY LEFT TO BALANCE YANG" o={gone} />
      <Tag x={1500} y={1020} text="NOBODY LEFT TO SPEAK FOR JESUS" o={jesus} size={24} />
    </>}>
      <rect width={1920} height={1080} fill={P.parch} />
      <path d="M 960 420 L 900 980 L 1020 980 Z" fill="#8a5a2b" stroke={INK} strokeWidth={6} />
      <line x1={L[0]} y1={L[1]} x2={R[0]} y2={R[1]} stroke="#6b3f1e" strokeWidth={16} strokeLinecap="round" />
      <circle cx={960} cy={420} r={18} fill={P.gold} stroke={INK} strokeWidth={5} />
      {[L, R].map(([x, y], i) => (
        <g key={i}>
          <line x1={x} y1={y} x2={x - 90} y2={y + 160} stroke={INK} strokeWidth={4} />
          <line x1={x} y1={y} x2={x + 90} y2={y + 160} stroke={INK} strokeWidth={4} />
          <path d={`M ${x - 120} ${y + 160} L ${x + 120} ${y + 160} Q ${x} ${y + 220} ${x - 120} ${y + 160} Z`} fill="#c9a06a" stroke={INK} strokeWidth={5} />
        </g>
      ))}
      <Fig x={L[0]} y={L[1] + 160} scale={0.6} {...look("yang")} rightArm={osc(s, 1.4, 130, 160)} mood="smug" />
      <g opacity={1 - gone}>
        <Fig x={R[0] - 40} y={R[1] + 160} scale={0.6} facing={-1} {...look("feng")} holdR="book" rightArm={osc(s, 2, 60, 90)} mood="stern" />
        <Fig x={R[0] + 50} y={R[1] + 160} scale={0.55} facing={-1} {...look("xiao")} rightArm={osc(s, 2, 100, 130)} mood="stern" />
      </g>
      <g opacity={1 - jesus}>
        <g opacity={0.55}><Bean x={1640} y={940} scale={0.7} {...ELDER} rightArm={osc(s, 2.4, 80, 110)} leftArm={osc(s, 2.4, 110, 80)} nod={8} /></g>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b164: one voice left — and Yang owns it
const oneVoice = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[960, 500]} over={<Tag x={960} y={1030} text="ONE VOICE FROM HEAVEN — AND IT IS YANG'S" o={ramp(c.abs, wf(164, "owned"))} />}>
      <rect width={1920} height={1080} fill="#1c1a30" />
      <circle cx={960} cy={300} r={520} fill="url(#tpGlow)" opacity={0.4} />
      <g opacity={0.55}>
        <Bean x={960} y={720} scale={1.6} {...FATHER} rightArm={osc(s, 2, 100, 130)} mood="stern" />
      </g>
      <Fig x={960} y={960} scale={1.2} {...look("yang")} rightArm={osc(s, 1.2, 140, 165)} leftArm={osc(s, 1.6, 40, 70)} mood="smug" />
      {[0, 1, 2].map((i) => <Fig key={i} x={[300, 1480, 1680][i]} y={1000} scale={0.8} facing={i ? -1 : 1} {...REBEL(i)} pose="kneel" lean={osc(s + i, 2, 10, 34)} rightArm={20} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b165–166a: like wildfire — seizing the river fleet
const fleet = (c: Ctx) => {
  const s = c.sec;
  const seize = ramp(c.abs, wf(166, "captured"), 2.0);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="THOUSANDS OF JUNKS, BARGES AND MERCHANT HULLS" o={ramp(c.abs, wf(166, "thousands"))} size={26} />
    </>}>
      <rect width={1920} height={1080} fill="#b8d8e8" />
      <path d="M -20 520 Q 400 440 800 500 Q 1300 430 1940 480 L 1940 620 L -20 620 Z" fill="#8fae9a" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={600} width={1960} height={480} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 160 + i * 320;
        const y = 760 + (i % 2) * 150;
        const mine = seize * 6 > i;
        return (
          <g key={i}>
            <Ship x={x} y={y} sec={s + i} s={0.62} junk flag={mine ? P.gold : "#c8323a"} />
            {mine && <rect x={x + 30} y={y - 190} width={50} height={36} fill={P.gold} stroke={INK} strokeWidth={3} />}
          </g>
        );
      })}
      {/* rebels leap aboard and raise yellow flags */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(120 + i * 170, 200 + i * 640, seize)} y={lerp(610, 735, seize)} scale={0.6} {...REBEL(i)} holdR="flag" rightArm={osc(s + i, 1.2, 120, 160)} walk={seize > 0 && seize < 1 ? s * 9 : undefined} mood="happy" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b167: January 1853 — storming Wuchang
const wuchang = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 520]} over={<Chip text="WUCHANG · JANUARY 1853" o={ramp(c.abs, c.from + 0.2)} />}>
      <rect width={1920} height={1080} fill="#9fb8c8" />
      <rect x={-20} y={300} width={1960} height={600} fill="#8f949c" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 21 }, (_, i) => <rect key={i} x={i * 96 - 20} y={260} width={60} height={42} fill="#9aa0a8" stroke={INK} strokeWidth={4} />)}
      <rect x={-20} y={900} width={1960} height={180} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {[500, 1100, 1600].map((lx, i) => (
        <g key={lx}>
          <line x1={lx - 60} y1={900} x2={lx + 40} y2={280} stroke="#8a5a2b" strokeWidth={12} />
          <line x1={lx + 20} y1={900} x2={lx + 120} y2={280} stroke="#8a5a2b" strokeWidth={12} />
          {Array.from({ length: 9 }, (_, j) => <line key={j} x1={lx - 60 + j * 11} y1={900 - j * 69} x2={lx + 20 + j * 11} y2={900 - j * 69} stroke="#8a5a2b" strokeWidth={8} />)}
          <Fig x={lx + 30 - 0 + ((s * 0.25 + i * 0.3) % 1) * 90} y={900 - ((s * 0.25 + i * 0.3) % 1) * 560} scale={0.55} {...REBEL(i)} holdR="sword" rightArm={osc(s, 0.6, 120, 160)} leftArm={150} walk={s * 6} mood="angry" />
        </g>
      ))}
      <Fig x={800} y={300} scale={0.55} facing={-1} {...QS} holdR="musket" rightArm={60} lean={-10} mood="surprised" />
      <Fig x={lerp(1350, 2100, Math.min(1, s / 8))} y={300} scale={0.55} {...QS} holdR="none" rightArm={150} leftArm={150} walk={s * 8} mood="surprised" />
      {[0, 1].map((i) => <Fig key={i} x={240 + i * 1560} y={1010} scale={0.8} facing={i ? -1 : 1} {...REBEL(i + 2)} holdR="flag" rightArm={osc(s + i, 1, 130, 165)} mood="angry" />)}
    </Stage>
  );
};

export const p8: Shot[] = [
  { b: 148, kind: "close", note: "Host: how did a mountain sect outmarch an entire empire?", heading: "HOW DID A SECT OUTMARCH AN EMPIRE?", mood: "surprised" },
  { b: 149, kind: "draw", note: "Chapter 3: a painted board of a grand Qing army tips over, revealing soldiers asleep and smoking behind it: A PAINTED CORPSE", draw: painted },
  { b: 150, kind: "card", note: "On paper: the Manchu Eight Banners and the half-million-strong Green Standard Army", title: "ON PAPER", host: "r", mood: "smug", body: { vs: [{ h: "EIGHT BANNERS", lines: ["hereditary Manchu army"], c: P.gold }, { h: "GREEN STANDARD", lines: ["Chinese troops", "half a million strong"], c: "#2f7a3a" }] } },
  { b: 151, kind: "draw", note: "A commander tosses coins from the pay chest into his own pouch; most of his ranks fade to ghosts: PHANTOM SOLDIERS; a soldier smokes opium in the corner", draw: phantom },
  { b: 153, kind: "draw", note: "Qing soldiers with rusted matchlocks rob a villager; a volley of smoke and they all run: RUN AT THE FIRST VOLLEY", draw: robbers },
  { b: 154, kind: "draw", note: "Taiping recruits kneel reciting the Ten Heavenly Commandments 天條 from a board, an officer pointing line by line", draw: commandments },
  { b: 156, kind: "card", note: "Looting, opium, assaulting women — immediate beheading", title: "PUNISHED BY DEATH", host: "r", mood: "grumpy", body: { list: ["Looting civilians", "Smoking opium", "Assaulting women"] } },
  { b: 157, kind: "draw", note: "Families march together through the karst hills — men, women, youths — under a 天 banner; a glow of Heaven ahead", draw: familyMarch },
  { b: 158, kind: "draw", note: "Yongan, late 1851: the Heavenly King on his throne; the five kings step in and bow one by one — East (Yang), West (Xiao), South (Feng), North (Wei), Wing (Shi)", draw: fiveKings, sfx: [[0.36, "card"], [0.6, "card"], [0.7, "card"], [0.8, "card"], [0.92, "card"]] },
  {
    b: 159,
    kind: "terrain",
    note: "3D south China, April 1852: the breakout from Yongan north into Hunan",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 110.8, lat: 23.0, dist: 1400, pitch: 62 },
      { at: 1, lon: 111.8, lat: 25.6, dist: 1500, pitch: 56 },
    ],
    date: "April 1852",
    layers: [
      { city: YONGAN, text: "YONGAN", at: 0.05 },
      { route: [YONGAN, p(110.3, 25.3), p(111.6, 26.4), PL.changsha], color: "#f7bd2f", at: 0.3, dur: 0.5 },
      { label: [112.4, 27.0], text: "HUNAN", size: 60, at: 0.6 },
    ],
  },
  { b: 160, kind: "close", note: "Host: that breakout carried a quiet catastrophe — the bill comes due in four years", heading: "A BILL THAT COMES DUE IN 1856", mood: "grumpy" },
  { b: 161, kind: "draw", note: "Smoke and fire: Feng and Xiao fall in battle — then two black memorial tablets: FENG YUNSHAN · SOUTH KING / XIAO CHAOGUI · WEST KING · KILLED 1852", draw: fallen },
  { b: 162, kind: "draw", note: "A great balance: Yang on one pan, Feng and Xiao on the other; they fade and the beam tips to Yang; Jesus's pale silhouette fades: NOBODY LEFT TO BALANCE YANG", draw: balance },
  { b: 164, kind: "draw", note: "Yang, arms up, before a huge faint figure of the Father; kneeling soldiers: ONE VOICE FROM HEAVEN — AND IT IS YANG'S", draw: oneVoice },
  { b: 165, kind: "draw", note: "On the Xiang River the rebels leap aboard junks and barges and raise yellow flags, one after another", draw: fleet },
  {
    b: 166,
    w: 15,
    kind: "terrain",
    note: "3D central China: past Changsha, down the Xiang to the Yangtze, to Wuchang",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 112.6, lat: 27.0, dist: 1500, pitch: 60 },
      { at: 1, lon: 113.6, lat: 29.0, dist: 1300, pitch: 56 },
    ],
    layers: [
      { city: PL.changsha, text: "CHANGSHA", at: 0.02 },
      { route: [PL.changsha, YUEYANG, PL.wuchang], color: "#f7bd2f", at: 0.15, dur: 0.6 },
      { label: [115.0, 30.0], text: "YANGTZE", size: 46, at: 0.5 },
      { city: PL.wuchang, text: "WUCHANG", capital: true, at: 0.8 },
    ],
  },
  { b: 167, kind: "draw", note: "Wuchang, January 1853: Taiping soldiers swarm up ladders onto the city wall; Qing defenders flee", draw: wuchang },
];
