// Part 17 (40:00–42:30): chapter 5 — Shanghai's merchants hire Frederick Townsend Ward, Qingpu, the Songjiang corps,
// the Ever-Victorious Army, Ward's death at Cixi, Burgevine, Charles Gordon and his cane, Li Hongzhang's Huai Army
// (beats 309–321). Every figure acts.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import {
  Banner, CJK, Candle, Chip, CityWall, Clouds, Coin, Fig, INK, Panel, Ship, Stage, Tag, lerp, look, osc, popIn, ramp, wf,
} from "../draw";

const WARD = look("ward");
const GORDON = look("gordon");
const LIHZ = look("lihz");
const EVA = (i: number) => ({ ...look("eva"), coat: i % 2 ? "#2e5a44" : "#386a50" });
const TP = (i: number) => ({ ...look("tpSoldier"), coat: i % 3 === 2 ? "#e8a82a" : "#f3b82c" });
const MERCH = (i: number) => ({ ...look("zeng"), hat: "skullcap" as const, outfit: "gown" as const, coat: ["#7a3a5a", "#3a6a7a", "#7a6a2a"][i % 3], beard: i ? ("goatee" as const) : ("none" as const) });
const SAILOR = (i: number) => ({ ...look("stevens"), coat: ["#2a3a5a", "#5a3a2a", "#3a4a3a"][i % 3], hair: "western" as const, hairColor: ["#c08a40", "#3a2a20", "#8a5a32"][i % 3], beard: i % 2 ? ("full" as const) : ("none" as const) });
const BURGEVINE = { ...look("ward"), coat: "#3a2a3a", hairColor: "#8a5a32", beard: "moustache" as const, beardColor: "#8a5a32" };
const HUAI = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#4a2f63" : "#5a3a73" });

