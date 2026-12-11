// Part 14 (32:30–35:00): b233 → b249 — border villages facing Siberia, the five-million dream collapses (war, the draft),
// ~1–1.5 million Japanese civilians vs ~270,000 farm settlers, the men drafted out, villages of women, children and
// grandparents, the perimeter about to break; then the wall south of Harbin and chapter 7: the puppet state as a black box,
// Ishii Shirō, the 1925 Geneva Protocol read backward. Nothing graphic: walls, files, numbers. Host in about 45%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { Chip, Fig, INK, Ministry, Narrator, Rails, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const SETTLER = { ...look("settlerMan") };
const SETTLER_W = { ...look("settlerWoman") };
const ISHII = { ...look("ishii") };
const KANGDE = { ...look("puyiKangde"), holdR: "none" as const };
const OFFICER = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const };
const RECRUIT = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "fieldcap" as const, hatColor: KHAKI, mood: "calm" as const };
const GRANDPA = { outfit: "peasant" as const, coat: "#6a5a4a", trim: "#3a2a1c", hair: "parted" as const, hairColor: "#d8d0c0", beard: "moustache" as const, beardColor: "#d8d0c0", mood: "calm" as const };
const GRANDMA = { outfit: "jacketW" as const, coat: "#7a6a8a", trim: "#e8c890", hair: "bun" as const, hairColor: "#d8d0c0", mood: "calm" as const };
const CHILD = (c: string, girl = false) => ({ outfit: girl ? ("jacketW" as const) : ("peasant" as const), coat: c, trim: "#3a2a1c", hair: girl ? ("bob" as const) : ("parted" as const), mood: "happy" as const, scale: 0.46 });

/** a Japanese farmhouse with a thatched roof */
const Farmhouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-110} y={-130} width={220} height={130} fill="#c8a878" />
    <path d="M -160 -120 L 0 -250 L 160 -120 Z" fill="#9a7a42" />
    <rect x={-30} y={-80} width={60} height={80} fill="#5a3a22" />
  </g>
);

/** a high wall topped with an electrified fence (sparks) */
const FenceWall: React.FC<{ y: number; sec: number; night?: boolean }> = ({ y, sec, night = true }) => (
  <g>
    <rect x={-40} y={y - 260} width={2000} height={260} fill={night ? "#4a4650" : "#a8a098"} stroke={INK} strokeWidth={6} />
    {Array.from({ length: 21 }, (_, i) => <rect key={i} x={i * 96 - 10} y={y - 260} width={6} height={260} fill="#000" opacity={0.15} />)}
    {Array.from({ length: 21 }, (_, i) => <line key={`p${i}`} x1={i * 96} y1={y - 260} x2={i * 96} y2={y - 400} stroke="#2a2a30" strokeWidth={8} />)}
    {[0, 1, 2, 3].map((r) => <line key={`w${r}`} x1={-40} y1={y - 290 - r * 32} x2={1960} y2={y - 290 - r * 32} stroke="#8a8a96" strokeWidth={3} />)}
    {Array.from({ length: 6 }, (_, i) => {
      const x = ((i * 337 + Math.floor(sec * 3) * 211) % 1900) + 20;
      return <path key={`z${i}`} d={`M ${x} ${y - 300} l 14 -18 l -10 0 l 14 -20`} stroke="#ffe46a" strokeWidth={4} fill="none" opacity={0.9} />;
    })}
  </g>
);

