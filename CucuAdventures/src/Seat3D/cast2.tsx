// Story 18, 2.5D part 2: the new puppets and props (same flat paper style as cast.tsx: thin self-coloured outlines, the
// k3-paper filter, round eyes with blinks). Feet at (0, 0); `*_H` = drawing height in units for `pup()`.
// Designs + colours follow the pop-up cast sheet (popup/seat/art.js: drawHedgehog, drawDuckling, drawFrog, adaTeacup,
// paradeLantern 'combo').
import React from "react";
import { shade } from "../kit3d/toon";
import { Daisy, Mood, MOUSE_C } from "./cast";

const PAPER = "url(#k3-paper)";
const ol = (c: string) => shade(c, 0.62);
type Common = { frame: number; seed: number; mood?: Mood; talk?: number; look?: [number, number]; laugh?: boolean };

const lidOf = (frame: number, seed: number) => {
  const cyc = (frame + seed * 37) % 104;
  return cyc < 2 ? 1 : cyc < 4 ? 0.5 : 0;
};
const Eye: React.FC<{ id: string; cx: number; cy: number; r: number; look: [number, number]; lid: number; skin: string; happy?: boolean }> = ({ id, cx, cy, r, look, lid, skin, happy }) => {
  if (happy) return <path d={`M ${cx - r} ${cy + 2} Q ${cx} ${cy - r * 1.1} ${cx + r} ${cy + 2}`} fill="none" stroke="#2b211b" strokeWidth={r * 0.34} strokeLinecap="round" />;
  return (
    <g>
      <clipPath id={id}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#fffdf8" stroke={ol(skin)} strokeWidth={1.6} />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + look[0] * r * 0.38} cy={cy + r * 0.12 + look[1] * r * 0.3} r={r * 0.62} fill="#2b1d16" />
        <circle cx={cx + look[0] * r * 0.38 + r * 0.24} cy={cy - r * 0.12 + look[1] * r * 0.3} r={r * 0.22} fill="#fff" />
        <rect x={cx - r - 2} y={cy - r - 2} width={r * 2 + 4} height={(r * 2 + 4) * lid} fill={skin} />
      </g>
    </g>
  );
};
const Mouth: React.FC<{ x: number; y: number; w: number; talk: number; laugh?: boolean; mood?: Mood }> = ({ x, y, w, talk, laugh, mood }) => {
  if (talk > 0.05) return <ellipse cx={x} cy={y + 2} rx={w * 0.5} ry={2 + talk * w * 0.42} fill="#7a2630" />;
  if (laugh || mood === "excited") return <path d={`M ${x - w / 2} ${y - 2} Q ${x} ${y + w * 0.7} ${x + w / 2} ${y - 2} Z`} fill="#7a2630" stroke="#5a2a2a" strokeWidth={w * 0.1} strokeLinejoin="round" />;
  if (mood === "surprised") return <ellipse cx={x} cy={y + 2} rx={w * 0.26} ry={w * 0.3} fill="#7a2630" />;
  return <path d={`M ${x - w / 2} ${y - 2} Q ${x} ${y + w * 0.5} ${x + w / 2} ${y - 2}`} fill="none" stroke="#5a2a2a" strokeWidth={w * 0.13} strokeLinecap="round" />;
};

