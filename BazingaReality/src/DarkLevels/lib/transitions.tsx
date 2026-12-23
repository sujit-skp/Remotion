// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Teeth, originally src/SelfControl/lib — stories never import another story's folder.
// No-cut transitions: HeadDive, MouthDive, EyeOut, ScreenThrough, MatchFill.
import React from "react";
import { H, W } from "../../ExtremeWealth/lib/theme";
import { useSid } from "./view";

const MATCH = "#e07a5f"; // PAL.coral
const HEAD_RIM = "#f2a7b8";
const MOUTH_RIM = "#e07a5f";

export type Circle = {
  readonly x: number;
  readonly y: number;
  readonly r: number;
};
export type Rect = {
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
  readonly rx?: number;
};
export type Portal =
  | ({ readonly kind: "circle" } & Circle)
  | ({ readonly kind: "rect" } & Rect);

const CX = W / 2;
const CY = H / 2;
const COVER_R = Math.hypot(CX, CY) + 60;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (k: number) => k * k * (3 - 2 * k);
const sineInOut = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * k);
export const progressOf = (
  now: number,
  start: number,
  dur: number,
  reverse = false,
) => {
  const p = clamp01((now - start) / Math.max(0.001, dur));
  return reverse ? 1 - p : p;
};

const maxTravel = (z: number, px: number, py: number) => {
  const lim = (p: number, c: number, size: number) =>
    Math.abs(c - p) < 1e-3
      ? 1
      : c > p
        ? ((z - 1) * p) / (c - p)
        : ((z - 1) * (size - p)) / (p - c);
  return clamp01(Math.min(lim(px, CX, W), lim(py, CY, H)));
};

interface PortalZoomProps {
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly portal: Portal;
  readonly outer: React.ReactNode;
  readonly inner: React.ReactNode;
  readonly reverse?: boolean;
  readonly fadeIn?: readonly [number, number];
  readonly innerBg?: string;
  readonly blur?: number;
  readonly rim?: string | null;
  readonly flash?: string | null;
  readonly lines?: boolean;
  /** Rect gateways: progress at which the doorway starts opening to full screen (default 0.82; lower = a slower, smoother
   *  opening, e.g. 0.6 for a tall door whose clip must widen a lot). */
  readonly openAt?: number;
}

