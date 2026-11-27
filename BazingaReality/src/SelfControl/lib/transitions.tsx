// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Copied for Story 10 (copied from Story 09) (via src/Aware) from src/TrickBrain3/transitions.tsx (HQ candy shape removed; story colours).
// No-cut transitions for v3. All of them are SVG groups: render them INSIDE a <Stage>, for the transition window only,
// and render the plain scenes before/after. `outer` / `inner` / `from` / `to` are SVG content that already includes its own
// camera (e.g. <SafeShot …><Apartment …/></SafeShot>), i.e. exactly what you would put inside <Stage> for that scene.
// Portal geometry is in SCREEN coordinates of the outer scene as rendered — get it from world coordinates with
// circleOnScreen / rectOnScreen / headOf (../view). Keep the outer camera steady during the transition (or recompute the
// portal every frame from the same keys — both work).
//
//   HeadDive      OUTSIDE -> INSIDE: push into Hero's head; the head turns into a round window onto HQ, which then
//                 opens past the frame edges (pink rim, soft flash, speed lines).
//   EyeOut        INSIDE -> OUTSIDE: push into one HQ eye window; the (blurred) outside sharpens and opens to full frame.
//   ScreenThrough zoom into a screen rect until the scene on it fills the frame (HQ big screen, office monitor, TV).
//   MatchFill     a circle swells from (x, y) to a full-frame colour ("fill"), or a full-frame colour
//                 shrinks into a shape on the next scene ("reveal").
// Every one takes `reverse` to play backwards (e.g. ScreenThrough reverse = the camera pulls back OUT of a screen,
// HeadDive reverse = pull out of the head). Progress is clamped: before `start` the first scene shows, after
// `start + dur` the second; there is never a black edge (the outer is always drawn underneath and only zooms in).
// Typical durations: HeadDive 1.2–1.6 s, EyeOut 1.0–1.4 s, ScreenThrough 0.9–1.3 s, MatchFill 0.6–1.0 s.
import React from "react";
import { H, W } from "../../ExtremeWealth/lib/theme";
const MATCH = "#e07a5f"; // PAL.coral
const HEAD_RIM = "#f2a7b8"; // the Brain's pink
import { useSid } from "./view";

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
// radius that covers the whole frame from its centre (+ margin)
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

// How far (0..1) the portal centre may travel to the frame centre at zoom z without the zoomed outer showing an edge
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
  // inner opacity ramps in over this progress window (default: already visible)
  readonly fadeIn?: readonly [number, number];
  // colour behind the inner inside the portal (hides any gap at the inner's edges)
  readonly innerBg?: string;
  // starting blur (screen px) of the inner, sharpening by 60 % progress
  readonly blur?: number;
  // rim colour drawn on the circle edge (null = none)
  readonly rim?: string | null;
  // flash colour when the portal reaches the frame edge (null = none)
  readonly flash?: string | null;
  readonly lines?: boolean;
}

// The engine behind HeadDive / EyeOut / ScreenThrough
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
  let zA: number; // zoom at which the portal is centred and the inner sits at its full size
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
    // inner grows with the portal, then eases (C1-smooth) into exactly full size
    innerS = u <= 0.85 ? u : 1 - 0.15 * Math.exp(-(u - 0.85) / 0.15);
    flashK = Math.exp(-(((u - 1) / 0.3) ** 2));
  } else {
    const pA = 0.82;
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

  if (isCircle) {
    clip = <circle cx={tx} cy={ty} r={R} />;
  } else {
    const pA = 0.82;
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
      <g
        transform={`translate(${tx} ${ty}) scale(${z}) translate(${-px} ${-py})`}
      >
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
          <rect
            x={-50}
            y={-50}
            width={W + 100}
            height={H + 100}
            fill={innerBg}
            stroke="none"
          />
        )}
        <g filter={blurNow > 0.2 ? `url(#${id}b)` : undefined}>
          <g
            transform={`translate(${tx} ${ty}) scale(${innerS}) translate(${-CX} ${-CY})`}
          >
            {inner}
          </g>
        </g>
      </g>
      {isCircle && rim && R < COVER_R && (
        <g opacity={1 - smooth(clamp01((R / COVER_R - 0.8) / 0.2))}>
          {/* fill="none" explicitly: outside a fill="none" parent an SVG circle defaults to a black fill */}
          <circle
            cx={tx}
            cy={ty}
            r={R + rimW / 2}
            fill="none"
            stroke="#1b1b1b"
            strokeWidth={rimW + 8}
          />
          <circle
            cx={tx}
            cy={ty}
            r={R + rimW / 2}
            fill="none"
            stroke={rim}
            strokeWidth={rimW}
          />
          <circle
            cx={tx}
            cy={ty}
            r={R + rimW * 0.25}
            fill="none"
            stroke="#ffffff"
            strokeWidth={rimW * 0.18}
            opacity={0.6}
          />
        </g>
      )}
      {flash && flashK > 0.01 && (
        <rect
          x={-50}
          y={-50}
          width={W + 100}
          height={H + 100}
          fill={flash}
          opacity={0.4 * flashK}
          stroke="none"
        />
      )}
    </g>
  );
};

// OUTSIDE -> INSIDE. `head` = Hero's head as a screen circle (circleOnScreen(keys, now, headOf(hero), APT_W)).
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

// INSIDE -> OUTSIDE through an HQ eye window. `eye` = circleOnScreen(keys, now, HQ_EYES.left, HQ_W).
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

// Zoom through a screen. `rect` = rectOnScreen(keys, now, HQ_SCREEN, HQ_W) (or OFFICE.screen / LIVING.tvScreen with APT_W).
// `inner` is a full-frame scene; draw the same content on the screen (HQ `screen`, Apartment `officeScreenFrame` /
// `tvScreen`) before the transition so nothing pops — the mapping (cover-fit, centred) is identical.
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

// A shape swells from screen point (x, y) to a full-frame `color` ("fill": shows `from` underneath, ends on pure colour),
// or the full-frame colour shrinks back into the shape on the next scene ("reveal": shows `to` underneath, the shape
// ends at r0 and fades). (Story 10 (copied from Story 09): plain disc only.)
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
        <rect
          x={-50}
          y={-50}
          width={W + 100}
          height={H + 100}
          fill={color}
          stroke="none"
        />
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
