import React from "react";
import { Bella, Flicker, Kid, Mayor, Roundy, Toby } from "../../Pumpkin/cast";
import { Fence, VillageBell } from "../../Pumpkin/world";
import { AtticGhost, Boo, Cape, CostumeCart, PirateHat, TreatKettle, WitchHat } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, at, camAt } from "../kit";
import { Village } from "../sets";
import { B, TITLE_FONT, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BGround, BHills, BSky, GlowShrooms, LightPool, NightBush, NightClouds, PuffTree } from "../world";

// Section 3 "The Great Costume Wind" (3:16 – 5:57), rendered as Parts 3 and 4: one continuous scene in the village at sunset.
// The bell rings, the Mayor squeaks in with the prize cart, the costumes are shown, the little girl wants to be a witch,
// Boo floats down beside Toby; the wind turns the sky indigo and blows every costume and the kettle into the forest;
// the Mayor's hat spins round backwards; everyone looks at the dark forest; only Boo can float up high; off they go.

const S3 = S(3).start;
const S4 = S(4).start;

// where everyone stands (ground baseline ~1010)
const BELLA_X = 240;
const ROUNDY_X = 560;
const TOBY_X = 850;
const BOO_X = 720;
const MAYOR_X = 1180;
const CART_X = 1560;
const GIRL_X = 1920;
const FOREST_X = -700;

// the four prizes on the rack (world), and when the wind takes each one
const RACK = {
  cape: { x: CART_X + 150 * 0.7, y: 1000 - 436 * 0.7 + 90, go: W(34, "flap"), to: [FOREST_X + 120, 380] },
  pirate: { x: CART_X, y: 1000 - 300 * 0.7, go: W(34, "flap", 1), to: [FOREST_X + 260, 470] },
  witch: { x: CART_X - 150 * 0.7, y: 1000 - 340 * 0.7, go: W(34, "whoosh"), to: [FOREST_X + 60, 300] },
  kettle: { x: CART_X, y: 1000 - 150 * 0.7, go: W(36, "Golden"), to: [FOREST_X + 300, 560] },
} as const;
const FLIGHT = 3.4;
const flight = (t: number, go: number) => ease(ramp(t, go, go + FLIGHT));

const mayorX = (t: number) => mix(2550, MAYOR_X, ease(ramp(t, W(26, "here") - 0.3, W(26, "squeak", 2) + 0.4)));
const kidsIn = (t: number) => ease(ramp(t, L(27).start, L(27).start + 3));

// the sky: sunset → twilight as the sun sets → the deep indigo wind
const skyMix = (t: number) => ({
  dusk: ease(ramp(t, W(32, "sun") - 0.5, W(33, "dipped") + 0.5)),
  deep: ease(ramp(t, W(33, "hills"), W(33, "wind") + 0.8)),
});
const wind = (t: number) => ramp(t, W(33, "swirling"), W(33, "swirling") + 1.5) * (1 - ramp(t, L(37).start + 1, L(37).start + 4));

const Bg: React.FC<{ t: number }> = ({ t }) => {
  const m = skyMix(t);
  return (
    <g>
      <BSky sky="sunset" t={t} moonX={1500} moonY={140 + m.dusk * 200} />
      <g opacity={m.dusk}>
        <BSky sky="twilight" t={t} moonX={360} moonY={170} />
      </g>
      <g opacity={m.deep}>
        <BSky sky="deep" t={t} moonX={360} moonY={170} />
      </g>
      <NightClouds t={t * (1 + wind(t) * 6)} list={[[300, 140, 0.9], [1100, 100, 0.7]]} col={m.deep > 0.5 ? B.cloudNight : m.dusk > 0.5 ? "#c9a8ff" : "#ffd0e0"} />
      <BHills sky="sunset" horizon={620} />
      <g opacity={Math.max(m.dusk * 0.9, m.deep)}>
        <BHills sky="twilight" horizon={620} />
      </g>
      <Village y={650} lit={0.3 + m.dusk * 0.7} s={0.48} x0={-300} x1={2200} />
    </g>
  );
};

