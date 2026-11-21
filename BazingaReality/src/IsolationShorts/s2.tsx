// SHORT 2 · "The Squirrel Parade" (McGill, early 1950s). Script: Stories/09 …/shorts/s2/script.txt (user-approved 2026-10-30).
// Word indexes below = s2-words.json (lines start at 0, 29, 51, 68; CTA 80).
// v2 (user, 2026-10-30: same creative way as Short 1 v2 — something new every 2–3 s, camera moves and crossfades, no jarring
// whips, the flying host with his wand):
//   A  "easiest job ever": a cosy room, $20 bills raining, the volunteer in bed, the window flips DAY 1→3, QUIT stamp, the money
//      stops, WHY?, a squirrel peeks out from under the bed; on-screen tag "EASIEST JOB EVER?" from frame 0
//   B  the boring box as a blueprint: white lines draw the McGill cubicle, colour floods in on "boring"; the camera visits the
//      frosted goggles and the cardboard tubes (film: tubes from the elbows past the fingertips), then dives into the goggles
//   C  inside the goggles: a frosted, milky view; dots pop, lines draw, then a parade of squirrels with sacks marches through
//   D  the brain's own cinema: INPUT battery drains, the curtains open on "makes up its own show", Brain with popcorn
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Person } from "../Isolation/lib/cast";
import { Squirrel } from "../Isolation/part4/ch2b";
import { BrainIn, EndCard, Era, FadeEnd, FlyingHost, Layer, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, L, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// camera over a 1080×1920 world: keys [frame, zoom, focusX, focusY], eased between keys, clamped inside the world
type Key = [number, number, number, number];
const camAt = (f: number, keys: Key[]) => {
  let k = keys[0];
  if (f >= keys[keys.length - 1][0]) k = keys[keys.length - 1];
  else {
    for (let i = 0; i < keys.length - 1; i++) {
      const [a, za, xa, ya] = keys[i];
      const [b, zb, xb, yb] = keys[i + 1];
      if (f >= a && f < b) {
        const t = lerp(f, a, b, 0, 1);
        k = [f, za + (zb - za) * t, xa + (xb - xa) * t, ya + (yb - ya) * t];
        break;
      }
    }
  }
  const z = k[1];
  const fx = Math.min(1080 - 540 / z, Math.max(540 / z, k[2]));
  const fy = Math.min(1920 - 960 / z, Math.max(960 / z, k[3]));
  return { transform: `translate(${540 - fx * z}px, ${960 - fy * z}px) scale(${z})`, transformOrigin: "0 0" } as React.CSSProperties;
};

// a squirrel carrying a sack on its back (the McGill report: "squirrels with sacks over their shoulders")
const SackSquirrel: React.FC<{ x: number; y: number; s?: number; phase: number; flip?: boolean }> = ({ x, y, s = 1, phase, flip }) => (
  <g transform={flip ? `translate(${x} 0) scale(-1 1) translate(${-x} 0)` : undefined}>
    <Squirrel x={x} y={y} s={s} phase={phase} />
    <g transform={`translate(${x - 4 * s} ${y - 10 * s - Math.abs(Math.sin(phase)) * 10}) scale(${s * 0.8})`} {...O} strokeWidth={2.6 / s}>
      <path d="M -6 0 Q -30 -6 -26 -30 Q -18 -48 4 -40 Q 18 -30 10 -8 Z" fill="#d8b27a" />
      <path d="M -10 -36 L 2 -46" strokeWidth={3 / s} />
    </g>
  </g>
);

const Bill: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...O} strokeWidth={3}>
    <rect x={-62} y={-30} width={124} height={60} rx={8} fill="#9bdc8e" />
    <rect x={-52} y={-21} width={104} height={42} rx={6} fill="none" stroke="#3f8a5f" strokeWidth={2} />
    <text x={0} y={11} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={30} fill="#2e6b45" stroke="none">$20</text>
  </g>
);

