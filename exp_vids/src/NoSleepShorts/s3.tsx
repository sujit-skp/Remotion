// SHORT 3 · "Your Brain's Night Wash". Script: Stories/10 …/shorts/s3/script.txt.
// Word indexes = s3-words.json (lines start at 0, 24, 35, 54, 69; CTA 82).
//   A  a brain dotted with sticky orange blobs; a meter ticks up +5 %; WHY?
//   B  2013 · ROCHESTER: a mouse asleep under a moon, MICE · NOT PEOPLE
//   C  brain cells as towers: the gaps widen (+60 %), a blue tide rinses the blobs away
//   D  2024: two arrows FASTER (2013) vs SLOWER (2024), STILL BEING WORKED OUT
//   E  people: a sleeper's brain clean vs a night awake (blobs left behind)
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Rat } from "../NoSleep/lib/cast";
import { BrainIn, EndCard, Era, FadeEnd, FlyingHost, Layer, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const Blob: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -30 -6 Q -34 -30 -6 -28 Q 10 -40 26 -22 Q 40 -6 24 12 Q 10 30 -12 22 Q -36 18 -30 -6 Z" fill={P.coral} stroke={P.navy} strokeWidth={4} />
    <circle cx={-8} cy={-10} r={6} fill="#fff" opacity={0.7} />
  </g>
);

/* ---------------------------------------------------------------- A · sticky blobs (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const STICKY = W(8);
  const RISE = W(13);
  const WHY = W(16);
  const pct = Math.round(5 * lerp(f, RISE - 2, W(15) + 6, 0, 1));
  const tag = 1 - lerp(f, W(5) - 6, W(5), 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #2a3f73 100%)", overflow: "hidden" }}>
      <BrainIn x={470} y={1450} scale={2.0} mood={f > RISE ? "worried" : "neutral"} at={-10} leftArm={30} rightArm={30} />
      <Svg>
        {f >= STICKY - 2 && Array.from({ length: 9 }, (_, k) => (
          <Blob key={k} x={300 + random(`bx${k}`) * 330} y={980 + random(`by${k}`) * 300} s={(0.8 + random(`bs${k}`) * 0.6) * pop(f, STICKY + k * 2)} />
        ))}
        <g transform="translate(930 760)">
          <rect x={-60} y={-200} width={120} height={400} rx={30} fill="#fff" stroke={P.navy} strokeWidth={6} />
          <rect x={-46} y={186 - 300 * (0.5 + pct / 10)} width={92} height={300 * (0.5 + pct / 10)} rx={22} fill={P.coral} />
          <text x={0} y={270} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={84} fill={P.yellow}>+{pct} %</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 150, left: 50, right: 50 }}>
        <Rise text="One night without sleep:" at={[W(1), W(2), W(3), W(5)]} size={84} color="#fff" font={HEAD} highlight={{ "sleep:": P.yellow }} />
        <Rise text="a sticky Alzheimer's-linked protein rises" at={[W(7), STICKY, W(9), W(10), RISE]} size={58} color="#fff" font={HEAD} highlight={{ sticky: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: P.navy, transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>THE BRAIN'S NIGHT WASH</div>
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1560, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 210, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1800, left: 60, right: 60, opacity: f < W(17) ? 0 : 1 }}>
        <Rise text="What does sleep wash away?" at={W(17)} stagger={3} size={54} color="#fff" font={HEAD} highlight={{ "wash": P.cyan }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B+C · Rochester mice, the wash */
