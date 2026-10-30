// SHORT 1 · "The Lost Month" (Siffre, 1962). Script: Stories/09 …/shorts/s1/script.txt (user-approved 2026-10-30).
// Hook (navy cave, calendar losing pages, glitch on "Why?") → the glacier camp (no clock, no sunlight) → the field phone
// rings ("It's over.") → AUG 20 vs SEP 14 → "−25 DAYS" → the shared CTA end card.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Siffre } from "../Isolation/lib/cast";
import { BrainIn, EndCard, Era, FadeEnd, HostIn, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { Burst, ColorFilters, Flash, Glitch, Grain, HEAD, ICE, L, Light, Night, P, Ring, Rise, Shake, UI, W, WE, glowText, lerp, pop, total, wi } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// a wall calendar whose pages tear off one by one from `from`
const Calendar: React.FC<{ x: number; y: number; from: number; every?: number; n?: number; dark?: boolean }> = ({ x, y, from, every = 3, n = 8, dark }) => {
  const f = useCurrentFrame();
  const torn = Math.max(0, Math.min(n, Math.floor((f - from) / every)));
  return (
    <Svg>
      <g transform={`translate(${x} ${y})`} {...O} strokeWidth={4}>
        <rect x={-150} y={-170} width={300} height={340} rx={22} fill={dark ? "#24406e" : "#fff"} stroke={dark ? P.cyan : P.navy} />
        <rect x={-150} y={-170} width={300} height={80} rx={22} fill={P.coral} stroke="none" />
        <text x={0} y={-118} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={40} fill="#fff" stroke="none">DAY</text>
        <text x={0} y={60} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={150} fill={dark ? "#fff" : P.navy} stroke="none">{torn + 1}</text>
        {/* the page that just tore off, flying away */}
        {torn > 0 && (() => {
          const d = (f - from) % every;
          const k = d / every;
          const r = random(`cal${torn}`);
          return <rect x={-140 + k * (180 + r * 120)} y={-80 - k * 220 + k * k * 260} width={280} height={240} rx={16} fill={dark ? "#2e4f86" : "#eef1f5"} opacity={1 - k} transform={`rotate(${k * (40 + r * 60)} 0 0)`} stroke={dark ? P.cyan : P.navy} />;
        })()}
      </g>
    </Svg>
  );
};

// old field telephone (shakes and rings from `ring`)
const FieldPhone: React.FC<{ x: number; y: number; ring: number }> = ({ x, y, ring }) => {
  const f = useCurrentFrame();
  const on = f >= ring && f < ring + 40;
  const jx = on ? Math.sin(f * 2.6) * 8 : 0;
  return (
    <Svg>
      <g transform={`translate(${x + jx} ${y})`} {...O} strokeWidth={5}>
        <rect x={-170} y={-90} width={340} height={200} rx={26} fill="#6b4a2e" />
        <circle cx={0} cy={10} r={56} fill="#e9dcc2" />
        <circle cx={0} cy={10} r={14} fill={P.navy} />
        <path d={`M -150 -90 Q -150 -150 -90 ${-150 - (on ? Math.abs(Math.sin(f * 1.3)) * 18 : 0)} L 90 ${-150 - (on ? Math.abs(Math.sin(f * 1.3)) * 18 : 0)} Q 150 -150 150 -90`} fill="#3a2a1e" />
        <path d="M 170 40 Q 260 60 250 160 Q 240 240 320 260" fill="none" strokeWidth={6} />
      </g>
      {on && [0, 1, 2].map((k) => {
        const p = ((f - ring) / 12 + k / 3) % 1;
        return (
          <g key={k} opacity={1 - p} fill="none" stroke={P.yellow} strokeWidth={10} strokeLinecap="round">
            <path d={`M ${x - 230 - p * 80} ${y - 120 - p * 40} q -40 60 0 120`} />
            <path d={`M ${x + 230 + p * 80} ${y - 120 - p * 40} q 40 60 0 120`} />
          </g>
        );
      })}
    </Svg>
  );
};

// an icon disc with a coral strike-through ("no clock", "no sunlight")
const NoIcon: React.FC<{ x: number; y: number; at: number; kind: "clock" | "sun" }> = ({ x, y, at, kind }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at);
  const strike = lerp(f, at + 6, at + 14, 0, 1);
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${p})`} {...O} strokeWidth={6}>
        <circle r={110} fill="#fff" />
        {kind === "clock" ? (
          <g><circle r={62} fill="none" /><path d="M 0 0 L 0 -40 M 0 0 L 30 18" /></g>
        ) : (
          <g><circle r={34} fill={P.yellow} />{Array.from({ length: 8 }, (_, k) => <path key={k} d="M 0 -50 L 0 -72" transform={`rotate(${k * 45})`} stroke={P.yellow} strokeWidth={10} />)}</g>
        )}
        <path d="M -78 78 L 78 -78" stroke={P.coral} strokeWidth={18} strokeDasharray={222} strokeDashoffset={222 * (1 - strike)} />
      </g>
    </Svg>
  );
};

/* ---------------------------------------------------------------- A · hook */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const LOSE = W(wi("lose"));
  const WHY = W(wi("Why"));
  const STEAL = W(wi("steal"));
  const lamp = lerp(f, 0, 12, 0, 1);
  return (
    <AbsoluteFill>
      <Night glows={[[540, 520, P.cyan], [540, 1550, P.indigo]]} />
      {/* cave arch + stalactites + the headlamp cone */}
      <Svg>
        <path d="M -40 1920 L -40 900 Q 540 520 1120 900 L 1120 1920 Z" fill="#0d1a31" opacity={0.7} />
        {[160, 330, 560, 760, 930].map((x, k) => <path key={x} d={`M ${x - 26} ${760 - k % 2 * 60} L ${x} ${860 - k % 2 * 60 + (k % 3) * 20} L ${x + 26} ${760 - k % 2 * 60} Z`} fill="#24406e" stroke={P.cyan} strokeWidth={3} opacity={0.8} />)}
        <path d={`M 540 1180 L ${200} 1900 L ${880} 1900 Z`} fill={P.cyan} opacity={0.12 * lamp} />
      </Svg>
      <div style={{ position: "absolute", top: 210, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="2 months in a cave," at={[W(wi("two")), W(wi("months")), W(wi("in")), W(wi("cave"))]} size={104} color="#fff" font={HEAD} highlight={{ "2": P.cyan }} />
        <Rise text="lose 25 days." at={[LOSE, W(wi("twenty")), W(wi("days"))]} size={124} color={P.coral} font={HEAD} highlight={{ "25": P.yellow }} />
      </div>
      <Calendar x={540} y={1060} from={LOSE} every={2} n={24} dark />
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})`, ...glowText(P.yellow, 1.4) }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 230, color: P.yellow }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1610, left: 60, right: 60, opacity: f < STEAL - 6 ? 0 : 1 }}>
        <Rise text="What else does isolation steal?" at={W(wi("what")) } stagger={3} size={58} color="#fff" font={HEAD} highlight={{ steal: P.coral }} />
      </div>
      <HostIn x={900} y={1880} at={6} scale={0.5} mood={f > WHY ? "surprised" : "thinking"} glow />
      <Flash at={WHY} len={6} color={P.yellow} peak={0.35} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the glacier camp */