// ---------------------------------------------------------------- b309–310: Shanghai merchants hire Frederick Townsend Ward
const hireWard = (c: Ctx) => {
  const s = c.sec;
  const enter = ramp(c.abs, wf(310, "Frederick") - 1.5, 1.5);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Chip text="SHANGHAI · JUNE 1860" o={ramp(c.abs, wf(310, "June"))} />
      <Tag x={1300} y={1030} text="FREDERICK TOWNSEND WARD · 28 · SALEM, MASSACHUSETTS" o={ramp(c.abs, wf(310, "Frederick"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#d8c8a8" />
      <rect x={-20} y={860} width={1960} height={220} fill="#8a6a48" stroke={INK} strokeWidth={5} />
      <rect x={680} y={760} width={260} height={100} fill="#6b4a2a" stroke={INK} strokeWidth={5} />
      {Array.from({ length: Math.min(10, Math.floor(s * 1.4)) }, (_, i) => <Coin key={i} x={730 + (i % 5) * 40} y={750 - Math.floor(i / 5) * 14} r={16} />)}
      {[0, 1, 2].map((i) => <Fig key={i} x={160 + i * 215} y={1000} scale={0.95} {...MERCH(i)} rightArm={osc(s + i * 0.5, 1.2, 60, 100)} lean={10} mood={i === 1 ? "worried" : "calm"} />)}
      <Fig x={lerp(2050, 1300, enter)} y={1000} scale={1.1} facing={-1} {...WARD} walk={enter < 1 ? s * 6 : undefined} rightArm={enter >= 1 ? osc(s, 2, 120, 150) : 30} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b311: several lifetimes in 28 years
const lifetimes = (c: Ctx) => {
  const s = c.sec;
  const at = [Math.min(wf(311, "clipper-ship"), c.from + 0.2), wf(311, "filibuster"), wf(311, "officer")];
  const labels = ["CLIPPER-SHIP MATE", "FILIBUSTER IN MEXICO", "FRENCH ARMY, CRIMEA (BY SOME ACCOUNTS)"];
  const sky = ["#9fd2f0", "#f0c888", "#d8dce4"];
  return (
    <Stage c={c} z0={1} z1={1.02} vig={false}>
      <rect width={1920} height={1080} fill={P.parch} />
      {labels.map((t, i) => {
        const k = popIn(c.abs, at[i]);
        const x = 90 + i * 600;
        return k > 0 ? (
          <g key={t} transform={`translate(${x + 270} 520) scale(${k}) translate(${-(x + 270)} -520)`}>
            <Panel x={x} y={200} w={540} h={600} fill={sky[i]} clip={`wl${i}`}>
              {i === 0 && <g><rect x={x} y={640} width={540} height={160} fill="#3f7fb0" /><line x1={x + 380} y1={640} x2={x + 380} y2={240} stroke="#6b3f1e" strokeWidth={12} /><path d={`M ${x + 390} 260 L ${x + 500} 320 L ${x + 390} 400 Z`} fill="#f4efe2" stroke={INK} strokeWidth={4} /></g>}
              {i === 1 && <g><rect x={x} y={660} width={540} height={140} fill="#d8a860" />{[x + 420, x + 470].map((cx) => <path key={cx} d={`M ${cx} 660 L ${cx} 540 M ${cx} 600 L ${cx - 20} 580 M ${cx} 580 L ${cx + 20} 560`} stroke="#3f8a3a" strokeWidth={10} strokeLinecap="round" />)}</g>}
              {i === 2 && <g><rect x={x} y={660} width={540} height={140} fill="#f4f6f8" />{Array.from({ length: 12 }, (_, j) => <circle key={j} cx={x + ((j * 97 + s * 40) % 540)} cy={220 + ((j * 61 + s * 90) % 440)} r={4} fill="#fff" />)}</g>}
              <Fig x={x + 220} y={i === 0 ? 660 : 700} scale={0.95} {...WARD} {...(i === 2 ? { coat: "#2a3a6a", hat: "forage" as const, hatColor: "#c8323a" } : {})} holdR={i === 0 ? "none" : "sword"} rightArm={i === 0 ? osc(s, 0.8, 130, 160) : osc(s, 1, 60, 130)} leftArm={i === 0 ? osc(s, 0.8, 160, 130) : 30} mood={i === 2 ? "stern" : "smug"} />
            </Panel>
            <text x={x + 270} y={860} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={i === 2 ? 24 : 32} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b312: the drunken mob at Qingpu — the shot through the jaw
const qingpu = (c: Ctx) => {
  const s = c.sec;
  const hit = ramp(c.abs, wf(312, "bullet"), 0.4);
  const rout = ramp(c.abs, wf(312, "disaster"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Chip text="QINGPU · 1860" o={ramp(c.abs, wf(312, "Qingpu"))} />
      <Tag x={500} y={150} text="A DRUNKEN MOB OF SAILORS AND DESERTERS" o={ramp(c.abs, wf(312, "drunken"))} size={24} />
      <Tag x={1400} y={1030} text="SHOT THROUGH THE JAW — BY MOST ACCOUNTS" o={ramp(c.abs, wf(312, "jaw"))} size={24} />
    </>}>
      <rect width={1920} height={1080} fill="#b8c8d0" />
      <CityWall top={360} foot={840} />
      <Banner x={1500} y={360} h={300} text="太" wave={s * 2} s={0.6} />
      {[0, 1, 2].map((i) => <Fig key={i} x={600 + i * 380} y={360} scale={0.45} {...TP(i)} holdR="musket" rightArm={90} leftArm={95} mood="angry" />)}
      <rect x={-20} y={840} width={1960} height={240} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <Fig key={i} x={lerp(400 + i * 160, 100 + i * 120, rout)} y={990 + (i % 2) * 30} scale={0.85} facing={rout > 0.3 ? -1 : 1} {...SAILOR(i)} holdR={i % 2 ? "musket" : "none"} rightArm={osc(s + i, 1.4, 60, 140)} lean={osc(s + i, 1.8, -12, 12)} walk={s * (rout > 0 ? 9 : 3) + i} mood={rout > 0 ? "surprised" : "happy"} />
      ))}
      <Fig x={1100} y={990} scale={1.05} {...WARD} holdR={hit > 0 ? "none" : "cane"} rightArm={hit > 0 ? 160 : 120} leftArm={hit > 0 ? 150 : 30} lean={hit * -10} mood={hit > 0 ? "surprised" : "stern"} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b314: the Songjiang corps — uniforms, Enfields, guns, drill, silver
const songjiang = (c: Ctx) => {
  const s = c.sec;
  const items: [string, string][] = [["LOCAL CHINESE RECRUITS", "local"], ["WESTERN-STYLE UNIFORMS", "dressed"], ["BRITISH ENFIELD RIFLES", "Enfield"], ["MOBILE ARTILLERY", "artillery"], ["PAID RELIABLY IN SILVER", "silver"]];
  const gun = ramp(c.abs, wf(314, "artillery"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<Chip text="SONGJIANG · 1860–1861" o={ramp(c.abs, wf(314, "Songjiang"))} />}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <rect x={-20} y={720} width={1960} height={360} fill="#9ab070" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={900 + i * 160} y={960} scale={0.85} {...EVA(i)} holdR="musket" rightArm={osc(s, 2, 20, 90)} leftArm={osc(s, 2, 20, 95)} walk={osc(s, 4, 0, 1) > 0.5 ? s * 5 + i : undefined} mood="stern" />)}
      <Fig x={640} y={980} scale={1.0} {...WARD} holdR="cane" rightArm={osc(s, 1, 100, 140)} mood="stern" />
      <g opacity={gun} transform="translate(1600 900)" stroke={INK} strokeWidth={5}>
        <rect x={-110} y={-60} width={200} height={40} rx={18} fill="#3a3a40" />
        <circle cx={-40} cy={0} r={46} fill="#8a5a2b" />
        <circle cx={-40} cy={0} r={10} fill={INK} />
      </g>
      {items.map(([t, w], i) => <Tag key={t} x={320} y={160 + i * 90} text={t} o={ramp(c.abs, wf(314, w))} size={24} />)}
      {ramp(c.abs, wf(314, "silver")) > 0 && [0, 1, 2].map((i) => <Coin key={i} x={1000 + i * 160} y={lerp(700, 760, ((s * 0.7 + i * 0.3) % 1))} r={16} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b315–316: a scalpel — small corps vs formations ten times its size
const scalpel = (c: Ctx) => {
  const s = c.sec;
  const rout = ramp(c.abs, wf(316, "smashed"), 1.6);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<>
      <Tag x={500} y={150} text="IT WORKED LIKE A SCALPEL" o={ramp(c.abs, wf(315, "scalpel"))} />
      <Tag x={1400} y={1030} text="3,000–5,000 MEN vs FORMATIONS 10× THEIR SIZE · EARLY 1862" o={ramp(c.abs, wf(316, "ten"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#c8d0b8" />
      <rect x={-20} y={700} width={1960} height={380} fill="#9ab070" stroke={INK} strokeWidth={5} />
      {/* a tight green line fires; a huge yellow mass breaks and runs */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Fig x={260 + i * 120} y={960} scale={0.8} {...EVA(i)} holdR="musket" rightArm={90} leftArm={95} lean={6} mood="stern" />
          {osc(s + i * 0.25, 1, 0, 1) > 0.85 && <circle cx={360 + i * 120} cy={840} r={26} fill="#ddd" />}
        </g>
      ))}
      {Array.from({ length: 4 }, (_, r) => Array.from({ length: 8 }, (_, i) => {
        const x = lerp(900 + i * 120 + (r % 2) * 60, 1300 + i * 150, rout);
        return <Fig key={`${r}${i}`} x={x} y={760 + r * 70} scale={0.35 + r * 0.06} facing={rout > 0.2 ? 1 : -1} {...TP(i + r)} holdR={rout > 0.2 ? "none" : "spear"} rightArm={rout > 0.2 ? 150 : 25} walk={rout > 0 ? s * 9 + i : undefined} mood={rout > 0 ? "surprised" : "angry"} />;
      }))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b317: the Ever-Victorious Army 常勝軍
const everVictorious = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(317, "Ever-Victorious"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 520]} over={<Tag x={960} y={1030} text="常勝軍 · THE EVER-VICTORIOUS ARMY" o={ramp(c.abs, wf(317, "Changsheng"))} />}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <rect x={-20} y={760} width={1960} height={320} fill="#9ab070" stroke={INK} strokeWidth={5} />
      <g opacity={k}>
        <line x1={960} y1={760} x2={960} y2={200} stroke="#6b3f1e" strokeWidth={12} />
        <path d={`M 960 210 L ${1260 + 10 * Math.sin(s * 3)} 230 L 1250 470 L 960 450 Z`} fill="#2e5a44" stroke={INK} strokeWidth={6} />
        <text x={1105} y={370} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={80} fill={P.gold}>常勝</text>
      </g>
      <Fig x={640} y={990} scale={1.05} {...LIHZ} hat="official" rightArm={lerp(40, 110, k)} mood="happy" />
      <Fig x={1280} y={990} scale={1.05} facing={-1} {...WARD} holdR="cane" rightArm={osc(s, 1.6, 120, 160)} mood="smug" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1500 + i * 140} y={1010} scale={0.8} facing={-1} {...EVA(i)} holdR="musket" rightArm={osc(s + i, 0.7, 120, 165)} mood="happy" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b318–319: Ward falls at Cixi, September 1862
const wardFalls = (c: Ctx) => {
  const s = c.sec;
  const hit = ramp(c.abs, wf(319, "musket"), 0.6);
  const shrine = ramp(c.abs, wf(319, "honored"), 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Chip text="CIXI (A TOWN IN ZHEJIANG) · SEPTEMBER 1862" o={ramp(c.abs, wf(319, "Cixi"))} />
      <Tag x={500} y={150} text="NO ARMOR — ALWAYS AT THE FRONT" o={ramp(c.abs, wf(319, "armor")) * (1 - shrine)} />
      <Tag x={960} y={1030} text="DIED AT 30 · MEMORIAL SHRINES BY IMPERIAL DECREE" o={shrine} size={26} />
    </>}>
      <g opacity={1 - shrine}>
        <rect width={1920} height={1080} fill="#c8c0a8" />
        <rect x={-20} y={720} width={1960} height={360} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
        {[1300, 1600].map((x, i) => <circle key={x} cx={x} cy={640} r={140} fill="#aaa" opacity={0.5 + 0.1 * Math.sin(s + i)} />)}
        <g opacity={1 - hit}>
          <Fig x={800} y={990} scale={1.05} {...WARD} holdR="cane" rightArm={150} walk={s * 7} lean={12} mood="stern" />
        </g>
        {hit > 0 && <circle cx={800} cy={820} r={80 + 160 * hit} fill="#b0b0b0" opacity={0.75 * (1 - ramp(c.abs, wf(319, "musket") + 1.0, 1.5))} />}
        {[0, 1].map((i) => <Fig key={i} x={lerp(420 + i * 140, 560 + i * 440, hit)} y={1000} scale={0.85} facing={i ? -1 : 1} {...EVA(i)} holdR={hit > 0 ? "none" : "musket"} pose={hit >= 1 ? "kneel" : "stand"} lean={hit >= 1 ? 24 : 0} rightArm={hit > 0 ? 90 : 20} walk={hit < 1 ? s * 7 + i : undefined} mood={hit > 0 ? "worried" : "stern"} />)}
      </g>
      <g opacity={shrine}>
        <rect width={1920} height={1080} fill="#e8d8b0" />
        <rect x={760} y={220} width={400} height={520} rx={12} fill="#6b3f1e" stroke={INK} strokeWidth={6} />
        <rect x={810} y={270} width={300} height={360} fill="#fbf3dc" stroke={INK} strokeWidth={4} />
        <text x={960} y={700} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={P.gold}>F. T. WARD</text>
        <Fig x={960} y={620} scale={0.7} {...WARD} rightArm={30} mood="calm" />
        <Candle x={720} y={820} sec={s} /><Candle x={1200} y={820} sec={s + 1} />
        <rect x={-20} y={820} width={1960} height={260} fill="#8a6a48" stroke={INK} strokeWidth={5} />
        <Fig x={560} y={1000} scale={0.9} {...MERCH(0)} pose="kneel" lean={osc(s, 2.4, 10, 34)} rightArm={osc(s, 2.4, 80, 110)} mood="calm" />
        <Fig x={1380} y={1000} scale={0.9} facing={-1} {...EVA(1)} rightArm={osc(s, 3, 120, 140)} nod={10} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b320: Burgevine defects; Charles George Gordon takes command
const gordonCmd = (c: Ctx) => {
  const s = c.sec;
  const def = ramp(c.abs, wf(320, "defected"), 1.2);
  const gord = ramp(c.abs, wf(320, "Charles") - 1.4, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="HENRY BURGEVINE — LATER DEFECTED TO THE TAIPING" o={ramp(c.abs, wf(320, "Burgevine"))} size={22} />
      <Chip text="MARCH 1863" o={ramp(c.abs, wf(320, "March"))} />
      <Tag x={1400} y={1030} text="CHARLES GEORGE GORDON · 30 · ROYAL ENGINEERS" o={ramp(c.abs, wf(320, "Charles"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#c8d0b8" />
      <rect x={-20} y={760} width={1960} height={320} fill="#9ab070" stroke={INK} strokeWidth={5} />
      <Banner x={200} y={980} h={500} text="太" wave={s * 2} s={0.8} />
      <Fig x={lerp(800, 320, def)} y={990} scale={1.05} facing={-1} {...BURGEVINE} hat={def > 0.6 ? "redwrap" : "none"} walk={def > 0 && def < 1 ? s * 6 : undefined} rightArm={osc(s, 1.2, 60, 120)} lean={osc(s, 2, -8, 8)} mood="sly" />
      <Fig x={lerp(2050, 1200, gord)} y={990} scale={1.1} facing={-1} {...GORDON} walk={gord > 0 && gord < 1 ? s * 6 : undefined} rightArm={osc(s, 2, 30, 50)} mood="calm" />
      {[0, 1].map((i) => <Fig key={i} x={1500 + i * 170} y={1010} scale={0.85} facing={-1} {...EVA(i)} holdR="musket" rightArm={lerp(20, 110, gord)} mood="stern" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b321a: only a rattan cane — the "magic wand"
const wand = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(321, "magic"), 0.5);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[900, 500]} over={<>
      <Tag x={500} y={150} text="NO PISTOL · NO SWORD · ONLY A RATTAN CANE" o={ramp(c.abs, wf(321, "neither"))} size={24} />
      <Tag x={1400} y={150} text="“THE MAGIC WAND”" o={k} size={36} />
    </>}>
      <rect width={1920} height={1080} fill="#c8c0a8" />
      <rect x={-20} y={760} width={1960} height={320} fill="#9a8a6a" stroke={INK} strokeWidth={5} />
      {[1400, 1700].map((x, i) => <circle key={x} cx={x} cy={600} r={160} fill="#aaa" opacity={0.5 + 0.1 * Math.sin(s + i)} />)}
      <Fig x={800 + Math.min(s, 10) * 24} y={990} scale={1.25} {...GORDON} rightArm={osc(s, 1.2, 100, 150)} walk={s < 10 ? s * 4 : undefined} mood="calm" />
      {k > 0 && <circle cx={950} cy={540} r={60 + 10 * Math.sin(s * 6)} fill="url(#tpGlow)" opacity={k} />}
      {[0, 1, 2].map((i) => <Fig key={i} x={220 + i * 150 + Math.min(s, 10) * 24} y={1000} scale={0.85} {...EVA(i)} holdR="musket" rightArm={i === 1 ? lerp(20, 120, k) : 20} walk={s < 10 ? s * 4 + i : undefined} mood={i === 1 ? "happy" : "stern"} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b321b: with Li Hongzhang's Huai Army — a precision siege machine
const deltaMachine = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 560]} over={<>
      <Tag x={500} y={150} text="LI HONGZHANG · ZENG'S PROTÉGÉ · THE HUAI ARMY" o={ramp(c.abs, wf(321, "Li"))} size={24} />
      <Tag x={1400} y={1030} text="THE CANAL-WEBBED DELTA — A PRECISION SIEGE MACHINE" o={ramp(c.abs, wf(321, "precision"))} size={22} />
    </>}>
      <rect width={1920} height={1080} fill="#9ab070" />
      {/* canals criss-cross the delta; gunboats work along them */}
      {[260, 560, 860].map((y, i) => <path key={y} d={`M -20 ${y} Q 960 ${y + (i % 2 ? 80 : -60)} 1940 ${y + 30}`} stroke="#4f8fbd" strokeWidth={60} fill="none" />)}
      {[400, 1000, 1500].map((x) => <path key={x} d={`M ${x} -20 Q ${x + 60} 540 ${x - 40} 1100`} stroke="#4f8fbd" strokeWidth={40} fill="none" />)}
      {[0, 1, 2].map((i) => <Ship key={i} x={((i * 700 + s * 60) % 2200) - 150} y={[290, 880, 300][i]} sec={s + i} s={0.4} flag="#2e5a44" />)}
      <Fig x={720} y={990} scale={1.1} {...LIHZ} holdR="scroll" rightArm={osc(s, 2, 80, 110)} mood="sly" />
      <Fig x={1060} y={990} scale={1.1} facing={-1} {...GORDON} rightArm={osc(s, 1.6, 90, 120)} mood="calm" />
      {[0, 1, 2].map((i) => <Fig key={i} x={1400 + i * 150 - Math.min(s, 8) * 8} y={1000} scale={0.8} facing={-1} {...HUAI(i)} holdR="musket" rightArm={25} walk={s < 8 ? s * 5 + i : undefined} mood="stern" />)}
    </Stage>
  );
};

export const p17: Shot[] = [
  { b: 309, kind: "draw", note: "Shanghai, June 1860: Chinese merchants pile silver into a chest; Frederick Townsend Ward strides in and tips his hand: 28 · SALEM, MASSACHUSETTS", draw: hireWard },
  { b: 311, kind: "draw", note: "Three panels of Ward's past: CLIPPER-SHIP MATE (hauling rope at sea) / FILIBUSTER IN MEXICO (desert, sword) / FRENCH ARMY, CRIMEA (by some accounts; snow)", draw: lifetimes, sfx: [[0.35, "card"], [0.5, "card"], [0.72, "card"]] },
  { b: 312, kind: "draw", note: "Qingpu 1860: Ward leads a staggering mob of foreign sailors at a Taiping-held wall; they break and run; Ward clutches his jaw: SHOT THROUGH THE JAW — BY MOST ACCOUNTS", draw: qingpu },
  { b: 313, kind: "close", note: "Host: then Ward made a breakthrough that changed Chinese military history", heading: "THE BREAKTHROUGH", mood: "surprised" },
  { b: 314, kind: "draw", note: "Songjiang drill field: Chinese recruits in green Western uniforms drill with Enfields under Ward's cane; a field gun rolls up; pay in silver: the list pops up word by word", draw: songjiang },
  { b: 315, kind: "draw", note: "A tight green firing line breaks a yellow mass ten times its size, which turns and runs: 3,000–5,000 vs 10× · EARLY 1862", draw: scalpel },
  { b: 317, kind: "draw", note: "A Qing official raises the green 常勝 banner; Ward and his men cheer: 常勝軍 THE EVER-VICTORIOUS ARMY", draw: everVictorious, sfx: [[0.55, "card"]] },
  { b: 318, kind: "draw", note: "Cixi, Zhejiang, September 1862: Ward charges unarmored with his cane and vanishes in gun smoke; his men rush in and kneel — then his memorial shrine with candles: DIED AT 30", draw: wardFalls },
  { b: 320, kind: "draw", note: "Henry Burgevine walks off toward a Taiping banner, putting on a red headcloth; Charles George Gordon marches in; the men salute: MARCH 1863", draw: gordonCmd },
  { b: 321, kind: "draw", note: "Gordon walks into the smoke armed only with a rattan cane; a soldier points at it: 'THE MAGIC WAND'", draw: wand },
  { b: 321, w: 19, kind: "draw", note: "A canal-webbed delta with gunboats; Li Hongzhang and Gordon plan; purple-coated Huai Army soldiers march: A PRECISION SIEGE MACHINE", draw: deltaMachine },
];
