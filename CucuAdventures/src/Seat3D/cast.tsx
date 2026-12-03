// Story 18 in the 2.5D kit3d style (QuillAndKingdom Mongol way): flat paper cut-out animal puppets that stand in a
// low-poly three.js street. Same characters and colours as the pop-up film's cast sheet (popup/seat/art.js), redrawn as
// kit3d puppets: big round eyes with blinks, lip-sync, moods, simple poses. Feet at (0, 0); `H` = drawing height in units.
// Back views (Toad, Owl, Giraffe) are for the shots from Mouse's stool.
import React from "react";
import { Actor } from "../kit3d/stage";
import { shade } from "../kit3d/toon";

export type Mood = "happy" | "neutral" | "sad" | "surprised" | "puzzled" | "excited";
type Common = { frame: number; seed: number; mood?: Mood; talk?: number; look?: [number, number]; blink?: number };

const PAPER = "url(#k3-paper)";
const ol = (c: string) => shade(c, 0.62); // thin self-coloured outline (Cucu rule)

const lidOf = (frame: number, seed: number, mood: Mood | undefined, blink = 0) => {
  const cyc = (frame + seed * 37) % 104;
  const auto = cyc < 2 ? 1 : cyc < 4 ? 0.5 : 0;
  return Math.max(blink, auto, mood === "sad" ? 0.22 : 0, mood === "puzzled" ? 0.12 : 0);
};

const Eye: React.FC<{ id: string; cx: number; cy: number; rx: number; ry: number; look: [number, number]; lid: number; skin: string; happy?: boolean }> = ({ id, cx, cy, rx, ry, look, lid, skin, happy }) => {
  if (happy) return <path d={`M ${cx - rx} ${cy + 2} Q ${cx} ${cy - ry * 1.1} ${cx + rx} ${cy + 2}`} fill="none" stroke="#2b211b" strokeWidth={rx * 0.32} strokeLinecap="round" />;
  return (
    <g>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} />
      </clipPath>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fffdf8" stroke={ol(skin)} strokeWidth={2} />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + look[0] * rx * 0.38} cy={cy + ry * 0.12 + look[1] * ry * 0.3} r={rx * 0.6} fill="#2b1d16" />
        <circle cx={cx + look[0] * rx * 0.38 + rx * 0.22} cy={cy - ry * 0.12 + look[1] * ry * 0.3} r={rx * 0.22} fill="#fff" />
        <rect x={cx - rx - 2} y={cy - ry - 2} width={rx * 2 + 4} height={(ry * 2 + 4) * lid} fill={skin} />
      </g>
    </g>
  );
};

const mouthPath = (x: number, y: number, w: number, mood: Mood | undefined, talk: number) => {
  if (talk > 0.05)
    return (
      <g>
        <ellipse cx={x} cy={y + 2} rx={w * 0.55} ry={2 + talk * w * 0.45} fill="#7a2630" />
        <ellipse cx={x} cy={y + 2 + talk * w * 0.25} rx={w * 0.3} ry={1 + talk * w * 0.16} fill="#e86a7a" />
      </g>
    );
  if (mood === "surprised") return <ellipse cx={x} cy={y + 2} rx={w * 0.28} ry={w * 0.32} fill="#7a2630" />;
  if (mood === "sad") return <path d={`M ${x - w / 2} ${y + 6} Q ${x} ${y - 6} ${x + w / 2} ${y + 6}`} fill="none" stroke="#5a2a2a" strokeWidth={w * 0.13} strokeLinecap="round" />;
  if (mood === "puzzled" || mood === "neutral") return <path d={`M ${x - w * 0.4} ${y + 2} Q ${x} ${y + 5} ${x + w * 0.4} ${y}`} fill="none" stroke="#5a2a2a" strokeWidth={w * 0.12} strokeLinecap="round" />;
  return <path d={`M ${x - w / 2} ${y - 2} Q ${x} ${y + w * 0.55} ${x + w / 2} ${y - 2}`} fill={mood === "excited" ? "#7a2630" : "none"} stroke="#5a2a2a" strokeWidth={w * 0.12} strokeLinecap="round" />;
};

const Brows: React.FC<{ x: number; y: number; gap: number; w: number; mood?: Mood; c: string }> = ({ x, y, gap, w, mood, c }) => {
  const tilt = mood === "sad" ? -7 : mood === "puzzled" ? 0 : mood === "surprised" || mood === "excited" ? 0 : 0;
  const lift = mood === "surprised" || mood === "excited" ? -9 : 0;
  return (
    <g stroke={c} strokeWidth={w * 0.16} strokeLinecap="round" fill="none">
      <path d={`M ${x - gap - w / 2} ${y + lift - tilt * 0.6} Q ${x - gap} ${y + lift - 5} ${x - gap + w / 2} ${y + lift + tilt}`} />
      <path d={`M ${x + gap - w / 2} ${y + lift + tilt + (mood === "puzzled" ? -8 : 0)} Q ${x + gap} ${y + lift - 5 + (mood === "puzzled" ? -8 : 0)} ${x + gap + w / 2} ${y + lift - tilt * 0.6 + (mood === "puzzled" ? -8 : 0)}`} />
    </g>
  );
};