const Ground: React.FC<{ t: number }> = ({ t }) => {
  const m = skyMix(t);
  const w = wind(t);
  const rattle = Math.sin(t * 38) * 4 * w;
  return (
    <g>
      <BGround sky="sunset" y={790} />
      <g opacity={Math.max(m.dusk, m.deep)}>
        <BGround sky="twilight" y={790} />
      </g>
      {/* the edge of the Forest of Ticklish Trees, already shadowy */}
      {[[-1150, 0.95, 2], [-880, 1.1, 0], [-600, 0.9, 3], [-330, 0.8, 1]].map(([x, s, p], i) => (
        <g key={i} transform={`rotate(${Math.sin(t * 7 + i) * 2.5 * w} ${x} 820)`}>
          <PuffTree x={x} y={830} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />
        </g>
      ))}
      <defs>
        <linearGradient id="forestShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1c1a5c" stopOpacity={0.45} />
          <stop offset="0.7" stopColor="#1c1a5c" stopOpacity={0.3} />
          <stop offset="1" stopColor="#1c1a5c" stopOpacity={0} />
        </linearGradient>
      </defs>
      <rect x={-1500} y={-300} width={1500} height={1400} fill="url(#forestShade)" />
      <g transform={`translate(${rattle} 0)`}>
        <Fence x0={-120} x1={2500} y={850} col={m.dusk > 0.5 ? "#e6dcff" : "#ffe9d0"} />
      </g>
      <g transform={`rotate(${Math.sin(t * 8) * 3 * w} 980 840)`}>
        <VillageBell x={980} y={850} s={0.62} swing={Math.sin(t * 9) * 16 * bump(t, W(26, "rang") - 0.3, W(26, "dingdong") + 1.6)} />
      </g>
      <NightBush x={20} y={930} s={0.85} />
      <NightBush x={2350} y={930} s={0.9} col="#4fc45a" berry="#ff4f6f" />
      <GlowShrooms x={1000} y={1080} s={0.9} t={t} />
      <GlowShrooms x={2050} y={1090} s={0.9} t={t} col="#7fe8ff" />
    </g>
  );
};

