// Cast for "What Happens If You Never Brush Your Teeth Again" (Story 15).
// OWEN is the lead ("you" in the experiment): ~30, mint-green collared shirt, navy trousers, messy ginger hair.
//   Supports `teeth` stage ("clean" | "dull" | "tartar" | "redgums" | "gaps"), `closedSmile`, `handOverMouth`,
//   and expressions incl. tired / smug / worried / embarrassed / wince.
// NINA is Owen's coworker/friend: coral fitted dress, bob hair.
// HOPKINS (1920s ad man): bowler hat, round glasses, waistcoat. LOE: Harald Löe, white lab coat.
// STUDENTS (3 variants), LEEUWENHOEK (17th-c. curly wig, dark coat, brass microscope), HUNTER-GATHERER (man + woman), MOUSE.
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

// ------------------------------------------------------------------ Owen (the lead)
export type TeethStage = "clean" | "dull" | "tartar" | "redgums" | "gaps";
export type OwenExpression = Expression | "tired" | "embarrassed" | "wince";

export const OWEN = {
  shirt: "#6ec4a7",
  trousers: PAL.navy,
  hair: "#c85a28",
  shoes: "#4a3b33",
} as const;

const mapOwenExpr = (exp: OwenExpression): Expression => {
  if (exp === "tired") return "sad";
  if (exp === "embarrassed") return "worried";
  if (exp === "wince") return "worried";
  return exp;
};

const HEAD_Y = -318;