// ================= Ada, the baby elephant (periwinkle, pink ears, red bow) =================
export const ADA_C = { body: "#8e9cf2", ear: "#f6a2c6", bow: "#e8433a", toe: "#fff4e4" };
export type AdaPose = {
  sit?: boolean; low?: number; trunk?: "down" | "up" | "wave" | "lift"; flap?: number; tilt?: number;
  // part 2 (all optional; absent = the part 1 drawing): lying on her tummy (headUp 0..1 lifts the head), the stool carried
  // at the trunk tip (tip in drawing units; the stool hangs under it), a coiled yellow ribbon in the trunk, laughing
  lie?: boolean; headUp?: number; carry?: { x: number; y: number; ribbon?: boolean; daisy?: boolean; behind?: boolean }; holdRibbon?: boolean; laugh?: boolean;
};
// The tiny stool as a flat drawing (for the moments it is carried by Ada or Mouse); `u` = drawing units per metre.
// Seat centre top at (0, 0), legs hanging down; upside = carried upside down on a head.
export const StoolDrawing: React.FC<{ u: number; ribbon?: boolean; daisy?: boolean; upside?: boolean }> = ({ u, ribbon, daisy, upside }) => {
  const w = 0.2 * u, h = 0.35 * u, th = 0.05 * u, f = upside ? -1 : 1;
  return (
    <g>
      {[-0.62, 0, 0.62].map((k) => (
        <path key={k} d={`M ${k * w * 0.7} ${f * th} L ${k * w * 0.95} ${f * h}`} stroke="#7a5230" strokeWidth={0.05 * u} strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={f * th * 0.5} rx={w} ry={th * 1.1} fill="#b07f4a" stroke="#7a5230" strokeWidth={0.012 * u} />
      {ribbon && <rect x={-w * 1.02} y={f > 0 ? th * 0.7 : -th * 1.4} width={w * 2.04} height={th * 0.7} rx={th * 0.3} fill="#f6c445" stroke="#c99a1e" strokeWidth={0.008 * u} />}
      {ribbon && (
        <g transform={`translate(0 ${f * th}) scale(${u / 330})`}>
          <path d="M 0 0 L -16 -9 L -15 9 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={1.4} />
          <path d="M 0 0 L 16 -9 L 15 9 Z" fill="#f6c445" stroke="#c99a1e" strokeWidth={1.4} />
          <circle cx={0} cy={0} r={4} fill="#e0aa25" />
          {daisy && (
            <g transform="translate(5 -10)">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
                <ellipse key={k} cx={0} cy={-6} rx={2.6} ry={6} fill="#ffffff" stroke="#e8dccb" strokeWidth={0.6} transform={`rotate(${k * 45})`} />
              ))}
              <circle cx={0} cy={0} r={3} fill="#f6c445" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
// A white daisy on a short stem (drawing units: stem 34 long, flower at the top, base at (0,0))
export const Daisy: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 Q 4 -16 0 -32" stroke="#4cbf5a" strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M 1 -14 q 8 -6 12 -2 q -6 6 -12 2" fill="#4cbf5a" />
    <g transform="translate(0 -36)">
      {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => (
        <ellipse key={k} cx={0} cy={-8} rx={3.6} ry={8} fill="#ffffff" stroke="#e8dccb" strokeWidth={0.8} transform={`rotate(${k * 45})`} />
      ))}
      <circle cx={0} cy={0} r={4.4} fill="#f6c445" stroke="#e0aa25" strokeWidth={1} />
    </g>
  </g>
);
export const Ada: React.FC<Common & AdaPose> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], blink, sit, low = 0, trunk = "down", flap = 0, tilt = 0, lie, headUp = 0, carry, holdRibbon, laugh }) => {
  const C = ADA_C.body, L = ol(C), t = frame / 30;
  const lid = lidOf(frame, seed, mood, blink);
  if (lie) return <AdaLying frame={frame} seed={seed} mood={mood} talk={talk} look={look} lid={lid} headUp={headUp} laugh={laugh} />;
  const bob = Math.sin((frame + seed * 9) / 24) * 2;
  const earK = 1 + flap * 0.28 * Math.sin(t * 22);
  const hy = -205 + low * 105 + bob; // head centre
  const tw = trunk === "wave" ? Math.sin(t * 6) * 22 : 0;
  const tr =
    trunk === "up"
      ? `M -6 ${hy + 30} C -10 ${hy + 70} 30 ${hy + 62} 40 ${hy + 20} C 46 ${hy - 6} 62 ${hy - 20} 70 ${hy - 40 + tw}`
      : trunk === "lift"
        ? `M -6 ${hy + 30} C -8 ${hy + 80} 30 ${hy + 96} 56 ${hy + 70 + tw}`
        : trunk === "wave"
          ? `M -6 ${hy + 30} C -10 ${hy + 70} 34 ${hy + 64} 52 ${hy + 34} C 62 ${hy + 16} 74 ${hy + tw} 80 ${hy - 20 + tw}`
          : `M -4 ${hy + 30} C -6 ${hy + 80} -4 ${hy + 112} 18 ${hy + 118} C 30 ${hy + 120} 34 ${hy + 108} 26 ${hy + 102}`;
  return (
    <g filter={PAPER} transform={`rotate(${tilt} 0 -120)`}>
      {/* tail */}
      <path d="M 66 -70 Q 96 -60 92 -30" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
      {carry?.behind && (
        <g transform={`translate(${carry.x} ${carry.y + 12})`}>
          <StoolDrawing u={200} ribbon={carry.ribbon} daisy={carry.daisy} />
        </g>
      )}
      {/* body */}
      <ellipse cx={0} cy={-88 + low * 30} rx={78} ry={78 - low * 22} fill={C} stroke={L} strokeWidth={3} />
      <ellipse cx={0} cy={-74 + low * 26} rx={46} ry={44 - low * 14} fill={shade(C, 1.08)} />
      {/* legs: standing = two front legs; sitting = soles towards us */}
      {sit ? (
        [-40, 40].map((x) => (
          <g key={x}>
            <rect x={x - 26} y={-44} width={52} height={44} rx={20} fill={C} stroke={L} strokeWidth={3} />
            <ellipse cx={x} cy={-12} rx={20} ry={16} fill={ADA_C.ear} stroke={L} strokeWidth={2} />
            {[-11, 0, 11].map((k) => (
              <circle key={k} cx={x + k} cy={-31} r={5} fill={ADA_C.toe} />
            ))}
          </g>
        ))
      ) : (
        [-36, 36].map((x) => (
          <g key={x}>
            <rect x={x - 22} y={-60} width={44} height={60} rx={14} fill={C} stroke={L} strokeWidth={3} />
            {[-10, 0, 10].map((k) => (
              <ellipse key={k} cx={x + k} cy={-6} rx={5.5} ry={4} fill={ADA_C.toe} />
            ))}
          </g>
        ))
      )}
      {/* ears */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 62} ${hy}) scale(${earK} 1) translate(${-s * 62} ${-hy})`}>
          <ellipse cx={s * 104} cy={hy + 4} rx={62} ry={74} fill={C} stroke={L} strokeWidth={3} />
          <ellipse cx={s * 108} cy={hy + 6} rx={42} ry={54} fill={ADA_C.ear} />
        </g>
      ))}
      {/* head */}
      <ellipse cx={0} cy={hy} rx={82} ry={80} fill={C} stroke={L} strokeWidth={3} />
      <ellipse cx={-44} cy={hy + 28} rx={14} ry={9} fill="#f58aa8" opacity={0.55} />
      <ellipse cx={44} cy={hy + 28} rx={14} ry={9} fill="#f58aa8" opacity={0.55} />
      <Eye id={`ada-l-${seed}`} cx={-30} cy={hy - 8} rx={15} ry={18} look={look} lid={lid} skin={C} happy={laugh || (mood === "happy" && talk === 0 && lid > 0.9)} />
      <Eye id={`ada-r-${seed}`} cx={30} cy={hy - 8} rx={15} ry={18} look={look} lid={lid} skin={C} happy={laugh || (mood === "happy" && talk === 0 && lid > 0.9)} />
      <Brows x={0} y={hy - 36} gap={30} w={22} mood={mood} c={shade(C, 0.5)} />
      {mouthPath(-34, hy + 44, 22, laugh ? "excited" : mood, talk)}
      {/* trunk (carrying: from the mouth to the given tip; holdRibbon: lifted with a coil of ribbon) */}
      {(() => {
        const d = carry
          ? `M -6 ${hy + 30} C -8 ${hy + 90} ${carry.x * 0.5} ${Math.min(hy + 60, carry.y) - 40} ${carry.x} ${carry.y}`
          : holdRibbon
            ? `M -6 ${hy + 30} C -8 ${hy + 80} 30 ${hy + 96} 56 ${hy + 70}`
            : tr;
        return (
          <g>
            <path d={d} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" />
            <path d={d} fill="none" stroke={C} strokeWidth={28} strokeLinecap="round" />
            {carry && !carry.behind && (
              <g transform={`translate(${carry.x} ${carry.y + 12})`}>
                <StoolDrawing u={200} ribbon={carry.ribbon} daisy={carry.daisy} />
              </g>
            )}
            {holdRibbon && (
              <g transform={`translate(56 ${hy + 70})`}>
                <path d="M 0 0 C 30 10 -20 30 14 46 C 40 58 -10 70 20 86" fill="none" stroke="#c99a1e" strokeWidth={13} strokeLinecap="round" />
                <path d="M 0 0 C 30 10 -20 30 14 46 C 40 58 -10 70 20 86" fill="none" stroke="#f6c445" strokeWidth={9} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })()}
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M -14 ${hy + 46 + k * 16} q 10 4 20 0`} stroke={shade(C, 0.8)} strokeWidth={3} fill="none" />
      ))}
      {/* red bow */}
      <g transform={`translate(44 ${hy - 72}) rotate(-14)`}>
        <path d="M 0 0 L -34 -20 L -30 20 Z" fill={ADA_C.bow} stroke={ol(ADA_C.bow)} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M 0 0 L 34 -20 L 30 20 Z" fill={ADA_C.bow} stroke={ol(ADA_C.bow)} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={10} fill={shade(ADA_C.bow, 0.85)} />
      </g>
    </g>
  );
};
export const ADA_H = 300;

