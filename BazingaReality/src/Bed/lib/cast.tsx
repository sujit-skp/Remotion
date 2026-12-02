// Cast for "What Happens If You Never Sleep in a Bed Again" (Story 16).
// THEO is the lead ("you" in the experiment): ~30, tangerine collared shirt (day) or indigo pyjamas (night), navy
//   trousers, curly brown hair, wide face. Expressions: core ones + "tired" (droopy lids, grey bags) + "wired" (wide eyes).
//   <Lying> lays any standing Toon on the floor (head left or right), resting on its back.
// TAMAKI / SASAKI: the 2016 Brown University sleep scientists (lab coats; plain figures + name tags, no likeness).
// VOLUNTEER: sleep-lab volunteers (3 variants, distinct hair).
// Every character is wrapped with `layered("cast", …)`. Hands have palm + 4 fingers + thumb; necks always show.
import React from "react";
import { TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import type { Expression } from "../../ExtremeWealth/lib/Figure";
import { Hand, HairStyle, PAL, Toon as ToonCore, ToonProps } from "../../core";
import { L, layered } from "./qa";

export { Hand, PAL };
export type { HairStyle };
type Look = Omit<ToonProps, "body" | "hair" | "hairColor">;
export const INK = PAL.ink;
export const O = { stroke: INK, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A plain core Toon as one cast element. */
export const Toon = layered("cast", ToonCore);

/** Story characters' standing scale. */
export const CAST_S = 1.85;
/** Host Trump's scale. */
export const HOST_S = 0.5;

// ------------------------------------------------------------------ Theo (the lead)
export type TheoExpression = Expression | "tired" | "wired";
export const THEO = {
  shirt: "#f2994a",
  pyjama: "#6f7fd0",
  pyjamaLegs: "#56619f",
  trousers: PAL.navy,
  hair: "#5a3a26",
  shoes: "#4a3b33",
} as const;
const HEAD_Y = -318;

const TheoFace: React.FC<{ readonly exp: TheoExpression; readonly sw: number; readonly es: number }> = ({ exp, sw, es }) => {
  if (exp === "tired")
    return (
      <g>
        {[-14 + es, 14 + es].map((ex) => (
          <g key={ex}>
            <path d={`M ${ex - 7} ${HEAD_Y - 6} Q ${ex} ${HEAD_Y - 1} ${ex + 7} ${HEAD_Y - 6}`} fill="#ffffff" stroke={INK} strokeWidth={sw * 0.9} />
            <path d={`M ${ex - 6} ${HEAD_Y + 6} Q ${ex} ${HEAD_Y + 9} ${ex + 6} ${HEAD_Y + 6}`} fill="none" stroke="#9aa3ad" strokeWidth={sw * 0.8} />
          </g>
        ))}
      </g>
    );
  if (exp === "wired")
    return (
      <g>
        {[-14 + es, 14 + es].map((ex) => (
          <g key={ex}>
            <circle cx={ex} cy={HEAD_Y - 2} r={7.5} fill="#ffffff" stroke={INK} strokeWidth={sw * 0.8} />
            <circle cx={ex} cy={HEAD_Y - 2} r={3} fill={INK} stroke="none" />
          </g>
        ))}
      </g>
    );
  return null;
};

export interface TheoProps extends Omit<Look, "expression"> {
  readonly expression?: TheoExpression;
  /** Night clothes (pyjamas) instead of the day shirt. */
  readonly pj?: boolean;
}

const Theo0: React.FC<TheoProps> = ({ expression = "neutral", pj = false, x, y, scale = 1.5, facing = 1, sitting = false, walkPhase, opacity = 1, ...rest }) => {
  if (opacity <= 0 || scale < 0.01) return null;
  const sw = 2.2 / scale;
  const bob = (walkPhase !== undefined ? -Math.abs(Math.sin(walkPhase)) * 5 : 0) + (sitting ? 70 : 0);
  const es = rest.hold ? facing * 1.5 : facing * 4;
  const base: Expression = expression === "tired" ? "sad" : expression === "wired" ? "worried" : expression;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <ToonCore
        x={0}
        y={0}
        scale={scale}
        facing={facing}
        sitting={sitting}
        walkPhase={walkPhase}
        body="shirt"
        color={pj ? THEO.pyjama : THEO.shirt}
        trousers={pj ? THEO.pyjamaLegs : THEO.trousers}
        shoes={THEO.shoes}
        hair="curly"
        hairColor={THEO.hair}
        headShape="wide"
        expression={base}
        {...rest}
      />
      <g transform={`translate(0 ${bob * scale}) scale(${scale})`}>
        <TheoFace exp={expression} sw={sw} es={es} />
      </g>
    </g>
  );
};
export const Theo = layered("cast", Theo0);

/** Lays a standing figure flat on its back on the floor. `floor` = the y of the surface it lies on; x = the hips.
 *  head = -1 puts the head to the left. `roll` (degrees) tilts it a little (tossing and turning). */
export const Lying: React.FC<{ readonly x: number; readonly floor: number; readonly scale: number; readonly head?: 1 | -1; readonly roll?: number; readonly children: (p: { x: number; y: number; scale: number }) => React.ReactNode }> = ({
  x,
  floor,
  scale,
  head = -1,
  roll = 0,
  children,
}) => {
  // Standing figure: feet at (0,0), hips at about y = -150·s. Rotate so the body runs along the floor; lift it by the
  // body's half-thickness so the back rests on the surface.
  const lift = 46 * scale;
  return (
    <g transform={`translate(${x} ${floor - lift}) rotate(${(head === -1 ? -90 : 90) + roll}) translate(0 ${150 * scale})`}>
      {children({ x: 0, y: 0, scale })}
    </g>
  );
};

// ------------------------------------------------------------------ the 2016 Brown University scientists (name tags only)
const Tamaki0: React.FC<Look> = (p) => <ToonCore body="dress" labcoat color={PAL.sky} hair="bob" hairColor="#1f1a17" headShape="oval" {...p} />;
export const Tamaki = layered("cast", Tamaki0);
const Sasaki0: React.FC<Look> = (p) => <ToonCore body="dress" labcoat color={PAL.sage} hair="bun" hairColor="#2b1d18" glasses headShape="round" {...p} />;
export const Sasaki = layered("cast", Sasaki0);

// ------------------------------------------------------------------ sleep-lab volunteers
const VOLS: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape" | "beard">[] = [
  { body: "hoodie", color: PAL.mustard, trousers: PAL.navy, hair: "spiky", hairColor: "#3b2a20", headShape: "square" },
  { body: "dress", color: PAL.coral, hair: "lowpony", hairColor: "#8a5a2b", headShape: "oval" },
  { body: "shirt", color: PAL.teal, trousers: "#4a4e69", hair: "swoop", hairColor: "#1f1a17", headShape: "round", beard: true },
];
const Volunteer0: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <ToonCore {...VOLS[n % VOLS.length]} {...p} />;
export const Volunteer = layered("cast", Volunteer0);

// ------------------------------------------------------------------ Name tag + custom cast wrapper
const NameTag0: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly sub?: string; readonly w?: number }> = ({ x, y, name, sub, w }) => {
  const width = w ?? Math.max(180, Math.max(name.length, (sub ?? "").length * 0.8) * 19 + 44);
  const h = sub ? 84 : 56;
  return (
    <g>
      <rect x={x - width / 2} y={y - h / 2} width={width} height={h} rx={12} fill={PAL.paper} {...O} strokeWidth={2.2} />
      <text x={x} y={y + (sub ? -6 : 11)} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={32} fill={INK} stroke="none">
        {name}
      </text>
      {sub && (
        <text x={x} y={y + 28} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={24} fill={PAL.blue} stroke="none">
          {sub}
        </text>
      )}
    </g>
  );
};
export const NameTag = layered("overlay", NameTag0);

export const CastG: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => <L kind="cast">{children}</L>;
