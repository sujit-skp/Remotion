// SHORT 1 · "201 Hours in a Glass Booth" (Peter Tripp, 1959). Script: Stories/10 …/shorts/s1/script.txt.
// Word indexes = s1-words.json (lines start at 0, 28, 46, 63; CTA 84). Story 09 v2 Shorts style: something new every 2–3 s,
// the flying host with his wand, frame 0 already carries an on-screen hook, one glitch on "Why?".
//   A  a glowing glass booth in the night city; the HOURS counter races 0 → 201; cobwebs grow on his shoes; WHY?
//   B  the Flow still of a booth on a 1950s square (Illustration · AI image), JANUARY 1959 · TIMES SQUARE, ON AIR, FOR CHARITY
//   C  inside the booth: cartoon mice and a kitten scurry, a drawer slides open with soft flames; he jumps back
//   D  a pill bottle (STIMULANTS · LAST DAYS) → his brain with dream clouds leaking out: DREAMING WHILE AWAKE?
import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { Tripp } from "../NoSleep/lib/cast";
import { BrainIn, EndCard, Era, FadeEnd, FlyingHost, Layer, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const BOOTH = { x: 540, y: 1480, w: 640, h: 760 };

const BoothBox: React.FC<{ glow: number; label: string }> = ({ glow, label }) => (
  <g>
    <circle cx={BOOTH.x} cy={BOOTH.y - BOOTH.h / 2} r={520} fill="#fff3b0" opacity={0.12 + 0.12 * glow} />
    <rect x={BOOTH.x - BOOTH.w / 2} y={BOOTH.y - BOOTH.h} width={BOOTH.w} height={BOOTH.h} fill="#dff3fb" opacity={0.78} stroke={P.navy} strokeWidth={6} />
    <rect x={BOOTH.x - BOOTH.w / 2 - 24} y={BOOTH.y - BOOTH.h - 60} width={BOOTH.w + 48} height={64} rx={14} fill={P.coral} stroke={P.navy} strokeWidth={5} />
    <text x={BOOTH.x} y={BOOTH.y - BOOTH.h - 16} textAnchor="middle" fontFamily={UI} fontWeight={700} fontSize={34} fill="#fff" letterSpacing="3">{label}</text>
    <path d={`M ${BOOTH.x - 110} ${BOOTH.y - BOOTH.h} L ${BOOTH.x - 110} ${BOOTH.y} M ${BOOTH.x + 110} ${BOOTH.y - BOOTH.h} L ${BOOTH.x + 110} ${BOOTH.y}`} stroke={P.navy} strokeWidth={3} opacity={0.5} />
    <rect x={BOOTH.x + 40} y={BOOTH.y - 300} width={260} height={24} rx={8} fill="#a8774f" stroke={P.navy} strokeWidth={4} />
    <rect x={BOOTH.x + 70} y={BOOTH.y - 276} width={20} height={276} fill="#8a6f5a" />
    <rect x={BOOTH.x + 250} y={BOOTH.y - 276} width={20} height={276} fill="#8a6f5a" />
  </g>
);

/* ---------------------------------------------------------------- A · the booth at night (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const HRS = W(3);
  const WEB = W(18);
  const WHY = W(22);
  const n = Math.round(201 * lerp(f, HRS - 4, W(7) + 4, 0, 1));
  const web = lerp(f, WEB - 4, WEB + 14, 0, 1);
  const tag = 1 - lerp(f, W(3) - 6, W(3), 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #24407a 100%)", overflow: "hidden" }}>
      <Svg>
        {/* city windows */}
        {Array.from({ length: 40 }, (_, k) => (
          <rect key={k} x={30 + (k % 8) * 132} y={640 + Math.floor(k / 8) * 40 + (k % 3) * 6} width={60} height={22} rx={4} fill="#ffe8a8" opacity={0.18 + 0.2 * random(`w${k}`)} />
        ))}
        <BoothBox glow={0.5 + 0.5 * Math.sin(f / 8)} label="WAKE-A-THON" />
        <Tripp x={BOOTH.x - 120} y={BOOTH.y} scale={1.5} headphones expression={f > WEB ? "worried" : "happy"} leftArm={14} rightArm={f < WEB ? 60 : 20} />
        {/* cobwebs grow over his shoes */}
        {web > 0 && (
          <g opacity={web} stroke="#ffffff" strokeWidth={3} fill="none">
            {[-60, 20].map((dx) => (
              <g key={dx} transform={`translate(${BOOTH.x - 120 + dx} ${BOOTH.y - 14}) scale(${web})`}>
                <path d="M -44 0 L 44 0 M 0 -44 L 0 30 M -32 -32 L 32 20 M 32 -32 L -32 20" />
                <circle cx={0} cy={-6} r={18} />
                <circle cx={0} cy={-6} r={34} />
              </g>
            ))}
          </g>
        )}
        {/* the hours counter */}
        <g transform="translate(540 600)">
          <rect x={-250} y={-90} width={500} height={150} rx={28} fill={P.navy} stroke="#fff" strokeWidth={5} />
          <text x={0} y={30} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={120} fill={P.yellow}>{n} H</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="201 hours awake" at={[W(1), HRS, W(7)]} size={104} color="#fff" font={HEAD} highlight={{ "201": P.yellow }} />
        <Rise text="in a glass booth" at={[W(8), W(9), W(10), W(11)]} size={78} color="#fff" font={HEAD} />
      </div>
      {/* on-screen hook from frame 0 */}
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.yellow, border: `5px solid ${P.navy}`, fontFamily: HEAD, fontWeight: 800, fontSize: 54, color: P.navy, transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>NO SLEEP. 8 DAYS.</div>
      </div>
      <div style={{ position: "absolute", top: 1560, left: 40, right: 40, opacity: f < WEB - 2 ? 0 : 1 - lerp(f, WHY - 4, WHY, 0, 1) }}>
        <Rise text="cobwebs in your shoes" at={[W(17), WEB, W(19), W(20)]} size={72} color={P.yellow} font={HEAD} />
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1540, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 210, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <div style={{ position: "absolute", top: 1790, left: 60, right: 60, opacity: f < W(23) ? 0 : 1 }}>
        <Rise text="What was your brain doing?" at={W(23)} stagger={3} size={52} color="#fff" font={HEAD} highlight={{ "brain": P.cyan }} />
      </div>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · Times Square, 1959 */
