// Part 1 (0:00–2:30): chapter 0 "The tarmac at Shenyang" (cold open) + the start of the title (b23 runs on into Part 2).
// Bean scenes ("draw" shots) — every figure acts (user rule, 10 Taiping). Motif: Manchukuo as a stage set / blueprint.
import React from "react";
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { Bean } from "../../../kit/Bean";
import { MANCHUKUO, PL } from "../kit";
import {
  AsiaExpress, CJK, Chip, Cloud, Fig, INK, Ministry, Narrator, Plane, Rain, RifleDown, Stage, Tag, Terminal, Tree,
  lerp, look, osc, popIn, ramp, wf,
} from "../draw";

// ---------------------------------------------------------------- shared looks + small props
const PUYI_COAT = { ...look("puyiCoat"), holdR: "none" as const };
const CREW = { ...look("jpSoldier"), holdR: "none" as const, hat: "fieldcap" as const };
const PARA = look("sovietPara");
const GUARD = look("jpSoldier");

const Ground: React.FC<{ y?: number }> = ({ y = 770 }) => (
  <g>
    <rect x={-40} y={y - 70} width={2000} height={500} fill="#7fa266" />
    <rect x={-40} y={y} width={2000} height={150} fill="#8a8f94" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 11 }, (_, i) => <rect key={i} x={i * 200 - 20} y={y + 68} width={110} height={12} fill="#f1ede2" />)}
  </g>
);
const StormSky: React.FC<{ sec: number }> = ({ sec }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkStorm)" />
    <Cloud x={260 + sec * 6} y={170} s={1.5} c="#c9d2da" />
    <Cloud x={1500 - sec * 5} y={130} s={1.8} c="#bcc6cf" />
    <Cloud x={900 + sec * 4} y={300} s={1.1} c="#d4dbe1" />
  </g>
);

