// Part 11 (25:00–27:30): b186 → b200 — inside the Asia Express, the posters, Man'ei and the Five Races, "behind the flats",
// the Two-Track State, Japanese privileges, the white-rice rule, the gilded cage, Yoshioka, Wanrong, Amaterasu (1940), the
// engine beneath the streets, the technocrat arrives (1936). Host in about 40%.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { AsiaExpress, CJK, Chip, Fig, INK, Ministry, Narrator, Rails, Stage, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const KANGDE = { ...look("puyiKangde"), holdR: "none" as const };
const YOSHIOKA = { ...look("yoshioka") };
const WANRONG = { ...look("wanrong") };
const KISHI = { ...look("kishi") };
const PASSENGER = (c: string, t: string) => ({ outfit: "suit" as const, coat: c, trim: t, hair: "parted" as const, mood: "happy" as const });
const HAN = (c: string) => ({ outfit: "peasant" as const, coat: c, trim: "#3a2a1c", hair: "western" as const, mood: "calm" as const });
const JP_VICE = { outfit: "suit" as const, coat: "#33313a", trim: P.crimson, hair: "parted" as const, glasses: true, mood: "sly" as const };
const CN_MINISTER = { outfit: "gown" as const, coat: "#5a3a6a", trim: "#e9dcc0", hat: "skullcap" as const, hair: "queue" as const, beard: "goatee" as const, beardColor: "#8a8478", mood: "calm" as const };

/** a speech bubble */
const Bubble: React.FC<{ x: number; y: number; w: number; lines: string[]; tx: number; ty: number; o?: number; size?: number }> = ({ x, y, w, lines, tx, ty, o = 1, size = 32 }) => {
  if (o <= 0) return null;
  const h = lines.length * size * 1.25 + 40;
  return (
    <g opacity={o} stroke={INK} strokeWidth={5} strokeLinejoin="round">
      <path d={`M ${x + w * 0.35} ${y + h - 4} L ${tx} ${ty} L ${x + w * 0.55} ${y + h - 4} Z`} fill="#fbfaf6" />
      <rect x={x} y={y} width={w} height={h} rx={28} fill="#fbfaf6" />
      {lines.map((l, i) => <text key={i} x={x + w / 2} y={y + 20 + size * (i + 1) * 1.1} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={INK} stroke="none">{l}</text>)}
    </g>
  );
};

/** a carriage interior: windows with landscape sliding by */
const Carriage: React.FC<{ sec: number; wall?: string; panoramic?: boolean }> = ({ sec, wall = "#8a6a4a", panoramic = false }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill={wall} />
    <defs>
      <clipPath id="mkWin">
        {panoramic ? <rect x={60} y={120} width={1800} height={480} rx={40} /> : [0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 470} y={180} width={360} height={300} rx={30} />)}
      </clipPath>
    </defs>
    <g clipPath="url(#mkWin)">
      <rect x={-40} y={100} width={2000} height={520} fill="#bcd8ec" />
      <rect x={-40} y={460} width={2000} height={160} fill="#c8d8a0" />
      {Array.from({ length: 14 }, (_, i) => {
        const x = ((i * 300 - sec * 500) % 2400 + 2400) % 2400 - 200;
        return <ellipse key={i} cx={x} cy={470} rx={60} ry={70} fill="#5a8a4a" />;
      })}
    </g>
    {panoramic ? <rect x={60} y={120} width={1800} height={480} rx={40} fill="none" stroke={INK} strokeWidth={8} /> : [0, 1, 2, 3].map((i) => <rect key={i} x={80 + i * 470} y={180} width={360} height={300} rx={30} fill="none" stroke={INK} strokeWidth={7} />)}
    <rect x={-40} y={820} width={2000} height={340} fill="#5a3a2a" stroke={INK} strokeWidth={5} />
  </g>
);

