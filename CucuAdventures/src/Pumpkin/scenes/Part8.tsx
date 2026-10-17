import React from "react";
import { Bella, Costume, Flicker, Goldie, Kid, Mayor, Roundy, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Patch, Shot, SoftGlow, TextBubble, Twinkle, at, camAt, patchRow } from "../kit";
import { P, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, talk } from "../timing";
import { Clouds, Cobbles, Hills, House, Lantern, Sky, Stage } from "../world";

// Part 8 (11:57 – 14:00): The Great Pumpkin Glow.
// Shot Q (town square): a big crowd, so the camera stays wide (zoom 1.0–1.08) and every character sits inside the frame's
// safe area (x 100–1820, ground ≤ 1012); who is speaking reads from lip-sync, sparkles and movement, not tight close-ups.
// Shot R (the parade): one well-spaced line marching left → right, the camera following the leader.

export const T_Q8 = S(7).start;
export const T_R8 = L(123).start - 0.15;
export const PART8_END = S(8).start;

// ---------- the square ----------
const STAGE_X = 960;
const STAGE_TOP = 676;
const MAYOR_S = 0.62;
const BELLA_AT: [number, number] = [330, 1005];
const ROUNDY_AT: [number, number] = [560, 1010];
const KIDS: { c: Costume; x: number; s: number; seed: number }[] = [
  { c: "witch", x: 760, s: 0.72, seed: 1 }, // the girl who calls out "Look! Something's coming!"
  { c: "hero", x: 880, s: 0.72, seed: 2 },
  { c: "pirate", x: 1000, s: 0.72, seed: 3 },
  { c: "monster", x: 1120, s: 0.68, seed: 5 },
  { c: "teddy", x: 1640, s: 0.68, seed: 4 },
];
const TOBY_AT: [number, number] = [1340, 1010];
const BACK_L = patchRow(862, 160, 560, 0.42, 1);
const BACK_R = patchRow(862, 1370, 1770, 0.42, 6);
const LANTERNS = [180, 300, 420, 540, 660, 780, 1140, 1260, 1380, 1500, 1620, 1740];
const lanternY = (x: number) => (x < 960 ? 300 + Math.sin(((x - 120) / 780) * Math.PI) * 60 : 300 + Math.sin(((x - 1020) / 780) * Math.PI) * 60);