// ---------------------------------------------------------------- b233: villages on rail spurs and river crossings, facing Siberia
const facingSiberia = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={1035} text="ON RAIL SPURS AND RIVER CROSSINGS · FACING SIBERIA" o={ramp(c.abs, wf(233, "rail") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8e4" />
      <rect x={-40} y={560} width={2000} height={600} fill="#a8946a" stroke={INK} strokeWidth={4} />
      {/* the river and its bridge, the far (Soviet) bank */}
      <path d="M 1300 560 Q 1420 760 1380 1120 L 1640 1120 Q 1660 760 1520 560 Z" fill="#4a8ac0" stroke={INK} strokeWidth={4} />
      <rect x={1240} y={700} width={460} height={34} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      <g opacity={ramp(c.abs, wf(233, "Siberia") - 0.4)}>
        <path d="M 1560 330 L 1820 330 L 1820 300 L 1900 360 L 1820 420 L 1820 390 L 1560 390 Z" fill={P.crimson} stroke={INK} strokeWidth={5} />
        <text x={1700} y={300} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={P.crimson}>SIBERIA</text>
      </g>
      <Rails y={760} x0={-40} x1={1240} />
      <Farmhouse x={260} y={660} s={0.7} />
      <Farmhouse x={560} y={650} s={0.6} />
      {/* settlers load sacks onto a cart by the spur */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={760} y={820} width={220} height={70} fill="#9a7a4a" />
        <circle cx={790} cy={900} r={26} fill="#5a3a22" /><circle cx={950} cy={900} r={26} fill="#5a3a22" />
        {[0, 1, 2].map((i) => <ellipse key={i} cx={800 + i * 70} cy={808} rx={36} ry={22} fill="#e8d8b0" />)}
      </g>
      <Fig x={680} y={980} scale={0.7} {...SETTLER} holdR="none" rightArm={osc(s, 1.6, 90, 150)} leftArm={osc(s, 1.6, 90, 150)} lean={osc(s, 1.6, 0, 16)} />
      <Fig x={1080} y={990} scale={0.66} {...SETTLER_W} holdR="hoe" rightArm={osc(s, 1.3, 30, 100)} lean={osc(s, 1.3, 4, 18)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b235: the war and the draft devour Japan's young men
const draft = (c: Ctx) => {
  const s = c.sec;
  const pac = c.abs >= wf(235, "Pacific") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text={pac ? "1937 CHINA · 1941 THE PACIFIC" : "1937 · WAR IN CHINA"} o={ramp(c.abs, wf(235, "China") - 0.3)} />
      <Tag x={760} y={1035} text="FACTORIES AND THE DRAFT TOOK THE YOUNG MEN" o={ramp(c.abs, wf(235, "factories") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      {/* a factory with smokestacks on the left; a troop train on the right */}
      <g stroke={INK} strokeWidth={5}>
        <path d="M -40 640 L -40 380 L 120 460 L 120 380 L 280 460 L 280 380 L 440 460 L 440 640 Z" fill="#8a6a5a" />
        <rect x={60} y={200} width={50} height={200} fill="#7a4a3a" />
        <rect x={300} y={240} width={50} height={160} fill="#7a4a3a" />
      </g>
      {[85, 325].map((x, i) => [0, 1].map((j) => { const k = (s * 0.35 + j / 2 + i * 0.3) % 1; return <circle key={`${x}${j}`} cx={x + k * 100} cy={180 - k * 140} r={26 + k * 40} fill="#8a8a90" opacity={0.6 * (1 - k)} />; }))}
      <SteamTrain x={1300} y={640} s={0.62} coaches={2} sec={s} smoke />
      <Rails y={640} x0={520} x1={1960} />
      <rect x={-40} y={660} width={2000} height={500} fill="#9a8a72" stroke={INK} strokeWidth={5} />
      {/* young men in field caps march to the train */}
      {[0, 1, 2, 3, 4].map((i) => <Fig key={i} x={lerp(200 + i * 190, 520 + i * 190, Math.min(1, s / 6))} y={900 + (i % 2) * 16} scale={0.6} {...RECRUIT} holdR="rifle" rightArm={20} walk={s < 6 ? s * 4 + i : undefined} />)}
      {/* a worker at the factory gate */}
      <Fig x={140} y={940} scale={0.6} outfit="peasant" coat="#4a5a6a" trim="#3a2a1c" hair="parted" holdR="hammer" rightArm={osc(s, 0.9, 40, 150)} lean={osc(s, 0.9, 0, 12)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b236 (a): Japanese civilians in Manchukuo's cities
const civilians = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="BY 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="JAPANESE CIVILIANS IN MANCHUKUO: ROUGHLY 1–1.5 MILLION" o={ramp(c.abs, wf(236, "reached") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Ministry x={1360} y={720} s={0.62} />
      {/* a shopfront */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={160} y={420} width={520} height={300} fill="#d8b878" />
        <rect x={140} y={400} width={560} height={50} fill={P.crimson} />
        <rect x={220} y={520} width={180} height={200} fill="#8ac0e0" />
        <rect x={460} y={540} width={140} height={180} fill="#5a3a22" />
      </g>
      <text x={420} y={438} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#fbfaf6">GENERAL STORE</text>
      <rect x={-40} y={720} width={2000} height={440} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(1700, 1300, Math.min(1, s / 8))} y={960} scale={0.68} outfit="uniform" coat="#2a3550" trim={P.gold} hat="peaked" hatColor="#2a3550" hatBand={P.gold} hair="parted" holdR="lantern" rightArm={30} facing={-1} walk={s < 8 ? s * 4 : undefined} />
      <Fig x={lerp(760, 1060, Math.min(1, s / 8))} y={970} scale={0.7} outfit="suit" coat="#3a3a40" trim={P.crimson} hat="fedora" hatColor="#2a2a30" hair="parted" holdR="suitcase" rightArm={10} walk={s < 8 ? s * 4 + 1 : undefined} />
      <Fig x={560} y={980} scale={0.68} outfit="peasant" coat="#5a7a6a" trim="#3a2a1c" hair="parted" holdR="papers" rightArm={osc(s, 1.6, 70, 100)} facing={-1} mood="happy" />
      <Fig x={300} y={990} scale={0.66} outfit="qipao" coat="#7a5aa0" trim="#f2c41f" hair="bob" rightArm={30} leftArm={20} facing={1} mood="happy" />
      <Fig x={380} y={1000} {...CHILD("#d8604a", true)} rightArm={150} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b237–b238: the border villages stripped of their men
const strippedBare = (c: Ctx) => {
  const s = c.sec;
  const go = Math.min(1, Math.max(0, (c.abs - wf(238, "drafted") + 0.5) / 6));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="THE BORDER VILLAGES · STRIPPED BARE" o={ramp(c.abs, wf(237, "stripped") - 0.3)} size={30} />
      <Tag x={960} y={1035} text="NEARLY EVERY ABLE-BODIED MAN DRAFTED" o={ramp(c.abs, wf(238, "drafted") - 0.4)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0d4" />
      <rect x={-40} y={600} width={2000} height={560} fill="#a8946a" stroke={INK} strokeWidth={4} />
      <Farmhouse x={240} y={700} s={0.7} />
      <Farmhouse x={560} y={690} s={0.6} />
      {/* an officer reads names; the men march away with him */}
      <Fig x={lerp(1380, 2150, go)} y={960} scale={0.76} {...OFFICER} holdR="clipboard" rightArm={go > 0 ? 30 : osc(s, 1.4, 80, 100)} facing={go > 0 ? 1 : -1} walk={go > 0 && go < 1 ? s * 4 : undefined} />
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(760 + i * 180, 1560 + i * 180, go)} y={940 + (i % 2) * 16} scale={0.64} {...SETTLER} hat="fieldcap" hatColor={KHAKI} holdR="rifle" rightArm={20} facing={1} walk={go > 0 && go < 1 ? s * 4 + i : undefined} mood="worried" />)}
      <Fig x={420} y={990} scale={0.66} {...SETTLER_W} rightArm={osc(s, 1.2, 120, 150)} leftArm={20} mood="worried" look={1} />
      <Fig x={300} y={1000} {...CHILD("#4f6a8a")} rightArm={140} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b239: summer 1945 — women, children, grandparents
const leftBehind = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="SUMMER 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={1035} text="WOMEN · YOUNG CHILDREN · GRANDPARENTS" o={ramp(c.abs, wf(239, "women") - 0.3)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#bcd8ec" />
      <rect x={-40} y={600} width={2000} height={560} fill="#9ab060" stroke={INK} strokeWidth={4} />
      <Farmhouse x={260} y={700} s={0.7} />
      <Farmhouse x={1260} y={690} s={0.6} />
      {/* chores without the men */}
      <Fig x={520} y={940} scale={0.68} {...SETTLER_W} holdR="hammer" rightArm={osc(s, 0.9, 40, 150)} lean={osc(s, 0.9, 0, 14)} />
      <g stroke={INK} strokeWidth={4}><rect x={600} y={900} width={80} height={40} fill="#9a7a4a" /></g>
      <Fig x={lerp(700, 880, (s * 0.15) % 1)} y={980} {...CHILD("#d8604a", true)} holdR="wateringcan" rightArm={30} walk={s * 4} />
      <Fig x={1120} y={970} scale={0.62} {...GRANDPA} holdR="cane" rightArm={30} lean={10} mood="worried" />
      <Fig x={260} y={1000} scale={0.62} {...GRANDMA} holdR="hoe" rightArm={osc(s, 1.4, 30, 90)} lean={osc(s, 1.4, 4, 14)} />
      <Fig x={1000} y={1010} {...CHILD("#4f6a8a")} rightArm={osc(s, 1.8, 100, 150)} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b240–b241: "the future of Asia" — and a perimeter about to break
const perimeter = (c: Ctx) => {
  const s = c.sec;
  const crack = ramp(c.abs, wf(241, "perimeter") - 0.4, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text={crack > 0 ? "THE PERIMETER WAS CLOSE TO BREAKING" : "THEY WERE BUILDING 'THE FUTURE OF ASIA'"} o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      {/* the poster on the village wall */}
      <g transform={`rotate(${Math.sin(s * 2) * 1.5} 760 260)`} stroke={INK} strokeWidth={6}>
        <rect x={420} y={240} width={680} height={460} fill="#f2c41f" />
        <circle cx={760} cy={420} r={110} fill="#e8643a" strokeWidth={0} />
        <rect x={440} y={570} width={640} height={110} fill="#1f3a6a" />
      </g>
      <text x={760} y={640} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#fbfaf6">THE FUTURE OF ASIA</text>
      {/* the crack running across the wall */}
      <path d="M -40 180 L 200 140 L 260 200 L 480 120 L 560 170 L 780 100 L 860 160 L 1100 80 L 1200 140 L 1500 70 L 1980 110" fill="none" stroke={INK} strokeWidth={8} strokeDasharray="2000" strokeDashoffset={2000 * (1 - crack)} />
      <Fig x={1240} y={990} scale={0.66} {...SETTLER_W} holdR="none" rightArm={osc(s, 2, 110, 130)} facing={-1} look={-1} mood={crack > 0.5 ? "worried" : "happy"} />
      <Fig x={1360} y={1000} {...CHILD("#4f6a8a")} rightArm={150} facing={-1} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b242: just south of Harbin — a high wall, an electrified fence
const harbinWall = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[960, 500]} over={<>
      <Chip text="JUST SOUTH OF HARBIN" o={ramp(c.abs, wf(242, "Harbin") - 0.4)} />
      <Tag x={960} y={1035} text="A HIGH WALL · AN ELECTRIFIED FENCE" o={ramp(c.abs, wf(242, "high") - 0.3)} size={30} />
      {c.abs >= wf(242, "never") - 0.6 && <Tag x={960} y={160} text="NEVER MEANT TO BE SEEN" o={ramp(c.abs, wf(242, "never") - 0.6)} size={32} />}
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      {/* the dark blocks beyond the wall */}
      <g fill="#2a2630" stroke={INK} strokeWidth={4}>
        <rect x={300} y={260} width={420} height={260} />
        <rect x={820} y={220} width={340} height={300} />
        <rect x={1260} y={280} width={420} height={240} />
        <rect x={1000} y={100} width={50} height={160} />
      </g>
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={340 + (i % 5) * 70} y={300 + Math.floor(i / 5) * 90} width={30} height={30} fill="#e8c86a" opacity={0.25 + 0.25 * Math.sin(s + i)} />)}
      <FenceWall y={860} sec={s} />
      <rect x={-40} y={860} width={2000} height={300} fill="#3a3640" stroke={INK} strokeWidth={4} />
      {/* a searchlight sweeps; a sentry patrols */}
      <path d={`M 1700 420 L ${960 + Math.sin(s * 0.8) * 700} 1100 L ${1160 + Math.sin(s * 0.8) * 700} 1100 Z`} fill="#fff6c8" opacity={0.18} />
      <Fig x={lerp(300, 1300, (Math.sin(s * 0.4) + 1) / 2)} y={1010} scale={0.62} outfit="uniform" coat={KHAKI} trim={P.crimson} hat="fieldcap" hatColor={KHAKI} holdR="rifle" rightArm={20} facing={Math.cos(s * 0.4) >= 0 ? 1 : -1} walk={s * 4} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b243: what an unaccountable puppet state makes possible
const puppet = (c: Ctx) => {
  const s = c.sec;
  const sway = Math.sin(s * 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="WHAT AN UNACCOUNTABLE PUPPET STATE MAKES POSSIBLE" o={ramp(c.abs, wf(243, "unaccountable") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3040" />
      <path d="M 460 -40 L 260 1120 L 1260 1120 L 1060 -40 Z" fill="#fff3c4" opacity={0.12} />
      <rect x={-40} y={900} width={2000} height={260} fill="#2a2228" />
      {/* the khaki sleeve and the control bar */}
      <g transform={`rotate(${sway * 6} 760 150)`} stroke={INK} strokeWidth={6}>
        <rect x={700} y={-60} width={120} height={180} fill={KHAKI} />
        <rect x={600} y={130} width={320} height={30} rx={8} fill="#7a5a3a" />
        <circle cx={760} cy={145} r={44} fill="#fbfaf6" />
      </g>
      {[[620, 560], [900, 560], [700, 470], [820, 470]].map(([x, y], i) => <line key={i} x1={760 + (x - 760) * 0.55 + sway * 20} y1={150} x2={x + sway * 10} y2={y + (i % 2 ? osc(s, 1.4, -10, 10) : osc(s, 1.4, 10, -10))} stroke="#e8e4d8" strokeWidth={3} />)}
      <Fig x={760 + sway * 10} y={860} scale={0.86} {...KANGDE} rightArm={osc(s, 1.4, 60, 130)} leftArm={osc(s, 1.4, 130, 60)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b244: in Japan, a military programme still faced checks
const checks = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string, number][] = [["MINISTRIES", "ministries", 300], ["BUDGETS", "budgets", 680], ["LAWS", "legal", 1060], ["JOURNALISTS", "journalists", 1440]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Chip text="MEANWHILE IN JAPAN, EVEN IN WARTIME" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* the project file in the middle of the table */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={240} y={720} width={1440} height={40} rx={8} fill="#8a5a2b" />
        <rect x={860} y={640} width={200} height={80} fill="#e8d8a0" />
      </g>
      <text x={960} y={690} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>ARMY PROGRAMME</text>
      {items.map(([t, w, x], i) => {
        const k = popIn(c.abs, wf(244, w) - 0.2);
        return (
          <g key={t}>
            {k > 0 && <g transform={`translate(${x} 300) scale(${k})`}>
              <rect x={-150} y={-40} width={300} height={80} rx={12} fill={P.cream} stroke={INK} strokeWidth={5} />
              <text x={0} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK}>{t}</text>
            </g>}
            <Fig x={x} y={980} scale={0.7} outfit="suit" coat={["#3a3a40", "#4a4a52", "#2a2a30", "#5a5048"][i]} trim={["#5a5a64", P.gold, "#7a2a2a", "#2a55b8"][i]} hair="parted" glasses={i === 1} hat={i === 3 ? "fedora" : "none"} hatColor="#3a332c" holdR={["seal", "clipboard", "book", "newspaper"][i] as "seal"} rightArm={osc(s, 1.4 + i * 0.2, 70, 110, i)} facing={x < 960 ? 1 : -1} mood={k > 0 ? "stern" : "calm"} />
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b245: Manchukuo — an extralegal black box
const blackBox = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="AN EXTRALEGAL BLACK BOX" o={ramp(c.abs, wf(245, "extralegal") - 0.3)} size={34} />
      <Tag x={760} y={1035} text={c.abs >= wf(245, "ruled") - 0.3 ? "RULED ONLY BY THE KWANTUNG ARMY" : c.abs >= wf(245, "immune") - 0.3 ? "NO INTERNATIONAL INSPECTION" : "SOVEREIGN ON PAPER"} o={ramp(c.abs, wf(245, "sovereign") - 0.3)} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0b0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#8a7a62" stroke={INK} strokeWidth={5} />
      {/* the black box itself */}
      <g stroke={INK} strokeWidth={6}>
        <path d="M 520 340 L 640 260 L 1100 260 L 980 340 Z" fill="#3a3a42" />
        <path d="M 980 340 L 1100 260 L 1100 760 L 980 880 Z" fill="#26262c" />
        <rect x={520} y={340} width={460} height={540} fill="#1d1d22" />
        <rect x={700} y={640} width={100} height={240} fill="#2a2a30" />
        <circle cx={780} cy={760} r={12} fill={P.gold} />
      </g>
      <text x={750} y={460} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#e8e4d8">MANCHUKUO</text>
      {/* a paper "sovereign" seal stuck on the front */}
      <g opacity={ramp(c.abs, wf(245, "sovereign") - 0.3)} transform="rotate(-6 750 540)">
        <rect x={620} y={510} width={260} height={64} rx={6} fill="#fbfaf6" stroke={P.crimson} strokeWidth={4} />
        <text x={750} y={552} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.crimson}>SOVEREIGN</text>
      </g>
      {/* an inspector is turned away at the door by a sentry */}
      <Fig x={lerp(160, 300, Math.min(1, s / 3))} y={990} scale={0.7} outfit="suit" coat="#5a6a7a" trim={P.gold} hat="fedora" hatColor="#3a3a40" hair="western" holdR="clipboard" rightArm={osc(s, 2, 90, 110)} walk={s < 3 ? s * 4 : undefined} mood={s > 3 ? "surprised" : "calm"} />
      <Fig x={540} y={990} scale={0.74} outfit="uniform" coat={KHAKI} trim={P.crimson} hat="fieldcap" hatColor={KHAKI} holdR="rifle" rightArm={s > 3 ? 100 : 20} facing={-1} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b246: Ishii Shirō, army bacteriologist
const ishiiLab = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.05} z1={1} focus={[900, 600]} over={<>
      <Tag x={960} y={150} text="ISHII SHIRŌ · ARMY BACTERIOLOGIST" o={ramp(c.abs, wf(246, "Shirō") - 0.4)} size={32} />
      <Tag x={960} y={1035} text="CHARISMATIC · AMBITIOUS" o={ramp(c.abs, wf(246, "charismatic") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d4d8" />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a9096" stroke={INK} strokeWidth={5} />
      {/* bench, microscope, shelf of flasks */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={980} y={700} width={600} height={40} rx={6} fill="#e8e4d8" />
        <rect x={1000} y={740} width={24} height={140} fill="#6a6a72" />
        <rect x={1540} y={740} width={24} height={140} fill="#6a6a72" />
        <rect x={1120} y={640} width={90} height={60} fill="#2a2a30" />
        <rect x={1150} y={560} width={30} height={90} fill="#2a2a30" transform="rotate(-14 1165 600)" />
        <rect x={1040} y={300} width={520} height={20} fill="#7a5a3a" />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${1080 + i * 100} 300 l 0 -50 l -24 -50 l 64 0 l -24 50 l 0 50 Z`} fill={["#9ad0e8", "#c8e8a0", "#e8d0a0", "#9ad0e8", "#d8c8e8"][i]} strokeWidth={4} transform="translate(0 0)" />)}
      </g>
      <Fig x={880} y={980} scale={0.92} {...ISHII} holdR="clipboard" rightArm={osc(s, 1.6, 80, 105)} facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b248: Ishii reads the ban backward
const backward = (c: Ctx) => {
  const s = c.sec;
  const flip = ramp(c.abs, wf(248, "backward") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={760} y={1035} text="ISHII READ THE BAN BACKWARD" o={ramp(c.abs, c.from + 0.2)} size={32} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d4d8" />
      <rect x={-40} y={860} width={2000} height={300} fill="#8a9096" stroke={INK} strokeWidth={5} />
      <g transform={`translate(760 420) rotate(${180 * flip})`}>
        <rect x={-260} y={-200} width={520} height={400} rx={8} fill="#fbf6e6" stroke={INK} strokeWidth={6} />
        <text x={0} y={-120} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK}>GENEVA PROTOCOL</text>
        <text x={0} y={-76} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#6b5536">1925</text>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-200} y1={-20 + i * 40} x2={200 - (i % 2) * 60} y2={-20 + i * 40} stroke="#b8a888" strokeWidth={6} />)}
      </g>
      <Fig x={1160} y={990} scale={0.86} {...ISHII} holdR="none" rightArm={osc(s, 1.4, 120, 140)} facing={-1} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b249: "if they banned it, it must work" — cheap, scalable, decisive
const pitch = (c: Ctx) => {
  const s = c.sec;
  const words: [string, string][] = [["CHEAP", "cheap"], ["SCALABLE", "scalable"], ["DECISIVE", "decisive"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="HIS PITCH: IF THEY BANNED IT, IT MUST WORK" o={ramp(c.abs, wf(249, "argued") - 0.4)} size={30} />
      <Tag x={960} y={1035} text="VS HUGE CHINESE AND SOVIET ARMIES" o={ramp(c.abs, wf(249, "facing") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b0a0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={560} y={700} width={900} height={40} rx={8} fill="#5a3a22" />
        <rect x={590} y={740} width={26} height={150} fill="#3a2416" />
        <rect x={1404} y={740} width={26} height={150} fill="#3a2416" />
      </g>
      {words.map(([t, w], i) => {
        const k = popIn(c.abs, wf(249, w) - 0.2);
        return k > 0 ? (
          <g key={t} transform={`translate(${560 + i * 400} 430) scale(${k})`}>
            <rect x={-160} y={-46} width={320} height={92} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={P.crimson}>{t}</text>
          </g>
        ) : null;
      })}
      <Fig x={360} y={990} scale={0.84} {...ISHII} holdR="none" rightArm={osc(s, 1.2, 100, 150)} facing={1} />
      {[760, 1010, 1260].map((x, i) => <Fig key={x} x={x} y={900} scale={0.68} {...OFFICER} beard={i === 1 ? "moustache" : "none"} pose="sit" rightArm={osc(s, 2 + i * 0.3, 20, 40, i)} nod={osc(s, 2.2, 0, 10, i)} facing={-1} />)}
    </Stage>
  );
};

export const p14: Shot[] = [
  { b: 233, kind: "draw", note: "A settlement by a rail spur and a river bridge; settlers load sacks on a cart and hoe; an arrow points across the river: SIBERIA", draw: facingSiberia },
  { b: 234, kind: "close", note: "Host: the five-million dream collapsed under the weight of total war", heading: "THE FIVE-MILLION DREAM COLLAPSED", mood: "grumpy" },
  { b: 235, kind: "draw", note: "A smoking factory and a troop train; young men in field caps march to the train, a worker hammers at the gate; 1937 CHINA · 1941 THE PACIFIC; host explains", draw: draft },
  { b: 236, kind: "draw", note: "A city street in Manchukuo: a railwayman, an official with a suitcase, a shopkeeper, a mother and child by a general store; JAPANESE CIVILIANS: ROUGHLY 1–1.5 MILLION", draw: civilians },
  { b: 236, at: wf(236, "actual") - 0.3, kind: "card", note: "Host card: only about 270,000 farm settlers ever reached the frontier", title: "FARM SETTLERS ON THE FRONTIER", host: "r", mood: "smug", body: { num: "≈270,000", caption: "of the five million planned", note: "Japanese civilians in all of Manchukuo: roughly 1–1.5 million" } },
  { b: 237, kind: "draw", note: "A border village: an officer reads names off a clipboard and marches the men away with rifles; a mother and child watch; NEARLY EVERY ABLE-BODIED MAN DRAFTED", draw: strippedBare },
  { b: 239, kind: "draw", note: "Summer 1945: women chop wood, a girl waters plants, a grandmother hoes, a grandfather leans on a cane; host explains", draw: leftBehind },
  { b: 240, kind: "draw", note: "A THE FUTURE OF ASIA poster on the village wall while a crack runs across the wall; a mother and child look up; host explains", draw: perimeter },
  { b: 242, kind: "draw", note: "Night south of Harbin: dark blocks behind a high wall with a sparking electrified fence; a searchlight sweeps, a sentry patrols; NEVER MEANT TO BE SEEN", draw: harbinWall },
  { b: 243, kind: "draw", note: "Chapter 7: a khaki sleeve works a marionette bar; Puyi dangles on strings; WHAT AN UNACCOUNTABLE PUPPET STATE MAKES POSSIBLE; host explains", draw: puppet },
  { b: 244, kind: "draw", note: "In Japan: an ARMY PROGRAMME file on a table, ringed by an official with a seal, an accountant, a lawyer with a book and a journalist with a newspaper; MINISTRIES · BUDGETS · LAWS · JOURNALISTS pop up", draw: checks, sfx: [[0.2, "pin"], [0.4, "pin"], [0.6, "pin"], [0.8, "pin"]] },
  { b: 245, kind: "draw", note: "A black cube MANCHUKUO with a paper SOVEREIGN seal; an inspector with a clipboard is stopped at the door by a sentry; AN EXTRALEGAL BLACK BOX; host explains", draw: blackBox },
  { b: 246, kind: "draw", note: "Ishii Shirō in a lab coat with a clipboard by a bench with a microscope and a shelf of flasks; ISHII SHIRŌ · ARMY BACTERIOLOGIST", draw: ishiiLab },
  { b: 247, kind: "card", note: "Host card: the 1925 Geneva Protocol banned biological and chemical weapons in war", title: "1925 · THE GENEVA PROTOCOL", host: "r", mood: "happy", body: { quote: "Bans the use of chemical and biological weapons in war", who: "signed at Geneva, 1925" } },
  { b: 248, kind: "draw", note: "The GENEVA PROTOCOL sheet flips upside down as Ishii points at it, sly; ISHII READ THE BAN BACKWARD; host explains", draw: backward },
  { b: 249, at: wf(249, "argued") - 0.4, kind: "draw", note: "Ishii pitches to three seated generals: CHEAP · SCALABLE · DECISIVE pop up; VS HUGE CHINESE AND SOVIET ARMIES", draw: pitch, sfx: [[0.55, "pin"], [0.65, "pin"], [0.75, "pin"]] },
];