export const PortalZoom: React.FC<PortalZoomProps> = ({
  now,
  start,
  dur,
  portal,
  outer,
  inner,
  reverse = false,
  fadeIn,
  innerBg,
  blur = 0,
  rim = null,
  flash = null,
  lines = false,
  openAt = 0.82,
}) => {
  const id = useSid();
  const p = progressOf(now, start, dur, reverse);
  if (p <= 0) {
    return <g>{outer}</g>;
  }
  if (p >= 1) {
    return <g>{inner}</g>;
  }
  const isCircle = portal.kind === "circle";
  const px = isCircle ? portal.x : portal.x + portal.w / 2;
  const py = isCircle ? portal.y : portal.y + portal.h / 2;

  let z: number;
  let zA: number;
  let innerS: number;
  let clip: React.ReactNode;
  let R = 0;
  let flashK = 0;
  if (isCircle) {
    const r = Math.max(4, portal.r);
    zA = CY / r;
    const zEnd = COVER_R / r;
    z = Math.exp(Math.log(zEnd) * sineInOut(p));
    R = r * z;
    const u = R / CY;
    innerS = u <= 0.85 ? u : 1 - 0.15 * Math.exp(-(u - 0.85) / 0.15);
    flashK = Math.exp(-(((u - 1) / 0.3) ** 2));
  } else {
    const pA = openAt;
    zA = Math.min(W / portal.w, H / portal.h);
    z =
      p <= pA
        ? Math.exp(Math.log(zA) * sineInOut(p / pA))
        : zA * Math.exp(Math.log(1.12) * sineInOut((p - pA) / (1 - pA)));
    innerS = Math.max(portal.w / W, portal.h / H) * Math.min(z, zA);
    flashK = Math.exp(-(((p - pA) / 0.08) ** 2));
  }
  const travel = Math.min(
    smooth(clamp01((z - 1) / Math.max(0.001, zA - 1))),
    maxTravel(z, px, py),
  );
  const tx = px + (CX - px) * travel;
  const ty = py + (CY - py) * travel;
  // Off-centre rect gateways: travel is capped (maxTravel) so the inner ended off-centre and snapped to the centre on
  // the next scene's first frame (user 2026-12-21, "1:24–1:26 not smooth"). While the clip opens to full screen
  // (p > 0.82) the inner glides to the centre, so the last dive frame equals the next scene's first.
  const mEnd = !isCircle && p > openAt ? smooth((p - openAt) / (1 - openAt)) : 0;
  const txI = tx + (CX - tx) * mEnd;
  const tyI = ty + (CY - ty) * mEnd;

  if (isCircle) {
    clip = <circle cx={tx} cy={ty} r={R} />;
  } else {
    const pA = openAt;
    const zr = Math.min(z, zA);
    const rx0 = tx + (portal.x - px) * zr;
    const ry0 = ty + (portal.y - py) * zr;
    const rw = portal.w * zr;
    const rh = portal.h * zr;
    const m = p <= pA ? 0 : smooth((p - pA) / (1 - pA));
    const x0 = rx0 + (-20 - rx0) * m;
    const y0 = ry0 + (-20 - ry0) * m;
    const x1 = rx0 + rw + (W + 20 - rx0 - rw) * m;
    const y1 = ry0 + rh + (H + 20 - ry0 - rh) * m;
    clip = (
      <rect
        x={x0}
        y={y0}
        width={x1 - x0}
        height={y1 - y0}
        rx={(portal.rx ?? 0) * zr * (1 - m)}
      />
    );
  }
  const innerOpacity = fadeIn
    ? smooth(clamp01((p - fadeIn[0]) / Math.max(0.001, fadeIn[1] - fadeIn[0])))
    : 1;
  const blurNow = blur * (1 - smooth(clamp01(p / 0.6)));
  const rimW = Math.min(46, Math.max(6, R * 0.07));
  const lineK = lines ? Math.sin(Math.PI * p) : 0;
  return (
    <g>
      <defs>
        <clipPath id={`${id}c`}>{clip}</clipPath>
        {blurNow > 0.2 && (
          <filter id={`${id}b`} x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation={blurNow / Math.max(0.05, innerS)} />
          </filter>
        )}
      </defs>
      <g transform={`translate(${tx} ${ty}) scale(${z}) translate(${-px} ${-py})`}>
        {outer}
      </g>
      {lineK > 0.02 && (
        <g opacity={0.45 * lineK} stroke="#ffffff" strokeWidth={7}>
          {new Array(18).fill(true).map((_, i) => {
            const a = (i / 18) * Math.PI * 2 + 0.17;
            const r0 = (isCircle ? R : 200) + 40 + (i % 3) * 30;
            const len = 160 + (i % 4) * 70;
            return (
              <path
                key={i}
                d={`M ${tx + Math.cos(a) * r0} ${ty + Math.sin(a) * r0} L ${tx + Math.cos(a) * (r0 + len)} ${ty + Math.sin(a) * (r0 + len)}`}
              />
            );
          })}
        </g>
      )}
      <g clipPath={`url(#${id}c)`} opacity={innerOpacity}>
        {innerBg && (
          <rect x={-50} y={-50} width={W + 100} height={H + 100} fill={innerBg} stroke="none" />
        )}
        <g filter={blurNow > 0.2 ? `url(#${id}b)` : undefined}>
          <g transform={`translate(${txI} ${tyI}) scale(${innerS}) translate(${-CX} ${-CY})`}>
            {inner}
          </g>
        </g>
      </g>
      {isCircle && rim && R < COVER_R && (
        <g opacity={1 - smooth(clamp01((R / COVER_R - 0.8) / 0.2))}>
          <circle cx={tx} cy={ty} r={R + rimW / 2} fill="none" stroke="#1b1b1b" strokeWidth={rimW + 8} />
          <circle cx={tx} cy={ty} r={R + rimW / 2} fill="none" stroke={rim} strokeWidth={rimW} />
          <circle cx={tx} cy={ty} r={R + rimW * 0.25} fill="none" stroke="#ffffff" strokeWidth={rimW * 0.18} opacity={0.6} />
        </g>
      )}
      {flash && flashK > 0.01 && (
        <rect x={-50} y={-50} width={W + 100} height={H + 100} fill={flash} opacity={0.4 * flashK} stroke="none" />
      )}
    </g>
  );
};

