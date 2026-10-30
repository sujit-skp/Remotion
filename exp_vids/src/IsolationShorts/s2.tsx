// SHORT 2 · "The Squirrel Parade" (McGill, early 1950s). Script: Stories/09 …/shorts/s2/script.txt (user-approved 2026-10-30).
// Word indexes below = s2-words.json (lines start at 0, 29, 51, 68; CTA 80; thanks 93).
// Hook (pay slip $20/day, DAY 1→3, QUIT stamp, glitch on "Why?", a squirrel peeks in) → the boring room (frosted goggles,
// cardboard tubes) → inside the goggles: dots, lines, then a parade of squirrels with sacks → the brain makes its own show.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Person } from "../Isolation/lib/cast";
import { Squirrel } from "../Isolation/part4/ch2b";
import { BrainIn, EndCard, Era, FadeEnd, HostIn, Layer, Svg, cutAt, punchAt } from "./common";
import { Burst, ColorFilters, Flash, Glitch, Grain, HEAD, L, Light, Night, P, Ring, Rise, Shake, UI, W, glowText, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// a squirrel carrying a sack over its shoulder (the McGill report: "squirrels with sacks over their shoulders")
const SackSquirrel: React.FC<{ x: number; y: number; s?: number; phase: number }> = ({ x, y, s = 1, phase }) => (
  <g>
    <Squirrel x={x} y={y} s={s} phase={phase} />
    <g transform={`translate(${x + 4 * s} ${y - 34 * s - Math.abs(Math.sin(phase)) * 10}) scale(${s})`} {...O} strokeWidth={2.6 / s}>
      <path d="M -6 0 Q -30 -6 -26 -30 Q -18 -48 4 -40 Q 18 -30 10 -8 Z" fill="#d8b27a" />
      <path d="M -10 -36 L 2 -46" strokeWidth={3 / s} />
    </g>
  </g>
);

/* ---------------------------------------------------------------- A · hook */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const PAY = W(3);
  const QUIT = W(13);
  const THREE = W(15);
  const WHY = W(17);
  const SQ = W(25);
  const slip = lerp(f, PAY - 2, PAY + 16, 0, 1);
  const day = f < W(14) ? 1 : Math.min(3, 1 + Math.floor((f - W(14)) / 5));
  const peek = lerp(f, SQ - 2, SQ + 10, 0, 1) * (1 - lerp(f, cutAt(1) - 14, cutAt(1) - 4, 0, 1));
  return (
    <AbsoluteFill>
      <Light glows={[[540, 480, P.yellow], [300, 1500, P.cyan]]} />
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="$20 a day" at={[PAY, W(5), W(6)]} size={130} color={P.navy} font={HEAD} highlight={{ $20: P.indigo }} />
        <Rise text="to do nothing." at={[W(7), W(8), W(9)]} size={96} color={P.navy} font={HEAD} highlight={{ "nothing.": P.cyan }} />
      </div>
      {/* the pay slip printing out of a slot */}
      <div style={{ position: "absolute", left: 90, top: 520, width: 440, height: 40, borderRadius: 20, background: P.navy }} />
      <div style={{ position: "absolute", left: 120, top: 540, width: 380, height: 420 * slip, overflow: "hidden", background: "#fff", border: `5px solid ${P.navy}`, borderTop: "none", borderRadius: "0 0 18px 18px", boxShadow: "0 20px 40px rgba(23,43,77,.15)" }}>
        <div style={{ padding: 26, fontFamily: UI, color: P.navy }}>
          <div style={{ fontWeight: 700, fontSize: 28, letterSpacing: "0.14em" }}>PAY SLIP</div>
          <div style={{ fontSize: 26, marginTop: 10 }}>Volunteer · lie still</div>
          <div style={{ marginTop: 26, fontFamily: HEAD, fontWeight: 800, fontSize: 110, lineHeight: 1, color: P.navy, background: P.yellow, borderRadius: 16, textAlign: "center", padding: "10px 0" }}>$20</div>
          <div style={{ marginTop: 14, fontWeight: 600, fontSize: 30, textAlign: "center" }}>PER DAY</div>
        </div>
      </div>
      {/* day counter + QUIT stamp */}
      <div style={{ position: "absolute", left: 600, top: 560, width: 380, height: 360, borderRadius: 34, background: P.navy, border: `5px solid ${P.navy}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f < W(10) ? 0 : 1, transform: `scale(${pop(f, W(10))})` }}>
        <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 40, letterSpacing: "0.14em", color: P.cyan }}>DAY</div>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, lineHeight: 1, color: "#fff", ...glowText(P.cyan) }}>{day}</div>
      </div>
      <div style={{ position: "absolute", left: 640, top: 780, opacity: f < QUIT ? 0 : 1, transform: `rotate(-14deg) scale(${interpolate(f, [QUIT, QUIT + 5], [2.2, 1], clamp)})` }}>
        <div style={{ padding: "8px 34px", border: `9px solid ${P.coral}`, borderRadius: 18, fontFamily: HEAD, fontWeight: 800, fontSize: 110, color: P.coral, background: "#ffffffcc" }}>QUIT</div>
      </div>
      <div style={{ position: "absolute", top: 1010, left: 60, right: 60 }}>
        <Rise text="…and you quit in 3 days." at={[W(10), QUIT, W(14), THREE, W(16)]} size={76} color={P.navy} font={HEAD} highlight={{ quit: P.coral, "3": P.coral }} />
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1180, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 230, color: P.coral, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      {/* a squirrel peeks in from the right on "squirrels" */}
      <Svg>
        <g transform={`translate(${1180 - peek * 260} 1560)`}><SackSquirrel x={0} y={0} s={2.2} phase={f / 4} /></g>
      </Svg>
      <div style={{ position: "absolute", top: 1480, left: 60, width: 620, opacity: f < W(22) ? 0 : 1 }}>
        <Rise text="Why does your brain see squirrels?" at={W(19)} stagger={3} size={56} color={P.navy} font={HEAD} align="left" highlight={{ "squirrels?": P.coral }} />
      </div>
      <HostIn x={170} y={1880} at={8} scale={0.5} mood={f > WHY ? "surprised" : "happy"} />
      <Flash at={WHY} len={6} color={P.coral} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the most boring room */
const Room: React.FC = () => {
  const f = useCurrentFrame();
  const GOG = W(44);
  const TUBE = W(46);
  const hum = (f % 30) / 30;
  return (
    <AbsoluteFill>
      <Night glows={[[540, 900, P.cyan], [800, 1600, P.indigo]]} />
      <Era text="1950s · McGILL, MONTREAL" at={W(31) - 3} dark />
      <div style={{ position: "absolute", top: 260, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="A room built to be boring." at={[W(37), W(39), W(40), W(41), W(42), W(43)]} size={96} color="#fff" font={HEAD} highlight={{ "boring.": P.cyan }} />
      </div>
      <Svg>
        {/* cubicle: wall, the air conditioner humming, the bed */}
        <rect x={90} y={620} width={900} height={980} rx={30} fill="#22406f" stroke={P.cyan} strokeWidth={4} />
        <rect x={700} y={680} width={230} height={110} rx={14} fill="#dfe8f2" stroke={P.navy} strokeWidth={4} />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M 720 ${700 + k * 22} L 910 ${700 + k * 22}`} stroke="#9fb3c8" strokeWidth={4} />)}
        {[0, 1, 2].map((k) => <path key={k} d={`M ${760 + k * 50} 810 q 10 ${30 + hum * 20} 0 ${60 + hum * 30}`} fill="none" stroke={P.cyan} strokeWidth={4} opacity={0.6 * (1 - hum)} />)}
        <rect x={160} y={1300} width={760} height={70} rx={20} fill="#f1f5f9" stroke={P.navy} strokeWidth={5} />
        <rect x={190} y={1370} width={22} height={150} fill="#9fb3c8" /><rect x={870} y={1370} width={22} height={150} fill="#9fb3c8" />
        {/* the volunteer lying on the bed (rotated Toon, head to the left) */}
        <g transform="rotate(-90 760 1300)">
          <Person x={760} y={1300} scale={1.05} n={1} expression="neutral" leftArm={8} rightArm={8} />
        </g>
      </Svg>
      {/* labels pop on their words; drawn goggles + tubes over the figure */}
      <Svg>
        {f >= GOG && (
          <g transform={`translate(300 1240) scale(${pop(f, GOG)})`} {...O} strokeWidth={4}>
            <rect x={-70} y={-28} width={140} height={56} rx={26} fill="#eef6fb" opacity={0.95} />
            <path d="M -70 0 L -96 0 M 70 0 L 96 0" strokeWidth={6} />
          </g>
        )}
        {f >= TUBE && [520, 640].map((x, k) => (
          <g key={x} transform={`translate(${x} 1250) scale(${pop(f, TUBE + k * 3)})`} {...O} strokeWidth={4}>
            <rect x={-60} y={-24} width={120} height={48} rx={10} fill="#c9a06a" />
            {[-30, 0, 30].map((dx) => <path key={dx} d={`M ${dx} -24 L ${dx} 24`} stroke="#a8814f" strokeWidth={3} />)}
          </g>
        ))}
      </Svg>
      <div style={{ position: "absolute", top: 1650, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 28 }}>
        <div style={{ padding: "18px 30px", borderRadius: 999, background: "#fff", fontFamily: UI, fontWeight: 700, fontSize: 38, color: P.navy, opacity: f < GOG ? 0 : 1, transform: `scale(${pop(f, GOG)})` }}>Frosted goggles</div>
        <div style={{ padding: "18px 30px", borderRadius: 999, background: P.yellow, fontFamily: UI, fontWeight: 700, fontSize: 38, color: P.navy, opacity: f < TUBE ? 0 : 1, transform: `scale(${pop(f, TUBE)})` }}>Cardboard tubes</div>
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
  const dots = lerp(f, DOTS - 2, DOTS + 10, 0, 1) * (1 - lerp(f, PARADE - 8, PARADE, 0, 0.7));
  const lines = lerp(f, LINES - 2, LINES + 12, 0, 1) * (1 - lerp(f, PARADE - 8, PARADE, 0, 0.7));
  const march = Math.max(0, f - PARADE + 6);
  return (
    <AbsoluteFill>
      <Night glows={[[540, 1000, P.indigo], [540, 400, P.cyan]]} />
      <div style={{ position: "absolute", top: 200, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="Then they started seeing things." at={[W(51), W(52), W(53), W(54), W(55)]} size={92} color="#fff" font={HEAD} highlight={{ "things.": P.yellow }} />
      </div>
      <Svg>
        <defs>
          <clipPath id="goggle"><circle cx={540} cy={1060} r={430} /></clipPath>
        </defs>
        <circle cx={540} cy={1060} r={450} fill="#0d1a31" stroke={P.cyan} strokeWidth={10} />
        <g clipPath="url(#goggle)">
          <rect x={110} y={630} width={860} height={860} fill="#16294d" />
          {/* dots of light */}
          {Array.from({ length: 40 }, (_, k) => (
            <circle key={k} cx={160 + ((k * 137) % 780)} cy={680 + ((k * 211) % 760)} r={8 + (k % 3) * 4} fill={[P.cyan, P.yellow, "#fff"][k % 3]} opacity={dots * (0.5 + 0.5 * Math.sin(f / 5 + k))} />
          ))}
          {/* then lines, then a wallpaper pattern */}
          {Array.from({ length: 9 }, (_, k) => (
            <path key={k} d={`M 110 ${700 + k * 95} Q 540 ${640 + k * 95 + Math.sin(f / 10 + k) * 40} 970 ${700 + k * 95}`} fill="none" stroke={k % 2 ? P.cyan : P.indigo} strokeWidth={8} opacity={lines * 0.8} />
          ))}
          {/* the parade of squirrels with sacks, marching across */}
          {f >= PARADE - 6 && Array.from({ length: 7 }, (_, k) => {
            const x = -120 + ((march * 7 + k * 190) % 1340);
            return <SackSquirrel key={k} x={x} y={1160 + (k % 2) * 60} s={1.9} phase={f / 3 + k} />;
          })}
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 1560, left: 40, right: 40, ...glowText(P.yellow) }}>
        <Rise text="A parade of squirrels" at={[W(59), PARADE, W(61), W(62)]} size={90} color={P.yellow} font={HEAD} />
        <Rise text="with sacks over their shoulders." at={[W(63), W(64), W(65), W(66), W(67)]} size={58} color="#fff" font={HEAD} />
      </div>
      <Ring x={540} y={1060} at={PARADE} color={P.yellow} size={1200} />
      <HostIn x={930} y={1880} at={W(51)} scale={0.45} mood={f > PARADE ? "surprised" : "thinking"} glow />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · the brain makes its own show */
const Show: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(68);
  const INPUT = W(72);
  const SHOW = W(79);
  const meter = 1 - lerp(f, INPUT - 4, INPUT + 14, 0, 0.85);
  const screen = lerp(f, W(75) - 4, W(75) + 10, 0, 1);
  return (
    <AbsoluteFill>
      <Light glows={[[540, 700, P.indigo], [860, 1500, P.yellow]]} />
      <div style={{ position: "absolute", top: 190, left: 50, right: 50 }}>
        <Rise text="Starve your brain of input," at={[A, W(69), W(70), W(71), INPUT]} size={84} color={P.navy} font={HEAD} highlight={{ "input,": P.indigo }} />
        <Rise text="it makes its own show." at={[W(74), W(75), W(77), W(78), SHOW]} size={96} color={P.navy} font={HEAD} highlight={{ "show.": P.coral }} />
      </div>
      {/* INPUT meter draining */}
      <div style={{ position: "absolute", left: 90, top: 640, width: 150, height: 600, borderRadius: 30, background: "#fff", border: `6px solid ${P.navy}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${meter * 100}%`, background: P.cyan }} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 1260, width: 210, textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 34, color: P.navy }}>INPUT</div>
      {/* the brain's own screen lighting up */}
      <div style={{ position: "absolute", left: 330, top: 600, width: 660, height: 440, borderRadius: 34, background: P.navy, border: `8px solid ${P.navy}`, boxShadow: `0 0 ${60 * screen}px ${P.yellow}`, overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at 50% 50%, ${P.indigo} 0%, ${P.navy} 75%)`, opacity: screen }} />
        <Svg style={{ width: 660, height: 440 }}>
          {screen > 0 && Array.from({ length: 4 }, (_, k) => <SackSquirrel key={k} x={-80 + ((f * 6 + k * 200) % 860)} y={330} s={1.3} phase={f / 3 + k} />)}
        </Svg>
        <div style={{ position: "absolute", top: 18, left: 0, right: 0, textAlign: "center", fontFamily: UI, fontWeight: 700, fontSize: 34, letterSpacing: "0.2em", color: P.yellow, opacity: screen }}>NOW SHOWING</div>
      </div>
      <BrainIn x={660} y={1620} scale={1.1} mood={f > SHOW ? "happy" : "worried"} at={A + 4} leftArm={60} rightArm={110} />
      <HostIn x={200} y={1820} at={A + 2} scale={0.5} mood="thinking" leftArm={30} rightArm={60} />
      <Burst x={660} y={820} at={SHOW} n={22} dist={420} />
    </AbsoluteFill>
  );
};

export const Short2: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { room: cutAt(1), visions: cutAt(2), show: cutAt(3), end: cutAt(4) };
  const punch = [W(17), W(43), W(62), W(79)];
  return (
    <AbsoluteFill style={{ background: P.navy }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.room} exit="zoom"><Hook /></Layer>
        <Layer id="room" a={CUTS.room} b={CUTS.visions} enter="zoom" exit="up"><Room /></Layer>
        <Layer id="visions" a={CUTS.visions} b={CUTS.show} enter="up" exit="left"><Visions /></Layer>
        <Layer id="show" a={CUTS.show} b={CUTS.end} enter="left" exit="up"><Show /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard /></Layer>
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(2)} />
    </AbsoluteFill>
  );
};

export { L, UI };
