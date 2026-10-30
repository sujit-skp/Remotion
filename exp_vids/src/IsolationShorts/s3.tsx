// SHORT 3 · "The Fourth Man" (Shackleton 1916; the 2006 Swiss patient). Script: Stories/09 …/shorts/s3/script.txt (user-approved
// 2026-10-30). Word indexes below = s3-words.json (lines start at 0, 25, 40, 53, 70; CTA 81).
// v2 (user, 2026-10-30: same creative way as Short 1 v2 — something new every 2–3 s, camera moves and crossfades, the flying host
// with his wand). Facts as said in the film (voiceover script.txt): ~36 hours, Shackleton + 2 men, "four, not three" (South, 1919);
// 2006, Switzerland, one spot on the left where the temporal and parietal lobes meet, the figure copied her posture, it was her.
//   A  dusk ridge: a 36-hour stopwatch, three climbers, count bubbles 1·2·3 — then "4" over an empty spot: a faint fourth figure
//      and footprints nobody made; tag "COUNT THE CLIMBERS" from frame 0
//   B  a parchment map: Shackleton's real photo pinned on it, the route draws while tiny climbers march along it
//   C  a pop-up book (South, 1919): his line writes itself, three climbers pop up, a fourth shadow pops up on "four"
//   D  the clinic: an electrode zaps one spot on a big brain, the camera pulls back to the patient, a shadow stands behind her
//      copying her; the shadow slides into her ("her own body"), her outline shows the "wrong place" and snaps back
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Parka, Person } from "../Isolation/lib/cast";
import { EndCard, Era, FadeEnd, FlyingHost, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { Burst, ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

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

const ridge = (x: number) => 1460 - Math.sin(x / 230) * 26 - x * 0.03;
const COATS = [P.coral, P.indigo, "#2a8c7f"];
const HATS = [P.navy, P.yellow, P.coral];

/* ---------------------------------------------------------------- A · the dusk ridge (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const COUNT = W(12);
  const FOUR = W(13);
  const WHY = W(16);
  const hours = Math.min(36, Math.floor(lerp(f, W(2) - 4, W(3) + 20, 0, 36, (x) => x)));
  const handA = (f * 24) % 360;
  const ghost = lerp(f, FOUR - 2, FOUR + 16, 0, 1);
  const walk = f / 7;
  const tag = 1 - lerp(f, FOUR - 6, FOUR, 0, 1);
  const GX = 830;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #7f8de8 0%, #b9a6ef 40%, #ffc2b0 62%, #ffe2d2 70%)", overflow: "hidden" }}>
      <Svg>
        {/* back ridges */}
        <path d="M -40 1300 L 140 1050 L 300 1180 L 470 980 L 650 1160 L 820 1020 L 1120 1220 L 1120 1920 L -40 1920 Z" fill="#a9a5ea" stroke={P.navy} strokeWidth={3} strokeLinejoin="round" />
        <path d="M 140 1050 L 105 1095 L 175 1095 Z M 470 980 L 430 1030 L 510 1030 Z M 820 1020 L 780 1070 L 860 1070 Z" fill="#ffffff" stroke={P.navy} strokeWidth={3} strokeLinejoin="round" />
        {/* foreground snow ridge */}
        <path d={`M -40 ${ridge(-40)} ${Array.from({ length: 30 }, (_, k) => `L ${k * 40} ${ridge(k * 40)}`).join(" ")} L 1120 1920 L -40 1920 Z`} fill="#f4fbff" stroke="#8fd3f0" strokeWidth={4} />
        {/* the three climbers' own trail of footprints behind them in the snow */}
        {[230, 420, 610].flatMap((x0, c) => Array.from({ length: 5 }, (_, k) => {
          const x = x0 - 60 - k * 40;
          return x > 20 ? <ellipse key={`${c}-${k}`} cx={x} cy={ridge(x) + 30 + (k % 2) * 12} rx={13} ry={6} fill="#b9d8ea" opacity={0.9} /> : null;
        }))}
        {/* the footprints nobody made, appearing next to the ghost */}
        {Array.from({ length: 6 }, (_, k) => {
          const at = FOUR + k * 3;
          if (f < at) return null;
          const x = GX - 70 - k * 46, y = ridge(GX - 70 - k * 46) + 26 + (k % 2) * 12;
          return <ellipse key={k} cx={x} cy={y} rx={14} ry={6} fill="#b9d8ea" opacity={lerp(f, at, at + 6, 0, 0.9)} />;
        })}
        {/* the fourth figure: only a shimmering outline */}
        {ghost > 0 && (
          <g opacity={ghost * (0.35 + 0.15 * Math.sin(f / 4))}>
            <Parka x={GX} y={ridge(GX) + 6} scale={1.15} coat="#ffffff" beanie="#ffffff" expression="neutral" leftArm={14} rightArm={14} walkPhase={walk + 3} opacity={0.8} />
          </g>
        )}
        {[230, 420, 610].map((x, k) => (
          <Parka key={x} x={x} y={ridge(x) + 6} scale={1.15} coat={COATS[k]} beanie={HATS[k]} expression="worried" leftArm={14} rightArm={14} walkPhase={walk + k} />
        ))}
        {/* count bubbles */}
        {[230, 420, 610, GX].map((x, k) => {
          const at = k < 3 ? COUNT - 6 + k * 3 : FOUR;
          if (f < at) return null;
          const p = pop(f, at, { damping: k === 3 ? 8 : 12 });
          return (
            <g key={k} transform={`translate(${x} ${ridge(x) - 560}) scale(${p})`} {...O} strokeWidth={5}>
              <circle r={58} fill={k < 3 ? "#ffffff" : P.coral} />
              <path d="M -12 54 L 0 78 L 12 54" fill={k < 3 ? "#ffffff" : P.coral} />
              <text x={0} y={26} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={74} fill={k < 3 ? P.navy : "#ffffff"} stroke="none">{k + 1}</text>
            </g>
          );
        })}
        {/* blowing snow */}
        {Array.from({ length: 40 }, (_, k) => {
          const x = ((random(`sx${k}`) * 1300 + f * (9 + random(`sv${k}`) * 6)) % 1300) - 110;
          const y = ((random(`sy${k}`) * 1500 + f * (3 + random(`sw${k}`) * 2)) % 1500) + 380;
          return <circle key={k} cx={x} cy={y} r={3 + random(`sr${k}`) * 4} fill="#ffffff" opacity={0.85} />;
        })}
        {/* the 36-hour stopwatch */}
        <g transform="translate(540 590)" {...O} strokeWidth={6}>
          <rect x={-22} y={-150} width={44} height={30} rx={8} fill={P.navy} />
          <circle r={120} fill="#ffffff" />
          {Array.from({ length: 12 }, (_, k) => <path key={k} d="M 0 -100 L 0 -86" transform={`rotate(${k * 30})`} strokeWidth={5} />)}
          <path d="M 0 0 L 0 -82" transform={`rotate(${handA})`} stroke={P.coral} strokeWidth={8} />
          <circle r={10} fill={P.navy} />
          <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={44} fill={P.navy} stroke="none">{hours} H</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="36 hours. Never stop." at={[W(2), W(3), W(8), W(9)]} size={100} color={P.navy} font={HEAD} highlight={{ "36": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 318, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag, transform: `rotate(-3deg) scale(${0.96 + 0.04 * Math.sin(f / 5)})` }}>
        <div style={{ padding: "10px 30px", borderRadius: 999, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: P.navy, boxShadow: `0 0 36px ${P.yellow}88` }}>COUNT THE CLIMBERS</div>
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1530, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1790, left: 60, right: 60, opacity: f < W(18) ? 0 : 1 }}>
        <Rise text="Who is the stranger you never see?" at={W(18)} stagger={3} size={50} color={P.navy} font={HEAD} highlight={{ stranger: P.coral }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the parchment map */
const ISLAND = "M 110 1080 Q 160 900 330 880 Q 470 760 640 820 Q 820 700 960 760 Q 1010 860 930 960 Q 860 1100 700 1120 Q 560 1250 400 1230 Q 230 1260 140 1180 Z";
const ROUTE: [number, number][] = [[230, 1130], [330, 1030], [450, 1080], [560, 960], [680, 1010], [800, 900], [880, 860]];
const along = (pts: [number, number][], u: number): [number, number] => {
  const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
  const t = u * (pts.length - 1) - seg;
  return [pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * t, pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * t];
};
const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const route = lerp(f, W(33) - 4, W(39) + 12, 0, 1);
  const cam = camAt(f, [[A, 1, 540, 960], [W(33), 1.12, 520, 1020], [cutAt(2), 1.18, 600, 980]]);
  return (
    <AbsoluteFill style={{ background: "#bfe6f5", overflow: "hidden" }}>
      <AbsoluteFill style={cam}>
        <Svg>
          {/* waves on the ocean */}
          {Array.from({ length: 14 }, (_, k) => (
            <path key={k} d={`M ${(k * 157) % 1000} ${560 + ((k * 211) % 1200)} q 20 -14 40 0 t 40 0`} fill="none" stroke="#8ccbe6" strokeWidth={4} strokeLinecap="round" />
          ))}
          <path d={ISLAND} fill="#f6e6c4" stroke={P.navy} strokeWidth={6} strokeLinejoin="round" />
          {/* mountain glyphs and glaciers */}
          {[[300, 960], [420, 900], [520, 1000], [640, 880], [740, 950], [860, 820], [380, 1120], [620, 1090]].map(([x, y], k) => (
            <g key={k} {...O} strokeWidth={4}>
              <path d={`M ${x - 40} ${y + 30} L ${x} ${y - 34} L ${x + 40} ${y + 30} Z`} fill="#c9a77a" />
              <path d={`M ${x - 14} ${y - 12} L ${x} ${y - 34} L ${x + 14} ${y - 12} Q ${x} ${y - 4} ${x - 14} ${y - 12} Z`} fill="#ffffff" strokeWidth={3} />
            </g>
          ))}
          <text x={560} y={1200} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill={P.navy} stroke="none" letterSpacing="6">SOUTH GEORGIA</text>
          {/* the route drawing itself + three tiny climbers on it */}
          <path d={ROUTE.map(([x, y], i) => `${i ? "L" : "M"} ${x} ${y}`).join(" ")} fill="none" stroke={P.coral} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${route} 1`} />
          {route > 0 && [0, 1, 2].map((k) => {
            const [x, y] = along(ROUTE, Math.max(0, route - k * 0.05));
            return <Parka key={k} x={x} y={y} scale={0.28} coat={COATS[k]} beanie={HATS[k]} expression="worried" leftArm={14} rightArm={14} walkPhase={f / 5 + k} />;
          })}
          {/* compass rose */}
          <g transform="translate(560 1520)" {...O} strokeWidth={4}>
            <circle r={70} fill="#fff7e6" />
            <path d="M 0 -60 L 14 0 L 0 60 L -14 0 Z" fill={P.coral} />
            <path d="M -60 0 L 0 -14 L 60 0 L 0 14 Z" fill="#f6e6c4" />
            <text x={0} y={-74} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={28} fill={P.navy} stroke="none">N</text>
          </g>
        </Svg>
      </AbsoluteFill>
      <Era text="1916 · SOUTH GEORGIA" at={A + 4} />
      <div style={{ position: "absolute", top: 230, left: 50, right: 50 }}>
        <Rise text="Ernest Shackleton" at={[W(26), W(27)]} size={92} color={P.navy} font={HEAD} highlight={{ Shackleton: P.indigo }} />
        <Rise text="+ 2 of his men" at={[W(28), W(29), W(30), W(31), W(32)]} size={70} color={P.navy} font={HEAD} />
        <Rise text="crossed the frozen mountains" at={[W(33), W(34), W(35), W(36)]} size={60} color={P.navy} font={HEAD} highlight={{ frozen: P.cyan }} />
      </div>
      <Polaroid src="isolation/archival/shackleton-1915.jpg" x={70} y={1300} w={250} h={280} at={W(27) - 2} caption="Ernest Shackleton" credit="c. 1915 · Frank Hurley · public domain" tilt={-5} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · the pop-up book */
const PopBook: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(2);
  const FOUR = W(49);
  const NOT = W(51);
  const write = lerp(f, W(41), W(52) + 6, 0, 1, (x) => x);
  const quote = "“…it seemed to me often that we were four, not three.”";
  const rise = (at: number) => lerp(f, at, at + 10, 0, 1);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, #fff7dc 0%, #ffe6b0 60%, #ffd590 100%)", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: 220, left: 50, right: 50 }}>
        <Rise text="Later, he wrote…" at={[W(40), W(41), W(42)]} size={96} color={P.navy} font={HEAD} />
      </div>
      <Svg>
        {/* the open book */}
        <g {...O} strokeWidth={6}>
          <path d="M 540 860 Q 320 800 90 850 L 90 1420 Q 320 1370 540 1430 Z" fill="#fffaf0" />
          <path d="M 540 860 Q 760 800 990 850 L 990 1420 Q 760 1370 540 1430 Z" fill="#fffaf0" />
          <path d="M 540 860 L 540 1430" strokeWidth={4} />
          <path d="M 90 1420 Q 320 1370 540 1430 Q 760 1370 990 1420 L 990 1450 Q 760 1400 540 1460 Q 320 1400 90 1450 Z" fill="#8a5a3c" />
        </g>
        <text x={315} y={1395} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={24} fill="#8a5a3c" stroke="none" letterSpacing="3">SOUTH · 1919</text>
        {/* the pop-up page: three climbers rise from the paper, then a fourth shadow */}
        <path d="M 600 1330 Q 760 1300 950 1330" fill="none" stroke="#c9b98f" strokeWidth={4} />
        {[640, 740, 840].map((x, k) => {
          const r = rise(A + 10 + k * 4);
          return (
            <g key={x} transform={`translate(0 ${1330 * (1 - r)}) scale(1 ${r})`}>
              <Parka x={x} y={1330} scale={0.5} coat={COATS[k]} beanie={HATS[k]} expression="worried" leftArm={14} rightArm={14} walkPhase={0} />
            </g>
          );
        })}
        {f >= FOUR - 2 && (() => {
          const r = rise(FOUR - 2);
          return (
            <g transform={`translate(0 ${1330 * (1 - r)}) scale(1 ${r})`} opacity={0.4 + 0.15 * Math.sin(f / 4)}>
              <Parka x={930} y={1330} scale={0.5} coat="#5b6b86" beanie="#5b6b86" expression="neutral" leftArm={14} rightArm={14} walkPhase={0} />
            </g>
          );
        })()}
      </Svg>
      {/* his words writing themselves on the left page */}
      <div style={{ position: "absolute", left: 130, top: 900, width: 380, fontFamily: "'Segoe Print', 'Comic Sans MS', cursive", fontSize: 44, lineHeight: "64px", color: P.navy, transform: "rotate(-2deg)" }}>
        {quote.slice(0, Math.round(quote.length * write))}
      </div>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 600, fontSize: 32, color: P.navy, opacity: lerp(f, W(46), W(46) + 10, 0, 1) }}>— Ernest Shackleton, <i>South</i> (1919)</div>
      <div style={{ position: "absolute", top: 1570, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        <div style={{ padding: "14px 40px", borderRadius: 999, background: P.coral, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 76, color: "#fff", opacity: f < FOUR ? 0 : 1, transform: `scale(${pop(f, FOUR, { damping: 9 })})` }}>FOUR</div>
        <div style={{ padding: "14px 40px", borderRadius: 999, background: "#fff", border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 76, color: P.navy, textDecoration: "line-through", opacity: f < NOT ? 0 : 1, transform: `scale(${pop(f, NOT)})` }}>three</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · the clinic: one spot, a shadow, and the reveal */
const Clinic: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(3);
  const STIM = W(57);
  const SPOT = W(59);
  const SHE = W(64);
  const BEHIND = W(68);
  const REVEAL = W(73);
  const WRONG = W(79);
  const glow = 0.5 + 0.5 * Math.sin(f / 4);
  const shadow = lerp(f, W(66) - 4, W(66) + 14, 0, 1);
  const slide = lerp(f, REVEAL - 4, REVEAL + 14, 0, 1);
  const outline = lerp(f, WRONG - 8, WRONG + 2, 0, 1) * (1 - lerp(f, WRONG + 22, WRONG + 32, 0, 1));
  const copy = Math.sin(f / 9) * 6;
  const zap = f >= STIM && f < STIM + 18;
  const cam = camAt(f, [[A, 1.45, 520, 760], [SHE - 10, 1.45, 520, 760], [SHE + 14, 1, 540, 960]]);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #e3f7f1 0%, #f3fbf8 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={cam}>
        <Svg>
          {/* a big brain, side view (front to the left) with the spot on the left where temporal and parietal lobes meet */}
          <g transform="translate(470 760) scale(1.15)">
            <path d="M 30 120 Q 40 180 30 230 L 80 230 Q 90 170 90 120 Z" fill="#ffd1e3" stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={150} cy={125} rx={75} ry={48} fill="#ffd1e3" stroke={P.navy} strokeWidth={5} />
            <path d="M -230 40 Q -250 -110 -100 -150 Q 60 -190 180 -90 Q 260 -20 220 80 Q 180 140 60 130 Q -40 150 -120 140 Q -210 120 -230 40 Z" fill="#ffe1ee" stroke={P.navy} strokeWidth={5} />
            <path d="M -40 -150 Q -20 -40 -80 60 M 40 -160 Q 80 -60 40 40 M -170 -60 Q -90 -30 -60 10 M 120 -110 Q 110 -30 160 30" fill="none" stroke="#e58fb3" strokeWidth={5} />
            {f >= SPOT - 6 && <circle cx={60} cy={10} r={30 + 12 * glow} fill={P.yellow} stroke={P.navy} strokeWidth={4} opacity={(0.6 + 0.4 * glow) * (1 - slide * 0.6)} />}
          </g>
          {/* the electrode and its zap */}
          <g {...O} strokeWidth={5}>
            <path d="M 980 300 L 620 660" strokeWidth={12} stroke="#9fb3c8" />
            <circle cx={620} cy={660} r={10} fill={P.navy} />
          </g>
          {zap && (
            <path d={`M 620 660 L ${598 + (f % 3) * 6} 690 L 618 700 L 596 730 L 610 740 L 539 772`} fill="none" stroke={P.yellow} strokeWidth={8} strokeLinejoin="round" />
          )}
          {f >= SPOT - 6 && <text x={540} y={1050} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill={P.navy} stroke="none">temporal + parietal lobes meet</text>}
          {/* the patient on her stool; the standing shadow behind her copies her, then slides into her */}
          <ellipse cx={790} cy={1648} rx={150} ry={14} fill={P.navy} opacity={0.12} />
          {shadow > 0 && (
            <g opacity={shadow * (1 - slide * 0.95)} transform={`translate(${(1 - slide) * -190} ${copy * (1 - slide)})`}>
              <Person x={790} y={1650} scale={1.25} n={3} expression="neutral" leftArm={16} rightArm={28} opacity={0.3} />
            </g>
          )}
          <g stroke={P.navy} strokeWidth={5} strokeLinejoin="round">
            <path d="M 722 1560 L 716 1645 M 832 1560 L 838 1645" strokeWidth={9} strokeLinecap="round" />
            <rect x={698} y={1542} width={186} height={24} rx={10} fill={P.indigo} />
          </g>
          {/* "felt in the wrong place": her dashed outline set back, then snapping home */}
          {outline > 0 && (
            <g opacity={outline * 0.8} transform={`translate(${-150 * outline} 0)`}>
              <Person x={780} y={1640} scale={1.25} n={3} sitting expression="neutral" leftArm={16} rightArm={28} opacity={0.25} />
            </g>
          )}
          <Person x={780} y={1640} scale={1.25} n={3} sitting expression={f > REVEAL ? "happy" : f > W(66) ? "worried" : "neutral"} leftArm={16} rightArm={28} />
          {slide > 0 && <circle cx={780} cy={1420} r={240 * slide} fill="none" stroke={P.cyan} strokeWidth={10 * (1 - slide) + 2} opacity={1 - slide} />}
        </Svg>
      </AbsoluteFill>
      <Era text="2006 · SWITZERLAND" at={A + 4} />
      <div style={{ position: "absolute", top: 250, left: 50, right: 50, opacity: 1 - lerp(f, REVEAL - 12, REVEAL - 4, 0, 1) }}>
        <Rise text="One spot in a patient's brain" at={[W(58), SPOT, W(60), W(61), W(62), W(63)]} size={78} color={P.navy} font={HEAD} highlight={{ spot: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 250, left: 50, right: 50, opacity: f < W(70) ? 0 : 1 }}>
        <Rise text="The stranger was her own body," at={[W(70), W(71), W(72), REVEAL, W(74), W(75)]} size={80} color={P.navy} font={HEAD} highlight={{ "body,": P.cyan }} />
        <Rise text="felt in the wrong place." at={[W(76), W(77), W(78), WRONG, W(80)]} size={68} color={P.indigo} font={HEAD} highlight={{ wrong: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1180, left: 520, width: 500, opacity: f < BEHIND - 6 ? 0 : 1 - slide }}>
        <div style={{ display: "inline-block", padding: "14px 24px", borderRadius: 24, background: "#fff", border: `4px solid ${P.coral}`, fontFamily: UI, fontWeight: 700, fontSize: 36, color: P.navy, transform: `scale(${pop(f, BEHIND - 6)})` }}>“someone is behind me”</div>
      </div>
      <div style={{ position: "absolute", top: 1180, left: 560, width: 440, textAlign: "center", opacity: f < REVEAL + 6 ? 0 : 1, transform: `scale(${pop(f, REVEAL + 6, { damping: 9 })})` }}>
        <div style={{ padding: "14px 24px", borderRadius: 24, background: P.cyan, border: `4px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 60, color: P.navy }}>IT WAS HER</div>
      </div>
      <Ring x={780} y={1420} at={REVEAL} color={P.cyan} size={1000} />
      <Burst x={780} y={1420} at={REVEAL + 2} n={20} dist={380} />
      <Flash at={STIM} len={5} color={P.yellow} peak={0.25} />
    </AbsoluteFill>
  );
};

