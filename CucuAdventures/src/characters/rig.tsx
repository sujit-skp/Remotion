// Traced-character rig (Story 10 on): characters vectorised from the user's own 2D reference art
// (vtracer, one SVG layer per body part, hidden edges inpainted), shown exactly as drawn, moved by rotating each
// part about its pivot. Faces act through overlays drawn in the reference's own coordinates and colours:
// lids (blink / sleep / squint), redrawn pupils (look), brows, mouths (talk, O, frown, grin).
// Pipeline + how to re-trace: src/characters/traced/README.md.
import React, { useId } from "react";

export type PartData = { name: string; pivot: number[]; x: number; y: number; svg: string; sides?: Record<string, { fill: string; line: string }>; fill?: string; line?: string; lw?: number };
export type TracedView = { w: number; h: number; parts: PartData[] };
export type PartPose = { rot?: number; dx?: number; dy?: number; sy?: number; hide?: boolean };

/** One traced view, back-to-front, each part posed about its pivot; `over[name]` is drawn with (on top of) that part. */
/** `showSides`: arms that are raised, so the body draws its own side edge under them (exported by the cutter). */
export const RigView: React.FC<{ view: TracedView; pose?: Record<string, PartPose>; over?: Record<string, React.ReactNode>; order?: string[]; showSides?: string[]; under?: React.ReactNode }> = ({ view, pose = {}, over = {}, order, showSides = [], under }) => {
  const parts = order ? order.map((n) => view.parts.find((p) => p.name === n)!).filter(Boolean) : view.parts;
  return (
    <g>
      {under}
      {parts.map((p) => {
        const q = pose[p.name] ?? {};
        if (q.hide) return over[p.name] ? <g key={p.name}>{over[p.name]}</g> : null;
        const [px, py] = p.pivot;
        const tf = `translate(${q.dx ?? 0} ${q.dy ?? 0}) rotate(${q.rot ?? 0} ${px} ${py})${q.sy ? ` translate(0 ${py}) scale(1 ${q.sy}) translate(0 ${-py})` : ""}`;
        return (
          <g key={p.name} transform={tf}>
            <g transform={`translate(${p.x} ${p.y})`} dangerouslySetInnerHTML={{ __html: p.svg }} />
            {p.sides &&
              showSides.map((a) =>
                p.sides?.[a] ? (
                  <g key={a}>
                    <path d={p.sides[a].fill} fill={p.fill} />
                    <path d={p.sides[a].line} fill="none" stroke={p.line} strokeWidth={p.lw} strokeLinecap="round" strokeLinejoin="round" />
                  </g>
                ) : null,
              )}
            {over[p.name]}
          </g>
        );
      })}
    </g>
  );
};

// ------------------------------------------------------------------ face overlays
export type EyeSpec = {
  c: [number, number]; // eye centre
  rx: number; // the white's radii (the overlay stays inside the traced outline)
  ry: number;
  iris: [number, number]; // iris centre in the reference
  ir: number; // iris radius (x); iry = vertical radius if oval
  iry?: number;
  pr: number; // pupil radius
  hl: [number, number]; // highlight centre
  hr: number;
  lidR: [number, number]; // radii of the lid patch that hides the whole eye
};
export type FaceSpec = {
  face: string; // fur colour around the eyes/brows
  muzzle: string; // colour around the mouth
  line: string; // dark line colour (lashes, mouth)
  white: string;
  iris?: string; // if no iris ring (mouse) leave undefined
  pupil: string;
  brow: string;
  eyes: EyeSpec[];
  brows: { c: [number, number]; w: number; h: number; patch: [number, number] }[];
  mouth: { c: [number, number]; w: number; patch: [number, number]; top: number; side?: boolean };
  nose: [number, number]; // bottom of the nose (mouth line starts here)
  lw: number; // line width
  tongue: string;
  inside: string;
};

export type EyeMode = "open" | "closed" | "happy";
export type MouthMode = "traced" | "open" | "O" | "frown" | "frownOpen" | "grin" | "chew";
export type Expr = {
  eye?: EyeMode;
  lid?: number; // upper lid 0..1 (squint / tired)
  lidTilt?: number; // degrees, + = inner end up (worried), - = inner end down (cross)
  pupil?: number; // pupil size multiplier (0.7 = scared)
  look?: [number, number];
  brow?: { rot: number; dy: number } | null; // rot: + = inner end up
  mouth?: MouthMode;
  open?: number;
  tear?: boolean;
  blush?: number;
};

