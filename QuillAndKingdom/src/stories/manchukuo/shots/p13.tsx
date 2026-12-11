// Part 13 (30:00–32:30): b216 → b232 — the 10% goal, Bunson "split villages" (Nagano, Yamagata, "excess population"),
// the sister villages, the Youth Volunteer Corps, the Midwest posters, the brutal reality (cold, dry farming, mud huts),
// land taken from Chinese farmers, the border placement (schematic map: the cn-asia terrain map ends before the Amur),
// the Kaitakudan as a tripwire, settlers drilling. Host in about 45%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { KHAKI } from "../cast";
import { MANCHUKUO, PL } from "../kit";
import { Chip, Fig, INK, Narrator, Rails, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const SETTLER = { ...look("settlerMan") };
const SETTLER_W = { ...look("settlerWoman") };
const YOUTH = { ...look("youth") };
const FARMER_CN = { ...look("farmerCN") };
const OFFICIAL = (c: string) => ({ outfit: "suit" as const, coat: c, trim: "#5a5a64", hair: "parted" as const, glasses: true, mood: "calm" as const });
const OFFICER = { outfit: "uniform" as const, coat: KHAKI, trim: P.crimson, hat: "peaked" as const, hatColor: "#8f8150", hatBand: P.crimson, hair: "parted" as const, mood: "stern" as const };
const JFARM = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "parted" as const, mood: "calm" as const });

/** terraced rice paddies on a hillside (left of x1) */
const Terraces: React.FC<{ x1?: number; y0?: number; n?: number }> = ({ x1 = 1100, y0 = 420, n = 5 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => (
      <path key={i} d={`M -40 ${y0 + i * 90} Q ${x1 * 0.4} ${y0 - 20 + i * 90} ${x1 - i * 60} ${y0 + 20 + i * 90} L ${x1 - i * 60} ${y0 + 80 + i * 90} L -40 ${y0 + 80 + i * 90} Z`} fill={["#6aa84a", "#5a9a42", "#78b452", "#5a9a42", "#6aa84a", "#78b452"][i % 6]} stroke={INK} strokeWidth={4} />
    ))}
  </g>
);

/** a Japanese farmhouse with a thatched roof */
const Farmhouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={-110} y={-130} width={220} height={130} fill="#c8a878" />
    <path d="M -160 -120 L 0 -250 L 160 -120 Z" fill="#9a7a42" />
    <rect x={-30} y={-80} width={60} height={80} fill="#5a3a22" />
  </g>
);

/** a mud hut */
const MudHut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M -120 0 L -110 -120 L 110 -120 L 120 0 Z" fill="#8a6a4a" />
    <path d="M -140 -110 Q 0 -170 140 -110 L 130 -130 Q 0 -190 -130 -130 Z" fill="#6a5a3a" />
    <rect x={-26} y={-76} width={52} height={76} fill="#2a1d14" />
  </g>
);

// ---------------------------------------------------------------- schematic map of Manchukuo (equirectangular, ~cos 46° on lon)
export const MX = (lon: number) => 260 + (lon - 113) * 42;
export const MY = (lat: number) => 70 + (54 - lat) * 58;
export const ring = MANCHUKUO[0].map(([lon, lat]) => `${MX(lon).toFixed(1)},${MY(lat).toFixed(1)}`).join(" ");
// the northern + eastern (Soviet) border, from the Argun to the Ussuri, read off the traced outline
export const BORDER: [number, number][] = [[117.0, 49.5], [119.5, 50.3], [120.8, 52.3], [122.5, 53.4], [125.5, 53.0], [127.5, 50.2], [130.7, 48.9], [132.5, 47.7], [134.8, 48.4], [133.5, 45.5], [131.2, 44.9], [131.0, 42.9]];
const CENTRE: [number, number] = [125.5, 46.5];
/** settlement dots: along the border, pulled ~10% toward the centre */
const SETTLEMENTS = BORDER.slice(1).flatMap(([lon, lat], i) => {
  const [plon, plat] = BORDER[i];
  return [0.3, 0.75].map((f) => {
    const lo = lerp(plon, lon, f), la = lerp(plat, lat, f);
    return [lerp(lo, CENTRE[0], 0.12), lerp(la, CENTRE[1], 0.12)] as [number, number];
  });
});

