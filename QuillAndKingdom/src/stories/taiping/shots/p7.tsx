// Part 7 (15:00–17:30): chapter 2 end — Xiao speaks for Jesus, Hong's trap, Wei and Shi join, the Jintian rally and
// ambush, the Heavenly Kingdom proclaimed, the queue refused, no way back (beats 126–147). Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { PL } from "../kit";
import {
  Banner, CJK, Chip, CityWall, Clouds, Coin, Fig, Flames, INK, Karst, Panel, Stage, Stamp, Tag, Village, lerp, look, osc, ramp, wf,
} from "../draw";
import { HONG } from "./common";

const YANG = { ...look("yang"), outfit: "peasant" as const, hat: "none" as const, coat: "#2f3a30", trim: "#1d1712", hair: "queue" as const, beard: "moustache" as const };
const XIAO = { ...look("xiao"), outfit: "peasant" as const, hat: "none" as const, hair: "queue" as const };
const WEI = { ...look("wei"), outfit: "gown" as const, hat: "skullcap" as const, hair: "queue" as const, coat: "#6b3f95" };
const SHI = { ...look("shi"), outfit: "peasant" as const, hat: "none" as const, hair: "queue" as const, coat: "#2c8f95" };
const MEMBER = (i: number) => ({ ...look("farmer"), coat: ["#5b6f93", "#8a6a4a", "#5a8a6a", "#3a3632", "#2f4f8f"][i % 5] });
const REBEL = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });

// ---------------------------------------------------------------- b126: Xiao Chaogui speaks as Jesus
const xiao = (c: Ctx) => {
  const s = c.sec;
  const on = ramp(c.abs, wf(126, "channeling"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={150} text="XIAO CHAOGUI · “THE VOICE OF JESUS”" o={ramp(c.abs, wf(126, "Xiao"))} />}>
      <rect width={1920} height={1080} fill="#2a1d14" />
      <Flames x={1300} y={1000} w={240} h={140} sec={s} />
      <circle cx={960} cy={500} r={560} fill="url(#tpLamp)" />
      <g opacity={on}>
        <Bean x={960} y={800} scale={1.45} ghost="#e8f4ff" />
      </g>
      <Fig x={960} y={940} scale={1.15} {...XIAO} pose={on > 0 ? "kneel" : "stand"} rightArm={on > 0 ? osc(s, 1, 140, 165) : 20} leftArm={on > 0 ? osc(s, 1.2, 165, 140) : 20} nod={-8 * on} mood={on > 0 ? "surprised" : "calm"} />
      {[380, 600, 1500, 1700].map((x, i) => (
        <Fig key={x} x={x} y={1010} scale={0.85} facing={x < 960 ? 1 : -1} {...(i === 1 ? look("hakkaWoman") : MEMBER(i))} pose="kneel" lean={lerp(4, 30, on)} rightArm={40} mood="surprised" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b128–130: the trap — denounce, or authenticate
const trap = (c: Ctx, side: "deny" | "yes") => {
  const s = c.sec;
  const deny = side === "deny";
  const k = ramp(c.abs, deny ? wf(129, "denounced") : wf(130, "authenticated"), 0.6);
  const out = ramp(c.abs, deny ? wf(129, "tearing") : wf(130, "outranked"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={480} y={110} text="DENOUNCE THE TRANCES" o={deny ? k : 0.4} />
      <Tag x={1440} y={110} text="AUTHENTICATE THEM" o={deny ? 0.4 : k} />
    </>}>
      <rect width={1920} height={1080} fill="#d9c8a8" />
      <rect x={deny ? 0 : 960} width={960} height={1080} fill={deny ? "#c9b4c4" : "#e8d29a"} opacity={k} />
      <line x1={960} y1={160} x2={960} y2={1080} stroke={INK} strokeWidth={6} strokeDasharray="20 14" />
      {/* Hong at the fork, looking from one road to the other */}
      {deny && <Fig x={960} y={1040} scale={1.0} facing={-1} {...HONG} rightArm={lerp(20, 110, k)} leftArm={20} nod={osc(s, 2, -4, 8)} mood="worried" look={-1} />}
      {deny ? (
        <g opacity={k}>
          {/* the church splits in two; his own vision cloud gets a question mark */}
          <g transform={`translate(${-out * 40} 0) rotate(${-out * 6} 480 700)`}>
            <path d="M 300 700 L 300 480 L 480 360 L 480 700 Z" fill="#b8864f" stroke={INK} strokeWidth={6} />
          </g>
          <g transform={`translate(${out * 40} 0) rotate(${out * 6} 480 700)`}>
            <path d="M 480 700 L 480 360 L 660 480 L 660 700 Z" fill="#a8764a" stroke={INK} strokeWidth={6} />
          </g>
          <text x={480} y={780} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={out}>HIS CHURCH TORN APART</text>
          <g opacity={ramp(c.abs, wf(129, "doubt"), 0.5)}>
            <path d="M 150 300 Q 130 220 210 210 Q 240 150 310 180 Q 380 170 380 240 Q 420 290 360 320 Z" fill="#2a2450" stroke={INK} strokeWidth={5} />
            <text x={270} y={290} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={80} fill={P.goldLight}>?</text>
          </g>
        </g>
      ) : (
        <g opacity={k}>
          {/* a staircase of rank: the Father's voice — through Yang — stands above the younger son */}
          {[0, 1, 2].map((i) => <rect key={i} x={1180 + i * 180} y={760 - i * 150} width={200} height={320 + i * 150} fill="#c9a06a" stroke={INK} strokeWidth={5} />)}
          <Fig x={1640} y={460} scale={0.75} facing={-1} {...YANG} rightArm={osc(s, 1.4, 140, 165)} mood="smug" />
          <circle cx={1640} cy={200} r={90} fill="url(#tpGlow)" />
          <line x1={1700} y1={300} x2={1760} y2={140} stroke={P.gold} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 10" />
          <Fig x={1280} y={760} scale={0.75} facing={1} {...HONG} rightArm={30} nod={10} mood="worried" look={1} />
          <text x={1440} y={1010} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK} opacity={out}>GOD THE FATHER OUTRANKS HIS YOUNGER SON</text>
        </g>
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b131–132: validated — the movement supercharged
const validated = (c: Ctx) => {
  const s = c.sec;
  const stamp = ramp(c.abs, wf(131, "genuine") - 0.2, 0.25);
  const boom = ramp(c.abs, wf(132, "supercharged"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<Stamp x={1020} y={360} text="GENUINE" year="HONG'S SEAL" k={stamp} color="#1f7a3a" />}>
      <Karst sec={s} g={860} />
      <Panel x={760} y={220} w={520} h={300} fill="#fbf3dc">
        {[0, 1, 2].map((r) => <line key={r} x1={800} y1={290 + r * 60} x2={1240} y2={290 + r * 60} stroke="#8a7a60" strokeWidth={6} />)}
      </Panel>
      <Fig x={620} y={990} scale={1.1} {...HONG} holdR="seal" rightArm={lerp(150, 95, stamp)} mood="stern" />
      <Fig x={1340} y={990} scale={1.1} facing={-1} {...YANG} rightArm={osc(s, 1.4, 120, 150)} mood="smug" />
      {Array.from({ length: 8 }, (_, i) => (
        <Fig key={i} x={lerp(i < 4 ? -100 : 2020, i < 4 ? 120 + i * 120 : 1480 + (i - 4) * 120, boom)} y={1040} scale={0.7} facing={i < 4 ? 1 : -1} {...MEMBER(i)} rightArm={osc(s + i, 0.7, 120, 165)} walk={boom < 1 ? s * 7 + i : undefined} mood="happy" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b133a: arguments settled by "a voice from Heaven"
const settled = (c: Ctx) => {
  const s = c.sec;
  const v = ramp(c.abs, wf(133, "voice"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={150} text="“A VOICE FROM HEAVEN”" o={v} />}>
      <Karst sec={s} g={880} />
      <Panel x={760} y={320} w={400} h={260} fill="#fbf3dc">
        <path d="M 820 520 L 900 400 L 980 470 L 1100 360" stroke={P.crimson} strokeWidth={8} fill="none" />
      </Panel>
      {/* two captains argue over the map; Yang points upward and they bow */}
      <Fig x={560} y={990} scale={1.05} {...MEMBER(0)} holdR="spear" rightArm={v > 0 ? 25 : osc(s, 0.6, 60, 120)} lean={v * 24} nod={v * 12} mood={v > 0 ? "calm" : "angry"} />
      <Fig x={1360} y={990} scale={1.05} facing={-1} {...MEMBER(3)} rightArm={v > 0 ? 20 : osc(s, 0.7, 120, 60)} lean={v * 24} nod={v * 12} mood={v > 0 ? "calm" : "angry"} />
      <Fig x={960} y={1010} scale={1.1} {...YANG} rightArm={lerp(20, 165, v)} leftArm={20} mood="smug" />
      {v > 0 && <circle cx={960} cy={160} r={140} fill="url(#tpGlow)" opacity={v} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b133b: Wei Changhui and Shi Dakai join; the sect becomes an army
const joiners = (c: Ctx) => {
  const s = c.sec;
  const army = ramp(c.abs, wf(133, "hardened"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 640]} over={<>
      <Tag x={460} y={1030} text="WEI CHANGHUI · WEALTHY PAWNBROKER" o={ramp(c.abs, wf(133, "Wei"))} size={22} />
      <Tag x={1460} y={1030} text="SHI DAKAI · STRATEGIST, AGE 19" o={ramp(c.abs, wf(133, "Shi"))} size={22} />
      <Tag x={960} y={130} text="FROM SECT TO ARMY" o={army} />
    </>}>
      <Karst sec={s} g={760} />
      {/* behind: rows drilling with spears */}
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 10 }, (_, i) => (
          <Fig key={`${r}${i}`} x={260 + i * 150 + (r % 2) * 75} y={760 + r * 60} scale={0.3 + r * 0.03} {...REBEL(i + r)} hat="none" hair="queue" holdR="spear" rightArm={osc(s + i * 0.05, 1.4, 25, 80)} lean={osc(s, 1.4, 0, 10)} mood="stern" />
        )),
      ).map((row, r) => <g key={r} opacity={army}>{row}</g>)}
      {/* Wei pours silver from his chest; Shi unrolls a battle plan */}
      <Fig x={460} y={1000} scale={1.1} {...WEI} rightArm={osc(s, 1.6, 60, 95)} lean={10} mood="sly" />
      <rect x={560} y={880} width={150} height={100} fill="#6b4a2a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2].map((i) => <Coin key={i} x={600 + i * 36} y={870 - ((s * 80 + i * 20) % 40)} r={14} />)}
      <Fig x={1460} y={1000} scale={1.1} facing={-1} {...SHI} holdR="scroll" rightArm={osc(s, 2, 80, 110)} leftArm={80} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b134a: land sold, ploughs beaten into spearheads
const forge = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(134, "hammered"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Chip text="LATE 1850" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={460} y={150} text="LAND SOLD" o={ramp(c.abs, wf(134, "sold"))} />
      <Tag x={1400} y={150} text="PLOUGHS → SPEARHEADS" o={k} />
    </>}>
      <Village sec={s} g={860} />
      {/* a family hands over the deed for coins */}
      <Fig x={300} y={990} scale={0.95} {...MEMBER(1)} holdR="scroll" rightArm={lerp(40, 85, osc(s, 2.6, 0, 1))} mood="worried" />
      <Fig x={560} y={990} scale={0.95} facing={-1} {...look("lihz")} coat="#4a3a5a" rightArm={lerp(85, 40, osc(s, 2.6, 0, 1))} mood="sly" />
      {/* the smith beats a plough blade into a spearhead on the anvil */}
      <rect x={1180} y={860} width={180} height={120} fill="#4a4f57" stroke={INK} strokeWidth={5} />
      <path d={k > 0.5 ? "M 1200 850 L 1300 830 L 1340 850 L 1300 870 Z" : "M 1200 860 Q 1260 820 1340 850 L 1330 870 Q 1260 850 1210 875 Z"} fill="#9aa0a8" stroke={INK} strokeWidth={4} />
      {osc(s, 0.6, 0, 1) > 0.85 && Array.from({ length: 6 }, (_, i) => <line key={i} x1={1270} y1={840} x2={1270 + Math.cos(i) * 50} y2={840 - Math.abs(Math.sin(i)) * 50} stroke="#ffcf5a" strokeWidth={4} />)}
      <Fig x={1080} y={990} scale={1.05} {...look("farmer")} coat="#4a3a30" holdR="hammer" rightArm={osc(s, 0.6, 165, 85)} lean={10} mood="stern" />
      <Fig x={1600} y={990} scale={0.95} facing={-1} {...MEMBER(2)} holdR="spear" rightArm={osc(s, 2, 25, 60)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b135–136: the Qing column walks into an ambush
const ambush = (c: Ctx) => {
  const s = c.sec;
  const spring = ramp(c.abs, wf(135, "ambush") - 0.3, 0.5);
  const rout = ramp(c.abs, wf(136, "butchered"), 1.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="AMBUSH" o={spring} size={40} />
      <Tag x={960} y={1030} text="THE IMPERIAL COLUMN DESTROYED" o={ramp(c.abs, wf(136, "column"))} />
    </>}>
      <Karst sec={s} g={820} />
      <path d="M -20 1080 L -20 880 Q 960 840 1940 880 L 1940 1080 Z" fill="#c9a77a" stroke={INK} strokeWidth={4} />
      {/* the Qing column marches in, then breaks and runs; the commander's banner falls */}
      {[0, 1, 2, 3, 4].map((i) => (
        <Fig key={i} x={rout > 0 ? lerp(700 + i * 150, -300 + i * 80, rout) : lerp(-200 + i * 150, 700 + i * 150, Math.min(1, s / 4.5))} y={960} scale={0.85} facing={rout > 0 ? -1 : 1} {...look("qingSoldier")} walk={s * (rout > 0 ? 10 : 5) + i} holdR={rout > 0 ? "none" : "musket"} rightArm={rout > 0 ? 150 : 20} mood={spring > 0 ? "surprised" : "stern"} />
      ))}
      <g transform={`rotate(${-80 * rout} 1500 960)`}>
        <line x1={1500} y1={960} x2={1500} y2={600} stroke="#6b3f1e" strokeWidth={10} />
        <path d="M 1500 600 L 1640 620 L 1630 720 L 1500 710 Z" fill="#2552c4" stroke={INK} strokeWidth={5} />
        <text x={1565} y={685} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={54} fill={P.cream}>清</text>
      </g>
      {/* God Worshippers burst from the slopes */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <Fig key={`g${i}`} x={lerp(i < 3 ? 100 + i * 180 : 1800 - (i - 3) * 180, i < 3 ? 500 + i * 160 : 1300 - (i - 3) * 160, spring)} y={lerp(780, 1000, spring)} scale={lerp(0.5, 0.9, spring)} facing={i < 3 ? 1 : -1} {...MEMBER(i)} holdR="spear" rightArm={osc(s + i * 0.2, 0.6, 30, 100)} walk={spring > 0 && spring < 1 ? s * 9 : undefined} lean={14} mood="angry" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b137: 11 January 1851 — twenty thousand at Jintian
const rally = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.08} z1={1} focus={[960, 600]} over={<>
      <Chip text="JINTIAN · 11 JANUARY 1851" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={150} text="20,000 MEN, WOMEN AND CHILDREN" o={ramp(c.abs, wf(137, "twenty"))} />
    </>}>
      <Karst sec={s} g={640} />
      <Banner x={360} y={700} h={460} text="金田" wave={s * 2.4} />
      <Banner x={1560} y={700} h={460} text="天父" wave={s * 2.4 + 1} dir={-1} />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 16 }, (_, i) => {
          const x = 70 + i * 120 + (r % 2) * 60;
          const y = 700 + r * 70;
          const kind = (i + r) % 5;
          return <Fig key={`${r}${i}`} x={x} y={y} scale={0.28 + r * 0.05} {...(kind === 2 ? look("hakkaWoman") : MEMBER(i + r))} hat="none" holdR={kind === 0 ? "spear" : kind === 3 ? "flag" : "none"} rightArm={kind === 0 ? 25 : osc(s + i * 0.3 + r, 1.2, 120, 165)} mood="happy" />;
        }),
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b138–139: the Heavenly Kingdom proclaimed; Hong the Heavenly King
const proclaim = (c: Ctx) => {
  const s = c.sec;
  const king = ramp(c.abs, wf(139, "Tianwang") - 0.5, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 500]} over={<>
      <Tag x={960} y={110} text="TAIPING TIANGUO · THE HEAVENLY KINGDOM OF GREAT PEACE" o={ramp(c.abs, wf(138, "Taiping"))} size={28} />
      <Tag x={960} y={1030} text="TIANWANG 天王 · THE HEAVENLY KING" o={king} />
    </>}>
      <Karst sec={s} g={720} />
      <Banner x={560} y={620} h={480} text="太平" wave={s * 2.6} />
      <Banner x={1360} y={620} h={480} text="天國" wave={s * 2.6 + 1} dir={-1} />
      <rect x={700} y={600} width={520} height={110} fill="#8a5a2b" stroke={INK} strokeWidth={6} />
      {king > 0.5 ? (
        <Fig x={960} y={600} scale={0.95} {...look("hongKing")} holdL="none" rightArm={osc(s, 1.8, 140, 165)} mood="stern" />
      ) : (
        <Fig x={960} y={600} scale={0.95} {...HONG} rightArm={osc(s, 1.8, 130, 160)} leftArm={40} mood="stern" />
      )}
      {king > 0 && king < 1 && <circle cx={960} cy={420} r={260} fill="url(#tpGlow)" opacity={1 - king} />}
      {Array.from({ length: 2 }, (_, r) =>
        Array.from({ length: 13 }, (_, i) => (
          <Fig key={`${r}${i}`} x={60 + i * 150 + r * 75} y={900 + r * 120} scale={0.55 + r * 0.12} {...MEMBER(i + r)} hat="none" holdR={(i + r) % 2 ? "spear" : "none"} rightArm={osc(s + i * 0.2, 0.9, 130, 165)} mood="happy" />
        )),
      )}
    </Stage>
  );
};

// ---------------------------------------------------------------- b140: the queue refused — hair grows long under red cloths
const queue = (c: Ctx) => {
  const s = c.sec;
  const diag = ramp(c.abs, wf(140, "shaved"), 0.6);
  const refuse = ramp(c.abs, wf(140, "submission"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<Tag x={1340} y={1020} text="THE QUEUE: A BADGE OF SUBMISSION" o={ramp(c.abs, wf(140, "badge"))} />}>
      <rect width={1920} height={1080} fill={P.parch} />
      {/* diagram: shaved forehead + long braid */}
      <g opacity={diag}>
        <Panel x={90} y={150} w={620} h={760} fill="#f6ecd2">
          <Fig x={400} y={860} scale={1.25} facing={-1} {...look("farmer")} coat="#6a7a90" rightArm={osc(s, 2, 30, 50)} mood="worried" />
          <text x={400} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>SHAVED FOREHEAD</text>
          <line x1={400} y1={270} x2={400} y2={330} stroke={P.crimson} strokeWidth={6} />
          <text x={400} y={900} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>+ LONG BRAID</text>
        </Panel>
      </g>
      {/* the Jintian men untie their braids and bind their loose hair in red cloths */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={940 + i * 300} y={900} scale={1.0} facing={-1} {...MEMBER(i)} hair={refuse > 0.5 ? "long" : "queue"} hat={refuse > 0.9 ? "redwrap" : "none"} rightArm={refuse > 0 && refuse < 1 ? osc(s + i, 0.5, 140, 170) : 30} leftArm={refuse > 0 && refuse < 1 ? osc(s + i, 0.6, 170, 140) : 20} mood={refuse > 0.9 ? "stern" : "calm"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b141–142: treason under Qing law; "Changmao", the Long-Hairs
const longHairs = (c: Ctx) => {
  const s = c.sec;
  const nail = ramp(c.abs, wf(141, "treason") - 0.4, 0.4);
  const ch = ramp(c.abs, wf(142, "Changmao"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={1400} y={150} text="長毛 CHANGMAO · “THE LONG-HAIRS”" o={ch} />
    </>}>
      <rect width={1920} height={1080} fill="#8f949c" />
      <rect x={0} y={860} width={1920} height={220} fill="#b59a72" stroke={INK} strokeWidth={5} />
      {/* an official nails up the edict */}
      <Panel x={240} y={200} w={420} h={480} fill="#fbf3dc">
        <text x={450} y={300} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={70} fill={INK}>大清律</text>
        <text x={450} y={420} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>NO QUEUE =</text>
        <text x={450} y={480} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimson}>HIGH TREASON</text>
        <text x={450} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.crimson} opacity={ramp(c.abs, wf(141, "execution"))}>INSTANT DEATH</text>
        <rect x={400} y={580} width={100} height={70} rx={6} fill={P.crimson} opacity={nail} />
      </Panel>
      <Fig x={760} y={990} scale={1.05} facing={-1} {...look("lihz")} coat="#3a3a5a" holdR="hammer" rightArm={osc(s, 0.6, 120, 165)} mood="stern" />
      {/* Qing soldiers jeer and point at long-haired rebels across the field */}
      <Fig x={1140} y={990} scale={0.95} {...look("qingSoldier")} holdR="musket" rightArm={ch > 0 ? 95 : 20} leftArm={ch > 0 ? osc(s, 0.6, 100, 140) : 14} mood="angry" />
      <Fig x={1500} y={990} scale={0.95} facing={-1} {...look("tpSoldier")} hat="none" rightArm={osc(s, 1.4, 25, 60)} mood="stern" />
      <Fig x={1720} y={990} scale={0.95} facing={-1} {...look("tpWoman")} rightArm={osc(s + 0.5, 1.4, 25, 60)} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b143–144: the bridge behind them is ash
const bridge = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="NO WAY BACK" o={ramp(c.abs, c.from + 0.4)} size={40} />
      <Tag x={1350} y={1030} text="TOPPLE THE QING — OR EVERY FAMILY DIES" o={ramp(c.abs, wf(144, "Either"))} />
    </>}>
      <rect width={1920} height={1080} fill="#6a4a5a" />
      <rect x={0} y={0} width={1920} height={1080} fill="url(#tpGlow)" opacity={0.25} />
      <path d="M -20 620 L 640 620 L 700 1080 L -20 1080 Z" fill="#5a4a3a" stroke={INK} strokeWidth={6} />
      <path d="M 1220 620 L 1940 620 L 1940 1080 L 1160 1080 Z" fill="#6f8a5a" stroke={INK} strokeWidth={6} />
      {/* the burning bridge between the cliffs */}
      <rect x={640} y={600} width={580} height={30} fill="#6b3f1e" stroke={INK} strokeWidth={5} />
      <Flames x={640} y={610} w={580} h={140} sec={s} />
      {/* the families walk away from it, forward */}
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(1320 + i * 150, 1520 + i * 150, Math.min(1, s / 6))} y={720 + i * 40} scale={0.7 + i * 0.05} {...(i === 1 ? look("tpWoman") : REBEL(i))} holdR={i === 1 ? "none" : "spear"} rightArm={i === 1 ? osc(s, 1, 20, 40) : 25} walk={s * 5 + i} mood="stern" />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b146–147: erased by autumn? — 26 months later, inside Nanjing
const nanjing = (c: Ctx) => {
  const s = c.sec;
  const flip = ramp(c.abs, wf(147, "twenty-six") - 0.3, 1.4);
  const month = Math.round(lerp(0, 26, flip));
  const city = ramp(c.abs, wf(147, "victorious"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Tag x={500} y={150} text="“ERASED BEFORE AUTUMN”" o={ramp(c.abs, wf(146, "erased")) * (1 - city)} />
      <Chip text={city > 0.5 ? "NANJING · MARCH 1853" : `+${month} MONTHS`} o={ramp(c.abs, wf(147, "within"))} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <g opacity={1 - city}>
        <Panel x={760} y={280} w={400} h={460} fill="#fbf3dc">
          <rect x={760} y={280} width={400} height={110} fill={P.crimson} />
          <text x={960} y={360} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={P.cream}>MONTHS</text>
          <text x={960} y={620} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={200} fill={INK}>{month}</text>
        </Panel>
      </g>
      <g opacity={city}>
        <Banner x={330} y={470} h={420} text="太平" wave={s * 2.4} />
        <Banner x={1590} y={470} h={420} text="天國" wave={s * 2.4 + 1} dir={-1} />
        <Fig x={lerp(520, 980, (s % 9) / 9)} y={470} scale={0.72} {...look("tpSoldier")} walk={s * 5} mood="happy" />
        <Fig x={1190} y={470} scale={0.72} facing={-1} {...look("tpSoldier")} holdR="flag" rightArm={osc(s, 1.4, 140, 165)} mood="happy" />
        <Fig x={1400} y={470} scale={0.72} {...look("tpWoman")} rightArm={osc(s, 1, 120, 165)} leftArm={osc(s, 1, 165, 120)} mood="happy" />
        <CityWall top={520} foot={1100} />
      </g>
    </Stage>
  );
};

const JINTIAN_FEEDERS: [number, number][] = [[109.4, 23.9], [110.6, 24.1], [110.9, 23.2], [109.6, 23.1]];

export const p7: Shot[] = [
  { b: 126, kind: "draw", note: "Firelit barn: Xiao Chaogui kneels, arms up, a pale white silhouette behind him; followers bow: XIAO CHAOGUI · 'THE VOICE OF JESUS'", draw: xiao },
  { b: 127, kind: "close", note: "Host: look closely at the trap that just closed around Hong", heading: "THE TRAP CLOSES", mood: "surprised" },
  { b: 128, kind: "draw", note: "Hong at a fork — DENOUNCE THE TRANCES: the church splits in two, his own vision cloud gets a question mark", draw: (c) => trap(c, "deny") },
  { b: 130, kind: "draw", note: "AUTHENTICATE THEM: a staircase of rank — Yang on the top step with a golden line to Heaven, Hong on the bottom: GOD THE FATHER OUTRANKS HIS YOUNGER SON", draw: (c) => trap(c, "yes") },
  { b: 131, kind: "draw", note: "Hong stamps the scroll GENUINE with his seal; Yang smug; members stream in cheering", draw: validated, sfx: [[0.3, "pin"]] },
  { b: 133, kind: "draw", note: "Two captains argue over a battle map; Yang points to the sky and both bow: 'A VOICE FROM HEAVEN'", draw: settled },
  { b: 133, w: 12, kind: "draw", note: "Wei Changhui pours silver from his chest, young Shi Dakai unrolls a battle plan; behind them rows drill with spears: FROM SECT TO ARMY", draw: joiners },
  { b: 134, kind: "draw", note: "Late 1850: a family hands over its land deed for coins; a smith hammers a plough blade into a spearhead: PLOUGHS → SPEARHEADS", draw: forge },
  {
    b: 134,
    w: 15,
    kind: "terrain",
    note: "3D Guangxi: columns converge on Jintian at the foot of Thistle Mountain",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 110.2, lat: 22.6, dist: 900, pitch: 62 },
      { at: 1, lon: 110.05, lat: 23.0, dist: 520, pitch: 56 },
    ],
    date: "late 1850",
    layers: [
      ...JINTIAN_FEEDERS.map((f, i) => ({ route: [f, PL.jintian] as [number, number][], color: "#f7bd2f", at: 0.08 + i * 0.06, dur: 0.3 })),
      { pulse: PL.jintian, color: "#dc3b33", at: 0.45 },
      { city: PL.jintian, text: "JINTIAN", capital: true, at: 0.5 },
    ],
  },
  { b: 135, kind: "draw", note: "A Qing column marches up the valley road; God Worshippers burst from the slopes with spears; the column breaks and runs, the 清 banner falls", draw: ambush },
  { b: 137, kind: "draw", note: "Jintian, 11 January 1851: a valley packed with 20,000 men, women and children cheering under 金田 and 天父 banners", draw: rally },
  { b: 138, kind: "draw", note: "Hong on a wooden platform between 太平 天國 banners proclaims the kingdom, then appears in crown and dragon robe: TIANWANG 天王", draw: proclaim, sfx: [[0.75, "card"]] },
  { b: 140, kind: "draw", note: "Diagram of the queue (shaved forehead + long braid) — then three Jintian men untie their braids and bind loose hair in red cloths", draw: queue },
  { b: 141, kind: "draw", note: "An official hammers up the Qing law 大清律: NO QUEUE = HIGH TREASON, INSTANT DEATH; a Qing soldier jeers at long-haired rebels: 長毛 CHANGMAO", draw: longHairs },
  { b: 143, kind: "draw", note: "The bridge between two cliffs burns behind them; the families march forward: NO WAY BACK", draw: bridge },
  { b: 145, kind: "card", note: "20,000 peasants with bamboo pikes, farm blades and old matchlocks vs an empire of 400 million", title: "THE ODDS IN 1851", host: "r", mood: "surprised", body: { vs: [{ h: "TAIPING", lines: ["20,000 mountain peasants", "bamboo pikes, farm blades", "antiquated matchlocks"], c: P.gold }, { h: "QING EMPIRE", lines: ["400 million subjects", "a 200-year dynasty"], c: P.royal }] } },
  { b: 146, kind: "draw", note: "'ERASED BEFORE AUTUMN' — a month counter flips to 26 — then Taiping banners and soldiers on Nanjing's wall: NANJING · MARCH 1853", draw: nanjing },
];