const Wash: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const C = cutAt(2);
  const GREW = W(43);
  const FLUID = W(49);
  const open = lerp(f, GREW - 4, GREW + 18, 0, 1);
  const tide = lerp(f, FLUID - 4, W(53) + 12, 0, 1);
  const towers = [150, 400, 650, 900];
  const half = 110 - 40 * open;
  return (
    <AbsoluteFill style={{ background: f < C ? "linear-gradient(180deg, #2a3566 0%, #3b4a7a 100%)" : "linear-gradient(180deg, #f3e8f8 0%, #e7d6ee 100%)", overflow: "hidden" }}>
      {f < C ? (
        <Svg>
          <circle cx={820} cy={420} r={90} fill="#f6f1d3" stroke={P.navy} strokeWidth={5} />
          <circle cx={858} cy={396} r={78} fill="#2f3c6e" />
          <ellipse cx={540} cy={1420} rx={360} ry={70} fill="#c9a46a" stroke={P.navy} strokeWidth={5} />
          <Rat x={560} y={1400} s={2.6} asleep />
          <text x={760} y={1150} fontFamily={HEAD} fontWeight={800} fontSize={80} fill="#fff">z z</text>
        </Svg>
      ) : (
        <Svg>
          {towers.map((x, i) => (
            <g key={x}>
              <rect x={x - half} y={420 + (i % 2) * 60} width={half * 2} height={1060 - (i % 2) * 60} rx={60} fill={["#f5c6a5", "#f2b8c6", "#f7d58c", "#c8d9f2"][i]} stroke={P.navy} strokeWidth={5} />
              {[0, 1, 2].map((r) => <circle key={r} cx={x} cy={560 + (i % 2) * 60 + r * 220} r={22} fill="#fff" stroke={P.navy} strokeWidth={4} />)}
            </g>
          ))}
          {/* the gaps fill with fluid; a tide sweeps left → right */}
          {towers.slice(0, -1).map((x) => (
            <rect key={x} x={x + half} y={1300} width={250 - 2 * half} height={180} fill="#9fd3ef" stroke={P.navy} strokeWidth={4} />
          ))}
          {tide > 0 && <rect x={-200 + 1500 * tide - 500} y={1280} width={500} height={220} fill="#5fb3e6" opacity={0.5} />}
          {Array.from({ length: 6 }, (_, k) => {
            const x = 280 + (k % 3) * 250 + 1200 * Math.max(0, tide - k * 0.05);
            return <Blob key={k} x={x} y={1360 + (k % 2) * 60} s={0.9} o={1 - tide} />;
          })}
          <rect x={0} y={1480} width={1080} height={440} fill="#e7d6ee" />
        </Svg>
      )}
      <Era text="2013 · ROCHESTER" at={A + 4} dark={f < C} />
      <div style={{ position: "absolute", top: 250, left: 50, right: 50 }}>
        {f < C ? (
          <Rise text="Watching sleeping mice" at={[W(29), W(30), W(33), W(34)]} size={90} color="#fff" font={HEAD} highlight={{ "mice": P.yellow }} />
        ) : (
          <Rise text="The space between cells: +60 %" at={[W(37), W(38), W(39), W(41), W(42), W(46)]} size={78} color={P.navy} font={HEAD} highlight={{ "+60": P.coral }} />
        )}
      </div>
      {f < C && (
        <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "12px 28px", borderRadius: 999, background: P.coral, border: "4px solid #fff", fontFamily: UI, fontWeight: 800, fontSize: 42, color: "#fff", opacity: f < W(34) ? 0 : 1, transform: `scale(${pop(f, W(34))})` }}>MICE · NOT PEOPLE</div>
        </div>
      )}
      {f >= C && (
        <div style={{ position: "absolute", top: 1560, left: 50, right: 50 }}>
          <Rise text="Fluid carried waste away faster" at={[FLUID, W(50), W(51), W(52), W(53)]} size={70} color={P.indigo} font={HEAD} highlight={{ "waste": P.coral }} />
        </div>
      )}
      <Ring x={540} y={1380} at={GREW} color={P.cyan} size={1000} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · the 2024 counter-study */