/** a rubber stamp that slams in at absolute time `a` */
const Slam: React.FC<{ now: number; a: number; x: number; y: number; text: string; color?: string; rot?: number; size?: number }> = ({ now, a, x, y, text, color = P.crimson, rot = -8, size = 64 }) => {
  if (now < a) return null;
  const k = Math.min(1, (now - a) / 0.22);
  const sc = lerp(1.8, 1, k);
  const w = text.length * size * 0.72 + 60;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${sc})`} opacity={Math.min(1, k * 1.4)}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={12} fill="#fff" fillOpacity={0.55} stroke={color} strokeWidth={9} />
      <text x={0} y={size * 0.3} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={color}>
        {text}
      </text>
    </g>
  );
};

const Suitcase: React.FC<{ x: number; y: number; w?: number; h?: number; c?: string }> = ({ x, y, w = 120, h = 70, c = "#7a3a1c" }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <rect x={x - w / 2} y={y - h} width={w} height={h} rx={9} fill={c} />
    <line x1={x - w / 2} y1={y - h * 0.62} x2={x + w / 2} y2={y - h * 0.62} stroke="#3a1c0c" strokeWidth={4} />
    <path d={`M ${x - 16} ${y - h} Q ${x - 16} ${y - h - 16} ${x} ${y - h - 16} Q ${x + 16} ${y - h - 16} ${x + 16} ${y - h}`} fill="none" strokeWidth={5} />
    {[-1, 1].map((k) => <rect key={k} x={x + k * (w / 2 - 22) - 6} y={y - h - 4} width={12} height={14} fill={P.gold} strokeWidth={2.5} />)}
  </g>
);

const WallClock: React.FC<{ x: number; y: number; sec: number; speed?: number }> = ({ x, y, sec, speed = 1 }) => (
  <g stroke={INK} strokeWidth={5} strokeLinecap="round">
    <circle cx={x} cy={y} r={62} fill="#fbf6e6" />
    {Array.from({ length: 12 }, (_, i) => {
      const a = (i * Math.PI) / 6;
      return <line key={i} x1={x + Math.sin(a) * 48} y1={y - Math.cos(a) * 48} x2={x + Math.sin(a) * 56} y2={y - Math.cos(a) * 56} strokeWidth={4} />;
    })}
    <line x1={x} y1={y} x2={x + Math.sin(sec * 0.6 * speed) * 46} y2={y - Math.cos(sec * 0.6 * speed) * 46} strokeWidth={5} />
    <line x1={x} y1={y} x2={x + Math.sin(1 + sec * 0.05 * speed) * 30} y2={y - Math.cos(1 + sec * 0.05 * speed) * 30} strokeWidth={8} />
    <circle cx={x} cy={y} r={6} fill={INK} />
  </g>
);

/** wooden waiting room with a window onto the rainy airfield */
const WaitingRoom: React.FC<{ sec: number; plane?: boolean }> = ({ sec, plane = true }) => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#b8864f" />
    {Array.from({ length: 22 }, (_, i) => <line key={i} x1={i * 92} y1={-40} x2={i * 92} y2={800} stroke="#9a6a3a" strokeWidth={4} />)}
    <rect x={1060} y={180} width={700} height={400} fill="url(#mkStorm)" stroke={INK} strokeWidth={8} />
    <g clipPath="url(#wrWin)">
      <rect x={1060} y={470} width={700} height={110} fill="#8a8f94" />
      {plane && <Plane x={1420} y={455} s={0.34} facing={-1} mark="jp" body="#c2c6ba" sec={sec} />}
      <Rain sec={sec} n={50} o={0.4} />
    </g>
    <defs>
      <clipPath id="wrWin">
        <rect x={1060} y={180} width={700} height={400} />
      </clipPath>
    </defs>
    <line x1={1410} y1={180} x2={1410} y2={580} stroke={INK} strokeWidth={8} />
    <line x1={1060} y1={380} x2={1760} y2={380} stroke={INK} strokeWidth={8} />
    <rect x={-40} y={800} width={2000} height={320} fill="#7a5232" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 12 }, (_, i) => <line key={i} x1={i * 180} y1={800} x2={i * 180 - 60} y2={1080} stroke="#5a3a22" strokeWidth={4} />)}
  </g>
);

// ---------------------------------------------------------------- b0: the airfield, August 1945
const airfield = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1} z1={1.08} focus={[1150, 640]} over={<>
      <Chip text="AUGUST 1945 · NORTHEAST CHINA" o={ramp(c.abs, c.from + 0.4)} />
      <Narrator c={c} enter={false} mood="smug" />
    </>}>
      <StormSky sec={s} />
      <Ground />
      <Terminal x={330} y={770} s={0.95} />
      <Plane x={1150} y={640} s={0.78} facing={-1} mark="jp" body="#c2c6ba" sec={s} />
      {/* ground crew: one refuels at the wing, one wheels a cart of luggage to the plane, one signals */}
      <path d={`M 1240 640 Q 1300 760 1370 840`} fill="none" stroke="#2a2a2e" strokeWidth={10} />
      <Fig x={1380} y={880} scale={0.7} {...CREW} facing={-1} lean={10} rightArm={osc(s, 1.4, 60, 80)} leftArm={70} mood="stern" />
      <Fig x={lerp(560, 860, Math.min(1, s / 8))} y={900} scale={0.72} {...CREW} walk={s * 5} rightArm={60} leftArm={60} lean={10} mood="calm" />
      <Suitcase x={lerp(640, 940, Math.min(1, s / 8))} y={900} w={110} h={60} />
      <Fig x={1560} y={900} scale={0.7} {...CREW} facing={-1} rightArm={osc(s, 1.1, 120, 160)} leftArm={osc(s, 1.1, 160, 120)} mood="calm" />
      <Rain sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b1: in the terminal, a nervous man in round glasses
const terminal = (c: Ctx) => {
  const s = c.sec;
  const officerX = 1500 + Math.sin(s * 0.7) * 160;
  return (
    <Stage c={c} z0={1.0} z1={1.1} focus={[640, 640]} over={<Tag x={640} y={1010} text="39 YEARS OLD · ROUND GLASSES" o={ramp(c.abs, wf(1, "thirty-nine-year-old"))} size={24} />}>
      <WaitingRoom sec={s} />
      <WallClock x={420} y={240} sec={s} />
      {/* he fiddles with his coat: arms up to the collar and down again, head down */}
      <Fig x={640} y={930} scale={1.15} {...PUYI_COAT} leftArm={osc(s, 1.6, 95, 125)} rightArm={osc(s, 1.6, 125, 95)} nod={osc(s, 3.2, -4, 6)} look={1} />
      {/* a Japanese officer paces at the window */}
      <Fig x={officerX} y={900} scale={0.8} {...look("yoshioka")} holdR="none" facing={Math.cos(s * 0.7) > 0 ? 1 : -1} walk={s * 5} rightArm={20} leftArm={20} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b2: the suitcases — pearls, jade seals, scrolls
const suitcases = (c: Ctx) => {
  const s = c.sec;
  const items: [string, number, number][] = [
    ["PEARLS", wf(2, "pearls"), 520],
    ["JADE SEALS", wf(2, "jade"), 960],
    ["SCROLLS", wf(2, "scrolls"), 1400],
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 600]} over={<Tag x={960} y={1030} text="THE QING DYNASTY · 1644–1912" o={ramp(c.abs, wf(2, "dynasty"))} size={26} />}>
      <WaitingRoom sec={s} plane={false} />
      <rect x={-40} y={-40} width={2000} height={1160} fill="#000" opacity={0.12} />
      {/* open trunk */}
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={560} y={700} width={800} height={200} rx={14} fill="#7a3a1c" />
        <path d="M 560 700 L 620 520 L 1300 520 L 1360 700 Z" fill="#5a2a14" />
        <rect x={590} y={720} width={740} height={160} rx={8} fill="#c94a3a" />
      </g>
      {items.map(([label, at, x]) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={label} transform={`translate(${x} 300) scale(${k})`} stroke={INK} strokeWidth={5}>
            <circle r={130} fill={P.cream} />
            {label === "PEARLS" &&
              Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2;
                return <circle key={i} cx={Math.cos(a) * 62} cy={Math.sin(a) * 40 + 6} r={16} fill="#f6f2ea" strokeWidth={3.5} />;
              })}
            {label === "JADE SEALS" && (
              <g>
                <rect x={-50} y={-10} width={100} height={70} rx={8} fill="#5fbf8a" />
                <path d="M -30 -10 Q -36 -70 0 -76 Q 36 -70 30 -10 Z" fill="#7fd6a4" />
                <rect x={-40} y={30} width={80} height={26} fill={P.crimson} strokeWidth={3} />
              </g>
            )}
            {label === "SCROLLS" &&
              [-40, 0, 40].map((dx, i) => (
                <g key={dx} transform={`rotate(${-20 + i * 20})`}>
                  <rect x={dx - 14} y={-80} width={28} height={150} fill="#f3e2b4" />
                  <rect x={dx - 20} y={-88} width={40} height={12} rx={5} fill="#7a4a22" />
                  <rect x={dx - 20} y={66} width={40} height={12} rx={5} fill="#7a4a22" />
                </g>
              ))}
            <rect x={-130} y={140} width={260} height={50} rx={10} fill={P.cream} strokeWidth={4} />
            <text y={177} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK} stroke="none">
              {label}
            </text>
          </g>
        );
      })}
      <Fig x={300} y={960} scale={0.95} {...PUYI_COAT} pose="kneel" facing={1} lean={14} rightArm={osc(s, 1.3, 70, 100)} leftArm={osc(s, 1.3, 95, 70)} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b3–b4: waiting for the next plane, bound for Japan
const waiting = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.04} z1={1.0} focus={[900, 640]} over={<Tag x={1410} y={130} text="BOUND FOR JAPAN" o={ramp(c.abs, wf(4, "Japan"))} />}>
      <WaitingRoom sec={s} />
      <WallClock x={420} y={240} sec={s} speed={6} />
      <Suitcase x={600} y={930} w={150} h={96} />
      <Fig x={600} y={930} scale={1.05} {...PUYI_COAT} pose="sit" rightArm={osc(s, 2.6, 100, 112)} leftArm={20} nod={8} look={1} mood="worried" />
      {/* the officer at the window watches the sky; a clerk brings a telegram */}
      <Fig x={1300} y={900} scale={0.82} {...look("yoshioka")} holdR="none" facing={1} leftArm={140} rightArm={140} mood="stern" />
      <Fig x={lerp(2000, 1640, Math.min(1, s / 3))} y={920} scale={0.78} {...look("jpSoldier")} holdR="papers" rightArm={70} facing={-1} walk={s < 3 ? s * 6 : undefined} mood="worried" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b5: unfamiliar engines through the clouds
const engines = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 4.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 400]} over={<Tag x={1400} y={980} text="UNFAMILIAR ENGINES" o={ramp(c.abs, wf(5, "unfamiliar"))} />}>
      <StormSky sec={s} />
      {[0, 1, 2].map((i) => (
        <Plane key={i} x={lerp(-260 - i * 180, 900 + i * 360, k)} y={220 + i * 120} s={0.36 - i * 0.04} facing={1} mark="su" body="#8f9a72" sec={s} tilt={4} gear={false} />
      ))}
      <Cloud x={420} y={320} s={2.2} c="#cfd7de" />
      <Cloud x={1300} y={240} s={1.6} c="#c3ccd4" />
      <rect x={-40} y={880} width={2000} height={300} fill="#7fa266" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={1000} scale={0.7} {...CREW} facing={1} rightArm={150} leftArm={20} look={1} nod={-14} mood="surprised" />
      <Fig x={620} y={1010} scale={0.68} {...CREW} facing={1} walk={s * 9} lean={14} rightArm={osc(s, 0.5, 20, 80)} leftArm={osc(s, 0.5, 80, 20)} mood="surprised" />
      <Rain sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b6: the Soviet transports land without asking
const landing = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 3.6);
  const ease = 1 - (1 - k) * (1 - k);
  const px = lerp(-300, 760, ease);
  const py = lerp(330, 640, Math.min(1, k * 1.5));
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[900, 640]} over={<Tag x={1300} y={1010} text="NO PERMISSION ASKED" o={ramp(c.abs, wf(6, "without"))} />}>
      <StormSky sec={s} />
      <Ground />
      <Plane x={1540} y={640} s={0.62} facing={-1} mark="jp" body="#c2c6ba" />
      <Plane x={px} y={py} s={0.74} facing={1} mark="su" body="#8f9a72" sec={s} tilt={lerp(-6, 0, Math.min(1, k * 1.5))} />
      {/* the ground crew scatter */}
      <Fig x={lerp(1200, 1950, Math.min(1, s / 4))} y={910} scale={0.7} {...CREW} walk={s * 11} lean={14} rightArm={osc(s, 0.5, 20, 90)} leftArm={osc(s, 0.5, 90, 20)} mood="surprised" />
      <Fig x={lerp(1360, 2100, Math.min(1, s / 4.4))} y={930} scale={0.7} {...CREW} walk={s * 11 + 1} lean={14} rightArm={osc(s, 0.5, 90, 20)} leftArm={osc(s, 0.5, 20, 90)} mood="surprised" />
      <Rain sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b7: out of the hatches, submachine guns raised
const hatches = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[700, 700]} over={<Tag x={1240} y={400} text="RED ARMY AIRBORNE TROOPS" o={ramp(c.abs, wf(7, "Red"))} />}>
      <StormSky sec={s} />
      <Ground />
      <Plane x={560} y={640} s={0.8} facing={1} mark="su" body="#8f9a72" />
      <rect x={430} y={608} width={56} height={66} fill="#1d1d22" stroke={INK} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => {
        const t0 = 0.3 + i * 0.75;
        const run = Math.max(0, s - t0);
        if (s < t0) return null;
        return (
          <Fig key={i} x={lerp(460, 1730 - i * 210, Math.min(1, run / (2.6 - i * 0.35)))} y={900 + (i % 2) * 30} scale={0.78} {...PARA} walk={run < 2.6 - i * 0.35 ? run * 9 : undefined} lean={run < 2.6 - i * 0.35 ? 10 : 0} rightArm={run < 2.6 - i * 0.35 ? 40 : 75} mood={i % 2 ? "angry" : "stern"} />
        );
      })}
      <Rain sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b8–b9: the terminal surrounded; the guards lay down their arms
const surrounded = (c: Ctx) => {
  const s = c.sec;
  const lay = ramp(c.abs, wf(9, "put"), 1.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 700]} over={<>
      <Tag x={960} y={210} text="THE TERMINAL IS SURROUNDED" o={ramp(c.abs, wf(8, "surrounded"))} />
      <Tag x={960} y={1030} text="NO FIGHT" o={ramp(c.abs, wf(9, "without"))} />
    </>}>
      <StormSky sec={s} />
      <Ground />
      <Terminal x={960} y={770} s={0.95} />
      {[260, 470, 1450, 1660].map((x, i) => (
        <Fig key={x} x={x} y={900 + (i % 2) * 34} scale={0.74} {...PARA} facing={x < 960 ? 1 : -1} rightArm={75} walk={s < 1.4 ? s * 8 + i : undefined} mood="stern" />
      ))}
      {/* two guards kneel and lay their rifles on the ground */}
      {[790, 1130].map((x, i) => (
        <g key={x}>
          <Fig x={x} y={940} scale={0.76} {...GUARD} facing={i ? -1 : 1} pose={lay > 0.3 ? "kneel" : "stand"} lean={lay * 16} holdR={lay < 0.85 ? "rifle" : "none"} rightArm={lerp(12, 40, lay)} mood="worried" />
          {lay >= 0.85 && <RifleDown x={x + (i ? -120 : 120)} y={936} s={0.62} />}
        </g>
      ))}
      <Rain sec={s} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b10–b11: the man in the glasses steps forward — Puyi
const stepsForward = (c: Ctx) => {
  const s = c.sec;
  const k = Math.min(1, s / 2.4);
  return (
    <Stage c={c} z0={1} z1={1.04} focus={[960, 700]} over={<Tag x={960} y={1040} text="AISIN-GIORO PUYI" o={ramp(c.abs, wf(11, "Aisin-Gioro"))} size={32} />}>
      <StormSky sec={s} />
      <Ground y={820} />
      <Terminal x={960} y={820} s={1.15} />
      <Fig x={300} y={960} scale={0.8} {...PARA} facing={1} rightArm={60} mood="stern" />
      <Fig x={1620} y={960} scale={0.8} {...PARA} facing={-1} rightArm={60} mood="stern" />
      <Fig x={960} y={lerp(830, 990, k)} scale={lerp(0.6, 1.0, k)} {...PUYI_COAT} walk={s < 2.4 ? s * 4 : undefined} leftArm={lerp(14, 8, k)} rightArm={s > 2.8 ? 150 : 14} mood="worried" />
      <Rain sec={s} o={0.25} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b12: twice the Son of Heaven (1908–12, and 12 days in 1917)
const Throne: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <path d="M -150 0 L -150 -330 Q -150 -380 -100 -380 L 100 -380 Q 150 -380 150 -330 L 150 0 Z" fill="#d8a32a" />
    <path d="M -110 -120 L 110 -120 L 110 -300 Q 0 -340 -110 -300 Z" fill="#b8322b" />
    <rect x={-170} y={-130} width={340} height={40} rx={8} fill="#e8b83a" />
    <rect x={-190} y={-20} width={380} height={30} rx={6} fill="#a8781e" />
  </g>
);
const twice = (c: Ctx) => {
  const panels: [number, string, string, number][] = [
    [500, "1908–1912", "AGE 2 TO 6", c.from + 0.1],
    [1420, "1917", "RESTORED FOR 12 DAYS", c.from + 1.3],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={120} text="SON OF HEAVEN — TWICE" o={ramp(c.abs, wf(12, "Twice"))} size={34} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill={P.parch} />
      {panels.map(([x, year, sub, at]) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={year} transform={`translate(${x} 600) scale(${k}) translate(${-x} -600)`}>
            <rect x={x - 400} y={200} width={800} height={720} rx={18} fill="#7a1f1a" stroke={INK} strokeWidth={8} />
            <Throne x={x} y={800} s={1} />
            <Bean x={x} y={700} scale={0.62} {...look("puyiChild")} pose="sit" mood={year === "1917" ? "calm" : "worried"} rightArm={year === "1917" ? osc(c.sec, 1.4, 90, 130) : 20} />
            <Fig x={x - 300} y={900} scale={0.46} {...look("farmerCN")} outfit="official" coat="#1f2d5c" hat="official" holdR="none" pose="kneel" lean={34} nod={18} mood="calm" />
            <Fig x={x + 300} y={900} scale={0.46} facing={-1} {...look("farmerCN")} outfit="official" coat="#3a2f5c" hat="official" holdR="none" pose="kneel" lean={34} nod={18} mood="calm" />
            <rect x={x - 220} y={930} width={440} height={64} rx={10} fill={P.cream} stroke={INK} strokeWidth={5} />
            <text x={x} y={975} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>{year}</text>
            <text x={x} y={1030} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.crimsonDeep}>{sub}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b13 (start): Emperor Kangde of Manchukuo
const PalaceHall: React.FC = () => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#c23a2e" />
    {[160, 520, 1400, 1760].map((x) => <rect key={x} x={x - 40} y={-40} width={80} height={900} fill="#8f1f18" stroke={INK} strokeWidth={5} />)}
    <rect x={-40} y={-40} width={2000} height={120} fill={P.gold} stroke={INK} strokeWidth={5} />
    <rect x={-40} y={860} width={2000} height={260} fill="#d8b46a" stroke={INK} strokeWidth={5} />
    <rect x={640} y={820} width={640} height={60} fill="#a8781e" stroke={INK} strokeWidth={5} />
  </g>
);
const Orchid: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 60 }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse key={a} cx={Math.sin((a * Math.PI) / 180) * r * 0.45} cy={-Math.cos((a * Math.PI) / 180) * r * 0.45} rx={r * 0.32} ry={r * 0.5} fill={P.gold} transform={`rotate(${a} ${Math.sin((a * Math.PI) / 180) * r * 0.45} ${-Math.cos((a * Math.PI) / 180) * r * 0.45})`} />
    ))}
    <circle r={r * 0.22} fill={P.goldDeep} />
  </g>
);
const kangde = (c: Ctx) => {
  const s = c.sec;
  return (
    <Stage c={c} z0={1.08} z1={1} focus={[960, 560]} over={<Chip text="EMPEROR KANGDE · 1934–1945" o={ramp(c.abs, wf(13, "Kangde"))} />}>
      <PalaceHall />
      <Orchid x={960} y={190} r={80} />
      <Throne x={960} y={830} s={1.05} />
      <Bean x={960} y={720} scale={0.78} {...look("puyiKangde")} pose="sit" holdR="none" rightArm={osc(s, 2.4, 20, 60)} mood="calm" />
      {/* his minder stands at his shoulder; two guards present arms */}
      <Fig x={1290} y={900} scale={0.78} {...look("yoshioka")} facing={-1} lean={8} holdR="clipboard" rightArm={70} nod={-6} />
      <Fig x={420} y={960} scale={0.72} {...GUARD} rightArm={30} mood="stern" />
      <Fig x={1600} y={960} scale={0.72} {...GUARD} facing={-1} rightArm={30} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b14: most of the world refused to recognize it
const notRecognized = (c: Ctx) => {
  const s = c.sec;
  const turn = c.abs > wf(14, "refused");
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Slam now={c.abs} a={wf(14, "recognize") + 0.1} x={1240} y={250} text="NOT RECOGNIZED" size={70} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e9e2cf" />
      <circle cx={1240} cy={560} r={220} fill="#7fc0e8" stroke={INK} strokeWidth={6} />
      <path d="M 1100 470 Q 1180 420 1240 480 Q 1300 540 1380 500 L 1400 620 Q 1300 680 1200 640 Q 1120 610 1080 560 Z" fill="#8cc46a" stroke={INK} strokeWidth={4} />
      <rect x={-40} y={860} width={2000} height={260} fill="#9a6a42" stroke={INK} strokeWidth={5} />
      <Fig x={420} y={960} scale={0.9} {...look("puyiKangde")} holdR="flagMK" rightArm={osc(s, 1.6, 140, 160)} mood={turn ? "worried" : "smug"} />
      {[980, 1180, 1380, 1580].map((x, i) => (
        <Fig key={x} x={x} y={960} scale={0.72} outfit="suit" coat={["#2b2f3a", "#3a2f2b", "#2f3a2b", "#33313a"][i]} trim={["#2a55b8", P.crimson, "#e8c040", "#5a5a64"][i]} hair="western" hairColor={["#5a4030", "#9a948a", "#2a201a", "#8a5a32"][i]}
          facing={-1} leftArm={14} rightArm={turn ? 96 : 14} mood={turn ? "stern" : "calm"} nod={turn ? -6 : 0} lean={turn ? -6 : 0} />
      ))}
    </Stage>
  );
};

// ---------------------------------------------------------------- b15: 1932–1945, a political illusion — the curtain opens on a painted country
const Backdrop: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g stroke={INK} strokeWidth={5}>
    <rect x={x} y={y} width={w} height={h} fill="#8fd0f0" />
    <rect x={x} y={y + h * 0.62} width={w} height={h * 0.38} fill="#f2c41f" />
    {[0.12, 0.3, 0.52, 0.72].map((fx, i) => (
      <rect key={fx} x={x + w * fx} y={y + h * (0.32 + (i % 2) * 0.08)} width={w * 0.12} height={h * (0.3 - (i % 2) * 0.08)} fill="#f6efe0" />
    ))}
    <path d={`M ${x + w * 0.38} ${y + h * 0.3} L ${x + w * 0.47} ${y + h * 0.2} L ${x + w * 0.56} ${y + h * 0.3} Z`} fill="#2f7a6a" />
    <rect x={x + w * 0.4} y={y + h * 0.3} width={w * 0.14} height={h * 0.32} fill="#e8d8b0" />
    <text x={x + w / 2} y={y + h * 0.86} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={h * 0.13} fill={INK} stroke="none">
      MANCHUKUO
    </text>
  </g>
);
const curtain = (c: Ctx) => {
  const s = c.sec;
  const open = ramp(c.abs, c.from + 0.6, 3.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 520]} over={<>
      <Chip text="1932 – 1945" o={ramp(c.abs, c.from + 0.2)} />
      <Tag x={960} y={1030} text="ONE OF HISTORY'S BOLDEST POLITICAL ILLUSIONS" o={ramp(c.abs, wf(15, "illusions") - 0.6)} size={26} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a1d24" />
      <Backdrop x={260} y={150} w={1400} h={640} />
      <rect x={-40} y={790} width={2000} height={330} fill="#7a4a26" stroke={INK} strokeWidth={6} />
      {[0, 1].map((side) => {
        const w = lerp(760, 180, open);
        const x = side ? 1960 - w : -40;
        return (
          <g key={side}>
            <rect x={x} y={-40} width={w} height={860} fill="#b8202a" stroke={INK} strokeWidth={6} />
            {Array.from({ length: 6 }, (_, i) => <line key={i} x1={x + (w * (i + 0.5)) / 6} y1={-40} x2={x + (w * (i + 0.5)) / 6} y2={820} stroke="#8a141c" strokeWidth={5} />)}
          </g>
        );
      })}
      <rect x={-40} y={-40} width={2000} height={110} fill="#8a141c" stroke={INK} strokeWidth={6} />
      {/* stagehands in army uniform haul the curtain ropes */}
      <Fig x={150} y={980} scale={0.78} {...look("ishiwara")} holdR="none" facing={-1} lean={osc(s, 1.2, 4, 18)} rightArm={osc(s, 1.2, 130, 160)} leftArm={osc(s, 1.2, 160, 130)} />
      <Fig x={1770} y={980} scale={0.78} {...look("itagaki")} holdR="none" facing={1} lean={osc(s, 1.2, 18, 4)} rightArm={osc(s, 1.2, 160, 130)} leftArm={osc(s, 1.2, 130, 160)} />
    </Stage>
  );
};

// ---------------------------------------------------------------- b16: officers, railway magnates, architects build a country from scratch
const mapPath = (cx: number, cy: number, sc: number) =>
  MANCHUKUO[0].map(([lon, lat], i) => `${i ? "L" : "M"} ${(cx + (lon - 125) * sc).toFixed(1)} ${(cy - (lat - 46) * sc * 1.25).toFixed(1)}`).join(" ") + " Z";
const Blueprint: React.FC = () => (
  <g>
    <rect x={-40} y={-40} width={2000} height={1160} fill="#1f4f8f" />
    {Array.from({ length: 34 }, (_, i) => <line key={`v${i}`} x1={i * 60} y1={-40} x2={i * 60} y2={1120} stroke="#4a7ab8" strokeWidth={1.5} />)}
    {Array.from({ length: 20 }, (_, i) => <line key={`h${i}`} x1={-40} y1={i * 60} x2={1960} y2={i * 60} stroke="#4a7ab8" strokeWidth={1.5} />)}
  </g>
);
const builders = (c: Ctx) => {
  const s = c.sec;
  const build = ramp(c.abs, wf(16, "manufactured"), 2.6);
  const crew: [number, string, number, React.ReactNode][] = [
    [330, "ROGUE ARMY OFFICERS", wf(16, "rogue"),
      <Fig x={330} y={960} scale={0.82} {...look("ishiwara")} holdR="hammer" rightArm={osc(s, 0.8, 100, 160)} leftArm={60} lean={6} />],
    [960, "RAILWAY MAGNATES", wf(16, "corporate"),
      <Fig x={960} y={980} scale={0.82} outfit="suit" coat="#3a3a40" trim="#2a55b8" hair="parted" mood="smug" pose="kneel" lean={20} holdR="hammer" rightArm={osc(s, 0.7, 60, 110)} leftArm={50} />],
    [1590, "MODERNIST ARCHITECTS", wf(16, "architects"),
      <Fig x={1590} y={960} scale={0.82} outfit="suit" coat="#5a5048" trim={P.crimson} hair="parted" glasses mood="happy" holdR="papers" rightArm={osc(s, 2, 110, 135)} leftArm={110} />],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04} over={crew.map(([x, label, at]) => <Tag key={label} x={x} y={1040} text={label} o={ramp(c.abs, at)} size={24} />)}>
      <Blueprint />
      <g opacity={build}>
        <path d={mapPath(960, 380, 34)} fill={P.gold} fillOpacity={0.85} stroke="#fbfaf6" strokeWidth={6} strokeDasharray={build < 1 ? "18 10" : undefined} />
        <text x={980} y={400} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={54} fill={INK}>MANCHUKUO</text>
        <text x={980} y={450} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>A NATION-STATE, FROM SCRATCH</text>
      </g>
      {crew.map(([x, label, , fig], i) => <g key={label} opacity={ramp(c.abs, c.from + i * 0.25, 0.4)}>{fig}</g>)}
      {/* the rail the magnate is laying */}
      <g opacity={ramp(c.abs, wf(16, "corporate"))} stroke={INK} strokeWidth={4}>
        <rect x={760} y={984} width={400} height={14} fill="#8a9096" />
        {[790, 870, 950, 1030, 1110].map((x) => <rect key={x} x={x} y={996} width={34} height={20} fill="#7a5a3a" />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b17: a brand-new capital out of bare steppe
const capital = (c: Ctx) => {
  const s = c.sec;
  const grow = ramp(c.abs, c.from + 0.4, 2.4);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[1000, 600]} over={<Tag x={1000} y={170} text="XINJING · 'NEW CAPITAL'" o={ramp(c.abs, wf(17, "capital"))} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
      <Cloud x={300} y={160} s={1.1} />
      <rect x={-40} y={700} width={2000} height={420} fill="#c9b86a" stroke={INK} strokeWidth={5} />
      <g transform={`translate(0 700) scale(1 ${grow}) translate(0 -700)`}>
        <Ministry x={1000} y={700} s={0.8} />
      </g>
      {/* a crane swings a beam; workers haul and dig */}
      <g stroke={INK} strokeWidth={6}>
        <line x1={1560} y1={700} x2={1560} y2={240} stroke="#e8a83a" strokeWidth={14} />
        <line x1={1380} y1={260} x2={1700} y2={260} stroke="#e8a83a" strokeWidth={12} />
        <line x1={lerp(1420, 1640, (Math.sin(s) + 1) / 2)} y1={262} x2={lerp(1420, 1640, (Math.sin(s) + 1) / 2)} y2={420} strokeWidth={3} />
        <rect x={lerp(1420, 1640, (Math.sin(s) + 1) / 2) - 60} y={420} width={120} height={20} fill="#8a9096" />
      </g>
      <Fig x={360} y={920} scale={0.78} {...look("laborer")} lean={osc(s, 0.9, 6, 30)} rightArm={osc(s, 0.9, 150, 60)} leftArm={osc(s, 0.9, 150, 60)} />
      <Fig x={620} y={930} scale={0.78} {...look("laborer")} holdR="none" coat="#5a7a4a" walk={s * 5} rightArm={150} leftArm={150} lean={6} />
      <Fig x={1700} y={940} scale={0.74} outfit="suit" coat="#5a5048" trim={P.crimson} hair="parted" glasses holdR="papers" rightArm={110} facing={-1} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b18: the fastest air-conditioned express in Asia
const express = (c: Ctx) => {
  const s = c.sec;
  const x = lerp(-400, 2700, Math.min(1, s / 4.2));
  return (
    <Stage c={c} z0={1} z1={1.03} over={<Tag x={960} y={160} text="ASIA EXPRESS · 1934 · AIR-CONDITIONED" o={ramp(c.abs, wf(18, "air-conditioned") - 0.3)} size={30} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#bcd8ec" />
      <path d="M -40 620 Q 400 560 900 610 Q 1400 650 1960 580 L 1960 1120 L -40 1120 Z" fill="#f4f8fb" stroke={INK} strokeWidth={5} />
      {[200, 700, 1300, 1750].map((tx) => <Tree key={tx} x={tx} y={640} s={0.5} c="#3f7a5a" />)}
      <rect x={-40} y={790} width={2000} height={60} fill="#cfd6dc" />
      <AsiaExpress x={x} y={840} s={0.62} sec={s * 2} coaches={3} />
      <rect x={-40} y={834} width={2000} height={14} fill="#8a9096" stroke={INK} strokeWidth={3} />
      {Array.from({ length: 70 }, (_, i) => {
        const sx = ((i * 211 - s * 260) % 2000 + 2000) % 2000 - 40;
        const sy = ((i * 97 + s * 120) % 1120) - 40;
        return <circle key={i} cx={sx} cy={sy} r={i % 3 ? 4 : 6} fill="#fff" opacity={0.85} />;
      })}
      {[...Array(5)].map((_, i) => <line key={i} x1={x - 700 - i * 160} y1={700 + i * 18} x2={x - 980 - i * 160} y2={700 + i * 18} stroke="#fff" strokeWidth={6} opacity={0.7} strokeLinecap="round" />)}
    </Stage>
  );
};

// ---------------------------------------------------------------- b19: film studios selling a five-race utopia
const FilmCamera: React.FC<{ x: number; y: number; sec: number }> = ({ x, y, sec }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round">
    <line x1={x} y1={y} x2={x - 70} y2={y + 260} />
    <line x1={x} y1={y} x2={x + 70} y2={y + 260} />
    <line x1={x} y1={y} x2={x} y2={y + 260} />
    <rect x={x - 90} y={y - 90} width={180} height={100} rx={10} fill="#2a2a2e" />
    <path d={`M ${x + 90} ${y - 70} L ${x + 150} ${y - 90} L ${x + 150} ${y - 10} L ${x + 90} ${y - 30} Z`} fill="#3d4349" />
    {[-40, 40].map((dx) => (
      <g key={dx} transform={`rotate(${sec * 120} ${x + dx} ${y - 140})`}>
        <circle cx={x + dx} cy={y - 140} r={46} fill="#3d4349" />
        {[0, 120, 240].map((a) => <circle key={a} cx={x + dx + Math.cos((a * Math.PI) / 180) * 24} cy={y - 140 + Math.sin((a * Math.PI) / 180) * 24} r={9} fill="#8a8f96" strokeWidth={3} />)}
      </g>
    ))}
  </g>
);
const studio = (c: Ctx) => {
  const s = c.sec;
  const actors: Record<string, unknown>[] = [
    { outfit: "suit", coat: "#3a3a40", trim: P.crimson, hair: "parted" },
    { outfit: "gown", coat: "#6f86b8", trim: "#e9dcc0", hat: "skullcap", hair: "queue" },
    { outfit: "peasant", coat: "#4f6a8a", trim: "#3a2a1c", hair: "western" },
    { outfit: "deel", coat: "#3a6fb0", trim: P.gold, hat: "fur", hatColor: "#c43a2e" },
    { outfit: "gown", coat: "#f1ede2", trim: "#3a6fb0", hair: "bun" },
  ];
  return (
    <Stage c={c} z0={1} z1={1.05} over={<>
      <Tag x={1180} y={1035} text="THE MYTH OF A FIVE-RACE UTOPIA" o={ramp(c.abs, wf(19, "myth"))} size={26} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#3a3240" />
      <path d="M 300 -40 L 620 880 L 1820 880 L 1700 -40 Z" fill="#fff3c4" opacity={0.2} />
      <rect x={560} y={120} width={1220} height={500} fill="#f2c41f" stroke={INK} strokeWidth={6} />
      <text x={1170} y={330} textAnchor="middle" fontFamily={CJK} fontWeight={900} fontSize={150} fill={P.crimson}>五族協和</text>
      <text x={1170} y={430} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={46} fill={INK}>"HARMONY OF FIVE RACES"</text>
      <rect x={-40} y={880} width={2000} height={240} fill="#5a4a3e" stroke={INK} strokeWidth={5} />
      {actors.map((a, i) => (
        <Fig key={i} x={760 + i * 205} y={950} scale={0.66} {...(a as object)} mood="happy" leftArm={osc(s, 1.2, 120, 150, i)} rightArm={osc(s, 1.2, 150, 120, i)} />
      ))}
      <FilmCamera x={260} y={640} sec={s} />
      <Fig x={420} y={960} scale={0.74} outfit="suit" coat="#5a5048" trim="#2a55b8" hair="parted" facing={-1} holdR="none" rightArm={osc(s, 0.6, 80, 110)} lean={10} mood="calm" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b20: a palace, an orchid crest, an army …
const gifts = (c: Ctx) => {
  const s = c.sec;
  const show: [string, number, number][] = [["A PALACE", wf(20, "palace"), 420], ["A GOLDEN ORCHID CREST", wf(20, "orchid"), 960], ["AN ARMY", wf(20, "army"), 1500]];
  return (
    <Stage c={c} z0={1} z1={1.04} over={<>
      <Chip text="CENTRE STAGE: CHINA'S DEPOSED CHILD EMPEROR" o={ramp(c.abs, c.from + 0.2)} />
      <Narrator c={c} mood="happy" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a1d24" />
      <rect x={-40} y={760} width={2000} height={360} fill="#7a4a26" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={120 + i * 210} cy={800} r={14} fill="#ffe7a0" stroke={INK} strokeWidth={3} />)}
      <path d="M 960 -40 L 640 860 L 1280 860 Z" fill="#fff3c4" opacity={0.18} />
      {show.map(([label, at, x]) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={label} transform={`translate(${x} 250) scale(${k})`} stroke={INK} strokeWidth={5}>
            <circle r={130} fill={P.cream} />
            {label === "A PALACE" && (
              <g>
                <rect x={-80} y={-20} width={160} height={80} fill="#c23a2e" />
                <path d="M -110 -20 Q -80 -40 -70 -80 L 70 -80 Q 80 -40 110 -20 Z" fill="#e8b83a" />
                <rect x={-20} y={10} width={40} height={50} fill="#5a2a14" />
              </g>
            )}
            {label === "A GOLDEN ORCHID CREST" && <Orchid x={0} y={-10} r={90} />}
            {label === "AN ARMY" &&
              [-60, 0, 60].map((dx) => <Bean key={dx} x={dx} y={70} scale={0.3} {...GUARD} />)}
            <text y={175} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={30} fill="#f6e7b8" stroke="none">
              {label}
            </text>
          </g>
        );
      })}
      <Fig x={960} y={980} scale={0.78} {...look("puyiKangde")} holdR="none" rightArm={osc(s, 1.8, 120, 150)} leftArm={30} mood="happy" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b20 (end): … but not out of his own front gate
const gate = (c: Ctx) => {
  const s = c.sec;
  const walkK = Math.min(1, s / 2.2);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[1100, 700]} over={<Slam now={c.abs} a={wf(20, "permission") - 0.2} x={1080} y={200} text="JAPANESE PERMISSION ONLY" size={52} rot={-5} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      <rect x={-40} y={-40} width={2000} height={880} fill="#c23a2e" stroke={INK} strokeWidth={5} />
      {Array.from({ length: 30 }, (_, i) => <line key={i} x1={-40} y1={40 + i * 28} x2={1960} y2={40 + i * 28} stroke="#a82a22" strokeWidth={3} />)}
      {/* the front gate */}
      <rect x={1180} y={300} width={520} height={560} fill="#7a1f1a" stroke={INK} strokeWidth={6} />
      <line x1={1440} y1={300} x2={1440} y2={860} stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <circle key={`${r}${k}`} cx={1240 + k * 70} cy={370 + r * 120} r={11} fill={P.gold} stroke={INK} strokeWidth={3} />))}
      {[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <circle key={`b${r}${k}`} cx={1500 + k * 70} cy={370 + r * 120} r={11} fill={P.gold} stroke={INK} strokeWidth={3} />))}
      <path d="M 1140 300 Q 1200 260 1210 210 L 1670 210 Q 1680 260 1740 300 Z" fill="#2f7a6a" stroke={INK} strokeWidth={6} />
      <rect x={-40} y={860} width={2000} height={260} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
      <Fig x={lerp(380, 820, walkK)} y={960} scale={0.95} {...look("puyiKangde")} holdR="none" walk={s < 2.2 ? s * 5 : undefined} rightArm={s > 2.2 ? osc(s, 1.6, 60, 90) : 20} mood={s > 2.4 ? "worried" : "calm"} />
      <Fig x={1150} y={960} scale={0.9} {...look("yoshioka")} facing={-1} holdR="none" rightArm={s > 1.6 ? 92 : 20} leftArm={14} mood="stern" />
      <Fig x={1640} y={960} scale={0.8} {...GUARD} facing={-1} rightArm={14} mood="stern" />
    </Stage>
  );
};

// ---------------------------------------------------------------- b21: behind the marble and the steel, something far darker
const darker = (c: Ctx) => {
  const s = c.sec;
  const lift = ramp(c.abs, wf(21, "darker") - 0.3, 1.8);
  return (
    <Stage c={c} z0={1} z1={1.06} focus={[960, 600]} over={<Tag x={960} y={1030} text="AN UNACCOUNTABLE MILITARY LABORATORY" o={ramp(c.abs, wf(21, "unaccountable"))} size={28} />}>
      {/* behind: a walled compound at dusk — chimney, watchtower, wire (no people shown) */}
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a2a3a" />
      <rect x={-40} y={680} width={2000} height={440} fill="#3a3a32" />
      <rect x={360} y={420} width={1200} height={300} fill="#5a4a44" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={410 + i * 125} y={500} width={50} height={60} fill="#2a2420" stroke={INK} strokeWidth={4} />)}
      <rect x={1380} y={200} width={70} height={230} fill="#4a3a34" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={1415 + i * 30 + s * 4} cy={170 - i * 50} r={30 + i * 10} fill="#6a6a70" opacity={0.5} />)}
      <rect x={-40} y={700} width={2000} height={30} fill="#6a5a50" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M ${i * 50} 700 l 12 -16 l 12 16`} fill="none" stroke="#9a9aa2" strokeWidth={3} />)}
      <Slam now={c.abs} a={wf(21, "laboratory") + 0.1} x={760} y={860} text="SECRET" color="#e33a30" size={60} rot={-6} />
      {/* in front: the showroom flat (ministry + streamlined train), lifted away like stage scenery */}
      <g transform={`translate(0 ${-lift * 1150})`}>
        <rect x={-40} y={-40} width={2000} height={1160} fill="url(#mkDay)" />
        <rect x={-40} y={640} width={2000} height={480} fill="#d8cdb6" stroke={INK} strokeWidth={5} />
        <Ministry x={960} y={660} s={0.8} wall="#ece4d4" />
        <AsiaExpress x={1700} y={820} s={0.45} coaches={2} />
        <rect x={-40} y={814} width={2000} height={12} fill="#8a9096" stroke={INK} strokeWidth={3} />
        <rect x={-40} y={-60} width={2000} height={24} fill="#8a6a42" stroke={INK} strokeWidth={4} />
        {[300, 960, 1620].map((x) => <line key={x} x1={x} y1={-60} x2={x} y2={-1200} stroke={INK} strokeWidth={4} />)}
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b21 (end): what it broke, bankrupted and housed
const fallout = (c: Ctx) => {
  const items: [string, number, number][] = [
    ["BROKE THE LEAGUE OF NATIONS", wf(21, "broke"), 360],
    ["MILLIONS OF JAPANESE DREAMS", wf(21, "bankrupted"), 960],
    ["A SECRET WEAPONS PROGRAM", wf(21, "housed"), 1560],
  ];
  return (
    <Stage c={c} z0={1} z1={1.03}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2b2530" />
      {items.map(([label, at, x], i) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={label} transform={`translate(${x} 470) scale(${k})`}>
            <rect x={-270} y={-330} width={540} height={620} rx={18} fill={P.cream} stroke={INK} strokeWidth={7} />
            {i === 0 && (
              <g stroke={INK} strokeWidth={6}>
                <rect x={-150} y={-160} width={300} height={170} fill="#e9e2cf" />
                <path d="M -180 -160 L 0 -250 L 180 -160 Z" fill="#2a55b8" />
                {[-100, -35, 35, 100].map((dx) => <rect key={dx} x={dx - 14} y={-140} width={28} height={130} fill="#fbfaf6" strokeWidth={4} />)}
                <path d="M -20 -250 L 10 -160 L -16 -100 L 14 -30 L -6 10" fill="none" stroke={P.crimson} strokeWidth={10} />
              </g>
            )}
            {i === 1 && (
              <g>
                <Bean x={-70} y={40} scale={0.5} {...look("settlerMan")} holdR="none" mood="worried" nod={10} />
                <Bean x={70} y={40} scale={0.46} {...look("settlerWoman")} mood="worried" nod={10} />
                <g stroke={INK} strokeWidth={5}>
                  <path d="M -150 -230 L 150 -230 L 120 -170 L -120 -170 Z" fill="#9ccf7a" />
                  <path d="M -10 -232 L 10 -200 L -8 -184 L 12 -168" fill="none" stroke={P.crimson} strokeWidth={8} />
                </g>
              </g>
            )}
            {i === 2 && (
              <g stroke={INK} strokeWidth={6}>
                <rect x={-140} y={-240} width={280} height={260} rx={10} fill="#6d757d" />
                <rect x={-110} y={-210} width={220} height={200} rx={6} fill="#8a9096" />
                <circle cx={70} cy={-110} r={26} fill="#4a4f57" />
                <rect x={-60} y={-160} width={90} height={28} rx={4} fill="#e33a30" strokeWidth={4} />
                <text x={-15} y={-139} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={20} fill="#fff" stroke="none">SEALED</text>
              </g>
            )}
            <text x={0} y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>
              {label.split(" ").slice(0, 2).join(" ")}
            </text>
            <text x={0} y={190} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>
              {label.split(" ").slice(2).join(" ")}
            </text>
            {i === 1 && <text x={0} y={240} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={26} fill={P.crimsonDeep}>— BANKRUPTED</text>}
          </g>
        );
      })}
    </Stage>
  );
};