// ================= Hedgehog (young boy: chestnut quills, cream face, small black nose) =================
export const HEDGE_C = { quill: "#9a6038", tip: "#c98a55", face: "#f6dcb4", belly: "#fbe9cc", foot: "#6b4a2f" };
export const Hedgehog: React.FC<Common & { walk?: number }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], laugh, walk }) => {
  const lid = lidOf(frame, seed);
  const walking = walk !== undefined;
  const leg = walking ? Math.sin(walk!) * 8 : 0;
  const up = walking ? -Math.abs(Math.sin(walk!)) * 4 : 0;
  const N = 22;
  const spikes = Array.from({ length: N * 2 }, (_, i) => {
    const a = (i / (N * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 62 : 84;
    return `${(Math.cos(a) * r * 1.05).toFixed(1)},${(-92 + Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g filter={PAPER}>
      <ellipse cx={-16 + leg} cy={-6} rx={15} ry={8} fill={HEDGE_C.foot} />
      <ellipse cx={16 - leg} cy={-6} rx={15} ry={8} fill={HEDGE_C.foot} />
      <g transform={`translate(0 ${up})`}>
        <polygon points={spikes} fill={HEDGE_C.quill} stroke={ol(HEDGE_C.quill)} strokeWidth={2.5} strokeLinejoin="round" />
        <ellipse cx={0} cy={-92} rx={66} ry={64} fill={shade(HEDGE_C.quill, 1.12)} />
        {[[-40, -128], [34, -136], [-50, -80], [48, -88], [0, -150]].map(([x, y], i) => (
          <path key={i} d={`M ${x} ${y} l 6 -12`} stroke={HEDGE_C.tip} strokeWidth={3} strokeLinecap="round" />
        ))}
        <ellipse cx={0} cy={-52} rx={40} ry={42} fill={HEDGE_C.belly} stroke={ol(HEDGE_C.belly)} strokeWidth={2} />
        <path d={`M -38 -62 Q -50 ${-46 + leg * 0.4} -44 -34 M 38 -62 Q 50 ${-46 - leg * 0.4} 44 -34`} fill="none" stroke={HEDGE_C.face} strokeWidth={9} strokeLinecap="round" />
        {[-1, 1].map((s) => (
          <circle key={s} cx={s * 36} cy={-134} r={11} fill={HEDGE_C.face} stroke={ol(HEDGE_C.face)} strokeWidth={2} />
        ))}
        <ellipse cx={0} cy={-110} rx={44} ry={36} fill={HEDGE_C.face} stroke={ol(HEDGE_C.face)} strokeWidth={2} />
        <ellipse cx={-26} cy={-98} rx={7} ry={4.5} fill="#f58aa8" opacity={0.55} />
        <ellipse cx={26} cy={-98} rx={7} ry={4.5} fill="#f58aa8" opacity={0.55} />
        <Eye id={`hh-l-${seed}`} cx={-15} cy={-116} r={9} look={look} lid={lid} skin={HEDGE_C.face} happy={laugh} />
        <Eye id={`hh-r-${seed}`} cx={15} cy={-116} r={9} look={look} lid={lid} skin={HEDGE_C.face} happy={laugh} />
        <ellipse cx={0} cy={-100} rx={7} ry={5} fill="#2b1d16" />
        <Mouth x={0} y={-88} w={14} talk={talk} laugh={laugh} mood={mood} />
      </g>
    </g>
  );
};
export const HEDGE_H = 180;

// ================= Duckling (fluffy yellow, orange bill + feet; variant 1 wears a little blue cap) =================
export const DUCK_C = { fluff: "#ffd94a", bill: "#ff9a2e", cap: "#2f8fe0" };
export const Duckling: React.FC<Common & { variant?: 0 | 1; walk?: number }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], laugh, variant = 0, walk }) => {
  const C = DUCK_C.fluff, L = ol(C);
  const lid = lidOf(frame, seed);
  const walking = walk !== undefined;
  const leg = walking ? Math.sin(walk!) * 9 : 0;
  const up = walking ? -Math.abs(Math.sin(walk!)) * 7 : 0;
  return (
    <g filter={PAPER}>
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 16 + (s < 0 ? leg : -leg)} -16 l ${-12} 14 l 24 0 z`} fill={DUCK_C.bill} stroke={ol(DUCK_C.bill)} strokeWidth={2} strokeLinejoin="round" />
      ))}
      <g transform={`translate(0 ${up})`}>
        <ellipse cx={0} cy={-50} rx={40} ry={40} fill={C} stroke={L} strokeWidth={2.5} />
        <ellipse cx={0} cy={-42} rx={24} ry={24} fill={shade(C, 1.1)} />
        <path d={`M -38 -64 Q -56 ${-48 + leg * 0.5} -40 -34`} fill={shade(C, 0.92)} stroke={L} strokeWidth={2} />
        <path d={`M 38 -64 Q 56 ${-48 - leg * 0.5} 40 -34`} fill={shade(C, 0.92)} stroke={L} strokeWidth={2} />
        <circle cx={0} cy={-108} r={36} fill={C} stroke={L} strokeWidth={2.5} />
        <path d="M -4 -142 q 2 -14 10 -16 q -2 8 4 14" fill={C} stroke={L} strokeWidth={2} />
        {variant === 1 && (
          <g>
            <path d="M -30 -124 Q 0 -160 30 -124 Z" fill={DUCK_C.cap} stroke={ol(DUCK_C.cap)} strokeWidth={2} />
            <path d="M 18 -126 q 22 -2 26 6 q -14 2 -26 0 z" fill={DUCK_C.cap} stroke={ol(DUCK_C.cap)} strokeWidth={2} />
            <circle cx={0} cy={-148} r={4} fill="#ffffff" />
          </g>
        )}
        <ellipse cx={-24} cy={-98} rx={6} ry={4} fill="#f58aa8" opacity={0.55} />
        <ellipse cx={24} cy={-98} rx={6} ry={4} fill="#f58aa8" opacity={0.55} />
        <Eye id={`dk-l-${seed}`} cx={-13} cy={-114} r={8} look={look} lid={lid} skin={C} happy={laugh} />
        <Eye id={`dk-r-${seed}`} cx={13} cy={-114} r={8} look={look} lid={lid} skin={C} happy={laugh} />
        <ellipse cx={0} cy={-96} rx={17} ry={8} fill={DUCK_C.bill} stroke={ol(DUCK_C.bill)} strokeWidth={2} />
        {(talk > 0.05 || laugh) && <ellipse cx={0} cy={-90} rx={11} ry={3 + talk * 4 + (laugh ? 3 : 0)} fill="#c2521c" />}
        {mood === "surprised" && <ellipse cx={0} cy={-90} rx={6} ry={4} fill="#c2521c" />}
      </g>
    </g>
  );
};
export const DUCK_H = 160;

