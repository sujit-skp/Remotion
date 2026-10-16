import React from "react";
import { Bella, Hedgehog, Kid, Mayor, Roundy, Toby } from "../../Pumpkin/cast";
import { House, Stage } from "../../Pumpkin/world";
import { Boo, Cape, PirateHat, Spark, TreatKettle, WitchHat } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, at, camAt } from "../kit";
import { HouseRow, JoinBubble } from "../sets";
import { B, TITLE_FONT, bump, clamp01, ease, mix, ol, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BHills, BLanternString, BSky, LightPool } from "../world";

// Section 7 "The Trick-or-Treat Starlight Parade" (14:04 – 16:16), Part 10: one continuous scene in the town square.
// The lanterns are out and the Mayor sends everyone home; a pearly light over the treetops; Boo swoops in and puts the witch
// hat on the little girl, Toby brings the cape, Hiccup pops out of the kettle with the pirate hat; Boo's thank-yous light the
// lantern rows one by one; his big happy "boo!" bursts every lantern; "Trick or treat!"; the parade with Boo looping above.

const S7 = S(7).start;
const S8 = S(8).start;

const STAGE: [number, number] = [960, 760];
const MAYOR: [number, number] = [960, 690];
const GIRL_X = 1380;
const HERO_X = 1520;
const PIRATE_X = 1650;
const BELLA_X = 560;
const ROUNDY_X = 300;
const TOBY_END = 1180;
const HIC_END = 780;

// how lit each lantern row is: left row (Toby's thank-you), right row (Hiccup + Bella), top row (the big boo)
const rows = (t: number) => {
  const all = ease(ramp(t, W(122, "burst") - 0.2, W(122, "starlight") + 0.3));
  return {
    left: Math.max(ease(ramp(t, W(118, "lit") - 0.3, W(118, "lanterns") + 0.2)), all),
    right: Math.max(ease(ramp(t, W(119, "bridge") - 0.2, W(119, "voice") + 0.3)), all),
    top: all,
  };
};

const arrive = (t: number) => ease(ramp(t, W(109, "whoosh") - 0.6, L(111).end));

const booAt = (t: number): [number, number] => {
  const a = arrive(t);
  // in over the treetops → to the little girl (hat on her head) → the middle of the square → by Toby → by Hiccup and Bella → loops above the parade
  const toGirl = ease(ramp(t, L(112).start + 0.2, W(112, "home") + 0.3));
  const away = ease(ramp(t, W(112, "brought"), W(112, "Kettle")));
  const mid = ease(ramp(t, L(116).start - 0.6, L(116).start + 0.4));
  const byToby = ease(ramp(t, L(117).start - 0.4, L(117).start + 0.3));
  const byBella = ease(ramp(t, L(119).start - 0.4, L(119).start + 0.4));
  const up = ease(ramp(t, L(121).start - 0.3, L(121).start + 0.4));
  const parade = ramp(t, L(126).start, S8);
  let x = mix(2400, 1250, a);
  let y = mix(130, 540, a) - Math.sin(a * Math.PI) * 60;
  x = mix(x, GIRL_X + 40, toGirl * (1 - away));
  y = mix(y, 760, toGirl * (1 - away));
  x = mix(x, 1300, away * (1 - mid));
  y = mix(y, 640, away * (1 - mid));
  if (mid > 0) {
    x = mix(1300, 1250, mid);
    y = mix(640, 540, mid);
  }
  x = mix(x, TOBY_END - 130, byToby * (1 - byBella));
  y = mix(y, 860, byToby * (1 - byBella));
  if (byBella > 0) {
    x = mix(TOBY_END - 130, (BELLA_X + HIC_END) / 2, byBella);
    y = mix(860, 760, byBella);
  }
  x = mix(x, 1250, up);
  y = mix(y, 540, up);
  if (parade > 0) {
    const a2 = parade * Math.PI * 3;
    x = 1250 + Math.sin(a2) * 220 * Math.min(1, parade * 4);
    y = 500 - Math.abs(Math.cos(a2)) * 60;
  }
  return [x, y + Math.sin(t * 2.4) * 6];
};