export const Short3: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { map: cutAt(1), book: cutAt(2), lab: cutAt(3), end: cutAt(5) };
  const punch = [W(16), W(49), W(73)];
  return (
    <AbsoluteFill style={{ background: "#e6f9fb" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.map} exit="zoom"><Hook /></Layer>
        <Layer id="map" a={CUTS.map} b={CUTS.book + 14} enter="fade"><MapScene /></Layer>
        <Layer id="book" a={CUTS.book} b={CUTS.lab + 14} enter="fade"><PopBook /></Layer>
        <Layer id="lab" a={CUTS.lab} b={CUTS.end} enter="fade" exit="up"><Clinic /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 720, face: -1, mood: "thinking", ra: 120 },
          { at: 10, x: 930, y: 770, s: 0.52, face: -1, mood: "thinking", ra: 120 },
          { at: W(13), x: 930, y: 770, s: 0.52, face: -1, mood: "surprised", la: 60, ra: 130 },
          { at: CUTS.map + 16, x: 870, y: 1780, s: 0.55, face: -1, mood: "thinking", ra: 125 },
          { at: CUTS.book + 16, x: 900, y: 760, s: 0.5, face: -1, mood: "thinking", ra: 125 },
          { at: W(49), x: 900, y: 760, s: 0.5, face: -1, mood: "surprised", la: 60, ra: 125 },
          { at: CUTS.lab + 16, x: 190, y: 1500, s: 0.5, face: 1, mood: "thinking", ra: 120 },
          { at: W(73), x: 190, y: 1500, s: 0.5, face: 1, mood: "happy", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(93) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(3)} />
    </AbsoluteFill>
  );
};

export { Light, UI };