const Debate: React.FC = () => {
  const f = useCurrentFrame();
  const OPP = W(60);
  const back = pop(f, OPP);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #f7f8f2 0%, #e9e4ff 100%)", overflow: "hidden" }}>
      <Light glows={[[300, 900, P.cyan], [800, 1300, P.coral]]} />
      <Svg>
        <g transform="translate(540 820)">
          <rect x={-420} y={-120} width={840} height={200} rx={30} fill="#fff" stroke={P.navy} strokeWidth={6} />
          <path d="M -340 -20 L 300 -20 M 260 -60 L 320 -20 L 260 20" stroke={P.cyan} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={60} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={40} fill={P.navy}>FASTER IN SLEEP · 2013</text>
        </g>
        <g transform={`translate(540 1180) scale(${f < OPP - 2 ? 0 : back})`}>
          <rect x={-420} y={-120} width={840} height={200} rx={30} fill="#fff" stroke={P.navy} strokeWidth={6} />
          <path d="M 340 -20 L -300 -20 M -260 -60 L -320 -20 L -260 20" stroke={P.coral} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={0} y={60} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={40} fill={P.navy}>SLOWER IN SLEEP · 2024</text>
        </g>
        <text x={540} y={1560} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={190} fill={P.indigo} opacity={f < W(63) ? 0 : 1}>?</text>
      </Svg>
      <div style={{ position: "absolute", top: 260, left: 50, right: 50 }}>
        <Rise text="A 2024 mouse study found the opposite" at={[W(54), W(55), W(57), W(58), W(59), W(60), OPP]} size={76} color={P.navy} font={HEAD} highlight={{ "opposite": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1680, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "12px 28px", borderRadius: 999, background: P.indigo, border: "4px solid #fff", fontFamily: UI, fontWeight: 800, fontSize: 42, color: "#fff", opacity: f < W(65) ? 0 : 1, transform: `scale(${pop(f, W(65))})` }}>STILL BEING WORKED OUT</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · in people */
const People: React.FC = () => {
  const f = useCurrentFrame();
  const LEFT = W(75);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #e3f0ee 0%, #cfe3df 100%)", overflow: "hidden" }}>
      <BrainIn x={290} y={1300} scale={1.15} mood="happy" at={cutAt(4) - 4} leftArm={40} rightArm={40} />
      <BrainIn x={790} y={1300} scale={1.15} mood="worried" at={cutAt(4) + 2} leftArm={30} rightArm={30} />
      <Svg>
        {f >= LEFT - 2 && Array.from({ length: 6 }, (_, k) => (
          <Blob key={k} x={720 + random(`px${k}`) * 160} y={1000 + random(`py${k}`) * 180} s={0.75 * pop(f, LEFT + k * 2)} />
        ))}
        <text x={290} y={1460} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={38} fill={P.navy}>SLEPT</text>
        <text x={790} y={1460} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={38} fill={P.navy}>ONE NIGHT AWAKE</text>
      </Svg>
      <div style={{ position: "absolute", top: 260, left: 50, right: 50 }}>
        <Rise text="In people: more of it left behind" at={[W(69), W(70), W(75), W(76), W(77), W(79), W(80), W(81)]} size={80} color={P.navy} font={HEAD} highlight={{ "behind": P.coral }} />
      </div>
      <Ring x={790} y={1100} at={LEFT} color={P.coral} size={800} />
    </AbsoluteFill>
  );
};

export const Short3: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { wash: cutAt(1), deb: cutAt(3), ppl: cutAt(4), end: cutAt(5) };
  const punch = [W(16), W(43), W(60)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.wash + 12} exit="fade"><Hook /></Layer>
        <Layer id="wash" a={CUTS.wash} b={CUTS.deb + 12} enter="fade"><Wash /></Layer>
        <Layer id="deb" a={CUTS.deb} b={CUTS.ppl + 12} enter="fade"><Debate /></Layer>
        <Layer id="ppl" a={CUTS.ppl} b={CUTS.end} enter="fade" exit="up"><People /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1000, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: 10, x: 930, y: 1640, s: 0.5, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.wash + 16, x: 920, y: 1820, s: 0.5, face: -1, mood: "thinking", ra: 120 },
          { at: cutAt(2) + 16, x: 960, y: 1800, s: 0.5, face: -1, mood: "happy", ra: 120 },
          { at: CUTS.deb + 18, x: 180, y: 1560, s: 0.55, face: 1, mood: "thinking", ra: 120 },
          { at: CUTS.ppl + 18, x: 540, y: 1780, s: 0.5, face: 1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(90) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(3)} />
    </AbsoluteFill>
  );
};