const Square: React.FC<{ t: number }> = ({ t }) => {
  // ---- timings
  const blinks = [0, 1, 2].map((n) => W(107, "blink", n));
  const look = L(108).start;
  const toby = L(109).start;
  const rose = W(111, "rose");
  const shower = W(111, "shower");
  const flick = W(111, "flickered");
  const bellaSpark = W(114, "sparkle");
  const roundySpark = W(116, "sparkle");
  const joined = W(119, "joined");
  const hugged = W(119, "hugged");
  const hang = W(119, "lanterns");
  const brighter = [0, 1, 2].map((n) => W(119, "brighter", n));
  const glows = [0, 1, 2].map((n) => W(120, "Glow", n));
  const hooray = L(121).start;
  const trick = L(122).start;

  // ---- light: the square is dark until kindness spreads, then everything glows
  const kind = Math.min(1, ramp(t, joined, joined + 1.5) * 0.25 + brighter.reduce((s, b, i) => s + ramp(t, b, b + 0.4) * [0.2, 0.2, 0.15][i], 0) + ramp(t, glows[0], glows[0] + 0.3) * 0.2);
  const fullGlow = ramp(t, glows[0], glows[2] + 0.4);
  const flicker = t > flick - 0.2 && t < L(112).end ? 0.12 + 0.1 * Math.sin(t * 22) : 0;
  const patchGlow = Math.max(flicker, kind, fullGlow);
  const houseLit = Math.max(ramp(t, hang + 1, hang + 2.5) * 0.5, fullGlow);
  const veil = 0.28 * (1 - ramp(t, joined, glows[2] + 0.3));

  // ---- Toby: his light blinks at the end of the road, then he rolls in, glowing
  const tx = track(t, [
    [blinks[0] - 0.3, 2350],
    [toby + 0.2, TOBY_AT[0]],
  ]);
  const rolling = t > blinks[0] - 0.3 && t < toby + 0.2;
  const blinkPulse = t < toby ? 0.55 + 0.45 * Math.max(...blinks.map((b) => bump(t, b - 0.1, b + 0.4))) : 1;
  const tTalk = talk("TOBY", t);
  const tLook: [number, number] = t > L(117).start && t < L(118).end ? [-0.6, -0.8] : t > L(115).start && t < L(116).end ? [-1, 0] : t > L(113).start && t < L(114).end ? [-1, 0] : t > L(111).start && t < L(112).end ? [-0.5, -1] : [-0.6, -0.1];

  // ---- Goldie: arrives with Toby, rises high and showers sparks
  const gRise = ease(ramp(t, rose - 0.3, shower));
  const gx = mix(TOBY_AT[0] + 190, STAGE_X, gRise);
  const gy = mix(700, 240, gRise) + Math.sin(t * 2) * 6;
  const gBright = mix(0.95, 1, fullGlow);
  const gOn = t > toby - 0.5;

  // ---- Mayor
  const mTalk = talk("MAYOR", t);
  const mHop = bump(t, L(118).start, L(118).start + 0.6) * 40 + (t > hooray && t < L(121).end ? Math.abs(Math.sin((t - hooray) * 7)) * 46 : 0);
  const mMood = t > L(117).start ? (mTalk > 0 ? "smile" : "laugh") : t > L(104).start + 1 && t < L(110).start ? (mTalk > 0 ? "sad" : "sad") : "smile";

  // ---- kids
  const kidsJump = t > trick - 0.1 && t < trick + 2 ? Math.abs(Math.sin((t - trick) * 8)) : 0;
  const hugLean = ramp(t, hugged - 0.2, hugged + 0.4) * (1 - ramp(t, glows[0], glows[0] + 0.5));

  const cam = camAt(t, [
    [T_Q8, 960, 540, 1.0],
    [L(104).end, 960, 540, 1.04],
    [L(106).end, 960, 540, 1.04],
    [toby, 990, 540, 1.04],
    [L(111).start, 960, 540, 1.0],
    [L(112).end, 960, 540, 1.0],
    [L(118).end, 960, 540, 1.06],
    [L(119).start + 0.5, 960, 540, 1.0],
    [L(122).end, 960, 540, 1.04],
  ]);

  return (
    <Shot
      cam={cam}
      bgPar={0.3}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={1500} sunY={130} /> {/* moon off-centre so Goldie (rising to x 960) never sits on it */}
          <Clouds sky="night" t={t} list={[[300, 150, 0.7], [1600, 120, 0.6]]} />
          <Hills sky="night" horizon={560} />
          <House x={170} y={640} s={0.8} wall={P.wallB} roof={P.roofB} lit={houseLit} web />
          <House x={470} y={630} s={0.7} wall={P.wallA} roof={P.roofC} lit={houseLit} tall={1.2} />
          <House x={1450} y={630} s={0.7} wall={P.wallC} roof={P.roofA} lit={houseLit} tall={1.2} />
          <House x={1750} y={640} s={0.8} wall={P.wallD} roof={P.roofB} lit={houseLit} web />
        </g>
      }
      world={
        <g>
          <Cobbles y={660} col={fullGlow > 0 ? "#c9b0f0" : "#b9a6ea"} />
          {fullGlow > 0 && <SoftGlow id="paths" x={960} y={900} r={1100} o={fullGlow * 0.5} col="#ffd84a" />}
          {/* lantern strings: lit one by one as the villagers hang them */}
          {[[120, 900], [1020, 1800]].map(([x0, x1], k) => <path key={k} d={`M ${x0} 300 Q ${(x0 + x1) / 2} 420 ${x1} 300`} fill="none" stroke="#5a3a6e" strokeWidth={3} />)}
          {LANTERNS.map((x, i) => (
            <Lantern key={x} x={x} y={lanternY(x) + 24} col={["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff"][i % 4]} lit={Math.max(ramp(t, hang + i * 0.12, hang + 0.3 + i * 0.12), fullGlow)} s={0.9} />
          ))}
          <Stage x={STAGE_X} y={STAGE_TOP + 84} w={440} />
          {at(STAGE_X, STAGE_TOP, <Mayor t={t} s={MAYOR_S} mood={mMood} talk={mTalk} hop={mHop} armL={t > hooray ? 150 : 12} armR={t > hooray || (t > L(118).start && t < L(118).end + 0.5) ? -150 : -12} look={t > toby - 1 && t < L(111).start ? [0.8, 0.4] : [0, 0.3]} />)}
          <Burst t={t} at={L(118).start} x={STAGE_X} y={STAGE_TOP - 200} r={110} n={8} dur={1.0} />
          {/* pumpkins from the patch */}
          <Patch t={t} spots={BACK_L} glow={() => patchGlow} mood={() => (fullGlow > 0.5 ? "laugh" : t > toby ? "wow" : "sad")} hop={(i) => (fullGlow > 0.5 ? Math.abs(Math.sin(t * 6 + i)) * 0.4 : 0)} look={[0.6, 0]} />
          <Patch t={t} spots={BACK_R} glow={() => patchGlow} mood={() => (fullGlow > 0.5 ? "laugh" : t > toby ? "wow" : "sad")} hop={(i) => (fullGlow > 0.5 ? Math.abs(Math.sin(t * 6 + i + 2)) * 0.4 : 0)} look={[-0.6, 0]} />
          {at(BELLA_AT[0], BELLA_AT[1], <Bella t={t} s={0.7} glow={Math.max(patchGlow, ramp(t, bellaSpark, bellaSpark + 0.5) * 0.4)} mood={talk("BELLA", t) > 0 ? "sad" : t > bellaSpark ? "happy" : t > toby ? "wow" : "sad"} talk={talk("BELLA", t)} look={[0.8, 0]} />)}
          <Burst t={t} at={bellaSpark} x={BELLA_AT[0]} y={BELLA_AT[1] - 120} r={120} n={8} dur={1.1} />
          {at(ROUNDY_AT[0], ROUNDY_AT[1] - (t > roundySpark - 0.5 && t < L(116).end ? Math.abs(Math.sin(t * 10)) * 12 : 0), <Roundy t={t} s={0.56} glow={Math.max(patchGlow, ramp(t, roundySpark, roundySpark + 0.5) * 0.4)} mood={t > roundySpark - 0.6 ? "laugh" : t > toby ? "wow" : "sad"} look={[0.8, 0]} />)}
          <Burst t={t} at={roundySpark} x={ROUNDY_AT[0]} y={ROUNDY_AT[1] - 100} r={100} n={7} dur={1.0} />
          {/* kids */}
          {KIDS.map((k, i) => {
            const lean = i < 4 ? hugLean * (i % 2 ? -8 : 8) : 0;
            const speaking = i === 0 ? talk("A CHILD", t) : talk("KIDS", t);
            const pointing = i === 0 && t > look - 0.2 && t < toby + 1;
            const up = t > trick - 0.1 && t < trick + 2.2;
            return (
              <g key={i} transform={`translate(${k.x} ${1012 - kidsJump * 26}) rotate(${lean} 0 0)`}>
                <Kid t={t} s={k.s} c={k.c} seed={k.seed} basket={k.c === "witch" || k.c === "teddy"} noHat={k.c === "pirate" && t < glows[0]} mood={up || fullGlow > 0.5 ? "laugh" : speaking > 0 ? "wow" : t > toby ? "happy" : "sad"} talk={speaking} armR={pointing ? -90 : up ? -160 : -18} armL={up ? 160 : 18} />
              </g>
            );
          })}
          {hugLean > 0.3 &&
            [820, 1060].map((x, k) => <path key={k} d="M 0 6 C -14 -6 -8 -18 0 -10 C 8 -18 14 -6 0 6 Z" fill="#ff5c9a" {...ol("#ff5c9a", 1.4)} transform={`translate(${x} ${840 - ((t * 40) % 60)}) scale(1.3)`} opacity={hugLean} />)}
          {/* Toby */}
          {at(tx, TOBY_AT[1], <g transform={`rotate(${rolling ? (tx / 90) * (180 / Math.PI) : 0} 0 -76)`}><Toby t={t} s={0.95} glow={blinkPulse} mood={tTalk > 0 ? "smile" : "happy"} talk={tTalk} look={tLook} /></g>)}
          {/* Flicker */}
          {t > toby - 0.4 && at(tx + 130, 820 + Math.sin(t * 6) * 8, <Flicker t={t} s={0.55} face={-1} mood="happy" />)}
          {/* Goldie and her shower of sparks */}
          {gOn && at(gx, gy, <Goldie t={t} s={0.55} bright={gBright} mood={talk("GOLDIE", t) > 0 ? "smile" : "happy"} talk={talk("GOLDIE", t)} />)}
          {t > shower - 0.1 && t < flick + 1.2 &&
            [...BACK_L, ...BACK_R].map((p, i) => {
              const u = ramp(t, shower + i * 0.05, shower + 1.1 + i * 0.05);
              if (u <= 0 || u >= 1) return null;
              return <Twinkle key={i} x={mix(gx, p.x, u)} y={mix(gy, p.y - 60, u)} r={9} col="#ffe25a" rot={u * 200} />;
            })}
          {fullGlow > 0 && <Burst t={t} at={glows[2]} x={960} y={720} r={700} n={18} dur={1.6} />}
          {veil > 0 && <rect x={-400} y={-400} width={2800} height={1900} fill="#1a1050" opacity={veil} />}
        </g>
      }
      screen={
        <g>
          {glows.map((g, i) => {
            const o = ramp(t, g, g + 0.25) * (1 - ramp(t, L(120).end - 0.3, L(120).end));
            return o > 0 ? <TextBubble key={i} x={620 + i * 340} y={130} w={260} h={120} text="GLOW!" size={72} pop={o} col={["#ff8a1f", "#8f4fe0", "#3ec98a"][i]} /> : null;
          })}
          {(() => {
            const o = ramp(t, trick, trick + 0.25) * (1 - ramp(t, trick + 2.0, trick + 2.4));
            return o > 0 ? <TextBubble x={960} y={130} w={640} h={120} text="TRICK OR TREAT!" size={64} pop={o} col="#ff5c9a" /> : null;
          })()}
        </g>
      }
    />
  );
};