// ================= Tiny frog (lime green, spots, big eye bumps) — sits; bounce: crouch / air / land =================
export const FROG_C = { skin: "#86d83a", belly: "#e8f7b8", spot: "#4f9e2a" };
export type FrogMode = "sit" | "crouch" | "air" | "land";
export const Frog: React.FC<Common & { mode?: FrogMode; daisy?: boolean }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], laugh, mode = "sit", daisy }) => {
  const C = FROG_C.skin, L = ol(C);
  const lid = lidOf(frame, seed);
  const sx = mode === "crouch" ? 1.14 : mode === "air" ? 0.9 : mode === "land" ? 1.08 : 1;
  const sy = mode === "crouch" ? 0.82 : mode === "air" ? 1.14 : mode === "land" ? 0.88 : 1;
  const armsUp = mode === "air";
  return (
    <g filter={PAPER} transform={`scale(${sx} ${sy})`}>
      {/* back legs */}
      {mode === "air" ? (
        [-1, 1].map((s) => <path key={s} d={`M ${s * 20} -14 q ${s * 14} 18 ${s * 6} 30`} stroke={C} strokeWidth={11} fill="none" strokeLinecap="round" />)
      ) : (
        [-1, 1].map((s) => <ellipse key={s} cx={s * 34} cy={-12} rx={20} ry={12} fill={C} stroke={L} strokeWidth={2} />)
      )}
      <ellipse cx={0} cy={-34} rx={40} ry={32} fill={C} stroke={L} strokeWidth={2.5} />
      <ellipse cx={0} cy={-26} rx={24} ry={18} fill={FROG_C.belly} />
      {[[-26, -52, 5], [28, -46, 4], [-10, -60, 3.5]].map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={FROG_C.spot} />
      ))}
      {/* front arms */}
      {armsUp ? (
        [-1, 1].map((s) => <path key={s} d={`M ${s * 30} -40 q ${s * 14} -18 ${s * 10} -36`} stroke={C} strokeWidth={9} fill="none" strokeLinecap="round" />)
      ) : (
        [-1, 1].map((s) => <ellipse key={s} cx={s * 18} cy={-6} rx={10} ry={6} fill={C} stroke={L} strokeWidth={2} />)
      )}
      {[-1, 1].map((s) => (
        <circle key={s} cx={s * 20} cy={-68} r={16} fill={C} stroke={L} strokeWidth={2.5} />
      ))}
      <Eye id={`fr-l-${seed}`} cx={-20} cy={-69} r={11} look={look} lid={lid} skin={C} happy={laugh} />
      <Eye id={`fr-r-${seed}`} cx={20} cy={-69} r={11} look={look} lid={lid} skin={C} happy={laugh} />
      <ellipse cx={-28} cy={-42} rx={6} ry={4} fill="#f58aa8" opacity={0.6} />
      <ellipse cx={28} cy={-42} rx={6} ry={4} fill="#f58aa8" opacity={0.6} />
      <Mouth x={0} y={-44} w={22} talk={talk} laugh={laugh} mood={mood} />
      {daisy && (
        <g transform="translate(24 -8) rotate(-12)">
          <Daisy s={1.25} />
        </g>
      )}
    </g>
  );
};
export const FROG_H = 100;