/* ---------------------------------------------------------------- A · the easiest job ever (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const PAY = W(3);
  const QUIT = W(13);
  const WHY = W(17);
  const SQ = W(25);
  const day = f < W(14) ? 1 : Math.min(3, 1 + Math.floor((f - W(14)) / 6));
  const night = f >= W(14) && f < W(14) + 12 && (f - W(14)) % 6 >= 3;
  const money = 1 - lerp(f, QUIT, QUIT + 10, 0, 1);
  const tag = 1 - lerp(f, QUIT - 6, QUIT, 0, 1);
  const peek = lerp(f, SQ - 4, SQ + 8, 0, 1);
  const stamp = f >= QUIT ? lerp(f, QUIT, QUIT + 5, 2.3, 1) : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #fff6e0 0%, #ffe8c2 70%)", overflow: "hidden" }}>
      <Svg>
        {/* falling money (behind everything) */}
        {Array.from({ length: 14 }, (_, k) => {
          const y = ((f * (5 + random(`by${k}`) * 3) + random(`bo${k}`) * 1700) % 1700) + 40;
          const x = 80 + random(`bx${k}`) * 920 + Math.sin(f / 12 + k) * 30;
          return <g key={k} opacity={money * 0.95}><Bill x={x} y={y} r={Math.sin(f / 9 + k * 2) * 35} s={0.8 + random(`bs${k}`) * 0.4} /></g>;
        })}
        {/* the wall: pay slip, window with the day counter */}
        <g {...O} strokeWidth={5}>
          <rect x={90} y={570} width={290} height={330} rx={16} fill="#fff" />
          <rect x={720} y={570} width={250} height={220} rx={14} fill={night ? "#2b3f7a" : "#8fe0ff"} />
          <path d="M 845 570 L 845 790 M 720 680 L 970 680" strokeWidth={5} />
        </g>
        {night ? <circle cx={790} cy={625} r={26} fill="#f2f4ff" stroke={P.navy} strokeWidth={4} /> : <circle cx={790} cy={625} r={30} fill={P.yellow} stroke={P.navy} strokeWidth={4} />}
        <g transform="translate(845 830)">
          <rect x={-80} y={-26} width={160} height={52} rx={26} fill={P.navy} />
          <text x={0} y={12} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={32} fill="#fff" stroke="none" letterSpacing="2">DAY {day}</text>
        </g>
        <text x={235} y={625} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={28} fill={P.navy} stroke="none" letterSpacing="3">PAY SLIP</text>
        <text x={235} y={665} textAnchor="middle" fontFamily={UI} fontSize={24} fill={P.navy} stroke="none">Volunteer · do nothing</text>
        <rect x={130} y={695} width={210} height={110} rx={14} fill={P.yellow} stroke={P.navy} strokeWidth={4} />
        <text x={235} y={780} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={84} fill={P.navy} stroke="none">$20</text>
        <text x={235} y={860} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={28} fill={P.navy} stroke="none">PER DAY</text>
        {f >= QUIT && (
          <g transform={`translate(240 858) rotate(-12) scale(${stamp * 0.8})`}>
            <rect x={-130} y={-56} width={260} height={112} rx={16} fill="#ffffffdd" stroke={P.coral} strokeWidth={9} />
            <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={86} fill={P.coral} stroke="none">QUIT</text>
          </g>
        )}
        {/* floor + bed + the volunteer lying down */}
        <rect x={-10} y={1560} width={1100} height={380} fill="#e0a96d" stroke={P.navy} strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M ${-10 + k * 290} 1560 L ${-90 + k * 290} 1930`} stroke="#c98d52" strokeWidth={4} />)}
        <rect x={160} y={1300} width={760} height={70} rx={20} fill="#f1f5f9" stroke={P.navy} strokeWidth={5} />
        <rect x={150} y={1220} width={30} height={300} rx={10} fill="#8a6f5a" stroke={P.navy} strokeWidth={4} />
        <rect x={190} y={1370} width={22} height={150} fill="#9fb3c8" /><rect x={870} y={1370} width={22} height={150} fill="#9fb3c8" />
        <ellipse cx={250} cy={1288} rx={70} ry={26} fill="#fff" stroke={P.navy} strokeWidth={4} />
        <g transform="rotate(-90 760 1300)">
          <Person x={760} y={1300} scale={1.05} n={1} expression={f >= QUIT ? "angry" : "blissful"} leftArm={8} rightArm={8} />
        </g>
        {/* a squirrel peeks out from under the bed on "squirrels" */}
        {f >= SQ - 4 && <SackSquirrel x={1180 - peek * 280} y={1520} s={1.8} phase={f / 4} flip />}
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="$20 a day" at={[PAY, W(5), W(6)]} size={130} color={P.navy} font={HEAD} highlight={{ $20: "#2e8b57" }} />
        <Rise text="to do nothing." at={[W(7), W(8), W(9)]} size={96} color={P.navy} font={HEAD} highlight={{ "nothing.": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 455, left: 60, right: 60, opacity: f < W(10) ? 0 : 1 }}>
        <Rise text="…and you still quit in 3 days." at={[W(10), W(11), W(12), QUIT, W(14), W(15), W(16)]} size={62} color={P.navy} font={HEAD} highlight={{ quit: P.coral, "3": P.coral }} />
      </div>
      {/* the on-screen hook from frame 0 (different words from the voice) */}
      <div style={{ position: "absolute", top: 610, left: 405, width: 290, display: "flex", justifyContent: "center", opacity: tag, transform: `rotate(-4deg) scale(${0.96 + 0.04 * Math.sin(f / 5)})` }}>
        <div style={{ padding: "12px 22px", borderRadius: 28, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 46, lineHeight: 1.05, textAlign: "center", color: P.navy, boxShadow: `0 0 36px ${P.yellow}88` }}>EASIEST<br />JOB EVER?</div>
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1570, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 210, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1810, left: 60, right: 60, opacity: f < W(19) ? 0 : 1 }}>
        <Rise text="Why does your brain see squirrels?" at={W(19)} stagger={3} size={48} color={P.navy} font={HEAD} highlight={{ "squirrels?": P.coral }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the boring box, drawn as a blueprint */
const HEADP = { x: 432, y: 1243 }; // the lying volunteer's eyes (Person at 760,1250 rotated −90°)
const Blueprint: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const BORING = W(43);
  const GOG = W(44);
  const TUBE = W(46);
  const END = cutAt(2);
  const draw = lerp(f, A, A + 40, 0, 1);
  const col = lerp(f, BORING - 6, BORING + 10, 0, 1);
  const hum = (f % 30) / 30;
  const cam = camAt(f, [
    [A, 1, 540, 960],
    [GOG - 10, 1, 540, 960],
    [GOG + 6, 2.3, HEADP.x + 40, HEADP.y],
    [TUBE - 4, 2.3, HEADP.x + 40, HEADP.y],
    [TUBE + 10, 2.3, 620, 1250],
    [W(50) + 6, 2.3, 620, 1250],
    [W(50) + 26, 1, 540, 960],
    [END - 16, 1, 540, 960],
    [END + 10, 9, HEADP.x, HEADP.y],
  ]);
  const gogY = lerp(f, GOG - 4, GOG + 8, -220, 0);
  const tubeX = lerp(f, TUBE - 2, TUBE + 10, 360, 0);
  const line = { fill: "none", stroke: "#ffffff", strokeWidth: 4, pathLength: 1, strokeDasharray: `${draw} 1` } as const;
  return (
    <AbsoluteFill style={{ background: "#2a6fc4", overflow: "hidden" }}>
      <AbsoluteFill style={cam}>
        <Svg>
          <defs>
            <pattern id="bpgrid" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" strokeOpacity={0.16} strokeWidth={2} /></pattern>
          </defs>
          <rect x={0} y={0} width={1080} height={1920} fill="url(#bpgrid)" />
          {/* colour floods in on "boring" */}
          <g opacity={col}>
            <rect x={120} y={620} width={840} height={880} rx={24} fill="#dceaf8" stroke={P.navy} strokeWidth={5} />
            <rect x={720} y={680} width={200} height={100} rx={14} fill="#eef3f8" stroke={P.navy} strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => <path key={k} d={`M 738 ${698 + k * 20} L 902 ${698 + k * 20}`} stroke="#9fb3c8" strokeWidth={4} />)}
            <rect x={180} y={1250} width={720} height={64} rx={18} fill="#f1f5f9" stroke={P.navy} strokeWidth={5} />
            <rect x={210} y={1314} width={22} height={150} fill="#9fb3c8" /><rect x={850} y={1314} width={22} height={150} fill="#9fb3c8" />
          </g>
          {[0, 1, 2].map((k) => <path key={k} d={`M ${770 + k * 50} 800 q 10 ${30 + hum * 20} 0 ${60 + hum * 30}`} fill="none" stroke={col > 0.5 ? P.cyan : "#ffffff"} strokeWidth={4} opacity={0.7 * (1 - hum)} />)}
          {/* blueprint outlines drawing themselves */}
          <g opacity={1 - col * 0.85}>
            <rect x={120} y={620} width={840} height={880} rx={24} {...line} />
            <rect x={720} y={680} width={200} height={100} rx={14} {...line} />
            <rect x={180} y={1250} width={720} height={64} rx={18} {...line} />
            <path d="M 120 1560 L 960 1560 M 120 1540 L 120 1580 M 960 1540 L 960 1580" {...line} />
          </g>
          <text x={130} y={1610} fontFamily={UI} fontWeight={700} fontSize={30} fill="#ffffff" stroke="none" opacity={draw * (1 - col)} letterSpacing="4">CUBICLE · AIR-CON HUM</text>
          <g transform="rotate(-90 760 1250)" opacity={lerp(f, A + 20, A + 34, 0, 1)}>
            <Person x={760} y={1250} scale={1.05} n={1} expression="neutral" leftArm={8} rightArm={8} />
          </g>
          {/* frosted goggles drop onto his eyes */}
          {f >= GOG - 4 && (
            <g transform={`translate(${HEADP.x} ${HEADP.y + gogY}) rotate(90)`} {...O} strokeWidth={4}>
              <path d="M -46 0 L -62 0 M 46 0 L 62 0" strokeWidth={6} />
              <rect x={-46} y={-20} width={92} height={40} rx={18} fill="#eef6fb" />
              <ellipse cx={-20} cy={0} rx={14} ry={11} fill="#ffffff" opacity={0.9} stroke="none" />
              <ellipse cx={20} cy={0} rx={14} ry={11} fill="#ffffff" opacity={0.9} stroke="none" />
            </g>
          )}
          {/* cardboard tubes slide over his forearms and hands */}
          {f >= TUBE - 2 && [1200, 1292].map((y) => (
            <g key={y} transform={`translate(${600 + tubeX} ${y})`} {...O} strokeWidth={4}>
              <rect x={-55} y={-20} width={110} height={40} rx={8} fill="#c9a06a" />
              {[-27, 0, 27].map((dx) => <path key={dx} d={`M ${dx} -20 L ${dx} 20`} stroke="#a8814f" strokeWidth={3} />)}
            </g>
          ))}
        </Svg>
      </AbsoluteFill>
      <Era text="1950s · McGILL, MONTREAL" at={W(31) - 3} />
      <div style={{ position: "absolute", top: 250, left: 70, right: 70, padding: "14px 10px 18px", borderRadius: 30, background: "#1f4f99e6", border: "4px solid #ffffff", opacity: f < W(38) - 4 ? 0 : 1 - lerp(f, END - 14, END - 4, 0, 1) }}>
        <Rise text="A room built to be boring." at={[W(38), W(39), W(40), W(41), W(42), BORING]} size={84} color="#ffffff" font={HEAD} highlight={{ "boring.": P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 1660, left: 90, display: "flex", flexDirection: "column", gap: 18, opacity: 1 - lerp(f, END - 14, END - 4, 0, 1) }}>
        <div style={{ alignSelf: "flex-start", padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 38, color: P.navy, opacity: f < GOG ? 0 : 1, transform: `scale(${pop(f, GOG)})` }}>Frosted goggles</div>
        <div style={{ alignSelf: "flex-start", padding: "12px 26px", borderRadius: 999, background: P.yellow, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 38, color: P.navy, opacity: f < TUBE ? 0 : 1, transform: `scale(${pop(f, TUBE)})` }}>Cardboard tubes</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · inside the goggles */
const Visions: React.FC = () => {
  const f = useCurrentFrame();
  const DOTS = W(56);
  const LINES = W(57);
  const PARADE = W(60);
  const fadeOld = 1 - lerp(f, PARADE - 8, PARADE + 4, 0, 0.75);
  const march = Math.max(0, f - PARADE + 6);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 55%, #ffffff 0%, #e6f5ff 55%, #cde8f8 100%)", overflow: "hidden" }}>
      <Svg>
        {/* drifting frost */}
        {Array.from({ length: 6 }, (_, k) => (
          <ellipse key={k} cx={(random(`fx${k}`) * 1080 + f * (0.6 + k * 0.2)) % 1280 - 100} cy={300 + random(`fy${k}`) * 1400} rx={260} ry={120} fill="#ffffff" opacity={0.45} />
        ))}
        {/* frost twinkles from the first frame (the view is never empty) */}
        {Array.from({ length: 22 }, (_, k) => {
          const tw = Math.sin(f / 6 + k * 1.7);
          return tw > 0.2 ? <path key={k} d={`M 0 -14 L 3 -3 L 14 0 L 3 3 L 0 14 L -3 3 L -14 0 L -3 -3 Z`} transform={`translate(${90 + random(`tx${k}`) * 900} ${450 + random(`ty${k}`) * 1000}) scale(${tw * 1.3})`} fill="#ffffff" stroke="#8fd3f0" strokeWidth={2} /> : null;
        })}
        {/* dots of light */}
        {Array.from({ length: 36 }, (_, k) => {
          const at = DOTS - 2 + k * 0.6;
          if (f < at) return null;
          const p = pop(f, at, { damping: 10 });
          return <circle key={k} cx={110 + random(`dx${k}`) * 860} cy={520 + random(`dy${k}`) * 900} r={(10 + random(`dr${k}`) * 14) * p} fill={[P.cyan, P.coral, P.indigo, P.yellow][k % 4]} opacity={fadeOld * (0.55 + 0.45 * Math.sin(f / 5 + k))} />;
        })}
        {/* then lines */}
        {Array.from({ length: 7 }, (_, k) => {
          const d = lerp(f, LINES - 2 + k * 2, LINES + 12 + k * 2, 0, 1);
          return d > 0 ? <path key={k} d={`M 60 ${560 + k * 130} Q 540 ${500 + k * 130 + Math.sin(f / 10 + k) * 50} 1020 ${560 + k * 130}`} fill="none" stroke={k % 2 ? P.cyan : P.indigo} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={`${d} 1`} opacity={0.75 * fadeOld} /> : null;
        })}
        {/* the parade: squirrels with sacks marching across, confetti and music notes */}
        {f >= PARADE - 6 && Array.from({ length: 6 }, (_, k) => {
          const x = -260 + ((march * 6 + k * 260) % 1600);
          return <SackSquirrel key={k} x={x} y={1260 + (k % 2) * 30} s={2.6} phase={f / 3 + k} />;
        })}
        {f >= PARADE && Array.from({ length: 16 }, (_, k) => {
          const t = ((f - PARADE) / 40 + random(`cn${k}`)) % 1;
          const x = 80 + random(`cx${k}`) * 920;
          const y = 1180 - t * 520;
          return k % 3 === 0
            ? <text key={k} x={x} y={y} fontSize={54} fill={[P.coral, P.indigo][k % 2]} stroke="none" opacity={1 - t}>♪</text>
            : <rect key={k} x={x} y={y} width={16} height={26} rx={4} fill={[P.yellow, P.cyan, P.coral, P.indigo][k % 4]} transform={`rotate(${t * 360 + k * 40} ${x} ${y})`} opacity={1 - t} />;
        })}
      </Svg>
      <div style={{ position: "absolute", top: 200, left: 50, right: 50 }}>
        <Rise text="Then they started seeing things." at={[W(51), W(52), W(53), W(54), W(55)]} size={90} color={P.navy} font={HEAD} highlight={{ "things.": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1480, left: 40, right: 40 }}>
        <Rise text="A parade of squirrels" at={[W(59), PARADE, W(61), W(62)]} size={90} color={P.coral} font={HEAD} />
        <Rise text="with sacks over their shoulders." at={[W(63), W(64), W(65), W(66), W(67)]} size={58} color={P.navy} font={HEAD} />
      </div>
      <Ring x={540} y={1180} at={PARADE} color={P.yellow} size={1200} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · the brain's own cinema */
const Cinema: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(68);
  const INPUT = W(72);
  const MAKES = W(75);
  const SHOW = W(79);
  const battery = 1 - lerp(f, INPUT - 4, INPUT + 16, 0, 0.88);
  const open = lerp(f, MAKES - 6, MAKES + 14, 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #ffe7e1 0%, #ffd2c8 100%)", overflow: "hidden" }}>
      <Light glows={[[540, 760, P.yellow], [860, 1500, P.coral]]} />
      <div style={{ position: "absolute", top: 180, left: 50, right: 50 }}>
        <Rise text="Starve your brain of input," at={[A, W(69), W(70), W(71), INPUT]} size={74} color={P.navy} font={HEAD} highlight={{ "input,": P.indigo }} />
        <Rise text="it makes up its own show." at={[W(74), MAKES, W(76), W(77), W(78), SHOW]} size={74} color={P.navy} font={HEAD} highlight={{ "show.": P.coral }} />
      </div>
      <Svg>
        <defs><clipPath id="screen"><rect x={160} y={520} width={760} height={440} rx={18} /></clipPath></defs>
        {/* marquee frame with blinking bulbs */}
        <rect x={130} y={490} width={820} height={500} rx={30} fill={P.navy} />
        {Array.from({ length: 22 }, (_, k) => {
          const t = k / 22;
          const per = 2 * (820 + 500);
          let d = t * per, x = 130, y = 490;
          if (d < 820) x += d; else if ((d -= 820) < 500) { x += 820; y += d; } else if ((d -= 500) < 820) { x += 820 - d; y += 500; } else { y += 500 - (d - 820); }
          return <circle key={k} cx={x} cy={y} r={11} fill={(Math.floor(f / 5) + k) % 2 ? P.yellow : "#fff6c8"} stroke={P.navy} strokeWidth={3} />;
        })}
        <rect x={160} y={520} width={760} height={440} rx={18} fill="#eaf6ff" />
        <g clipPath="url(#screen)">
          {Array.from({ length: 4 }, (_, k) => <SackSquirrel key={k} x={60 + ((f * 5 + k * 230) % 980)} y={840} s={1.7} phase={f / 3 + k} />)}
          {/* curtains */}
          <path d={`M 160 510 L ${160 + 380 * (1 - open) + 30} 510 Q ${160 + 380 * (1 - open)} 740 ${160 + 380 * (1 - open) + 30} 970 L 160 970 Z`} fill="#e5352f" stroke={P.navy} strokeWidth={4} />
          <path d={`M 920 510 L ${920 - 380 * (1 - open) - 30} 510 Q ${920 - 380 * (1 - open)} 740 ${920 - 380 * (1 - open) - 30} 970 L 920 970 Z`} fill="#e5352f" stroke={P.navy} strokeWidth={4} />
        </g>
        {/* INPUT battery, draining */}
        <g transform="translate(760 1090)">
          <text x={-20} y={44} textAnchor="end" fontFamily={UI} fontWeight={700} fontSize={34} fill={P.navy} stroke="none" letterSpacing="2">INPUT</text>
          <rect x={0} y={0} width={190} height={70} rx={14} fill="#fff" stroke={P.navy} strokeWidth={5} />
          <rect x={190} y={22} width={14} height={26} rx={4} fill={P.navy} />
          <rect x={8} y={8} width={174 * battery} height={54} rx={9} fill={battery > 0.35 ? "#2ecc71" : P.coral} />
        </g>
        {/* the seat row; Brain watches with popcorn */}
        <g transform="translate(655 1370)" {...O} strokeWidth={4}>
          <path d="M -46 0 L -36 96 L 36 96 L 46 0 Z" fill="#fff" />
          {[-30, -10, 10, 30].map((x) => <path key={x} d={`M ${x} 4 L ${x * 0.8} 92`} stroke={P.coral} strokeWidth={9} />)}
          {Array.from({ length: 7 }, (_, k) => <circle key={k} cx={-34 + k * 11} cy={-8 - (k % 2) * 10 - (f >= SHOW && k % 3 === 0 ? lerp(f, SHOW, SHOW + 10, 0, 40) : 0)} r={13} fill="#fff8dc" strokeWidth={3} />)}
        </g>
      </Svg>
      <BrainIn x={540} y={1590} scale={1.0} mood={f > SHOW ? "happy" : "neutral"} at={A + 2} leftArm={40} rightArm={70} />
      <Svg>
        {[150, 400, 680, 930].map((x) => (
          <g key={x} {...O} strokeWidth={5}>
            <rect x={x - 115} y={1560} width={230} height={170} rx={34} fill="#c0392b" />
            <rect x={x - 130} y={1700} width={260} height={50} rx={16} fill="#a5281d" />
          </g>
        ))}
      </Svg>
      <Ring x={540} y={740} at={MAKES} color={P.yellow} size={1100} />
    </AbsoluteFill>
  );
};

export const Short2: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { room: cutAt(1), vis: cutAt(2), show: cutAt(3), end: cutAt(4) };
  const punch = [W(17), W(60), W(79)];
  return (
    <AbsoluteFill style={{ background: "#e6f9fb" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.room} exit="zoom"><Hook /></Layer>
        <Layer id="room" a={CUTS.room} b={CUTS.vis + 12} enter="fade"><Blueprint /></Layer>
        <Layer id="vis" a={CUTS.vis} b={CUTS.show + 14} enter="fade"><Visions /></Layer>
        <Layer id="show" a={CUTS.show} b={CUTS.end} enter="fade" exit="up"><Cinema /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1150, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: 10, x: 870, y: 1230, s: 0.52, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: W(13), x: 870, y: 1230, s: 0.52, face: -1, mood: "surprised", la: 60, ra: 60, wand: "up" },
          { at: CUTS.room + 16, x: 800, y: 1840, s: 0.58, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.vis + 18, x: 860, y: 780, s: 0.55, face: -1, mood: "surprised", ra: 125 },
          { at: CUTS.show + 18, x: 200, y: 1330, s: 0.55, face: 1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(92) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(2)} />
    </AbsoluteFill>
  );
};

export { L, UI };