// ---------- the parade ----------
const PARADE: { kind: "toby" | "bella" | "roundy" | Costume; gap: number }[] = [
  { kind: "toby", gap: 0 },
  { kind: "bella", gap: 260 },
  { kind: "roundy", gap: 470 },
  { kind: "witch", gap: 630 },
  { kind: "hero", gap: 760 },
  { kind: "monster", gap: 890 },
  { kind: "pirate", gap: 1020 },
  { kind: "teddy", gap: 1150 },
];
const STREET_PUMPKINS = patchRow(790, -1600, 3400, 0.34, 3); // well behind the marchers' heads (tops ≥ y 820)

const Parade: React.FC<{ t: number }> = ({ t }) => {
  const tobyWord = W(123, "Toby");
  const lead = track(t, [
    [T_R8, 300],
    [L(124).end, 2300],
  ]);
  // the camera rides with the leader: at zoom 1.1 and x offset −420 the whole line (Toby … the teddy, 1150 px behind) fits with margins
  const off = camAt(t, [
    [T_R8, -420, 680, 1.1],
    [L(123).end, -420, 680, 1.1],
    [L(124).end, -700, 560, 1.0],
  ]);
  const cam = { x: lead + off.x, y: off.y, z: off.z };
  const flickerA = t * 2.4;
  return (
    <Shot
      cam={cam}
      bgPar={0.3}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={1700} sunY={150} />
          <Hills sky="night" horizon={600} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <House key={i} x={-100 + i * 520} y={650} s={0.75} wall={[P.wallA, P.wallB, P.wallC, P.wallD][i % 4]} roof={[P.roofA, P.roofB, P.roofC][i % 3]} lit={1} tall={i % 2 ? 1.15 : 1} />
          ))}
        </g>
      }
      world={
        <g>
          <Cobbles y={700} col="#c9b0f0" />
          <SoftGlow id="streetglow" x={1400} y={940} r={1800} o={0.45} col="#ffd84a" />
          {/* lanterns all along the street */}
          <path d="M -600 300 Q 1400 420 3400 300" fill="none" stroke="#5a3a6e" strokeWidth={3} />
          {Array.from({ length: 28 }, (_, i) => -560 + i * 140).map((x, i) => (
            <Lantern key={x} x={x} y={300 + Math.sin(((x + 600) / 4000) * Math.PI) * 120 + 24} col={["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff"][i % 4]} lit={1} s={0.9} />
          ))}
          <Patch t={t} spots={STREET_PUMPKINS} glow={() => 1} mood={() => "laugh"} hop={(i) => Math.abs(Math.sin(t * 5 + i)) * 0.25} />
          {/* the parade, one line, well spaced */}
          {PARADE.map((p, i) => {
            const x = lead - p.gap;
            const step = Math.abs(Math.sin(t * 6 + i));
            if (p.kind === "toby") return <g key={i}>{at(x, 1012 - step * 34, <Toby t={t} s={0.95} glow={1} mood="laugh" squash={-step * 0.2} />)}</g>; // bounces along facing us
            if (p.kind === "bella") return <g key={i}>{at(x, 1010, <Bella t={t} s={0.7} glow={1} mood="happy" look={[0.8, 0]} />)}</g>;
            if (p.kind === "roundy") return <g key={i}>{at(x, 1012 - step * 40, <Roundy t={t} s={0.56} glow={1} mood="laugh" squash={-step * 0.2} />)}</g>;
            const dance = p.kind === "witch" ? Math.sin(t * 5) * 10 : 0;
            return (
              <g key={i} transform={`translate(${x} ${1012 - step * (p.kind === "hero" ? 6 : 16)}) rotate(${dance})`}>
                <Kid t={t} s={0.6} c={p.kind} seed={i} basket={p.kind === "teddy"} mood={p.kind === "monster" ? "laugh" : "happy"} armL={p.kind === "hero" ? 20 + step * 30 : 140 + Math.sin(t * 6 + i) * 20} armR={p.kind === "hero" ? -20 - (1 - step) * 30 : -140 - Math.sin(t * 6 + i) * 20} />
              </g>
            );
          })}
          <Burst t={t} at={tobyWord} x={lead} y={880} r={160} n={10} dur={1.2} />
          {/* Flicker drawing glowing circles in the sky above the parade */}
          {(() => {
            const cx = lead - 300;
            const cy = 520;
            const fx = cx + Math.cos(flickerA) * 160;
            const fy = cy + Math.sin(flickerA) * 80;
            return (
              <g>
                {Array.from({ length: 18 }, (_, k) => {
                  const a = flickerA - k * 0.18;
                  return <circle key={k} cx={cx + Math.cos(a) * 160} cy={cy + Math.sin(a) * 80} r={9 - k * 0.4} fill={P.flyBulb} opacity={0.8 - k * 0.04} />;
                })}
                {at(fx, fy, <Flicker t={t} s={0.55} face={Math.sin(flickerA) > 0 ? -1 : 1} mood="laugh" />)}
              </g>
            );
          })()}
          {/* Goldie shining over the parade */}
          {at(lead, 640 + Math.sin(t * 2) * 8, <Goldie t={t} s={0.5} bright={1} mood="happy" />)}
        </g>
      }
    />
  );
};

