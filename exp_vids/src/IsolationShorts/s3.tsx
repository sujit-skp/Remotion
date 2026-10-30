// SHORT 3 · "The Fourth Man" (Shackleton 1916; Arzy/Blanke 2006). Script: Stories/09 …/shorts/s3/script.txt (user-approved
// 2026-10-30). Word indexes below = s3-words.json (lines start at 0, 25, 40, 53, 70; CTA 81; thanks 94).
// Hook (three climbers on a night ridge, 36 H, the count 1·2·3·4 with a faint 4th figure, glitch on "Why?") → the crossing
// (Shackleton's real photo, public domain) → his line in *South* (1919) → 2006: one spot in the brain, a shadow behind the
// patient copying her → the shadow slides back into her: it was her own body.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Parka, Person } from "../Isolation/lib/cast";
import { EndCard, Era, FadeEnd, HostIn, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { Burst, ColorFilters, Flash, Glitch, Grain, HEAD, Light, Night, P, Ring, Rise, Shake, UI, W, glowText, lerp, pop, total } from "./kit";

// snowy ridge line across the frame (y = ridge top at x)
const ridge = (x: number) => 1500 - Math.sin(x / 260) * 60 - x * 0.05;

/* ---------------------------------------------------------------- A · hook */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const COUNT = W(12);
  const FOUR = W(13);
  const WHY = W(16);
  const hours = Math.min(36, Math.floor(lerp(f, W(2) - 4, W(3) + 20, 0, 36, (x) => x)));
  const ghost = lerp(f, FOUR - 2, FOUR + 18, 0, 0.55);
  const walk = f / 7;
  const climbers = [260, 470, 680];
  return (
    <AbsoluteFill>
      <Night glows={[[540, 520, P.cyan], [800, 1500, P.indigo]]} />
      <Svg>
        {/* stars, mountains, the ridge with snow */}
        {Array.from({ length: 26 }, (_, k) => <circle key={k} cx={(k * 211) % 1080} cy={80 + ((k * 97) % 520)} r={k % 4 ? 2.5 : 4} fill="#fff" opacity={0.7} />)}
        <path d="M -40 1300 L 220 980 L 420 1180 L 640 900 L 860 1160 L 1120 960 L 1120 1920 L -40 1920 Z" fill="#24406e" stroke={P.cyan} strokeWidth={3} />
        <path d="M 220 980 L 175 1035 L 265 1035 Z M 640 900 L 590 960 L 690 960 Z M 1120 960 L 1060 1030 L 1120 1030 Z" fill="#e9f7ff" />
        <path d={`M -40 ${ridge(-40)} ${Array.from({ length: 30 }, (_, k) => `L ${k * 40} ${ridge(k * 40)}`).join(" ")} L 1120 1920 L -40 1920 Z`} fill="#e9f7ff" stroke={P.cyan} strokeWidth={4} />
        {/* the faint fourth figure behind them */}
        {ghost > 0 && (
          <g opacity={ghost}>
            <Parka x={880} y={ridge(880) + 6} scale={0.95} coat="#5b6b86" beanie="#5b6b86" expression="neutral" leftArm={14} rightArm={14} walkPhase={walk + 2} opacity={0.75} />
          </g>
        )}
        {climbers.map((x, k) => (
          <Parka key={x} x={x} y={ridge(x) + 6} scale={0.95} coat={[P.coral, P.indigo, "#2a8c7f"][k]} beanie={[P.navy, P.yellow, P.coral][k]} expression="worried" leftArm={14} rightArm={14} walkPhase={walk + k} />
        ))}
      </Svg>
      <div style={{ position: "absolute", top: 180, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="36 hours. Never stop." at={[W(2), W(3), W(8), W(9)]} size={104} color="#fff" font={HEAD} highlight={{ "36": P.cyan }} />
      </div>
      {/* 36 H timer */}
      <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < W(2) - 4 ? 0 : 1 }}>
        <div style={{ padding: "10px 34px", borderRadius: 24, background: "rgba(255,255,255,.1)", border: `4px solid ${P.cyan}`, fontFamily: HEAD, fontWeight: 800, fontSize: 90, color: "#fff", ...glowText(P.cyan) }}>{String(hours).padStart(2, "0")} H</div>
      </div>
      {/* the count: 1 · 2 · 3 · 4 */}
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 30 }}>
        {[1, 2, 3, 4].map((n) => {
          const at = n < 4 ? COUNT - 6 + n * 3 : FOUR;
          return (
            <div key={n} style={{ width: 150, height: 150, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 100, color: n < 4 ? P.navy : "#fff", background: n < 4 ? "#fff" : P.coral, boxShadow: n === 4 ? `0 0 50px ${P.coral}` : "none", opacity: f < at ? 0 : 1, transform: `scale(${pop(f, at, { damping: n === 4 ? 8 : 13 })})` }}>{n}</div>
          );
        })}
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 830, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})`, ...glowText(P.yellow, 1.4) }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: P.yellow }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1660, left: 60, right: 60, opacity: f < W(18) ? 0 : 1, ...glowText(P.coral) }}>
        <Rise text="Who is the stranger?" at={[W(18), W(19), W(20), W(21)]} size={78} color="#fff" font={HEAD} highlight={{ "stranger?": P.coral }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the crossing */
const Crossing: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(25);
  const path = lerp(f, W(33) - 4, W(39) + 10, 0, 1);
  return (
    <AbsoluteFill>
      <Light glows={[[300, 500, P.cyan], [860, 1500, P.indigo]]} />
      <Era text="1916 · SOUTH GEORGIA" at={A} />
      <Polaroid src="isolation/archival/shackleton-1915.jpg" x={600} y={260} w={330} h={380} at={W(27) - 2} caption="Ernest Shackleton" credit="c. 1915 · Frank Hurley · public domain" tilt={4} />
      <div style={{ position: "absolute", top: 300, left: 60, width: 500 }}>
        <Rise text="Shackleton + 2 of his men" at={[W(27), W(28), W(29), W(30), W(31), W(32)]} size={78} color={P.navy} font={HEAD} align="left" highlight={{ Shackleton: P.indigo }} />
      </div>
      <Svg>
        {/* frozen mountains with a dashed route over them */}
        <path d="M -40 1700 L 160 1180 L 330 1420 L 540 1000 L 760 1380 L 920 1120 L 1120 1500 L 1120 1920 L -40 1920 Z" fill="#dff4ff" stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
        <path d="M 160 1180 L 110 1300 L 210 1300 Z M 540 1000 L 480 1130 L 600 1130 Z M 920 1120 L 870 1230 L 970 1230 Z" fill="#fff" stroke={P.navy} strokeWidth={3} />
        <path d="M 40 1640 L 160 1300 L 330 1470 L 540 1120 L 760 1430 L 920 1250 L 1060 1500" fill="none" stroke={P.coral} strokeWidth={10} strokeDasharray="22 18" strokeLinecap="round" pathLength={1} style={{ strokeDasharray: `${path} 1` }} />
        {[0, 1, 2].map((k) => {
          const u = Math.max(0, path - k * 0.04);
          const pts: [number, number][] = [[40, 1640], [160, 1300], [330, 1470], [540, 1120], [760, 1430], [920, 1250], [1060, 1500]];
          const seg = Math.min(pts.length - 2, Math.floor(u * (pts.length - 1)));
          const t = u * (pts.length - 1) - seg;
          const x = pts[seg][0] + (pts[seg + 1][0] - pts[seg][0]) * t;
          const y = pts[seg][1] + (pts[seg + 1][1] - pts[seg][1]) * t;
          return <Parka key={k} x={x} y={y} scale={0.42} coat={[P.coral, P.indigo, "#2a8c7f"][k]} beanie={P.navy} expression="worried" leftArm={14} rightArm={14} walkPhase={f / 6 + k} />;
        })}
      </Svg>
      <div style={{ position: "absolute", top: 820, left: 60, right: 60 }}>
        <Rise text="across the frozen mountains" at={[W(33), W(34), W(35), W(36)]} size={64} color={P.navy} font={HEAD} highlight={{ frozen: P.cyan }} />
      </div>
      <HostIn x={160} y={1880} at={A + 4} scale={0.48} mood="thinking" leftArm={30} rightArm={60} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · Shackleton's line */
const Diary: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(40);
  const FOUR = W(49);
  const write = lerp(f, W(42), W(52) + 6, 0, 1, (x) => x);
  const quote = "“…it seemed to me often that we were four, not three.”";
  return (
    <AbsoluteFill>
      <Night glows={[[540, 900, P.yellow], [200, 1600, P.cyan]]} />
      <div style={{ position: "absolute", top: 200, left: 50, right: 50, ...glowText(P.yellow) }}>
        <Rise text="Later, he wrote…" at={[A, W(41), W(42)]} size={100} color="#fff" font={HEAD} />
      </div>
      {/* the page of his book, the words writing themselves */}
      <div style={{ position: "absolute", left: 110, top: 480, width: 860, height: 820, borderRadius: 20, background: "#fbf3df", border: `6px solid ${P.navy}`, boxShadow: `0 0 60px ${P.yellow}55`, transform: `rotate(-2deg) scale(${pop(f, A)})`, padding: "70px 60px", backgroundImage: "repeating-linear-gradient(180deg, transparent 0 88px, #c9b98f 88px 91px)" }}>
        <div style={{ fontFamily: "'Segoe Print', 'Comic Sans MS', cursive", fontSize: 68, lineHeight: "91px", color: P.navy }}>
          {quote.slice(0, Math.round(quote.length * write))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 600, fontSize: 34, color: "#fff", opacity: lerp(f, W(46), W(46) + 10, 0, 1) }}>— Ernest Shackleton, <i>South</i> (1919)</div>
      <div style={{ position: "absolute", top: 1440, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        <div style={{ padding: "16px 40px", borderRadius: 999, background: P.coral, fontFamily: HEAD, fontWeight: 800, fontSize: 80, color: "#fff", opacity: f < FOUR ? 0 : 1, transform: `scale(${pop(f, FOUR, { damping: 9 })})` }}>FOUR</div>
        <div style={{ padding: "16px 40px", borderRadius: 999, background: "#fff", fontFamily: HEAD, fontWeight: 800, fontSize: 80, color: P.navy, textDecoration: "line-through", opacity: f < W(52) ? 0 : 1, transform: `scale(${pop(f, W(52))})` }}>three</div>
      </div>
      <HostIn x={900} y={1880} at={A + 4} scale={0.5} mood="surprised" glow />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D + E · 2006: the shadow person, and the reveal */
const Lab: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(53);
  const SPOT = W(59);
  const SOMEONE = W(66);
  const REVEAL = W(73);
  const glow = 0.5 + 0.5 * Math.sin(f / 4);
  const shadow = lerp(f, SOMEONE - 4, SOMEONE + 12, 0, 1);
  const slide = lerp(f, REVEAL - 4, REVEAL + 16, 0, 1);
  const copy = Math.sin(f / 9) * 6; // the shadow copies her posture
  return (
    <AbsoluteFill>
      <Light glows={[[300, 700, P.indigo], [800, 1400, P.cyan]]} />
      <Era text="2006 · SWITZERLAND" at={A} />
      <div style={{ position: "absolute", top: 250, left: 50, right: 50, opacity: 1 - lerp(f, REVEAL - 10, REVEAL - 2, 0, 1) }}>
        <Rise text="One spot in a patient's brain" at={[W(58), SPOT, W(60), W(61), W(62), W(63)]} size={80} color={P.navy} font={HEAD} highlight={{ spot: P.indigo }} />
      </div>
      <div style={{ position: "absolute", top: 250, left: 50, right: 50, opacity: f < W(70) ? 0 : 1 }}>
        <Rise text="The stranger was her own body," at={[W(70), W(71), W(72), REVEAL, W(74), W(75)]} size={84} color={P.navy} font={HEAD} highlight={{ "body,": P.cyan }} />
        <Rise text="felt in the wrong place." at={[W(76), W(77), W(78), W(79), W(80)]} size={70} color={P.indigo} font={HEAD} highlight={{ wrong: P.coral }} />
      </div>
      {/* brain map with the spot where the temporal and parietal lobes meet (left side) */}
      <Svg>
        <g transform={`translate(330 760) scale(${pop(f, A + 6)})`} opacity={1 - slide * 0.5}>
          <path d="M -230 40 Q -250 -110 -100 -150 Q 60 -190 180 -90 Q 260 -20 220 80 Q 180 150 60 140 L 40 190 L 10 140 Q -160 160 -230 40 Z" fill="#e9e6ff" stroke={P.indigo} strokeWidth={6} />
          <path d="M -40 -150 Q -20 -40 -80 60 M 40 -160 Q 80 -60 40 40 M -170 -60 Q -90 -30 -60 10" fill="none" stroke={P.indigo} strokeWidth={4} opacity={0.6} />
          {f >= SPOT - 4 && <circle cx={60} cy={10} r={30 + 10 * glow} fill={P.yellow} stroke={P.navy} strokeWidth={4} opacity={0.6 + 0.4 * glow} />}
        </g>
        {f >= SPOT - 4 && (
          <g fontFamily={UI} fontWeight={700} fontSize={30} fill={P.navy}>
            <text x={330} y={990} textAnchor="middle">temporal + parietal lobes meet</text>
          </g>
        )}
        {/* the patient sitting, hugging her knees; the shadow person behind her copying her, then sliding back into her */}
        {shadow > 0 && (
          <g opacity={shadow * (1 - slide * 0.9)} transform={`translate(${(1 - slide) * -170} ${copy * (1 - slide)})`}>
            <Person x={780} y={1640} scale={1.25} n={3} sitting expression="neutral" leftArm={60} rightArm={60} opacity={0.35} />
          </g>
        )}
        <Person x={780} y={1640} scale={1.25} n={3} sitting expression={f > REVEAL ? "happy" : f > SOMEONE ? "worried" : "neutral"} leftArm={60} rightArm={60} />
        {slide > 0 && <circle cx={780} cy={1420} r={240 * slide} fill="none" stroke={P.cyan} strokeWidth={10 * (1 - slide) + 2} opacity={1 - slide} />}
      </Svg>
      <div style={{ position: "absolute", top: 1060, left: 560, width: 460, opacity: f < SOMEONE ? 0 : 1 - slide }}>
        <div style={{ padding: "16px 24px", borderRadius: 24, background: "#fff", border: `4px solid ${P.coral}`, fontFamily: UI, fontWeight: 700, fontSize: 36, color: P.navy, transform: `scale(${pop(f, SOMEONE)})` }}>“someone is behind me”</div>
      </div>
      <div style={{ position: "absolute", top: 1060, left: 560, width: 460, textAlign: "center", opacity: f < REVEAL + 6 ? 0 : 1, transform: `scale(${pop(f, REVEAL + 6, { damping: 9 })})` }}>
        <div style={{ padding: "16px 24px", borderRadius: 24, background: P.cyan, fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: P.navy }}>IT WAS HER</div>
      </div>
      <Ring x={780} y={1420} at={REVEAL} color={P.cyan} size={1000} />
      <Burst x={780} y={1420} at={REVEAL + 2} n={20} dist={380} />
      <HostIn x={170} y={1880} at={A + 4} scale={0.48} mood={f > REVEAL ? "happy" : "surprised"} leftArm={30} rightArm={60} />
    </AbsoluteFill>
  );
};

export const Short3: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { crossing: cutAt(1), diary: cutAt(2), lab: cutAt(3), end: cutAt(5) };
  const punch = [W(16), W(49), W(66), W(73)];
  return (
    <AbsoluteFill style={{ background: P.navy }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.crossing} exit="zoom"><Hook /></Layer>
        <Layer id="crossing" a={CUTS.crossing} b={CUTS.diary} enter="zoom" exit="left"><Crossing /></Layer>
        <Layer id="diary" a={CUTS.diary} b={CUTS.lab} enter="left" exit="up"><Diary /></Layer>
        <Layer id="lab" a={CUTS.lab} b={CUTS.end} enter="up" exit="zoom"><Lab /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="zoom"><EndCard /></Layer>
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(3)} />
    </AbsoluteFill>
  );
};