// ================= Ada's teacup (big blue cup on a saucer, gold rim, a red dot like her bow) =================
// cm units, the saucer bottom at (0, 0). `inside` is drawn between the back rim and the front of the cup (the frog bathing).
export const Teacup: React.FC<{ inside?: React.ReactNode; t?: number }> = ({ inside, t = 0 }) => (
  <g filter={PAPER}>
    <ellipse cx={0} cy={-3} rx={34} ry={6} fill="#fff7e6" stroke="#d9c7a6" strokeWidth={1.2} />
    <path d="M 22 -26 q 16 -2 15 9 q -1 10 -14 9" fill="none" stroke="#2f6fb5" strokeWidth={4.5} strokeLinecap="round" />
    <ellipse cx={0} cy={-32} rx={23} ry={5} fill="#7fc9ec" stroke="#2f6fb5" strokeWidth={1.2} />
    {inside}
    <path d="M -23 -32 L 23 -32 C 23 -12 14 -6 0 -6 C -14 -6 -23 -12 -23 -32 Z" fill="#5aa9e6" stroke="#2f6fb5" strokeWidth={1.4} />
    <path d="M -23 -32 L 23 -32" stroke="#f2c94c" strokeWidth={2.2} />
    <circle cx={0} cy={-20} r={3.4} fill="#e8433a" />
    {inside && [0, 1, 2].map((k) => (
      <circle key={k} cx={-12 + k * 11} cy={-36 - ((t * 18 + k * 7) % 14)} r={1.6 + (k % 2)} fill="#ffffff" opacity={0.75} />
    ))}
  </g>
);

// ================= the flying paper bag (cm units, centre at (0,0)) =================
export const PaperBag: React.FC<{ t: number }> = ({ t }) => (
  <g filter={PAPER}>
    <path d="M -8 -10 L 8 -10 L 10 10 L -10 10 Z" fill={MOUSE_C.bag} stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={1.2} />
    <path d="M -8 -10 l 3 -3 l 3 3 l 3 -3 l 3 3 l 3 -3 l 3 3" fill="none" stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={1} />
    <circle cx={0} cy={1} r={3.2} fill="#b5652f" />
    {[0, 1].map((k) => (
      <path key={k} d={`M ${-3 + k * 6} -15 q 2 -5 0 -9`} fill="none" stroke="#fff" strokeWidth={1.2} opacity={0.5 + 0.4 * Math.sin(t * 3 + k)} strokeLinecap="round" />
    ))}
  </g>
);

