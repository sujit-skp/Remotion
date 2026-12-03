// Story 18 "The Baby Elephant Who Saved a Seat for Mouse" — 2.5D version, PART 2 = film 118.0 → 227.2 s (lines 26–48).
// Parade Street (afternoon): Ada swings the stool onto her chair, it wobbles, Toad catches the bag, Ada sets the stool down
// as the combo lantern jingles past, "Sit on my head!", Ada lies down, the shapes flash between Toad and Owl, the gap widens.
// Crane up over the rooftops → crossfade in the sky → down onto THE CORNER AT DUSK: the hedgehog, two ducklings and the
// teacup frog, the ribbon untied and stretched along the front, small ones under, the frog over, Mouse brings her stool.
// Same voice track/timeline as part 1 (popup/seat/timeline.json). Rules from the part 1 review (plan.md): carried things are
// drawn inside the carrier's actor or follow the carrier exactly; steps come from the distance covered or the sound events;
// no character half in frame in a held shot; nothing in the logo corner; no lamp in front of the subject.
import React from "react";
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame } from "remotion";
import { Actor, Cam, camMix, makeProjector, orbit } from "../kit3d/stage";
import { ShotCtx, ShotDef, ShotFilm, resolveShots } from "../kit3d/shots";
import { V3 } from "../kit3d/prims";
import { Ada, ADA_H, Bearer, BEARER_H, Giraffe, GIR_H, girMouth, Mood, Mouse, MOUSE_H, Owl, OWL_H, Toad, TOAD_H, TOAD_PAW, TOAD_C, pup } from "./cast";
import { CinnamonStar, ComboLantern, Duckling, DUCK_H, Frog, FROG_H, FrogMode, Hedgehog, HEDGE_H, PaperBag, PeekHand, Petal, StarLantern, Teacup } from "./cast2";
import { CHAIR, GIR, KID_FONT, STOOL, STOOL_Y, Street, shopSigns } from "./sets";
import { Corner, cornerSigns, glowActors, GlowDefs } from "./sets2";
import { bow, Card, ChapterCard, clamp01, cue, cues, drummers, H, LN, ramp, S3_FPS, sm, STEP, Subtitle, T_BOW, T_DAISY } from "./film";
import { shade } from "../kit3d/toon";

export const PART2_START = 118.0;
export const PART2_END = 227.2;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ---------- word times ----------
const T = {
  lift: cue("lifted", 118),
  climb: cue("climbed", 118),
  caught: cue("caught", 125),
  setDown: cue("set the stool down", 125),
  jingled: cue("jingled", 125),
  sit29: LN(29).start,
  lay: cue("lay down", 139),
  stripe: cue("stripe", 145),
  spot: cue("spot", 145),
  wheel: cue("wheel", 145),
  basket: cue("basket", 159),
  slid: cue("slid", 159),
  widened: cue("widened", 164),
  giving: cue("giving", 164),
  peek: cue("peek", 169),
  untie: cue("untied the bow", 198),
  bowW: cue("bow", 198),
  stretched: cue("stretched", 202),
  shuffled: cue("shuffled", 212),
  marched: cue("marched", 212),
  bounced: cue("bounced", 216),
  laughed: cue("laughed", 216),
  brought: cue("brought", 220),
  offered: cue("offered", 220),
  daisy48: cue("daisy", 222),
};

// ======================= PARADE STREET (lines 26–37) =======================
const SEAT_TOP = 0.55; // the armchair cushion top
const ON_CHAIR: V3 = [CHAIR[0], SEAT_TOP, CHAIR[2] + 0.05]; // stool base on the seat
const ADA_A: V3 = [-0.62, 0, -1.62]; // part 1's last spot (crouched beside the stool)
const ADA_R: V3 = [0.75, 0, -1.95]; // stepped aside, clear of the chair (the wobble)
const ADA_B: V3 = [-0.5, 0, -2.15]; // behind, between chair and stool: sets the stool down (Mouse stays in front of her)
const ADA_LIE: V3 = [-0.95, 0, -1.2]; // lies down in front of the chair, left of Toad (nobody covers her face)
const M_G1: V3 = [0.5, 0, -1.3]; // Mouse hops off here while the stool flies
const M_CH: V3 = [-0.95, 0, -1.18]; // in front of the chair, before she climbs
const SW1: [number, number] = [T.lift, T.lift + 0.9]; // swing: ground → chair seat
const SW2: [number, number] = [T.setDown - 0.6, T.setDown + 0.3]; // swing: chair seat → ground (woodtap)
const WALK_R: [number, number] = [SW1[1] + 0.1, SW1[1] + 1.15];
const WALK_B: [number, number] = [T.caught + 0.05, SW2[0] - 0.05];
const widenK = (t: number) => sm(ramp(t, T.widened, T.widened + 0.6));
const TOAD2 = (t: number): V3 => [0.05 - 0.25 * widenK(t), 0, -0.72];
const OWL2 = (t: number): V3 => [0.55 + 0.07 * sm(ramp(t, 125.5, 127)) + 0.25 * widenK(t), 0, -0.68];

// the chair/stool wobble of line 27
const wobEnv = (t: number) => ramp(t, LN(27).start, LN(27).start + 0.2) * (1 - ramp(t, LN(27).end - 0.1, LN(27).end + 0.5));
const chairWob = (t: number) => Math.sin(t * 22 + 1) * 0.05 * wobEnv(t);
const stoolWob = (t: number) => Math.sin(t * 22) * 0.14 * wobEnv(t);
const rotZ = (base: V3, h: number, a: number): V3 => [base[0] - Math.sin(a) * h, base[1] + Math.cos(a) * h, base[2]];

type StoolSt = { at: V3 | null; seat: V3; tilt: number; carry?: { by: V3; tip: V3 } };
// the stool: where it stands, where its seat top is (Mouse sits/stands there), how far it leans; while Ada swings it the 3D
// stool is hidden and Ada's trunk carries a drawn one (tip = the seat top in world space)
const stoolA = (t: number): StoolSt => {
  const swing = (w: [number, number], p0: V3, p1: V3, by: V3): StoolSt | null => {
    if (t < w[0] || t >= w[1]) return null;
    const e = sm(ramp(t, w[0], w[1]));
    const tip = lerp3(p0, p1, e);
    tip[1] += Math.sin(Math.PI * e) * 1.3; // high over her head (the stool never crosses her face)
    return { at: null, seat: tip, tilt: 0, carry: { by, tip } };
  };
  const g: V3 = [STOOL[0], STOOL_Y, STOOL[2]];
  const ch: V3 = [ON_CHAIR[0], ON_CHAIR[1] + STOOL_Y, ON_CHAIR[2]];
  const s1 = swing(SW1, g, ch, ADA_A);
  if (s1) return s1;
  const s2 = swing(SW2, ch, g, ADA_B);
  if (s2) return s2;
  if (t >= SW1[1] && t < SW2[0]) {
    const cw = chairWob(t), sw = stoolWob(t);
    const base = rotZ(CHAIR, SEAT_TOP, cw);
    base[2] = ON_CHAIR[2];
    const seat = rotZ(base, STOOL_Y, cw + sw);
    return { at: base, seat, tilt: -((cw + sw) * 180) / Math.PI };
  }
  return { at: STOOL, seat: [STOOL[0], STOOL_Y, STOOL[2]], tilt: 0 };
};
// Ada's trunk-tip in her drawing units for a carried stool (u = 200 units per metre; the stool hangs 12 units under the tip)
const tipOf = (ada: V3, tip: V3) => ({ x: (tip[0] - ada[0]) * 200, y: -tip[1] * 200 - 12 });

