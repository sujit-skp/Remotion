// Part 11 (25:00–27:30): end of chapter 3 (the Jiangnan Great Camp destroyed, the height of power, the blade foretold)
// and chapter 4 "The bloodbath of 1856" (the fault line, Yang's power, the flogging of the Heavenly King, the titles)
// — beats 204–220. Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import {
  Banner, Books, CJK, Chip, Coin, Desk, Fig, Flames, INK, Panel, Ship, Stage, Tag, lerp, look, osc, ramp, wf, Seat,
} from "../draw";
import { FATHER } from "./common";

const REBEL = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const KING = { ...look("hongKing"), holdL: "none" as const, holdR: "none" as const };
const YANG = look("yang");
const OFFICER = (i: number) => ({ ...look("tpSoldier"), outfit: "gown" as const, hat: "redwrap" as const, coat: ["#e8b23a", "#d0a040", "#c89a3a"][i % 3], holdR: "none" as const });

/** palace hall interior: red pillars, gold floor line at g */
const Hall: React.FC<{ g?: number; dark?: boolean }> = ({ g = 860, dark = false }) => (
  <g>
    <rect width={1920} height={1080} fill={dark ? "#4a2a2a" : "#e8c070"} />
    {[160, 560, 1360, 1760].map((x) => <rect key={x} x={x - 30} y={0} width={60} height={g} fill="#c8323a" stroke={INK} strokeWidth={5} />)}
    <rect x={-20} y={g} width={1960} height={1100 - g} fill={dark ? "#3a2020" : "#a0603a"} stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- b204: still terrifyingly strong on the Yangtze
const strong = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="STILL TERRIFYINGLY STRONG ON THE YANGTZE" o={ramp(c.abs, wf(204, "terrifyingly"))} />}>
      <rect width={1920} height={1080} fill="#b8d8e8" />
      <path d="M -20 420 Q 600 360 1200 400 Q 1600 380 1940 410 L 1940 520 L -20 520 Z" fill="#8fae9a" stroke={INK} strokeWidth={5} />
      <rect x={-20} y={500} width={1960} height={580} fill="#4f8fbd" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 5 }, (_, i) => {
        const x = ((i * 460 + s * 60) % 2400) - 200;
        const y = 700 + (i % 2) * 180;
        return (
          <g key={i}>
            <Ship x={x} y={y} sec={s + i} s={0.7} junk flag={P.gold} />
            <Fig x={x + 90} y={y - 30} scale={0.4} {...REBEL(i)} holdR="flag" rightArm={osc(s + i, 1.2, 130, 160)} mood="angry" />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b205: June 1856 — the pincer that destroyed the Jiangnan Great Camp
const pincer = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(205, "pincer"), 2.0);
  const boom = ramp(c.abs, wf(205, "annihilated"), 0.8);
  const arc = (dir: 1 | -1) => {
    const x0 = 960 + dir * 820;
    const pts = Array.from({ length: 21 }, (_, i) => {
      const t = (i / 20) * k;
      return [lerp(x0, 960 + dir * 120, t), 880 - Math.sin(t * Math.PI * 0.9) * 380 * (1 - t * 0.5)];
    });
    return `M ${pts.map((q) => q.join(" ")).join(" L ")}`;
  };
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Chip text="JUNE 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={1030} text="THE JIANGNAN GREAT CAMP · DESTROYED" o={ramp(c.abs, wf(205, "Jiangnan"))} />
      <Tag x={340} y={980} text="SHI DAKAI" o={ramp(c.abs, wf(205, "Shi"))} size={24} />
      <Tag x={1580} y={980} text="QIN RIGANG" o={ramp(c.abs, wf(205, "Qin"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#e8d8a8" />
      {/* Nanjing's wall across the top, the Qing siege camp below it */}
      <rect x={-20} y={60} width={1960} height={120} fill="#8f949c" stroke={INK} strokeWidth={5} />
      <text x={960} y={140} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={56} fill={P.cream}>天京</text>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i} opacity={1 - boom * 0.7}>
          <path d={`M ${720 + (i % 4) * 140} ${420 + Math.floor(i / 4) * 140} l 60 -90 l 60 90 Z`} fill="#2552c4" stroke={INK} strokeWidth={4} />
        </g>
      ))}
      {boom > 0 && <Flames x={680} y={560} w={560} h={160 * boom} sec={s} />}
      {[1, -1].map((d) => <path key={d} d={arc(d as 1 | -1)} stroke={P.gold} strokeWidth={34} fill="none" strokeLinecap="round" />)}
      {[1, -1].map((d) => <path key={`o${d}`} d={arc(d as 1 | -1)} stroke={INK} strokeWidth={4} fill="none" strokeDasharray="1 0" opacity={0.4} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b206: the Qing commander flees in disgrace
const commanderFlees = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="THE QING COMMANDER FLED — AND DIED WEEKS LATER" o={ramp(c.abs, wf(206, "fled"))} size={26} />}>
      <rect width={1920} height={1080} fill="#a9b8c0" />
      <rect x={-20} y={840} width={1960} height={240} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      <Flames x={1200} y={860} w={700} h={200} sec={s} />
      {[1300, 1500, 1700].map((x) => <path key={x} d={`M ${x - 80} 860 l 80 -140 l 80 140 Z`} fill="#2552c4" stroke={INK} strokeWidth={4} opacity={0.6} />)}
      <Fig x={lerp(1100, -200, Math.min(1, s / 5))} y={990} scale={1.05} facing={-1} {...look("lihz")} hat="official" coat="#2f4a7a" walk={s * 9} rightArm={osc(s, 0.5, 60, 140)} leftArm={osc(s, 0.5, 140, 60)} lean={14} mood="surprised" />
      <Fig x={lerp(1300, -100, Math.min(1, s / 5.5))} y={990} scale={0.9} facing={-1} {...look("qingSoldier")} holdR="none" walk={s * 9 + 1} rightArm={150} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b207–208: summer 1856, the height of its power
const height = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="TIANJING · SUMMER 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="THE HEIGHT OF ITS POWER" o={ramp(c.abs, wf(207, "height"))} />
      <Tag x={960} y={1030} text="NO QING ARMY ON THE LOWER YANGTZE COULD STOP THEM" o={ramp(c.abs, wf(208, "army"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <circle cx={960} cy={300} r={500} fill="url(#tpGlow)" opacity={0.5} />
      <Banner x={300} y={840} h={520} text="太平" wave={s * 2.4} />
      <Banner x={1620} y={840} h={520} text="天國" wave={s * 2.4 + 1} dir={-1} />
      <rect x={-20} y={840} width={1960} height={240} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 6 }, (_, i) => <Fig key={i} x={((i * 340 + s * 70) % 2200) - 150} y={960} scale={0.8} {...REBEL(i)} holdR={i % 2 ? "flag" : "spear"} rightArm={i % 2 ? osc(s + i, 1, 130, 160) : 25} walk={s * 5 + i} mood="happy" />)}
      {[0, 1].map((i) => <Fig key={`w${i}`} x={700 + i * 500} y={1040} scale={0.7} {...look("tpWoman")} holdR="none" rightArm={osc(s + i, 0.7, 120, 165)} leftArm={osc(s + i, 0.7, 165, 120)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b209: within 90 days — a blade through its own heart
const blade = (c: Ctx) => {
  const cut = ramp(c.abs, wf(209, "blade"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 540]} vig={false} over={<>
      <Tag x={500} y={150} text="LESS THAN 90 DAYS LATER" o={ramp(c.abs, wf(209, "ninety"))} />
      <Tag x={1350} y={1030} text="20,000 OF ITS OWN BEST VETERANS" o={ramp(c.abs, wf(209, "twenty"))} />
    </>}>
      <rect width={1920} height={1080} fill="#2a1414" />
      <circle cx={960} cy={540} r={480} fill="#c8323a" opacity={0.2} />
      {/* the great 太平 banner splits in two */}
      <g transform={`translate(${-cut * 120} ${cut * 30}) rotate(${-cut * 8} 960 540)`}>
        <path d="M 640 220 L 960 220 L 940 420 L 970 560 L 940 860 L 640 860 Z" fill={P.gold} stroke={INK} strokeWidth={8} />
        <text x={800} y={480} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={200} fill={P.crimson}>太</text>
      </g>
      <g transform={`translate(${cut * 120} ${cut * 30}) rotate(${cut * 8} 960 540)`}>
        <path d="M 960 220 L 1280 220 L 1280 860 L 940 860 L 970 560 L 940 420 Z" fill={P.gold} stroke={INK} strokeWidth={8} />
        <text x={1120} y={760} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={200} fill={P.crimson}>平</text>
      </g>
      <g transform={`translate(${lerp(960, 960, cut)} ${lerp(-300, 900, cut)})`}>
        <path d="M -14 -260 L 14 -260 L 18 60 L 0 110 L -18 60 Z" fill="#cfd6dc" stroke={INK} strokeWidth={5} />
        <rect x={-50} y={-290} width={100} height={30} rx={8} fill="#6b3f1e" stroke={INK} strokeWidth={4} />
      </g>
      <text x={470} y={1000} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.cream} opacity={ramp(c.abs, wf(209, "Qing"))}>WITHOUT THE QING FIRING A SHOT</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b210: chapter 4 — the fault line under the palace
const faultLine = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(210, "fault"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<Tag x={960} y={1030} text="EVERY ABSOLUTE REGIME HIDES A FAULT LINE" o={ramp(c.abs, wf(210, "regime"))} />}>
      <rect width={1920} height={1080} fill="#5a4a6a" />
      <path d="M 520 520 L 560 260 L 1360 260 L 1400 520 Z" fill="#c8323a" stroke={INK} strokeWidth={6} />
      <path d="M 440 280 Q 520 250 540 180 L 1380 180 Q 1400 250 1480 280 Q 960 240 440 280 Z" fill="#e0a21c" stroke={INK} strokeWidth={6} />
      <rect x={420} y={520} width={1080} height={300} fill="#8f949c" stroke={INK} strokeWidth={6} />
      <path d={`M 980 180 L 950 320 L 1000 420 L 940 560 L 1010 700 L 960 820`} stroke="#1a1010" strokeWidth={12 * k} fill="none" strokeLinejoin="round" />
      <Fig x={300} y={980} scale={0.8} {...look("tpSoldier")} holdR="spear" rightArm={25} lean={osc(s, 3, 0, 6)} mood="stern" look={1} />
      <Fig x={1620} y={980} scale={0.8} facing={-1} {...look("tpSoldier")} holdR="spear" rightArm={25} lean={osc(s, 3, 0, 6)} mood="stern" look={-1} />
      <rect x={-20} y={980} width={1960} height={100} fill="#3a3040" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b211: Yang's "voice of God" held to Hong's head
const pistol = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(211, "loaded"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 500]} over={<>
      <Tag x={500} y={150} text="THE FAULT LINE: THEOLOGICAL" o={ramp(c.abs, wf(211, "theological"))} />
      <Tag x={1350} y={1030} text="A LOADED PISTOL AT HONG'S TEMPLE" o={k} />
    </>}>
      <Hall />
      <circle cx={1220} cy={380} r={300} fill="url(#tpGlow)" opacity={0.6 * k} />
      <Fig x={760} y={980} scale={1.2} {...KING} rightArm={30} leftArm={30} nod={6} look={1} mood="worried" />
      <Fig x={1220} y={980} scale={1.2} facing={-1} {...YANG} rightArm={lerp(40, 96, k)} leftArm={osc(s, 2, 140, 160)} mood="smug" />
      {k > 0 && <path d="M 1040 600 Q 960 560 900 590" stroke={P.goldLight} strokeWidth={6} fill="none" strokeDasharray="10 8" opacity={k} />}
      <text x={1220} y={260} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={P.crimsonDeep} opacity={k}>天父</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b212: Hong behind the curtains, Yang runs everything
const curtains = (c: Ctx) => {
  const s = c.sec;
  const run = ramp(c.abs, wf(212, "leaving"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={480} y={1030} text="HONG: NOTES IN THE BIBLE'S MARGINS" o={ramp(c.abs, wf(212, "commentary"))} size={22} />
      <Tag x={1440} y={1030} text="YANG: ARMIES · SPIES · TAXES" o={run} size={22} />
    </>}>
      <rect width={960} height={1080} fill="#7a2a3a" />
      <Desk x={460} y={780} w={360} />
      <Books x={600} y={780} n={4} c={[P.gold, "#e8c86a"]} />
      <Fig x={330} y={990} scale={1.05} {...KING} pose="sit" lean={18} nod={12} holdR="brush" rightArm={osc(s, 0.8, 60, 78)} leftArm={55} mood="calm" />
      {/* curtains half drawn */}
      <path d={`M 0 0 L ${lerp(320, 220, osc(s, 6, 0, 1))} 0 Q ${lerp(220, 160, osc(s, 6, 0, 1))} 540 120 1080 L 0 1080 Z`} fill="#c8323a" stroke={INK} strokeWidth={5} />
      <path d="M 960 0 L 720 0 Q 820 540 860 1080 L 960 1080 Z" fill="#c8323a" stroke={INK} strokeWidth={5} />
      <g transform="translate(962 0)" opacity={0.3 + 0.7 * run}>
        <rect width={958} height={1080} fill="#e8c070" />
        <Panel x={220} y={200} w={520} h={360} fill="#e8d8a8">
          <path d="M 260 480 Q 420 360 560 420 Q 650 380 700 300" stroke="#5d9ac2" strokeWidth={10} fill="none" />
          {[[340, 420], [520, 400], [640, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={P.crimson} stroke={INK} strokeWidth={3} />)}
        </Panel>
        <rect x={0} y={860} width={958} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
        <Fig x={420} y={990} scale={1.0} {...YANG} rightArm={osc(s, 1.4, 90, 130)} leftArm={osc(s, 2, 40, 80)} mood="stern" />
        <Fig x={lerp(950, 650, (s % 4) / 4)} y={990} scale={0.8} facing={-1} {...OFFICER(0)} holdR="scroll" rightArm={80} walk={s * 7} mood="worried" />
        <Coin x={150} y={840} r={20} /><Coin x={190} y={830} r={20} />
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b213: brilliant — and bloated by unchecked power
const arrogance = (c: Ctx) => {
  const s = c.sec;
  const a = ramp(c.abs, wf(213, "unchecked"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 520]} over={<>
      <Tag x={500} y={150} text="BRILLIANT AT LOGISTICS AND COMMAND" o={ramp(c.abs, wf(213, "brilliant"))} size={24} />
      <Tag x={1400} y={150} text="UNCHECKED POWER · RUTHLESS ARROGANCE" o={a} size={24} />
    </>}>
      <Hall />
      <Desk x={960} y={760} w={600} />
      <Panel x={700} y={600} w={520} h={150} fill="#e8d8a8"><path d="M 740 700 Q 900 640 1180 680" stroke="#5d9ac2" strokeWidth={8} fill="none" /></Panel>
      <Fig x={960} y={1000} scale={lerp(1.1, 1.3, a)} {...YANG} rightArm={a > 0 ? 30 : osc(s, 1.2, 80, 120)} leftArm={a > 0 ? 30 : 40} nod={-12 * a} mood={a > 0 ? "smug" : "stern"} />
      {[0, 1, 2].map((i) => <Fig key={i} x={[400, 1480, 1700][i]} y={1000} scale={0.9} facing={i ? -1 : 1} {...OFFICER(i)} lean={lerp(4, 34, a)} nod={14 * a} rightArm={20} mood="worried" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b214: resist Yang, and God the Father speaks
const trance = (c: Ctx) => {
  const s = c.sec;
  const t = ramp(c.abs, wf(214, "trance"), 0.5);
  const speak = ramp(c.abs, wf(214, "God"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Tag x={960} y={150} text="“GOD THE FATHER” SPEAKS" o={speak} />}>
      <Hall />
      <g opacity={speak * 0.6}><Bean x={1200} y={760} scale={1.5} {...FATHER} rightArm={osc(s, 1.6, 100, 140)} mood="angry" /></g>
      <circle cx={1200} cy={500} r={360} fill="url(#tpGlow)" opacity={0.6 * t} />
      <g transform={`translate(${t > 0 ? 8 * Math.sin(s * 40) * (1 - speak) : 0} 0)`}>
        <Fig x={1200} y={980} scale={1.15} facing={-1} {...YANG} pose={t > 0.5 ? "kneel" : "stand"} rightArm={speak > 0 ? osc(s, 1, 140, 165) : t > 0 ? osc(s, 0.3, 40, 120) : 60} leftArm={speak > 0 ? 140 : 40} mood={speak > 0 ? "angry" : t > 0 ? "surprised" : "stern"} />
      </g>
      <Fig x={620} y={980} scale={1.1} {...KING} rightArm={speak > 0 ? 20 : osc(s, 0.8, 80, 120)} leftArm={20} lean={34 * speak} nod={14 * speak} mood={speak > 0 ? "worried" : "angry"} />
      <Fig x={300} y={990} scale={0.9} {...OFFICER(1)} lean={30 * speak} nod={14 * speak} rightArm={speak > 0 ? 20 : 100} mood={speak > 0 ? "worried" : "angry"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b215: late 1853 — the Heavenly King sentenced to forty strokes
const flogging = (c: Ctx) => {
  const s = c.sec;
  const order = ramp(c.abs, wf(215, "flogged"), 0.5);
  const forgive = ramp(c.abs, wf(215, "forgiving"), 0.6);
  const kneel = c.abs > wf(215, "knelt") - 1.6 || forgive > 0;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="LATE 1853" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="40 STROKES FOR THE HEAVENLY KING" o={order} />
      <Tag x={960} y={1030} text="“FORGIVEN” — AFTER HONG KNELT" o={forgive} />
    </>}>
      <Hall />
      <circle cx={1300} cy={460} r={320} fill="url(#tpGlow)" opacity={0.6} />
      <Fig x={1300} y={960} scale={1.15} facing={-1} {...YANG} rightArm={lerp(120, 160, osc(s, 1.2, 0, 1))} leftArm={lerp(40, 100, order)} mood={forgive > 0 ? "smug" : "angry"} />
      <Fig x={720} y={980} scale={1.1} {...KING} pose={kneel ? "kneel" : "stand"} lean={kneel ? 30 : 0} nod={kneel ? 16 : 0} rightArm={20} leftArm={20} mood="worried" />
      {/* two attendants with the long rod, raised — then lowered */}
      {[0, 1].map((i) => (
        <g key={i}>
          <Fig x={420 + i * 650} y={980} scale={0.85} facing={i ? -1 : 1} {...OFFICER(i)} rightArm={lerp(lerp(20, 150, order), 30, forgive)} mood="stern" />
        </g>
      ))}
      <rect x={380} y={lerp(lerp(820, 520, order), 860, forgive)} width={200} height={16} rx={6} fill="#6b3f1e" stroke={INK} strokeWidth={3} transform={`rotate(${lerp(0, -30, order * (1 - forgive))} 480 ${lerp(lerp(820, 520, order), 860, forgive)})`} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b216: everyone knew who held the whip
const whip = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<Tag x={960} y={150} text="EVERY OFFICER KNEW WHO HELD THE WHIP" o={ramp(c.abs, wf(216, "knew"))} />}>
      <Hall />
      <Fig x={1200} y={980} scale={1.15} facing={-1} {...YANG} rightArm={osc(s, 1, 110, 150)} mood="smug" />
      <path d={`M ${1080} 620 Q ${960 + 60 * Math.sin(s * 3)} ${520} ${880} ${620 + 40 * Math.sin(s * 3)}`} stroke="#3a2a20" strokeWidth={6} fill="none" />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={200 + i * 215} y={1000} scale={0.85} {...OFFICER(i)} lean={osc(s + i * 0.2, 2, 20, 40)} nod={14} rightArm={20} look={1} mood="worried" />)}
      <g opacity={0.6}><Seat x={1700} y={960} s={0.7} /><Fig x={1700} y={960} scale={0.7} facing={-1} {...KING} pose="sit" rightArm={40} nod={10} mood="worried" /></g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b217: August 1856 — done playing second fiddle
const secondFiddle = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(217, "finished"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 560]} over={<>
      <Chip text="AUGUST 1856" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={1300} y={1030} text="DONE PLAYING SECOND FIDDLE" o={k} />
    </>}>
      <Hall dark />
      {/* the empty Heavenly King's throne; Yang paces toward it, then stops and stares */}
      <rect x={1400} y={420} width={300} height={440} rx={20} fill={P.gold} stroke={INK} strokeWidth={6} />
      <rect x={1440} y={460} width={220} height={240} rx={12} fill="#c8323a" stroke={INK} strokeWidth={4} />
      <Fig x={k > 0 ? 1100 : lerp(500, 1100, osc(s, 5, 0, 1))} y={980} scale={1.15} facing={k > 0 ? 1 : osc(s, 5, 0, 1) > 0.5 ? -1 : 1} {...YANG} walk={k > 0 ? undefined : s * 5} rightArm={k > 0 ? 100 : 20} leftArm={k > 0 ? 30 : 20} mood={k > 0 ? "sly" : "stern"} look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b218–220: 萬歲 and 九千歲 — ten thousand years vs nine thousand
const titles = (c: Ctx) => {
  const s = c.sec;
  const h = ramp(c.abs, wf(219, "Wansui"), 0.6);
  const y = ramp(c.abs, wf(220, "Jiuqiansui"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<Tag x={960} y={110} text="TAIPING RANK WAS MEASURED IN MILLENNIA" o={ramp(c.abs, wf(218, "titles"))} />}>
      <Hall />
      {[[560, "萬歲", "WANSUI", "LORD OF 10,000 YEARS", h, KING, 1], [1360, "九千歲", "JIUQIANSUI", "LORD OF 9,000 YEARS", y, YANG, -1]].map(([x, cj, en, sub, k, lk, f]) => (
        <g key={String(en)} opacity={0.2 + 0.8 * Number(k)}>
          <rect x={Number(x) - 200} y={200} width={400} height={140} rx={12} fill={P.gold} stroke={INK} strokeWidth={6} />
          <text x={Number(x)} y={300} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={90} fill={P.crimsonDeep}>{String(cj)}</text>
          <rect x={Number(x) - 210} y={354} width={420} height={90} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
          <text x={Number(x)} y={390} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>{String(en)}</text>
          <text x={Number(x)} y={430} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#6b3a1a">{String(sub)}</text>
          <Fig x={Number(x) + (x === 560 ? -40 : 40)} y={980} scale={0.95} facing={f as 1 | -1} {...(lk as object)} rightArm={osc(s, 2, 60, 100)} mood={x === 560 ? "smug" : "sly"} look={x === 560 ? 0 : -1} />
        </g>
      ))}
      {/* courtiers kneel and call out the salutation */}
      {[0, 1].map((i) => <Fig key={i} x={180 + i * 1560} y={1000} scale={0.75} facing={i ? -1 : 1} {...OFFICER(i)} pose="kneel" lean={osc(s + i, 1.6, 10, 40)} rightArm={osc(s + i, 1.6, 100, 140)} mood="happy" />)}
      <text x={960} y={530} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={56} fill={P.crimson} opacity={y}>1,000 YEARS SHORT</text>
    </Stage>
  );
};

export const p11: Shot[] = [
  { b: 204, kind: "draw", note: "Yellow-flagged Taiping war junks sail the Yangtze, soldiers waving flags on deck: STILL TERRIFYINGLY STRONG", draw: strong },
  { b: 205, kind: "draw", note: "June 1856 diagram: Nanjing's wall above, the Qing tents of the Jiangnan Great Camp; two gold pincer arrows (SHI DAKAI / QIN RIGANG) close and the camp burns", draw: pincer },
  { b: 206, kind: "draw", note: "The Qing commander and a soldier run from the burning camp: FLED — AND DIED WEEKS LATER", draw: commanderFlees },
  { b: 207, kind: "draw", note: "Tianjing, summer 1856: victory parade under 太平 天國 banners, women cheering: THE HEIGHT OF ITS POWER", draw: height },
  { b: 209, kind: "draw", note: "A dagger drops and splits the great 太平 banner in two: LESS THAN 90 DAYS LATER · 20,000 OF ITS OWN BEST VETERANS · WITHOUT THE QING FIRING A SHOT", draw: blade },
  { b: 210, kind: "draw", note: "Chapter 4: a crack runs down a red-and-gold palace from roof to foundation while guards stand watch", draw: faultLine },
  { b: 211, kind: "draw", note: "Palace hall: Yang, glowing with 天父, points at the Heavenly King's head; Hong stands rigid: A LOADED PISTOL AT HONG'S TEMPLE", draw: pistol },
  { b: 212, kind: "draw", note: "Split: Hong behind red curtains writing in the Bible's margins / Yang at a war map, messengers running, coins: ARMIES · SPIES · TAXES", draw: curtains },
  { b: 213, kind: "draw", note: "Yang commands at the map table, then swells, chin up, as officers bow lower: UNCHECKED POWER · RUTHLESS ARROGANCE", draw: arrogance },
  { b: 214, kind: "draw", note: "Hong argues; Yang drops into a shaking trance and the Father's giant silhouette rises behind him; Hong and an officer bow", draw: trance },
  { b: 215, kind: "draw", note: "Late 1853: Yang in trance sentences the Heavenly King to 40 strokes; two attendants raise the rod; Hong kneels; the rod lowers: 'FORGIVEN'", draw: flogging },
  { b: 216, kind: "draw", note: "Officers bow toward Yang, who cracks a whip; the Heavenly King sits small in the background", draw: whip },
  { b: 217, kind: "draw", note: "August 1856: Yang paces the dark hall, then stops and stares at the empty golden throne: DONE PLAYING SECOND FIDDLE", draw: secondFiddle },
  { b: 218, kind: "draw", note: "Two gold plaques: 萬歲 WANSUI, LORD OF 10,000 YEARS (Hong) / 九千歲 JIUQIANSUI, LORD OF 9,000 YEARS (Yang); courtiers kneel: 1,000 YEARS SHORT", draw: titles, sfx: [[0.35, "card"], [0.78, "card"]] },
];