// ---------------------------------------------------------------- b216 (tail): solve poverty at home, anchor the empire forever
const anchor = (c: Ctx) => {
  const s = c.sec;
  const drop = ramp(c.abs, wf(216, "anchoring") - 0.6, 1.2);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text={c.abs >= wf(216, "anchoring") - 0.4 ? "…AND ANCHOR THE NORTHERN EMPIRE FOREVER" : "SOLVE RURAL POVERTY AT HOME…"} o={ramp(c.abs, c.from + 0.2)} size={28} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={640} width={2000} height={520} fill="#e2c460" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1={60 + i * 140} y1={700 + (i % 3) * 20} x2={60 + i * 140} y2={1100} stroke="#c8a040" strokeWidth={6} />)}
      <text x={480} y={620} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill="#fbfaf6" stroke={INK} strokeWidth={2}>MANCHUKUO</text>
      {/* the giant anchor drops into the plain */}
      <g transform={`translate(760 ${lerp(-120, 730, drop)})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
        <line x1={0} y1={-460} x2={0} y2={-700} stroke="#5a5a62" strokeWidth={14} strokeDasharray="30 12" />
        <circle cx={0} cy={-430} r={34} fill="none" stroke="#3d4349" strokeWidth={16} />
        <rect x={-16} y={-400} width={32} height={420} fill="#3d4349" />
        <rect x={-120} y={-330} width={240} height={30} fill="#3d4349" />
        <path d="M -200 -80 Q -180 60 0 60 Q 180 60 200 -80 L 160 -60 Q 140 20 0 20 Q -140 20 -160 -60 Z" fill="#3d4349" />
      </g>
      {/* the poor farmer at home waves goodbye; the settler arrives with his hoe */}
      <Fig x={240} y={1000} scale={0.72} {...JFARM("#6a6a5a")} rightArm={osc(s, 0.8, 130, 160)} mood="happy" />
      <Fig x={1240} y={1000} scale={0.74} {...SETTLER} rightArm={osc(s, 1.2, 30, 110)} lean={osc(s, 1.2, 4, 18)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b217: Bunson — "split villages"
const bunson = (c: Ctx) => {
  const s = c.sec;
  const split = ramp(c.abs, wf(217, "Bunson") - 0.2, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="MINISTRY OF AGRICULTURE · TOKYO" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="BUNSON (分村) · 'SPLIT VILLAGES'" o={ramp(c.abs, wf(217, "Bunson") - 0.3)} size={32} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8bca0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* a village plan pinned to the board, cut in two; the right half slides away */}
      {[0, 1].map((h) => (
        <g key={h} transform={`translate(${h * split * 260} ${h * split * 30}) rotate(${h * split * 4} 960 500)`}>
          <clipPath id={`mkHalf${h}`}><rect x={h ? 960 : 560} y={180} width={400} height={560} /></clipPath>
          <g clipPath={`url(#mkHalf${h})`}>
            <rect x={560} y={180} width={800} height={560} fill="#f1ead8" stroke={INK} strokeWidth={6} />
            {[0, 1, 2, 3, 4, 5].map((i) => <Farmhouse key={i} x={660 + (i % 3) * 140 + (i > 2 ? 300 : 0)} y={i % 2 ? 640 : 440} s={0.42} />)}
            <path d="M 560 540 Q 960 500 1360 560" stroke="#4aa0e8" strokeWidth={14} fill="none" />
          </g>
        </g>
      ))}
      <path d={`M 960 170 L ${960 + Math.sin(s * 9) * 6} 750`} stroke={P.crimson} strokeWidth={5} strokeDasharray="16 10" opacity={1 - split} />
      <Fig x={420} y={980} scale={0.8} {...OFFICIAL("#3a3a40")} holdR="brush" rightArm={osc(s, 0.9, 70, 110)} facing={1} />
      <Fig x={1560} y={980} scale={0.78} {...OFFICIAL("#4a4a52")} holdR="clipboard" rightArm={osc(s, 1.8, 85, 110)} facing={-1} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b218: counting farmers in Nagano and Yamagata — "excess population"