const Square: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(1);
  const z = 1.05 + 0.15 * lerp(f, A, cutAt(2), 0, 1);
  const onAir = f > W(35) && Math.floor(f / 8) % 2 === 0;
  return (
    <AbsoluteFill style={{ background: "#0b0d14", overflow: "hidden" }}>
      <Img src={staticFile("nosleep/flow/booth-square-1959.png")} style={{ position: "absolute", height: "100%", left: "50%", transform: `translateX(-50%) scale(${z})`, transformOrigin: "50% 60%", filter: "brightness(1.15) saturate(1.2)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(10,20,50,.75) 0%, rgba(10,20,50,0) 35%, rgba(10,20,50,0) 65%, rgba(10,20,50,.8) 100%)" }} />
      <Era text="JANUARY 1959 · TIMES SQUARE" at={W(28)} dark />
      <div style={{ position: "absolute", top: 280, left: 50, right: 50 }}>
        <Rise text="Radio DJ Peter Tripp" at={[W(30), W(31), W(32), W(33)]} size={96} color="#fff" font={HEAD} highlight={{ Peter: P.yellow, Tripp: P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 1430, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
        <div style={{ padding: "14px 30px", borderRadius: 999, background: onAir ? P.coral : "#5c2a2a", border: "4px solid #fff", fontFamily: UI, fontWeight: 800, fontSize: 46, color: "#fff", letterSpacing: "0.1em", opacity: f < W(35) ? 0 : 1, transform: `scale(${pop(f, W(35))})`, boxShadow: onAir ? `0 0 40px ${P.coral}` : "none" }}>● ON AIR</div>
        <div style={{ padding: "14px 30px", borderRadius: 999, background: P.yellow, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 800, fontSize: 46, color: P.navy, opacity: f < W(45) ? 0 : 1, transform: `scale(${pop(f, W(45))})` }}>FOR CHARITY</div>
      </div>
      <div style={{ position: "absolute", bottom: 40, right: 40, padding: "6px 14px", borderRadius: 10, background: "rgba(0,0,0,.55)", fontFamily: UI, fontSize: 24, color: "#fff" }}>Illustration · AI image</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · the visions */
const Mouse: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} {...O} strokeWidth={3}>
    <ellipse cx={0} cy={-18} rx={40} ry={22} fill="#c9ced6" />
    <circle cx={36} cy={-26} r={16} fill="#c9ced6" />
    <circle cx={30} cy={-40} r={9} fill="#f4c4c0" />
    <circle cx={44} cy={-28} r={3} fill={P.navy} />
    <path d="M -40 -16 Q -80 -30 -90 -6" fill="none" stroke="#e8a7a0" strokeWidth={5} />
  </g>
);
const Kitten: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
    <ellipse cx={0} cy={-34} rx={56} ry={34} fill={P.yellow} />
    <circle cx={50} cy={-70} r={30} fill={P.yellow} />
    <path d="M 30 -94 l 6 -24 l 14 20 M 56 -96 l 10 -22 l 10 22" fill={P.yellow} />
    <circle cx={60} cy={-72} r={4} fill={P.navy} />
    <path d="M -56 -40 Q -96 -70 -80 -100" fill="none" stroke={P.navy} strokeWidth={10} />
    <path d="M -56 -40 Q -96 -70 -80 -100" fill="none" stroke={P.yellow} strokeWidth={6} />
  </g>
);
const Visions: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(2);
  const MICE = W(49);
  const KIT = W(51);
  const FLAME = W(57);
  const drawer = lerp(f, W(56) - 4, W(56) + 8, 0, 1);
  const run = Math.max(0, f - MICE);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #24407a 0%, #3b4a7a 100%)", overflow: "hidden" }}>
      <Svg>
        <BoothBox glow={0.4} label="HOUR 100+" />
        <Tripp x={BOOTH.x - 140} y={BOOTH.y} scale={1.5} headphones expression={f > FLAME ? "shock" : f > MICE ? "worried" : "neutral"} leftArm={f > FLAME ? 130 : 14} rightArm={f > FLAME ? 120 : 14} />
        {f >= MICE - 2 && [0, 1, 2].map((k) => <Mouse key={k} x={-120 + ((run * 9 + k * 260) % 1350)} y={BOOTH.y - 4} />)}
        {f >= KIT - 2 && <Kitten x={1220 - ((f - KIT) * 8) % 1500} y={BOOTH.y + 6} />}
        {/* the drawer with soft flames */}
        <g {...O} strokeWidth={4}>
          <rect x={BOOTH.x + 60 + 120 * drawer} y={BOOTH.y - 268} width={190} height={62} rx={8} fill="#7a5a43" />
          {f >= FLAME - 2 && [0, 1, 2].map((k) => (
            <path key={k} d={`M ${BOOTH.x + 120 + 120 * drawer + k * 44} ${BOOTH.y - 270} q -22 -50 ${6 + Math.sin(f / 3 + k) * 8} -${90 + k * 14} q 28 50 -6 ${90 + k * 14} Z`} fill={k === 1 ? P.yellow : P.coral} opacity={0.9} />
          ))}
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 220, left: 50, right: 50 }}>
        <Rise text="Then he saw things." at={[W(46), W(47), W(48), MICE]} size={96} color="#fff" font={HEAD} highlight={{ "things.": P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 420, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: P.navy, opacity: f < MICE ? 0 : 1, transform: `scale(${pop(f, MICE)})` }}>Mice + kittens</div>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: P.coral, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: "#fff", opacity: f < FLAME ? 0 : 1, transform: `scale(${pop(f, FLAME)})` }}>Flames in a drawer</div>
      </div>
      <Ring x={BOOTH.x + 180} y={BOOTH.y - 300} at={FLAME} color={P.yellow} size={700} />
      <Era text="HOUR 100 AND UP" at={A + 6} top={1780} dark />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · drugs, or dreams? */
