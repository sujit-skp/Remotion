// Part 16 (37:30–40:00): b265 → b283 — archives burned and the 200,000+ estimate, the ultimate lie (the Asia Express lounge
// vs the dark compound), no miracle weapon, disease that could not be steered; chapter 8: Manchukuo insulated, the
// Neutrality Pact, a hollow army (veterans drained from 1943, conscripts and reservists in their place, ~1 million on paper,
// no artillery or ammunition), the intelligence miscalculation, Molotov's declaration, the border erupts: August Storm.
// Host in about 45%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { PL } from "../kit";
import { Chip, Fig, INK, Ministry, Narrator, Plane, Rails, Stage, Tag, lerp, osc, popIn, ramp, wf } from "../draw";
import { BORDER, MX, MY, ring } from "./p13";

const OFFICER = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const };
const PRIVATE = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "fieldcap" as const, hatColor: KHAKI, mood: "calm" as const };

/** a Japanese flag on a pole */
const JpFlag: React.FC<{ x: number; y: number; h?: number; sec?: number }> = ({ x, y, h = 260, sec = 0 }) => (
  <g stroke={INK} strokeWidth={4}>
    <line x1={x} y1={y} x2={x} y2={y - h} strokeWidth={6} />
    <path d={`M ${x} ${y - h} q 60 ${Math.sin(sec * 3) * 8} 120 0 l 0 80 q -60 ${Math.sin(sec * 3 + 1) * 8} -120 0 Z`} fill="#fbfaf6" />
    <circle cx={x + 60} cy={y - h + 40} r={22} fill="#d1262c" strokeWidth={0} />
  </g>
);

// ---------------------------------------------------------------- b265: August 1945 — the archives burned
const burning = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="AUGUST 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="ARCHIVES DESTROYED · EXACT TOTALS WILL NEVER BE KNOWN" o={ramp(c.abs, wf(265, "exact") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3238" />
      <rect x={-40} y={860} width={2000} height={300} fill="#2a2228" />
      {/* filing cabinets, drawers pulled out */}
      {[200, 420].map((x) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x} y={420} width={180} height={440} fill="#6a6a72" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 14} y={440 + i * 104} width={152} height={84} fill={i === 1 ? "#4a4a52" : "#7a7a82"} />)}
        </g>
      ))}
      {/* the burn barrel */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1040} y={700} width={220} height={180} rx={10} fill="#5a4a3a" />
        <line x1={1040} y1={750} x2={1260} y2={750} />
        <line x1={1040} y1={820} x2={1260} y2={820} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 120 + Math.sin(s * 7 + i * 1.7) * 30;
        return <path key={i} d={`M ${1060 + i * 40} 704 q ${10 + i * 2} ${-h * 0.6} 0 ${-h} q ${-20} ${h * 0.5} -10 ${h}`} fill={i % 2 ? "#f4a63a" : "#f0643a"} />;
      })}
      <circle cx={1150} cy={640} r={180} fill="url(#tpLamp)" />
      {[0, 1, 2].map((i) => { const t = (s * 0.5 + i / 3) % 1; return <rect key={i} x={1130 + Math.sin(t * 6 + i) * 60} y={600 - t * 360} width={26} height={18} fill="#2a2228" opacity={1 - t} transform={`rotate(${t * 200} ${1143} ${609 - t * 360})`} />; })}
      {/* soldiers carry files to the fire */}
      <Fig x={lerp(620, 900, (s * 0.25) % 1)} y={960} scale={0.72} {...PRIVATE} holdR="papers" rightArm={70} walk={s * 4} />
      <Fig x={1420} y={960} scale={0.72} {...PRIVATE} holdR="papers" rightArm={osc(s, 1.2, 60, 110)} facing={-1} lean={10} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b266–b267: the ultimate lie — the lounge and the compound
