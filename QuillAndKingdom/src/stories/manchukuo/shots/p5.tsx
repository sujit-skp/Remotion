// Part 5 (10:00–12:30): b78 → b92 — Ishiwara's final war, the fortress economy, the Depression, Itagaki, the plan, and the
// night of 18 September 1931 at Liutiaohu (the charge, the crack, ~1.5 m of rail, the express arrives on time), the guns
// open on Beidaying. Host in about a third of the part.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { MANCHUKUO, PL } from "../kit";
import { Chip, Fig, INK, Narrator, Rails, Sorghum, Stage, SteamTrain, Tag, lerp, look, osc, popIn, ramp, wf } from "../draw";

const ISHIWARA = { ...look("ishiwara") };
const ITAGAKI = { ...look("itagaki"), holdR: "none" as const };
const KAWAMOTO = { ...look("kawamoto") };
const JP = { ...look("jpSoldier") };
const NE = { ...look("neSoldier") };

const NightField: React.FC<{ sec: number; railY?: number }> = ({ sec, railY = 830 }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1920} cy={(i * 97) % 420} r={i % 3 ? 2 : 3.5} fill="#fff" opacity={0.8} />)}
    <circle cx={1640} cy={170} r={56} fill="#f6f0d0" stroke={INK} strokeWidth={4} />
    <rect x={-40} y={640} width={2000} height={500} fill="#24302a" />
    <Sorghum y={railY - 90} night n={38} h={190} sec={sec} />
    <rect x={-40} y={railY - 90} width={2000} height={400} fill="#2c3628" />
  </g>
);