const adaA = (t: number) => {
  let at: V3 = ADA_A;
  if (t >= WALK_R[0] && t < WALK_B[0]) at = lerp3(ADA_A, ADA_R, sm(ramp(t, WALK_R[0], WALK_R[1])));
  if (t >= WALK_B[0]) at = lerp3(ADA_R, ADA_B, sm(ramp(t, WALK_B[0], WALK_B[1])));
  if (t >= T.lay - 0.5) at = lerp3(ADA_B, ADA_LIE, sm(ramp(t, T.lay - 0.5, T.lay + 0.15)));
  const moving = (t > WALK_R[0] && t < WALK_R[1]) || (t > WALK_B[0] && t < WALK_B[1]) || (t > T.lay - 0.5 && t < T.lay);
  if (moving) at = [at[0], Math.abs(Math.sin(t * 9)) * 0.03, at[2]];
  return { at, moving };
};

type CastA = { mouse?: boolean; ada?: boolean; toad?: boolean; owl?: boolean; gir?: boolean; back?: boolean };
const castA = (c: ShotCtx, o: CastA = { mouse: true, ada: true, toad: true, owl: true, gir: true }): Actor[] => {
  const t = c.t, out: Actor[] = [];
  const st = stoolA(t);
  if (o.ada) {
    const { at } = adaA(t);
    const p: Parameters<typeof Ada>[0] = { frame: c.frame, seed: 1, sit: false, mood: "happy", look: [0.3, 0.1], talk: c.talk("ADA") };
    if (t < LN(26).start) Object.assign(p, { low: 0.55, mood: "sad" as Mood, look: [0.3, 0.1] }); // = part 1's last frame
    else if (t < SW1[0]) Object.assign(p, { low: 0.55 * (1 - sm(ramp(t, LN(26).start - 0.05, SW1[0]))), look: [0.5, 0.4] });
    if (st.carry) Object.assign(p, { carry: { ...tipOf(st.carry.by, st.carry.tip), ribbon: true, daisy: true, behind: Math.abs(tipOf(st.carry.by, st.carry.tip).x) < 110 }, look: [st.carry.tip[0] < at[0] ? -0.7 : 0.7, 0.4] });
    if (t >= SW1[1] && t < WALK_B[0]) Object.assign(p, { look: [-0.9, -0.2] });
    if (t >= LN(27).start && t < LN(27).end + 0.4) Object.assign(p, { mood: "surprised" as Mood, look: [-0.9, -0.3] });
    if (t >= SW2[1] && t < LN(29).start - 0.2) Object.assign(p, { look: [0.8, 0.6] });
    if (t >= LN(29).start - 0.25 && t < T.lay - 0.4) Object.assign(p, { low: 0.35 * sm(ramp(t, LN(29).start - 0.25, LN(29).start + 0.15)), look: [0.8, 0.7], mood: "happy" as Mood });
    if (t >= T.lay - 0.4 && t < T.lay + 0.05) Object.assign(p, { low: 0.35 + 0.25 * sm(ramp(t, T.lay - 0.4, T.lay)), look: [0.8, 0.8] });
    if (t >= T.lay + 0.05) Object.assign(p, { lie: true, look: [0.7, -0.3], headUp: 0 });
    if (t >= LN(33).start - 0.2 && t < LN(34).start) Object.assign(p, { mood: "excited" as Mood, look: [0.8, -0.4] });
    if (t >= T.peek - 0.6) Object.assign(p, { headUp: sm(ramp(t, T.peek - 0.6, T.peek)), look: [0.8, -0.6], mood: "excited" as Mood });
    out.push(pup(<Ada {...p} />, at, H.ada, ADA_H, { shadow: 0.6 }));
  }
  if (o.mouse) {
    let at: V3 = st.seat, tilt = st.tilt, sit = true, walk: number | undefined, bag = false;
    let arms: "down" | "up" | "bag" | undefined;
    let mood: Mood = "happy", look: [number, number] = [-0.3, 0];
    const hop = (t0: number, t1: number, a: V3, b: V3, hgt: number) => {
      const k = ramp(t, t0, t1);
      const p = lerp3(a, b, sm(k));
      p[1] += Math.sin(Math.PI * k) * hgt;
      return p;
    };
    if (t < LN(26).start) {
      mood = "sad";
      look = [0, 0];
    } else if (t < SW1[0]) {
      at = hop(LN(26).start, SW1[0] - 0.02, [STOOL[0], STOOL_Y, STOOL[2] + 0.02], M_G1, 0.25);
      sit = false;
      bag = true;
    } else if (t < SW1[1] + 0.1) {
      at = M_G1;
      sit = false;
      bag = true;
      look = [-0.8, -0.6];
      mood = "surprised";
    } else if (t < T.climb - 0.15) {
      const k = ramp(t, SW1[1] + 0.1, T.climb - 0.15);
      at = lerp3(M_G1, M_CH, k);
      sit = false;
      bag = true;
      walk = at[0] * -STEP * 1.6;
      look = [-0.6, -0.3];
    } else if (t < T.climb + 0.5) {
      at = hop(T.climb - 0.15, T.climb + 0.5, M_CH, [st.seat[0], st.seat[1], st.seat[2] + 0.02], 0.35);
      sit = false;
      bag = true;
    } else if (t < SW2[0]) {
      at = [st.seat[0], st.seat[1], st.seat[2] + 0.02];
      sit = false;
      bag = t < T.caught - 0.5;
      arms = t >= T.caught - 0.5 && t < T.caught + 0.6 ? "up" : undefined;
      look = [0.5, -0.3];
      if (t >= LN(27).start && t < LN(27).end + 0.4) {
        mood = "surprised";
        arms = "up";
        bag = false;
      }
    } else if (t < SW2[1]) {
      at = [st.seat[0], st.seat[1], st.seat[2] + 0.02];
      sit = false;
      mood = "excited";
    } else {
      at = [STOOL[0], STOOL_Y, STOOL[2] + 0.02];
      sit = t > SW2[1] + 0.5 && !(t >= LN(30).start - 0.1 && t < LN(31).end + 0.3);
      look = [-0.6, -0.4];
      if (t >= LN(29).start && t < LN(31).end + 0.3) look = [-0.5, -1];
      if (t >= LN(30).start - 0.1 && t < LN(30).end + 0.3) mood = "surprised";
      if (t >= LN(33).start - 0.3) look = [0.3, -0.5];
      if (t >= T.widened) mood = "excited";
      if (t >= T.peek - 0.6) {
        sit = false;
        look = [0.4, -0.6];
      }
    }
    out.push(
      pup(<Mouse frame={c.frame} seed={2} mood={mood} look={look} talk={c.talk("MOUSE")} sit={sit} walk={walk} bag={bag && !arms} arms={arms} tilt={tilt} tiptoe={t >= T.peek - 0.6 && t < LN(37).end + 1 ? 1 : 0} />, at, H.mouse, MOUSE_H, {
        shadow: at[1] < 0.05 ? 0.2 : 0,
      }),
    );
  }
  if (o.toad) {
    const back = !!o.back;
    const catching = t >= T.caught - 0.6 && t < T.caught;
    const hasBasket = t < T.basket - 0.2;
    out.push(
      pup(
        <Toad frame={c.frame} seed={3} back={back} mood={catching ? "surprised" : "happy"} look={t < LN(26).start ? [0, 0] : [-0.6, -0.3]} basket={hasBasket} bagOnBasket={t >= T.caught && hasBasket} arms={catching ? "catch" : !hasBasket ? "rest" : undefined} />,
        TOAD2(t),
        H.toad,
        TOAD_H,
        { shadow: 0.3 },
      ),
    );
  }
  if (o.owl) out.push(pup(<Owl frame={c.frame} seed={4} back={!!o.back} look={t < LN(26).start ? [0, 0] : [-0.6, 0]} cushion={t >= T.slid ? "back" : "head"} mood={t >= T.slid && t < T.slid + 1 ? "surprised" : "happy"} />, OWL2(t), H.owl, OWL_H, { shadow: 0.28 }));
  if (o.gir) {
    const bend = t >= T.peek - 0.8 ? -32 * sm(ramp(t, T.peek - 0.8, T.peek)) : undefined;
    out.push(pup(<Giraffe frame={c.frame} seed={5} back={!!o.back} look={bend !== undefined ? [-0.9, 0.9] : t < LN(26).start ? [0, 0] : [-0.6, 0.3]} bend={bend} mood={bend !== undefined ? "puzzled" : "happy"} />, GIR, H.gir, GIR_H, { shadow: 0.5 }));
  }
  // the bow + daisy ride on the stool; the basket (with the bag) flies onto the chair (line 35)
  if (st.at) out.push(bow(c, T_BOW, T_DAISY, st.at));
  out.push(...basketActors(c));
  out.push(...bagActors(c));
  return [...out, ...shopSigns()];
};