// Ada lying on her tummy, chin on the ground, ears spread, trunk curled on the ground in front (front view). ~170 units tall.
const AdaLying: React.FC<{ frame: number; seed: number; mood: Mood; talk: number; look: [number, number]; lid: number; headUp: number; laugh?: boolean }> = ({ frame, seed, mood, talk, look, lid, headUp, laugh }) => {
  const C = ADA_C.body, L = ol(C);
  const breath = Math.sin((frame + seed * 9) / 26) * 2;
  const hy = -84 - headUp * 46 + breath * 0.5;
  const tr = `M -4 ${hy + 34} C -6 ${hy + 64} -4 -16 20 -12 C 34 -10 36 -22 28 -28`;
  return (
    <g filter={PAPER}>
      <path d="M 96 -96 Q 126 -94 130 -66" fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" />
      {/* back hump behind the head */}
      <ellipse cx={0} cy={-92 + breath} rx={116} ry={62} fill={C} stroke={L} strokeWidth={3} />
      {/* front paws on the ground */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <ellipse cx={s * 86} cy={-20} rx={36} ry={21} fill={C} stroke={L} strokeWidth={3} />
          {[-12, 0, 12].map((k) => (
            <ellipse key={k} cx={s * 86 + k} cy={-8} rx={5.5} ry={4} fill={ADA_C.toe} />
          ))}
        </g>
      ))}
      {/* ears spread out flat */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`rotate(${s * 18} ${s * 70} ${hy})`}>
          <ellipse cx={s * 118} cy={hy + 8} rx={66} ry={62} fill={C} stroke={L} strokeWidth={3} />
          <ellipse cx={s * 122} cy={hy + 10} rx={45} ry={44} fill={ADA_C.ear} />
        </g>
      ))}
      <ellipse cx={0} cy={hy} rx={82} ry={78} fill={C} stroke={L} strokeWidth={3} />
      <ellipse cx={-44} cy={hy + 28} rx={14} ry={9} fill="#f58aa8" opacity={0.55} />
      <ellipse cx={44} cy={hy + 28} rx={14} ry={9} fill="#f58aa8" opacity={0.55} />
      <Eye id={`adl-l-${seed}`} cx={-30} cy={hy - 8} rx={15} ry={18} look={look} lid={lid} skin={C} happy={laugh} />
      <Eye id={`adl-r-${seed}`} cx={30} cy={hy - 8} rx={15} ry={18} look={look} lid={lid} skin={C} happy={laugh} />
      <Brows x={0} y={hy - 36} gap={30} w={22} mood={mood} c={shade(C, 0.5)} />
      {mouthPath(-34, hy + 44, 22, laugh ? "excited" : mood, talk)}
      <path d={tr} fill="none" stroke={L} strokeWidth={34} strokeLinecap="round" />
      <path d={tr} fill="none" stroke={C} strokeWidth={28} strokeLinecap="round" />
      {[0, 1, 2].map((k) => (
        <path key={k} d={`M -14 ${hy + 46 + k * 14} q 10 4 20 0`} stroke={shade(C, 0.8)} strokeWidth={3} fill="none" />
      ))}
      <g transform={`translate(44 ${hy - 70}) rotate(-14)`}>
        <path d="M 0 0 L -34 -20 L -30 20 Z" fill={ADA_C.bow} stroke={ol(ADA_C.bow)} strokeWidth={2.5} strokeLinejoin="round" />
        <path d="M 0 0 L 34 -20 L 30 20 Z" fill={ADA_C.bow} stroke={ol(ADA_C.bow)} strokeWidth={2.5} strokeLinejoin="round" />
        <circle cx={0} cy={0} r={10} fill={shade(ADA_C.bow, 0.85)} />
      </g>
    </g>
  );
};