// ---------------------------------------------------------------- b22: eleven days in August 1945 — the set evaporates
const elevenDays = (c: Ctx) => {
  const s = c.sec;
  const day = Math.min(19, 9 + Math.floor(Math.max(0, s - 0.6) / 0.3));
  const fall = ramp(c.abs, wf(22, "evaporated") - 0.2, 1.6);
  return (
    <Stage c={c} z0={1} z1={1.05} over={<Tag x={960} y={1030} text="9 – 19 AUGUST 1945 · ELEVEN DAYS" o={ramp(c.abs, wf(22, "eleven"))} size={28} />}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#2a1d24" />
      {/* the painted country falls apart into scraps */}
      <g transform={`translate(${960} ${560}) translate(-960 -560)`}>
        {Array.from({ length: 24 }, (_, i) => {
          const col = i % 6, row = Math.floor(i / 6);
          const dx = (col - 2.5) * 40 * fall, dy = fall * fall * (400 + (i % 5) * 120);
          const rot = fall * ((i % 2 ? 1 : -1) * (20 + i * 3));
          return (
            <g key={i} transform={`translate(${dx} ${dy}) rotate(${rot} ${560 + col * 140 + 70} ${220 + row * 120 + 60})`} opacity={1 - fall * 0.6}>
              <rect x={560 + col * 140} y={220 + row * 120} width={140} height={120} fill={row < 2 ? "#8fd0f0" : "#f2c41f"} stroke={INK} strokeWidth={3} />
            </g>
          );
        })}
        <text x={980} y={530} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={70} fill={INK} opacity={1 - fall}>MANCHUKUO</text>
      </g>
      {/* calendar flipping 9 → 19 August */}
      <g transform="translate(260 330)" stroke={INK} strokeWidth={6}>
        <rect x={-120} y={-150} width={240} height={280} rx={14} fill={P.cream} />
        <rect x={-120} y={-150} width={240} height={70} rx={14} fill={P.crimson} />
        <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill="#fff" stroke="none">AUG 1945</text>
        <text x={0} y={70} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={130} fill={INK} stroke="none">{day}</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b23: title — the blueprint stamp
const title = (c: Ctx) => {
  const s = c.sec;
  const stampAt = c.from + 0.5;
  const items: [string, number, number][] = [
    ["A RAILWAY BUILT AN EMPIRE", wf(23, "railway"), 420],
    ["AN EMPIRE BUILT A FAKE COUNTRY", wf(23, "fake"), 960],
    ["ITS EMPEROR ENDED AS A VISITOR", wf(23, "visitor") - 0.6, 1500],
  ];
  return (
    <Stage c={c} z0={1} z1={1.04}>
      <Blueprint />
      <g opacity={0.5} stroke="#cfe2f8" strokeWidth={3} fill="none">
        <circle cx={1700} cy={230} r={120} />
        <line x1={1580} y1={230} x2={1820} y2={230} />
        <line x1={1700} y1={110} x2={1700} y2={350} />
        <path d={`M 1700 230 L ${1700 + Math.cos(s * 0.3) * 110} ${230 + Math.sin(s * 0.3) * 110}`} strokeWidth={5} />
      </g>
      {c.abs >= stampAt && (
        <g transform={`translate(960 330) scale(${lerp(1.6, 1, Math.min(1, (c.abs - stampAt) / 0.25))})`}>
          <rect x={-700} y={-120} width={1400} height={230} rx={18} fill="none" stroke="#fbfaf6" strokeWidth={10} />
          <text x={0} y={46} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={136} fill="#fbfaf6" letterSpacing={8}>MANCHUKUO</text>
        </g>
      )}
      <text x={960} y={540} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={44} fill={P.goldLight} opacity={ramp(c.abs, stampAt + 0.6)}>
        THE EMPIRE JAPAN BUILT FOR CHINA'S LAST EMPEROR
      </text>
      {items.map(([label, at, x]) => {
        const k = popIn(c.abs, at);
        if (k <= 0) return null;
        return (
          <g key={label} transform={`translate(${x} 800) scale(${k})`}>
            <rect x={-250} y={-150} width={500} height={250} rx={16} fill="#f6efe0" stroke={INK} strokeWidth={6} />
            {label.startsWith("A RAILWAY") && (
              <g>
                <rect x={-150} y={-40} width={300} height={12} fill="#8a9096" stroke={INK} strokeWidth={3} />
                <AsiaExpress x={150} y={-34} s={0.22} coaches={1} />
              </g>
            )}
            {label.startsWith("AN EMPIRE") && <path d={mapPath(0, -60, 7)} fill={P.gold} stroke={INK} strokeWidth={4} />}
            {label.startsWith("ITS EMPEROR") && <Bean x={0} y={-10} scale={0.3} {...look("puyiGardener")} holdR="none" walk={s * 4} />}
            <text x={0} y={60} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={24} fill={INK}>{label}</text>
          </g>
        );
      })}
    </Stage>
  );
};

export const p1Spare = { notRecognized, fallout, elevenDays };

export const p1: Shot[] = [
  { b: 0, kind: "draw", note: "Rainy airfield, August 1945: wooden terminal, a Japanese transport idling, ground crew refuel / wheel luggage / signal", draw: airfield },
  { b: 1, kind: "draw", note: "Inside the terminal: a man in round glasses fiddles with his coat; an officer paces at the window; the plane outside", draw: terminal },
  { b: 2, kind: "draw", note: "He kneels at an open trunk: PEARLS, JADE SEALS, SCROLLS pop up; tag THE QING DYNASTY 1644–1912", draw: suitcases, sfx: [[0.3, "card"], [0.5, "card"], [0.7, "card"]] },
  { b: 3, kind: "draw", note: "Waiting: he sits on a suitcase checking his watch, the clock races; officer watches the sky, a clerk brings a telegram; BOUND FOR JAPAN", draw: waiting },
  { b: 5, kind: "draw", note: "Three Soviet transports (red stars) break out of the clouds; ground crew point and run", draw: engines },
  { b: 6, kind: "draw", note: "A Soviet transport lands beside the parked Japanese plane; crew scatter; NO PERMISSION ASKED", draw: landing },
  { b: 7, kind: "draw", note: "Paratroopers spill from the hatch with submachine guns and run in; RED ARMY AIRBORNE TROOPS", draw: hatches },
  { b: 8, kind: "draw", note: "The terminal surrounded by paratroopers; two Japanese guards kneel and lay their rifles down; NO FIGHT", draw: surrounded },
  { b: 10, kind: "draw", note: "The man in glasses walks out of the terminal toward us, raises a hand; AISIN-GIORO PUYI", draw: stepsForward },
  { b: 12, kind: "draw", note: "Two throne panels: 1908–1912 (age 2 to 6) and 1917 (restored for 12 days), officials kowtow; SON OF HEAVEN — TWICE", draw: twice, sfx: [[0.05, "card"], [0.35, "card"]] },
  { b: 13, kind: "draw", note: "Palace hall: Emperor Kangde on the orchid throne, his Japanese minder at his shoulder, guards present arms", draw: kangde },
  {
    b: 13,
    at: wf(13, "Manchukuo") - 0.1,
    kind: "terrain",
    note: "3D map: Manchukuo shaded gold across Manchuria; Xinjing; 40+ MILLION PEOPLE; LARGER THAN FRANCE + GERMANY",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 119.5, lat: 45.6, dist: 3000, pitch: 78 },
      { at: 1, lon: 121.5, lat: 45.9, dist: 2720, pitch: 80 },
    ],
    date: "1932–1945",
    host: "r",
    mood: "smug",
    layers: [
      { region: MANCHUKUO, fill: "rgba(247,189,47,0.42)", stroke: "#ffe08a", at: 0.05 },
      { label: [125.5, 47.4], text: "MANCHUKUO", size: 60, color: "#ffffff", at: 0.1 },
      { city: PL.xinjing, text: "XINJING", capital: true, at: 0.2 },
      { label: [119.6, 45.2], text: "40+ MILLION PEOPLE", size: 44, t: wf(13, "forty") },
      { label: [119.6, 41.6], text: "LARGER THAN FRANCE + GERMANY", size: 38, t: wf(13, "France") },
    ],
  },
  { b: 14, kind: "close", note: "Host: most of the world refused to recognize it", heading: "A REAL COUNTRY? MOST OF THE WORLD SAID NO", mood: "smug" },
  { b: 15, kind: "draw", note: "A theatre: officers haul the ropes, red curtains open on a painted backdrop MANCHUKUO; 1932–1945", draw: curtain },
  { b: 16, kind: "draw", note: "Blueprint: an officer hammers, a railway man lays track, an architect unrolls plans; the country's outline fills in gold", draw: builders, sfx: [[0.1, "pin"], [0.45, "pin"], [0.7, "pin"]] },
  { b: 17, kind: "draw", note: "Bare steppe: a pagoda-roofed ministry rises; a crane swings a beam; labourers dig and carry", draw: capital },
  { b: 18, kind: "draw", note: "The streamlined Asia Express races across the snowy plain; ASIA EXPRESS 1934 AIR-CONDITIONED", draw: express },
  { b: 19, kind: "draw", note: "Film studio: camera cranks, a director points, five actors in five costumes hold hands under 五族協和", draw: studio },
  { b: 20, kind: "draw", note: "Centre stage: Puyi in uniform waves; A PALACE, A GOLDEN ORCHID CREST, AN ARMY pop up", draw: gifts, sfx: [[0.2, "card"], [0.45, "card"], [0.65, "card"]] },
  { b: 20, at: wf(20, "while") - 0.15, kind: "draw", note: "He walks to his own palace gate; his Japanese minder blocks the way; JAPANESE PERMISSION ONLY stamp", draw: gate },
  { b: 21, kind: "draw", note: "The bright showroom (ministry + train) lifts away like scenery, revealing a walled compound with chimney and wire; SECRET", draw: darker },
  { b: 21, at: wf(21, "broke") - 0.3, kind: "card", note: "Host card: what it broke, bankrupted and housed", title: "WHAT IT LEFT BEHIND", host: "r", mood: "grumpy", body: { icons: [["globe", "League broken"], ["wheat", "dreams bankrupted"], ["bomb", "secret weapons"]] } },
  { b: 22, kind: "card", note: "Host card: eleven days in August 1945", title: "THE END", host: "r", mood: "surprised", body: { num: "11 days", caption: "9–19 August 1945", note: "and the whole apparatus evaporated" } },
  { b: 23, kind: "draw", note: "Title on blueprint paper: MANCHUKUO stamp + 'The Empire Japan Built for China's Last Emperor'; three cards: railway, fake country, the visitor", draw: title, sfx: [[0.05, "card"], [0.4, "card"], [0.6, "card"], [0.85, "card"]] },
];
