import React from "react";
import { AbsoluteFill } from "remotion";
import { Defs } from "../props";
import { Cam, Layer, useView } from "../stage";
import { K, OUT } from "../theme";
import { AppleTree, Backdrop, Barn, FieldState, Fence, Field, Ground, Kitchen, OwlTree, Pond, Sky, Table, Tint, Windmill } from "../world";

export interface SceneProps {
  readonly t: number;
}

export const NO_FIELD: FieldState = { holes: 0, seeds: 0, grow: 0, gold: 0, spread: 0, cut: 0, wind: 0 };
export const GOLD_FIELD: FieldState = { holes: 5, seeds: 5, grow: 1, gold: 1, spread: 1, cut: 0, wind: 0 };

// The whole farm under a camera. `children` go in the world layer, in front of the set; `overlay` is screen space.
export const Farm: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly sky: Sky;
  readonly field?: FieldState;
  readonly door?: number;
  readonly mill?: number;
  readonly hot?: number;
  readonly lean?: number;
  readonly sunX?: number;
  readonly behind?: React.ReactNode; // in the world, behind the set pieces (e.g. a far owl)
  readonly children?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, sky, field = NO_FIELD, door = 0, mill = 0, hot = 0, lean = 0, sunX, behind, children, overlay }) => {
  const v = useView();
  return (
  <AbsoluteFill style={{ backgroundColor: sky.mid }}>
    <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <Backdrop sky={sky} t={t} cam={cam} sunX={sunX} hot={hot} />
      <Layer cam={cam} p={1}>
        <Ground t={t} night={sky.night} />
        {behind}
        <OwlTree t={t} />
        <Field t={t} f={field} />
        <Barn t={t} door={door} />
        <Fence />
        <Pond t={t} />
        <AppleTree t={t} lean={lean} />
        <Windmill t={t} spin={mill} />
        {children}
      </Layer>
      <Tint sky={sky} />
      {overlay}
    </svg>
  </AbsoluteFill>
  );
};

export const KitchenSet: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly oven?: number;
  readonly fire?: number;
  readonly window?: string;
  readonly back?: React.ReactNode; // between the wall and the table (characters)
  readonly onTable?: React.ReactNode; // on and in front of the table
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, oven, fire, window, back, onTable, overlay }) => {
  const v = useView();
  return (
  <AbsoluteFill style={{ backgroundColor: "#ffe7b0" }}>
    <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <Layer cam={cam} p={1}>
        <Kitchen t={t} oven={oven} fire={fire} sky={window} />
        {back}
        <Table />
        {onTable}
      </Layer>
      {overlay}
    </svg>
  </AbsoluteFill>
  );
};

// A comic sunburst panel (for the hook's quick "Not me!" cuts and the title)
export const Burst: React.FC<{ readonly t: number; readonly a: string; readonly b: string; readonly cx?: number; readonly cy?: number }> = ({ t, a, b, cx, cy }) => {
  const v = useView();
  const x = cx ?? v.w / 2;
  const y = cy ?? v.h / 2;
  return (
  <g>
    <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill={a} />
    <g transform={`translate(${x} ${y}) rotate(${t * 8})`}>
      {new Array(16).fill(true).map((_, i) => (
        <path key={i} transform={`rotate(${i * 22.5})`} d="M0 0 L-260 -2400 L260 -2400Z" fill={b} />
      ))}
    </g>
  </g>
  );
};

export const Panel: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: K.wheat }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        {children}
      </svg>
    </AbsoluteFill>
  );
};

// Outline for HTML titles
export const ink = (w: number, col: string = OUT): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${col}`, paintOrder: "stroke fill" });