// ---------------------------------------------------------------- b186: sealed, air-conditioned — even third class
const aircon = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="EVERY CARRIAGE AIR-CONDITIONED · EVEN THIRD CLASS" o={ramp(c.abs, wf(186, "air-conditioned") - 0.3)} size={26} />}>
      <Carriage sec={s} wall="#6a7a8a" />
      {/* ceiling duct blowing cool air */}
      <rect x={-40} y={40} width={2000} height={60} fill="#9aa0a6" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 8 }, (_, i) => {
        const y = 110 + ((s * 120 + i * 40) % 160);
        return <path key={i} d={`M ${120 + i * 240} ${y} q 20 20 0 40 q -20 20 0 40`} fill="none" stroke="#7ac8f0" strokeWidth={6} opacity={0.8} />;
      })}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <rect x={150 + i * 360} y={760} width={220} height={70} rx={10} fill="#8a6a4a" stroke={INK} strokeWidth={4} />
          <Fig x={260 + i * 360} y={800} scale={0.6} {...(i % 2 ? HAN(["#4f6a8a", "#7a5a3a"][i >> 1]) : PASSENGER(["#3a3a40", "#5a5048", "#2f3a4a"][i >> 1], P.crimson))} pose="sit" rightArm={osc(s, 1.6, 20, 60, i)} mood="happy" />
        </g>
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b187: the panoramic observation car and the dining car
const observation = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={1035} text="FIRST CLASS · PANORAMIC OBSERVATION CAR · DINING CAR" o={ramp(c.abs, wf(187, "panoramic") - 0.3)} size={24} />}>
      <Carriage sec={s} wall="#7a4a3a" panoramic />
      {[300, 760].map((x, i) => (
        <g key={x} stroke={INK} strokeWidth={5}>
          <rect x={x - 100} y={720} width={200} height={110} rx={30} fill="#a8543a" />
          <rect x={x - 110} y={660} width={30} height={160} rx={12} fill="#a8543a" />
        </g>
      ))}
      <Fig x={300} y={800} scale={0.66} {...PASSENGER("#2a3550", P.crimson)} pose="sit" holdR="newspaper" rightArm={80} />
      <Fig x={760} y={800} scale={0.66} outfit="qipao" coat="#2f7f7a" trim="#f2c41f" hair="bob" pose="sit" rightArm={osc(s, 2, 30, 50)} mood="happy" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={1240} y={760} width={360} height={30} rx={6} fill="#fbfaf6" />
        <rect x={1260} y={790} width={20} height={130} fill="#6a4020" />
        <rect x={1560} y={790} width={20} height={130} fill="#6a4020" />
      </g>
      <Fig x={1300} y={900} scale={0.64} {...PASSENGER("#3a3a40", "#2a55b8")} pose="sit" facing={1} rightArm={osc(s, 1, 60, 80)} />
      <Fig x={1720} y={980} scale={0.68} outfit="labcoat" coat="#fbfaf6" trim="#1d1d22" hair="parted" holdR="none" rightArm={95} facing={-1} walk={s * 3} mood="happy" />
      <g stroke={INK} strokeWidth={3}>
        <ellipse cx={1600} cy={700} rx={44} ry={12} fill="#e8e4d8" />
        <ellipse cx={1600} cy={694} rx={26} ry={8} fill="#e8a83a" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b188: the star of the travel posters