export const PART8_SHOTS: [number, React.FC<{ t: number }>][] = [
  [T_Q8, Square],
  [T_R8, Parade],
];

export const PART8_CUES: Cue[] = [
  c(T_Q8, "whoosh-soft", 1, 0.6),
  c(T_Q8 + 0.3, "crickets", 6, 0.3),
  ...each([0, 1, 2].map((n) => W(107, "blink", n)), "ding-synth1", 0.8, 0.5),
  c(L(108).start, "pop", 0.6, 0.6),
  c(L(109).start, "cheer", 1.5, 0.3),
  c(W(111, "rose"), "whoosh-soft", 1, 0.5),
  c(W(111, "shower"), "heavenly-shimmer", 3, 0.7),
  c(W(111, "flickered"), "power-down-synth3", 1, 0.25),
  c(W(114, "sparkle"), "sparkle-synth", 1.2, 0.7),
  c(W(116, "sparkle"), "sparkle-synth", 1.2, 0.7),
  c(L(118).start, "boing", 0.6, 0.5),
  c(L(118).start + 0.1, "sparkle-synth", 1.2, 0.5),
  c(W(119, "hugged"), "pop-small", 0.6, 0.6),
  ...each([0, 1, 2, 3, 4, 5].map((k) => W(119, "lanterns") + k * 0.24), "pop-small-synth", 0.4, 0.5),
  ...each([0, 1, 2].map((n) => W(119, "brighter", n)), "ding-synth", 0.8, 0.45),
  ...each([0, 1, 2].map((n) => W(120, "Glow", n)), "pop-synth", 0.6, 0.7),
  c(W(120, "Glow", 2) + 0.1, "heavenly-shimmer2", 3, 0.8),
  c(W(120, "Hundreds"), "cheer1", 2.5, 0.4),
  c(L(121).start, "cheer", 2.5, 0.45),
  c(L(122).start, "pop", 0.6, 0.7),
  c(T_R8, "whoosh-soft", 1, 0.6),
  c(W(123, "music"), "war-drums", 3, 0.22),
  ...each([0, 1, 2, 3].map((k) => W(123, "witches") + k * 0.5), "pop-small", 0.4, 0.4),
  c(W(123, "Toby"), "heavenly-shimmer1", 2.5, 0.6),
  c(W(123, "Toby") + 0.05, "cheer", 2, 0.35),
  c(W(123, "circles"), "sparkle-synth", 1.5, 0.6),
  c(W(124, "brightest"), "heavenly-shimmer", 2.5, 0.5),
];