const ultimateLie = (c: Ctx) => {
  const s = c.sec;
  const same = ramp(c.abs, wf(267, "same") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="UNIT 731: THE ULTIMATE LIE OF MANCHUKUO" o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Tag x={760} y={1035} text="THE SAME EMPIRE · THE SAME RAILWAY" o={same} size={28} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      {/* left: the lounge car, bright, a reporter with his notebook */}
      <rect x={-40} y={-40} width={800} height={1160} fill="#7a4a3a" />
      <rect x={40} y={260} width={640} height={300} rx={30} fill="#bcd8ec" stroke={INK} strokeWidth={6} />
      <rect x={40} y={460} width={640} height={100} fill="#c8d8a0" />
      {Array.from({ length: 5 }, (_, i) => { const x = ((i * 180 - s * 200) % 800 + 800) % 800; return <ellipse key={i} cx={40 + x * 0.8} cy={470} rx={40} ry={46} fill="#5a8a4a" />; })}
      <rect x={40} y={260} width={640} height={300} rx={30} fill="none" stroke={INK} strokeWidth={6} />
      <rect x={-40} y={820} width={800} height={340} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}><rect x={160} y={740} width={200} height={100} rx={30} fill="#a8543a" /></g>
      <Fig x={260} y={830} scale={0.7} outfit="suit" coat="#e8e4d8" trim={P.crimson} hat="fedora" hatColor="#5a5048" hair="western" hairColor="#8a5a32" pose="sit" holdR="book" rightArm={osc(s, 1.4, 70, 95)} mood="happy" />
      <text x={360} y={940} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#fbfaf6">ASIA EXPRESS · FOR VISITORS</text>
      {/* the divider: a rail line running between them */}
      <rect x={756} y={-40} width={12} height={1160} fill={INK} />
      {/* right: the dark compound by the same line */}
      <rect x={768} y={-40} width={1200} height={1160} fill="url(#mkNight)" />
      <g fill="#2a2630" stroke={INK} strokeWidth={4}>
        <rect x={880} y={380} width={300} height={220} />
        <rect x={1240} y={340} width={240} height={260} />
        <rect x={1280} y={200} width={40} height={140} />
      </g>
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={910 + (i % 3) * 90} y={430 + Math.floor(i / 3) * 80} width={30} height={30} fill="#e8c86a" opacity={0.3 + 0.2 * Math.sin(s + i)} />)}
      <rect x={768} y={600} width={1200} height={120} fill="#4a4650" stroke={INK} strokeWidth={5} />
      <rect x={768} y={720} width={1200} height={440} fill="#3a3640" />
      <Rails y={800} x0={768} x1={1960} night />
      <text x={1300} y={672} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#e8e4d8">JUST OUTSIDE ITS NORTHERN TERMINUS</text>
    </Stage>
  );
};