const poster = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={760} y={1035} text="'ORDER AND MODERNITY' — THE TRAIN AS PROOF" o={ramp(c.abs, wf(188, "proof") - 0.3)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      <g stroke={INK} strokeWidth={8}>
        <rect x={420} y={80} width={760} height={760} fill="#f2c41f" />
        <circle cx={800} cy={360} r={190} fill="#e8643a" strokeWidth={0} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={800} y1={360} x2={800 + Math.cos((i * Math.PI) / 6) * 400} y2={360 + Math.sin((i * Math.PI) / 6) * 400} stroke="#f8d040" strokeWidth={20} opacity={0.5} />)}
        <rect x={420} y={80} width={760} height={760} fill="none" />
      </g>
      <g clipPath="url(#mkPosterClip)">
        <AsiaExpress x={lerp(1100, 1180, (s % 4) / 4)} y={640} s={0.5} coaches={1} sec={s} />
      </g>
      <defs><clipPath id="mkPosterClip"><rect x={424} y={84} width={752} height={752} /></clipPath></defs>
      <rect x={440} y={690} width={720} height={130} fill="#1f3a6a" stroke={INK} strokeWidth={5} />
      <text x={800} y={750} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill="#fbfaf6">ASIA EXPRESS</text>
      <text x={800} y={800} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={36} fill={P.goldLight}>あじあ · 満鉄</text>
      <Fig x={1360} y={1000} scale={0.72} outfit="suit" coat="#e8e4d8" trim={P.crimson} hat="fedora" hatColor="#5a5048" hair="western" hairColor="#8a5a32" holdR="clipboard" rightArm={osc(s, 1.6, 90, 110)} facing={-1} mood="happy" />
      <Fig x={220} y={1000} scale={0.7} outfit="suit" coat="#3a3a40" trim="#2a55b8" hair="western" hairColor="#c8904a" rightArm={osc(s, 2, 120, 145)} mood="surprised" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b189 (a): Man'ei — one of Asia's largest film studios
const manei = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1937 · MAN'EI · MANCHURIA FILM ASSOCIATION" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="MELODRAMAS AND NEWSREELS" o={ramp(c.abs, wf(189, "melodramas") - 0.3)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3240" />
      <path d="M 300 -40 L 700 880 L 1700 880 L 1500 -40 Z" fill="#fff3c4" opacity={0.18} />
      <rect x={700} y={160} width={900} height={520} fill="#e8d8b0" stroke={INK} strokeWidth={6} />
      <text x={1150} y={420} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={160} fill={P.crimson}>滿映</text>
      <rect x={-40} y={880} width={2000} height={240} fill="#5a4a3e" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <line x1={300} y1={640} x2={230} y2={900} /><line x1={300} y1={640} x2={370} y2={900} /><line x1={300} y1={640} x2={300} y2={900} />
        <rect x={210} y={550} width={180} height={100} rx={10} fill="#2a2a2e" />
        {[-40, 40].map((dx) => <g key={dx} transform={`rotate(${s * 120} ${300 + dx} 500)`}><circle cx={300 + dx} cy={500} r={46} fill="#3d4349" /><circle cx={300 + dx + 24} cy={500} r={9} fill="#8a8f96" /></g>)}
      </g>
      <Fig x={480} y={960} scale={0.72} outfit="suit" coat="#5a5048" trim="#2a55b8" hair="parted" facing={-1} rightArm={osc(s, 0.6, 80, 110)} lean={10} />
      <Fig x={1000} y={960} scale={0.74} outfit="qipao" coat="#b8322b" trim="#f2c41f" hair="bob" rightArm={osc(s, 1.2, 120, 150)} leftArm={40} mood="surprised" />
      <Fig x={1300} y={960} scale={0.74} outfit="suit" coat="#2a3550" trim={P.crimson} hair="parted" rightArm={95} facing={-1} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b189 (b): "Harmony of Five Races" under the "Kingly Way"
