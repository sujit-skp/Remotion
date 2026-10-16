import React from "react";
import { Flicker, Goldie, Hedgehog, Tickles, Toby } from "../../Pumpkin/cast";
import { Boo, Cape, PirateHat, Spark, TreatKettle, WitchHat } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, at, camAt } from "../kit";
import { B, TITLE_FONT, bump, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BGround, BHills, BSky, GhostWindmill, GlowShrooms, HUB, LightPool, NightBush, PuffTree, SAIL } from "../world";

// Section 6 "The Witch Hat on Windmill Hill" (11:11 – 14:04), rendered as Parts 8 and 9: one continuous scene on the hill.
// The witch hat on the top sail; a cloud covers the moon and the top goes dark; Toby can't roll up the wall; Boo is scared;
// Flicker reminds him (memory bubbles of Tickles and Hiccup); Boo floats up into the dark; the join-in "Glow, Boo, glow!
// Whoosh, Boo, whoosh!"; he unhooks the hat; the pearly starlight bursts out of his tummy; the cloud parts and Goldie
// speaks; Boo puts the hat on and swoops down the hill with Toby (carrying the cape) and Hiccup riding in the kettle.

const S6 = S(6).start;
const S7 = S(7).start;

const MILL = { x: 1150, y: 1000, s: 1.05 };
const TIP: [number, number] = [MILL.x + SAIL * 0.707 * MILL.s, MILL.y + (HUB - SAIL * 0.707) * MILL.s];
const TOBY_X = 680;
const HIC_X = 280;
const KETTLE_X = 160;

const swoop = (t: number) => ease(ramp(t, W(105, "swooped") - 0.6, S7 + 0.3));

// Boo's path: by Toby → up, up, up into the dark → pauses halfway in the wind → up to the hat at the sail tip → the swoop
const booAt = (t: number): [number, number] => {
  const up1 = ease(ramp(t, W(94, "up") - 0.1, W(94, "shadow") + 0.4));
  const up2 = ease(ramp(t, L(99).start + 0.3, W(99, "unhooked") - 0.3));
  let x = mix(TOBY_X + 175, 1000, up1);
  let y = mix(905, 640, up1);
  x = mix(x, TIP[0] - 70, up2);
  y = mix(y, TIP[1] + 120, up2);
  const sw = swoop(t);
  if (sw > 0) {
    // a shooting-star arc that stays above Toby and Hiccup below
    x = mix(TIP[0] - 70, -260, sw);
    y = mix(TIP[1] + 120, 700, sw) - Math.sin(sw * Math.PI) * 60;
  }
  const tremble = t > L(95).start && t < L(99).start ? Math.sin(t * 40) * 3 : 0;
  return [x + tremble, y + Math.sin(t * 2.4) * 6];
};

const tobyAt = (t: number): [number, number] => {
  const toWall = ease(ramp(t, W(86, "tried") - 0.1, W(86, "roll") + 0.4));
  const climb = bump(t, W(86, "bump") - 0.2, W(86, "slide") + 0.5);
  const back = ease(ramp(t, W(86, "slide"), W(86, "pumpkins")));
  let x = mix(TOBY_X, MILL.x - 150, toWall * (1 - back));
  let y = 1000 - climb * 110;
  const sw = swoop(t);
  if (sw > 0) {
    x = mix(TOBY_X, -420, sw);
    y = 1000 - Math.abs(Math.sin(t * 7)) * 18;
  }
  return [x, y];
};

// a full-colour memory bubble (screen space)
const Memory: React.FC<{ x: number; y: number; p: number; id: string; children: React.ReactNode }> = ({ x, y, p, id, children }) =>
  p > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <circle r={150} fill="#fff4e6" stroke="#c9b8ff" strokeWidth={5} />
      <clipPath id={id}>
        <circle r={140} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={-150} y={-150} width={300} height={300} fill="#2f6ad0" />
        <rect x={-150} y={60} width={300} height={100} fill="#27a08f" />
        {children}
      </g>
    </g>
  ) : null;