const Dreams: React.FC = () => {
  const f = useCurrentFrame();
  const PILL = W(66);
  const IDEA = W(71);
  const DREAM = W(79);
  const clouds = lerp(f, DREAM - 6, DREAM + 16, 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #f7f8f2 0%, #e9e4ff 100%)", overflow: "hidden" }}>
      <Svg>
        {/* pill bottle */}
        <g transform={`translate(300 800) scale(${f < PILL ? 0 : pop(f, PILL)})`} {...O} strokeWidth={5}>
          <rect x={-90} y={-120} width={180} height={230} rx={22} fill="#f9d2a8" />
          <rect x={-104} y={-160} width={208} height={56} rx={12} fill={P.navy} />
          <rect x={-70} y={-50} width={140} height={90} rx={8} fill="#fff" />
          <text x={0} y={8} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={26} fill={P.navy} stroke="none">RX</text>
        </g>
        {/* dream clouds leaking out of the brain */}
        {clouds > 0 && [0, 1, 2, 3].map((k) => (
          <g key={k} opacity={clouds} transform={`translate(${700 + Math.cos(k * 1.6) * 200 * clouds} ${1100 - k * 120 * clouds - 6 * Math.sin(f / 8 + k)})`}>
            <ellipse cx={0} cy={0} rx={90} ry={48} fill={["#f6d7f2", "#d7e9ff", "#fff3b0", "#e0f7e9"][k]} stroke={P.navy} strokeWidth={4} />
            <ellipse cx={-36} cy={-24} rx={40} ry={32} fill={["#f6d7f2", "#d7e9ff", "#fff3b0", "#e0f7e9"][k]} />
          </g>
        ))}
      </Svg>
      <BrainIn x={700} y={1620} scale={1.15} mood={f > DREAM ? "shock" : "worried"} at={IDEA - 6} leftArm={40} rightArm={50} />
      <div style={{ position: "absolute", top: 210, left: 50, right: 50 }}>
        <Rise text="Stimulants, near the end." at={[W(63), W(64), W(65), PILL, W(68), W(69), W(70)]} size={84} color={P.navy} font={HEAD} highlight={{ "Stimulants,": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 440, left: 50, right: 50, opacity: f < IDEA ? 0 : 1 }}>
        <Rise text="Or a brain dreaming while awake?" at={[IDEA, W(76), W(77), DREAM, W(80), W(83)]} size={76} color={P.indigo} font={HEAD} highlight={{ "dreaming": P.coral, "awake?": P.coral }} />
      </div>
      <Ring x={700} y={1100} at={DREAM} color={P.indigo} size={900} />
    </AbsoluteFill>
  );
};

export const Short1: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { sq: cutAt(1), vis: cutAt(2), dr: cutAt(3), end: cutAt(4) };
  const punch = [W(22), W(57), W(79)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.sq + 12} exit="fade"><Hook /></Layer>
        <Layer id="sq" a={CUTS.sq} b={CUTS.vis + 12} enter="fade"><Square /></Layer>
        <Layer id="vis" a={CUTS.vis} b={CUTS.dr + 12} enter="fade"><Visions /></Layer>
        <Layer id="dr" a={CUTS.dr} b={CUTS.end} enter="fade" exit="up"><Dreams /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1250, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: 10, x: 930, y: 1380, s: 0.5, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.sq + 16, x: 900, y: 1820, s: 0.5, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.vis + 18, x: 940, y: 900, s: 0.5, face: -1, mood: "surprised", ra: 125 },
          { at: CUTS.dr + 18, x: 220, y: 1500, s: 0.55, face: 1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(92) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(1)} />
    </AbsoluteFill>
  );
};