// ================= Mouse (light brown, pink ears, white apron with a red-trimmed pocket) =================
export const MOUSE_C = { fur: "#c98a5e", ear: "#f6a6b8", apron: "#fffaf0", trim: "#e2463c", bag: "#d9b27a" };
export type MousePose = {
  tiptoe?: number; bag?: boolean; sit?: boolean; walk?: number; pant?: boolean; arms?: "down" | "up" | "bag" | "daisy" | "offer" | "carry";
  // part 2 (optional): lean of the whole puppet in degrees (wobbling stool), laughing
  tilt?: number; laugh?: boolean;
};
export const Mouse: React.FC<Common & MousePose> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], blink, tiptoe = 0, bag, sit, walk, pant, arms, tilt, laugh }) => {
  const C = MOUSE_C.fur, L = ol(C), t = frame / 30;
  const lid = lidOf(frame, seed, mood, blink);
  const walking = walk !== undefined;
  const ph = walk ?? 0;
  const up = -tiptoe * 14 - (walking ? Math.abs(Math.sin(ph)) * 6 : 0) + (pant ? Math.sin(t * 14) * 2 : 0);
  const leg = walking ? Math.sin(ph) * 10 : 0;
  const armMode = arms ?? (bag ? "bag" : "down");
  return (
    <g filter={PAPER} transform={tilt ? `rotate(${tilt} 0 -10)` : undefined}>
      {/* tail */}
      <path d="M 26 -26 Q 64 -20 58 -52 Q 52 -72 70 -78" fill="none" stroke={ol(MOUSE_C.ear)} strokeWidth={5} strokeLinecap="round" />
      {/* feet */}
      {sit ? (
        <g>
          <ellipse cx={-16} cy={-8} rx={15} ry={9} fill={MOUSE_C.ear} stroke={L} strokeWidth={2} />
          <ellipse cx={16} cy={-8} rx={15} ry={9} fill={MOUSE_C.ear} stroke={L} strokeWidth={2} />
        </g>
      ) : (
        <g>
          <ellipse cx={-14 + leg} cy={-4 + up * 0.2} rx={13} ry={tiptoe ? 5 : 7} fill={MOUSE_C.ear} stroke={L} strokeWidth={2} />
          <ellipse cx={14 - leg} cy={-4 + up * 0.2} rx={13} ry={tiptoe ? 5 : 7} fill={MOUSE_C.ear} stroke={L} strokeWidth={2} />
          <rect x={-20 + leg} y={-22 + up} width={11} height={18 - up} rx={5} fill={C} />
          <rect x={9 - leg} y={-22 + up} width={11} height={18 - up} rx={5} fill={C} />
        </g>
      )}
      <g transform={`translate(0 ${up})`}>
        {/* body + apron */}
        <ellipse cx={0} cy={-52} rx={33} ry={36} fill={C} stroke={L} strokeWidth={2.5} />
        <path d="M -24 -72 L 24 -72 L 28 -24 Q 0 -16 -28 -24 Z" fill={MOUSE_C.apron} stroke={shade(MOUSE_C.apron, 0.78)} strokeWidth={2} />
        <rect x={-12} y={-50} width={24} height={16} rx={4} fill={MOUSE_C.apron} stroke={MOUSE_C.trim} strokeWidth={3} />
        {/* arms */}
        {armMode === "up" ? (
          <g stroke={C} strokeWidth={10} strokeLinecap="round">
            <path d="M -26 -66 Q -44 -86 -40 -108" fill="none" />
            <path d="M 26 -66 Q 44 -86 40 -108" fill="none" />
          </g>
        ) : armMode === "daisy" ? (
          <g>
            <g stroke={C} strokeWidth={10} strokeLinecap="round" fill="none">
              <path d="M -28 -66 Q -40 -50 -34 -36" />
              <path d="M 26 -66 Q 50 -74 52 -86" />
            </g>
            <g transform="translate(54 -84) rotate(24)">
              <Daisy s={1} />
            </g>
          </g>
        ) : armMode === "offer" ? (
          <g>
            <g stroke={C} strokeWidth={10} strokeLinecap="round" fill="none">
              <path d="M -28 -66 Q -40 -50 -34 -36" />
              <path d="M 26 -66 Q 50 -74 66 -70" />
            </g>
            <g transform="translate(66 -68) rotate(28)">
              <Daisy s={1} />
            </g>
          </g>
        ) : armMode === "carry" ? (
          <g>
            <g stroke={C} strokeWidth={10} strokeLinecap="round" fill="none">
              <path d="M -26 -66 Q -46 -100 -36 -150" />
              <path d="M 26 -66 Q 46 -100 36 -150" />
            </g>
            <g transform="translate(0 -160)">
              <StoolDrawing u={290} upside />
            </g>
          </g>
        ) : armMode === "bag" ? (
          <g>
            <g stroke={C} strokeWidth={10} strokeLinecap="round">
              <path d="M -26 -66 Q -30 -50 -14 -44" fill="none" />
              <path d="M 26 -66 Q 30 -50 14 -44" fill="none" />
            </g>
            <path d="M -18 -66 L 18 -66 L 22 -20 L -22 -20 Z" fill={MOUSE_C.bag} stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2.5} />
            <path d="M -18 -66 l 6 -6 l 6 6 l 6 -6 l 6 6 l 6 -6 l 6 6" fill="none" stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2} />
            <circle cx={0} cy={-42} r={7} fill="#b5652f" />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M ${-8 + k * 8} -76 q 4 -10 0 -18`} fill="none" stroke="#fff" strokeWidth={2.5} opacity={0.5 + 0.4 * Math.sin(t * 3 + k)} strokeLinecap="round" />
            ))}
          </g>
        ) : (
          <g stroke={C} strokeWidth={10} strokeLinecap="round">
            <path d={`M -28 -66 Q -40 ${-50 + (walking ? Math.sin(ph) * 6 : 0)} -34 -36`} fill="none" />
            <path d={`M 28 -66 Q 40 ${-50 - (walking ? Math.sin(ph) * 6 : 0)} 34 -36`} fill="none" />
          </g>
        )}
        {/* head */}
        {[-1, 1].map((s) => (
          <g key={s}>
            <circle cx={s * 34} cy={-140} r={23} fill={C} stroke={L} strokeWidth={2.5} />
            <circle cx={s * 35} cy={-139} r={14} fill={MOUSE_C.ear} />
          </g>
        ))}
        <ellipse cx={0} cy={-110} rx={42} ry={38} fill={C} stroke={L} strokeWidth={2.5} />
        <ellipse cx={0} cy={-96} rx={22} ry={15} fill={shade(C, 1.22)} />
        <ellipse cx={-24} cy={-98} rx={8} ry={5} fill="#f58aa8" opacity={0.55} />
        <ellipse cx={24} cy={-98} rx={8} ry={5} fill="#f58aa8" opacity={0.55} />
        <Eye id={`mo-l-${seed}`} cx={-15} cy={-116} rx={8.5} ry={10} look={look} lid={lid} skin={C} happy={laugh} />
        <Eye id={`mo-r-${seed}`} cx={15} cy={-116} rx={8.5} ry={10} look={look} lid={lid} skin={C} happy={laugh} />
        <Brows x={0} y={-132} gap={15} w={12} mood={mood} c={shade(C, 0.5)} />
        <ellipse cx={0} cy={-102} rx={6} ry={4.5} fill="#e86a8a" />
        <g stroke={shade(C, 0.55)} strokeWidth={1.6}>
          <path d="M -10 -100 l -22 -4 M -10 -97 l -22 3 M 10 -100 l 22 -4 M 10 -97 l 22 3" />
        </g>
        {mouthPath(0, -90, 12, laugh ? "excited" : mood, talk)}
        {pant && <circle cx={22} cy={-150} r={3} fill="#9fd6f4" opacity={0.6 + 0.3 * Math.sin(t * 9)} />}
      </g>
    </g>
  );
};
export const MOUSE_H = 165;

// ================= Giraffe (yellow, brown spots, chunky bottom) =================
export const GIR_C = { fur: "#f6c445", spot: "#c9772f", belly: "#fff3d6", hoof: "#7a4a2a" };
// part 2 options: `bend` = the neck swung sideways by this many degrees with the head kept upright (no idle sway, so the
// mouth sits exactly at girMouth(bend)); `ribbon` = a ribbon end held in the mouth; `laugh`.
export const girMouth = (bend: number): [number, number] => {
  const a = (bend * Math.PI) / 180;
  return [240 * Math.sin(a), -224 - 240 * Math.cos(a)];
};
export const Giraffe: React.FC<Common & { back?: boolean; lookBack?: number; lean?: number; bend?: number; ribbon?: boolean; laugh?: boolean }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], blink, back, lookBack = 0, lean = 0, bend, ribbon, laugh }) => {
  const C = GIR_C.fur, L = ol(C);
  const lid = lidOf(frame, seed, mood, blink);
  const sway = bend !== undefined ? bend + lean : Math.sin((frame + seed * 7) / 30) * 2 + lean;
  const spots: [number, number, number][] = [[-40, -230, 14], [30, -250, 12], [-10, -190, 10], [44, -205, 9], [-48, -270, 9], [8, -300, 10], [-6, -360, 9], [10, -420, 8]];
  return (
    <g filter={PAPER}>
      {/* legs */}
      {[-46, -16, 16, 46].map((x, i) => (
        <g key={x}>
          <rect x={x - 11} y={-150} width={22} height={150} rx={9} fill={i % 3 ? C : shade(C, 0.92)} stroke={L} strokeWidth={2.5} />
          <rect x={x - 12} y={-16} width={24} height={16} rx={4} fill={GIR_C.hoof} />
        </g>
      ))}
      {/* body */}
      <ellipse cx={0} cy={-210} rx={88} ry={74} fill={C} stroke={L} strokeWidth={3} />
      {!back && <ellipse cx={0} cy={-200} rx={52} ry={50} fill={GIR_C.belly} />}
      {back && (
        <g>
          {/* back view: no centre line (user 2026-12-03: it read as a bottom crack); a short tail off to one side */}
          <path d="M 26 -176 Q 36 -156 34 -136" fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" />
          <path d="M 29 -140 l 5 15 l 7 -14 z" fill={GIR_C.hoof} />
        </g>
      )}
      {spots.slice(0, 5).map(([x, y, r], i) => (
        <path key={i} d={`M ${x - r} ${y} l ${r * 0.6} ${-r} l ${r * 0.9} ${r * 0.2} l ${r * 0.5} ${r} l ${-r * 0.7} ${r * 0.8} l ${-r * 1.1} ${-r * 0.2} Z`} fill={GIR_C.spot} opacity={back || Math.abs(x) > 30 ? 1 : 0} />
      ))}
      {/* neck */}
      <g transform={`rotate(${sway} 0 -260)`}>
        <rect x={-24} y={-470} width={48} height={220} rx={20} fill={C} stroke={L} strokeWidth={3} />
        {spots.slice(5).map(([x, y, r], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={GIR_C.spot} />
        ))}
        {/* head */}
        <g transform={`translate(0 -500) rotate(${lookBack * 28 - (bend ?? 0)})`}>
          {[-1, 1].map((s) => (
            <g key={s}>
              <path d={`M ${s * 20} -40 L ${s * 26} -84`} stroke={GIR_C.hoof} strokeWidth={8} strokeLinecap="round" />
              <circle cx={s * 26} cy={-88} r={9} fill={GIR_C.hoof} />
              <ellipse cx={s * 64} cy={-18} rx={26} ry={12} fill={C} stroke={L} strokeWidth={2.5} transform={`rotate(${s * 20} ${s * 64} -18)`} />
            </g>
          ))}
          <ellipse cx={0} cy={0} rx={56} ry={54} fill={C} stroke={L} strokeWidth={3} />
          {!back ? (
            <g>
              <ellipse cx={0} cy={26} rx={40} ry={28} fill={GIR_C.belly} />
              <circle cx={-12} cy={18} r={3.5} fill={shade(C, 0.5)} />
              <circle cx={12} cy={18} r={3.5} fill={shade(C, 0.5)} />
              <Eye id={`gi-l-${seed}`} cx={-22} cy={-12} rx={12} ry={14} look={look} lid={lid} skin={C} happy={laugh} />
              <Eye id={`gi-r-${seed}`} cx={22} cy={-12} rx={12} ry={14} look={look} lid={lid} skin={C} happy={laugh} />
              <Brows x={0} y={-34} gap={22} w={16} mood={mood} c={shade(C, 0.5)} />
              <ellipse cx={-38} cy={10} rx={9} ry={6} fill="#f58aa8" opacity={0.5} />
              <ellipse cx={38} cy={10} rx={9} ry={6} fill="#f58aa8" opacity={0.5} />
              {mouthPath(0, 36, 22, laugh ? "excited" : mood, talk)}
              {ribbon && (
                <g>
                  <path d="M -8 34 q 10 8 22 2" stroke="#c99a1e" strokeWidth={11} fill="none" strokeLinecap="round" />
                  <path d="M -8 34 q 10 8 22 2" stroke="#f6c445" strokeWidth={7} fill="none" strokeLinecap="round" />
                </g>
              )}
            </g>
          ) : (
            <circle cx={0} cy={-6} r={12} fill={GIR_C.spot} />
          )}
        </g>
      </g>
    </g>
  );
};
export const GIR_H = 600;

// ================= Toad (green, teal coat with a brown button, picnic basket) =================
export const TOAD_C = { skin: "#6cc04a", belly: "#d8f0a0", coat: "#2fa3a0", button: "#8a5228", basket: "#c98a3e" };
// part 2 options: `stand` (no folding seat, on his own feet), `arms` when he has no basket: resting hands, reaching up to
// catch, holding Mouse's paper bag, or one paw raised holding the ribbon end at TOAD_PAW; `laugh`.
export const TOAD_PAW: [number, number] = [-66, -150];
export const Toad: React.FC<Common & { back?: boolean; basket?: boolean; stand?: boolean; arms?: "rest" | "catch" | "bag" | "ribbon" | "bun"; laugh?: boolean; bagOnBasket?: boolean }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], blink, back, basket = true, stand, arms, laugh, bagOnBasket }) => {
  const C = TOAD_C.skin, L = ol(C);
  const lid = lidOf(frame, seed, mood, blink);
  const br = Math.sin((frame + seed * 5) / 20) * 1.5;
  return (
    <g filter={PAPER}>
      {/* folding seat (or his own legs when standing) */}
      {!stand && <path d="M -40 0 L 30 -46 M 40 0 L -30 -46" stroke="#e0a43a" strokeWidth={6} strokeLinecap="round" />}
      {!stand && <rect x={-42} y={-52} width={84} height={10} rx={4} fill="#2fb0c8" />}
      {stand &&
        [-1, 1].map((s) => (
          <g key={s}>
            <rect x={s * 24 - 9} y={-50} width={18} height={44} rx={8} fill={C} stroke={L} strokeWidth={2} />
            <ellipse cx={s * 30} cy={-6} rx={20} ry={8} fill={C} stroke={L} strokeWidth={2} />
          </g>
        ))}
      {/* feet */}
      <ellipse cx={-30} cy={-44} rx={18} ry={8} fill={C} stroke={L} strokeWidth={2} />
      <ellipse cx={30} cy={-44} rx={18} ry={8} fill={C} stroke={L} strokeWidth={2} />
      <g transform={`translate(0 ${br})`}>
        {/* coat */}
        <path d="M -50 -110 Q -58 -60 -50 -46 L 50 -46 Q 58 -60 50 -110 Q 0 -124 -50 -110 Z" fill={TOAD_C.coat} stroke={ol(TOAD_C.coat)} strokeWidth={2.5} />
        {back ? (
          <g>
            <path d="M 0 -118 V -50" stroke={shade(TOAD_C.coat, 0.8)} strokeWidth={3} />
            <rect x={-34} y={-78} width={68} height={10} rx={4} fill={shade(TOAD_C.coat, 0.85)} />
            <circle cx={0} cy={-73} r={11} fill={TOAD_C.button} stroke={shade(TOAD_C.button, 0.7)} strokeWidth={2} />
            <circle cx={-3} cy={-75} r={1.8} fill="#2b1d16" />
            <circle cx={3} cy={-75} r={1.8} fill="#2b1d16" />
            <circle cx={-3} cy={-70} r={1.8} fill="#2b1d16" />
            <circle cx={3} cy={-70} r={1.8} fill="#2b1d16" />
          </g>
        ) : (
          <g>
            <path d="M -10 -118 L 0 -96 L 10 -118" fill={TOAD_C.belly} />
            <circle cx={0} cy={-82} r={8} fill={TOAD_C.button} stroke={shade(TOAD_C.button, 0.7)} strokeWidth={2} />
          </g>
        )}
        {/* head */}
        <ellipse cx={0} cy={-140} rx={52} ry={36} fill={C} stroke={L} strokeWidth={2.5} />
        {[-1, 1].map((s) => (
          <circle key={s} cx={s * 26} cy={-170} r={20} fill={C} stroke={L} strokeWidth={2.5} />
        ))}
        {!back ? (
          <g>
            <Eye id={`to-l-${seed}`} cx={-26} cy={-171} rx={13} ry={14} look={look} lid={lid} skin={C} happy={laugh} />
            <Eye id={`to-r-${seed}`} cx={26} cy={-171} rx={13} ry={14} look={look} lid={lid} skin={C} happy={laugh} />
            <ellipse cx={-34} cy={-132} rx={9} ry={6} fill="#f58aa8" opacity={0.45} />
            <ellipse cx={34} cy={-132} rx={9} ry={6} fill="#f58aa8" opacity={0.45} />
            {talk > 0.05 || laugh ? mouthPath(0, -132, 30, laugh ? "excited" : mood, talk) : <path d="M -26 -134 Q 0 -118 26 -134" fill="none" stroke={shade(C, 0.45)} strokeWidth={4} strokeLinecap="round" />}
          </g>
        ) : (
          <g fill={shade(C, 0.85)}>
            <circle cx={-14} cy={-146} r={5} />
            <circle cx={12} cy={-140} r={4} />
            <circle cx={0} cy={-156} r={3.5} />
          </g>
        )}
        {/* arms + basket on the knees */}
        {!back && basket && (
          <g>
            <path d="M -32 -64 Q 0 -96 32 -64" fill="none" stroke={shade(TOAD_C.basket, 0.7)} strokeWidth={6} />
            <path d="M -40 -66 L 40 -66 L 32 -30 L -32 -30 Z" fill={TOAD_C.basket} stroke={shade(TOAD_C.basket, 0.7)} strokeWidth={2.5} />
            {[0, 1, 2].map((k) => (
              <path key={k} d={`M -36 ${-56 + k * 10} H 36`} stroke={shade(TOAD_C.basket, 0.78)} strokeWidth={2} />
            ))}
            <path d="M -34 -66 Q -20 -78 0 -70 Q 20 -78 34 -66" fill="#e8433a" />
            {bagOnBasket && (
              <g transform="translate(0 -70) scale(0.8)">
                <path d="M -22 -48 L 22 -48 L 26 0 L -26 0 Z" fill={MOUSE_C.bag} stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2.5} />
                <path d="M -22 -48 l 7 -7 l 7 7 l 7 -7 l 7 7 l 7 -7 l 7 7" fill="none" stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2} />
                <circle cx={0} cy={-24} r={8} fill="#b5652f" />
              </g>
            )}
            {!arms && <circle cx={-44} cy={-60} r={10} fill={C} stroke={L} strokeWidth={2} />}
            {!arms && <circle cx={44} cy={-60} r={10} fill={C} stroke={L} strokeWidth={2} />}
          </g>
        )}
        {!back && arms && (
          <g>
            {arms === "rest" && [-44, 44].map((x) => <circle key={x} cx={x} cy={-60} r={10} fill={C} stroke={L} strokeWidth={2} />)}
            {arms === "catch" && (
              <g>
                <path d="M -46 -100 Q -72 -126 -60 -156 M 46 -100 Q 72 -126 60 -156" fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
                <path d="M -46 -100 Q -72 -126 -60 -156 M 46 -100 Q 72 -126 60 -156" fill="none" stroke={C} strokeWidth={11} strokeLinecap="round" />
                <circle cx={-60} cy={-158} r={10} fill={C} stroke={L} strokeWidth={2} />
                <circle cx={60} cy={-158} r={10} fill={C} stroke={L} strokeWidth={2} />
              </g>
            )}
            {arms === "bag" && (
              <g>
                <path d="M -22 -104 L 22 -104 L 26 -56 L -26 -56 Z" fill={MOUSE_C.bag} stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2.5} />
                <path d="M -22 -104 l 7 -7 l 7 7 l 7 -7 l 7 7 l 7 -7 l 7 7" fill="none" stroke={shade(MOUSE_C.bag, 0.7)} strokeWidth={2} />
                <circle cx={0} cy={-80} r={8} fill="#b5652f" />
                <circle cx={-28} cy={-70} r={10} fill={C} stroke={L} strokeWidth={2} />
                <circle cx={28} cy={-70} r={10} fill={C} stroke={L} strokeWidth={2} />
              </g>
            )}
            {arms === "bun" && (
              <g>
                <circle cx={-30} cy={-84} r={17} fill="#d9934a" stroke="#9a5a26" strokeWidth={2.5} />
                {[[-36, -90], [-25, -80], [-30, -94], [-22, -90], [-37, -78]].map(([x, y], i) => (
                  <ellipse key={i} cx={x} cy={y} rx={2.6} ry={2} fill="#5a2a1a" />
                ))}
                <circle cx={-44} cy={-76} r={10} fill={C} stroke={L} strokeWidth={2} />
                <circle cx={44} cy={-60} r={10} fill={C} stroke={L} strokeWidth={2} />
              </g>
            )}
            {arms === "ribbon" && (
              <g>
                <path d={`M -46 -104 Q -78 -150 ${TOAD_PAW[0]} ${TOAD_PAW[1] + 8}`} fill="none" stroke={L} strokeWidth={15} strokeLinecap="round" />
                <path d={`M -46 -104 Q -78 -150 ${TOAD_PAW[0]} ${TOAD_PAW[1] + 8}`} fill="none" stroke={C} strokeWidth={11} strokeLinecap="round" />
                <circle cx={TOAD_PAW[0]} cy={TOAD_PAW[1]} r={11} fill={C} stroke={L} strokeWidth={2} />
                <circle cx={44} cy={-60} r={10} fill={C} stroke={L} strokeWidth={2} />
              </g>
            )}
          </g>
        )}
      </g>
    </g>
  );
};
export const TOAD_H = 196;

// ================= Owl (brown feathers, cream face, a red cushion balanced on his head) =================
export const OWL_C = { feather: "#9a6a42", face: "#f3e1c2", cushion: "#e8433a", band: "#2fb0c8", beak: "#f0a028" };
// part 2 options: `cushion` "back" = slid behind his back (part 1 default: balanced on his head), `laugh`.
export const Owl: React.FC<Common & { back?: boolean; cushion?: "head" | "back"; laugh?: boolean }> = ({ frame, seed, mood = "happy", talk = 0, look = [0, 0], blink, back, cushion = "head", laugh }) => {
  const C = OWL_C.feather, L = ol(C);
  const lid = lidOf(frame, seed, mood, blink);
  const wob = Math.sin((frame + seed * 11) / 14) * 4;
  return (
    <g filter={PAPER}>
      {cushion === "back" && !back && (
        <g transform="translate(-4 -112) rotate(-62)">
          <ellipse cx={0} cy={0} rx={60} ry={20} fill={OWL_C.cushion} stroke={ol(OWL_C.cushion)} strokeWidth={2.5} />
          <path d="M -58 -2 Q 0 14 58 -2" fill="none" stroke={OWL_C.band} strokeWidth={7} />
        </g>
      )}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 12} 0 l ${s * -6} -10 M ${s * 12} 0 l 0 -12 M ${s * 12} 0 l ${s * 6} -10`} stroke={OWL_C.beak} strokeWidth={5} strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={-80} rx={58} ry={74} fill={C} stroke={L} strokeWidth={2.5} />
      {back ? (
        <g fill="none" stroke={shade(C, 0.78)} strokeWidth={3}>
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M -40 ${-110 + k * 22} q 10 10 20 0 q 10 10 20 0 q 10 10 20 0 q 10 10 20 0`} />
          ))}
        </g>
      ) : (
        <g>
          <ellipse cx={0} cy={-60} rx={34} ry={42} fill={OWL_C.face} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -18 ${-74 + k * 14} q 6 6 12 0 q 6 6 12 0 q 6 6 12 0`} fill="none" stroke={shade(OWL_C.face, 0.82)} strokeWidth={2} />
          ))}
        </g>
      )}
      {/* wings */}
      <path d="M -56 -100 Q -78 -60 -50 -30 Q -44 -70 -56 -100 Z" fill={shade(C, 0.86)} />
      <path d="M 56 -100 Q 78 -60 50 -30 Q 44 -70 56 -100 Z" fill={shade(C, 0.86)} />
      {cushion === "back" && back && (
        <g transform="translate(4 -84) rotate(-58)">
          <ellipse cx={0} cy={0} rx={60} ry={20} fill={OWL_C.cushion} stroke={ol(OWL_C.cushion)} strokeWidth={2.5} />
          <path d="M -58 -2 Q 0 14 58 -2" fill="none" stroke={OWL_C.band} strokeWidth={7} />
          <circle cx={0} cy={2} r={7} fill="#f6c445" />
        </g>
      )}
      {/* head (round with ear tufts) */}
      <path d="M -50 -150 L -58 -186 L -30 -160 Z" fill={C} stroke={L} strokeWidth={2} />
      <path d="M 50 -150 L 58 -186 L 30 -160 Z" fill={C} stroke={L} strokeWidth={2} />
      <ellipse cx={0} cy={-136} rx={54} ry={40} fill={C} stroke={L} strokeWidth={2.5} />
      {!back && (
        <g>
          {[-1, 1].map((s) => (
            <circle key={s} cx={s * 22} cy={-136} r={20} fill={OWL_C.face} />
          ))}
          <Eye id={`ow-l-${seed}`} cx={-22} cy={-136} rx={14} ry={14} look={look} lid={lid} skin={OWL_C.face} happy={laugh} />
          <Eye id={`ow-r-${seed}`} cx={22} cy={-136} rx={14} ry={14} look={look} lid={lid} skin={OWL_C.face} happy={laugh} />
          <path d="M -7 -120 L 7 -120 L 0 -104 Z" fill={OWL_C.beak} />
          {(talk > 0.05 || laugh) && mouthPath(0, -100, 12, laugh ? "excited" : mood, talk)}
        </g>
      )}
      {/* cushion */}
      {cushion === "head" && <g transform={`translate(0 -178) rotate(${wob})`}>
        <ellipse cx={0} cy={0} rx={60} ry={20} fill={OWL_C.cushion} stroke={ol(OWL_C.cushion)} strokeWidth={2.5} />
        <path d="M -58 -2 Q 0 14 58 -2" fill="none" stroke={OWL_C.band} strokeWidth={7} />
        <circle cx={0} cy={2} r={7} fill="#f6c445" />
        {[-1, 1].map((s) => (
          <path key={s} d={`M ${s * 58} 0 l ${s * 8} 14 l ${s * -6} 2 z`} fill="#f6c445" />
        ))}
      </g>}
    </g>
  );
};
export const OWL_H = 196;