const Scene6: React.FC<{ t: number }> = ({ t }) => {
  const cover = ease(ramp(t, W(84, "cloud") - 0.2, W(84, "moon") + 0.4)) * (1 - ease(ramp(t, L(102).start - 0.6, L(102).start + 0.8)));
  const dark = ease(ramp(t, W(84, "top", 1) - 0.2, W(84, "shadowy"))) * (1 - ease(ramp(t, W(100, "burst") - 0.2, W(100, "tail") + 0.5)));
  const glow = ease(ramp(t, W(100, "burst") - 0.3, W(100, "tail") + 0.3));
  const warm = bump(t, W(99, "warm") - 0.2, W(99, "heart") + 1.2);
  const hatOff = t > W(99, "unhooked") + 0.1;
  const hatOn = t > W(104, "Come") - 0.1;
  const sw = swoop(t);
  const [bx, by] = booAt(t);
  const [tx, ty] = tobyAt(t);
  const hicJump = Math.max(...[W(85, "Hic"), W(93, "Hic"), W(97, "Hic")].map((h) => bump(t, h - 0.05, h + 0.35)));
  const scaredBoo = (t > W(88, "There") && t < W(91, "friends")) || (t > L(95).start && t < L(99).start + 1) ? 0.85 : 0;
  const goldie = ease(ramp(t, L(102).start - 0.4, L(102).start + 0.6)) * (1 - ramp(t, W(105, "swooped"), W(105, "swooped") + 1));
  const cheer = (t > L(96).start && t < L(98).end + 0.4) || (t > W(93, "You") && t < L(93).end);
  const ride = sw > 0;
  const hx = ride ? mix(HIC_X, -720, sw) : HIC_X;
  const kx = ride ? hx - 10 : KETTLE_X;
  const joinGlow = [W(95, "Glow"), W(98, "Glow")];
  const joinWhoosh = [W(95, "Whoosh"), W(98, "Whoosh")];
  const showJoin = (t > joinGlow[0] - 0.1 && t < L(96).start) || (t > joinGlow[1] - 0.1 && t < L(98).end + 0.6);
  const cam = camAt(t, [
    [S6, 980, 560, 1.0],
    [W(84, "top"), 1320, 440, 1.6],
    [W(84, "hat") + 0.6, 1320, 440, 1.6],
    [W(84, "cloud"), 960, 560, 1.0],
    [L(84).end, 960, 560, 1.0],
    [L(85).start + 0.2, 560, 860, 1.6],
    [L(85).end, 560, 860, 1.6],
    [W(86, "tried"), 880, 800, 1.25],
    [W(86, "pumpkins"), 880, 800, 1.25],
    [W(86, "light"), 980, 560, 0.95],
    [L(87).start + 0.2, 700, 860, 1.6],
    [L(87).end, 700, 860, 1.6],
    [L(88).start + 0.3, 960, 560, 1.0],
    [L(89).start + 0.2, 900, 820, 1.85],
    [L(91).end, 900, 820, 1.85],
    [L(92).start + 0.3, 700, 860, 1.6],
    [L(93).start + 0.2, 560, 860, 1.6],
    [L(94).start + 0.2, 900, 820, 1.85],
    [W(94, "up") - 0.2, 900, 760, 1.25],
    [W(94, "shadow") + 0.4, 980, 540, 1.0],
    [L(95).start + 0.5, 980, 540, 1.0],
    [L(95).end, 980, 540, 1.0],
    [L(96).start + 0.2, 320, 860, 1.6],
    [L(97).end, 320, 860, 1.6],
    [L(98).start + 0.2, 980, 540, 1.0],
    [L(99).start + 0.4, 1250, 440, 1.5],
    [W(99, "unhooked"), 1290, 420, 1.75],
    [W(99, "heart"), 1290, 420, 1.75],
    [W(100, "burst"), 1250, 460, 1.4],
    [W(100, "tail"), 1150, 520, 1.1],
    [L(101).start + 0.3, 1290, 430, 1.7],
    [L(101).end, 1290, 430, 1.7],
    [L(102).start + 0.2, 1400, 380, 1.2],
    [L(102).end, 1400, 380, 1.2],
    [L(103).start + 0.2, 1290, 430, 1.7],
    [L(104).end, 1290, 430, 1.6],
    [W(105, "swooped"), 800, 640, 1.0],
    [S7, -150, 720, 1.05],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="deep" t={t} moonX={1500} moonY={190} cover={cover} />
          <BHills sky="deep" horizon={760} />
          {[[150, 760, 0.5, 2], [1800, 770, 0.55, 1]].map(([x, y, s, p], i) => <PuffTree key={i} x={x} y={y} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
        </g>
      }
      world={
        <g>
          <BGround sky="deep" y={930} />
          <path d="M -1600 1300 L -1600 1010 Q 300 960 1150 990 Q 1900 1010 2900 990 L 2900 1300 Z" fill="#27a08f" stroke="#1e7f72" strokeWidth={2.6} />
          {[[-900, 0.9, 0], [-500, 0.8, 3], [2000, 0.9, 2]].map(([x, s, p], i) => <PuffTree key={i} x={x} y={1000} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
          <NightBush x={1650} y={1010} s={0.8} />
          <NightBush x={-200} y={1010} s={0.8} col="#36c48f" berry="#ff6fae" />
          <GlowShrooms x={1850} y={1070} s={1} t={t} />
          <GlowShrooms x={20} y={1075} s={0.9} t={t} col="#7fe8ff" />
          <GhostWindmill x={MILL.x} y={MILL.y} s={MILL.s} spin={45} t={t} attic={0.5} />
          {/* the witch hat snagged on the tip of the top sail, until Boo unhooks it */}
          {!hatOff && at(TIP[0], TIP[1] + 8, <WitchHat glow={1} />, 0.42)}
          {/* the top of the windmill in deep shadow (blue, never black) */}
          <defs>
            <linearGradient id="millDark" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#0c1a5a" stopOpacity={0.55} />
              <stop offset="0.55" stopColor="#0c1a5a" stopOpacity={0.4} />
              <stop offset="1" stopColor="#0c1a5a" stopOpacity={0} />
            </linearGradient>
          </defs>
          <rect x={-1600} y={-500} width={4600} height={1150} fill="url(#millDark)" opacity={dark} />
          {/* Toby's light only reaches halfway up the tower */}
          <LightPool x={tx} y={ty - 160} r={340 + bump(t, W(86, "light"), W(86, "tower") + 1) * 120} o={0.75} ground={ty} />
          {/* Hiccup, the kettle and the pirate hat; at the swoop he rides in the kettle wearing the hat (above his eyes) */}
          {!ride && at(KETTLE_X, 1012 - 108, <PirateHat s={0.3} />)}
          {at(hx + (ride ? 8 : 0), 1010 - hicJump * 16 - (cheer ? Math.abs(Math.sin(t * 8)) * 14 : 0) - (ride ? 70 : 0), <Hedgehog t={t} s={ride ? 0.7 : 0.95} face={ride ? -1 : 1} mood={cheer || ride ? "laugh" : t > W(84, "shadowy") && t < L(91).end ? "scared" : "happy"} talk={talk("HICCUP", t)} hic={hicJump} />)}
          {ride && at(hx - 6, 1010 - 70 - 92, <PirateHat s={0.22} />)}
          {at(kx, 1012, <TreatKettle t={t} s={0.35} full={!ride} />)}
          {at(tx, ty, <Toby t={t} s={0.9} mood={talk("TOBY", t) > 0 ? "smile" : cheer || glow > 0.3 ? "laugh" : t > W(86, "slide") && t < L(88).start ? "sad" : "happy"} talk={talk("TOBY", t)} glow={1} starLeaf look={t > W(94, "up") ? [0.6, -1] : [0.4, -0.8]} squash={bump(t, W(86, "slide"), W(86, "slide") + 0.4) * 0.6} />)}
          {at(tx - 4, ty - 128, <Cape mode="fold" />, 0.42)}
          <Burst t={t} at={W(100, "burst")} x={bx} y={by - 70} r={420} n={16} dur={1.8} col="#bff6ff" />
          {warm > 0.05 && <path d="M 0 -12 C -24 -38 -52 -6 0 22 C 52 -6 24 -38 0 -12 Z" fill="#ff6fae" opacity={warm} transform={`translate(${bx} ${by - 72}) scale(${0.6 + warm * 0.3})`} />}
          {/* Boo: scared, brave, glowing, then hat on and swooping down like a shooting star */}
          {sw > 0 && sw < 1 && [0, 1, 2, 3, 4].map((k) => <circle key={k} cx={bx + 60 + k * 50} cy={by - 60 - k * 14} r={26 - k * 4} fill={B.pearlGlow} opacity={0.5 - k * 0.09} />)}
          {at(bx, by, <Boo t={t} s={0.62} mood={talk("BOO", t) > 0 ? (glow > 0.5 ? "happy" : scaredBoo ? "scared" : "smile") : glow > 0.5 ? "laugh" : scaredBoo ? "scared" : "happy"} talk={talk("BOO", t)} scared={scaredBoo * (1 - glow)} glow={glow} hat={hatOn ? "witch" : null} arms={hatOff && !hatOn ? "hold" : t > W(99, "reached") - 0.3 && !hatOff ? "reach" : glow > 0.5 ? "up" : scaredBoo ? "hug" : "down"} wave={t > W(89, "tail") - 0.3 && t < L(90).start ? 3 : t > W(94, "wiggled") - 0.2 && t < W(94, "up") ? 2.5 : 1} tilt={sw > 0 && sw < 1 ? -24 : 0} look={sw > 0 ? [-0.9, 0.3] : t > L(89).start - 0.4 && t < L(94).start ? [0.6, -1] : [0.2, -0.3]} badge={false} />)}
          {hatOff && !hatOn && at(bx + 78, by - 34, <WitchHat />, 0.22)}
          {glow > 0.6 && [0, 1, 2, 3, 4, 5].map((k) => <Spark key={k} x={bx + Math.cos(t * 1.5 + k) * 240} y={by - 80 + Math.sin(t * 1.5 + k) * 180} r={14} col={k % 2 ? "#ffffff" : B.pearlGlow} o={glow} rot={t * 40} />)}
          {goldie > 0 && <g opacity={goldie}>{at(1650, 230 + Math.sin(t * 2) * 8, <Goldie t={t} s={0.5} bright={1} mood="happy" talk={talk("GOLDIE", t)} />)}</g>}
          {at(t > L(90).start - 0.6 && t < L(91).start ? bx + 130 : sw > 0 ? bx + 160 : tx + 70, (t > L(90).start - 0.6 && t < L(91).start ? by - 120 : sw > 0 ? by - 120 : 760) + Math.sin(t * 6) * 10, <Flicker t={t} s={0.55} face={sw > 0 ? -1 : -1} talk={talk("FLICKER", t)} mood={talk("FLICKER", t) > 0 ? "smile" : "happy"} />)}
          {/* the wind halfway up */}
          {t > L(95).start - 0.2 && t < L(95).end + 0.5 && Array.from({ length: 6 }, (_, i) => {
            const x = 2400 - (((t - L(95).start) * 1100 + i * 420) % 3300);
            return <path key={i} d={`M ${x} ${300 + i * 80} q 90 -26 180 0 q 90 26 180 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />;
          })}
        </g>
      }
      screen={
        <g>
          {/* Flicker's reminders: full-colour memory bubbles */}
          <Memory x={430} y={230} p={ramp(t, W(90, "Tickles") - 0.1, W(90, "Tickles") + 0.3) * (1 - ramp(t, L(91).end, L(91).end + 0.4))} id="memTickles">
            {at(0, 150, <Tickles t={t} s={0.3} mood="laugh" />)}
            {at(-60, 10, <Cape mode="drape" t={t} />, 0.3)}
          </Memory>
          <Memory x={1490} y={230} p={ramp(t, W(90, "Hiccup") - 0.1, W(90, "Hiccup") + 0.3) * (1 - ramp(t, L(91).end, L(91).end + 0.4))} id="memHiccup">
            {at(0, 110, <Hedgehog t={t} s={0.9} face={1} mood="laugh" />)}
          </Memory>
          {showJoin && (
            <g>
              <TextBubble x={960} y={130} w={820} h={150} text="GLOW, BOO, GLOW!" size={92} pop={ramp(t, t < L(96).start ? joinGlow[0] : joinGlow[1], (t < L(96).start ? joinGlow[0] : joinGlow[1]) + 0.3)} col="#ff8a1f" fill="#fff6b0" />
              <TextBubble x={960} y={300} w={960} h={140} text="WHOOSH, BOO, WHOOSH!" size={84} pop={ramp(t, t < L(96).start ? joinWhoosh[0] : joinWhoosh[1], (t < L(96).start ? joinWhoosh[0] : joinWhoosh[1]) + 0.3)} col="#3ec9b8" fill="#e6fbff" />
            </g>
          )}
          {(() => {
            const g = W(100, "burst");
            const p = ramp(t, g, g + 0.2) * (1 - ramp(t, g + 2.2, g + 2.6));
            return p > 0 ? <text x={420} y={220} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={100} fill="#ffffff" stroke="#3ec9ff" strokeWidth={16} paintOrder="stroke" opacity={p}>GLOW!</text> : null;
          })()}
          {(() => {
            const g = W(86, "bump");
            const p = ramp(t, g, g + 0.15) * (1 - ramp(t, W(86, "slide") + 0.8, W(86, "slide") + 1.1));
            return p > 0 ? <text x={1420} y={220} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={86} fill="#fff6b0" stroke="#ff8a1f" strokeWidth={14} paintOrder="stroke" opacity={p}>BUMP… SLIDE!</text> : null;
          })()}
        </g>
      }
    />
  );
};

export const PART8_SHOTS: [number, React.FC<{ t: number }>][] = [[S6, Scene6]];

export const PART8_CUES: Cue[] = [
  c(S6 + 0.2, "crickets", 20, 0.15),
  c(W(84, "hat"), "sparkle-synth", 1.5, 0.55),
  c(W(84, "cloud"), "whoosh-soft", 2, 0.45),
  c(W(84, "dark"), "whoosh-soft-synth2", 1.2, 0.35),
  c(W(85, "Hic"), "pop-small", 0.6, 0.55),
  c(W(86, "roll"), "whoosh-soft-synth", 1, 0.4),
  c(W(86, "bump"), "thud-synth", 0.6, 0.65),
  c(W(86, "slide"), "swipe-synth", 0.8, 0.55),
  c(W(86, "tower"), "pop-small-synth", 1, 0.4),
  c(W(89, "tail"), "boing", 0.7, 0.4),
  c(W(90, "Tickles"), "pop-synth", 1, 0.55),
  c(W(90, "Hiccup"), "pop-synth1", 1, 0.55),
  c(W(91, "friends"), "ding-synth", 1.5, 0.45),
  c(W(92, "stars"), "sparkle-synth", 1.5, 0.45),
  c(W(93, "Hic"), "pop-small", 0.6, 0.55),
  c(W(94, "breath"), "whoosh-soft-synth1", 1.2, 0.35),
  c(W(94, "up"), "whoosh-soft-synth2", 2.2, 0.55),
  c(L(95).start, "tunnel-wind", 9, 0.4),
  c(W(95, "Glow"), "pop-synth", 1, 0.7),
  c(W(95, "Whoosh"), "whoosh-soft", 1, 0.55),
  c(L(96).start, "cheer", 2, 0.35),
  c(W(97, "Hic"), "pop-small", 0.6, 0.55),
  c(W(98, "Glow"), "pop-synth2", 1, 0.7),
  c(W(98, "Whoosh"), "whoosh-soft-synth", 1, 0.55),
  c(W(98, "Whoosh") + 0.6, "cheer1", 2, 0.35),
  c(W(99, "reached"), "whoosh-soft", 1, 0.35),
  c(W(99, "unhooked"), "pop", 1, 0.7),
  c(W(99, "warm"), "heavenly-shimmer", 2.5, 0.45),
  c(W(100, "burst") - 0.1, "heavenly-shimmer2", 3, 0.8),
  c(W(100, "burst"), "sparkle-synth", 1.5, 0.7),
  ...each([W(100, "cheeks"), W(100, "arms"), W(100, "tail")], "ding-synth1", 1.2, 0.45),
  c(L(101).start, "pop-small-synth", 1, 0.5),
  c(L(102).start - 0.5, "whoosh-soft", 1.4, 0.4),
  c(L(102).start, "ding", 1.5, 0.55),
  c(W(104, "Come"), "pop", 1, 0.6),
  c(W(105, "swooped") - 0.3, "whoosh-synth", 2, 0.6),
  c(W(105, "moon"), "sparkle-synth", 1.5, 0.5),
];
