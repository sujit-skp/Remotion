// "Bazi", the Bazinga Reality on-screen host (user, 2026-10-24). Redesigned after the hook sample ("too big", "reduce
// the tummy", "not that cute — take the inspiration from the ref video"): now built like the reference video's host
// (Stories/08 WhyBeingToAwareHurts/media/refVid/) — a pure stick figure (one thin body line, thin limbs with line
// fingers), a big round plain face with dot eyes, one signature on the head, one bold red accent on the body, a tall staff.
// Ours: the golden hair swoop is the signature (the "glance" the user asked for), a slim red tie is the accent, a small
// navy hip piece, a staff with a star tip. Never named, no flag colours.
// He is the narrator's face: the ONLY character whose mouth moves, and only while the narrator speaks (`talk` 0–1).
// No Remotion hooks and no font imports, so the drawing can also be exported as a static SVG. Feet at (x, y).
import React from "react";

const INK = "#1d1d1f";
const C = {
  skin: "#fadcc4",
  cheek: "#f6a9a0",
  hair: "#f2c14e",
  hairLight: "#f9dc8a",
  hairShade: "#d9a33a",
  tie: "#d9534f",
  collar: "#fffaf0",
  hips: "#33416b",
  mouth: "#8a2e2e",
  tongue: "#f08c8c",
  staff: "#a9744f",
  band: "#d9534f",
  star: "#f6c945",
} as const;

export type HostMood = "happy" | "surprised" | "thinking" | "worried" | "wink";

export interface HostProps {
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: HostMood;
  /** 0 = mouth closed, 1 = wide open (narrator speaking). */
  readonly talk?: number;
  /** Optional lip-sync mouth (Story 11 v2): explicit open-mouth size + upper-teeth strip 0–1. Overrides the `talk` ellipse
   *  while talk > 0.05; omitted = the old talk ellipse (other stories unchanged). */
  readonly mouthShape?: { readonly rx: number; readonly ry: number; readonly teeth?: number };
  readonly blink?: boolean;
  /** Eye direction, -1 (left) … 1 (right); `lookUp` raises the pupils (thinking). */
  readonly look?: number;
  readonly lookUp?: boolean;
  /** "rest" = the relaxed stance (staff upright in the right hand, left hand open, like the reference host);
   *  "free" = arms at `leftArm` / `rightArm`. ("hips" is accepted as an alias of "rest".) */
  readonly pose?: "rest" | "free" | "hips";
  /** Arm angles in degrees from straight down, positive = outward. */
  readonly leftArm?: number;
  readonly rightArm?: number;
  /** The staff in the right hand: "up" (upright), "point" (along the arm), "none". */
  readonly pointer?: "up" | "point" | "none";
  readonly facing?: 1 | -1;
  /** Head tilt in degrees (small, e.g. -8 … 8). */
  readonly tilt?: number;
  readonly opacity?: number;
}

const HEAD_Y = -428;
// the head is drawn at r 72 and scaled up: a big head on a slim stick body is what makes the reference host cute
const HEAD_K = 1.17;
const HEAD_R = 72;
const NECK = -322; // where the body line starts (collar)
const SHOULDER = -300;
const HIP = -160;
const ARM = 140;
const LINE = 6.5; // stick-limb thickness (like the reference host)

/** Where Bazi's right hand is (for pointing at things); same maths as the drawing. */
export const hostHandAt = (
  p: Pick<HostProps, "x" | "y" | "scale" | "rightArm" | "facing" | "pose">,
) => {
  const s = p.scale ?? 1;
  const f = p.facing ?? 1;
  const ang = (p.pose ?? "rest") === "free" ? (p.rightArm ?? 25) : 28;
  const a = (ang * Math.PI) / 180;
  return {
    x: p.x + f * s * Math.sin(a) * ARM,
    y: p.y + s * (SHOULDER + Math.cos(a) * ARM),
  };
};

/** Line hand: four short finger strokes and a thumb fanning out along `dir` (degrees, 0 = down, + toward +x). */
const LineHand: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly dir: number;
  readonly side: 1 | -1;
  readonly sw: number;
}> = ({ x, y, dir, side, sw }) => (
  <g
    transform={`translate(${x} ${y}) rotate(${-dir}) scale(${side} 1)`}
    stroke={INK}
    strokeWidth={sw}
    strokeLinecap="round"
    fill="none"
  >
    {[-26, -9, 8, 24].map((a) => {
      const r = (a * Math.PI) / 180;
      return (
        <path key={a} d={`M 0 0 L ${Math.sin(r) * 15} ${Math.cos(r) * 15}`} />
      );
    })}
    {/* thumb, on the outside */}
    <path d="M 0 -2 L 13 4" />
  </g>
);

