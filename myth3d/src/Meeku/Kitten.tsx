import React from "react";
import { random } from "remotion";
import { blinkAt, mix } from "./kit";

// Meeku: grey tabby kitten built from flat SVG parts. Local origin = ground under the body, facing right.
// Pose "held" draws only the head + front paws, origin at the head centre (for carrying in arms).

export type Mood = "sad" | "neutral" | "happy" | "joy";

export interface KittenProps {
  readonly t: number;
  readonly pose?: "stand" | "lie" | "held";
  readonly walk?: number; // walk cycle phase (radians); legs swing only while moving
  readonly moving?: boolean;
  readonly hop?: number; // 0..1 through a hop
  readonly mood?: Mood;
  readonly meow?: number; // 0..1 mouth opening
  readonly wet?: number; // 0..1 soaked look with drips
  readonly shiver?: number;
  readonly tilt?: number; // head tilt (deg)
  readonly lookX?: number;
  readonly lookY?: number;
  readonly dip?: number; // 0..1 head lowered to drink
  readonly milk?: boolean;
  readonly perk?: number; // 0..1 ears up, eyes wide
  readonly tail?: number; // tail swish speed multiplier
}

const DRY = { fur: "#a9a9ae", dark: "#8b8b91", stripe: "#76767c", white: "#f3f3f4", shade: "#dadade" };
const WET = { fur: "#8d939c", dark: "#737a84", stripe: "#5f666f", white: "#cfd5dc", shade: "#b5bcc6" };
const EYE = "#1d1b21";

const HEAD = "M-80,-5 C-82,-55 -45,-82 0,-82 C45,-82 82,-55 80,-5 C96,10 100,22 88,30 C80,52 45,68 0,68 C-45,68 -80,52 -88,30 C-100,22 -96,10 -80,-5 Z";
const MUZZLE = "M-55,32 C-58,2 -25,0 0,10 C25,0 58,2 55,32 C52,58 25,66 0,66 C-25,66 -52,58 -55,32 Z";
const BODY_STAND = "M-125,-110 C-130,-160 -60,-175 10,-168 C80,-162 122,-140 120,-100 C118,-62 82,-55 20,-55 C-40,-55 -120,-55 -125,-110 Z";
const BODY_LIE = "M-130,-58 C-135,-112 -60,-126 10,-120 C80,-116 120,-98 118,-60 C116,-24 80,-14 20,-14 C-40,-14 -125,-14 -130,-58 Z";