// ---------------------------------------------------------------- b79: a resource-poor island chain
const islands = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={760} y={150} text="A RESOURCE-POOR ISLAND CHAIN" o={ramp(c.abs, wf(79, "resource-poor"))} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5aa0d8" />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M ${(i * 160 + s * 30) % 2000 - 40} ${300 + (i % 5) * 150} q 20 -12 40 0`} fill="none" stroke="#cfe8f8" strokeWidth={4} />)}
      {[[520, 640, 260], [980, 560, 200], [1380, 700, 160], [1700, 520, 110]].map(([x, y, r], i) => (
        <g key={i} stroke={INK} strokeWidth={5}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.32} fill="#9ccf7a" />
          <path d={`M ${x - r * 0.4} ${y - r * 0.15} L ${x} ${y - r * 0.6} L ${x + r * 0.4} ${y - r * 0.15} Z`} fill="#8a7a5a" />
        </g>
      ))}
      {/* an officer turns an empty crate over; another checks an empty sack */}
      <Fig x={470} y={650} scale={0.62} {...JP} holdR="none" rightArm={osc(s, 1.6, 100, 130)} leftArm={osc(s, 1.6, 130, 100)} mood="worried" />
      <g stroke={INK} strokeWidth={4} transform={`rotate(${osc(s, 1.6, -10, 20)} 600 600)`}>
        <rect x={560} y={560} width={90} height={60} fill="#9a6232" />
      </g>
      <Fig x={980} y={570} scale={0.56} {...look("settlerMan")} holdR="none" pose="kneel" lean={20} rightArm={60} leftArm={60} mood="worried" />
      <g stroke={INK} strokeWidth={4}>
        <path d="M 1040 560 Q 1060 520 1090 560 Z" fill="#c8a050" />
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b80: a fortress economy — owned outright
const fortress = (c: Ctx) => {

  const res: [string, number, number, string][] = [
    ["COAL", wf(80, "coal"), 360, "#2a2a2e"],
    ["IRON", wf(80, "iron"), 640, "#a8543a"],
    ["FOOD", wf(80, "food"), 920, "#e8b83a"],
    ["STRATEGIC DEPTH", wf(80, "strategic"), 1240, "#3f7a46"],
  ];
  const stamps: [string, number, number][] = [
    ["NOT LEASED", wf(80, "leased"), 380],
    ["NOT NEGOTIATED", wf(80, "negotiated"), 800],
    ["OWNED OUTRIGHT", wf(80, "owned"), 1240],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Tag x={800} y={130} text="ISHIWARA'S 'FORTRESS ECONOMY'" o={ramp(c.abs, wf(80, "fortress"))} size={30} />
      {stamps.map(([t, at, x], i) => {
        if (c.abs < at) return null;
        const k = Math.min(1, (c.abs - at) / 0.22);
        const red = i === 2;
        return (
          <g key={t} transform={`translate(${x} 860) rotate(-6) scale(${lerp(1.6, 1, k)})`}>
            <rect x={-200} y={-45} width={400} height={84} rx={10} fill="#fff" fillOpacity={0.7} stroke={red ? P.crimson : "#5a5a64"} strokeWidth={8} />
            <text y={16} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill={red ? P.crimson : "#5a5a64"}>{t}</text>
          </g>
        );
      })}
      <Narrator c={c} mood="grumpy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      {/* fortress walls around Manchuria */}
      <g stroke={INK} strokeWidth={6}>
        <rect x={220} y={240} width={1180} height={480} fill="#e8d8a8" />
        {Array.from({ length: 20 }, (_, i) => <rect key={i} x={220 + i * 59} y={210} width={36} height={34} fill="#b9a27a" />)}
        <rect x={220} y={240} width={1180} height={480} fill="none" strokeWidth={14} stroke="#8a7a5a" />
      </g>
      <text x={810} y={320} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={INK}>MANCHURIA</text>
      {res.map(([t, at, x, col]) => {
        const k = popIn(c.abs, at);
        return k > 0 ? (
          <g key={t} transform={`translate(${x} 500) scale(${k})`}>
            <circle r={70} fill={P.cream} stroke={INK} strokeWidth={5} />
            <circle r={36} fill={col} stroke={INK} strokeWidth={4} />
            <text y={115} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={t.length > 8 ? 24 : 30} fill={INK}>{t}</text>
          </g>
        ) : null;
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b81: the Great Depression hits Japan
const depression = (c: Ctx) => {
  const s = c.sec;
  const panels: [string, number, number][] = [["SILK EXPORTS COLLAPSE", c.from + 0.2, 340], ["RURAL FAMINE", wf(81, "famine"), 960], ["RADICAL OFFICERS", wf(81, "radicalized"), 1580]];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Chip text="1929–1931 · THE GREAT DEPRESSION" o={ramp(c.abs, c.from + 0.3)} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3440" />
      {panels.map(([t, at, x], i) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={t} transform={`translate(${x} 560) scale(${k}) translate(${-x} -560)`}>
            <rect x={x - 280} y={180} width={560} height={760} rx={18} fill={P.cream} stroke={INK} strokeWidth={6} />
            <text x={x} y={250} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill={INK}>{t}</text>
            {i === 0 && (
              <g stroke={INK} strokeWidth={4}>
                {[0, 1, 2, 3].map((j) => {
                  const h = [320, 260, 150, 90][j] * Math.min(1, (c.abs - at) / 1.2 + 0.3);
                  return <rect key={j} x={x - 200 + j * 105} y={760 - h} width={80} height={h} fill={j < 2 ? "#8fbf6a" : P.crimson} />;
                })}
                <line x1={x - 230} y1={760} x2={x + 230} y2={760} strokeWidth={5} />
                {["1928", "29", "30", "31"].map((yr, j) => <text key={yr} x={x - 160 + j * 105} y={800} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK} stroke="none">{yr}</text>)}
              </g>
            )}
            {i === 1 && (
              <g>
                <Fig x={x - 80} y={860} scale={0.62} {...look("settlerMan")} holdR="none" mood="worried" nod={10} rightArm={60} leftArm={60} />
                <Fig x={x + 100} y={870} scale={0.5} {...look("settlerWoman")} mood="worried" nod={10} />
                <g stroke={INK} strokeWidth={4}>
                  <path d={`M ${x - 30} 640 Q ${x - 30} 690 ${x + 30} 690 Q ${x + 90} 690 ${x + 90} 640 Z`} fill="#f6efe0" />
                </g>
              </g>
            )}
            {i === 2 && [0, 1].map((j) => (
              <Fig key={j} x={x - 100 + j * 200} y={880} scale={0.6} {...look("jpSoldier")} holdR="none" hat="peaked" hatColor="#8f8150" hatBand={P.crimson} rightArm={osc(s, 0.9, 140, 170, j)} leftArm={20} mood="angry" facing={j ? -1 : 1} />
            ))}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b82: Itagaki Seishirō — the partner
const partners = (c: Ctx) => {
  const s = c.sec;
  const shake = ramp(c.abs, wf(82, "partner") - 0.4, 0.8);
  return (
    <Stage c={c} z0={1.04} z1={1} focus={[960, 640]} over={<>
      <Tag x={1300} y={1035} text="COLONEL ITAGAKI SEISHIRŌ" o={ramp(c.abs, wf(82, "Itagaki"))} size={26} />
      <Tag x={1300} y={150} text="LOGISTICS · SECRET POLITICS" o={ramp(c.abs, wf(82, "logistics"))} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#5a5a4a" />
      <rect x={560} y={100} width={800} height={380} fill="#e8d8a8" stroke={INK} strokeWidth={6} />
      <path d="M 640 380 L 760 260 L 900 320 L 1060 220 L 1220 290" fill="none" stroke={P.crimson} strokeWidth={6} />
      <rect x={-40} y={860} width={2000} height={300} fill="#3a2e24" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(700, 820, shake)} y={980} scale={0.92} {...ISHIWARA} holdR="none" rightArm={lerp(14, 80, shake)} mood="stern" />
      <Fig x={lerp(1240, 1100, shake)} y={980} scale={0.92} {...ITAGAKI} facing={-1} rightArm={lerp(14, 80, shake) + osc(s, 0.4, -3, 3) * shake} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b85: Liutiaohu, 10:20 pm — Kawamoto at the rail
const liutiaohu = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 780]} over={<>
      <Chip text="LIUTIAOHU · 18 SEPTEMBER 1931 · ABOUT 10:20 PM" o={ramp(c.abs, c.from + 0.3)} />
      <Tag x={960} y={1035} text="LIEUTENANT KAWAMOTO SUEMORI" o={ramp(c.abs, wf(85, "Kawamoto"))} size={26} />
    </>}>
      <NightField sec={s} />
      <Rails y={830} night />
      <circle cx={980} cy={826} r={70} fill="url(#mkGlow)" />
      <Fig x={900} y={900} scale={0.92} {...KAWAMOTO} pose="kneel" lean={28} rightArm={osc(s, 1.6, 60, 75)} facing={1} />
      <Fig x={lerp(1560, 1360, Math.min(1, s / 4))} y={920} scale={0.84} {...JP} holdR="lantern" rightArm={60} facing={-1} lean={10} look={-1} mood="worried" walk={s < 4 ? s * 4 : undefined} />
      <Fig x={520} y={930} scale={0.8} {...JP} pose="kneel" holdR="none" lean={10} rightArm={80} facing={1} mood="stern" look={-1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b86: dynamite strapped to the rail — noise, not derailment
const charge = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.08} z1={1.0} focus={[900, 640]} over={<>
      <Tag x={760} y={150} text="MEASURED TO MAKE NOISE — NOT TO DERAIL" o={ramp(c.abs, wf(86, "noise") - 0.4)} size={28} />
      <Tag x={1450} y={1035} text="THE EXPRESS FROM CHANGCHUN · MINUTES AWAY" o={ramp(c.abs, wf(86, "southbound"))} size={22} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#1d2238" />
      <rect x={-40} y={500} width={2000} height={700} fill="#2c3628" />
      {/* a big rail in close-up */}
      <g stroke={INK} strokeWidth={6}>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 360 - 80} y={680} width={200} height={90} rx={6} fill="#4a3a2e" />)}
        <rect x={-40} y={620} width={2000} height={50} fill="#8a9096" />
        <rect x={-40} y={600} width={2000} height={28} fill="#a8aeb4" />
      </g>
      <g stroke={INK} strokeWidth={5} transform="translate(900 600)">
        {[-36, 0, 36].map((dx) => <rect key={dx} x={dx - 16} y={-120} width={32} height={130} rx={10} fill="#c8323a" />)}
        <rect x={-60} y={-80} width={120} height={20} fill="#3a2a1c" />
        <rect x={-60} y={-30} width={120} height={20} fill="#3a2a1c" />
        <path d="M 0 -120 Q 40 -200 200 -220 Q 400 -230 700 -200" fill="none" stroke="#c8a06a" strokeWidth={6} strokeDasharray="14 8" />
      </g>
      <Fig x={560} y={960} scale={1.0} {...KAWAMOTO} holdR="none" pose="kneel" lean={30} rightArm={osc(s, 0.9, 60, 85)} leftArm={osc(s, 0.9, 85, 60)} facing={1} />
      <circle cx={1880} cy={560} r={30 + osc(s, 1.2, 0, 10)} fill="#fff6c8" opacity={0.9} />
      <path d="M 1880 560 L 1500 500 L 1500 620 Z" fill="url(#mkBeam)" opacity={0.6} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b87: the fuse burns — a sharp crack
const crack = (c: Ctx) => {
  const s = c.sec;
  const at = wf(87, "crack");
  const b = ramp(c.abs, at - 0.15, 0.2);
  const fuse = Math.min(1, s / Math.max(0.5, at - c.from));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[980, 780]} over={b > 0 ? <Tag x={960} y={150} text="CRACK!" o={b} size={44} /> : null}>
      <NightField sec={s} />
      <Rails y={830} night />
      <path d={`M ${lerp(1700, 1000, fuse)} 860 L 1700 860`} stroke="#c8a06a" strokeWidth={6} strokeDasharray="14 8" fill="none" />
      {b <= 0 && <circle cx={lerp(1700, 1000, fuse)} cy={860} r={10 + osc(s, 0.2, 0, 6)} fill="#ffd36b" />}
      {b > 0 && (
        <g opacity={1 - Math.max(0, (c.abs - at - 1.2) / 1.2)}>
          <circle cx={980} cy={800} r={80 + b * 140} fill="url(#mkGlow)" />
          {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={980 + Math.cos(i * 1.3) * 60 * b} cy={760 - i * 30 * b} r={40 + i * 10} fill="#8a8490" stroke={INK} strokeWidth={3} opacity={0.85} />)}
        </g>
      )}
      {/* the team ducks into the sorghum */}
      {[0, 1, 2].map((i) => (
        <Fig key={i} x={lerp(1240 + i * 140, 1980 + i * 140, Math.min(1, s / 4))} y={930 + (i % 2) * 20} scale={0.74} {...(i === 0 ? KAWAMOTO : JP)} holdR="none" walk={s * 10 + i} lean={16} rightArm={osc(s, 0.5, 20, 80)} leftArm={osc(s, 0.5, 80, 20)} mood="surprised" facing={1} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b88: barely five feet of rail on one side
const smallDamage = (c: Ctx) => {
  const s = c.sec;
  const tape = ramp(c.abs, wf(88, "five") - 0.4, 1.2);
  return (
    <Stage c={c} z0={1.06} z1={1.0} focus={[960, 640]} over={<>
      <Tag x={960} y={150} text="BY MOST ACCOUNTS · ABOUT 1.5 M (5 FT) OF RAIL" o={ramp(c.abs, wf(88, "five"))} size={28} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a4258" />
      <rect x={-40} y={500} width={2000} height={700} fill="#3a4632" />
      {[0, 1, 2].map((i) => <circle key={i} cx={960 + i * 60 + s * 10} cy={400 - i * 40 - s * 12} r={60 + i * 20} fill="#8a8490" opacity={Math.max(0, 0.5 - s * 0.08)} />)}
      <g stroke={INK} strokeWidth={6}>
        {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 360 - 80} y={680} width={200} height={90} rx={6} fill="#4a3a2e" />)}
        <rect x={-40} y={620} width={800} height={50} fill="#8a9096" />
        <rect x={-40} y={600} width={800} height={28} fill="#a8aeb4" />
        <rect x={1150} y={620} width={850} height={50} fill="#8a9096" />
        <rect x={1150} y={600} width={850} height={28} fill="#a8aeb4" />
        <path d="M 760 600 L 790 590 L 800 640 L 770 670 L 760 670 Z" fill="#6d757d" />
        <path d="M 1150 600 L 1120 612 L 1112 650 L 1150 670 Z" fill="#6d757d" />
      </g>
      {/* a measuring tape across the gap */}
      <g opacity={tape} stroke={INK} strokeWidth={4}>
        <rect x={760} y={540} width={lerp(0, 390, tape)} height={30} fill="#f2c41f" />
        {Array.from({ length: Math.floor(lerp(0, 13, tape)) }, (_, i) => <line key={i} x1={770 + i * 30} y1={540} x2={770 + i * 30} y2={555} strokeWidth={3} />)}
      </g>
      <Fig x={520} y={960} scale={0.86} {...JP} holdR="lantern" rightArm={80} lean={14} nod={10} mood="calm" facing={1} />
      <Fig x={1400} y={960} scale={0.86} {...KAWAMOTO} holdR="none" pose="kneel" lean={20} rightArm={osc(s, 1.4, 60, 80)} facing={-1} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b89: the express thunders over and arrives on schedule
const expressOver = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-600, 2900, Math.min(1, s / 6.5));
  const sway = Math.abs(x - 980) < 300 ? Math.sin(s * 14) * 3 : 0;
  return (
    <Stage c={c} z0={1} z1={1.03} over={<>
      <Tag x={760} y={150} text="THE EXPRESS ROLLED RIGHT OVER IT" o={ramp(c.abs, wf(89, "thundered") - 0.3)} size={28} />
      <Tag x={760} y={1035} text="ARRIVED IN MUKDEN ON SCHEDULE" o={ramp(c.abs, wf(89, "schedule") - 0.8)} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <NightField sec={s} />
      <Rails y={830} night />
      <g transform={`rotate(${sway} ${x - 400} 830)`}>
        <SteamTrain x={x} y={850} s={0.48} sec={s * 2} coaches={4} light />
      </g>
      <Fig x={300} y={980} scale={0.72} {...JP} holdR="none" pose="kneel" rightArm={20} look={1} mood="surprised" facing={1} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b91: "Chinese sabotage" — the heavy guns open fire
const Howitzer: React.FC<{ x: number; y: number; s?: number; fire?: number }> = ({ x, y, s = 1, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-160} y={-60} width={320} height={60} rx={10} fill="#5a6048" />
    <g transform={`rotate(-30) translate(${-fire * 20} 0)`}>
      <rect x={-30} y={-180} width={60} height={200} rx={14} fill="#6a705a" />
      <rect x={-40} y={-200} width={80} height={36} rx={8} fill="#4a5040" />
    </g>
    {[-100, 100].map((dx) => <circle key={dx} cx={dx} cy={0} r={46} fill="#3a3a32" />)}
    {fire > 0 && (
      <g transform="rotate(-30)">
        <circle cx={0} cy={-260} r={60 * fire} fill="#ffd36b" stroke="none" />
        <circle cx={0} cy={-300} r={70 * fire} fill="#cfcfd4" opacity={0.6} stroke="none" />
      </g>
    )}
  </g>
);
const guns = (c: Ctx) => {
  const s = c.sec;
  const firing = c.abs > wf(91, "opened");
  const f1 = firing ? Math.max(0, 1 - ((s * 1.2) % 1.6)) : 0;
  const f2 = firing ? Math.max(0, 1 - ((s * 1.2 + 0.8) % 1.6)) : 0;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={760} y={150} text="THE CLAIM: 'CHINESE SABOTAGE'" o={ramp(c.abs, wf(91, "Claiming"))} size={28} />
      <Tag x={760} y={1035} text="TWO 240-MM GUNS · SECRETLY INSTALLED WEEKS EARLIER" o={ramp(c.abs, wf(91, "240-millimeter") - 0.4)} size={24} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkNight)" />
      <rect x={-40} y={760} width={2000} height={400} fill="#2c3628" />
      {/* Beidaying barracks on the horizon, hit */}
      <g stroke={INK} strokeWidth={5}>
        <rect x={1420} y={560} width={460} height={200} fill="#5a5048" />
        <path d="M 1400 560 L 1650 500 L 1900 560 Z" fill="#3a3430" />
        {firing && <circle cx={1600 + Math.sin(s * 3) * 80} cy={560} r={50 + f2 * 60} fill="url(#mkGlow)" stroke="none" />}
      </g>
      <text x={1650} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#f6e7b8">BEIDAYING BARRACKS</text>
      <Howitzer x={360} y={880} s={0.95} fire={f1} />
      <Howitzer x={820} y={900} s={0.85} fire={f2} />
      <Fig x={560} y={960} scale={0.7} {...JP} holdR="none" lean={osc(s, 1.6, 4, 20)} rightArm={osc(s, 1.6, 60, 120)} leftArm={osc(s, 1.6, 60, 120)} mood="angry" />
      <Fig x={1060} y={970} scale={0.72} {...look("itagaki")} holdR="gunto" rightArm={20} leftArm={osc(s, 2, 90, 110)} facing={1} mood="smug" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b92: several thousand Chinese troops inside the barracks
const barracks = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={150} text="SEVERAL THOUSAND CHINESE TROOPS · UNDER ZHANG XUELIANG" o={ramp(c.abs, wf(92, "several"))} size={26} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3a48" />
      {Array.from({ length: 4 }, (_, r) => <rect key={r} x={-40} y={300 + r * 170} width={2000} height={20} fill="#2a2a32" />)}
      <rect x={-40} y={860} width={2000} height={300} fill="#5a5048" />
      {Array.from({ length: 6 }, (_, i) => (
        <Fig key={i} x={180 + i * 310} y={960 + (i % 2) * 20} scale={0.66} {...NE} mood={i % 2 ? "worried" : "surprised"} look={i % 2 ? 1 : -1}
          rightArm={i % 3 === 0 ? 12 : 20} walk={i % 2 ? s * 4 + i : undefined} />
      ))}
      {Array.from({ length: 8 }, (_, i) => <Fig key={`b${i}`} x={100 + i * 250} y={700} scale={0.4} {...NE} holdR="rifle" rightArm={12} />)}
    </Stage>
  );
};

export const p5: Shot[] = [
  { b: 78, kind: "card", note: "Host card: Ishiwara's prophecy — a final war between East and West, Japan vs the United States", title: "HIS PROPHECY: THE FINAL WAR", host: "r", mood: "surprised", body: { vs: [{ h: "JAPAN", lines: ["'champion of Asia'"], c: P.crimson }, { h: "UNITED STATES", lines: ["'the West'"], c: P.royal }] } },
  { b: 79, kind: "draw", note: "Small islands in a blue sea; an officer turns over an empty crate, a farmer finds an empty sack; A RESOURCE-POOR ISLAND CHAIN", draw: islands },
  { b: 80, kind: "draw", note: "Manchuria as a walled fortress: COAL, IRON, FOOD, STRATEGIC DEPTH pop in; NOT LEASED · NOT NEGOTIATED · OWNED OUTRIGHT stamps; host explains", draw: fortress, sfx: [[0.2, "card"], [0.3, "card"], [0.4, "card"], [0.5, "card"]] },
  { b: 81, kind: "draw", note: "Three panels: SILK EXPORTS COLLAPSE (falling bars 1928–31), RURAL FAMINE (a family with an empty bowl), RADICAL OFFICERS (fists raised)", draw: depression, sfx: [[0.1, "card"], [0.45, "card"], [0.75, "card"]] },
  { b: 82, kind: "draw", note: "Ishiwara and Itagaki step together and shake hands under a map; COLONEL ITAGAKI SEISHIRŌ · LOGISTICS · SECRET POLITICS", draw: partners },
  {
    b: 83,
    kind: "terrain",
    note: "Map: the plan — seize Manchuria (shaded), three times the size of Japan, with barely 10,000 troops",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 119.5, lat: 45.6, dist: 3000, pitch: 78 },
      { at: 1, lon: 121.5, lat: 45.9, dist: 2720, pitch: 80 },
    ],
    host: "r",
    mood: "grumpy",
    date: "1931",
    layers: [
      { region: MANCHUKUO, fill: "rgba(220,59,51,0.38)", stroke: "#ffb3a8", at: 0.05 },
      { label: [125.5, 47.4], text: "MANCHURIA", size: 56, color: "#ffffff", at: 0.08 },
      { label: [120.0, 45.2], text: "3× THE SIZE OF JAPAN", size: 40, t: wf(83, "three") },
      { label: [118.4, 41.0], text: "~10,000 TROOPS", size: 40, t: wf(83, "ten") },
      { city: PL.mukden, text: "MUKDEN", at: 0.3 },
    ],
  },
  { b: 84, kind: "close", note: "Host: all they needed was a spark", heading: "ALL THEY NEEDED: A SPARK", mood: "smug" },
  { b: 85, kind: "draw", note: "Night at Liutiaohu: Kawamoto kneels at the rail, a soldier walks up with a lantern, another keeps watch in the sorghum", draw: liutiaohu },
  { b: 86, kind: "draw", note: "Close-up: three sticks of dynamite strapped to the rail, a fuse running off; Kawamoto ties it; a headlight far off", draw: charge },
  { b: 87, kind: "draw", note: "The fuse burns down the track; a flash and smoke at the rail; CRACK!; the team runs into the sorghum", draw: crack },
  { b: 88, kind: "draw", note: "Smoke clears: a short gap on one rail; a measuring tape across it; BY MOST ACCOUNTS · ABOUT 1.5 M (5 FT) OF RAIL", draw: smallDamage },
  { b: 89, kind: "draw", note: "The lit express thunders over the damaged rail, sways, and rolls on; ARRIVED IN MUKDEN ON SCHEDULE; host explains", draw: expressOver },
  { b: 90, kind: "close", note: "Host: it did not matter — the theater had begun", heading: "IT DID NOT MATTER. THE THEATER HAD BEGUN.", mood: "smug" },
  { b: 91, kind: "draw", note: "Two big 240-mm guns fire into the night toward BEIDAYING BARRACKS; gunners load; Itagaki watches", draw: guns },
  { b: 92, kind: "draw", note: "Inside Beidaying: rows of Chinese soldiers, surprised, reaching for rifles; SEVERAL THOUSAND CHINESE TROOPS", draw: barracks },
];