const fiveRaces = (c: Ctx) => {
  const s = c.sec;
  const races: [string, Record<string, unknown>][] = [
    ["JAPANESE", { outfit: "suit", coat: "#3a3a40", trim: P.crimson, hair: "parted" }],
    ["MANCHU", { outfit: "gown", coat: "#6f86b8", trim: "#e9dcc0", hat: "skullcap", hair: "queue" }],
    ["HAN CHINESE", { outfit: "peasant", coat: "#4f6a8a", trim: "#3a2a1c", hair: "western" }],
    ["MONGOL", { outfit: "deel", coat: "#3a6fb0", trim: P.gold, hat: "fur", hatColor: "#c43a2e" }],
    ["KOREAN", { outfit: "gown", coat: "#f1ede2", trim: "#3a6fb0", hair: "bun" }],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={1035} text="UNDER THE 'KINGLY WAY' (王道)" o={ramp(c.abs, wf(189, "Kingly") - 0.3)} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#f2c41f" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M 960 1300 L ${-200 + i * 200} -40 L ${-100 + i * 200} -40 Z`} fill="#ffd84a" opacity={0.5} />)}
      <rect x={460} y={100} width={1000} height={200} rx={14} fill={P.cream} stroke={INK} strokeWidth={6} />
      <text x={960} y={210} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={100} fill={P.crimson}>五族協和</text>
      <text x={960} y={276} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>'HARMONY OF FIVE RACES'</text>
      <rect x={-40} y={860} width={2000} height={300} fill="#c8a060" stroke={INK} strokeWidth={5} />
      {races.map(([label, l], i) => {
        const at = i === 1 ? wf(189, "Manchu", 2) : wf(189, ["Japanese", "Manchu", "Han", "Mongol", "Korean"][i]);
        const k = ramp(c.abs, Math.min(at - 0.3, c.from + 0.3 + i * 0.35), 0.4);
        const x = 300 + i * 330;
        return (
          <g key={label} opacity={k}>
            <Fig x={x} y={900} scale={0.72} {...(l as object)} mood="happy" rightArm={osc(s, 1.4, 120, 150, i)} leftArm={osc(s, 1.4, 150, 120, i)} />
            <rect x={x - 110} y={930} width={220} height={46} rx={8} fill={P.cream} stroke={INK} strokeWidth={4} />
            <text x={x} y={963} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>{label}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b190–b191: a convincing stage set — until you walk behind the flats
const behindFlats = (c: Ctx) => {
  const s = c.sec;
  const k = ramp(c.abs, wf(191, "behind") - 0.4, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<Tag x={960} y={150} text={k < 0.5 ? "AN EXTRAORDINARILY CONVINCING STAGE SET" : "…UNTIL YOU WALKED BEHIND THE FLATS"} o={1} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a2e28" />
      {/* the painted front — slides away to show its back */}
      <g transform={`translate(${-k * 1200} 0)`}>
        <rect x={200} y={240} width={1520} height={620} fill="url(#mkDay)" stroke={INK} strokeWidth={6} />
        <Ministry x={960} y={860} s={0.8} />
      </g>
      <g opacity={k}>
        {/* the back of the flats: bare timber struts; officers backstage */}
        {[400, 800, 1200, 1600].map((x) => <g key={x} stroke={INK} strokeWidth={6}><rect x={x - 14} y={240} width={28} height={620} fill="#9a7a4a" /><line x1={x} y1={500} x2={x + 160} y2={860} stroke="#9a7a4a" strokeWidth={20} /></g>)}
        <rect x={200} y={240} width={1520} height={30} fill="#9a7a4a" stroke={INK} strokeWidth={5} />
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#5a3a22" stroke={INK} strokeWidth={5} />
      <g opacity={k}>
        <Fig x={620} y={980} scale={0.76} {...look("itagaki")} holdR="clipboard" rightArm={osc(s, 1.6, 80, 110)} mood="sly" />
        <Fig x={1300} y={980} scale={0.76} {...look("jpSoldier")} holdR="hammer" rightArm={osc(s, 0.8, 90, 150)} facing={-1} lean={8} mood="stern" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b192: the Two-Track State
const twoTrack = (c: Ctx) => {
  const s = c.sec;
  const chart = ramp(c.abs, wf(192, "General") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="THE 'TWO-TRACK STATE'" o={ramp(c.abs, wf(192, "Two-Track") - 0.3)} size={32} />
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#d8ccb0" />
      {/* the front office: figurehead minister; the adjoining office: the vice-minister who writes the laws */}
      <rect x={60} y={260} width={640} height={640} fill="#e8dcc0" stroke={INK} strokeWidth={6} />
      <rect x={700} y={260} width={760} height={640} fill="#c8d8e0" stroke={INK} strokeWidth={6} />
      <rect x={680} y={560} width={40} height={340} fill="#6a4a2a" stroke={INK} strokeWidth={4} />
      <text x={380} y={320} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>MINISTER (FRONT DESK)</text>
      <text x={1080} y={320} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>VICE-MINISTER (NEXT DOOR)</text>
      <g stroke={INK} strokeWidth={5}>
        <rect x={220} y={720} width={320} height={36} rx={6} fill="#8a5a2b" />
        <rect x={880} y={720} width={420} height={36} rx={6} fill="#8a5a2b" />
        <rect x={1180} y={640} width={90} height={80} fill="#c8a050" />
        <text x={1225} y={695} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={900} fontSize={40} fill={INK} stroke="none">¥</text>
      </g>
      <Fig x={380} y={880} scale={0.74} {...CN_MINISTER} pose="sit" rightArm={osc(s, 3, 20, 30)} nod={10} />
      <Fig x={1000} y={880} scale={0.74} {...JP_VICE} pose="sit" holdR="brush" rightArm={osc(s, 0.6, 60, 85)} />
      {/* the chain of command */}
      <g opacity={chart}>
        <rect x={1180} y={60} width={400} height={80} rx={10} fill={P.cream} stroke={INK} strokeWidth={5} />
        <text x={1380} y={112} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>GENERAL AFFAIRS BOARD</text>
        <rect x={1180} y={-40} width={400} height={0} fill="none" />
        <path d="M 1320 600 L 1380 160" stroke={P.crimson} strokeWidth={10} fill="none" />
        <rect x={1620} y={180} width={260} height={80} rx={10} fill="#8f8150" stroke={INK} strokeWidth={5} />
        <text x={1750} y={230} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill="#fbfaf6">KWANTUNG ARMY</text>
        <path d="M 1580 110 L 1700 180" stroke={P.crimson} strokeWidth={10} fill="none" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b194: white rice for Japanese only — "economic criminals"
const rice = (c: Ctx) => {
  const s = c.sec;
  const caught = ramp(c.abs, wf(194, "arrested") - 0.6, 0.8);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="IN THE WAR YEARS" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="WHITE RICE: FOR JAPANESE RESIDENTS ONLY" o={ramp(c.abs, wf(194, "white") - 0.2)} size={28} />
      {caught > 0 && <Tag x={1250} y={1035} text="'ECONOMIC CRIMINALS'" o={caught} size={30} />}
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8b090" />
      <rect x={-40} y={840} width={2000} height={320} fill="#8a6a4a" stroke={INK} strokeWidth={5} />
      <g stroke={INK} strokeWidth={5}>
        <rect x={300} y={720} width={620} height={30} rx={6} fill="#7a4a26" />
        <path d="M 460 720 Q 460 660 520 660 L 600 660 Q 660 660 660 720 Z" fill="#fbfaf6" />
        <path d="M 480 670 Q 560 630 640 670" fill="#fbfaf6" />
        <path d="M 700 720 Q 700 680 750 680 L 800 680 Q 850 680 850 720 Z" fill="#c8904a" />
      </g>
      <text x={560} y={630} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>WHITE RICE</text>
      <text x={775} y={660} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={22} fill={INK}>SORGHUM</text>
      <Fig x={360} y={880} scale={0.66} {...HAN("#4f6a8a")} pose="sit" rightArm={osc(s, 1, 70, 90)} mood={caught > 0.3 ? "surprised" : "happy"} />
      <Fig x={860} y={880} scale={0.6} {...HAN("#a65a4a")} outfit="jacketW" hair="bun" pose="sit" rightArm={60} mood={caught > 0.3 ? "worried" : "calm"} />
      <Fig x={lerp(1900, 1260, Math.min(1, s / 3))} y={980} scale={0.78} outfit="uniform" coat="#2a2a3a" trim={P.crimson} hat="peaked" hatColor="#2a2a3a" hatBand={P.crimson} holdR="none" rightArm={caught > 0 ? 95 : 20} facing={-1} walk={s < 3 ? s * 4 : undefined} mood="angry" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b195: a gilded cage
const gildedCage = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 560]} over={<>
      <Tag x={960} y={150} text="A CRAMPED PALACE · THE PROMISED NEW ONE NEVER CAME" o={ramp(c.abs, wf(195, "cramped"))} size={26} />
      <Tag x={960} y={1035} text="A GILDED CAGE" o={ramp(c.abs, wf(195, "gilded") - 0.2)} size={34} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a4a4a" />
      <rect x={-40} y={880} width={2000} height={280} fill="#3a2a2a" />
      <g stroke={INK} strokeWidth={6}>
        <path d="M 640 880 L 640 420 Q 960 160 1280 420 L 1280 880 Z" fill="none" stroke={P.gold} strokeWidth={10} />
        {Array.from({ length: 9 }, (_, i) => <line key={i} x1={680 + i * 70} y1={880} x2={680 + i * 70} y2={340 - Math.sin((i / 8) * Math.PI) * 120 + 80} stroke={P.gold} strokeWidth={8} />)}
        <rect x={620} y={860} width={680} height={40} fill={P.goldDeep} />
        <circle cx={960} cy={250} r={26} fill={P.gold} />
      </g>
      <Fig x={960} y={860} scale={0.86} {...KANGDE} rightArm={osc(s, 2.6, 20, 60)} nod={6} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b196: Yoshioka — reads his mail, screens visitors, scripts his words
const minder = (c: Ctx) => {
  const s = c.sec;
  const phase = c.abs > wf(196, "instructing") - 0.4 ? 2 : c.abs > wf(196, "screening") - 0.3 ? 1 : 0;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={960} y={150} text="YOSHIOKA YASUNORI · ALWAYS AT HIS SIDE" o={ramp(c.abs, wf(196, "Yoshioka"))} size={28} />
      <Tag x={960} y={1035} text={["READS HIS LETTERS", "SCREENS HIS VISITORS", "TELLS HIM WHAT TO SAY"][phase]} o={ramp(c.abs, wf(196, "reading") - 0.2)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c23a2e" />
      <rect x={-40} y={860} width={2000} height={300} fill="#d8b46a" stroke={INK} strokeWidth={5} />
      <Fig x={720} y={980} scale={0.92} {...KANGDE} rightArm={phase === 2 ? 20 : 40} mood="worried" look={1} />
      <Fig x={1020} y={980} scale={0.9} {...YOSHIOKA} holdR={phase === 0 ? "papers" : "none"} rightArm={phase === 0 ? 110 : phase === 1 ? 92 : 30} facing={phase === 1 ? 1 : -1} lean={phase === 2 ? 16 : 0} nod={phase === 2 ? -8 : 0} />
      {phase === 1 && <Fig x={lerp(1500, 1700, ramp(c.abs, wf(196, "screening"), 2))} y={980} scale={0.78} outfit="gown" coat="#5a7a6a" trim="#e9dcc0" hat="skullcap" hair="queue" holdR="papers" rightArm={60} facing={1} walk={s * 4} mood="worried" />}
      {phase === 2 && <Bubble x={1080} y={300} w={520} lines={["'SAY THIS", "TO THE CABINET'"]} tx={1080} ty={640} o={popIn(c.abs, wf(196, "instructing") - 0.4)} />}
    </Stage>
  );
};

// ---------------------------------------------------------------- b197: Wanrong — isolated, watched, opium
const wanrongRoom = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[860, 600]} over={<Tag x={960} y={1035} text="EMPRESS WANRONG · WATCHED DAY AND NIGHT · OPIUM ADDICTION" o={ramp(c.abs, c.from + 0.6)} size={24} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3040" />
      <rect x={1300} y={240} width={300} height={360} fill="#5a6a7a" stroke={INK} strokeWidth={6} />
      <g opacity={0.8}>
        <circle cx={1450} cy={400 + Math.sin(s) * 4} r={60} fill="#1d1712" />
        <rect x={1380} y={460} width={140} height={140} fill="#1d1712" />
      </g>
      <rect x={-40} y={860} width={2000} height={300} fill="#2a2228" />
      <g stroke={INK} strokeWidth={5}>
        <rect x={600} y={800} width={180} height={24} rx={5} fill="#6a4020" />
        <line x1={612} y1={824} x2={608} y2={900} strokeWidth={8} />
        <line x1={768} y1={824} x2={772} y2={900} strokeWidth={8} />
        <rect x={860} y={760} width={220} height={24} rx={5} fill="#6a4020" />
        <line x1={960} y1={784} x2={960} y2={880} strokeWidth={8} />
        <line x1={880} y1={752} x2={1060} y2={740} stroke="#5a3a22" strokeWidth={8} />
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={1000 + i * 20 + Math.sin(s + i) * 10} cy={700 - i * 40 - ((s * 20) % 40)} r={14 + i * 6} fill="#9a9aa2" opacity={0.4} />)}
      <Fig x={690} y={880} scale={0.82} {...WANRONG} pose="sit" nod={16} leftArm={20} rightArm={30} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b198: Tokyo 1940 — Amaterasu made Manchukuo's founding deity
const amaterasu = (c: Ctx) => {

  const push = ramp(c.abs, wf(198, "demoting") - 0.4, 1.4);
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="1940" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={760} y={150} text="AMATERASU · MADE MANCHUKUO'S FOUNDING DEITY" o={ramp(c.abs, wf(198, "Amaterasu"))} size={26} />
      <Tag x={760} y={1035} text="HIS QING ANCESTORS · DEMOTED" o={push} size={26} />
      <Narrator c={c} mood="surprised" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      {/* torii gate */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={520} y={260} width={50} height={620} fill="#d1262c" />
        <rect x={1020} y={260} width={50} height={620} fill="#d1262c" />
        <path d="M 420 250 Q 795 210 1170 250 L 1170 290 Q 795 250 420 290 Z" fill="#d1262c" />
        <rect x={480} y={340} width={630} height={34} fill="#d1262c" />
        <rect x={760} y={374} width={70} height={96} fill={P.gold} />
        <circle cx={795} cy={420} r={24} fill="#fbfaf6" />
      </g>
      <rect x={-40} y={880} width={2000} height={280} fill="#b8a888" stroke={INK} strokeWidth={5} />
      <Fig x={800} y={960} scale={0.86} {...KANGDE} lean={26} nod={16} rightArm={20} mood="worried" />
      {[1240, 1420].map((x) => <Fig key={x} x={x} y={970} scale={0.72} outfit="suit" coat="#24222a" trim="#5a5a64" hair="parted" beard="moustache" rightArm={20} facing={-1} mood="smug" />)}
      {/* the Qing ancestral tablets, pushed to the side */}
      <g transform={`translate(${-push * 70} ${push * 30}) rotate(${-push * 8} 220 700)`} stroke={INK} strokeWidth={4}>
        {[0, 1, 2].map((i) => <rect key={i} x={160 + i * 60} y={600} width={46} height={150} rx={6} fill={P.gold} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b200: 1936 — the technocrat arrives
const arrives = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="XINJING STATION · 1936" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={150} text="TO RUN THE INDUSTRIAL FIVE-YEAR PLAN" o={ramp(c.abs, wf(200, "Industrial") - 0.4)} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#c8d8e4" />
      <g stroke={INK} strokeWidth={5}>
        <path d="M -40 200 L 1960 200 L 1960 260 L -40 260 Z" fill="#6a7a8a" />
        {[200, 700, 1200, 1700].map((x) => <rect key={x} x={x - 12} y={260} width={24} height={460} fill="#5a6a7a" />)}
      </g>
      <AsiaExpress x={1700} y={720} s={0.6} coaches={2} />
      <Rails y={720} />
      <rect x={-40} y={780} width={2000} height={380} fill="#b8aa96" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(1000, 760, Math.min(1, s / 5))} y={980} scale={0.9} {...KISHI} holdR="suitcase" rightArm={8} walk={s < 5 ? s * 4 : undefined} />
      <Fig x={420} y={980} scale={0.76} {...look("jpSoldier")} holdR="none" rightArm={150} leftArm={14} mood="stern" />
    </Stage>
  );
};

export const p11: Shot[] = [
  { b: 186, kind: "draw", note: "Inside a sealed carriage: cool air streams from a ceiling duct; Chinese and Japanese passengers sit comfortably as the landscape slides by; EVEN THIRD CLASS", draw: aircon },
  { b: 187, kind: "draw", note: "The panoramic observation car: passengers in armchairs read and chat; a waiter carries a dish to a dining table", draw: observation },
  { b: 188, kind: "draw", note: "A yellow travel poster ASIA EXPRESS · あじあ · 満鉄 with the train under a red sun; foreign visitors admire it; host explains", draw: poster },
  { b: 189, kind: "draw", note: "Man'ei film studio: camera on a tripod, the 滿映 set, a director gesturing, actors performing; MELODRAMAS AND NEWSREELS", draw: manei },
  { b: 189, at: wf(189, "Gozoku") - 0.3, kind: "draw", note: "A gold-ray poster scene: 五族協和 'HARMONY OF FIVE RACES'; Japanese, Manchu, Han Chinese, Mongol and Korean figures appear and wave; UNDER THE 'KINGLY WAY'", draw: fiveRaces, sfx: [[0.2, "pin"], [0.35, "pin"], [0.5, "pin"], [0.65, "pin"], [0.8, "pin"]] },
  { b: 190, kind: "draw", note: "A painted city flat on a stage slides away to show bare timber struts behind, Itagaki with a clipboard and a soldier hammering; …UNTIL YOU WALKED BEHIND THE FLATS", draw: behindFlats },
  { b: 192, kind: "draw", note: "Two offices: a Chinese figurehead minister nods at the front desk; next door a Japanese vice-minister writes the laws beside the money; red lines up to GENERAL AFFAIRS BOARD → KWANTUNG ARMY; host explains", draw: twoTrack },
  { b: 193, kind: "card", note: "Host card: Japanese residents got extraterritorial privileges, higher wages, better rations, separate schools", title: "JAPANESE RESIDENTS GOT…", host: "r", mood: "grumpy", body: { list: ["extraterritorial privileges", "higher wages · better rations", "separate schools"] } },
  { b: 194, kind: "draw", note: "A Chinese family at a table with a bowl of white rice and a bowl of sorghum; a policeman walks in and points; 'ECONOMIC CRIMINALS'", draw: rice },
  { b: 195, kind: "draw", note: "Puyi in his uniform stands inside a giant golden birdcage in a dim room; A GILDED CAGE", draw: gildedCage },
  { b: 196, kind: "draw", note: "Yoshioka at Puyi's side: reads his letters, turns away a visitor, then whispers 'SAY THIS TO THE CABINET'", draw: minder },
  { b: 197, kind: "draw", note: "Wanrong sits alone in a dim room, a long pipe on a side table, smoke drifting; a silhouette watches at the window", draw: wanrongRoom },
  { b: 198, kind: "draw", note: "1940: Puyi bows at a red torii shrine between Japanese officials; the Qing ancestral tablets slide to the side; AMATERASU · FOUNDING DEITY; host explains", draw: amaterasu },
  { b: 199, kind: "close", note: "Host: beneath the clean streets ran a ruthless economic engine", heading: "BENEATH THE CLEAN STREETS: AN ENGINE", mood: "grumpy" },
  { b: 200, kind: "draw", note: "Xinjing station, 1936: a sharp-suited technocrat with a suitcase steps off the Asia Express; a soldier salutes; TO RUN THE INDUSTRIAL FIVE-YEAR PLAN", draw: arrives },
];