/** The face overlay for one view: everything here sits exactly on the traced face. */
export const FaceOverlay: React.FC<{ spec: FaceSpec; expr: Expr; blinkShut?: boolean; talk?: number; side?: boolean }> = ({ spec, expr, blinkShut = false, talk = 0, side = false }) => {
  const id = useId().replace(/:/g, "");
  const F = spec;
  const eyeMode: EyeMode = blinkShut && (expr.eye ?? "open") === "open" ? "closed" : expr.eye ?? "open";
  const look = expr.look ?? [0, 0];
  const redrawPupil = eyeMode === "open" && (look[0] !== 0 || look[1] !== 0 || (expr.pupil ?? 1) !== 1);
  const lid = expr.lid ?? 0;
  // mouth: talking opens it over the expression's own shape
  let mouth: MouthMode = expr.mouth ?? "traced";
  let open = expr.open ?? 0.5;
  if (talk > 0.04 && mouth !== "chew") {
    mouth = mouth === "frown" || mouth === "frownOpen" ? "frownOpen" : mouth === "O" ? "O" : "open";
    open = Math.max(mouth === "O" ? open : 0, 0.25 + talk * 0.75);
  }
  const eyes = F.eyes.map((e, i) => {
    const m = F.eyes.length === 1 ? 1 : i === 0 ? -1 : 1; // -1 = viewer-left eye
    const cid = `${id}e${i}`;
    if (eyeMode === "closed" || eyeMode === "happy") {
      const up = eyeMode === "happy";
      return (
        <g key={i}>
          <ellipse cx={e.c[0]} cy={e.c[1]} rx={e.lidR[0]} ry={e.lidR[1]} fill={F.face} />
          <path
            d={up ? `M ${e.c[0] - e.rx * 0.85} ${e.c[1] + e.ry * 0.25} Q ${e.c[0]} ${e.c[1] - e.ry * 0.75} ${e.c[0] + e.rx * 0.85} ${e.c[1] + e.ry * 0.25}` : `M ${e.c[0] - e.rx * 0.9} ${e.c[1] - e.ry * 0.05} Q ${e.c[0]} ${e.c[1] + e.ry * 0.6} ${e.c[0] + e.rx * 0.9} ${e.c[1] - e.ry * 0.05}`}
            fill="none"
            stroke={F.line}
            strokeWidth={F.lw * 1.25}
            strokeLinecap="round"
          />
        </g>
      );
    }
    const ps = expr.pupil ?? 1;
    const ix = e.iris[0] + look[0] * e.rx * 0.35;
    const iy = e.iris[1] + look[1] * e.ry * 0.3;
    const tilt = (expr.lidTilt ?? 0) * -m;
    const lidY = e.c[1] - e.ry + lid * 2 * e.ry;
    return (
      <g key={i}>
        <clipPath id={cid}>
          <ellipse cx={e.c[0]} cy={e.c[1]} rx={e.rx} ry={e.ry} />
        </clipPath>
        <g clipPath={`url(#${cid})`}>
          {redrawPupil && (
            <g>
              <ellipse cx={e.c[0]} cy={e.c[1]} rx={e.rx} ry={e.ry} fill={F.white} />
              {F.iris && <ellipse cx={ix} cy={iy} rx={e.ir * ps} ry={(e.iry ?? e.ir) * ps} fill={F.iris} stroke={F.line} strokeWidth={F.lw * 0.5} />}
              <ellipse cx={ix} cy={iy} rx={e.pr * ps} ry={(e.pr * (e.iry ?? e.ir)) / e.ir * ps} fill={F.pupil} />
              <circle cx={e.hl[0] + (ix - e.iris[0])} cy={e.hl[1] + (iy - e.iris[1])} r={e.hr * Math.max(0.8, ps)} fill="#ffffff" />
            </g>
          )}
          {lid > 0.01 && (
            <g transform={`rotate(${tilt} ${e.c[0]} ${e.c[1]})`}>
              <rect x={e.c[0] - e.rx * 2} y={e.c[1] - e.ry * 2} width={e.rx * 4} height={lidY - (e.c[1] - e.ry * 2)} fill={F.face} />
              <line x1={e.c[0] - e.rx * 2} y1={lidY} x2={e.c[0] + e.rx * 2} y2={lidY} stroke={F.line} strokeWidth={F.lw} />
            </g>
          )}
        </g>
      </g>
    );
  });
  const brows =
    expr.brow &&
    F.brows.map((b, i) => {
      const m = F.brows.length === 1 ? 1 : i === 0 ? -1 : 1;
      const rot = expr.brow!.rot * m * (side ? -1 : 1);
      return (
        <g key={i}>
          <ellipse cx={b.c[0]} cy={b.c[1]} rx={b.patch[0]} ry={b.patch[1]} fill={F.face} />
          <g transform={`translate(0 ${expr.brow!.dy}) rotate(${rot} ${b.c[0]} ${b.c[1]})`}>
            <path
              d={`M ${b.c[0] - b.w / 2} ${b.c[1] + b.h * 0.35} Q ${b.c[0]} ${b.c[1] - b.h * 0.9} ${b.c[0] + b.w / 2} ${b.c[1] + b.h * 0.35}`}
              fill="none"
              stroke={F.line}
              strokeWidth={b.h + F.lw * 1.6}
              strokeLinecap="round"
            />
            <path d={`M ${b.c[0] - b.w / 2} ${b.c[1] + b.h * 0.35} Q ${b.c[0]} ${b.c[1] - b.h * 0.9} ${b.c[0] + b.w / 2} ${b.c[1] + b.h * 0.35}`} fill="none" stroke={F.brow} strokeWidth={b.h} strokeLinecap="round" />
          </g>
        </g>
      );
    });
  // mouth
  const M = F.mouth;
  let mouthEl: React.ReactNode = null;
  if (mouth !== "traced") {
    const [cx] = M.c;
    const w = M.w;
    const top = M.top;
    const depth = w * (0.12 + 0.42 * open);
    let d: string;
    if (mouth === "O") d = `M ${cx} ${top - 2} C ${cx + w * 0.22} ${top - 2} ${cx + w * 0.22} ${top + depth} ${cx} ${top + depth} C ${cx - w * 0.22} ${top + depth} ${cx - w * 0.22} ${top - 2} ${cx} ${top - 2} Z`;
    else if (mouth === "frown") d = "";
    else if (mouth === "frownOpen") d = `M ${cx - w * 0.38} ${top + depth * 0.7} C ${cx - w * 0.25} ${top} ${cx + w * 0.25} ${top} ${cx + w * 0.38} ${top + depth * 0.7} C ${cx + w * 0.2} ${top + depth} ${cx - w * 0.2} ${top + depth} ${cx - w * 0.38} ${top + depth * 0.7} Z`;
    else {
      const ww = mouth === "grin" ? w * 0.5 : mouth === "chew" ? w * 0.32 : w * 0.38;
      d = `M ${cx - ww} ${top} Q ${cx} ${top + depth * 0.18} ${cx + ww} ${top} C ${cx + ww} ${top + depth * 0.8} ${cx + ww * 0.5} ${top + depth} ${cx} ${top + depth} C ${cx - ww * 0.5} ${top + depth} ${cx - ww} ${top + depth * 0.8} ${cx - ww} ${top} Z`;
    }
    const mcid = `${id}m`;
    mouthEl = (
      <g>
        <ellipse cx={M.c[0]} cy={M.c[1]} rx={M.patch[0]} ry={M.patch[1]} fill={F.muzzle} />
        {mouth === "frown" ? (
          <path d={`M ${cx - w * 0.3} ${top + w * 0.14} Q ${cx} ${top - w * 0.06} ${cx + w * 0.3} ${top + w * 0.14}`} fill="none" stroke={F.line} strokeWidth={F.lw} strokeLinecap="round" />
        ) : (
          <g>
            <clipPath id={mcid}>
              <path d={d} />
            </clipPath>
            <path d={d} fill={F.inside} />
            <g clipPath={`url(#${mcid})`}>
              {mouth !== "O" && mouth !== "frownOpen" && <ellipse cx={cx} cy={top + depth * 0.95} rx={w * 0.26} ry={depth * 0.38} fill={F.tongue} />}
              {mouth === "chew" && (
                <g fill="#ffffff" stroke={F.line} strokeWidth={F.lw * 0.4}>
                  <rect x={cx - w * 0.16} y={top - 2} width={w * 0.15} height={w * 0.2} rx={w * 0.03} />
                  <rect x={cx + w * 0.01} y={top - 2} width={w * 0.15} height={w * 0.2} rx={w * 0.03} />
                </g>
              )}
            </g>
            <path d={d} fill="none" stroke={F.line} strokeWidth={F.lw} strokeLinejoin="round" />
          </g>
        )}
        {!M.side && <path d={`M ${F.nose[0]} ${F.nose[1]} L ${cx} ${top}`} stroke={F.line} strokeWidth={F.lw} strokeLinecap="round" />}
      </g>
    );
  }
  return (
    <g>
      {mouthEl}
      {brows}
      {eyes}
      {expr.tear && F.eyes[F.eyes.length - 1] && (
        <path
          d={`M ${F.eyes[F.eyes.length - 1].c[0] + F.eyes[0].rx * 0.6} ${F.eyes[F.eyes.length - 1].c[1] + F.eyes[0].ry * 0.9} q ${F.lw * 1.5} ${F.lw * 3} 0 ${F.lw * 4.5} q ${-F.lw * 2} ${-F.lw} 0 ${-F.lw * 4.5} Z`}
          fill="#bfe9ff"
          stroke="#6fb8e0"
          strokeWidth={F.lw * 0.4}
        />
      )}
    </g>
  );
};

/** Soft white rim around a character (put once per svg). */
export const RimDefs: React.FC = () => (
  <defs>
    <filter id="lm-pop" x="-20%" y="-20%" width="140%" height="140%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={4} result="grow" />
      <feGaussianBlur in="grow" stdDeviation={1.2} result="soft" />
      <feFlood floodColor="#ffffff" floodOpacity={0.92} />
      <feComposite in2="soft" operator="in" result="rim" />
      <feMerge>
        <feMergeNode in="rim" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);
