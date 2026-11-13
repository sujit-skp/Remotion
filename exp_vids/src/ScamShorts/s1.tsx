// SHORT 1 · "The Man Who Sold the Eiffel Tower" (Victor Lustig, 1925). Script: Stories/11 …/shorts/s1/script.txt.
// Word indexes = s1-words.json (lines start at 0, 22, 46, 61, 71; CTA 81). Story 10 Shorts style: something new every 2–3 s,
// the flying host with his wand, frame 0 already carries an on-screen hook, one glitch on "Why?".
//   A  the Eiffel Tower at night with a FOR SALE tag; a money bag flies off; the police door stays shut; WHY?
//   B  Lustig's real 1931 photo (polaroid, credit) → the cartoon Lustig with official papers; three dealers; SECRET stamp
//   C  the hotel suite (Flow still, labelled): Poisson isn't sure; Lustig holds out his hand: BRIBE
//   D  "IT FELT REAL" → the money bag slides to Lustig → he vanishes in a puff
//   E  the police door: Poisson stops, sweating; WHO DO YOU COMPLAIN TO?
// Facts: Story 11 script lines 36–51 + review.md (Lustig, 1925, scrap-metal dealers, the bribe, Poisson never went to police).
import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame } from "remotion";
import { Dealer, Lustig, Poisson } from "../Scam/lib/cast";
import { EndCard, Era, FadeEnd, FlyingHost, Layer, Polaroid, Svg, cutAt, punchAt } from "./common";
import { ColorFilters, Flash, Glitch, Grain, HEAD, Light, P, Ring, Rise, Shake, UI, W, lerp, pop, total } from "./kit";