// ================= lantern bearer / drummer mouse (brown mouse, red scarf) =================
// part 3 options: `scratch` = one paw scratching his nose (the other still on the pole), `stretch` 0..1 = the smallest mouse
// on tiptoe reaching up with a little stick (to ring the bell)
export const Bearer: React.FC<{ frame: number; seed: number; walk: number; drum?: boolean; beat?: number; scratch?: boolean; stretch?: number }> = ({ frame, seed, walk, drum, beat = 0, scratch, stretch = 0 }) => {
  const C = "#a8684a", L = ol(C);
  const leg = Math.sin(walk) * 9;
  const up = -Math.abs(Math.sin(walk)) * 5 - stretch * 10;
  return (
    <g filter={PAPER}>
      <path d="M 22 -24 Q 54 -16 50 -46" fill="none" stroke={ol("#f6a6b8")} strokeWidth={4} strokeLinecap="round" />
      <ellipse cx={-12 + leg} cy={-4} rx={11} ry={6} fill="#f6a6b8" />
      <ellipse cx={12 - leg} cy={-4} rx={11} ry={6} fill="#f6a6b8" />
      <g transform={`translate(0 ${up})`}>
        <ellipse cx={0} cy={-46} rx={28} ry={32} fill={C} stroke={L} strokeWidth={2.5} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <circle cx={s * 28} cy={-122} r={19} fill={C} stroke={L} strokeWidth={2} />
            <circle cx={s * 29} cy={-121} r={11} fill="#f6a6b8" />
          </g>
        ))}
        <ellipse cx={0} cy={-96} rx={34} ry={31} fill={C} stroke={L} strokeWidth={2.5} />
        <path d="M -26 -70 Q 0 -56 26 -70 L 22 -60 Q 0 -48 -22 -60 Z" fill="#e8433a" />
        <path d="M 10 -60 l 10 24 l 8 -4 z" fill="#e8433a" />
        <circle cx={-12} cy={-100} r={5} fill="#2b1d16" />
        <circle cx={12} cy={-100} r={5} fill="#2b1d16" />
        <circle cx={-10} cy={-102} r={1.8} fill="#fff" />
        <circle cx={14} cy={-102} r={1.8} fill="#fff" />
        <ellipse cx={0} cy={-88} rx={5} ry={4} fill="#e86a8a" />
        <path d="M -8 -80 Q 0 -74 8 -80" fill="none" stroke="#5a2a2a" strokeWidth={2.5} strokeLinecap="round" />
        {drum ? (
          <g>
            <rect x={-26} y={-52} width={52} height={34} rx={6} fill="#e8433a" stroke="#fff" strokeWidth={3} />
            <path d="M -24 -48 L -10 -24 L 4 -48 L 18 -24" fill="none" stroke="#f6c445" strokeWidth={3} />
            <ellipse cx={0} cy={-52} rx={26} ry={6} fill="#fff4e4" />
            <path d={`M -20 -60 l -14 ${-18 + beat * 14}`} stroke="#7a4a2a" strokeWidth={4} strokeLinecap="round" />
            <path d={`M 20 -60 l 14 ${-18 + (1 - beat) * 14}`} stroke="#7a4a2a" strokeWidth={4} strokeLinecap="round" />
          </g>
        ) : stretch > 0 ? (
          <g>
            <path d={`M -24 -62 Q -26 ${-100 - stretch * 30} -4 ${-118 - stretch * 50} M 24 -62 Q 26 ${-100 - stretch * 30} 4 ${-118 - stretch * 50}`} fill="none" stroke={C} strokeWidth={9} strokeLinecap="round" />
            <path d={`M 0 ${-112 - stretch * 50} L 10 ${-170 - stretch * 70}`} stroke="#8a5228" strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : scratch ? (
          <path d="M -26 -60 Q -36 -78 -10 -86 M 26 -60 Q 30 -90 6 -110" fill="none" stroke={C} strokeWidth={9} strokeLinecap="round" />
        ) : (
          <path d="M -26 -60 Q -30 -90 -6 -110 M 26 -60 Q 30 -90 6 -110" fill="none" stroke={C} strokeWidth={9} strokeLinecap="round" />
        )}
      </g>
    </g>
  );
};
export const BEARER_H = 150;