// ================= the "combo" parade lantern: a yellow stripe, a green spot, a whole red wheel, a bell =================
// cm units, centre at (0,0); left to right: striped drum, spotted drum, the red wheel. Bearers carry it at x = -95 and +40.
export const COMBO = { stripe: -95, spot: 0, wheel: 112 };
export const ComboLantern: React.FC<{ t: number; bell?: number }> = ({ t, bell = 0 }) => {
  const spin = (t * 40) % 360;
  return (
    <g filter={PAPER}>
      <ellipse cx={10} cy={0} rx={210} ry={95} fill="#ffd36e" opacity={0.26} />
      <ellipse cx={10} cy={0} rx={160} ry={70} fill="#ffe7a0" opacity={0.24} />
      {/* striped drum */}
      <ellipse cx={COMBO.stripe} cy={0} rx={50} ry={46} fill="#fff4d8" stroke="#d9b45a" strokeWidth={3} />
      {[-24, 0, 24].map((x) => (
        <rect key={x} x={COMBO.stripe + x - 7} y={-44} width={14} height={88} rx={6} fill="#f6c445" />
      ))}
      <rect x={COMBO.stripe - 44} y={-8} width={88} height={16} rx={6} fill="#ffb02e" />
      {/* spotted drum */}
      <ellipse cx={COMBO.spot} cy={0} rx={52} ry={48} fill="#cfe9ff" stroke="#5f9ad0" strokeWidth={3} />
      <circle cx={COMBO.spot} cy={0} r={26} fill="#4cbf5a" stroke="#2f8f3e" strokeWidth={3} />
      <circle cx={COMBO.spot - 8} cy={-8} r={7} fill="#b8f0a0" />
      {/* the red wheel */}
      <g transform={`translate(${COMBO.wheel} 0) rotate(${spin})`}>
        <circle cx={0} cy={0} r={60} fill="#ff5c4a" stroke="#c0302a" strokeWidth={4} />
        {Array.from({ length: 8 }).map((_, i) => (
          <path key={i} d={`M 0 0 L ${Math.cos((i * Math.PI) / 4) * 54} ${Math.sin((i * Math.PI) / 4) * 54}`} stroke="#ffd868" strokeWidth={5} />
        ))}
        <circle cx={0} cy={0} r={14} fill="#f6c445" stroke="#c99a1e" strokeWidth={3} />
      </g>
      {/* little bell under the striped drum */}
      <g transform={`translate(${COMBO.stripe} 46) rotate(${Math.sin(t * 9) * 14 * (0.4 + bell)})`}>
        <path d="M 0 0 L 0 10" stroke="#8a5228" strokeWidth={2} />
        <path d="M -9 22 Q -9 9 0 9 Q 9 9 9 22 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={2} />
        <circle cx={0} cy={24} r={3} fill="#c99a1e" />
      </g>
    </g>
  );
};

// ================= a small star lantern on one pole (cm units, centre at (0,0)) =================
export const StarLantern: React.FC<{ t: number }> = ({ t }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 22 : 50;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g filter={PAPER} transform={`rotate(${Math.sin(t * 2) * 6})`}>
      <circle cx={0} cy={0} r={78} fill="#ffe08a" opacity={0.3} />
      <polygon points={pts} fill="#ffd23f" stroke="#e0a020" strokeWidth={3} strokeLinejoin="round" />
      <circle cx={0} cy={0} r={10} fill="#fff6c8" />
    </g>
  );
};