// Toad's picnic basket (cm units), the bag sitting in it
const BasketDrawing: React.FC<{ bag?: boolean }> = ({ bag }) => (
  <g filter="url(#k3-paper)" transform="scale(0.43)">
    <path d="M -32 -36 Q 0 -70 32 -36" fill="none" stroke={shade(TOAD_C.basket, 0.7)} strokeWidth={6} />
    {bag && (
      <g transform="translate(0 -40) scale(0.8)">
        <path d="M -22 -48 L 22 -48 L 26 0 L -26 0 Z" fill="#d9b27a" stroke="#98744a" strokeWidth={2.5} />
        <circle cx={0} cy={-24} r={8} fill="#b5652f" />
      </g>
    )}
    <path d="M -40 -38 L 40 -38 L 32 0 L -32 0 Z" fill={TOAD_C.basket} stroke={shade(TOAD_C.basket, 0.7)} strokeWidth={2.5} />
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M -36 ${-28 + k * 10} H 36`} stroke={shade(TOAD_C.basket, 0.78)} strokeWidth={2} />
    ))}
    <path d="M -34 -38 Q -20 -50 0 -42 Q 20 -50 34 -38" fill="#e8433a" />
  </g>
);
const basketActors = (c: ShotCtx): Actor[] => {
  const t = c.t, t0 = T.basket - 0.2, t1 = T.basket + 0.75;
  if (t < t0) return [];
  const from: V3 = [TOAD2(t)[0], 0.3, -0.7], to: V3 = [CHAIR[0] + 0.32, SEAT_TOP, CHAIR[2] + 0.28];
  const k = sm(ramp(t, t0, t1));
  const at = lerp3(from, to, k);
  at[1] += Math.sin(Math.PI * ramp(t, t0, t1)) * 0.6;
  return [{ at, draw: (p) => <g transform={`translate(${p.x} ${p.y}) scale(${p.ppm / 100})`}><BasketDrawing bag /></g> }];
};
const bagActors = (c: ShotCtx): Actor[] => {
  const t = c.t, t0 = T.caught - 0.5, t1 = T.caught;
  if (t < t0 || t >= t1) return [];
  const from = stoolA(t).seat, to: V3 = [TOAD2(t)[0], 0.62, TOAD2(t)[2] + 0.02];
  const k = ramp(t, t0, t1);
  const at = lerp3([from[0], from[1] + 0.3, from[2]], to, k);
  at[1] += Math.sin(Math.PI * k) * 0.5;
  return [{ at, draw: (p) => <g transform={`translate(${p.x} ${p.y}) scale(${p.ppm / 100}) rotate(${k * 300})`}><PaperBag t={t} /></g> }];
};

// the combo lantern and its two bearers = ONE actor (poles from the bearers' paws to the lantern's belly). Carried low
// (centre 1.2 m) so from Ada's low eye it shows only between Toad and Owl. `flip` mirrors the lantern (cameras looking -z).
const comboParade = (c: ShotCtx, x: number, z: number, flip = false): Actor => ({
  at: [x, 0, z],
  shadow: 0.7,
  shadowLong: 1.6,
  draw: (p) => {
    const s = p.ppm / 100, bob = Math.sin(c.t * 2.4) * 4, bs = (H.bearer * 100) / BEARER_H, f = flip ? -1 : 1;
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
        {[-95 * f, 40 * f].map((dx, i) => {
          const walk = x * STEP + i * Math.PI;
          const lift = -Math.abs(Math.sin(walk)) * 5 * bs;
          return (
            <g key={i}>
              <path d={`M ${dx} ${-33 + lift} L ${dx * 0.92} ${-74 - 46 + 46 + bob - 40}`} stroke="#8a5228" strokeWidth={4} strokeLinecap="round" />
              <g transform={`translate(${dx} 0) scale(${bs})`}>
                <Bearer frame={c.frame} seed={40 + i} walk={walk} />
              </g>
            </g>
          );
        })}
        <g transform={`translate(0 ${-120 + bob}) scale(${f} 1)`}>
          <ComboLantern t={c.t} bell={ramp(c.t, T.jingled - 0.4, T.jingled) * (1 - ramp(c.t, T.jingled + 0.8, T.jingled + 1.4))} />
        </g>
      </g>
    );
  },
});
const starParade = (c: ShotCtx, x: number, z: number): Actor => ({
  at: [x, 0, z],
  shadow: 0.25,
  draw: (p) => {
    const s = p.ppm / 100, bs = (H.bearer * 100) / BEARER_H, walk = x * STEP, lift = -Math.abs(Math.sin(walk)) * 5 * bs;
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
        <path d={`M 0 ${-33 + lift} L 0 -118`} stroke="#8a5228" strokeWidth={4} strokeLinecap="round" />
        <g transform={`scale(${bs})`}>
          <Bearer frame={c.frame} seed={50} walk={walk} />
        </g>
        <g transform="translate(0 -140)">
          <StarLantern t={c.t} />
        </g>
      </g>
    );
  },
});

// ======================= THE CORNER AT DUSK (lines 38–48) =======================
const GIR_B: V3 = [-1.95, 0, -0.95];
const TOAD_B: V3 = [1.85, 0, -0.8];
const OWL_B: V3 = [-2.75, 0, -1.4];
const ADA_C: V3 = [-0.15, 0, -1.85]; // clear of Giraffe's head when his neck swings sideways
const STOOL_B: V3 = [0.55, 0, -1.7];
const STOOL_F: V3 = [-0.15, 0, -0.32];
const TEACUP: V3 = [3.42, 0, -0.92]; // right of the small ones, nobody behind it
const BEND = 105; // Giraffe's neck sideways, the ribbon end in his mouth (~0.65 m high: above the hedgehog, below faces)
const RIB_K = (t: number) => sm(ramp(t, T.stretched + 0.05, T.stretched + 0.85)); // the ribbon line grows from the middle
const stoolB = (t: number): V3 => lerp3(STOOL_B, STOOL_F, sm(ramp(t, T.brought, T.brought + 1.6)));
const ribbonOnStool = (t: number) => t < T.bowW;

// small ones: start positions beside the pavement, then under the ribbon to the front row (steps on the sound events)
type Small = { from: V3; via: V3; to: V3; t0: number; t1: number; step: number; first: number };
const SMALL: Small[] = [
  { from: [2.32, 0, -1.15], via: [1.15, 0, -1.08], to: [0.72, 0, -0.3], t0: T.shuffled - 0.1, t1: T.shuffled + 1.35, step: 0.4, first: 213.502 },
  { from: [2.7, 0, -1.34], via: [1.35, 0, -1.22], to: [1.12, 0, -0.28], t0: T.marched - 0.05, t1: T.marched + 1.3, step: 0.3, first: 215.261 },
  { from: [3.02, 0, -1.48], via: [1.7, 0, -1.06], to: [1.5, 0, -0.26], t0: T.marched + 0.1, t1: T.marched + 1.45, step: 0.3, first: 215.261 },
];
const smallAt = (s: Small, t: number): { at: V3; walk?: number } => {
  const k = ramp(t, s.t0, s.t1);
  if (k <= 0) return { at: s.from };
  if (k >= 1) return { at: s.to };
  const e = sm(k);
  const at = e < 0.6 ? lerp3(s.from, s.via, e / 0.6) : lerp3(s.via, s.to, (e - 0.6) / 0.4);
  return { at, walk: (Math.PI * (t - s.first)) / s.step };
};
const FROG_LAND: V3 = [0.3, 0, -0.26];
const frogAt = (t: number): { at: V3; mode: FrogMode; inCup: boolean } => {
  const t0 = T.bounced + 0.05, t1 = 218.18;
  if (t < t0 - 0.25) return { at: [TEACUP[0], 0.16, TEACUP[2] + 0.01], mode: "sit", inCup: true };
  if (t < t0) return { at: [TEACUP[0], 0.16, TEACUP[2] + 0.01], mode: "crouch", inCup: true };
  if (t < t1) {
    const k = ramp(t, t0, t1);
    const at = lerp3([TEACUP[0], 0.16, TEACUP[2] + 0.02], FROG_LAND, k);
    at[1] += Math.sin(Math.PI * k) * 1.25;
    return { at, mode: k > 0.85 ? "land" : "air", inCup: false };
  }
  return { at: FROG_LAND, mode: t < t1 + 0.25 ? "land" : "sit", inCup: false };
};

// ---- PART 3 (227.2 s → end) on the same corner: everything below only acts after 227.2 s ----
export const T3 = {
  fans: cue("fans", 231),
  scratch: cue("scratching", 245),
  lay55: cue("lay down beside", 255),
  ring: cue("ring a bell", 258),
  ding: cue("Ding", 262),
  ended: cue("parade ended", 268),
  opened: cue("opened the paper bag", 268),
  stars: cue("stars", 272),
  bun: cue("raisin bun", 272),
  rested: cue("rested", 283),
  petal: cue("petal", 286),
  moral: LN(64).start,
  bye: LN(65).start,
  byeAda: cue("Ada", 297),
  byeMouse: cue("Mouse", 297),
  byeGir: cue("Giraffe", 297),
  byeToad: cue("Toad", 297),
  byeOwl: cue("Owl", 297),
  byeHedge: cue("Hedgehog", 297),
};
const RELEASE = T3.ended + 0.2; // the parade has passed: Giraffe and Toad let the ribbon fall onto the pavement
export const ADA_FRONT: V3 = [-1.0, 0, -0.45]; // lying beside Mouse, just behind her (Mouse draws over Ada's ear, never under it)
export const PETAL: V3 = [-0.78, 0.006, -0.18]; // on the pavement right in front of Ada's nose
const hop = (t: number, t0: number) => (t >= t0 && t < t0 + 0.45 ? Math.sin((Math.PI * (t - t0)) / 0.45) * 0.14 : 0);
// Giraffe's neck: swung sideways for the ribbon (105°), lifted to 60° when Ada lies down in front, straight once released
const girBend = (t: number): number | undefined => {
  if (t < T.stretched - 0.1) return undefined;
  let b = BEND * sm(ramp(t, T.stretched - 0.1, T.stretched + 0.5));
  if (t >= T3.lay55 - 0.6) b = lerp(BEND, 60, sm(ramp(t, T3.lay55 - 0.6, T3.lay55 + 0.4)));
  if (t >= RELEASE) b = lerp(60, 0, sm(ramp(t, RELEASE, RELEASE + 0.7)));
  if (t >= RELEASE + 0.7) return undefined;
  return b;
};
const laughing = (t: number) => (t >= T.laughed - 0.6 && t < LN(47).end + 0.5) || t >= T3.moral - 0.2;
export const castB = (c: ShotCtx, cam: Cam, only?: string[]): Actor[] => {
  const t = c.t, want = (w: string) => !only || only.includes(w), out: Actor[] = [];
  const lg = laughing(t);
  if (want("ada")) {
    const p: Parameters<typeof Ada>[0] = { frame: c.frame, seed: 1, sit: false, mood: "happy", look: [0.4, 0.3], talk: c.talk("ADA"), laugh: lg };
    if (t >= LN(38).start && t < LN(41).start) p.look = [0.9, 0.5];
    if (t >= LN(41).start && t < T.untie) Object.assign(p, { look: [0.8, 0.7], mood: "puzzled" as Mood });
    if (t >= T.untie && t < T.bowW) Object.assign(p, { trunk: "lift" as const, look: [0.8, 0.7] });
    if (t >= T.bowW && t < T.stretched + 0.3) Object.assign(p, { holdRibbon: true, look: [0.5, 0.4] });
    if (t >= LN(48).start) p.look = [0.6, 0.8];
    let at: V3 = ADA_C;
    if (t >= LN(49).start - 0.1 && t < LN(54).start) Object.assign(p, { look: [0.5, -0.6], mood: "excited" as Mood });
    if (t >= LN(54).start && t < T3.lay55 - 0.25) Object.assign(p, { look: [0.6, 0.8], mood: "happy" as Mood });
    if (t >= T3.lay55 - 0.25) {
      // lies down and crawls forward to lie beside Mouse (thump on arrival)
      const k = sm(ramp(t, T3.lay55 - 0.25, T3.lay55 + 1.3));
      at = lerp3(ADA_C, ADA_FRONT, k);
      Object.assign(p, { lie: true, headUp: k < 1 ? 0.3 : 0.6, look: [0.6, -0.5], mood: "excited" as Mood });
      if (t >= T3.ended) Object.assign(p, { headUp: 0.35, look: [0.9, 0.1], mood: "happy" as Mood });
      if (t >= T3.rested - 0.1) Object.assign(p, { headUp: 0.35 * (1 - sm(ramp(t, T3.rested - 0.1, T3.rested + 0.6))), look: [0.4, 0.4] });
      if (t >= T3.petal - 0.4) Object.assign(p, { headUp: 0, look: [0.35, 0.9], mood: "surprised" as Mood });
      if (t >= T3.moral - 0.2) Object.assign(p, { headUp: 0.3 + hop(t, T3.byeAda) * 4, look: [0.2, 0.1], mood: "happy" as Mood });
    }
    out.push(pup(<Ada {...p} />, at, H.ada, ADA_H, { shadow: 0.6 }));
  }
  if (want("gir")) {
    const bend = girBend(t);
    const look: [number, number] = t >= LN(49).start - 0.1 && t < T3.ended ? [0.7, -0.2] : bend !== undefined ? [0.8, 0.5] : [0.5, 0.4];
    out.push(pup(<Giraffe frame={c.frame} seed={5} look={look} bend={bend} ribbon={t >= T.stretched + 0.5 && t < RELEASE} laugh={lg} />, [GIR_B[0], hop(t, T3.byeGir), GIR_B[2]], H.gir, GIR_H, { shadow: 0.5 }));
  }
  if (want("toad"))
    out.push(
      pup(
        <Toad frame={c.frame} seed={3} stand basket={false} arms={t >= T3.bun - 0.1 && t < LN(59).end + 0.8 ? "bun" : t >= T.stretched + 0.3 && t < RELEASE ? "ribbon" : "rest"} look={t >= LN(49).start - 0.1 && t < T3.ended ? [-0.5, -0.5] : [-0.6, 0.3]} laugh={lg} />,
        [TOAD_B[0], hop(t, T3.byeToad), TOAD_B[2]],
        H.toad,
        TOAD_H,
        { shadow: 0.3 },
      ),
    );
  if (want("owl")) out.push(pup(<Owl frame={c.frame} seed={4} cushion="back" look={t >= LN(49).start - 0.1 && t < T3.ended ? [0.7, -0.4] : [0.6, 0.2]} laugh={lg} />, [OWL_B[0], hop(t, T3.byeOwl), OWL_B[2]], H.owl, OWL_H, { shadow: 0.28 }));
  if (want("mouse")) {
    const s = stoolB(t), moving = t > T.brought && t < T.brought + 1.6;
    let at: V3 = [s[0], STOOL_Y, s[2] + 0.02], sit = true;
    let arms: "daisy" | "offer" | "up" | "bag" | undefined = t >= T.untie + 0.25 && t < LN(48).end + 2 ? "daisy" : undefined;
    let walk: number | undefined;
    if (t >= T.brought - 0.25 && t < T.brought) {
      at = lerp3(at, [s[0] + 0.32, 0, s[2] + 0.02], sm(ramp(t, T.brought - 0.25, T.brought)));
      sit = false;
    }
    if (moving) {
      at = [s[0] + 0.32, 0, s[2] + 0.02];
      sit = false;
      walk = s[2] * STEP * 1.4;
    }
    if (t >= T.brought + 1.6) {
      const k = ramp(t, T.brought + 1.6, T.brought + 1.95);
      at = lerp3([s[0] + 0.32, 0, s[2] + 0.02], [s[0], STOOL_Y, s[2] + 0.02], sm(k));
      at[1] += Math.sin(Math.PI * k) * 0.18;
      sit = k >= 1;
      if (t >= T.offered + 0.2 && t < T.daisy48 + 0.1) arms = "offer";
      if (t >= T.daisy48 + 0.1) arms = undefined;
    }
    let look: [number, number] = t >= LN(48).start ? [0.9, 0.3] : t >= LN(43).start ? [-0.6, -0.4] : [-0.3, -0.2];
    let mood: Mood = "happy";
    if (t >= LN(49).start - 0.1) {
      look = [0.4, -0.5];
      mood = "excited";
      if (t >= LN(54).start - 0.1 && t < LN(54).end + 0.3) {
        look = [-0.9, -0.6];
        arms = "up";
      }
      if (t >= T3.lay55) look = [-0.7, 0.3];
      if (t >= LN(56).start - 0.2 && t < T3.ended) look = [0.7, -0.5];
      if (t >= T3.opened - 0.4 && t < T3.stars + 1.2) arms = "bag";
      if (t >= T3.ended && t < T3.moral - 0.2) {
        look = [-0.8, 0.3];
        mood = "happy";
      }
      if (t >= T3.byeMouse && t < T3.byeMouse + 0.6) arms = "up";
      at = [at[0], at[1] + hop(t, T3.byeMouse), at[2]];
    }
    out.push(pup(<Mouse frame={c.frame} seed={2} mood={mood} look={look} talk={c.talk("MOUSE")} sit={sit} walk={walk} arms={arms} bag={arms === "bag"} laugh={lg} />, at, H.mouse, MOUSE_H, { shadow: at[1] < 0.05 ? 0.2 : 0 }));
    if (ribbonOnStool(t) || t < T.untie + 0.25) out.push(bow(c, -1, -1, s, t >= T.untie + 0.25));
  }
  if (want("small")) {
    SMALL.forEach((sm0, i) => {
      const { at: at0, walk } = smallAt(sm0, t);
      const at: V3 = i === 0 ? [at0[0], hop(t, T3.byeHedge), at0[2]] : at0;
      const look: [number, number] = t >= LN(49).start - 0.1 && t < T3.ended ? [0.4, -0.6] : t < LN(41).start ? [-0.5, -0.3] : [-0.4, -0.2];
      const node =
        i === 0 ? (
          <Hedgehog frame={c.frame} seed={60} talk={c.talk("HEDGEHOG")} look={t >= LN(39).start && t < LN(40).start ? [-0.2, -0.6] : look} walk={walk} laugh={lg} mood={t >= LN(39).start && t < LN(39).end ? "neutral" : "happy"} />
        ) : (
          <Duckling frame={c.frame} seed={60 + i} variant={i === 1 ? 0 : 1} look={look} walk={walk} laugh={lg} />
        );
      out.push(pup(node, at, i === 0 ? H_SMALL.hedge : H_SMALL.duck, i === 0 ? HEDGE_H : DUCK_H, { shadow: 0.16 }));
    });
    const fr = frogAt(t);
    const frog = <Frog frame={c.frame} seed={70} mode={fr.mode} look={[-0.6, -0.4]} laugh={lg} daisy={t >= T.daisy48 + 0.1} />;
    if (fr.inCup) {
      out.push({
        at: TEACUP,
        shadow: 0.2,
        draw: (p) => (
          <g transform={`translate(${p.x} ${p.y}) scale(${p.ppm / 100})`}>
            <Teacup t={t} inside={<g transform={`translate(0 -14) scale(${(H_SMALL.frog * 100) / FROG_H})`}>{frog}</g>} />
          </g>
        ),
      });
    } else {
      out.push({ at: TEACUP, shadow: 0.2, draw: (p) => <g transform={`translate(${p.x} ${p.y}) scale(${p.ppm / 100})`}><Teacup t={t} /></g> });
      out.push(pup(frog, fr.at, H_SMALL.frog, FROG_H, { shadow: fr.at[1] < 0.1 ? 0.12 : 0 }));
    }
  }
  if (want("ribbon") && t >= T.stretched) out.push(...ribbonActors(c, cam));
  if (t >= T3.stars - 0.1 && t < T3.rested - 0.3) out.push(...starActors(c, only));
  if (t >= T3.petal - 0.5) out.push(petalActor(c));
  return [...out, ...cornerSigns(), ...glowActors()];
};
const H_SMALL = { hedge: 0.54, duck: 0.45, frog: 0.27 };

// line 59: a cinnamon star pops up in front of everyone (held at chest height), one after another
const starActors = (c: ShotCtx, only?: string[]): Actor[] => {
  const who: [string, V3][] = [
    ["mouse", [STOOL_F[0] + 0.12, STOOL_Y + 0.3, STOOL_F[2] + 0.06]],
    ["ada", [ADA_FRONT[0] + 0.62, 0.16, ADA_FRONT[2] + 0.12]],
    ["small", [FROG_LAND[0], 0.24, FROG_LAND[2] + 0.06]],
    ["small", [SMALL[0].to[0], 0.32, SMALL[0].to[2] + 0.06]],
    ["small", [SMALL[1].to[0], 0.28, SMALL[1].to[2] + 0.06]],
    ["small", [SMALL[2].to[0], 0.28, SMALL[2].to[2] + 0.06]],
    ["toad", [TOAD_B[0] + 0.2, 0.36, TOAD_B[2] + 0.06]],
    ["gir", [GIR_B[0] + 0.25, 0.95, GIR_B[2] + 0.06]],
    ["owl", [OWL_B[0] + 0.2, 0.45, OWL_B[2] + 0.06]],
  ];
  return who
    .filter(([w]) => !only || only.includes(w))
    .map(([, at], i) => {
      const t0 = T3.stars + i * 0.12;
      return {
        at,
        draw: (p) => {
          if (c.t < t0) return null;
          const k = spring({ frame: (c.t - t0) * S3_FPS, fps: S3_FPS, config: { damping: 9, stiffness: 170 } });
          return (
            <g transform={`translate(${p.x} ${p.y}) scale(${(p.ppm / 100) * k})`}>
              <CinnamonStar s={2.3} />
            </g>
          );
        },
      };
    });
};
const petalActor = (c: ShotCtx): Actor => ({
  at: PETAL,
  draw: (p) => (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.ppm / 100})`}>
      <Petal t={c.t} shine={sm(ramp(c.t, T3.petal - 0.5, T3.petal + 0.3))} />
    </g>
  ),
});