const Camp: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const CLOCK = W(wi("clock"));
  const SUN = W(wi("sunlight"));
  const drop = lerp(f, A, A + 24, -200, 0);
  return (
    <AbsoluteFill>
      <Night glows={[[540, 900, P.cyan], [200, 1600, P.indigo]]} />
      <Era text="1962 · FRANCE–ITALY" at={W(L(1))} dark />
      <div style={{ position: "absolute", top: 260, left: 50, right: 50, ...glowText(P.cyan) }}>
        <Rise text="Michel Siffre" at={[W(wi("Michel")), W(wi("Siffre"))]} size={110} color="#fff" font={HEAD} highlight={{ Siffre: P.cyan }} />
        <Rise text="alone on a glacier" at={[W(wi("alone")), W(wi("on", wi("alone"))), W(wi("a", wi("alone"))), W(wi("glacier"))]} size={78} color={ICE} font={HEAD} />
      </div>
      <Svg>
        {/* glacier ice floor + tent + a lamp */}
        <path d="M -40 1560 Q 540 1480 1120 1560 L 1120 1920 L -40 1920 Z" fill="#cfefff" stroke={P.cyan} strokeWidth={5} />
        <path d="M 120 1640 l 160 -30 M 600 1700 l 220 20" stroke="#9ad7f0" strokeWidth={5} strokeLinecap="round" />
        <g transform={`translate(0 ${drop})`}>
          <path d="M 560 1530 L 740 1250 L 920 1530 Z" fill={P.coral} stroke={P.navy} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 740 1250 L 700 1530 L 780 1530 Z" fill="#c9463c" stroke={P.navy} strokeWidth={4} strokeLinejoin="round" />
        </g>
        <circle cx={440} cy={1180} r={120} fill={P.yellow} opacity={0.14} />
        <Siffre x={380} y={1560} scale={1.15} expression={f > SUN ? "worried" : "neutral"} leftArm={14} rightArm={30} />
      </Svg>
      <Polaroid src="isolation/archival/siffre-portrait.jpg" x={640} y={930} w={240} h={250} at={W(wi("Siffre")) - 2} caption="Michel Siffre" credit="photo 2009 · JYB Devot · CC BY-SA 4.0" tilt={5} />
      <NoIcon x={300} y={760} at={CLOCK - 4} kind="clock" />
      <NoIcon x={780} y={760} at={SUN - 4} kind="sun" />
      <div style={{ position: "absolute", top: 900, left: 0, right: 0, display: "flex", justifyContent: "space-around", fontFamily: UI, fontWeight: 700, fontSize: 40, color: "#fff", letterSpacing: "0.1em" }}>
        <span style={{ opacity: f < CLOCK ? 0 : 1 }}>NO CLOCK</span>
        <span style={{ opacity: f < SUN ? 0 : 1 }}>NO SUNLIGHT</span>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · the phone rings */
const Ring_: React.FC = () => {
  const f = useCurrentFrame();
  const RANG = W(wi("rang"));
  const OVER = W(wi("over"));
  return (
    <AbsoluteFill>
      <Night glows={[[540, 900, P.yellow], [540, 1500, P.cyan]]} />
      <div style={{ position: "absolute", top: 240, left: 50, right: 50, ...glowText(P.yellow) }}>
        <Rise text="Then the phone rang." at={[W(L(2)), W(L(2) + 1), W(wi("phone")), RANG]} size={100} color="#fff" font={HEAD} highlight={{ rang: P.yellow }} />
      </div>
      <FieldPhone x={540} y={960} ring={RANG} />
      <Ring x={540} y={960} at={RANG} color={P.yellow} size={1100} />
      <div style={{ position: "absolute", top: 1330, left: 0, right: 0, textAlign: "center", opacity: f < OVER - 2 ? 0 : 1, transform: `scale(${pop(f, OVER - 2, { damping: 10 })})` }}>
        <div style={{ display: "inline-block", padding: "26px 60px", borderRadius: 40, background: "#fff", border: `6px solid ${P.navy}`, boxShadow: `0 0 50px ${P.yellow}88` }}>
          <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 120, color: P.navy }}>“It's over.”</span>
        </div>
      </div>
      <HostIn x={170} y={1880} at={W(L(2))} scale={0.5} mood="surprised" glow />
    </AbsoluteFill>
  );
};