export const Host: React.FC<HostProps> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  talk = 0,
  mouthShape,
  blink = false,
  look = 0,
  lookUp = false,
  pose = "rest",
  leftArm = 30,
  rightArm = 28,
  pointer,
  facing = 1,
  tilt = 0,
  opacity = 1,
}) => {
  if (scale < 0.01 || opacity <= 0) return null;
  const sw = 2.2 / scale;
  const thin = 1.6 / scale;
  const free = pose === "free";
  const staff = pointer ?? (free ? "none" : "up");

  // ---- arms (sticks from the shoulder point, with a slight elbow)
  type Arm = {
    readonly hx: number;
    readonly hy: number;
    readonly dir: number;
    readonly a: number;
    readonly ex: number;
    readonly ey: number;
  };
  const arm = (side: 1 | -1, ang: number, bend = 0): Arm => {
    const a = (Math.max(ang, 12) * Math.PI) / 180;
    const ex = side * Math.sin(a) * ARM * 0.5 + side * bend;
    const ey = SHOULDER + Math.cos(a) * ARM * 0.5;
    const hx = side * Math.sin(a) * ARM;
    const hy = SHOULDER + Math.cos(a) * ARM;
    return {
      hx,
      hy,
      dir: (Math.atan2(hx - ex, hy - ey) * 180) / Math.PI,
      a,
      ex,
      ey,
    };
  };
  // rest: right arm holds the staff a little out from the body; left arm open in a small "presenting" gesture
  const R = free ? arm(1, rightArm) : arm(1, 28, 6);
  const L = free ? arm(-1, leftArm) : arm(-1, 58, -10);

  // ---- face
  const ex = 25;
  const ey = HEAD_Y + 4;
  const px = look * 3;
  const py = lookUp ? -4 : 0;
  const surprised = mood === "surprised";
  const browY = ey - 22 - (surprised ? 6 : 0);
  const brow = (s: 1 | -1) => {
    const inner =
      mood === "worried" ? -6 : mood === "thinking" && s === 1 ? -7 : 0;
    return `M ${s * 14} ${browY + inner} Q ${s * 25} ${browY - 5} ${s * 36} ${browY + 1}`;
  };
  const eye = (s: 1 | -1) => {
    const cx = s * ex;
    if (blink || (mood === "wink" && s === 1))
      return (
        <path
          key={s}
          d={`M ${cx - 8} ${ey + 1} Q ${cx} ${ey + 6} ${cx + 8} ${ey + 1}`}
          strokeWidth={2.6 / scale}
        />
      );
    const r = surprised ? 8.5 : 7;
    return (
      <g key={s}>
        <circle cx={cx + px} cy={ey + py} r={r} fill={INK} stroke="none" />
        <circle
          cx={cx + px + 2.4}
          cy={ey + py - 2.6}
          r={2.3}
          fill="#ffffff"
          stroke="none"
        />
      </g>
    );
  };
  const t = Math.max(0, Math.min(1, talk));
  const my = HEAD_Y + 34;
  const lip = mouthShape && t > 0.05 && !surprised ? mouthShape : null;
  const mouth = lip ? (
    lip.ry < 2 ? (
      <path d={`M ${-lip.rx} ${my + 1} Q 0 ${my + 4} ${lip.rx} ${my + 1}`} />
    ) : (
      <g>
        <ellipse cx={0} cy={my + 1} rx={lip.rx} ry={lip.ry} fill={C.mouth} />
        {lip.ry > 5 && <ellipse cx={0} cy={my + 1 + lip.ry * 0.45} rx={lip.rx * 0.55} ry={lip.ry * 0.35} fill={C.tongue} stroke="none" />}
        {(lip.teeth ?? 0) > 0.05 && (
          <path
            d={`M ${-lip.rx * 0.78} ${my + 1 - lip.ry * 0.72} Q 0 ${my + 1 - lip.ry * 1.02} ${lip.rx * 0.78} ${my + 1 - lip.ry * 0.72} L ${lip.rx * 0.7} ${my + 1 - lip.ry * 0.3} Q 0 ${my + 1 - lip.ry * 0.42} ${-lip.rx * 0.7} ${my + 1 - lip.ry * 0.3} Z`}
            fill="#ffffff"
            stroke="none"
            opacity={lip.teeth}
          />
        )}
        <ellipse cx={0} cy={my + 1} rx={lip.rx} ry={lip.ry} fill="none" />
      </g>
    )
  ) :
    surprised || t > 0.05 ? (
      <g>
        <ellipse
          cx={0}
          cy={my}
          rx={9 + 3 * t}
          ry={6 + 8 * t + (surprised ? 4 : 0)}
          fill={C.mouth}
        />
        <ellipse
          cx={0}
          cy={my + 3 + 4 * t}
          rx={5 + 2 * t}
          ry={2.5 + 2.5 * t}
          fill={C.tongue}
          stroke="none"
        />
      </g>
    ) : mood === "thinking" ? (
      <path d={`M -10 ${my + 2} Q 4 ${my - 2} 14 ${my - 4}`} />
    ) : mood === "worried" ? (
      <path
        d={`M -11 ${my + 4} Q -5 ${my} 0 ${my + 4} Q 5 ${my + 8} 11 ${my + 4}`}
      />
    ) : (
      <path d={`M -13 ${my - 2} Q 0 ${my + 10} 13 ${my - 2}`} />
    );

  // ---- staff (behind the body)
  const st =
    staff === "none"
      ? null
      : staff === "up"
        ? { x0: R.hx, y0: -6, x1: R.hx, y1: HEAD_Y - 206 }
        : {
            x0: R.hx - Math.sin(R.a) * 30,
            y0: R.hy - Math.cos(R.a) * 30,
            x1: R.hx + Math.sin(R.a) * 230,
            y1: R.hy + Math.cos(R.a) * 230,
          };
  const Star: React.FC<{
    readonly cx: number;
    readonly cy: number;
    readonly r: number;
  }> = ({ cx, cy, r }) => {
    const pts = Array.from({ length: 10 }, (_, k) => {
      const ang = (Math.PI / 5) * k - Math.PI / 2;
      const rr = k % 2 ? r * 0.45 : r;
      return `${(cx + Math.cos(ang) * rr).toFixed(1)},${(cy + Math.sin(ang) * rr).toFixed(1)}`;
    });
    return (
      <polygon
        points={pts.join(" ")}
        fill={C.star}
        stroke={INK}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
    );
  };
  const stick = (d: string, key?: string | number) => (
    <path key={key} d={d} stroke={INK} strokeWidth={LINE} fill="none" />
  );
  const band = st
    ? (() => {
        const k = 34 / Math.hypot(st.x1 - st.x0, st.y1 - st.y0);
        return {
          x: st.x1 + (st.x0 - st.x1) * k,
          y: st.y1 + (st.y0 - st.y1) * k,
        };
      })()
    : null;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}
      stroke={INK}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={opacity}
    >
      {st && band && (
        <g>
          <path
            d={`M ${st.x0} ${st.y0} L ${st.x1} ${st.y1}`}
            stroke={INK}
            strokeWidth={9 + 2 * sw}
          />
          <path
            d={`M ${st.x0} ${st.y0} L ${st.x1} ${st.y1}`}
            stroke={C.staff}
            strokeWidth={9}
          />
          {/* red band just under the star, like the reference spear */}
          <circle cx={band.x} cy={band.y} r={8} fill={C.band} />
          <Star cx={st.x1} cy={st.y1} r={26} />
        </g>
      )}
      {/* legs + little feet */}
      {[-1, 1].map((s) => (
        <g key={s}>
          {stick(`M ${s * 10} ${HIP} L ${s * 34} -6`)}
          <ellipse cx={s * 40} cy={-3} rx={14} ry={6} fill={INK} />
        </g>
      ))}
      {/* the body: one stick line from the collar to the hips */}
      {stick(`M 0 ${NECK} L 0 ${HIP}`)}
      {/* small navy hip piece (like the reference host's little tunic) */}
      <path
        d={`M -16 ${HIP - 22} L 16 ${HIP - 22} L 26 ${HIP + 26} L -26 ${HIP + 26} Z`}
        fill={C.hips}
      />
      {/* arms + line hands */}
      {[L, R].map((A, i) => (
        <g key={i}>
          {stick(`M 0 ${SHOULDER} L ${A.ex} ${A.ey} L ${A.hx} ${A.hy}`)}
          <LineHand x={A.hx} y={A.hy} dir={A.dir} side={i ? 1 : -1} sw={3.6} />
        </g>
      ))}
      {/* slim red tie down the body line + white collar points */}
      <path
        d={`M -7 ${NECK + 2} L 7 ${NECK + 2} L 5 ${NECK + 14} L -5 ${NECK + 14} Z`}
        fill={C.tie}
      />
      <path
        d={`M -5 ${NECK + 14} L 5 ${NECK + 14} L 11 ${HIP - 44} L 0 ${HIP - 30} L -11 ${HIP - 44} Z`}
        fill={C.tie}
      />
      <path
        d={`M -2 ${NECK} L -22 ${NECK - 4} L -12 ${NECK + 12} Z`}
        fill={C.collar}
        strokeWidth={thin}
      />
      <path
        d={`M 2 ${NECK} L 22 ${NECK - 4} L 12 ${NECK + 12} Z`}
        fill={C.collar}
        strokeWidth={thin}
      />
      {/* neck: a short visible stretch of the body line */}
      {stick(`M 0 ${HEAD_Y + HEAD_R * HEAD_K - 6} L 0 ${NECK}`)}
      {/* head */}
      <g
        transform={`rotate(${tilt} 0 ${HEAD_Y + HEAD_R * HEAD_K}) translate(0 ${HEAD_Y}) scale(${HEAD_K}) translate(0 ${-HEAD_Y})`}
      >
        <path
          d={`M -78 ${HEAD_Y + 10} Q -96 ${HEAD_Y - 84} -24 ${HEAD_Y - 100} Q 50 ${HEAD_Y - 112} 92 ${HEAD_Y - 58} Q 100 ${HEAD_Y - 24} 82 ${HEAD_Y + 8} Z`}
          fill={C.hairShade}
        />
        <circle cx={0} cy={HEAD_Y} r={HEAD_R} fill={C.skin} />
        {[-1, 1].map((s) => (
          <ellipse
            key={s}
            cx={s * 42}
            cy={HEAD_Y + 26}
            rx={12}
            ry={7}
            fill={C.cheek}
            stroke="none"
            opacity={0.7}
          />
        ))}
        {eye(-1)}
        {eye(1)}
        {[-1, 1].map((s) => (
          <path
            key={s}
            d={brow(s as 1 | -1)}
            stroke={C.hairShade}
            strokeWidth={4 / scale}
          />
        ))}
        <g strokeWidth={2.4 / scale}>{mouth}</g>
        {/* the golden swoop: up and over from the left, a flip out to the right; forehead stays clear */}
        <path
          d={`M -74 ${HEAD_Y - 22} Q -94 ${HEAD_Y - 92} -32 ${HEAD_Y - 112} Q 40 ${HEAD_Y - 128} 104 ${HEAD_Y - 92} Q 122 ${HEAD_Y - 80} 104 ${HEAD_Y - 70} Q 74 ${HEAD_Y - 62} 44 ${HEAD_Y - 62} Q 0 ${HEAD_Y - 62} -34 ${HEAD_Y - 48} Q -58 ${HEAD_Y - 38} -74 ${HEAD_Y - 22} Z`}
          fill={C.hair}
        />
        <path
          d={`M -54 ${HEAD_Y - 56} Q -38 ${HEAD_Y - 98} 10 ${HEAD_Y - 104} Q 56 ${HEAD_Y - 108} 96 ${HEAD_Y - 86}`}
          stroke={C.hairLight}
          strokeWidth={7 / scale}
        />
        <path
          d={`M -34 ${HEAD_Y - 72} Q 14 ${HEAD_Y - 92} 70 ${HEAD_Y - 88} M -14 ${HEAD_Y - 58} Q 34 ${HEAD_Y - 76} 88 ${HEAD_Y - 74}`}
          stroke={C.hairShade}
          strokeWidth={2.2 / scale}
        />
        {[-1, 1].map((s) => (
          <path
            key={s}
            d={`M ${s * 62} ${HEAD_Y - 40} Q ${s * 80} ${HEAD_Y - 8} ${s * 72} ${HEAD_Y + 10} Q ${s * 62} ${HEAD_Y - 10} ${s * 56} ${HEAD_Y - 34} Z`}
            fill={C.hair}
          />
        ))}
      </g>
    </g>
  );
};