const Scene7: React.FC<{ t: number }> = ({ t }) => {
  const r = rows(t);
  const dim = 0.2 * (1 - (r.left + r.right + r.top) / 3);
  const a = arrive(t);
  const lightInSky = ramp(t, W(109, "came") - 0.3, W(109, "glow")) * (1 - a);
  const tx = mix(2350, TOBY_END, a);
  const hx = mix(2550, HIC_END, ease(ramp(t, W(109, "whoosh") - 0.2, L(113).start)));
  const [bx, by] = booAt(t);
  const hatOnGirl = t > W(112, "home") + 0.1;
  const capeOnHero = t > W(112, "costumes");
  const pirateOnKid = t > W(114, "found");
  const hiccupUp = ease(ramp(t, L(113).start - 0.2, L(113).start + 0.3));
  const sad = t < W(109, "But") + 0.4;
  const parade = ramp(t, L(126).start, S8);
  const dance = (k: number) => (parade > 0 ? Math.abs(Math.sin(t * 6 + k)) * 26 : t > W(125, "Trick") - 0.1 && t < L(125).end + 0.6 ? bump(t, W(125, "Trick") - 0.1, L(125).end + 0.6) * 60 : 0);
  const boo = W(121, "boo");
  const wave = ramp(t, boo, boo + 1.8);
  const glowBoo = 1;
  const cam = camAt(t, [
    [S7, 960, 700, 1.2],
    [L(107).start + 0.2, 1080, 740, 1.35],
    [L(107).end, 1080, 740, 1.35],
    [L(108).start + 0.2, 1600, 860, 1.8],
    [L(108).end, 1600, 860, 1.8],
    [W(109, "treetops") - 0.3, 1300, 560, 1.0],
    [L(110).end, 1300, 560, 1.0],
    [L(111).end, 1000, 600, 1.0],
    [L(112).start + 0.3, 1600, 860, 1.8],
    [L(112).end, 1600, 860, 1.8],
    [L(113).start + 0.1, 960, 740, 1.15],
    [L(114).start + 0.4, 960, 700, 1.2],
    [L(115).start, 1080, 780, 1.4],
    [L(116).start + 0.2, 960, 700, 1.2],
    [L(117).start + 0.3, 1080, 780, 1.4],
    [W(118, "floated"), 960, 640, 1.1],
    [L(119).start + 0.3, 640, 760, 1.4],
    [L(120).end, 640, 760, 1.4],
    [L(121).start + 0.2, 1000, 640, 1.1],
    [W(122, "burst") - 0.5, 960, 660, 1.15],
    [L(123).start + 0.3, 1080, 740, 1.35],
    [L(124).start + 0.3, 960, 660, 1.15],
    [S8, 960, 660, 1.15],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="moonlit" t={t} moonX={960} moonY={120} />
          <BHills sky="moonlit" horizon={560} />
          {/* the pearly-and-golden light coming over the treetops at the end of the road */}
          {lightInSky > 0 && <LightPool x={1700} y={200} r={160} o={lightInSky} col={B.pearlGlow} />}
        </g>
      }
      world={
        <g>
          {/* every house stands on the ground: a strip of grass for the back row, the cobbles for the front houses */}
          <rect x={-1400} y={600} width={4720} height={80} fill="#2fb59a" {...ol("#2fb59a")} />
          <HouseRow y={656} s={0.42} lit={0.4 + 0.6 * r.top} x0={-200} x1={2120} gap={150} seed={5} skip={[[780, 1330]]} />
          <rect x={-1400} y={650} width={4720} height={810} fill="#8c9ef5" {...ol("#8c9ef5")} />
          <House x={160} y={668} s={0.8} wall="#c9f5e6" roof="#3ec9b8" lit={0.3 + 0.7 * r.left} web />
          <House x={460} y={664} s={0.7} wall="#ffe0f0" roof="#ff6f9a" lit={0.3 + 0.7 * r.left} tall={1.2} />
          <House x={1460} y={664} s={0.7} wall="#fff0d0" roof="#5a7ae8" lit={0.3 + 0.7 * r.right} tall={1.2} />
          <House x={1760} y={668} s={0.8} wall="#e6dcff" roof="#ff8a3a" lit={0.3 + 0.7 * r.right} web />
          {Array.from({ length: 60 }, (_, i) => {
            const rr = Math.floor(i / 15);
            return <ellipse key={i} cx={((i % 15) * 170 + (rr % 2) * 85) - 300} cy={690 + rr * 52} rx={58 + rr * 6} ry={16 + rr * 2} fill="#a6b4ff" stroke="#7d8fe6" strokeWidth={2} />;
          })}
          <BLanternString x0={120} x1={900} y={400} sag={36} lit={r.left} />
          <BLanternString x0={1020} x1={1800} y={400} sag={36} lit={r.right} />
          <BLanternString x0={420} x1={1500} y={330} sag={26} lit={r.top} />
          <Stage x={STAGE[0]} y={STAGE[1]} w={480} />
          {at(MAYOR[0], MAYOR[1], <Mayor t={t} s={0.6} mood={sad ? "sad" : talk("MAYOR", t) > 0 ? "smile" : "happy"} talk={talk("MAYOR", t)} hop={bump(t, W(123, "Hiphiphooray"), W(123, "Hiphiphooray") + 1.0) * 60} armL={t > L(123).start ? 150 : sad ? 10 : 30} armR={t > L(123).start ? -150 : t > L(114).start && t < L(114).end ? -150 : -10} />)}
          {/* pumpkins (dim until the lanterns burst) */}
          {at(ROUNDY_X, 1050 - dance(1), <Roundy t={t} s={0.6} glow={0.3 + 0.7 * r.top} mood={sad ? "sad" : r.top > 0.5 ? "laugh" : "happy"} talk={talk("ROUNDY", t)} />)}
          {at(BELLA_X, 1050 - dance(2), <Bella t={t} s={0.66} glow={0.3 + 0.7 * Math.max(r.right, r.top)} mood={sad ? "sad" : talk("BELLA", t) > 0 ? "smile" : "happy"} talk={talk("BELLA", t)} look={[0.8, -0.3]} />)}
          {/* the children */}
          {at(GIRL_X, 1050 - dance(3), <Kid t={t} s={0.72} c="witch" noHat={!hatOnGirl} mood={sad ? "sad" : "happy"} talk={talk("A CHILD", t)} armR={t > L(110).start && t < L(110).end ? -150 : parade > 0 ? -150 : -18} basket={parade > 0} seed={1} />)}
          {at(HERO_X, 1050 - dance(4), <Kid t={t} s={0.7} c={capeOnHero ? "hero" : "teddy"} talk={talk("KIDS", t)} mood={sad ? "sad" : "happy"} armL={parade > 0 ? 150 : 18} seed={2} />)}
          {at(PIRATE_X, 1050 - dance(5), <Kid t={t} s={0.68} c="pirate" noHat={!pirateOnKid} talk={talk("KIDS", t)} mood={sad ? "sad" : "happy"} seed={3} />)}
          {/* Toby (with the folded cape until the hero kid has it) and Hiccup popping out of the kettle */}
          <LightPool x={tx} y={1050 - 80} r={220} o={0.8} ground={1050} />
          {at(tx, 1050 - dance(0) - (a < 1 && a > 0 ? Math.abs(Math.sin(t * 7)) * 18 : 0), <Toby t={t} s={0.85} glow={1} mood={talk("TOBY", t) > 0 ? "smile" : "happy"} talk={talk("TOBY", t)} starLeaf look={[-0.7, -0.4]} />)}
          {!capeOnHero && at(tx - 4, 1050 - 122, <Cape mode="fold" />, 0.4)}
          {at(hx, 1052, <TreatKettle t={t} s={0.42} full />)}
          {hiccupUp > 0 && at(hx + 4, 1052 - 40 - hiccupUp * 50 - dance(6), <Hedgehog t={t} s={0.65} face={1} mood="laugh" talk={talk("HICCUP", t)} hic={bump(t, W(113, "Hic") - 0.05, W(113, "Hic") + 0.35)} />)}
          {hiccupUp > 0 && !pirateOnKid && at(hx + 4, 1052 - 40 - hiccupUp * 50 - 64, <PirateHat s={0.18} />)}
          {/* sweets flying out of the kettle in the parade */}
          {parade > 0 && Array.from({ length: 8 }, (_, i) => {
            const u = ((t * 0.9 + i / 8) % 1);
            const cx = hx + Math.cos(i * 1.7) * 260 * u;
            const cy = 960 - Math.sin(u * Math.PI) * 240;
            return <circle key={i} cx={cx} cy={cy} r={10} fill={["#ff4f7a", "#3ec9ff", "#7bdc4a", "#ffcf2e"][i % 4]} stroke="#ffffff" strokeWidth={2} />;
          })}
          {/* the big happy boo: a ring of starlight across the square */}
          {wave > 0 && wave < 1 && <circle cx={bx} cy={by - 60} r={80 + wave * 1400} fill="none" stroke={B.pearlGlow} strokeWidth={40 * (1 - wave)} opacity={1 - wave} />}
          {/* sparkles rising from Boo to the lantern rows as he says thank you */}
          {[[W(117, "thank"), 300, 360], [W(119, "thank"), 1300, 360], [W(119, "thank", 1), 1600, 360]].map(([s0, lx, ly], i) => {
            const u = ramp(t, s0, s0 + 2.2);
            return u > 0 && u < 1 ? [0, 1, 2, 3, 4].map((k) => <Spark key={`${i}${k}`} x={mix(bx, lx + k * 60 - 120, u)} y={mix(by - 80, ly, u) - Math.sin(u * Math.PI) * 60 + k * 10} r={12} col={k % 2 ? "#ffffff" : B.pearlGlow} o={Math.sin(u * Math.PI)} rot={t * 60} />) : null;
          })}
          <Burst t={t} at={W(122, "burst")} x={960} y={250} r={700} n={18} dur={1.8} col="#fff6b0" />
          {/* Boo: glowing pearly-white, the witch hat on until he gives it to the little girl */}
          {at(bx, by, <Boo t={t} s={0.62} mood={talk("BOO", t) > 0 ? "smile" : "happy"} talk={talk("BOO", t)} glow={glowBoo} hat={!hatOnGirl ? "witch" : null} arms={t > L(121).start && t < L(121).end + 0.5 ? "up" : parade > 0 ? "wave" : "down"} tilt={parade > 0 ? Math.cos(parade * Math.PI * 3) * 18 : 0} />)}
          {/* the hat flying from Boo's head to the girl's */}
          {(() => {
            const u = ramp(t, W(112, "home") - 0.4, W(112, "home") + 0.1);
            return u > 0 && u < 1 ? at(mix(bx, GIRL_X, u), mix(by - 140, 1050 - 175, u), <WitchHat />, 0.22) : null;
          })()}
          <rect x={-1400} y={-400} width={4720} height={1900} fill="#1a2fa8" opacity={dim} />
        </g>
      }
      screen={
        <g>
          {(() => {
            const p = ramp(t, W(109, "Shimmer"), W(109, "Shimmer") + 0.2) * (1 - ramp(t, W(109, "whoosh") + 0.8, W(109, "whoosh") + 1.1));
            return p > 0 ? <text x={600} y={220} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={88} fill="#ffffff" stroke="#3ec9ff" strokeWidth={14} paintOrder="stroke" opacity={p}>SHIMMER… WHOOSH!</text> : null;
          })()}
          {(() => {
            const p = ramp(t, boo, boo + 0.2) * (1 - ramp(t, boo + 2, boo + 2.4));
            return p > 0 ? <text x={1480} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={120} fill="#ffffff" stroke="#8b4ff0" strokeWidth={18} paintOrder="stroke" opacity={p}>BOOOO!</text> : null;
          })()}
          {t > L(124).start - 0.2 && t < L(125).end + 0.8 && <TextBubble x={960} y={120} w={1020} h={150} text="SHOUT: TRICK OR TREAT!" size={86} pop={ramp(t, L(124).start - 0.2, L(124).start + 0.1)} col="#ff8a1f" fill="#fff6b0" />}
          {[W(124, "One"), W(124, "two"), W(124, "three")].map((ct, i) => (t >= ct && t < L(125).end + 0.4 ? <g key={i} transform={`translate(${[620, 960, 1300][i]} 270) scale(${clamp01(ramp(t, ct, ct + 0.2))})`}><JoinBubble x={0} y={0} text={`${i + 1}…`} size={70} /></g> : null))}
        </g>
      }
    />
  );
};

