// Story 18.3 — small helpers every act shares (from 18.2's act1/act8): the host, prop layer, dives, gates, neon boxes, pages.
import React from "react";
import { Fr, Now, FEET, frRect } from "./base";
import { HOST_S, O } from "./cast";
import { HostLive } from "./host";
import { clamp01, ease } from "./kit";
import { rectProp } from "./neon";
import { L } from "./qa";
import { gateRect } from "./travel";
import { CamKey } from "./view";

export const HostR: React.FC<Now & { readonly x: number; readonly f?: 1 | -1; readonly wow?: boolean; readonly y?: number }> = ({ now, x, f = -1, wow, y = FEET }) => <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />;
export const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = 2.8 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
/** dive window starting right after `e` */
export const D = (e: number, d = 0.85) => ({ from: e + 0.03, to: e + 0.03 + d });
/** top-left box → centre box */
export const mid = (b: Fr): Fr => ({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h });
export const bNeon = (id: string, b: Fr, c: string) => rectProp(id, b.x - 18, b.y - 18, b.w + 36, b.h + 36, 26, c);
/** neon round a Framed photo (centre box) with its label */
export const phNeon = (id: string, f: Fr, c: string) => rectProp(id, f.x - f.w / 2 - 34, f.y - f.h / 2 - 34, f.w + 68, f.h + 108, 22, c);
/** 1 while a board page is up (a … b) */
export const page = (now: number, a: number, b = 1e9) => ease(now, a - 0.15, a + 0.05) * (1 - ease(now, b - 0.35, b - 0.18));
export const Card: React.FC<{ readonly b: Fr; readonly fill?: string }> = ({ b, fill = "#ffffff" }) => <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={18} fill={fill} />;
/** camera: wide until `out − back`, then in on the gateway key k */
export const hold = (from: number, out: number, k: CamKey, back = 0.6): readonly CamKey[] => [[from, 1.0, 960, 540], [out - back, 1.0, 960, 540], k];
/** gateway through a centre box seen by camera key(s) */
export const gr = (keys: readonly CamKey[], t: number, f: Fr, rx = 12) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, rx); };
/** pulsing marker round the thing being named */
export const Ring: React.FC<Now & { readonly r: Fr; readonly p: number }> = ({ now, r, p }) => {
  if (p <= 0.01) return null;
  const g = 8 + 5 * Math.sin(now * 7);
  return <L kind="props"><rect x={r.x - g} y={r.y - g} width={r.w + 2 * g} height={r.h + 2 * g} rx={24} fill="none" stroke="#ff2e6e" strokeWidth={9} opacity={clamp01(p)} /></L>;
};