export const HeadDive: React.FC<{
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly head: Circle;
  readonly outside: React.ReactNode;
  readonly inside: React.ReactNode;
  readonly reverse?: boolean;
}> = ({ now, start, dur, head, outside, inside, reverse }) => (
  <PortalZoom
    now={now}
    start={start}
    dur={dur}
    reverse={reverse}
    portal={{ kind: "circle", ...head }}
    outer={outside}
    inner={inside}
    fadeIn={[0.1, 0.42]}
    innerBg="#ffc2df"
    rim={HEAD_RIM}
    flash="#ffe3f1"
    lines
  />
);

/** Dive into Owen's mouth (HeadDive-style portal into MouthWorld). */
export const MouthDive: React.FC<{
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly mouth: Circle;
  readonly outside: React.ReactNode;
  readonly inside: React.ReactNode;
  readonly reverse?: boolean;
}> = ({ now, start, dur, mouth, outside, inside, reverse }) => (
  <PortalZoom
    now={now}
    start={start}
    dur={dur}
    reverse={reverse}
    portal={{ kind: "circle", ...mouth }}
    outer={outside}
    inner={inside}
    fadeIn={[0.1, 0.42]}
    innerBg="#f7b7c4"
    rim={MOUTH_RIM}
    flash="#ffe5ec"
    lines
  />
);

export const EyeOut: React.FC<{
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly eye: Circle;
  readonly inside: React.ReactNode;
  readonly outside: React.ReactNode;
  readonly reverse?: boolean;
}> = ({ now, start, dur, eye, inside, outside, reverse }) => (
  <PortalZoom
    now={now}
    start={start}
    dur={dur}
    reverse={reverse}
    portal={{ kind: "circle", ...eye }}
    outer={inside}
    inner={outside}
    fadeIn={[0, 0.2]}
    innerBg="#ffe3b8"
    blur={10}
    rim="#25bfb0"
    flash="#ffffff"
    lines
  />
);

export const ScreenThrough: React.FC<{
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly rect: Rect;
  readonly outer: React.ReactNode;
  readonly inner: React.ReactNode;
  readonly reverse?: boolean;
}> = ({ now, start, dur, rect, outer, inner, reverse }) => (
  <PortalZoom
    now={now}
    start={start}
    dur={dur}
    reverse={reverse}
    portal={{ kind: "rect", ...rect }}
    outer={outer}
    inner={inner}
    flash="#ffffff"
  />
);

export const MatchFill: React.FC<{
  readonly now: number;
  readonly start: number;
  readonly dur: number;
  readonly x: number;
  readonly y: number;
  readonly r0?: number;
  readonly color?: string;
  readonly shape?: "circle";
  readonly mode?: "fill" | "reveal";
  readonly from?: React.ReactNode;
  readonly to?: React.ReactNode;
}> = ({
  now,
  start,
  dur,
  x,
  y,
  r0 = 40,
  color = MATCH,
  mode = "fill",
  from,
  to,
}) => {
  const raw = progressOf(now, start, dur);
  const p = mode === "fill" ? raw : 1 - raw;
  const rEnd =
    Math.max(
      Math.hypot(x, y),
      Math.hypot(W - x, y),
      Math.hypot(x, H - y),
      Math.hypot(W - x, H - y),
    ) + 40;
  const r = r0 * Math.exp(Math.log(rEnd / r0) * Math.pow(p, 1.6));
  const full = r >= rEnd - 1;
  const fade = mode === "reveal" ? 1 - smooth(clamp01((raw - 0.85) / 0.15)) : 1;
  const detail = 1 - smooth(clamp01((r - 250) / 450));
  return (
    <g>
      {mode === "fill" ? from : to}
      {full ? (
        <rect x={-50} y={-50} width={W + 100} height={H + 100} fill={color} stroke="none" />
      ) : (
        <g opacity={fade}>
          <circle
            cx={x}
            cy={y}
            r={r}
            fill={color}
            stroke={detail > 0.01 ? "#1b1b1b" : "none"}
            strokeWidth={6 * detail}
          />
        </g>
      )}
    </g>
  );
};