export const PART10_SHOTS: [number, React.FC<{ t: number }>][] = [[S7, Scene7]];

export const PART10_CUES: Cue[] = [
  c(S7 + 0.2, "crickets", 20, 0.12),
  c(W(107, "home"), "sad-trombone", 2, 0.25),
  c(W(109, "glow"), "heavenly-shimmer", 2.5, 0.55),
  c(W(109, "Shimmer"), "sparkle-synth", 1.2, 0.6),
  c(W(109, "blink"), "ding-synth", 1.2, 0.5),
  c(W(109, "whoosh") - 0.1, "whoosh-synth", 1.6, 0.7),
  c(L(110).start, "gasp", 1, 0.4),
  c(L(111).start, "cheer", 2, 0.4),
  c(W(112, "home") - 0.2, "sparkle-synth", 1.4, 0.55),
  c(W(112, "home"), "pop", 1, 0.6),
  c(W(112, "costumes"), "swipe-synth", 0.6, 0.5),
  c(L(113).start, "pop-synth", 1, 0.6),
  c(W(113, "Hic"), "pop-small", 0.6, 0.55),
  c(W(114, "found"), "pop-small-synth", 1, 0.5),
  c(W(116, "Watch"), "whoosh-soft-synth", 1, 0.45),
  c(W(117, "thank"), "heavenly-shimmer1", 2.4, 0.5),
  ...each([W(118, "lit"), W(118, "lit") + 0.3, W(118, "lit") + 0.6], "ding-synth1", 1, 0.5),
  c(W(119, "thank"), "sparkle-synth", 1.4, 0.55),
  c(W(119, "bridge"), "ding-synth2", 1, 0.5),
  c(W(119, "thank", 1), "sparkle-synth", 1.4, 0.55),
  c(W(119, "voice"), "ding", 1.2, 0.5),
  c(W(121, "boo"), "heavenly-shimmer2", 3, 0.75),
  c(W(121, "boo") + 0.05, "whoosh-soft", 1.4, 0.55),
  c(W(122, "burst") - 0.05, "heavenly-shimmer1", 3, 0.7),
  c(W(122, "burst"), "pop", 1, 0.85),
  c(W(122, "cheered"), "cheer", 2.5, 0.45),
  c(W(123, "Hiphiphooray"), "cheer1", 2.5, 0.45),
  ...[W(124, "One"), W(124, "two"), W(124, "three")].map((x, i) => c(x, ["pop-synth", "pop-synth1", "pop-synth2"][i], 1, 0.7)),
  c(L(125).start, "cheer", 2.5, 0.5),
  c(W(126, "music"), "mridang", 2.5, 0.35),
  c(W(126, "swooshed"), "swipe-synth1", 0.6, 0.5),
  c(W(126, "sweets"), "candy-jar", 1.5, 0.45),
  c(W(126, "Boo"), "sparkle-synth", 1.5, 0.5),
];