const O = { stroke: P.navy, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** The Eiffel Tower, drawn tall for the vertical frame (base centre x, ground y, height h). */
export const Tower: React.FC<{ x: number; y: number; h: number; glow?: number }> = ({ x, y, h, glow = 0 }) => {
  const w = h * 0.42;
  const top = y - h;
  return (
    <g {...O} strokeWidth={5}>
      {glow > 0 && <ellipse cx={x} cy={y - h * 0.45} rx={w * 1.1} ry={h * 0.6} fill="#ffe8a8" opacity={0.18 * glow} stroke="none" />}
      <path d={`M ${x - w / 2} ${y} Q ${x - w * 0.18} ${y - h * 0.45} ${x - 10} ${top + 40} L ${x + 10} ${top + 40} Q ${x + w * 0.18} ${y - h * 0.45} ${x + w / 2} ${y} L ${x + w * 0.3} ${y} Q ${x} ${y - h * 0.22} ${x - w * 0.3} ${y} Z`} fill="#b07a4a" />
      {[0.22, 0.48].map((k) => (
        <rect key={k} x={x - w * (0.36 - k * 0.42)} y={y - h * k - 14} width={w * (0.72 - k * 0.84)} height={22} rx={4} fill="#8c5a32" />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M ${x - w * 0.42 + i * w * 0.105} ${y - h * 0.05} L ${x - w * 0.36 + (i + 1) * w * 0.08} ${y - h * 0.2}`} stroke="#6d4424" strokeWidth={3} opacity={0.6} />
      ))}
      <path d={`M ${x - 8} ${top + 40} L ${x} ${top} L ${x + 8} ${top + 40} Z`} fill="#8c5a32" />
    </g>
  );
};
export const MoneyBag: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={4}>
    <path d="M -60 -20 Q -74 60 0 66 Q 74 60 60 -20 Q 40 -44 0 -44 Q -40 -44 -60 -20 Z" fill="#c9b48a" />
    <path d="M -22 -44 L -32 -70 L 32 -70 L 22 -44" fill="#b39c6e" />
    <text x={0} y={34} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={60} fill="#2f6b3a" stroke="none">F</text>
  </g>
);
const PoliceDoor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={5}>
    <rect x={-170} y={-440} width={340} height={440} fill="#e9e4da" />
    <rect x={-110} y={-330} width={220} height={330} rx={8} fill="#3d405b" />
    <circle cx={80} cy={-160} r={10} fill={P.yellow} />
    <rect x={-150} y={-420} width={300} height={70} rx={10} fill={P.navy} />
    <text x={0} y={-372} textAnchor="middle" fontFamily={UI} fontWeight={800} fontSize={40} fill="#fff" stroke="none" letterSpacing="4">POLICE</text>
  </g>
);

/* ---------------------------------------------------------------- A · the tower for sale (hook) */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const SALE = W(2);
  const BAG = W(11);
  const DOOR = W(17);
  const WHY = W(21);
  const tag = 1 - lerp(f, W(4) - 6, W(4), 0, 1);
  const bagT = lerp(f, BAG, BAG + 24, 0, 1);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #172B4D 0%, #2c4a86 70%, #3a5a9a 100%)", overflow: "hidden" }}>
      <Svg>
        {Array.from({ length: 34 }, (_, k) => (
          <circle key={k} cx={random(`st${k}`) * 1080} cy={random(`sy${k}`) * 700} r={2 + random(`sr${k}`) * 3} fill="#fff" opacity={0.3 + 0.4 * Math.abs(Math.sin(f / 20 + k))} />
        ))}
        <rect x={-20} y={1500} width={1120} height={440} fill="#4a5f8a" />
        <Tower x={540} y={1500} h={1080} glow={0.6 + 0.4 * Math.sin(f / 10)} />
        {/* FOR SALE tag swinging on the tower */}
        <g transform={`translate(610 ${780}) rotate(${Math.sin(f / 9) * 6}) scale(${f < SALE ? 0 : pop(f, SALE)})`}>
          <path d="M 0 -60 L 0 0" stroke={P.navy} strokeWidth={4} />
          <rect x={-130} y={0} width={260} height={110} rx={14} fill={P.yellow} stroke={P.navy} strokeWidth={6} />
          <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={56} fill={P.navy}>FOR SALE</text>
        </g>
        {/* a fortune flies off */}
        {f >= BAG - 2 && bagT < 1 && <MoneyBag x={lerp(f, BAG, BAG + 24, 300, 1240)} y={1380 - Math.sin(bagT * Math.PI) * 300} s={1.2} />}
        {/* the police door stays shut */}
        <g opacity={f < DOOR ? 0 : 1 - lerp(f, WHY - 4, WHY, 0, 0.6)}>
          <PoliceDoor x={850} y={1500} s={0.75 * Math.min(1, pop(f, DOOR))} />
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="You'd never buy" at={[W(0), W(1), W(2)]} size={92} color="#fff" font={HEAD} />
        <Rise text="the Eiffel Tower" at={[W(3), W(4), W(5)]} size={104} color={P.yellow} font={HEAD} />
      </div>
      {/* on-screen hook from frame 0 */}
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: tag }}>
        <div style={{ padding: "12px 26px", borderRadius: 28, background: P.coral, border: `5px solid #fff`, fontFamily: HEAD, fontWeight: 800, fontSize: 56, color: "#fff", transform: `rotate(-3deg) scale(${0.97 + 0.03 * Math.sin(f / 5)})` }}>SOLD. TO A STRANGER.</div>
      </div>
      <Era text="1925 · PARIS" at={W(7)} dark top={520} />
      <div style={{ position: "absolute", top: 1540, left: 40, right: 40, opacity: f < BAG - 2 ? 0 : 1 - lerp(f, WHY - 4, WHY, 0, 1) }}>
        <Rise text="lost a fortune" at={[BAG, W(12), W(13)]} size={80} color="#fff" font={HEAD} highlight={{ fortune: P.yellow }} />
        <Rise text="never told the police" at={[W(17), W(18), W(19), W(20)]} size={64} color={P.cyan} font={HEAD} />
      </div>
      <Shake hits={[WHY]} amp={20}>
        <Glitch at={[WHY]} len={6}>
          <div style={{ position: "absolute", top: 1560, left: 0, right: 0, textAlign: "center", opacity: f < WHY ? 0 : 1, transform: `scale(${pop(f, WHY, { damping: 9 })})` }}>
            <span style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 220, color: P.yellow, WebkitTextStroke: `9px ${P.navy}`, paintOrder: "stroke fill" }}>WHY?</span>
          </div>
        </Glitch>
      </Shake>
      <Flash at={WHY} len={6} color={P.yellow} peak={0.3} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- B · the con man and the dealers */
const ConMan: React.FC = () => {
  const f = useCurrentFrame();
  const NAME = W(26);
  const OFF = W(31);
  const DEAL = W(37);
  const SECRET = W(45);
  const photoOut = OFF - 6;
  return (
    <AbsoluteFill>
      <Light glows={[[300, 500, P.yellow], [800, 1500, P.cyan]]} />
      <Polaroid src="scam/archival/lustig-1931.jpg" x={250} y={430} w={520} h={620} at={NAME - 4} out={photoOut} caption="VICTOR LUSTIG" credit="US Department of Justice · public domain" tilt={-3} />
      <Svg>
        <g opacity={lerp(f, photoOut, photoOut + 8, 0, 1)}>
          <Lustig x={300} y={1380} scale={1.55} facing={1} expression="smug" leftArm={14} holdSpan={50} hold={
            <g transform="translate(0 40)">
              <rect x={-58} y={-44} width={116} height={88} rx={6} fill="#fffdf6" stroke={P.navy} strokeWidth={2} />
              <circle cx={0} cy={-14} r={14} fill="#d9c27a" stroke={P.navy} strokeWidth={1.6} />
              <path d="M -40 14 L 40 14 M -40 28 L 28 28" stroke="#c9c0b0" strokeWidth={5} strokeLinecap="round" />
            </g>
          } />
          {[0, 1, 2].map((k) => (
            <g key={k} opacity={f < DEAL + k * 3 ? 0 : 1}>
              <Dealer x={650 + k * 150} y={1400 + (k % 2) * 30} scale={1.05} n={k} facing={-1} expression="neutral" leftArm={14} rightArm={14} />
            </g>
          ))}
        </g>
      </Svg>
      <div style={{ position: "absolute", top: 170, left: 50, right: 50 }}>
        <Rise text="A con man called Victor Lustig" at={[W(22), W(23), W(24), W(25), NAME, W(27)]} size={84} color={P.navy} font={HEAD} highlight={{ Victor: P.coral, Lustig: P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: P.navy, opacity: f < OFF ? 0 : 1, transform: `scale(${pop(f, OFF)})` }}>posed as a government official</div>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: P.yellow, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: P.navy, opacity: f < DEAL ? 0 : 1, transform: `scale(${pop(f, DEAL)})` }}>told scrap-metal dealers</div>
      </div>
      {f >= SECRET && (
        <div style={{ position: "absolute", top: 1680, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "8px 36px", border: `8px solid ${P.coral}`, borderRadius: 16, fontFamily: HEAD, fontWeight: 800, fontSize: 84, color: P.coral, background: "#fffaf0", transform: `rotate(-6deg) scale(${2 - Math.min(1, pop(f, SECRET))})` }}>SECRET</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- C · the hotel suite: the bribe */
const Suite: React.FC = () => {
  const f = useCurrentFrame();
  const A = cutAt(2);
  const OFFX = W(51);
  const BRIBE = W(60);
  const z = 1.06 + 0.1 * lerp(f, A, cutAt(3), 0, 1);
  return (
    <AbsoluteFill style={{ background: "#0b0d14", overflow: "hidden" }}>
      <Img src={staticFile("scam/flow/s02-paris-suite.jpg")} style={{ position: "absolute", height: "100%", left: "50%", transform: `translateX(-50%) scale(${z})`, transformOrigin: "50% 60%", filter: "brightness(1.1) saturate(1.15)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,15,10,.7) 0%, rgba(20,15,10,0) 30%, rgba(20,15,10,0) 55%, rgba(20,15,10,.75) 100%)" }} />
      <Svg>
        <Poisson x={330} y={1640} scale={1.5} facing={1} expression={f > BRIBE + 6 ? "neutral" : "worried"} leftArm={14} rightArm={14} />
        <Lustig x={760} y={1640} scale={1.5} facing={-1} expression="smug" rightArm={14} leftArm={f > BRIBE - 6 ? 75 : 14} />
      </Svg>
      <Era text="AN EXPENSIVE HOTEL" at={A + 6} dark />
      <div style={{ position: "absolute", top: 290, left: 50, right: 50 }}>
        <Rise text="André Poisson" at={[W(48), W(49)]} size={96} color="#fff" font={HEAD} highlight={{ "Poisson,": P.yellow, Poisson: P.yellow }} />
      </div>
      <div style={{ position: "absolute", top: 470, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: "#fff", border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 44, color: P.navy, opacity: f < OFFX ? 0 : 1, transform: `scale(${pop(f, OFFX)})` }}>something felt off</div>
        <div style={{ padding: "12px 30px", borderRadius: 999, background: P.coral, border: `4px solid #fff`, fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: "#fff", opacity: f < BRIBE ? 0 : 1, transform: `scale(${pop(f, BRIBE)})` }}>A BRIBE</div>
      </div>
      <Ring x={520} y={1300} at={BRIBE} color={P.yellow} size={500} />
      <div style={{ position: "absolute", bottom: 40, right: 40, padding: "6px 14px", borderRadius: 10, background: "rgba(0,0,0,.55)", fontFamily: UI, fontSize: 24, color: "#fff" }}>Illustration · AI image</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- D · it felt real: paid, vanished */
const Paid: React.FC = () => {
  const f = useCurrentFrame();
  const REAL = W(64);
  const PAY = W(67);
  const GONE = W(70);
  const vanish = lerp(f, GONE, GONE + 10, 0, 1);
  return (
    <AbsoluteFill>
      <Light glows={[[540, 700, P.yellow], [300, 1500, P.coral]]} />
      <Svg>
        <Poisson x={300} y={1500} scale={1.5} facing={1} expression="happy" leftArm={14} rightArm={f < PAY ? 60 : 14} />
        <g opacity={1 - vanish}>
          <Lustig x={790} y={1500} scale={1.5} facing={-1} expression="smug" rightArm={14} leftArm={f > PAY + 8 ? 55 : 14} />
        </g>
        {vanish > 0 && vanish < 1 && Array.from({ length: 9 }, (_, k) => (
          <circle key={k} cx={790 + Math.cos(k) * 140 * vanish} cy={1200 + Math.sin(k * 1.7) * 220 * vanish} r={60 * (1 - vanish) + 10} fill="#e5e7eb" opacity={1 - vanish} />
        ))}
        {f >= PAY - 4 && vanish < 1 && <MoneyBag x={lerp(f, PAY, PAY + 14, 420, 700)} y={1260} s={1.1} />}
      </Svg>
      <div style={{ position: "absolute", top: 230, left: 40, right: 40 }}>
        <Rise text="That made it feel real." at={[W(61), W(62), W(63), REAL, W(65)]} size={92} color={P.navy} font={HEAD} highlight={{ "real.": P.coral }} />
      </div>
      <div style={{ position: "absolute", top: 520, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 20 }}>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: P.yellow, border: `4px solid ${P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 48, color: P.navy, opacity: f < PAY ? 0 : 1, transform: `scale(${pop(f, PAY)})` }}>PAID</div>
        <div style={{ padding: "12px 26px", borderRadius: 999, background: P.navy, border: `4px solid #fff`, fontFamily: UI, fontWeight: 700, fontSize: 48, color: "#fff", opacity: f < GONE ? 0 : 1, transform: `scale(${pop(f, GONE)})` }}>VANISHED</div>
      </div>
      <Ring x={790} y={1200} at={GONE} color={P.cyan} size={700} />
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- E · who do you complain to? */
const Police: React.FC = () => {
  const f = useCurrentFrame();
  const Q = W(71);
  const BRIBED = W(78);
  return (
    <AbsoluteFill>
      <Light glows={[[700, 600, P.cyan], [300, 1500, P.yellow]]} />
      <Svg>
        <PoliceDoor x={740} y={1520} s={1.2} />
        <Poisson x={300} y={1520} scale={1.5} facing={1} expression="worried" leftArm={14} rightArm={f > BRIBED ? 40 : 14} sweat={f > BRIBED ? 2 : 1} />
      </Svg>
      <div style={{ position: "absolute", top: 210, left: 40, right: 40 }}>
        <Rise text="Who do you complain to?" at={[Q, W(72), W(73), W(74), W(75)]} size={92} color={P.navy} font={HEAD} highlight={{ "complain": P.coral }} />
      </div>
      {f >= BRIBED && (
        <div style={{ position: "absolute", top: 1620, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
          <div style={{ padding: "8px 30px", border: `8px solid ${P.coral}`, borderRadius: 16, fontFamily: HEAD, fontWeight: 800, fontSize: 64, color: P.coral, background: "#fffaf0", transform: `rotate(-4deg) scale(${2 - Math.min(1, pop(f, BRIBED))})` }}>HE BRIBED AN OFFICIAL</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const Short1: React.FC = () => {
  const f = useCurrentFrame();
  const CUTS = { con: cutAt(1), suite: cutAt(2), paid: cutAt(3), pol: cutAt(4), end: cutAt(5) };
  const punch = [W(21), W(60), W(78)];
  return (
    <AbsoluteFill style={{ background: "#172B4D" }}>
      <ColorFilters />
      <AbsoluteFill style={{ transform: `scale(${1 + punchAt(f, punch)})` }}>
        <Layer id="hook" a={0} b={CUTS.con + 12} exit="fade"><Hook /></Layer>
        <Layer id="con" a={CUTS.con} b={CUTS.suite + 12} enter="fade"><ConMan /></Layer>
        <Layer id="suite" a={CUTS.suite} b={CUTS.paid + 12} enter="fade"><Suite /></Layer>
        <Layer id="paid" a={CUTS.paid} b={CUTS.pol + 12} enter="fade"><Paid /></Layer>
        <Layer id="pol" a={CUTS.pol} b={CUTS.end} enter="fade" exit="up"><Police /></Layer>
        <Layer id="end" a={CUTS.end} b={99999} enter="up"><EndCard host={false} /></Layer>
        <FlyingHost keys={[
          { at: -16, x: 1300, y: 1250, face: -1, mood: "happy", ra: 60, wand: "up" },
          { at: 10, x: 930, y: 1020, s: 0.45, face: -1, mood: "surprised", ra: 60, wand: "up" },
          { at: CUTS.con + 18, x: 940, y: 900, s: 0.45, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.suite + 18, x: 940, y: 900, s: 0.48, face: -1, mood: "surprised", ra: 125 },
          { at: CUTS.paid + 16, x: 985, y: 1860, s: 0.42, face: -1, mood: "happy", ra: 120 },
          { at: CUTS.pol + 16, x: 900, y: 860, s: 0.5, face: -1, mood: "thinking", ra: 120 },
          { at: CUTS.end + 10, x: 180, y: 1830, face: 1, mood: "happy", ra: 40 },
          { at: W(93) + 10, x: 180, y: 1830, face: 1, mood: "happy", wave: true },
        ]} />
      </AbsoluteFill>
      <Grain opacity={0.035} />
      <FadeEnd total={total(1)} />
    </AbsoluteFill>
  );
};
