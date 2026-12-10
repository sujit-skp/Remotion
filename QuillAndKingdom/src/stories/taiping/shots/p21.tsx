// Part 21 (50:00–51:29): the ending — the victor's irony, power passes to Han strongmen and regional armies, the century
// that grew out of 1864, and the pamphlet on a Canton street (beats 374–382). Ends with a slow fade to black.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { FILM_SECONDS } from "../kit";
import {
  Banner, CJK, Clouds, Coin, ExamGate, Fig, INK, Shophouse, Stage, Stamp, Tag, lerp, look, osc, ramp, wf,
} from "../draw";

const ZENG = look("zeng");
const LIHZ = look("lihz");
const HONG = { ...look("hongYoung"), holdR: "none" as const };
const EMP = { ...look("lihz"), outfit: "dragon" as const, coat: "#f4bb2c", hat: "official" as const, hatColor: "#c8323a", beard: "none" as const };
const XIANG = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#2f63b0" : "#3a70c0" });
const HUAI = (i: number) => ({ ...look("xiangSoldier"), coat: i % 2 ? "#4a2f63" : "#5a3a73" });

// ---------------------------------------------------------------- b375: the scholar who passed saved the dynasty from the man who failed
const passedFailed = (c: Ctx) => {
  const s = c.sec;
  const z = ramp(c.abs, wf(375, "Zeng"), 0.6);
  const h = ramp(c.abs, wf(375, "failed"), 0.4);
  return (
    <Stage c={c} z0={1} z1={1.03} vig={false} over={<>
      <Tag x={1440} y={1030} text="RESCUED THE QING DYNASTY…" o={ramp(c.abs, wf(375, "rescued"))} size={24} />
      <Tag x={480} y={1030} text="…FROM THE MAN WHO FAILED IT" o={h} size={24} />
    </>}>
      <rect width={960} height={1080} fill="#26408f" />
      <rect x={960} width={960} height={1080} fill="#c9a06a" />
      <rect x={952} y={0} width={16} height={1080} fill={INK} />
      <g opacity={0.35 + 0.65 * h}>
        <Fig x={480} y={980} scale={1.2} {...HONG} nod={14} rightArm={20} leftArm={20} mood="worried" />
        <Stamp x={480} y={300} text="FAILED" year="THE EXAMINATION" k={h} />
      </g>
      <g opacity={0.35 + 0.65 * z}>
        <Banner x={1700} y={980} h={560} text="清" wave={s * 2} dir={-1} />
        <Fig x={1360} y={980} scale={1.2} {...ZENG} rightArm={osc(s, 2, 110, 140)} mood="stern" />
        <Stamp x={1360} y={300} text="PASSED" year="THE EXAMINATION" k={z} color="#1f7a3a" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b376–377: saving the throne broke it — armies and taxes to Han strongmen
const brokenSeal = (c: Ctx) => {
  const k = ramp(c.abs, wf(377, "surrender"), 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 540]} over={<>
      <Tag x={960} y={110} text="SAVING THE THRONE BROKE THE SYSTEM BEYOND REPAIR" o={ramp(c.abs, wf(376, "broke"))} size={26} />
      <Tag x={420} y={1030} text="ZENG GUOFAN" o={ramp(c.abs, wf(377, "Zeng"))} />
      <Tag x={1500} y={1030} text="LI HONGZHANG" o={ramp(c.abs, wf(377, "Li"))} />
    </>}>
      <rect width={1920} height={1080} fill="#e8c070" />
      <rect x={-20} y={860} width={1960} height={220} fill="#a0603a" stroke={INK} strokeWidth={5} />
      <rect x={810} y={300} width={300} height={360} rx={20} fill={P.gold} stroke={INK} strokeWidth={6} />
      <Fig x={960} y={720} scale={0.9} {...EMP} pose="sit" rightArm={lerp(80, 20, k)} leftArm={lerp(80, 20, k)} nod={10 * k} mood="worried" />
      {/* ARMIES and TAXES fly from the throne to the two strongmen */}
      {[["ARMIES", 420], ["TAXES", 1500]].map(([t, x], i) => (
        <g key={String(t)} transform={`translate(${lerp(i ? 1060 : 860, Number(x), k)} ${lerp(240, 640, k) - Math.sin(k * Math.PI) * 120})`}>
          <rect x={-90} y={-36} width={180} height={64} rx={10} fill={i ? P.gold : "#2f63b0"} stroke={INK} strokeWidth={4} />
          <text x={0} y={10} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={i ? INK : P.cream}>{String(t)}</text>
        </g>
      ))}
      <Fig x={420} y={990} scale={1.1} {...ZENG} rightArm={lerp(30, 120, k)} mood="stern" />
      <Fig x={1500} y={990} scale={1.1} facing={-1} {...LIHZ} rightArm={lerp(30, 120, k)} mood="sly" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b378: regional armies, regional taxes, Western rifles
const regional = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 560]} over={<>
      <Tag x={520} y={150} text="LOYAL TO THEIR COMMANDERS · REGIONAL TAXES · WESTERN RIFLES" o={ramp(c.abs, wf(378, "loyal"))} size={22} />
      <Tag x={960} y={1030} text="BEIJING COULD NO LONGER GOVERN CHINA ALONE" o={ramp(c.abs, wf(378, "govern"))} />
    </>}>
      <rect width={1920} height={1080} fill="#c8d0b8" />
      <rect x={-20} y={760} width={1960} height={320} fill="#9ab070" stroke={INK} strokeWidth={5} />
      <Banner x={300} y={900} h={520} text="湘" wave={s * 2} />
      <Banner x={1620} y={900} h={520} text="淮" wave={s * 2 + 1} dir={-1} />
      {[0, 1, 2].map((i) => <Fig key={i} x={380 + i * 130} y={990} scale={0.8} {...XIANG(i)} holdR="musket" rightArm={osc(s + i * 0.2, 2, 20, 90)} mood="stern" />)}
      {[0, 1, 2].map((i) => <Fig key={`h${i}`} x={1540 - i * 130} y={990} scale={0.8} facing={-1} {...HUAI(i)} holdR="musket" rightArm={osc(s + i * 0.2, 2, 20, 90)} mood="stern" />)}
      <Fig x={960} y={900} scale={0.6} {...EMP} rightArm={osc(s, 2.4, 40, 90)} look={osc(s, 2.4, -1, 1)} mood="worried" />
      {[0, 1].map((i) => <Coin key={i} x={[700, 1220][i]} y={lerp(760, 820, osc(s + i, 2, 0, 1))} r={18} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b380–381: one failed candidate — one orthodox scholar — a hollow dynasty
const twoMen = (c: Ctx) => {
  const s = c.sec;
  const z = ramp(c.abs, wf(381, "scholar"), 0.6);
  const hollow = ramp(c.abs, wf(381, "hollow"), 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} vig={false} over={<>
      <Tag x={480} y={1030} text="NEVER WON HIS GOVERNMENT POST" o={ramp(c.abs, wf(380, "never"))} size={24} />
      <Tag x={1440} y={1030} text="SAVED A DYNASTY ALREADY HOLLOW" o={hollow} size={24} />
    </>}>
      <rect width={960} height={1080} fill="#26408f" />
      <ExamGate x={480} y={760} s={0.55} />
      <rect x={0} y={760} width={960} height={320} fill="#1c2c6a" />
      <Fig x={560 - Math.min(s, 10) * 24} y={980} scale={1.1} facing={-1} {...HONG} lean={8} nod={14} rightArm={osc(s, 3, 14, 30)} walk={s < 10 ? s * 3 : undefined} mood="worried" />
      <rect x={960} width={960} height={1080} fill="#c9a06a" />
      <rect x={952} y={0} width={16} height={1080} fill={INK} />
      <g opacity={0.35 + 0.65 * z}>
        <rect x={1290} y={300} width={300} height={360} rx={20} fill={P.gold} stroke={INK} strokeWidth={6} />
        <path d={`M 1440 300 L 1420 ${lerp(300, 420, hollow)} L 1460 ${lerp(300, 520, hollow)} L 1430 ${lerp(300, 660, hollow)}`} stroke={INK} strokeWidth={8} fill="none" />
        <Fig x={1200} y={980} scale={1.1} {...ZENG} rightArm={lerp(60, 110, z)} lean={-6} mood="stern" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b382: a thin pamphlet on a Canton street — 400 million lives
const pamphlet = (c: Ctx) => {
  const s = c.sec;
  const take = ramp(c.abs, wf(382, "handed"), 1.0);
  const zoom = ramp(c.abs, wf(382, "reshaped"), 1.6);
  const fade = ramp(c.abs, FILM_SECONDS - 2.4, 2.2);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[1180, 700]} over={<>
      <g opacity={zoom}>
        <rect width={1920} height={1080} fill="#1a1428" opacity={0.65} />
        <g transform={`translate(960 470) scale(${0.6 + 0.4 * zoom})`}>
          <rect x={-200} y={-260} width={400} height={500} rx={10} fill="#e8d29a" stroke={INK} strokeWidth={8} />
          {Array.from("勸世良言").map((ch, i) => <text key={i} x={0} y={-150 + i * 110} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={96} fill={P.crimsonDeep}>{ch}</text>)}
        </g>
        <text x={960} y={900} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={64} fill={P.goldLight} opacity={ramp(c.abs, wf(382, "four"), 0.6)}>400,000,000 PEOPLE</text>
      </g>
      <rect width={1920} height={1080} fill="#000" opacity={fade} />
    </>}>
      <rect width={1920} height={1080} fill="url(#tpSky)" />
      <Clouds sec={s} />
      <Shophouse x={-60} w={420} h={430} wall="#e9d3a6" sign="茶行" lantern={s * 1.7} />
      <Shophouse x={420} w={360} h={500} wall="#f2c98a" sign="書坊" lantern={s * 1.7 + 1} />
      <Shophouse x={1140} w={380} h={460} wall="#e8b990" sign="絲綢" lantern={s * 1.7 + 2} />
      <Shophouse x={1580} w={400} h={410} wall="#efdcb2" sign="藥" />
      <rect x={0} y={780} width={1920} height={300} fill="#c9a77a" stroke={INK} strokeWidth={5} />
      {/* the crowded street again: Liang Fa holds out the booklets, young Hong takes them */}
      {[0, 1, 2].map((i) => <Fig key={i} x={((i * 700 + s * 80) % 2300) - 200} y={840} scale={0.55} {...look("farmer")} coat={["#5b6f93", "#8a6a4a", "#5a8a6a"][i]} walk={s * 6 + i} holdR={i === 1 ? "pole" : "none"} rightArm={i === 1 ? 112 : 20} mood="calm" />)}
      <Fig x={1000} y={990} scale={1.15} {...look("liangFa")} rightArm={lerp(45, 70, take)} mood="happy" look={1} />
      <Fig x={1370} y={990} scale={1.15} facing={-1} {...look("hongYoung")} holdR={take > 0.6 ? "tracts" : "none"} rightArm={lerp(14, 62, take)} leftArm={20} mood="calm" look={1} />
    </Stage>
  );
};

export const p21: Shot[] = [
  { b: 374, kind: "close", note: "Host: the sharpest irony of July 1864 belonged to the victor", heading: "THE SHARPEST IRONY: THE VICTOR'S", mood: "smug" },
  { b: 375, kind: "draw", note: "Split: Zeng Guofan with the Qing banner, PASSED · THE EXAMINATION / Hong, head bowed, FAILED · THE EXAMINATION: RESCUED THE DYNASTY… FROM THE MAN WHO FAILED IT", draw: passedFailed, sfx: [[0.4, "pin"], [0.85, "pin"]] },
  { b: 376, kind: "draw", note: "The emperor on the golden throne slumps as ARMIES and TAXES fly off to Zeng Guofan and Li Hongzhang: SAVING THE THRONE BROKE THE SYSTEM", draw: brokenSeal },
  { b: 378, kind: "draw", note: "Xiang (湘) and Huai (淮) armies with rifles under their own banners; a small, worried emperor between them: BEIJING COULD NO LONGER GOVERN CHINA ALONE", draw: regional },
  { b: 379, kind: "card", note: "Out of the ashes of 1864: provincial warlords, the end of imperial rule (1912), Sun Yat-sen and Mao Zedong — both looked back to the Taiping", title: "OUT OF THE ASHES OF 1864", host: "r", mood: "smug", body: { timeline: [["NEXT", "provincial\nwarlords rise"], ["1912", "2,000 years of\nimperial rule\ncollapse"], ["SUN", "Sun Yat-sen\nlooked back\nto the Taiping"], ["MAO", "Mao Zedong\nlooked back\nto the Taiping"]], y: 505 } },
  { b: 380, kind: "draw", note: "Split: young Hong trudges from the exam gate — NEVER WON HIS POST / Zeng beside a golden throne that cracks down the middle — SAVED A DYNASTY ALREADY HOLLOW", draw: twoMen },
  { b: 382, kind: "draw", note: "The Canton street again: Liang Fa hands young Hong the booklets; zoom into 勸世良言 — 400,000,000 PEOPLE; slow fade to black", draw: pamphlet },
];