// ================= the "Join in!" hand: two fingers held apart to peek through (≈ 120 × 150 units) =================
export const PeekHand: React.FC<{ open: number }> = ({ open }) => {
  const sk = "#ffcfa8", L = ol(sk);
  const g = 8 + open * 14;
  return (
    <g>
      <path d="M -40 60 Q -46 10 -34 -6 L 34 -6 Q 46 10 40 60 Q 0 78 -40 60 Z" fill={sk} stroke={L} strokeWidth={3} />
      <rect x={-34 - g / 2} y={-86} width={24} height={88} rx={12} fill={sk} stroke={L} strokeWidth={3} transform={`rotate(${-6 - open * 6} -22 0)`} />
      <rect x={10 + g / 2} y={-90} width={24} height={92} rx={12} fill={sk} stroke={L} strokeWidth={3} transform={`rotate(${6 + open * 6} 22 0)`} />
      <path d="M 40 22 Q 66 6 62 -16" fill="none" stroke={L} strokeWidth={22} strokeLinecap="round" />
      <path d="M 40 22 Q 66 6 62 -16" fill="none" stroke={sk} strokeWidth={16} strokeLinecap="round" />
      <circle cx={0} cy={-46} r={7} fill="#7fdcff" opacity={0.9} />
    </g>
  );
};