// swirling leaves and wind streaks while the wind blows (world space)
const WindFx: React.FC<{ t: number }> = ({ t }) => {
  const w = wind(t);
  if (w <= 0) return null;
  const cols = ["#ff9a1f", "#ffcb2b", "#ff5f3a", "#ff6fae"];
  return (
    <g opacity={w}>
      {Array.from({ length: 26 }, (_, i) => {
        const sp = 260 + (i % 5) * 70;
        const x = 2600 - (((t - 250) * sp + i * 173) % 3400);
        const y = 300 + ((i * 97) % 650) + Math.sin(t * 3 + i) * 60;
        const c = cols[i % 4];
        return <path key={i} d="M 0 0 Q 12 -14 26 0 Q 12 14 0 0 Z" fill={c} stroke="#00000022" transform={`translate(${x} ${y}) rotate(${t * 200 + i * 40})`} />;
      })}
      {Array.from({ length: 7 }, (_, i) => {
        const x = 2400 - (((t - 250) * 900 + i * 420) % 3200);
        const y = 330 + i * 90;
        return <path key={`s${i}`} d={`M ${x} ${y} q 90 -26 180 0 q 90 26 180 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.45} />;
      })}
    </g>
  );
};

// a prize flying off the rack into the forest
const Flying: React.FC<{ t: number; k: keyof typeof RACK }> = ({ t, k }) => {
  const r = RACK[k];
  const u = flight(t, r.go);
  if (u <= 0 || u >= 1) return null;
  const x = mix(r.x, r.to[0], u);
  const y = mix(r.y, r.to[1], u) - Math.sin(u * Math.PI) * 220;
  const rot = u * (k === "kettle" ? 200 : 520) * (k === "cape" ? 0.4 : 1);
  const el = k === "witch" ? <g transform="scale(0.62)"><WitchHat /></g> : k === "cape" ? <g transform="translate(0 -150) scale(0.85)"><Cape mode="hang" t={t * 3} /></g> : k === "pirate" ? <g transform="scale(0.56)"><PirateHat /></g> : <TreatKettle t={t} s={0.6} />;
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>{el}</g>;
};

// Boo's position: not here until he floats down beside Toby; then he follows Toby into the forest holding his leaf
const tobyAt = (t: number): [number, number] => {
  const roll = ramp(t, W(46, "rolled") - 0.2, S4 + 0.4);
  const x = mix(TOBY_X, -650, ease(roll));
  const hop = roll > 0 && roll < 1 ? Math.abs(Math.sin(t * 7)) * 24 : 0;
  return [x, 1000 - hop];
};
const booAt = (t: number): [number, number] => {
  const arrive = ease(ramp(t, W(32, "floated") - 0.3, W(32, "Toby") + 0.3));
  const [tx] = tobyAt(t);
  const going = t > W(46, "rolled") - 0.2;
  if (going) return [tx - 120, 900 + Math.sin(t * 3) * 10];
  return [mix(BOO_X + 120, BOO_X, arrive), mix(520, 950, arrive) + Math.sin(t * 2) * 4];
};

const Scene3: React.FC<{ t: number }> = ({ t }) => {
  const mx = mayorX(t);
  const walking = t > W(26, "here") - 0.3 && t < W(26, "squeak", 2) + 0.4;
  const jump = bump(t, W(37, "jumped") - 0.1, W(37, "high") + 0.6) * 150;
  const hatSpin = clamp01(ramp(t, W(37, "spun") - 0.1, W(37, "backwards") + 0.2)) * 0.5;
  const kids = kidsIn(t);
  const ruined = t > W(38, "ruined") - 1.5;
  const scaredAll = t > W(34, "whoosh") - 0.4 && t < L(40).start;
  const lookForest = t > W(39, "looked") - 0.2 && t < L(40).start;
  const booHere = t > W(32, "floated") - 0.4;
  const [bx, by] = booAt(t);
  const [tx, ty] = tobyAt(t);
  const booScared = clamp01(ramp(t, W(39, "shivered") - 0.3, W(39, "shivered") + 0.2) * (1 - ramp(t, L(45).start + 2.5, L(45).start + 3.5)) + (t > L(43).start && t < L(45).start + 2.5 ? 0.6 : 0));
  const thought = ramp(t, W(42, "There") - 0.1, W(42, "There") + 0.4) * (1 - ramp(t, L(43).end, L(43).end + 0.4));
  const going = t > W(46, "rolled") - 0.2;
  const ghostsFar = ramp(t, W(38, "big") - 0.3, W(38, "valley") + 1.5);
  const rackGone = (k: keyof typeof RACK) => (t >= RACK[k].go ? 0 : 1);
  const lookAt = (fromX: number): [number, number] => (lookForest ? [-0.9, -0.1] : t > L(42).start + 6 && t < L(46).start ? [Math.sign(bx - fromX) * 0.9, -0.2] : [Math.sign(mx - fromX) * 0.7, -0.2]);
  const bellaMood = scaredAll ? "scared" : t > L(29).start - 0.1 && t < L(29).end + 1 ? "wow" : talk("BELLA", t) > 0 ? "smile" : "happy";
  const roundyMood = scaredAll ? "scared" : talk("ROUNDY", t) > 0 ? "laugh" : "happy";
  const roundyBounce = bump(t, W(31, "Swish"), W(31, "swish", 1) + 0.4) + bump(t, W(31, "swish", 1), WE31()) * 0.6;

  const cam = camAt(t, [
    [S3, 980, 650, 1.0],
    [W(26, "rang") - 0.3, 1150, 700, 1.25],
    [W(26, "dingdong") + 1.0, 1150, 700, 1.25],
    [W(26, "here"), 1900, 780, 1.2],
    [W(26, "squeak", 2) + 0.3, 1420, 790, 1.25],
    [W(27, "Look") - 0.3, 1420, 780, 1.25],
    [L(28).start + 0.3, 1640, 790, 2.6],
    [W(28, "witch") + 0.1, 1640, 770, 2.6],
    [W(28, "pirate"), 1640, 800, 2.6],
    [W(28, "Golden"), 1640, 850, 2.6],
    [L(29).start, 760, 760, 1.15],
    [L(30).start + 0.2, 1960, 850, 2.2],
    [L(30).end, 1960, 850, 2.2],
    [L(31).start + 0.3, 900, 820, 1.15],
    [L(32).start + 0.4, 850, 840, 2.1],
    [L(33).start - 0.2, 850, 840, 2.1],
    [W(33, "swirling"), 1040, 680, 1.0],
    [W(34, "lifted"), 1040, 680, 1.0],
    [W(34, "lifted") + 1.2, 700, 640, 0.95],
    [L(35).start + 0.2, 500, 840, 1.6],
    [L(36).start + 0.3, 900, 760, 1.3],
    [L(37).start + 0.1, 1150, 700, 1.4],
    [L(38).start + 0.3, 1150, 740, 1.4],
    [W(38, "ghosts"), 1150, 690, 1.4],
    [L(39).start, 900, 720, 1.15],
    [W(39, "forest") + 0.3, 100, 700, 0.95],
    [W(39, "Little") - 0.2, 850, 840, 2.1],
    [L(40).start + 0.2, 850, 850, 2.1],
    [L(41).start + 0.3, 850, 830, 2.1],
    [L(42).start - 0.2, 850, 830, 2.1],
    [L(42).start + 0.3, 760, 780, 1.3],
    [W(42, "There") - 0.2, 760, 760, 1.3],
    [L(43).start + 0.2, 850, 860, 2.1],
    [L(45).end, 850, 860, 2.1],
    [W(46, "rolled") + 0.3, 420, 820, 1.4],
    [S4, -250, 800, 1.35],
  ]);

  return (
    <Shot
      cam={cam}
      bg={<Bg t={t} />}
      world={
        <g>
          <Ground t={t} />
          {/* the big ghosts, tiny and far away, already across the valley */}
          {ghostsFar > 0 && ghostsFar < 1 && [0, 1, 2].map((k) => <g key={k} opacity={Math.sin(ghostsFar * Math.PI)}>{at(mix(1500, 700, ghostsFar) + k * 70, 470 - k * 20 + Math.sin(t * 3 + k) * 10, <AtticGhost t={t} s={0.12} kind={k as 0 | 1 | 2} />)}</g>)}
          {at(BELLA_X, 1010, <Bella t={t} s={0.9} mood={bellaMood} talk={talk("BELLA", t)} glow={0.35} look={lookAt(BELLA_X)} />)}
          {at(ROUNDY_X, 1000 - roundyBounce * 40, <Roundy t={t} s={0.78} mood={roundyMood} talk={talk("ROUNDY", t)} glow={0.35} look={lookAt(ROUNDY_X)} />)}
          {/* the prize cart with whatever is still on it */}
          {at(Math.max(CART_X, mx + 370), 1000, <CostumeCart t={t} witch={rackGone("witch")} cape={rackGone("cape")} pirate={rackGone("pirate")} kettle={rackGone("kettle")} />, 0.7)}
          {at(mx, 1020 - (walking ? Math.abs(Math.sin(t * 7)) * 14 : 0), <Mayor t={t} s={0.8} mood={t > L(37).start ? "scared" : talk("MAYOR", t) > 0 ? "smile" : "happy"} talk={talk("MAYOR", t)} hop={jump} hatSpin={hatSpin} armL={t > L(27).start && t < L(27).end ? 150 : ruined ? 30 : 12} armR={t > L(27).start && t < L(27).end ? -150 : t > L(38).start ? -150 : -12} look={lookForest ? [-0.9, 0] : [-0.5, -0.1]} />)}
          {[0, 1, 2].map((k) => at(mix(2750 + k * 170, GIRL_X + k * 170, kids), 1030 - (kids > 0 && kids < 1 ? Math.abs(Math.sin(t * 8 + k)) * 12 : 0), <Kid t={t} s={k === 0 ? 0.75 : 0.7} c={(["witch", "teddy", "monster"] as const)[k]} noHat mood={ruined || (k === 0 && scaredAll) ? "sad" : talk("A CHILD", t) > 0 && k === 0 ? "happy" : "happy"} talk={k === 0 ? talk("A CHILD", t) : 0} armR={k === 0 && t > L(30).start && t < L(30).end ? -150 : -18} seed={k + 1} />))}
          {/* Toby (with his golden circle once the sun is down) and Boo */}
          <LightPool x={tx} y={ty - 80} r={230 + skyMix(t).dusk * 60} o={0.4 + skyMix(t).dusk * 0.6} ground={ty} />
          {at(tx, ty - bump(t, W(40, "roll"), W(40, "roll") + 0.5) * 30 - bump(t, W(42, "fly") - 0.1, W(42, "fly") + 0.5) * 20, <Toby t={t} s={0.9} mood={talk("TOBY", t) > 0 ? "smile" : scaredAll ? "wow" : "happy"} talk={talk("TOBY", t)} glow={0.5 + skyMix(t).dusk * 0.5 + bump(t, W(40, "star"), W(40, "path") + 0.6) * 0.5} starLeaf look={going ? [-0.9, 0] : booHere && t > L(43).start ? [-0.8, -0.2] : lookAt(TOBY_X)} wiggle={going ? 0.4 : 0} />)}
          {booHere && at(bx, by, <Boo t={t} s={0.62} mood={talk("BOO", t) > 0 ? (t > L(45).start ? "smile" : "scared") : booScared > 0.4 ? "scared" : t > L(45).start ? "happy" : "smile"} talk={talk("BOO", t)} scared={booScared} arms={going ? "reach" : t > W(45, "Let's") ? "up" : booScared > 0.4 ? "hug" : "down"} tilt={going ? -8 : 0} look={going ? [-0.9, 0] : lookForest ? [-0.9, 0.1] : [0.6, -0.1]} />)}
          {/* Flicker hovers by Toby; zooms ahead at the end */}
          {at(going ? tx - 320 + Math.sin(t * 9) * 20 : mix(980, TOBY_X + 70, ramp(t, L(41).start - 0.6, L(41).start)), (going ? 760 : 740) + Math.sin(t * 6) * 10, <Flicker t={t} s={0.55} face={going ? -1 : t > L(41).start - 0.6 ? -1 : 1} talk={talk("FLICKER", t)} mood={talk("FLICKER", t) > 0 ? "smile" : "happy"} />)}
          {(Object.keys(RACK) as (keyof typeof RACK)[]).map((k) => <Flying key={k} t={t} k={k} />)}
          <WindFx t={t} />
          {/* a sparkle on each prize as the narrator names it */}
          <Burst t={t} at={W(28, "witch")} x={RACK.witch.x} y={RACK.witch.y - 30} r={110} n={8} dur={1.1} />
          <Burst t={t} at={W(28, "superhero")} x={RACK.cape.x} y={RACK.cape.y} r={110} n={8} dur={1.1} />
          <Burst t={t} at={W(28, "pirate")} x={RACK.pirate.x} y={RACK.pirate.y - 20} r={110} n={8} dur={1.1} />
          <Burst t={t} at={W(28, "Golden")} x={RACK.kettle.x} y={RACK.kettle.y - 40} r={120} n={10} dur={1.2} />
        </g>
      }
      screen={
        <g>
          {/* SQUEAK! as the Mayor's shoes squeak (words in sec. 3 and the double squeak when he jumps) */}
          {[W(26, "squeak"), W(26, "squeak", 1), W(26, "squeak", 2), W(37, "squeaked"), W(37, "twice")].map((q, i) => {
            const p = ramp(t, q, q + 0.2) * (1 - ramp(t, q + 0.7, q + 0.9));
            return p > 0 ? <text key={i} x={[1400, 1520, 1300, 760, 1150][i]} y={[880, 820, 900, 300, 260][i]} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={70} fill="#fff6b0" stroke="#e8334a" strokeWidth={10} paintOrder="stroke" opacity={p} transform={`rotate(${i % 2 ? 8 : -8} ${[1400, 1520, 1300, 760, 1150][i]} ${[880, 820, 900, 300, 260][i]})`}>SQUEAK!</text> : null;
          })}
          {/* DING-DONG! */}
          {(() => {
            const d = W(26, "dingdong");
            const p = ramp(t, d - 0.1, d + 0.15) * (1 - ramp(t, d + 1.4, d + 1.7));
            return p > 0 ? <text x={960} y={200} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={96} fill="#ffe14d" stroke="#8b4ff0" strokeWidth={14} paintOrder="stroke" opacity={p}>DING-DONG!</text> : null;
          })()}
          {/* WHOOOOSH! (on screen only; the narrator says a plain "whoosh") */}
          {(() => {
            const d = W(33, "Whoosh");
            const p = ramp(t, d - 0.1, d + 0.15) * (1 - ramp(t, d + 1.3, d + 1.6));
            return p > 0 ? <text x={960 + (1 - p) * 200} y={200} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={110} fill="#bff6ff" stroke="#2c4fc0" strokeWidth={16} paintOrder="stroke" opacity={p}>WHOOOOSH!</text> : null;
          })()}
          {/* BRRR-BOOP! when Boo shivers at the forest */}
          {(() => {
            const d = W(39, "shivered");
            const p = ramp(t, d, d + 0.2) * (1 - ramp(t, d + 1.6, d + 1.9));
            return p > 0 ? <text x={500 + Math.sin(t * 40) * 4} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={96} fill={B.icy} stroke="#2c4fc0" strokeWidth={14} paintOrder="stroke" opacity={p}>BRRR-BOOP!</text> : null;
          })()}
          {/* the full-colour thought: the village children sad without their costumes and treats */}
          {thought > 0 && (
            <g transform={`translate(560 235) scale(${thought})`}>
              {[[230, 196, 16], [205, 160, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#ffffff" stroke="#c9b8ff" strokeWidth={3} />)}
              <ellipse cx={0} cy={0} rx={250} ry={160} fill="#fff4e6" stroke="#c9b8ff" strokeWidth={4} />
              {[-130, 0, 130].map((x, i) => at(x, 110, <Kid t={t} s={0.55} c={(["witch", "teddy", "monster"] as const)[i]} noHat mood="sad" seed={i + 1} />))}
              <text x={0} y={-100} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={28} fill="#8b4ff0">no costumes, no treats…</text>
            </g>
          )}
          {L(45).start < t && t < L(45).end + 0.3 && <TextBubble x={1380} y={180} w={520} h={130} text="LET'S GO!" size={86} pop={ramp(t, W(45, "Let's"), W(45, "Let's") + 0.3)} col="#ff8a1f" />}
        </g>
      }
    />
  );
};

// small helper: the end of Roundy's third "swish"
function WE31() {
  return W(31, "swish", 1) + 1.2;
}

export const PART3_SHOTS: [number, React.FC<{ t: number }>][] = [[S3, Scene3]];

export const PART3_CUES: Cue[] = [
  // the bell and the Mayor
  c(S3 + 0.2, "tweet", 3, 0.25),
  c(W(26, "rang") - 0.1, "dingdong", 3, 0.9),
  ...[0, 1, 2].map((i) => c(W(26, "squeak", i), i % 2 ? "squeak1" : "squeak", 0.7, 0.75)),
  c(W(26, "here"), "footsteps", 6, 0.25),
  c(W(27, "Attention"), "pop", 1, 0.6),
  c(W(27, "party") + 0.1, "cheer", 2, 0.35),
  // the prizes
  c(W(28, "witch"), "sparkle-synth", 1.2, 0.55),
  c(W(28, "superhero"), "pop-synth", 1, 0.6),
  c(W(28, "pirate"), "pop-synth1", 1, 0.6),
  c(W(28, "Golden"), "heavenly-shimmer1", 2.5, 0.5),
  c(L(29).start, "pop-small", 1, 0.6),
  c(W(30, "witch"), "sparkle-synth", 1.5, 0.45),
  ...each([W(31, "swish"), W(31, "swish", 1), W(31, "swish", 2)], "swipe-synth", 0.6, 0.5),
  // sunset, Boo floats down
  c(W(32, "floated"), "whoosh-soft-synth", 1.4, 0.5),
  c(W(32, "light"), "sparkle-synth", 1.5, 0.4),
  // the wind
  c(W(33, "swirling") - 0.4, "tunnel-wind", 16, 0.45),
  c(W(33, "Whoosh") - 0.1, "whoosh-synth", 1.5, 0.75),
  c(W(34, "tickled"), "whoosh-soft-synth1", 1.2, 0.5),
  c(W(34, "rattled"), "clank", 0.8, 0.4),
  c(W(34, "flap"), "swipe-synth1", 0.6, 0.65),
  c(W(34, "flap", 1), "swipe-synth2", 0.6, 0.65),
  c(W(34, "whoosh") - 0.05, "whoosh-synth1", 1.4, 0.7),
  c(W(36, "Golden"), "whoosh-synth2", 1.4, 0.6),
  c(W(36, "Golden") + 0.1, "clink", 1, 0.5),
  c(L(35).start, "gasp", 1, 0.45),
  // the Mayor's jump
  c(W(37, "jumped"), "boing", 0.8, 0.6),
  c(W(37, "squeaked"), "squeak", 0.7, 0.75),
  c(W(37, "twice"), "squeak1", 0.7, 0.75),
  c(W(37, "spun"), "swipe-synth", 0.6, 0.5),
  c(W(37, "backwards"), "pop-small", 1, 0.55),
  c(W(38, "ghosts"), "whoosh-soft", 1.2, 0.35),
  c(W(38, "ruined"), "sad-trombone", 2, 0.3),
  // the dark forest
  c(W(39, "forest"), "whoosh-soft-synth2", 1.2, 0.4),
  c(L(39).start + 0.5, "crickets", 8, 0.15),
  c(W(39, "shivered"), "squeak", 0.6, 0.4),
  c(W(40, "roll"), "pop", 1, 0.55),
  c(W(40, "star"), "sparkle-synth", 1.5, 0.5),
  c(W(41, "fly"), "boing", 0.7, 0.35),
  c(W(42, "There") - 0.1, "pop-small-synth", 1, 0.5),
  c(W(42, "Boo"), "ding-synth", 1.5, 0.45),
  c(W(44, "shine"), "heavenly-shimmer", 2.5, 0.4),
  c(W(45, "Let's"), "pop-synth2", 1, 0.6),
  c(W(46, "rolled"), "whoosh-soft-synth", 1.4, 0.5),
  ...each([W(46, "roll"), W(46, "roll", 1), W(46, "roll", 2)], "pop-small-synth1", 0.6, 0.5),
  c(W(46, "Boo") - 0.2, "sparkle-synth", 1.2, 0.4),
];