const Head: React.FC<KittenProps & { readonly c: typeof DRY; readonly blink: number }> = ({ c, blink, mood = "neutral", meow = 0, lookX = 0, lookY = 0, milk, perk = 0, wet = 0 }) => {
  const sad = mood === "sad";
  const joy = mood === "joy" || (meow > 0.05 && mood !== "sad");
  const earDroop = sad ? 16 + wet * 8 : -perk * 6;
  const er = 13 + (sad ? 3 : 0) + perk * 2;
  const ex = lookX * 5;
  const ey = lookY * 4;
  const mouthY = 28;
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s} 1) rotate(${earDroop} 42 -52)`}>
          <path d="M74,-28 L60,-128 L12,-74 Z" fill={c.fur} strokeLinejoin="round" stroke={c.fur} strokeWidth={6} />
          <path d="M60,-46 L55,-108 L26,-72 Z" fill="#e6e3e6" />
        </g>
      ))}
      <path d={HEAD} fill={c.fur} />
      <path d="M-88,30 C-80,52 -45,68 0,68 C45,68 80,52 88,30 C70,44 40,52 0,52 C-40,52 -70,44 -88,30 Z" fill={c.dark} opacity={0.5} />
      <path d={MUZZLE} fill={c.white} />
      <g stroke={c.stripe} strokeWidth={7} strokeLinecap="round" fill="none">
        <path d="M-15,-79 L-11,-54 M0,-81 L0,-52 M15,-79 L11,-54" />
        <path d="M-84,4 L-64,6 M-86,18 L-66,17 M84,4 L64,6 M86,18 L66,17" strokeWidth={5} />
      </g>
      {/* brows */}
      <g stroke={c.stripe} strokeWidth={4.5} strokeLinecap="round" fill="none">
        {sad ? (
          <path d="M-46,-30 Q-32,-34 -16,-42 M46,-30 Q32,-34 16,-42" />
        ) : (
          <path d={`M-44,${-36 - perk * 6} Q-30,${-44 - perk * 6} -16,${-37 - perk * 6} M44,${-36 - perk * 6} Q30,${-44 - perk * 6} 16,${-37 - perk * 6}`} />
        )}
      </g>
      {/* eyes */}
      {joy ? (
        <path d="M-42,-8 Q-28,-24 -14,-8 M14,-8 Q28,-24 42,-8" stroke={EYE} strokeWidth={6} strokeLinecap="round" fill="none" />
      ) : (
        [-28, 28].map((x) => (
          <g key={x} transform={`translate(${x} -10) scale(1 ${blink})`}>
            <circle r={er} cx={ex} cy={ey} fill={EYE} />
            <circle r={er * 0.36} cx={ex + er * 0.35} cy={ey - er * 0.35} fill="#fff" />
            {sad ? <circle r={er * 0.18} cx={ex - er * 0.35} cy={ey + er * 0.4} fill="#fff" /> : null}
          </g>
        ))
      )}
      {/* nose + mouth */}
      <path d="M-9,10 Q0,6 9,10 Q4,20 0,21 Q-4,20 -9,10 Z" fill="#3b3437" />
      {meow > 0.05 ? (
        <g>
          <path d={`M-17,${mouthY} Q0,${mouthY - 4} 17,${mouthY} Q14,${mouthY + 30 * meow} 0,${mouthY + 34 * meow} Q-14,${mouthY + 30 * meow} -17,${mouthY} Z`} fill="#5b1f2b" />
          <ellipse cx={0} cy={mouthY + 25 * meow} rx={10} ry={6 * meow} fill="#f28aa0" />
        </g>
      ) : sad ? (
        <path d="M0,21 L0,27 M-12,35 Q0,26 12,35" stroke="#3b3437" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      ) : (
        <path d="M0,21 L0,28 M-16,28 Q-8,37 0,28 Q8,37 16,28" stroke="#3b3437" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      )}
      {milk ? <path d="M-30,34 Q-15,44 0,36 Q15,44 30,34 Q26,48 14,46 Q6,54 0,46 Q-8,54 -16,46 Q-28,48 -30,34 Z" fill="#fffdf6" /> : null}
    </g>
  );
};

const Leg: React.FC<{ readonly x: number; readonly a: number; readonly fill: string; readonly paw: string }> = ({ x, a, fill, paw }) => (
  <g transform={`translate(${x} -78) rotate(${a})`}>
    <rect x={-16} y={0} width={32} height={76} rx={15} fill={fill} />
    <ellipse cx={5} cy={72} rx={20} ry={10} fill={paw} />
  </g>
);

const Drips: React.FC<{ readonly t: number; readonly wet: number }> = ({ t, wet }) => {
  if (wet <= 0.05) return null;
  return (
    <g opacity={wet} fill="#bfe3f5">
      {Array.from({ length: 6 }, (_, i) => {
        const p = ((t * 0.9 + random(`dp${i}`)) % 1 + 1) % 1;
        const x = -110 + random(`dx${i}`) * 300;
        const y0 = -150 + random(`dy${i}`) * 60;
        return <path key={i} transform={`translate(${x} ${y0 + p * 140})`} opacity={1 - p} d="M0,-9 C4,-3 6,1 6,4 A6,6 0 0 1 -6,4 C-6,1 -4,-3 0,-9 Z" />;
      })}
    </g>
  );
};

export const Kitten: React.FC<KittenProps> = (props) => {
  const { t, pose = "stand", walk = 0, moving = false, hop = 0, wet = 0, shiver = 0, tilt = 0, dip = 0, tail = 1 } = props;
  const c = {
    fur: mix(wet, DRY.fur, WET.fur),
    dark: mix(wet, DRY.dark, WET.dark),
    stripe: mix(wet, DRY.stripe, WET.stripe),
    white: mix(wet, DRY.white, WET.white),
    shade: mix(wet, DRY.shade, WET.shade),
  };
  const blink = blinkAt(t, "kitten");
  const sx = Math.sin(t * 55) * 3 * shiver;
  const head = (
    <g transform="scale(1.14)">
      <Head {...props} c={c} blink={blink} />
    </g>
  );

  if (pose === "held") {
    return (
      <g transform={`translate(${sx} 0)`}>
        <g transform={`rotate(${tilt})`}>{head}</g>
      </g>
    );
  }

  const hopY = -Math.sin(Math.PI * Math.min(1, Math.max(0, hop))) * 130;
  const squash = hop > 0 && hop < 1 ? 1 + 0.06 * Math.sin(Math.PI * hop) : 1;
  const sw = moving ? Math.sin(walk) * 24 : 0;
  const tuck = hop > 0 && hop < 1 ? Math.sin(Math.PI * hop) : 0;
  const bob = moving ? -Math.abs(Math.sin(walk)) * 5 : 0;
  const breathe = 1 + Math.sin(t * 3) * 0.012;
  const tailA = Math.sin(t * 2.4 * tail) * 12 + wet * 38;
  const lie = pose === "lie";

  return (
    <g transform={`translate(${sx} 0)`}>
      <ellipse cx={0} cy={0} rx={140 * (1 + hopY / 600)} ry={16} fill="#000" opacity={0.18} />
      <g transform={`translate(0 ${hopY + bob}) scale(${1 / squash} ${squash * breathe})`}>
        <g transform={`translate(${lie ? -110 : -100} ${lie ? -45 : -122}) rotate(${tailA})`}>
          <path d="M0,0 C-40,-8 -70,-2 -95,-34 C-110,-55 -100,-80 -88,-92" stroke={c.dark} strokeWidth={22} strokeLinecap="round" fill="none" />
        </g>
        {lie ? null : (
          <>
            <Leg x={-62} a={sw - tuck * 30} fill={c.dark} paw={c.shade} />
            <Leg x={60} a={-sw + tuck * 35} fill={c.dark} paw={c.shade} />
            <Leg x={-36} a={-sw - tuck * 30} fill={c.fur} paw={c.white} />
            <Leg x={86} a={sw + tuck * 35} fill={c.fur} paw={c.white} />
          </>
        )}
        <defs>
          <clipPath id={`kb-${pose}`}>
            <path d={lie ? BODY_LIE : BODY_STAND} />
          </clipPath>
        </defs>
        <path d={lie ? BODY_LIE : BODY_STAND} fill={c.fur} />
        <g clipPath={`url(#kb-${pose})`}>
          <ellipse cx={55} cy={lie ? -18 : -60} rx={80} ry={28} fill={c.white} />
          <ellipse cx={-40} cy={lie ? -14 : -55} rx={110} ry={20} fill={c.dark} opacity={0.35} />
          <g stroke={c.stripe} strokeWidth={10} strokeLinecap="round" fill="none" transform={lie ? "translate(0 52)" : undefined}>
            <path d="M-80,-172 Q-70,-145 -78,-118 M-40,-176 Q-30,-150 -38,-122 M0,-176 Q8,-152 2,-128" />
          </g>
        </g>
        <ellipse cx={lie ? 100 : 98} cy={lie ? -62 : -104} rx={34} ry={42} fill={c.white} />
        {lie ? (
          <>
            <ellipse cx={92} cy={-12} rx={26} ry={13} fill={c.white} />
            <ellipse cx={130} cy={-10} rx={26} ry={13} fill={c.white} />
          </>
        ) : null}
        <g transform={`translate(${lie ? 105 : 98} ${lie ? -118 : -182}) translate(${dip * 40} ${dip * 95}) rotate(${tilt + dip * 22})`}>{head}</g>
        <Drips t={t} wet={wet} />
      </g>
    </g>
  );
};