// ================= the giant blue paper elephant lantern (part 3) =================
// cm units, centre of the body at (0,0), facing right (+x). `ears` 0 = folded flat, 1 = opened like fans (pleated).
// The bell hangs on a cord from the chin down to about 0.95 m above the street (BELL, relative to the lantern centre when
// it is carried at 2.4 m), so the smallest bearer can ring it with a stick.
export const ELE = { head: [92, -34] as [number, number], bellX: 118, bellY: 140, belly: 58 };
export const ElephantLantern: React.FC<{ t: number; ears: number; ring?: number }> = ({ t, ears, ring = 0 }) => {
  const B = "#7fb4ff", Bl = "#a9cdff", Bd = "#3f73d6", glow = 0.85 + 0.15 * Math.sin(t * 3);
  const [hx, hy] = ELE.head;
  const fan = (open: number) => {
    const n = 7, r = 30 + open * 52, a0 = -150 + open * -10, a1 = 30 + open * 40;
    return (
      <g transform={`translate(${hx - 22} ${hy - 6})`}>
        {Array.from({ length: n }).map((_, i) => {
          const a = ((a0 + ((a1 - a0) * (i + 0.5)) / n) * Math.PI) / 180, b = ((a0 + ((a1 - a0) * (i + 1.5)) / n) * Math.PI) / 180;
          return <path key={i} d={`M 0 0 L ${Math.cos(a) * r} ${Math.sin(a) * r} L ${Math.cos(b) * r} ${Math.sin(b) * r} Z`} fill={i % 2 ? B : Bl} stroke={Bd} strokeWidth={2} strokeLinejoin="round" />;
        })}
      </g>
    );
  };
  return (
    <g filter={PAPER}>
      <ellipse cx={10} cy={0} rx={190 * glow} ry={125 * glow} fill="#cfe4ff" opacity={0.28} />
      <ellipse cx={10} cy={0} rx={140} ry={92} fill="#e6f1ff" opacity={0.25} />
      {/* tail */}
      <path d="M -96 -6 q -24 6 -22 30" fill="none" stroke={Bd} strokeWidth={5} strokeLinecap="round" />
      {/* stubby paper legs */}
      {[-62, -30, 30, 58].map((x) => (
        <rect key={x} x={x - 13} y={38} width={26} height={30} rx={8} fill={x % 2 ? Bl : B} stroke={Bd} strokeWidth={2.5} />
      ))}
      {/* body with paper ribs */}
      <ellipse cx={0} cy={0} rx={100} ry={ELE.belly + 6} fill={B} stroke={Bd} strokeWidth={3} />
      {[-60, -30, 0, 30, 60].map((x) => (
        <path key={x} d={`M ${x} ${-ELE.belly - 2} Q ${x + 10} 0 ${x} ${ELE.belly + 2}`} fill="none" stroke={Bl} strokeWidth={4} />
      ))}
      <ellipse cx={-10} cy={-18} rx={56} ry={26} fill="#ffffff" opacity={0.22 * glow} />
      {/* ear behind the head, head, trunk curling up */}
      {fan(ears)}
      <circle cx={hx} cy={hy} r={44} fill={B} stroke={Bd} strokeWidth={3} />
      <path d={`M ${hx + 34} ${hy + 14} Q ${hx + 70} ${hy + 30} ${hx + 78} ${hy - 6} Q ${hx + 84} ${hy - 34} ${hx + 66} ${hy - 40}`} fill="none" stroke={Bd} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${hx + 34} ${hy + 14} Q ${hx + 70} ${hy + 30} ${hx + 78} ${hy - 6} Q ${hx + 84} ${hy - 34} ${hx + 66} ${hy - 40}`} fill="none" stroke={B} strokeWidth={16} strokeLinecap="round" />
      <circle cx={hx + 14} cy={hy - 10} r={7} fill="#ffffff" stroke={Bd} strokeWidth={1.5} />
      <circle cx={hx + 16} cy={hy - 9} r={3.6} fill="#1d2a55" />
      <path d={`M ${hx + 4} ${hy + 14} q 10 8 20 0`} fill="none" stroke={Bd} strokeWidth={2.5} strokeLinecap="round" />
      <ellipse cx={hx - 2} cy={hy + 6} rx={7} ry={4.5} fill="#ff9fd0" opacity={0.7} />
      {/* the bell on its cord under the chin */}
      <path d={`M ${hx + 22} ${hy + 40} L ${ELE.bellX} ${ELE.bellY - 12}`} stroke="#c99a1e" strokeWidth={2} />
      <g transform={`translate(${ELE.bellX} ${ELE.bellY}) rotate(${Math.sin(t * 14) * 22 * ring})`}>
        <path d="M -11 12 Q -11 -8 0 -12 Q 11 -8 11 12 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={2} />
        <circle cx={0} cy={14} r={3.5} fill="#c99a1e" />
      </g>
    </g>
  );
};

// a cinnamon star cookie (cm units, ~9 cm), a yellow lantern petal on the ground (cm), a music note (cm)
export const CinnamonStar: React.FC<{ s?: number }> = ({ s = 1 }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? 2.2 : 5;
    return `${(Math.cos(a) * r * s).toFixed(2)},${(Math.sin(a) * r * s).toFixed(2)}`;
  }).join(" ");
  return (
    <g filter={PAPER}>
      <polygon points={pts} fill="#c9864a" stroke="#8a5228" strokeWidth={0.7 * s} strokeLinejoin="round" />
      <circle cx={0} cy={0} r={1.3 * s} fill="#fff4e4" opacity={0.9} />
    </g>
  );
};
export const Petal: React.FC<{ t: number; shine: number }> = ({ t, shine }) => (
  <g>
    <ellipse cx={0} cy={0} rx={22 + shine * 14} ry={8 + shine * 5} fill="#fff3a0" opacity={0.35 * shine} />
    <path d="M -9 0 Q -2 -9 10 -3 Q 2 5 -9 0 Z" fill="#ffd23f" stroke="#e0a020" strokeWidth={0.9} />
    {[0, 1, 2, 3].map((k) => {
      const a = (k / 4) * Math.PI * 2 + t * 1.5;
      return <path key={k} d={`M ${Math.cos(a) * 12} ${Math.sin(a) * 6 - 4} l 0 -3 M ${Math.cos(a) * 12 - 1.5} ${Math.sin(a) * 6 - 5.5} l 3 0`} stroke="#fff6c8" strokeWidth={0.9 * shine} opacity={shine} />;
    })}
  </g>
);
export const Note: React.FC<{ c: string }> = ({ c }) => (
  <g>
    <ellipse cx={0} cy={0} rx={5} ry={3.6} fill={c} transform="rotate(-20)" />
    <path d="M 4.5 -1 L 4.5 -18 Q 9 -15 11 -10" fill="none" stroke={c} strokeWidth={1.8} strokeLinecap="round" />
  </g>
);