/** Owen's mouth overlay for teeth states, closedSmile, or wince/tired face adjustments. Drawn in Owen's local head space (centred at es, HEAD_Y). */
const OwenMouth: React.FC<{
  readonly teeth?: TeethStage;
  readonly closedSmile?: boolean;
  readonly exp: OwenExpression;
  readonly sw: number;
  readonly es: number;
}> = ({ teeth, closedSmile, exp, sw, es }) => {
  // Skin patch over core Toon's default mouth when we draw a custom mouth
  const coverSkin = (teeth !== undefined || closedSmile || exp === "embarrassed" || exp === "wince" || exp === "tired");
  const gumColor =
    teeth === "redgums" || teeth === "gaps" ? "#d94b43" : teeth === "tartar" ? "#e37b73" : "#f2a0a0";
  const toothColor =
    teeth === "clean" ? "#ffffff" : teeth === "dull" ? "#efe2b4" : "#e3cf8e";

  return (
    <g>
      {/* Tired upper-lid droop + under-eye shadows */}
      {exp === "tired" && (
        <g>
          {[-14 + es, 14 + es].map((ex) => (
            <g key={ex}>
              <path d={`M ${ex - 7} ${HEAD_Y - 6} Q ${ex} ${HEAD_Y - 1} ${ex + 7} ${HEAD_Y - 6}`} fill="#ffffff" stroke={INK} strokeWidth={sw * 0.9} />
              <path d={`M ${ex - 6} ${HEAD_Y + 6} Q ${ex} ${HEAD_Y + 9} ${ex + 6} ${HEAD_Y + 6}`} fill="none" stroke="#9aa3ad" strokeWidth={sw * 0.8} />
            </g>
          ))}
        </g>
      )}

      {/* Wince tightly squinted >< eyes */}
      {exp === "wince" && (
        <g>
          {[-14 + es, 14 + es].map((ex, idx) => (
            <g key={ex}>
              <circle cx={ex} cy={HEAD_Y - 2} r={8} fill="#ffffff" stroke="none" />
              <path
                d={idx === 0 ? `M ${ex - 6} ${HEAD_Y - 7} L ${ex + 5} ${HEAD_Y - 2} L ${ex - 6} ${HEAD_Y + 3}` : `M ${ex + 6} ${HEAD_Y - 7} L ${ex - 5} ${HEAD_Y - 2} L ${ex + 6} ${HEAD_Y + 3}`}
                fill="none"
                stroke={INK}
                strokeWidth={sw * 1.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {/* small pain zig-zag by cheek */}
          <path d={`M ${28 + es} ${HEAD_Y + 8} L ${38 + es} ${HEAD_Y + 2} L ${34 + es} ${HEAD_Y + 14} L ${46 + es} ${HEAD_Y + 10}`} fill="none" stroke={PAL.coral} strokeWidth={sw * 1.1} strokeLinecap="round" />
        </g>
      )}

      {/* Custom mouth */}
      <g transform={`translate(${es} ${HEAD_Y})`}>
        {coverSkin && <ellipse cx={0} cy={23} rx={16} ry={10} fill="#ffffff" stroke="none" />}

        {teeth ? (
          <g>
            {/* Outer smile opening */}
            <path d="M -17 13 Q 0 11 17 13 Q 16 33 0 34 Q -16 33 -17 13 Z" fill={gumColor} stroke={INK} strokeWidth={sw * 0.95} />
            {/* Upper teeth row */}
            <path d="M -14 15 Q 0 14 14 15 L 13 23 Q 0 24 -13 23 Z" fill={toothColor} stroke={INK} strokeWidth={sw * 0.65} />
            {/* Lower teeth row */}
            <path d="M -12 24 Q 0 25 12 24 L 11 30 Q 0 31 -11 30 Z" fill={toothColor} stroke={INK} strokeWidth={sw * 0.65} />
            {/* Tooth dividers */}
            {[-7, 0, 7].map((tx) => (
              <path key={tx} d={`M ${tx} 15 L ${tx} 23 M ${tx} 24 L ${tx} 30`} stroke={INK} strokeWidth={sw * 0.45} />
            ))}
            {/* Dull film tint */}
            {teeth === "dull" && (
              <path d="M -13 15 Q 0 14 13 15 L 13 18 Q 0 19 -13 18 Z" fill="#dfd090" opacity={0.65} stroke="none" />
            )}
            {/* Tartar crust at gumline */}
            {(teeth === "tartar" || teeth === "redgums" || teeth === "gaps") && (
              <g stroke="none">
                <path d="M -14 15 Q -7 19 -2 16 Q 4 20 13 15 L 13 18 Q 4 22 -2 18 Q -7 21 -14 18 Z" fill="#c98d2b" />
                <path d="M -11 28 Q -4 25 3 28 Q 8 25 11 28 L 11 30 Q 0 31 -11 30 Z" fill="#b87b22" />
              </g>
            )}
            {/* Dark gaps / missing teeth */}
            {teeth === "gaps" && (
              <g stroke="none">
                <rect x={-11} y={15} width={5} height={8} fill="#2a1d1d" rx={1} />
                <rect x={4} y={24} width={6} height={6} fill="#2a1d1d" rx={1} />
              </g>
            )}
            {/* Re-stroke outer mouth rim for crispness */}
            <path d="M -17 13 Q 0 11 17 13 Q 16 33 0 34 Q -16 33 -17 13 Z" fill="none" stroke={INK} strokeWidth={sw * 0.95} />
          </g>
        ) : closedSmile || exp === "embarrassed" ? (
          <g fill="none" stroke={INK} strokeWidth={sw * 1.05} strokeLinecap="round">
            <path d="M -15 21 Q 0 25 15 21" />
            <path d="M -16 18 L -14 24 M 16 18 L 14 24" strokeWidth={sw * 0.85} />
          </g>
        ) : exp === "wince" ? (
          <path d="M -13 24 L -7 20 L -2 25 L 4 20 L 9 25 L 13 21" fill="none" stroke={INK} strokeWidth={sw * 1.1} strokeLinecap="round" strokeLinejoin="round" />
        ) : exp === "tired" ? (
          <path d="M -10 25 Q 0 21 10 25" fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" />
        ) : null}
      </g>
    </g>
  );
};

export interface OwenProps extends Omit<Look, "expression" | "x" | "y"> {
  readonly x: number;
  readonly y: number;
  readonly expression?: OwenExpression;
  readonly teeth?: TeethStage;
  readonly closedSmile?: boolean;
  readonly handOverMouth?: boolean;
}

const Owen0: React.FC<OwenProps> = ({
  expression = "neutral",
  teeth,
  closedSmile = false,
  handOverMouth = false,
  x,
  y,
  scale = 1.5,
  facing = 1,
  sitting = false,
  walkPhase,
  opacity = 1,
  ...rest
}) => {
  if (opacity <= 0 || scale < 0.01) return null;
  const sw = 2.2 / scale;
  const walking = walkPhase !== undefined;
  const bob = (walking ? -Math.abs(Math.sin(walkPhase ?? 0)) * 5 : 0) + (sitting ? 70 : 0);
  const es = rest.hold ? facing * 1.5 : facing * 4;
  const blush = rest.blush ?? (expression === "embarrassed" ? 0.7 : 0);
  const sweat = rest.sweat ?? (expression === "wince" ? 1 : 0);
  const baseExpr = mapOwenExpr(expression);
  const clipId = `owen-hom-${Math.round(x)}-${Math.round(y)}`;

  const toon = (
    <ToonCore
      x={0}
      y={0}
      scale={scale}
      facing={facing}
      sitting={sitting}
      walkPhase={walkPhase}
      opacity={1}
      body="shirt"
      color={OWEN.shirt}
      trousers={OWEN.trousers}
      shoes={OWEN.shoes}
      hair="messy"
      hairColor={OWEN.hair}
      headShape="oval"
      expression={baseExpr}
      blush={blush}
      sweat={sweat}
      {...rest}
      rightArm={handOverMouth ? 90 : rest.rightArm}
    />
  );

  // Hand-over-mouth: clip out ToonCore's horizontal right arm (x > 46.5, y in [-280, -215]) and draw bent right arm + Hand at the mouth
  const elbowX = 56;
  const elbowY = -212;
  const wristX = es + 8;
  const wristY = HEAD_Y + 26;
  const handDir = (Math.atan2(wristX - elbowX, wristY - elbowY) * 180) / Math.PI;

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {handOverMouth ? (
        <>
          <defs>
            <clipPath id={clipId}>
              <path
                clipRule="evenodd"
                d={`M ${-400 * scale} ${-600 * scale} H ${400 * scale} V ${120 * scale} H ${-400 * scale} Z M ${46.5 * scale} ${(-282 + bob) * scale} H ${240 * scale} V ${(-215 + bob) * scale} H ${46.5 * scale} Z`}
              />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clipId})`}>{toon}</g>
        </>
      ) : (
        toon
      )}

      {/* Custom mouth / teeth / expressions on Owen's head */}
      <g transform={`translate(0 ${bob * scale}) scale(${scale})`}>
        <OwenMouth teeth={teeth} closedSmile={closedSmile} exp={expression} sw={sw} es={es} />
      </g>

      {/* Bent right arm + Hand over mouth (drawn last so it sits in front of the mouth) */}
      {handOverMouth && (
        <g transform={`translate(0 ${bob * scale}) scale(${scale})`} stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d={`M 34 -252 L ${elbowX} ${elbowY} L ${wristX} ${wristY}`} strokeWidth={15 + 2 * sw} />
          <path d={`M 34 -252 L ${elbowX} ${elbowY} L ${wristX} ${wristY}`} stroke={OWEN.shirt} strokeWidth={15} />
          <Hand x={wristX} y={wristY} dir={handDir} side={1} k={1.15} sw={sw} />
          {/* sleeve cap re-drawn over shoulder joint */}
          <path d="M 18 -268 Q 44 -268 46 -242 Q 40 -230 28 -236 Z" fill={OWEN.shirt} strokeWidth={sw} />
        </g>
      )}
    </g>
  );
};
export const Owen = layered("cast", Owen0);

// ------------------------------------------------------------------ Nina (Owen's friend / coworker)
const Nina0: React.FC<Look> = (p) => (
  <ToonCore
    body="dress"
    color={PAL.coral}
    hair="bob"
    hairColor="#2b1d18"
    earrings={PAL.paper}
    headShape="round"
    {...p}
  />
);
export const Nina = layered("cast", Nina0);

// ------------------------------------------------------------------ Claude Hopkins (1920s ad man — bowler hat, round glasses, waistcoat)
const Hopkins0: React.FC<Look> = (p) => {
  const s = p.scale ?? 1.5;
  const op = p.opacity ?? 1;
  if (op <= 0 || s < 0.01) return null;
  const sw = 2.2 / s;
  const walking = p.walkPhase !== undefined;
  const bob = (walking ? -Math.abs(Math.sin(p.walkPhase ?? 0)) * 5 : 0) + (p.sitting ? 70 : 0);
  const g = `translate(${p.x} ${p.y + bob * s}) scale(${(p.facing ?? 1) * s} ${s})`;
  return (
    <g>
      <ToonCore
        body="shirt"
        color="#f4f1e8"
        trousers="#3d405b"
        hair="short"
        hairColor="#6b5a4a"
        glasses
        headShape="square"
        {...p}
      />
      <g transform={g} opacity={op} {...O} strokeWidth={sw}>
        {/* waistcoat + pocket watch chain (drawn behind arms? Drawn tightly on chest) */}
        {!p.crossedArms && !p.hold && (
          <g>
            <path d="M -28 -262 L -10 -230 L 0 -240 L 10 -230 L 28 -262 L 36 -250 L 35 -168 Q 0 -162 -35 -168 L -36 -250 Z" fill="#4a4e69" />
            <path d="M -8 -248 L 8 -248 L 5 -220 L 0 -212 L -5 -220 Z" fill={PAL.coral} />
            <path d="M -22 -194 Q 0 -178 22 -194" fill="none" stroke={PAL.mustard} strokeWidth={sw * 1.2} />
          </g>
        )}
        {/* bowler hat covering the full crown */}
        <path d={`M ${-56} ${HEAD_Y - 22} Q 0 ${HEAD_Y - 12} ${56} ${HEAD_Y - 22}`} fill="none" strokeWidth={sw * 2.8} />
        <path d={`M ${-42} ${HEAD_Y - 22} Q ${-44} ${HEAD_Y - 76} 0 ${HEAD_Y - 76} Q ${44} ${HEAD_Y - 76} ${42} ${HEAD_Y - 22} Z`} fill="#2d3142" />
        <path d={`M ${-42} ${HEAD_Y - 28} L ${42} ${HEAD_Y - 28}`} stroke={PAL.mustard} strokeWidth={sw * 2.2} />
      </g>
    </g>
  );
};
export const Hopkins = layered("cast", Hopkins0);

// ------------------------------------------------------------------ Harald Löe (1965 Aarhus scientist, white lab coat)
const Loe0: React.FC<Look> = (p) => (
  <ToonCore
    body="shirt"
    labcoat
    color={PAL.blue}
    trousers={PAL.navy}
    hair="swoop"
    hairColor="#8c7a6b"
    glasses
    headShape="square"
    {...p}
  />
);
export const Loe = layered("cast", Loe0);

// ------------------------------------------------------------------ Dental-student volunteers (3 variants)
const STUDENTS: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "glasses" | "headShape">[] = [
  { body: "shirt", color: PAL.mustard, trousers: PAL.navy, hair: "spiky", hairColor: "#3b2a20", headShape: "square" },
  { body: "dress", color: PAL.sage, hair: "lowpony", hairColor: "#8a5a2b", headShape: "oval" },
  { body: "shirt", color: PAL.sky, trousers: "#4a4e69", hair: "curly", hairColor: "#1f1a17", glasses: true, headShape: "round" },
];
const Student0: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => (
  <ToonCore {...STUDENTS[n % STUDENTS.length]} {...p} />
);
export const Student = layered("cast", Student0);

// ------------------------------------------------------------------ Antonie van Leeuwenhoek (17th-c. Delft, curly wig, long dark coat to knees, wide white flat collar/bands, brass microscope)
const Leeuwenhoek0: React.FC<Look & { readonly microscope?: boolean }> = ({ microscope = true, ...p }) => {
  const s = p.scale ?? 1.5;
  const op = p.opacity ?? 1;
  if (op <= 0 || s < 0.01) return null;
  const sw = 2.2 / s;
  const walking = p.walkPhase !== undefined;
  const bob = (walking ? -Math.abs(Math.sin(p.walkPhase ?? 0)) * 5 : 0) + (p.sitting ? 70 : 0);
  const g = `translate(${p.x} ${p.y + bob * s}) scale(${(p.facing ?? 1) * s} ${s})`;
  const wigC = "#4a2c1d";
  const coatC = "#24293a";
  const scope = microscope ? (
    <g {...O} strokeWidth={sw}>
      <rect x={-12} y={-24} width={24} height={40} rx={4} fill="#d4a23a" />
      <circle cx={0} cy={-6} r={5} fill="#bfe6f5" />
      <path d="M 0 16 L 0 28" stroke="#d4a23a" strokeWidth={sw * 2} />
    </g>
  ) : undefined;

  return (
    <g>
      {/* 17th-c. curly side-wig locks behind neck/head (neck stays visible in front) */}
      <g transform={g} opacity={op} {...O} strokeWidth={sw}>
        {[-1, 1].map((side) =>
          [-328, -308, -288, -268].map((cy, j) => (
            <circle key={`${side}-${j}`} cx={side * (44 + (j % 2) * 4)} cy={cy} r={16} fill={wigC} />
          )),
        )}
      </g>
      {/* Base toon with hoodie body (no modern lapels, no buttons), deep scholar coat color */}
      <ToonCore
        body="hoodie"
        color={coatC}
        trousers="#191c28"
        shoes="#12141c"
        hair="curly"
        hairColor={wigC}
        headShape="oval"
        rightItem={p.rightItem ?? scope}
        {...p}
      />
      {/* 17th-century attire details: long dark coat skirt to knees + wide white flat collar (falling bands) */}
      <g transform={g} opacity={op} {...O} strokeWidth={sw}>
        {/* Long dark coat skirts to the knees (y = -112) */}
        {!p.sitting ? (
          <g>
            <path
              d="M -37 -172 L 37 -172 L 44 -112 Q 0 -105 -44 -112 Z"
              fill={coatC}
            />
            {/* Center coat seam */}
            <path d="M 0 -170 L 0 -112" strokeWidth={sw * 0.9} />
          </g>
        ) : (
          <g>
            <path
              d="M -37 -172 L 37 -172 L 72 -136 L -72 -136 Z"
              fill={coatC}
            />
          </g>
        )}

        {/* Wide white flat collar across shoulders + falling bands */}
        <g>
          {/* Shoulder collar band */}
          <path
            d="M -32 -266 Q 0 -272 32 -266 L 30 -254 Q 0 -260 -30 -254 Z"
            fill={PAL.paper}
          />
          {/* Left falling band tab */}
          <path
            d="M -18 -260 L -3 -260 L -3 -216 L -19 -216 Z"
            fill={PAL.paper}
          />
          {/* Right falling band tab */}
          <path
            d="M 3 -260 L 18 -260 L 19 -216 L 3 -216 Z"
            fill={PAL.paper}
          />
        </g>
      </g>
    </g>
  );
};
export const Leeuwenhoek = layered("cast", Leeuwenhoek0);

// ------------------------------------------------------------------ Hunter-gatherers (Stone Age: man = hide top + trousers, woman = hide dress)
const HunterGatherer0: React.FC<Look & { readonly variant?: "man" | "woman" }> = ({ variant = "man", ...p }) =>
  variant === "man" ? (
    <ToonCore
      body="hide"
      color="#a8794c"
      trousers="#6e4e30"
      shoes="#543b24"
      hair="messy"
      hairColor="#2b1d18"
      beard
      headShape="square"
      {...p}
    />
  ) : (
    <ToonCore
      body="tunic"
      color="#b68556"
      shoes="#543b24"
      hair="long"
      hairColor="#3b2a20"
      headShape="oval"
      {...p}
    />
  );
export const HunterGatherer = layered("cast", HunterGatherer0);

// ------------------------------------------------------------------ Lab mouse (Dominy 2019), side view facing right, feet at (x, y)
const Mouse0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly run?: number; readonly facing?: 1 | -1; readonly happy?: boolean; readonly o?: number }> = ({ x, y, s = 1, run, facing = 1, happy, o = 1 }) => {
  if (o <= 0.01) return null;
  const sw = 2.2 / s;
  const k = run === undefined ? 0 : Math.sin(run);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * facing} ${s})`} opacity={o} {...O} strokeWidth={sw}>
      <path d={`M -58 -20 Q -96 -30 -110 ${-6 + 6 * k}`} fill="none" stroke="#e8a0a8" strokeWidth={4} />
      {[-30, 20].map((lx, i) => (
        <path key={lx} d={`M ${lx} -10 L ${lx + (i ? k : -k) * 8} 0`} fill="none" strokeWidth={4} />
      ))}
      <ellipse cx={-6} cy={-30} rx={56} ry={30} fill="#e9e4dc" />
      <path d="M 40 -44 Q 76 -34 70 -22 Q 56 -12 38 -16 Z" fill="#e9e4dc" />
      <circle cx={30} cy={-58} r={16} fill="#f2c4c8" />
      <circle cx={52} cy={-34} r={3.4} fill={INK} stroke="none" />
      <circle cx={71} cy={-24} r={4} fill="#e8a0a8" />
      {happy && <path d="M 52 -20 Q 58 -16 64 -20" fill="none" />}
    </g>
  );
};
export const Mouse = layered("cast", Mouse0);

// ------------------------------------------------------------------ Generic coworkers / crowd adults (each distinct hair)
const CROWD: readonly Pick<ToonProps, "body" | "color" | "trousers" | "hair" | "hairColor" | "headShape" | "beard">[] = [
  { body: "shirt", color: PAL.orange, trousers: PAL.navy, hair: "curly", hairColor: "#5a4030", headShape: "square" },
  { body: "dress", color: PAL.sky, hair: "lowpony", hairColor: "#2b1d18", headShape: "oval" },
  { body: "shirt", color: PAL.blue, trousers: "#3d405b", hair: "short", hairColor: "#3b2a20", headShape: "square", beard: true },
  { body: "dress", color: PAL.mustard, hair: "curlybob", hairColor: "#6b3e22", headShape: "wide" },
];
const Person0: React.FC<Look & { readonly n?: number }> = ({ n = 0, ...p }) => <ToonCore {...CROWD[n % CROWD.length]} {...p} />;
export const Person = layered("cast", Person0);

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