// The paper fish lantern (orange, red tail, scales), glowing; drawn in metres*100 units, centre at (0,0).
export const FishLantern: React.FC<{ t: number }> = ({ t }) => {
  const w = Math.sin(t * 3) * 6;
  return (
    <g filter={PAPER}>
      <ellipse cx={0} cy={0} rx={150} ry={95} fill="#ffd36e" opacity={0.28} />
      <ellipse cx={0} cy={0} rx={110} ry={70} fill="#ffe7a0" opacity={0.25} />
      <g transform={`rotate(${w * 0.3})`}>
        <path d={`M 62 0 L 118 ${-40 + w} Q 106 0 118 ${40 + w} Z`} fill="#e8433a" stroke="#b8302a" strokeWidth={3} strokeLinejoin="round" />
        <ellipse cx={0} cy={0} rx={74} ry={44} fill="#ff9a3c" stroke="#c96a1f" strokeWidth={3} />
        {[-30, -6, 18].map((x) =>
          [-14, 10].map((y) => <path key={`${x}${y}`} d={`M ${x} ${y} q 10 -10 20 0`} fill="none" stroke="#ffd36e" strokeWidth={3} />),
        )}
        <path d="M -20 -44 Q 0 -66 22 -44" fill="#e8433a" />
        <circle cx={-46} cy={-8} r={11} fill="#fff" />
        <circle cx={-48} cy={-8} r={6} fill="#2b1d16" />
        <path d="M -70 10 q 8 6 14 0" fill="none" stroke="#7a2630" strokeWidth={3} strokeLinecap="round" />
      </g>
    </g>
  );
};

// ---------- actor helper: a puppet standing in the world, `h` metres tall (drawing height `units`) ----------
export const pup = (draw: React.ReactNode, at: [number, number, number], h: number, units: number, o: { shadow?: number; flip?: boolean } = {}): Actor => ({
  at,
  shadow: o.shadow,
  draw: (p) => {
    const s = (p.ppm * h) / units;
    return <g transform={`translate(${p.x} ${p.y}) scale(${o.flip ? -s : s} ${s})`}>{draw}</g>;
  },
});