// ---------------------------------------------------------------- b269: impossible to steer — it rebounded on Japanese troops
const rebound = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, c.from + 0.2, Math.max(1, wf(269, "rebounded") - c.from));
  // a path that leaves the camp, loops out and comes back
  const pts = Array.from({ length: 60 }, (_, i) => {
    const t = (i / 59) * k;
    const a = t * Math.PI * 1.6;
    return [760 + Math.sin(a) * 520 + t * 160, 640 - Math.sin(a * 0.5) * 320];
  });
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="PATHOGENS PROVED IMPOSSIBLE TO STEER" o={ramp(c.abs, c.from + 0.3)} size={30} />
      <Tag x={960} y={1035} text="IN AT LEAST ONE CAMPAIGN, THE DISEASE HIT JAPANESE TROOPS" o={ramp(c.abs, wf(269, "rebounded") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0c4" />
      <rect x={-40} y={780} width={2000} height={380} fill="#9a9a6a" stroke={INK} strokeWidth={4} />
      {/* the camp */}
      {[240, 460, 680].map((x) => <path key={x} d={`M ${x - 100} 800 L ${x} 680 L ${x + 100} 800 Z`} fill="#a8a070" stroke={INK} strokeWidth={5} />)}
      <JpFlag x={820} y={800} sec={s} />
      <path d={`M ${pts.map(([x, y]) => `${x.toFixed(0)} ${y.toFixed(0)}`).join(" L ")}`} fill="none" stroke={P.crimson} strokeWidth={12} strokeDasharray="26 16" strokeLinecap="round" />
      {k >= 1 && <circle cx={pts[59][0]} cy={pts[59][1]} r={22} fill={P.crimson} />}
      <Fig x={1300} y={960} scale={0.72} {...OFFICER} holdR="clipboard" rightArm={osc(s, 1.4, 90, 110)} facing={-1} mood={k >= 1 ? "surprised" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b270: the first week of August 1945 — time ran out
const timeRanOut = (c: Ctx) => {
  const s = c.sec;
  const page = Math.min(6, Math.floor(s * 2.2));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="TIME RAN OUT" o={ramp(c.abs, wf(270, "time") - 0.3)} size={36} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <g stroke={INK} strokeWidth={6}>
        <rect x={460} y={160} width={600} height={680} rx={14} fill="#fbfaf6" />
        <rect x={460} y={160} width={600} height={150} rx={14} fill={P.crimson} />
      </g>
      <text x={760} y={260} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={60} fill="#fbfaf6">AUGUST 1945</text>
      <text x={760} y={640} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={280} fill={INK}>{1 + page}</text>
      {/* the wall clock */}
      <g transform="translate(1340 300)" stroke={INK} strokeWidth={6}>
        <circle r={120} fill="#fbfaf6" />
        <line x1={0} y1={0} x2={Math.sin(s * 4) * 90} y2={-Math.cos(s * 4) * 90} strokeWidth={6} />
        <line x1={0} y1={0} x2={Math.sin(s * 0.4) * 60} y2={-Math.cos(s * 0.4) * 60} strokeWidth={10} />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b271–b272: insulated — the 1941 Neutrality Pact
const quiet = (c: Ctx) => {
  const s = c.sec;
  const pact = ramp(c.abs, wf(272, "Protected") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1941–1945 · THE PACIFIC WAR" o={ramp(c.abs, c.from + 0.6)} />
      <Tag x={960} y={1035} text={pact > 0.5 ? "MANCHURIA SAT QUIET" : "FAR FROM THE FIRESTORMS"} o={ramp(c.abs, wf(271, "insulated") - 0.3)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      {/* a distant red glow on the far horizon */}
      <ellipse cx={1700} cy={700} rx={520} ry={90} fill="#e8643a" opacity={0.28 + 0.08 * Math.sin(s * 2)} />
      <Ministry x={700} y={700} s={0.66} />
      <rect x={-40} y={700} width={2000} height={460} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(200, 600, (s * 0.06) % 1)} y={940} scale={0.66} outfit="qipao" coat="#2f7f7a" trim="#f2c41f" hair="bob" rightArm={20} walk={s * 4} mood="happy" />
      <Fig x={1200} y={960} scale={0.68} outfit="suit" coat="#3a3a40" trim={P.crimson} hat="fedora" hatColor="#2a2a30" hair="parted" holdR="newspaper" rightArm={80} facing={-1} mood="calm" />
      {/* the pact */}
      <g opacity={pact} transform={`translate(1460 300) rotate(3) scale(${0.85 + 0.15 * pact})`}>
        <rect x={-260} y={-150} width={520} height={300} rx={8} fill="#fbf6e6" stroke={INK} strokeWidth={6} />
        <text x={0} y={-70} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>SOVIET–JAPANESE</text>
        <text x={0} y={-20} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>NEUTRALITY PACT</text>
        <text x={0} y={40} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson}>1941</text>
        <path d="M -150 100 q 30 -20 60 0 t 60 0" stroke="#2a2a6a" strokeWidth={4} fill="none" />
        <path d="M 40 100 q 30 -20 60 0 t 60 0" stroke="#2a2a6a" strokeWidth={4} fill="none" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b274: from 1943 — the best units shipped out
const drained = (c: Ctx) => {
  const s = c.sec;
  const go = Math.min(1, s / 9);
  const signs: [string, string][] = [["BURMA", "Burma"], ["THE PHILIPPINES", "Philippines"], ["OKINAWA", "Okinawa"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="FROM 1943" o={ramp(c.abs, wf(274, "1943") - 0.3)} />
      <Tag x={960} y={1035} text="VETERAN DIVISIONS · ELITE PILOTS · MODERN TANKS — SHIPPED OUT" o={ramp(c.abs, wf(274, "veteran") - 0.3)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d0d4" />
      <rect x={-40} y={700} width={2000} height={460} fill="#a8946a" stroke={INK} strokeWidth={4} />
      {/* planes fly off, a flatcar train carries tanks away */}
      {[0, 1, 2].map((i) => <Plane key={i} x={lerp(300 + i * 160, 2300 + i * 160, go)} y={180 + i * 70} s={0.4} facing={1} mark="jp" sec={s} gear={false} />)}
      <Rails y={760} />
      <g transform={`translate(${lerp(0, 1400, go)} 0)`}>
        {[0, 1, 2].map((i) => (
          <g key={i} stroke={INK} strokeWidth={4}>
            <rect x={-200 + i * 260} y={700} width={240} height={40} fill="#5a4a3a" />
            <rect x={-170 + i * 260} y={630} width={170} height={70} rx={10} fill="#6a7a4a" />
            <rect x={-120 + i * 260} y={600} width={80} height={34} fill="#6a7a4a" />
            <line x1={-40 + i * 260} y1={616} x2={40 + i * 260} y2={606} strokeWidth={8} />
          </g>
        ))}
      </g>
      {/* the signpost */}
      <line x1={1600} y1={980} x2={1600} y2={720} stroke={INK} strokeWidth={10} />
      {signs.map(([t, w], i) => (
        <g key={t} opacity={ramp(c.abs, wf(274, w) - 0.3, 0.4)} transform={`translate(1600 ${760 + i * 70})`} stroke={INK} strokeWidth={4}>
          <path d={`M -10 -26 L ${t.length * 20 + 20} -26 L ${t.length * 20 + 50} 0 L ${t.length * 20 + 20} 26 L -10 26 Z`} fill="#fbfaf6" />
          <text x={10} y={10} fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK} stroke="none">{t}</text>
        </g>
      ))}
      {[0, 1, 2].map((i) => <Fig key={i} x={lerp(500 + i * 150, 1100 + i * 150, go)} y={960 + (i % 2) * 14} scale={0.62} {...PRIVATE} holdR="rifle" rightArm={20} walk={go < 1 ? s * 4 + i : undefined} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b275: their replacements
const replacements = (c: Ctx) => {
  const s = c.sec;
  const who: [string, string, Record<string, unknown>, number][] = [
    ["TEENAGED CONSCRIPTS", "teenaged", { ...PRIVATE, scale: 0.56 }, 400],
    ["MIDDLE-AGED RESERVISTS", "middle-aged", { ...PRIVATE, beard: "moustache", glasses: true, scale: 0.7 }, 960],
    ["MANCHUKUO AUXILIARIES", "Manchukuo", { ...PRIVATE, coat: "#6a7a8a", hatColor: "#6a7a8a", scale: 0.68 }, 1520],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text="SWEPT UP TO REPLACE THEM" o={ramp(c.abs, c.from + 0.3)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c0a8" />
      <rect x={-40} y={800} width={2000} height={360} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      {who.map(([t, w, l, x], i) => {
        const k = ramp(c.abs, wf(275, w) - 0.4, 0.5);
        return (
          <g key={t} opacity={k}>
            <Fig x={x - 90} y={940} {...(l as object)} holdR="rifle" rightArm={osc(s, 1.6, 10, 40, i)} mood={i === 0 ? "worried" : "calm"} />
            <Fig x={x + 90} y={950} {...(l as object)} holdR="none" rightArm={osc(s, 2, 20, 60, i + 1)} facing={-1} mood="worried" />
            <rect x={x - 220} y={990} width={440} height={50} rx={8} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text x={x} y={1025} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{t}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b277: the reality — no artillery, no anti-tank weapons, no ammunition
const hollow = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["ARTILLERY", "artillery"], ["ANTI-TANK WEAPONS", "anti-tank"], ["AMMUNITION", "ammunition"]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="A FEW LIGHT, OUTDATED TANKS · AN AREA THE SIZE OF WESTERN EUROPE" o={ramp(c.abs, wf(277, "few") - 0.3)} size={24} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d4dc" />
      <rect x={-40} y={640} width={2000} height={520} fill="#b8a878" stroke={INK} strokeWidth={4} />
      {/* the checklist */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={160} y={120} width={620} height={420} rx={10} fill="#fbfaf6" />
      </g>
      <text x={470} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>DIVISION SUPPLY</text>
      {items.map(([t, w], i) => {
        const k = popIn(c.abs, wf(277, w) - 0.2);
        return (
          <g key={t}>
            <text x={210} y={280 + i * 90} fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK} opacity={k > 0 ? 1 : 0.3}>{t}</text>
            {k > 0 && <g transform={`translate(700 ${268 + i * 90}) scale(${k})`} stroke={P.crimson} strokeWidth={10} strokeLinecap="round"><line x1={-22} y1={-22} x2={22} y2={22} /><line x1={22} y1={-22} x2={-22} y2={22} /></g>}
          </g>
        );
      })}
      {/* one small old tank, far across the plain */}
      <g transform={`translate(${lerp(1000, 1160, (Math.sin(s * 0.3) + 1) / 2)} 720) scale(0.7)`} stroke={INK} strokeWidth={5}>
        <rect x={-110} y={-50} width={220} height={60} rx={10} fill="#7a7a4a" />
        <rect x={-50} y={-90} width={90} height={44} fill="#7a7a4a" />
        <line x1={40} y1={-70} x2={120} y2={-76} strokeWidth={8} />
        {[-80, -40, 0, 40, 80].map((x) => <circle key={x} cx={x} cy={14} r={14} fill="#4a4a3a" />)}
      </g>
      <g stroke={INK} strokeWidth={4}><rect x={420} y={860} width={160} height={90} fill="#8a6a3a" /><text x={500} y={915} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">EMPTY</text></g>
      <Fig x={720} y={980} scale={0.66} {...PRIVATE} holdR="none" rightArm={osc(s, 2, 20, 50)} lean={18} nod={14} facing={-1} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b278–b280: counting trains on the Trans-Siberian — "not before autumn" — they were wrong
const miscalc = (c: Ctx) => {
  const s = c.sec;
  const wrong = c.abs >= wf(280, "wrong") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="JAPANESE INTELLIGENCE MISCALCULATED" o={ramp(c.abs, wf(278, "intelligence") - 0.3)} size={30} />
      <Tag x={960} y={1035} text={wrong ? "THEY WERE WRONG" : "'THE RED ARMY CAN'T BE READY BEFORE AUTUMN'"} o={ramp(c.abs, wf(279, "Monitoring") - 0.3)} size={wrong ? 36 : 28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b0a0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#6a5a4a" stroke={INK} strokeWidth={5} />
      {/* wall map with the Trans-Siberian line and trains crawling along it */}
      <rect x={260} y={220} width={1400} height={420} rx={10} fill="#e8dcc0" stroke={INK} strokeWidth={6} />
      <text x={960} y={280} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>TRANS-SIBERIAN RAILWAY · TRAFFIC COUNT</text>
      <path d="M 320 420 Q 700 340 1000 440 T 1600 470" fill="none" stroke={INK} strokeWidth={8} strokeDasharray="20 10" />
      {[0, 1, 2, 3].map((i) => { const t = ((s * 0.08 + i * 0.25) % 1); return <rect key={i} x={320 + t * 1260 - 20} y={420 + Math.sin(t * 3.2) * 30 - 14} width={40} height={28} rx={6} fill={P.crimson} stroke={INK} strokeWidth={3} />; })}
      {/* calendar circled at autumn */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1500} y={660} width={220} height={200} rx={8} fill="#fbfaf6" />
        <rect x={1500} y={660} width={220} height={50} rx={8} fill={P.crimson} />
      </g>
      <text x={1610} y={790} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>AUTUMN?</text>
      <ellipse cx={1610} cy={778} rx={100} ry={44} fill="none" stroke={P.crimson} strokeWidth={6} opacity={ramp(c.abs, wf(279, "autumn") - 0.3)} />
      <Fig x={520} y={980} scale={0.78} {...OFFICER} holdR="clipboard" rightArm={osc(s, 1.2, 80, 100)} mood={wrong ? "surprised" : "smug"} />
      <Fig x={900} y={980} scale={0.76} {...OFFICER} beard="moustache" holdR="none" rightArm={osc(s, 1.6, 120, 140)} mood={wrong ? "surprised" : "calm"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b281: Moscow, 8 August 1945 — Molotov reads the declaration
const declaration = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="MOSCOW · 8 AUGUST 1945" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="TWO DAYS AFTER HIROSHIMA" o={ramp(c.abs, wf(281, "two") - 0.3)} size={30} />
      <Tag x={960} y={1035} text={c.abs >= wf(281, "declaration") - 0.4 ? "A FORMAL DECLARATION OF WAR" : "FOREIGN MINISTER VYACHESLAV MOLOTOV"} o={ramp(c.abs, wf(281, "Molotov") - 0.3)} size={30} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#8a3a32" />
      {[260, 1660].map((x) => <rect key={x} x={x - 60} y={-40} width={120} height={900} fill="#6a2a24" stroke={INK} strokeWidth={5} />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={620} y={700} width={680} height={40} rx={6} fill="#4a2c16" />
        <rect x={640} y={740} width={24} height={150} fill="#3a2010" />
        <rect x={1256} y={740} width={24} height={150} fill="#3a2010" />
      </g>
      <Fig x={760} y={980} scale={0.86} outfit="suit" coat="#4a4a52" trim="#7a2a2a" hair="parted" hairColor="#3a3a3a" glasses beard="moustache" beardColor="#3a3a3a" holdR="papers" rightArm={osc(s, 2.4, 90, 105)} facing={1} mood="stern" />
      <Fig x={1180} y={980} scale={0.84} outfit="suit" coat="#24222a" trim="#5a5a64" hair="parted" glasses rightArm={20} leftArm={20} facing={-1} nod={osc(s, 3, 0, 10)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b282–b283: just after midnight, 9 August — the border erupts
const stormMap = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(282, "sky") - 0.4, 6);
  const fronts: [number, number, number, number][] = [
    [116.2, 47.0, 121.5, 45.0], // from Mongolia, west
    [120.6, 52.5, 123.6, 48.2], // from the north-west corner
    [128.0, 50.6, 127.0, 46.6], // across the Amur
    [134.0, 47.0, 129.6, 45.6], // from the east
    [131.6, 43.6, 128.4, 43.8], // from the Maritime province
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[760, 540]} over={<>
      <Chip text="9 AUGUST 1945" o={ramp(c.abs, wf(282, "midnight") - 0.3)} />
      <Tag x={760} y={1035} text={c.abs >= wf(283, "August") - 0.3 ? "OPERATION AUGUST STORM" : c.abs >= wf(282, "thousands") - 0.3 ? "THOUSANDS OF MILES OF BORDER" : "JUST AFTER MIDNIGHT"} o={ramp(c.abs, wf(282, "midnight") - 0.3)} size={30} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#1d2230" />
      <polygon points={ring} fill="#3a4250" stroke="#e8e4d8" strokeWidth={5} strokeLinejoin="round" />
      <text x={MX(124.5)} y={MY(46.8)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#e8e4d8" opacity={0.6}>MANCHUKUO</text>
      <polyline points={BORDER.map(([lo, la]) => `${MX(lo)},${MY(la)}`).join(" ")} fill="none" stroke={P.crimson} strokeWidth={10} strokeLinejoin="round" />
      {[["XINJING", PL.xinjing], ["HARBIN", PL.harbin], ["MUKDEN", PL.mukden]].map(([t, p]) => {
        const [lo, la] = p as [number, number];
        return <g key={t as string}><circle cx={MX(lo)} cy={MY(la)} r={10} fill="#e8e4d8" /><text x={MX(lo) - 18} y={MY(la) + 8} textAnchor="end" fontFamily={TITLE} fontWeight={900} fontSize={26} fill="#e8e4d8">{t as string}</text></g>;
      })}
      {fronts.map(([lo0, la0, lo1, la1], i) => {
        const f = Math.min(1, Math.max(0, k * 1.3 - i * 0.06));
        const x0 = MX(lo0), y0 = MY(la0), x1 = lerp(x0, MX(lo1), f), y1 = lerp(y0, MY(la1), f);
        const a = Math.atan2(y1 - y0, x1 - x0);
        return f > 0 ? (
          <g key={i}>
            <line x1={x0} y1={y0} x2={x1} y2={y1} stroke={P.crimson} strokeWidth={22} strokeLinecap="round" />
            <path d={`M ${x1 + Math.cos(a) * 34} ${y1 + Math.sin(a) * 34} L ${x1 + Math.cos(a + 2.4) * 34} ${y1 + Math.sin(a + 2.4) * 34} L ${x1 + Math.cos(a - 2.4) * 34} ${y1 + Math.sin(a - 2.4) * 34} Z`} fill={P.crimson} />
          </g>
        ) : null;
      })}
      {/* flashes along the border */}
      {BORDER.map(([lo, la], i) => {
        const f = ramp(c.abs, wf(282, "exploded") - 0.4 + i * 0.08, 0.3);
        const r = 18 + 10 * Math.sin(s * 9 + i);
        return f > 0 ? <circle key={i} cx={MX(lo)} cy={MY(la)} r={r} fill="#ffd84a" opacity={0.85 * f} /> : null;
      })}
      <text x={MX(132.4)} y={MY(51.4)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={P.crimson}>USSR</text>
      <text x={MX(114.2)} y={MY(44.0)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#e8e4d8" opacity={0.7}>MONGOLIA</text>
    </Stage>
  );
};

export const p16: Shot[] = [
  { b: 265, kind: "draw", note: "August 1945: soldiers carry files from open cabinets to a burning barrel; ARCHIVES DESTROYED · EXACT TOTALS WILL NEVER BE KNOWN", draw: burning },
  { b: 265, at: wf(265, "some") - 0.3, kind: "card", note: "Host card: some scholarly estimates put deaths from Japanese biological warfare across China at 200,000 or more", title: "BIOLOGICAL WARFARE ACROSS CHINA", host: "r", mood: "grumpy", body: { num: "200,000+", caption: "deaths", note: "some scholarly estimates" } },
  { b: 266, kind: "draw", note: "Split: a reporter reads in the bright Asia Express lounge; across a dark line the compound's lit windows at night by the same rails; THE ULTIMATE LIE · THE SAME EMPIRE, THE SAME RAILWAY; host explains", draw: ultimateLie },
  { b: 268, kind: "close", note: "Host: for all its cruelty, Ishii's programme never delivered the miracle weapon", heading: "NO MIRACLE WEAPON", mood: "grumpy" },
  { b: 269, kind: "draw", note: "A dashed red path leaves a Japanese army camp, loops out and curls back onto it; an officer looks up, surprised; IMPOSSIBLE TO STEER", draw: rebound },
  { b: 270, kind: "draw", note: "A wall calendar AUGUST 1945 flips through its first days while a clock spins; TIME RAN OUT; host explains", draw: timeRanOut },
  { b: 271, kind: "draw", note: "Chapter 8: a calm Xinjing street, a red glow far on the horizon; the SOVIET–JAPANESE NEUTRALITY PACT · 1941 appears; MANCHURIA SAT QUIET", draw: quiet },
  { b: 273, kind: "close", note: "Host: beneath the surface the Kwantung Army had become a hollow shell", heading: "A HOLLOW SHELL", mood: "grumpy" },
  { b: 274, kind: "draw", note: "From 1943: planes fly off, a flatcar train hauls tanks away, soldiers march to it; a signpost BURMA · THE PHILIPPINES · OKINAWA", draw: drained },
  { b: 275, kind: "draw", note: "Pairs of replacements appear in turn: TEENAGED CONSCRIPTS, MIDDLE-AGED RESERVISTS, MANCHUKUO AUXILIARIES", draw: replacements },
  { b: 276, kind: "card", note: "Host card: on paper the Kwantung Army and its auxiliaries still fielded close to a million men", title: "ON PAPER", host: "r", mood: "smug", body: { num: "~1,000,000", caption: "men — the Kwantung Army and its auxiliaries" } },
  { b: 277, kind: "draw", note: "A supply checklist crosses out ARTILLERY, ANTI-TANK WEAPONS, AMMUNITION; one small old tank far across the plain; a soldier slumps by an EMPTY crate; host explains", draw: hollow, sfx: [[0.2, "pin"], [0.38, "pin"], [0.56, "pin"]] },
  { b: 278, kind: "draw", note: "Two intelligence officers by a wall map of the Trans-Siberian with trains crawling along it; a calendar AUTUMN? gets circled; THEY WERE WRONG", draw: miscalc },
  { b: 281, kind: "draw", note: "Moscow, 8 August 1945: Molotov reads a paper across a desk to the worried Japanese ambassador; TWO DAYS AFTER HIROSHIMA · A FORMAL DECLARATION OF WAR", draw: declaration },
  { b: 282, kind: "draw", note: "Night map of Manchukuo: flashes run along the whole border and red arrows push in from Mongolia, the north, the Amur, the east and the Maritime province; OPERATION AUGUST STORM; host explains", draw: stormMap },
];