// a big date card ("AUG 20")
const DateCard: React.FC<{ x: number; y: number; at: number; mon: string; day: string; label: string; hot?: boolean; strike?: number }> = ({ x, y, at, mon, day, label, hot, strike = 99999 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, { damping: hot ? 9 : 13 });
  const s = lerp(f, strike, strike + 10, 0, 1);
  return (
    <div style={{ position: "absolute", left: x - 210, top: y, width: 420, transform: `scale(${p}) rotate(${hot ? 2 : -3}deg)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
      <div style={{ fontFamily: UI, fontWeight: 700, fontSize: 36, letterSpacing: "0.12em", color: hot ? P.coral : P.navy }}>{label}</div>
      <div style={{ position: "relative", width: 420, height: 470, borderRadius: 36, background: "#fff", border: `7px solid ${hot ? P.coral : P.navy}`, boxShadow: hot ? `0 0 60px ${P.coral}77` : "0 20px 50px rgba(23,43,77,.18)", overflow: "hidden" }}>
        <div style={{ height: 120, background: hot ? P.coral : P.navy, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 84, color: "#fff" }}>{mon}</div>
        <div style={{ textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 250, lineHeight: 1.3, color: P.navy }}>{day}</div>
        {s > 0 && <svg width={420} height={470} style={{ position: "absolute", inset: 0 }}><path d="M 40 430 L 380 60" stroke={P.coral} strokeWidth={22} strokeLinecap="round" strokeDasharray={510} strokeDashoffset={510 * (1 - s)} /></svg>}
      </div>
    </div>
  );
};

/* ---------------------------------------------------------------- D · AUG 20 vs SEP 14 */
const Dates: React.FC = () => {
  const AUG = W(wi("August"));
  const SEP = W(wi("September"));
  return (
    <AbsoluteFill>
      <Light glows={[[260, 600, P.cyan], [860, 1300, P.coral]]} />
      <div style={{ position: "absolute", top: 200, left: 50, right: 50 }}>
        <Rise text="He was sure it was…" at={W(L(3))} stagger={4} size={88} color={P.navy} font={HEAD} />
      </div>
      <DateCard x={290} y={520} at={AUG - 2} mon="AUG" day="20" label="HIS GUESS" strike={SEP + 4} />
      <Shake hits={[SEP]} amp={22}>
        <DateCard x={790} y={600} at={SEP - 1} mon="SEP" day="14" label="REAL DATE" hot />
      </Shake>
      <Burst x={790} y={850} at={SEP} n={22} dist={420} />
      <div style={{ position: "absolute", top: 1230, left: 60, right: 60 }}>
        <Rise text="But it was September 14." at={[W(wi("But")), W(wi("it", wi("But"))), W(wi("was", wi("But"))), SEP, W(wi("fourteenth"))]} size={84} color={P.navy} font={HEAD} highlight={{ September: P.coral, "14.": P.coral }} />
      </div>
      <HostIn x={540} y={1880} at={W(L(3))} scale={0.55} mood="surprised" leftArm={40} rightArm={60} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · −25 DAYS */
const Lost: React.FC = () => {
  const f = useCurrentFrame();
  const A = W(L(4));
  const NUM = W(wi("twenty", L(4)));
  return (
    <AbsoluteFill>
      <Light glows={[[540, 760, P.yellow], [200, 1500, P.indigo]]} />
      <div style={{ position: "absolute", top: 220, left: 50, right: 50 }}>
        <Rise text="His brain had lost" at={[A, W(L(4) + 1), W(L(4) + 2), W(L(4) + 3)]} size={96} color={P.navy} font={HEAD} highlight={{ lost: P.coral }} />
      </div>
      {/* torn calendar pages raining down */}
      <Svg>
        {Array.from({ length: 14 }, (_, k) => {
          const t0 = NUM - 6 + k * 2;
          const p = Math.max(0, (f - t0) / 40);
          if (p <= 0 || p > 1.2) return null;
          const x = 80 + random(`pg${k}`) * 920;
          return <rect key={k} x={x} y={-120 + p * 1900} width={120} height={140} rx={12} fill="#fff" stroke={P.navy} strokeWidth={4} transform={`rotate(${(random(`pr${k}`) - 0.5) * 120 * p} ${x + 60} ${-50 + p * 1900})`} opacity={0.9} />;
        })}
      </Svg>
      <div style={{ position: "absolute", top: 560, left: 0, right: 0, textAlign: "center", opacity: f < NUM ? 0 : 1, transform: `scale(${pop(f, NUM, { damping: 9 })}) rotate(-4deg)` }}>
        <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 300, color: P.yellow, WebkitTextStroke: `10px ${P.navy}`, paintOrder: "stroke fill" }}>−25</span>
        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 150, marginTop: -60, color: P.navy }}>DAYS</div>
      </div>
      <Ring x={540} y={760} at={NUM} color={P.yellow} size={1200} />
      <BrainIn x={720} y={1720} scale={0.95} mood="shock" at={A + 4} leftArm={120} rightArm={120} />
      <HostIn x={260} y={1720} at={A + 2} scale={0.55} mood="worried" leftArm={30} rightArm={70} />
      <Flash at={NUM} len={6} color="#fff" peak={0.5} />
    </AbsoluteFill>
  );
};

export const Short1: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { camp: cutAt(1), ring: cutAt(2), dates: cutAt(3), lost: cutAt(4), end: cutAt(5) };
  const punch = [W(wi("Why")), W(wi("rang")), W(wi("September")), W(wi("twenty", L(4)))];
  return (
    <AbsoluteFill style={{ background: P.navy }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.camp} exit="zoom"><Hook /></Layer>
        <Layer id="camp" a={CUTS.camp} b={CUTS.ring} enter="zoom" exit="left"><Camp /></Layer>
        <Layer id="ring" a={CUTS.ring} b={CUTS.dates} enter="left" exit="up"><Ring_ /></Layer>
        <Layer id="dates" a={CUTS.dates} b={CUTS.lost} enter="up" exit="zoom"><Dates /></Layer>
        <Layer id="lost" a={CUTS.lost} b={CUTS.end} enter="zoom" exit="up"><Lost /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard /></Layer>
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(1)} />
    </AbsoluteFill>
  );
};

export { WE };
