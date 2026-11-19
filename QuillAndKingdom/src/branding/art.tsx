// Quill & Kingdom History: shared drawing pieces (palette, quill, crown, emblem).
// Pure SVG, no Remotion hooks, so every piece can be used in stills, thumbnails and the films.
import React from "react";

export const P = {
  royal: "#2552c4",
  royalDeep: "#14307a",
  royalLight: "#4d7ce8",
  gold: "#f7bd2f",
  goldDeep: "#a86f0c",
  goldLight: "#ffe08a",
  crimson: "#dc3b33",
  crimsonDeep: "#962219",
  cream: "#fff6e0",
  parch: "#f7e8c6",
  parchDeep: "#e2c48a",
  ink: "#2a1d12",
  skin: "#fcdcc2",
  cheek: "#f5a39a",
  shoe: "#6b4226",
} as const;

/** A writing quill. Nib at (x, y); `angle` in degrees, 0 = feather straight up, positive = leaning right. */
export const Quill: React.FC<{ x: number; y: number; len: number; angle?: number; outline?: number }> = ({
  x,
  y,
  len: L,
  angle = 0,
  outline = 1,
}) => {
  const barbs = [0.32, 0.42, 0.52, 0.62, 0.72, 0.82];
  const clip = `quill-${React.useId().replace(/:/g, "")}`;
  const vane = `M 0 ${-0.2 * L} C ${-0.17 * L} ${-0.36 * L} ${-0.18 * L} ${-0.76 * L} 0 ${-L} C ${0.12 * L} ${-0.8 * L} ${0.11 * L} ${-0.4 * L} 0 ${-0.2 * L} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <defs>
        <clipPath id={clip}>
          <path d={vane} />
        </clipPath>
      </defs>
      {/* vane */}
      <path d={vane} fill={P.cream} />
      {/* barbs, kept inside the vane */}
      <g clipPath={`url(#${clip})`} stroke={P.parchDeep} strokeWidth={0.008 * L} strokeLinecap="round">
        {barbs.map((t) => (
          <g key={t}>
            <line x1={0} y1={-t * L} x2={-0.2 * L} y2={-(t + 0.14) * L} />
            <line x1={0} y1={-t * L} x2={0.2 * L} y2={-(t + 0.14) * L} />
          </g>
        ))}
      </g>
      <path d={vane} fill="none" stroke={P.ink} strokeWidth={0.014 * L * outline} strokeLinejoin="round" />
      {/* shaft */}
      <line x1={0} y1={-0.2 * L} x2={0} y2={-0.93 * L} stroke={P.goldDeep} strokeWidth={0.014 * L} strokeLinecap="round" />
      {/* gold collar + ink nib */}
      <rect x={-0.03 * L} y={-0.22 * L} width={0.06 * L} height={0.045 * L} rx={0.01 * L} fill={P.gold} stroke={P.ink} strokeWidth={0.008 * L} />
      <path d={`M ${-0.026 * L} ${-0.175 * L} L ${0.026 * L} ${-0.175 * L} L 0 0 Z`} fill={P.ink} />
    </g>
  );
};

/** A royal crown. (cx, baseY) = bottom centre of the band; `w` = width. */
export const Crown: React.FC<{ cx: number; baseY: number; w: number }> = ({ cx, baseY, w }) => {
  const s = w / 360;
  return (
    <g transform={`translate(${cx} ${baseY}) scale(${s}) translate(0 -100)`} strokeLinejoin="round">
      <path d="M -160 60 L -182 -88 L -92 -8 L 0 -130 L 92 -8 L 182 -88 L 160 60 Z" fill={P.gold} stroke={P.goldDeep} strokeWidth={10} />
      <path d="M -150 40 L -165 -55 L -100 5" fill="none" stroke={P.goldLight} strokeWidth={12} strokeLinecap="round" opacity={0.9} />
      <path d="M -20 -80 L 0 -108" fill="none" stroke={P.goldLight} strokeWidth={12} strokeLinecap="round" opacity={0.9} />
      <rect x={-172} y={42} width={344} height={58} rx={14} fill={P.gold} stroke={P.goldDeep} strokeWidth={10} />
      <circle cx={-105} cy={71} r={15} fill={P.crimson} stroke={P.crimsonDeep} strokeWidth={5} />
      <circle cx={0} cy={71} r={17} fill={P.royal} stroke={P.royalDeep} strokeWidth={5} />
      <circle cx={105} cy={71} r={15} fill={P.crimson} stroke={P.crimsonDeep} strokeWidth={5} />
      {[
        [-182, -88],
        [0, -130],
        [182, -88],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={19} fill={P.goldLight} stroke={P.goldDeep} strokeWidth={8} />
      ))}
    </g>
  );
};

/** The channel emblem: a quill behind a crown on a royal-blue disc with a gold ring. Drawn in a 1024 box. */
export const Emblem: React.FC<{ id?: string }> = ({ id = "em" }) => (
  <g>
    <defs>
      <radialGradient id={`${id}-bg`} cx="0.42" cy="0.36" r="0.75">
        <stop offset="0" stopColor={P.royalLight} />
        <stop offset="0.55" stopColor={P.royal} />
        <stop offset="1" stopColor={P.royalDeep} />
      </radialGradient>
    </defs>
    <circle cx={512} cy={512} r={512} fill={`url(#${id}-bg)`} />
    <circle cx={512} cy={512} r={478} fill="none" stroke={P.gold} strokeWidth={26} />
    <circle cx={512} cy={512} r={446} fill="none" stroke={P.goldLight} strokeWidth={5} opacity={0.55} />
    {/* small stars */}
    {[
      [250, 300, 13],
      [790, 250, 10],
      [800, 720, 12],
      [300, 760, 9],
    ].map(([x, y, r]) => (
      <path
        key={`${x}`}
        d={`M ${x} ${y - r * 2} L ${x + r * 0.5} ${y - r * 0.5} L ${x + r * 2} ${y} L ${x + r * 0.5} ${y + r * 0.5} L ${x} ${y + r * 2} L ${x - r * 0.5} ${y + r * 0.5} L ${x - r * 2} ${y} L ${x - r * 0.5} ${y - r * 0.5} Z`}
        fill={P.goldLight}
        opacity={0.85}
      />
    ))}
    <Quill x={380} y={850} len={660} angle={36} />
    <Crown cx={512} baseY={700} w={500} />
  </g>
);