const excess = (c: Ctx) => {
  const s = c.sec;
  const marked = ramp(c.abs, wf(218, "labeled") - 0.2, 0.6);
  const farmers = [260, 470, 680, 890, 1100, 1310];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NAGANO · YAMAGATA" o={ramp(c.abs, wf(218, "Nagano") - 0.3)} />
      <Tag x={960} y={1035} text={marked > 0 ? "THE REST: 'EXCESS POPULATION'" : "HOW MANY FARMERS CAN THE PADDIES FEED?"} o={ramp(c.abs, wf(218, "calculated") - 0.3)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Terraces x1={1960} y0={360} n={6} />
      {farmers.map((x, i) => {
        const ex = i >= 3;
        return (
          <g key={x}>
            <Fig x={x} y={ex ? 900 : 720 + (i % 2) * 30} scale={0.56} {...JFARM(["#5a6a4a", "#7a6a4a", "#4f6a8a", "#6a5a4a", "#8a5a4a", "#5a5a6a"][i])} holdR={ex ? "none" : "hoe"} rightArm={ex ? 20 : osc(s, 1.2, 30, 110, i)} lean={ex ? 0 : osc(s, 1.2, 4, 18, i)} mood={ex && marked > 0.5 ? "worried" : "calm"} />
            {ex && <g opacity={marked} transform={`translate(${x} ${805}) rotate(-8)`}>
              <rect x={-90} y={-26} width={180} height={52} rx={6} fill="#fbfaf6" stroke={P.crimson} strokeWidth={5} />
              <text x={0} y={12} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={P.crimson}>EXCESS</text>
            </g>}
          </g>
        );
      })}
      <Fig x={1600} y={990} scale={0.76} {...OFFICIAL("#3a3a40")} hat="fedora" hatColor="#2a2a30" holdR="clipboard" rightArm={osc(s, 1.4, 80, 105)} facing={-1} />
      <Fig x={1780} y={1000} scale={0.74} {...OFFICIAL("#4a4a52")} rightArm={osc(s, 2, 100, 130)} facing={-1} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b219: half the village leaves its graves for a "sister village"
const sisterVillage = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 9);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="LEAVING THE ANCESTRAL GRAVES BEHIND" o={ramp(c.abs, wf(219, "ancestral") - 0.3)} size={28} />
      <Tag x={1250} y={1035} text="→ A 'SISTER VILLAGE' ON THE MANCHURIAN FRONTIER" o={ramp(c.abs, wf(219, "sister") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Terraces x1={700} y0={480} n={4} />
      <Farmhouse x={200} y={760} s={0.8} />
      {/* family graves: upright stone markers */}
      {[0, 1, 2].map((i) => <g key={i} stroke={INK} strokeWidth={4}><rect x={420 + i * 70} y={780} width={44} height={110} rx={4} fill="#a8a8a0" /><rect x={410 + i * 70} y={886} width={64} height={16} fill="#8a8a80" /></g>)}
      {/* the sea, and the frontier beyond with its new sign */}
      <rect x={800} y={600} width={640} height={300} fill="#3f7ab0" />
      <path d="M 1440 600 L 1960 560 L 1960 900 L 1440 900 Z" fill="#e2c460" stroke={INK} strokeWidth={4} />
      <g opacity={ramp(c.abs, wf(219, "sister") - 0.3)} stroke={INK} strokeWidth={5}>
        <rect x={1660} y={600} width={16} height={200} fill="#7a5a3a" />
        <rect x={1540} y={560} width={260} height={70} fill="#fbfaf6" />
        <text x={1670} y={606} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={INK} stroke="none">NEW VILLAGE</text>
      </g>
      <rect x={-40} y={890} width={2000} height={270} fill="#8a7a5a" stroke={INK} strokeWidth={5} />
      {[
        { l: { ...SETTLER, holdR: "suitcase" as const }, dx: 0, sc: 0.7 },
        { l: { ...SETTLER_W, holdR: "suitcase" as const }, dx: -170, sc: 0.68 },
        { l: { ...YOUTH, outfit: "peasant" as const, hat: "none" as const, hair: "parted" as const, holdR: "none" as const }, dx: -300, sc: 0.5 },
      ].map(({ l, dx, sc }, i) => (
        <Fig key={i} x={lerp(520, 1120, k) + dx} y={990 + (i % 2) * 14} scale={sc} {...l} rightArm={i === 2 ? 60 : 20} walk={k < 1 ? s * 4 + i : undefined} look={i === 1 ? -1 : 0} mood={i === 1 ? "worried" : "calm"} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b220 (a): war with China, July 1937 — adult volunteers fall short
const shortfall = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="JULY 1937 · FULL-SCALE WAR WITH CHINA" o={ramp(c.abs, wf(220, "full-scale") - 0.3)} />
      <Tag x={760} y={1035} text="ADULT VOLUNTEERS: FAR TOO FEW" o={ramp(c.abs, wf(220, "adult") - 0.2)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8bca0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#7a5a3a" stroke={INK} strokeWidth={5} />
      {/* a sign-up sheet with two names on it */}
      <rect x={300} y={200} width={520} height={600} rx={8} fill="#fbfaf6" stroke={INK} strokeWidth={6} />
      <text x={560} y={270} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>SETTLER SIGN-UP</text>
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={350} y1={340 + i * 50} x2={770} y2={340 + i * 50} stroke="#c8c0b0" strokeWidth={3} />)}
      {[0, 1].map((i) => <path key={i} d={`M 360 ${330 + i * 50} q 30 -20 60 0 t 60 0 t 60 0`} stroke="#2a2a6a" strokeWidth={4} fill="none" />)}
      <g stroke={INK} strokeWidth={5}>
        <rect x={900} y={700} width={420} height={36} rx={6} fill="#8a5a2b" />
        <rect x={920} y={736} width={24} height={150} fill="#6a4020" />
        <rect x={1276} y={736} width={24} height={150} fill="#6a4020" />
      </g>
      <Fig x={1110} y={900} scale={0.8} {...OFFICER} pose="sit" rightArm={osc(s, 0.5, 40, 60)} nod={osc(s, 2.4, 0, 10)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b220 (b): the Manchuria-Mongolia Youth Volunteer Corps
const youthCorps = (c: Ctx) => {
  const s = c.sec;
  const promise = ramp(c.abs, wf(220, "promises") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="TENS OF THOUSANDS OF TEENAGE BOYS" o={ramp(c.abs, wf(220, "tens") - 0.3)} size={30} />
      <Tag x={760} y={1035} text={promise > 0 ? "PROMISED: LAND · ADVENTURE · GLORY" : "MANY STILL IN THEIR MID-TEENS"} o={ramp(c.abs, wf(220, "many") - 0.3)} size={28} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <rect x={-40} y={880} width={2000} height={280} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      {/* the recruiting banner */}
      <rect x={200} y={170} width={1120} height={170} rx={10} fill={P.crimson} stroke={INK} strokeWidth={6} />
      <text x={760} y={240} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill="#fbfaf6">MANCHURIA-MONGOLIA</text>
      <text x={760} y={300} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.goldLight}>YOUTH VOLUNTEER CORPS</text>
      {/* the boys line up and march in with hoes on their shoulders */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = lerp(-200 + i * 220, 280 + i * 220, Math.min(1, s / 4));
        return <Fig key={i} x={x} y={960 + (i % 2) * 16} scale={0.62} {...YOUTH} rightArm={20} walk={s < 4 ? s * 4 + i : undefined} mood="happy" />;
      })}
      {/* the promises, as icons */}
      <g opacity={promise}>
        {["LAND", "ADVENTURE", "GLORY"].map((t, i) => (
          <g key={t} transform={`translate(${420 + i * 340} 470) scale(${0.85 + 0.15 * popIn(c.abs, wf(220, ["land", "adventure", "patriotic"][i]) - 0.2)})`}>
            <rect x={-130} y={-50} width={260} height={100} rx={14} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>{t}</text>
          </g>
        ))}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b221: the station poster — the American Midwest; ½ acre → ~25 acres
const midwestPoster = (c: Ctx) => {
  const s = c.sec;
  const acres = ramp(c.abs, wf(221, "half") - 0.3, 0.5);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="MANCHURIA AS THE AMERICAN MIDWEST" o={ramp(c.abs, wf(221, "American") - 0.4)} size={30} />
      <Tag x={760} y={1035} text="½ ACRE IN NAGANO → ~25 ACRES OF RICH BLACK EARTH" o={acres} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8b0a0" />
      <rect x={-40} y={860} width={2000} height={300} fill="#6a6a6a" stroke={INK} strokeWidth={5} />
      {/* the poster */}
      <g stroke={INK} strokeWidth={7}>
        <rect x={360} y={200} width={800} height={600} fill="#8ac8f0" />
        <rect x={360} y={480} width={800} height={320} fill="#f2c41f" />
      </g>
      <circle cx={760} cy={470} r={90} fill="#ffd84a" />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={400 + i * 90} y1={520} x2={380 + i * 95} y2={790} stroke="#d8a020" strokeWidth={8} />)}
      <Fig x={620} y={760} scale={0.72} {...SETTLER} holdR="hoe" rightArm={150} mood="happy" />
      <g opacity={acres} stroke={INK} strokeWidth={5}>
        <rect x={880} y={560} width={30} height={30} fill="#5a9a42" />
        <text x={895} y={620} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK} stroke="none">½</text>
        <rect x={960} y={520} width={170} height={170} fill="#3a2a1c" />
        <text x={1045} y={620} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.goldLight} stroke="none">25</text>
      </g>
      {/* commuters stop to look */}
      <Fig x={200} y={1000} scale={0.62} {...YOUTH} holdR="none" rightArm={osc(s, 1.6, 120, 140)} mood="happy" look={1} />
      <Fig x={1300} y={1000} scale={0.74} {...SETTLER_W} rightArm={osc(s, 2, 100, 125)} facing={-1} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b222: stepping off the train in northern Heilongjiang
const arrival = (c: Ctx) => {
  const s = c.sec;
  const off = Math.min(1, Math.max(0, (s - 0.8) / 4));
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="NORTHERN HEILONGJIANG" o={ramp(c.abs, wf(222, "Heilongjiang") - 0.4)} />
      <Tag x={960} y={1035} text="THE REALITY: BRUTAL" o={ramp(c.abs, wf(222, "brutal") - 0.3)} size={32} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#b8c4cc" />
      <rect x={-40} y={640} width={2000} height={520} fill="#e8ecef" stroke={INK} strokeWidth={4} />
      {[200, 600, 1500].map((x) => <path key={x} d={`M ${x} 640 l -30 -60 l 30 -50 l 30 50 Z`} fill="#6a7a6a" stroke={INK} strokeWidth={3} />)}
      <SteamTrain x={1500} y={700} s={0.6} coaches={2} sec={0} smoke />
      <Rails y={700} />
      {[0, 1, 2].map((i) => {
        const l = [{ ...SETTLER, holdR: "suitcase" as const }, { ...SETTLER_W, holdR: "suitcase" as const }, { ...YOUTH, holdR: "hoe" as const }][i];
        return <Fig key={i} x={lerp(1200 - i * 160, 700 - i * 200, off)} y={900 + i * 20} scale={i === 2 ? 0.56 : 0.66} {...l} rightArm={20} facing={-1} walk={off > 0 && off < 1 ? s * 4 + i : undefined} mood="worried" look={-1} />;
      })}
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={((i * 397) % 1960) + Math.sin(s + i) * 20} cy={(i * 131 + s * 120) % 1000} r={5} fill="#fbfdff" opacity={0.8} />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b225–b226: dry farming, missing tractors, mud huts
const hardship = (c: Ctx) => {
  const s = c.sec;
  const huts = c.abs >= wf(226, "Many") - 0.3;
  const tractor = ramp(c.abs, wf(225, "tractors") - 0.3, 0.4) * (1 - ramp(c.abs, wf(225, "failed") - 0.2, 0.8));
  const top = huts ? "BARE MUD HUTS · HALF-CLEARED SCRUBLAND" : c.abs >= wf(225, "promised") - 0.3 ? "PROMISED TRACTORS AND HOUSING… OFTEN NEVER CAME" : "SHORT SEASON · UNFAMILIAR DRY FARMING · NO FLOODED PADDIES";
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text={top} o={ramp(c.abs, c.from + 0.3)} size={top.length > 44 ? 24 : 28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8c4b0" />
      <rect x={-40} y={620} width={2000} height={540} fill="#8a7a5a" stroke={INK} strokeWidth={4} />
      {/* scrub: stumps and brush */}
      {[120, 380, 1500, 1700, 1860].map((x, i) => <g key={x} stroke={INK} strokeWidth={4}><rect x={x - 16} y={660 + (i % 2) * 40} width={32} height={30} fill="#6a4a2a" /><path d={`M ${x - 40} ${700 + (i % 2) * 40} q 20 -40 40 0 q 20 -40 40 0`} fill="#7a8a4a" /></g>)}
      {huts && <><MudHut x={420} y={680} s={1} /><MudHut x={760} y={670} s={0.8} /></>}
      {/* the promised tractor: a dotted outline that never fills in */}
      <g opacity={tractor} stroke="#fbfaf6" strokeWidth={5} strokeDasharray="14 10" fill="none">
        <rect x={1220} y={420} width={260} height={130} rx={12} />
        <circle cx={1260} cy={590} r={60} />
        <circle cx={1440} cy={600} r={40} />
        <rect x={1270} y={340} width={110} height={80} />
      </g>
      {/* settlers break the hard dry ground */}
      <Fig x={1040} y={900} scale={0.74} {...SETTLER} holdR="pickaxe" rightArm={osc(s, 1.1, 30, 150)} lean={osc(s, 1.1, 0, 20)} facing={-1} mood="worried" />
      <Fig x={1360} y={940} scale={0.7} {...SETTLER_W} holdR="hoe" rightArm={osc(s, 1.3, 30, 100, 1)} lean={osc(s, 1.3, 4, 18, 1)} mood="worried" />
      <Fig x={1640} y={960} scale={0.56} {...YOUTH} holdR="shovel" rightArm={osc(s, 1.2, 40, 110, 2)} lean={osc(s, 1.2, 4, 18, 2)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b228 (a): land companies force Chinese farmers to sell cheap
const forcedSale = (c: Ctx) => {
  const s = c.sec;
  const sale = c.abs >= wf(228, "colonial") - 0.3;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text={sale ? "LAND COMPANIES FORCED CHINESE FARMERS TO SELL" : "SOME UNCULTIVATED LAND IN THE FAR NORTH"} o={ramp(c.abs, c.from + 0.3)} size={28} />
      <Tag x={960} y={1035} text="FERTILE FIELDS · ROCK-BOTTOM PRICES" o={ramp(c.abs, wf(228, "rock-bottom") - 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <rect x={-40} y={620} width={2000} height={540} fill="#6a9a42" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M -40 ${680 + i * 40} L 1960 ${670 + i * 40}`} stroke="#4f7a32" strokeWidth={6} />)}
      {/* the farm: a tiled house */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={160} y={460} width={300} height={170} fill="#c8b090" />
        <path d="M 130 470 Q 310 400 490 470 L 470 440 Q 310 380 150 440 Z" fill="#5a5a62" />
        <rect x={280} y={540} width={60} height={90} fill="#5a3a22" />
      </g>
      {/* the agent pays a few coins and takes the deed */}
      <Fig x={760} y={960} scale={0.8} {...FARMER_CN} holdR="papers" rightArm={sale ? osc(s, 2.2, 70, 90) : 20} leftArm={sale ? 60 : 20} mood="worried" />
      {sale && [0, 1].map((i) => <ellipse key={i} cx={900} cy={700 - i * 12} rx={22} ry={8} fill={P.gold} stroke={INK} strokeWidth={3} />)}
      <Fig x={1060} y={960} scale={0.8} outfit="suit" coat="#33313a" trim={P.crimson} hat="fedora" hatColor="#2a2a30" hair="parted" holdR="clipboard" rightArm={osc(s, 1.6, 85, 105)} facing={-1} mood="sly" />
      <Fig x={1320} y={980} scale={0.76} {...OFFICER} holdR="rifle" rightArm={20} facing={-1} />
      <Fig x={520} y={980} scale={0.66} outfit="jacketW" coat="#4f6a8a" trim="#3a2a1c" hair="bun" rightArm={osc(s, 2.6, 30, 50)} leftArm={40} mood="worried" look={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b228 (b): villages cleared in "anti-bandit" sweeps — simmering hatred
const cleared = (c: Ctx) => {
  const s = c.sec;
  const hate = ramp(c.abs, wf(228, "breeding") - 0.3, 0.5);
  const leave = Math.min(1, s / 6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="OR VILLAGES CLEARED IN 'ANTI-BANDIT' SWEEPS" o={ramp(c.abs, c.from + 0.2)} size={28} />
      <Tag x={960} y={1035} text="SIMMERING HATRED BETWEEN NEWCOMERS AND THE DISPOSSESSED" o={hate} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d0c8b4" />
      <rect x={-40} y={640} width={2000} height={520} fill="#9a8a62" stroke={INK} strokeWidth={4} />
      {[300, 700].map((x) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 130} y={480} width={260} height={160} fill="#c8b090" />
          <path d={`M ${x - 160} 490 Q ${x} 420 ${x + 160} 490 L ${x + 140} 460 Q ${x} 400 ${x - 140} 460 Z`} fill="#5a5a62" />
          <rect x={x - 26} y={560} width={52} height={80} fill="#2a1d14" />
        </g>
      ))}
      {/* the family leaves with bundles, soldiers behind them; a settler family moves in */}
      <Fig x={lerp(900, 1500, leave)} y={960} scale={0.72} {...FARMER_CN} holdR="pole" rightArm={160} facing={1} walk={leave < 1 ? s * 4 : undefined} mood="angry" look={hate > 0.5 ? -1 : 0} />
      <Fig x={lerp(760, 1360, leave)} y={980} scale={0.66} outfit="jacketW" coat="#4f6a8a" trim="#3a2a1c" hair="bun" rightArm={20} walk={leave < 1 ? s * 4 + 1 : undefined} mood="worried" />
      <Fig x={lerp(420, 1020, leave)} y={970} scale={0.76} {...OFFICER} holdR="rifle" rightArm={20} walk={leave < 1 ? s * 4 + 2 : undefined} />
      <g opacity={hate}>
        <Fig x={360} y={980} scale={0.72} {...SETTLER} holdR="hoe" rightArm={20} facing={1} mood="worried" look={1} />
        <Fig x={200} y={990} scale={0.68} {...SETTLER_W} rightArm={30} facing={1} mood="worried" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b229–b230: not where the soil was richest — along the Soviet border
const borderMap = (c: Ctx) => {
  const dots = ramp(c.abs, wf(230, "Soviet") - 0.6, 1.4);
  const ussr = ramp(c.abs, wf(230, "Soviet") - 0.4, 0.6);
  const cities: [string, [number, number]][] = [["XINJING", PL.xinjing], ["MUKDEN", PL.mukden], ["DALIAN", PL.dalian]];
  return (
    <Stage c={c} z0={1} z1={1.03} focus={[760, 540]} over={<>
      <Tag x={760} y={1035} text={ussr > 0 ? "ALONG THE SOVIET BORDER" : "NOT WHERE THE SOIL WAS RICHEST"} o={ramp(c.abs, c.from + 0.4)} size={30} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      {/* the USSR beyond the north and east border */}
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.crimson} opacity={0.16 * ussr} />
      <polygon points={ring} fill="#f2e2b8" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text x={MX(124.5)} y={MY(46.8)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill={INK} opacity={0.5}>MANCHUKUO</text>
      <g opacity={ussr}>
        <polyline points={BORDER.map(([lo, la]) => `${MX(lo)},${MY(la)}`).join(" ")} fill="none" stroke={P.crimson} strokeWidth={12} strokeLinejoin="round" />
        <text x={MX(129.5)} y={MY(52.6)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.crimson}>USSR</text>
      </g>
      {cities.map(([t, [lo, la]]) => (
        <g key={t}>
          <circle cx={MX(lo)} cy={MY(la)} r={11} fill={INK} />
          <text x={MX(lo) - 20} y={MY(la) + 8} textAnchor="end" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{t}</text>
        </g>
      ))}
      {SETTLEMENTS.map(([lo, la], i) => {
        const k = Math.min(1, Math.max(0, dots * SETTLEMENTS.length - i));
        return k > 0 ? <g key={i} transform={`translate(${MX(lo)} ${MY(la)}) scale(${k})`}><path d="M -18 8 L 0 -14 L 18 8 Z" fill="#6f7a4a" stroke={INK} strokeWidth={3} /><rect x={-12} y={8} width={24} height={14} fill="#c8a878" stroke={INK} strokeWidth={3} /></g> : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b231: the Kaitakudan — a buffer and a human tripwire
const tripwire = (c: Ctx) => {
  const s = c.sec;
  const wire = ramp(c.abs, wf(231, "tripwire") - 0.3, 0.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={150} text="KAITAKUDAN · 'PIONEER CORPS'" o={ramp(c.abs, wf(231, "Kaitakudan") - 0.3)} size={32} />
      <Tag x={760} y={1035} text={wire > 0 ? "A HUMAN TRIPWIRE AGAINST A RED ARMY INVASION" : "FARM VILLAGES · BUILT AS A FORWARD BUFFER"} o={ramp(c.abs, wf(231, "agricultural") - 0.3)} size={26} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8e4" />
      {/* the far bank: Soviet watchtower with a red star */}
      <rect x={-40} y={420} width={2000} height={120} fill="#7a8a6a" />
      <g stroke={INK} strokeWidth={4} opacity={0.9}>
        <rect x={1250} y={260} width={20} height={170} fill="#6a5a4a" />
        <rect x={1310} y={260} width={20} height={170} fill="#6a5a4a" />
        <rect x={1230} y={220} width={120} height={60} fill="#8a7a6a" />
        <path d="M 1290 150 l 9 25 h 26 l -21 15 l 8 25 l -22 -15 l -22 15 l 8 -25 l -21 -15 h 26 Z" fill={P.crimson} />
      </g>
      <rect x={-40} y={540} width={2000} height={90} fill="#4a8ac0" />
      <text x={760} y={600} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill="#e8f4fc">THE BORDER RIVER</text>
      {/* the near bank: a fenced settlement with its own lookout */}
      <rect x={-40} y={630} width={2000} height={530} fill="#a8946a" stroke={INK} strokeWidth={4} />
      <Farmhouse x={260} y={820} s={0.8} />
      <Farmhouse x={560} y={810} s={0.7} />
      <g stroke={INK} strokeWidth={4}>
        {Array.from({ length: 16 }, (_, i) => <rect key={i} x={60 + i * 60} y={760} width={14} height={110} fill="#7a5a3a" />)}
        <line x1={60} y1={790} x2={1010} y2={790} strokeWidth={6} />
        <line x1={60} y1={830} x2={1010} y2={830} strokeWidth={6} />
      </g>
      <g opacity={wire}>
        <line x1={-40} y1={650} x2={1960} y2={650} stroke={P.crimson} strokeWidth={6} strokeDasharray="20 12" />
      </g>
      <Fig x={1100} y={980} scale={0.74} {...SETTLER} holdR="rifle" rightArm={20} facing={1} look={1} mood="worried" />
      <Fig x={840} y={990} scale={0.7} {...SETTLER_W} holdR="hoe" rightArm={osc(s, 1.3, 30, 100)} lean={osc(s, 1.3, 4, 18)} facing={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b232: rifle drill between harvests
const drill = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="RIFLE DRILL BETWEEN HARVESTS" o={ramp(c.abs, c.from + 0.2)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8c890" />
      <rect x={-40} y={640} width={2000} height={520} fill="#c8a050" stroke={INK} strokeWidth={4} />
      {[200, 1700].map((x) => <path key={x} d={`M ${x - 110} 760 Q ${x} 520 ${x + 110} 760 Z`} fill="#e2b850" stroke={INK} strokeWidth={4} />)}
      {[0, 1, 2, 3].map((i) => <Fig key={i} x={560 + i * 190} y={960} scale={0.66} {...SETTLER} holdR="rifle" rightArm={osc(s, 1.6, 10, 150, 0)} mood="stern" />)}
      <Fig x={1440} y={980} scale={0.78} {...OFFICER} holdR="none" rightArm={osc(s, 1.6, 100, 160)} facing={-1} mood="angry" />
    </Stage>
  );
};

export const p13: Shot[] = [
  { b: 216, kind: "card", note: "Host card: by 1956 colonists were meant to be ten percent of Manchukuo's population", title: "THE TARGET FOR 1956", host: "r", mood: "smug", body: { num: "10%", caption: "of Manchukuo's people: Japanese colonists" } },
  { b: 216, at: wf(216, "solving") - 0.3, kind: "draw", note: "A poor farmer waves goodbye; a giant anchor drops into the golden plain MANCHUKUO while a settler hoes; SOLVE RURAL POVERTY… AND ANCHOR THE EMPIRE FOREVER; host explains", draw: anchor },
  { b: 217, kind: "draw", note: "Ministry of Agriculture: a village plan on the board is cut in two and one half slides away as two officials work; BUNSON (分村) · 'SPLIT VILLAGES'", draw: bunson },
  { b: 218, kind: "draw", note: "Terraced paddies in Nagano/Yamagata: farmers hoe; officials with clipboards count; the last three get red EXCESS stamps", draw: excess },
  { b: 219, kind: "draw", note: "A family with suitcases walks from the farmhouse and the family graves toward the sea; a NEW VILLAGE sign rises on the far shore; 'SISTER VILLAGE'", draw: sisterVillage },
  { b: 220, kind: "draw", note: "July 1937: an officer at a recruiting desk stares at a sign-up sheet with two names; ADULT VOLUNTEERS: FAR TOO FEW; host explains", draw: shortfall },
  { b: 220, at: wf(220, "state") - 0.3, kind: "draw", note: "Under a red banner MANCHURIA-MONGOLIA YOUTH VOLUNTEER CORPS, teenage boys march in with hoes; LAND · ADVENTURE · GLORY pop up; host explains", draw: youthCorps, sfx: [[0.7, "pin"], [0.78, "pin"], [0.86, "pin"]] },
  { b: 221, kind: "draw", note: "A station poster: a farmer under a golden sky; ½ acre vs 25; a boy and a woman stop to look; host explains", draw: midwestPoster },
  { b: 222, kind: "draw", note: "Snowy northern Heilongjiang: a train stops, settlers with suitcases step off and look around, worried; THE REALITY: BRUTAL", draw: arrival },
  { b: 223, kind: "card", note: "Host card: first, the climate — winters to minus forty degrees Fahrenheit", title: "FIRST: THE CLIMATE", host: "r", mood: "surprised", body: { num: "−40 °F", caption: "winter in the far north" } },
  { b: 225, kind: "draw", note: "Settlers break hard dry ground with pickaxe, hoe and shovel; a dotted PROMISED tractor appears and fades; then bare mud huts in the scrub", draw: hardship },
  { b: 227, kind: "close", note: "Host: second, the land was rarely as empty as Tokyo claimed", heading: "SECOND: THE LAND WASN'T 'EMPTY'", mood: "grumpy" },
  { b: 228, kind: "draw", note: "A Chinese farm: a land-company agent with a clipboard and an armed officer; the farmer hands over the deed for two coins, his wife worried; ROCK-BOTTOM PRICES", draw: forcedSale },
  { b: 228, at: wf(228, "cleared") - 0.4, kind: "draw", note: "'Anti-bandit' sweep: a soldier walks a Chinese family with bundles out of their village (no violence); a settler family arrives and they stare at each other; SIMMERING HATRED", draw: cleared },
  { b: 229, kind: "draw", note: "Schematic map of Manchukuo: the southern cities; then the Soviet border turns red and settlement huts pop up along it; host explains", draw: borderMap },
  { b: 231, kind: "draw", note: "A fenced settlement on the border river; a Soviet watchtower with a red star on the far bank; a settler with a rifle keeps watch while his wife hoes; KAITAKUDAN · A HUMAN TRIPWIRE; host explains", draw: tripwire },
  { b: 232, kind: "draw", note: "Settlers drill with rifles among the haystacks while an officer barks orders", draw: drill },
];