// the ribbon line from Giraffe's mouth to Toad's raised paw: screen points taken from the two puppets exactly as they are
// drawn (same projection), sagging a little; split into depth-sorted segments so nearer characters draw over it.
const ribbonActors = (c: ShotCtx, cam: Cam): Actor[] => {
  const pr = makeProjector(cam);
  const t = c.t;
  const bend = Math.min(girBend(Math.min(t, RELEASE - 0.01)) ?? 0, BEND);
  const g = pr(GIR_B), d = pr(TOAD_B);
  const gs = (g.ppm * H.gir) / GIR_H, ds = (d.ppm * H.toad) / TOAD_H;
  const [mx, my] = girMouth(bend);
  const held = { A: { x: g.x + mx * gs, y: g.y + my * gs }, B: { x: d.x + TOAD_PAW[0] * ds, y: d.y + TOAD_PAW[1] * ds } };
  const fall = sm(ramp(t, RELEASE, RELEASE + 0.5));
  const gA = pr([GIR_B[0] + (mx * H.gir) / GIR_H, 0.015, GIR_B[2] + 0.1]), gB = pr([TOAD_B[0] + (TOAD_PAW[0] * H.toad) / TOAD_H, 0.015, TOAD_B[2] + 0.1]);
  const A = { x: lerp(held.A.x, gA.x, fall), y: lerp(held.A.y, gA.y, fall) };
  const B = { x: lerp(held.B.x, gB.x, fall), y: lerp(held.B.y, gB.y, fall) };
  const mid = pr([(GIR_B[0] + TOAD_B[0]) / 2, 0.62, (GIR_B[2] + TOAD_B[2]) / 2]);
  const sag = mid.ppm * 0.05;
  const k = RIB_K(t);
  const u0 = 0.5 - k / 2, u1 = 0.5 + k / 2;
  const pt = (u: number) => ({ x: lerp(A.x, B.x, u), y: lerp(A.y, B.y, u) + (sag * 4 * u * (1 - u) + Math.sin(u * 9 + t * 3) * 2 * k) * (1 - fall) });
  const N = 10;
  const out: Actor[] = [];
  for (let i = 0; i < N; i++) {
    const a = lerp(u0, u1, i / N), b = lerp(u0, u1, (i + 1) / N);
    const w: V3 = [lerp(GIR_B[0] + 0.9, TOAD_B[0] - 0.27, (a + b) / 2), 0.62 * (1 - fall) + 0.01, lerp(GIR_B[2], TOAD_B[2], (a + b) / 2) + 0.06];
    out.push({
      at: w,
      draw: () => {
        const pts = Array.from({ length: 5 }, (_, j) => pt(lerp(a, b, j / 4)));
        const dd = pts.map((q, j) => `${j ? "L" : "M"} ${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ");
        const wpx = Math.max(3, mid.ppm * 0.05);
        return (
          <g>
            <path d={dd} fill="none" stroke="#c99a1e" strokeWidth={wpx + 3} strokeLinecap="round" strokeLinejoin="round" />
            <path d={dd} fill="none" stroke="#f6c445" strokeWidth={wpx} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      },
    });
  }
  return out;
};

// ======================= shots =======================
export type S2 = Omit<ShotDef, "cam" | "actors"> & { cam: (c: ShotCtx) => Cam; actors?: (c: ShotCtx, cam: Cam) => Actor[] };
export const mk = (s: S2): ShotDef => ({ ...s, actors: s.actors ? (c: ShotCtx) => s.actors!(c, s.cam(c)) : undefined });
export const ft = (a: Cam, b: Cam) => (c: ShotCtx) => camMix(a, b, c.k);
const STREET2 = (c: ShotCtx) => {
  const st = stoolA(c.t);
  return <Street ribbon stoolAt={st.at} chairWobble={chairWob(c.t)} stoolWobble={chairWob(c.t) + stoolWob(c.t)} />;
};
const baseA = { set: STREET2, sky: "day" as const, range: "hills" as const, fog: [40, 200] as [number, number] };
const C_HIGH = (k = 0): Cam => orbit([-0.25, 1.4, -1.6], 9.6 - k * 0.6, -4 + k * 6, 20, 38); // = part 1's

const L_A: S2[] = [
  // 0 · continues part 1's last frame: the chapter 4 card fades over the high wide shot
  { ...baseA, at: 0, cam: () => C_HIGH(0.5), actors: (c) => castA(c) },
  // 1 · line 26: Ada stands, swings the stool onto her chair; Mouse hops off, runs round, climbs up
  { ...baseA, at: LN(26).start - 0.1, cam: ft(orbit([-0.4, 0.95, -1.55], 5.2, 2, 10, 38), orbit([-0.4, 0.95, -1.55], 4.9, 2, 10, 38)), actors: (c) => castA(c) },
  // 2 · line 27: the wobble (chair + Mouse on the stool, Ada aside on the right)
  { ...baseA, at: LN(27).start - 0.1, cam: ft(orbit([-0.3, 0.95, -1.7], 4.6, 4, 17, 38), orbit([-0.3, 0.95, -1.7], 4.3, 4, 17, 38)), actors: (c) => castA(c, { mouse: true, ada: true, toad: true, owl: true }) },
  // 3 · line 28: Toad catches the bag, Ada sets the stool down
  { ...baseA, at: LN(28).start - 0.1, cam: ft(orbit([-0.4, 0.85, -1.5], 5.6, 6, 17, 38), orbit([-0.4, 0.85, -1.5], 5.3, 6, 17, 38)), actors: (c) => castA(c) },
  // 4 · "as a lantern jingled past unseen": the combo lantern on the road (camera in the road, clear of the lamps)
  {
    ...baseA,
    at: cue("as a lantern", 125) - 0.1,
    // from the far kerb: Giraffe and Ada stand apart in this view (from x 5.6 his neck crossed her face)
    cam: ft({ pos: [4.5, 2.7, 5.0], target: [-2.5, 0.8, 0.0], fov: 40 }, { pos: [4.2, 2.7, 4.9], target: [-2.5, 0.85, 0.0], fov: 40 }),
    actors: (c) => [comboParade(c, interpolateLin(c.t, cue("as a lantern", 125) - 0.1, LN(28).end + 0.7, -3.4, 0.6), 2.6, false), ...castA(c)],
  },
  // 5 · line 29: "Sit on my head!" Ada bends low to Mouse on her stool
  { ...baseA, at: LN(29).start - 0.35, cam: ft(orbit([-0.2, 0.68, -1.45], 4.5, 4, 20, 36), orbit([-0.2, 0.68, -1.45], 4.25, 4, 20, 36)), actors: (c) => castA(c, { mouse: true, ada: true, toad: true, owl: true }) },
  // 6 · lines 30–31: Mouse looks up; "Thank you... but I would like to keep my feet on something firm."
  { ...baseA, at: LN(30).start - 0.1, cam: ft(orbit([-0.1, 0.66, -1.5], 4.0, 4, 22, 36), orbit([-0.1, 0.66, -1.5], 3.75, 4, 22, 36)), actors: (c) => castA(c, { mouse: true, ada: true, toad: true, owl: true }) },
  // 7 · line 32: Ada lies down to see from her friend's height
  { ...baseA, at: LN(32).start - 0.1, cam: ft(orbit([-0.45, 0.6, -1.45], 3.7, 2, 14, 36), orbit([-0.45, 0.55, -1.45], 3.4, 2, 14, 36)), actors: (c) => castA(c, { mouse: true, ada: true, toad: true, owl: true }) },
  // 8 · chapter 5 card (high wide, headroom)
  { ...baseA, at: LN(32).end + 0.15, cam: (c) => C_HIGH(c.k * 0.6), actors: (c) => castA(c) },
  // 9 · line 33: Ada's low eye between Toad and Owl: a yellow stripe, a green spot, a whole red wheel
  {
    ...baseA,
    at: LN(33).start - 0.1,
    cam: ft({ pos: [0.32, 0.46, -1.66], target: [0.32, 1.32, 3.0], fov: 44 }, { pos: [0.32, 0.46, -1.56], target: [0.32, 1.32, 3.0], fov: 42 }),
    actors: (c) => {
      const x = piecewise(c.t, [
        [LN(33).start - 0.2, -2.9],
        [T.stripe, -0.63],
        [T.spot, 0.32],
        [T.wheel, 1.44],
        [LN(33).end + 0.8, 2.3],
      ]);
      return [comboParade(c, x, 2.4, false), ...castA(c, { toad: true, owl: true, gir: true, back: true })];
    },
  },
  // 10 · line 34: Join in! (calm wide; the sign sits in the sky above everyone)
  { ...baseA, at: LN(34).start - 0.1, cam: ft(orbit([0.0, 0.55, -1.3], 6.4, 0, 10, 38), orbit([0.0, 0.55, -1.3], 6.1, 0, 10, 38)), actors: (c) => castA(c) },
  // 11 · line 35: Toad's basket onto Ada's chair, Owl's cushion behind his back
  { ...baseA, at: LN(35).start - 0.1, cam: ft(orbit([-0.45, 0.75, -1.25], 4.6, 6, 10, 38), orbit([-0.45, 0.75, -1.25], 4.35, 6, 10, 38)), actors: (c) => castA(c) },
  // 12 · line 36: the gap widens
  { ...baseA, at: LN(36).start - 0.1, cam: ft(orbit([0.3, 0.6, -1.0], 3.2, 0, 8, 38), orbit([0.3, 0.6, -1.0], 3.0, 0, 8, 38)), actors: (c) => castA(c, { mouse: true, ada: true, toad: true, owl: true }) },
  // 13 · "giving Mouse one lovely slice of parade": Mouse's eye through the wide gap
  {
    ...baseA,
    at: T.giving - 0.1,
    cam: ft({ pos: [0.05, 0.79, -1.5], target: [0.62, 1.05, 2.2], fov: 44 }, { pos: [0.06, 0.79, -1.4], target: [0.62, 1.05, 2.2], fov: 42 }),
    actors: (c) => {
      const x = interpolateLin(c.t, T.giving - 0.1, LN(36).end + 0.8, -1.2, 3.4);
      return [...drummers(c, x, 2.0), starParade(c, x - 1.6, 2.5), ...castA(c, { toad: true, owl: true, gir: true, back: true })];
    },
  },
  // 14 · line 37: everyone behind tries to peek through the same slice
  { ...baseA, at: LN(37).start - 0.1, cam: ft(orbit([0.15, 0.85, -1.2], 4.0, 0, 6, 40), orbit([0.15, 0.85, -1.2], 3.8, 0, 6, 40)), actors: (c) => castA(c) },
  // 15 · crane up over the rooftops into the sky (the place changes in the sky, see TX)
  {
    ...baseA,
    at: LN(37).end + 0.3,
    cam: (c) => camMix(orbit([0.15, 1.0, -1.2], 4.6, 0, 8, 40), { pos: [0.6, 7.6, 7.0], target: [0.4, 15.5, -6], fov: 40 }, sm(ramp(c.t, LN(37).end + 0.3, TX1))),
    actors: (c) => castA(c),
  },
];
// crossfade window in the sky
const TX0 = LN(37).end + 1.55, TX1 = LN(37).end + 2.25;

export const lightsB = () => (
  <>
    <directionalLight position={[6, 12, 20]} intensity={2.1} color="#fff2e2" />
    <ambientLight intensity={0.75} color="#fff0e0" />
  </>
);
export const baseB = { set: (c: ShotCtx) => <Corner stoolAt={stoolB(c.t)} ribbon={ribbonOnStool(c.t)} />, sky: "dusk" as const, range: "hills" as const, fog: [40, 200] as [number, number], lights: lightsB };
export const C_WIDE_B = (k = 0): Cam => orbit([0.4, 1.0, -1.0], 7.8 - k * 0.5, 0, 18, 38);
const L_B: S2[] = [
  // 0 · down out of the dusk sky onto the corner (chapter 6 card over the wide)
  {
    ...baseB,
    at: 0,
    cam: (c) => camMix({ pos: [0.8, 7.8, 7.4], target: [0.5, 15.5, -5], fov: 40 }, C_WIDE_B(0), sm(ramp(c.t, TX0, TX1 + 1.7))),
    actors: (c, cam) => castB(c, cam),
  },
  // 1 · line 38: "A little voice beside the pavement spoke up."
  { ...baseB, at: cue("spoke up", 178) - 0.7, cam: ft(orbit([2.65, 0.45, -1.1], 3.2, -10, 8, 36), orbit([2.65, 0.45, -1.1], 2.95, -10, 8, 36)), actors: (c, cam) => castB(c, cam, ["small", "toad"]) },
  // 2 · line 39: Hedgehog: "I mostly see shoes."
  { ...baseB, at: LN(39).start - 0.15, cam: ft(orbit([2.3, 0.34, -1.15], 1.75, -12, 4, 36), orbit([2.3, 0.34, -1.15], 1.6, -12, 4, 36)), actors: (c, cam) => castB(c, cam, ["small"]) },
  // 3 · line 40: two ducklings and a frog small enough to bathe in Ada's teacup
  { ...baseB, at: LN(40).start - 0.1, cam: ft(orbit([2.85, 0.36, -1.1], 2.9, -6, 6, 36), orbit([2.85, 0.34, -1.1], 2.65, -6, 6, 36)), actors: (c, cam) => castB(c, cam, ["small"]) },
  // 4 · line 41: Ada looks at the yellow ribbon on Mouse's stool
  { ...baseB, at: LN(41).start - 0.1, cam: ft(orbit([0.2, 0.85, -1.75], 3.2, 6, 8, 36), orbit([0.2, 0.85, -1.75], 2.95, 6, 8, 36)), actors: (c, cam) => castB(c, cam, ["ada", "mouse"]) },
  // 5 · line 42: Join in! What else can a ribbon do? (wide)
  { ...baseB, at: LN(42).start - 0.1, cam: ft(orbit([0.45, 0.6, -1.05], 7.0, 0, 15, 38), orbit([0.45, 0.6, -1.05], 6.7, 0, 15, 38)), actors: (c, cam) => castB(c, cam) },
  // 6 · line 43: Ada unties the bow, Mouse keeps the daisy safe
  { ...baseB, at: LN(43).start - 0.1, cam: ft(orbit([0.2, 0.85, -1.75], 3.2, 6, 8, 36), orbit([0.2, 0.85, -1.75], 2.95, 6, 8, 36)), actors: (c, cam) => castB(c, cam, ["ada", "mouse"]) },
  // 7 · lines 44–45: the ribbon along the front, Giraffe one end, Toad the other; small ones gather
  { ...baseB, at: LN(44).start - 0.1, cam: ft(orbit([0.45, 0.7, -1.0], 6.6, 0, 17, 38), orbit([0.45, 0.7, -1.0], 6.2, 0, 17, 38)), actors: (c, cam) => castB(c, cam) },
  // 8 · line 46: the hedgehog shuffles under, the ducklings march under
  { ...baseB, at: LN(46).start - 0.1, cam: ft(orbit([0.25, 0.55, -0.95], 6.3, 0, 17, 38), orbit([0.25, 0.55, -0.95], 6.0, 0, 17, 38)), actors: (c, cam) => castB(c, cam) },
  // 9 · line 47: the frog bounces OVER; everybody laughs
  { ...baseB, at: LN(47).start - 0.1, cam: ft(orbit([0.25, 0.75, -0.95], 6.4, 0, 16, 38), orbit([0.25, 0.75, -0.95], 6.1, 0, 16, 38)), actors: (c, cam) => castB(c, cam) },
  // 10 · line 48: Mouse brings her stool forward, offers the frog the daisy
  { ...baseB, at: LN(48).start - 0.1, cam: ft(orbit([0.25, 0.55, -0.95], 6.2, 0, 17, 38), orbit([0.25, 0.55, -0.95], 5.9, 0, 17, 38)), actors: (c, cam) => castB(c, cam) },
  // 11 · chapter 7 card (high wide, end of part 2)
  { ...baseB, at: LN(48).end + 0.2, cam: (c) => C_WIDE_B(c.k * 0.6), actors: (c, cam) => castB(c, cam) },
];

function interpolateLin(t: number, t0: number, t1: number, a: number, b: number) {
  return lerp(a, b, clamp01((t - t0) / (t1 - t0)));
}
function piecewise(t: number, keys: [number, number][]) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) if (t < keys[i + 1][0]) return lerp(keys[i][1], keys[i + 1][1], (t - keys[i][0]) / (keys[i + 1][0] - keys[i][0]));
  return keys[keys.length - 1][1];
}
// shots A start at their own times; resolveShots forces the first to 0 (it covers 118.0 → line 26)
const RES_A = resolveShots(L_A.map(mk), cue);
const RES_B = resolveShots(L_B.map(mk), cue);
// L_B's first shot covers the sky crossfade and the descent; its times are absolute too
RES_B[0].start = 0;

// ---------- overlays ----------
const CARDS2: Card[] = [
  { t0: 115.0, t1: 118.3, n: 4, title: "Feet on Something Firm" },
  { t0: LN(32).end + 0.2, t1: LN(33).start - 0.45, n: 5, title: "A Slice Through the Gap" },
  { t0: TX1 + 1.0, t1: cue("spoke up", 178) - 0.8, n: 6, title: "A Ribbon Along the Front" },
  { t0: LN(48).end + 0.3, t1: LN(49).start - 0.3, n: 7, title: "Forty-Eight Busy Pink Feet" },
];
type Join = { t0: number; t1: number; title: string; hand?: boolean };
const JOINS: Join[] = [
  { t0: LN(34).start - 0.05, t1: LN(34).end + 1.2, title: "Look through your fingers!", hand: true },
  { t0: LN(42).start - 0.05, t1: LN(42).end + 1.2, title: "What else can a ribbon do?" },
];
export const JoinIn: React.FC<{ t: number }> = ({ t }) => {
  const j = JOINS.find((k) => t >= k.t0 && t < k.t1);
  if (!j) return null;
  const kin = spring({ frame: (t - j.t0) * S3_FPS, fps: S3_FPS, config: { damping: 12, stiffness: 150 } });
  const k = kin * (1 - ramp(t, j.t1 - 0.3, j.t1));
  const open = j.hand ? 0.5 + 0.5 * Math.sin(Math.max(0, t - cue("move one finger", 152)) * 5) * ramp(t, cue("move one finger", 152), cue("move one finger", 152) + 0.2) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center", transform: `translateY(${(1 - k) * -40}px) scale(${0.6 + 0.4 * k})`, opacity: k }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24, background: "#fffaf0", border: "6px solid #3a2a6a", borderRadius: 34, padding: "18px 44px 16px", boxShadow: "0 10px 0 rgba(58,42,106,.35)" }}>
        {j.hand ? (
          <svg width={110} height={150} viewBox="-70 -100 140 180">
            <PeekHand open={open} />
          </svg>
        ) : (
          <svg width={110} height={110} viewBox="-60 -60 120 120">
            <path d="M -48 10 C -20 -40 20 40 48 -10" fill="none" stroke="#c99a1e" strokeWidth={18} strokeLinecap="round" />
            <path d="M -48 10 C -20 -40 20 40 48 -10" fill="none" stroke="#f6c445" strokeWidth={12} strokeLinecap="round" />
            <text x={0} y={52} textAnchor="middle" fontFamily={KID_FONT} fontWeight={800} fontSize={40} fill="#7a3ad0">?</text>
          </svg>
        )}
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-block", background: "#7a3ad0", color: "#fff", fontFamily: KID_FONT, fontWeight: 800, fontSize: 34, padding: "2px 26px", borderRadius: 18, marginBottom: 4 }}>Join in!</div>
          <div style={{ fontFamily: KID_FONT, fontWeight: 800, fontSize: 58, color: "#3a2a6a", lineHeight: 1.05 }}>{j.title}</div>
        </div>
      </div>
    </div>
  );
};
// "wobble!" sound word (line 27), top right, away from faces
const Wobble: React.FC<{ t: number }> = ({ t }) => {
  const t0 = LN(27).start + 0.1, t1 = t0 + 1.3;
  if (t < t0 || t > t1) return null;
  const k = spring({ frame: (t - t0) * S3_FPS, fps: S3_FPS, config: { damping: 8, stiffness: 180 } }) * (1 - ramp(t, t1 - 0.25, t1));
  return (
    <div style={{ position: "absolute", left: 1180, top: 120, transform: `rotate(${-8 + Math.sin(t * 22) * 6}deg) scale(${k})`, fontFamily: KID_FONT, fontWeight: 800, fontSize: 110, color: "#fff35a", WebkitTextStroke: "10px #ff8a2e", paintOrder: "stroke fill" }}>
      wobble!
    </div>
  );
};

export const Seat3DPart2: React.FC = () => {
  const frame = useCurrentFrame();
  const t = PART2_START + frame / S3_FPS;
  const kB = ramp(t, TX0, TX1);
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe6ff" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <GlowDefs />
      </svg>
      <AbsoluteFill style={{ filter: "saturate(1.14) contrast(1.03)" }}>
        {kB < 1 && (
          <AbsoluteFill>
            <ShotFilm shots={RES_A} end={TX1 + 0.05} fps={S3_FPS} cues={cues} from={PART2_START} />
          </AbsoluteFill>
        )}
        {kB > 0 && (
          <AbsoluteFill style={{ opacity: kB }}>
            <ShotFilm shots={RES_B} end={PART2_END} fps={S3_FPS} cues={cues} from={PART2_START} />
          </AbsoluteFill>
        )}
      </AbsoluteFill>
      <ChapterCard t={t} cards={CARDS2} end={PART2_END} />
      <JoinIn t={t} />
      <Wobble t={t} />
      <Subtitle t={t} />
      <Audio src={staticFile("seat3d/film3d-mix.wav")} startFrom={Math.round(PART2_START * S3_FPS)} />
    </AbsoluteFill>
  );
};
