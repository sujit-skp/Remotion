// Satellite map shots (VIDEO-RULES §4): a NASA Blue Marble crop (tools/crop_map.py) with overlays placed by
// longitude/latitude, and a slow camera (centre lon/lat + zoom). Overlays are SVG drawn in the map's own pixel
// space, so they stay glued to the land while the camera drifts.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";

export interface MapMeta {
  lonW: number;
  lonE: number;
  latS: number;
  latN: number;
  parallel: number;
  width: number;
  height: number;
}

export type Proj = (lon: number, lat: number) => [number, number];

/** Map pixel position of a lon/lat point (same equirectangular-with-parallel maths as crop_map.py). */
export const projector = (m: MapMeta): Proj => (lon, lat) => [
  ((lon - m.lonW) / (m.lonE - m.lonW)) * m.width,
  ((m.latN - lat) / (m.latN - m.latS)) * m.height,
];

export const SatMap: React.FC<{
  name: string;
  meta: MapMeta;
  /** Camera centre and zoom (1 = the whole crop fits the frame's width). */
  center: [number, number];
  zoom?: number;
  dim?: number;
  children?: (p: Proj, k: number) => React.ReactNode;
}> = ({ name, meta, center, zoom = 1, dim = 0, children }) => {
  const p = projector(meta);
  const fit = 1920 / meta.width; // scale that fits the crop to the frame width
  const k = fit * zoom; // map px -> screen px
  const [cx, cy] = p(center[0], center[1]);
  const tx = 960 - cx * k;
  const ty = 540 - cy * k;
  return (
    <AbsoluteFill style={{ background: "#0b2a55", overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: "0 0" }}>
        <Img src={staticFile(`maps/${name}.jpg`)} style={{ display: "block", width: meta.width, height: meta.height }} />
        <svg
          width={meta.width}
          height={meta.height}
          viewBox={`0 0 ${meta.width} ${meta.height}`}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
        >
          {children?.(p, k)}
        </svg>
      </div>
      {dim > 0 && <AbsoluteFill style={{ background: `rgba(5,10,25,${dim})` }} />}
    </AbsoluteFill>
  );
};

/** SVG path for lon/lat rings (country outlines, regions). */
export const ringsPath = (rings: number[][][], p: Proj) =>
  rings.map((r) => r.map(([lo, la], i) => `${i ? "L" : "M"}${p(lo, la).map((v) => v.toFixed(1)).join(" ")}`).join(" ") + " Z").join(" ");

/** SVG path through lon/lat points (routes, rivers), smoothed with quadratic midpoints. */
export const routePath = (pts: [number, number][], p: Proj) => {
  const q = pts.map(([lo, la]) => p(lo, la));
  let d = `M${q[0][0]} ${q[0][1]}`;
  for (let i = 1; i < q.length - 1; i++) {
    const mx = (q[i][0] + q[i + 1][0]) / 2;
    const my = (q[i][1] + q[i + 1][1]) / 2;
    d += ` Q${q[i][0]} ${q[i][1]} ${mx} ${my}`;
  }
  const last = q[q.length - 1];
  return d + ` L${last[0]} ${last[1]}`;
};

/** A labelled dot (city) — sizes are given in screen pixels and divided by the camera scale k. */
export const City: React.FC<{ p: Proj; k: number; lon: number; lat: number; label: string; dx?: number; dy?: number; font: string }> = ({
  p,
  k,
  lon,
  lat,
  label,
  dx = 14,
  dy = -10,
  font,
}) => {
  const [x, y] = p(lon, lat);
  return (
    <g>
      <circle cx={x} cy={y} r={7 / k} fill="#fff" stroke="#1a1a1a" strokeWidth={2.5 / k} />
      <text
        x={x + dx / k}
        y={y + dy / k}
        fontFamily={font}
        fontSize={34 / k}
        fill="#fff"
        stroke="rgba(0,0,0,0.75)"
        strokeWidth={5 / k}
        paintOrder="stroke"
      >
        {label}
      </text>
    </g>
  );
};
