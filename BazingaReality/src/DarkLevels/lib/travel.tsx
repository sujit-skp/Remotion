// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 15 v2 — "gateway" travel inside one wide world (user, 2026-12-01: no sideways slides between scenes; each scene
// keeps a prop that takes us to the next one — dive into it / zoom through it).
// TravelShot = SafeShot whose camera, during a travel window, stays frozen on shot A while PortalZoom dives into the
// gateway prop (circle or rect, world coords) and reveals shot B (the camera's key at start + dur) through it.
// The camera keys must hold A at `start` and B at `start + dur`; the keys between are never shown.
// `render(ts)` draws the world; ts = the "state time" for things that jump between places (a character): during a
// travel the outer copy gets ts = start and the inner copy ts = start + dur, otherwise ts = now.
import React from "react";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Body, mkScene } from "./scene";
import { Portal, PortalZoom } from "./transitions";
import { CamKey, SafeShot, circleOnScreen, rectOnScreen, screenPos } from "./view";

/** Full-frame colour veil drawn IN the scene SVG (an HTML AbsoluteFill inside the <svg> never renders — the old
 *  act3–5 `Fade` did nothing, so those changes were hard cuts). */
export const Veil: React.FC<{ readonly k: number; readonly c: string }> = ({ k, c }) => (k > 0.01 ? <rect x={-60} y={-60} width={2040} height={1200} fill={c} opacity={Math.min(1, k)} stroke="none" /> : null);

/** World point/size → screen, for a gateway seen through camera `keys` at time t. */
export const gateCircle = (keys: readonly CamKey[], t: number, worldW: number, x: number, y: number, r: number): Portal => ({ kind: "circle", ...circleOnScreen(keys, t, { x, y, r }, worldW) });
export const gateRect = (keys: readonly CamKey[], t: number, worldW: number, x: number, y: number, w: number, h: number, rx = 0): Portal => {
  const p = screenPos(keys, t, x, y, worldW);
  return { kind: "rect", x: p.x, y: p.y, w: w * p.zoom, h: h * p.zoom, rx: rx * p.zoom };
};

/** A scene [from, to] that travels between two scene bodies of DIFFERENT worlds through a gateway (screen coords):
 *  forward = dive into the gateway in `outer` and come out in `inner`; reverse = pull back out of `inner` (the place we
 *  were) into the gateway in `outer` (the next place). The place we leave is frozen at `from`; the next one plays live
 *  (its camera keys should start at `to`). */
export const crossScene = (
  name: string,
  from: number,
  to: number,
  o: {
    readonly outer: Body;
    readonly inner: Body;
    readonly portal: Portal;
    readonly reverse?: boolean;
    readonly rim?: string | null;
    readonly flash?: string | null;
    readonly innerBg?: string;
    readonly fadeIn?: readonly [number, number];
    readonly lines?: boolean;
    readonly openAt?: number;
  },
): SceneDef => {
  const B: Body = ({ now }) => {
    const O = o.outer;
    const I = o.inner;
    return (
      <PortalZoom
        now={now}
        start={from}
        dur={to - from}
        reverse={o.reverse}
        portal={o.portal}
        outer={<O now={o.reverse ? now : from} />}
        inner={<I now={o.reverse ? from : now} />}
        fadeIn={o.fadeIn ?? (o.portal.kind === "rect" ? [0, 0.35] : [0.1, 0.42])}
        innerBg={o.innerBg}
        rim={o.rim ?? null}
        flash={o.flash === undefined ? (o.portal.kind === "rect" ? "#ffffff" : null) : o.flash}
        lines={o.lines ?? false}
        openAt={o.openAt}
      />
    );
  };
  return mkScene(name, from, to, B);
};

type Common = {
  readonly start: number;
  readonly dur: number;
  readonly flash?: string | null;
  readonly innerBg?: string;
  readonly fadeIn?: readonly [number, number];
};
export type Travel =
  | (Common & { readonly kind: "circle"; readonly x: number; readonly y: number; readonly r: number; readonly rim?: string | null; readonly lines?: boolean })
  | (Common & { readonly kind: "rect"; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rx?: number });

export const travelEnd = (t: Travel) => t.start + t.dur;
export const activeTravel = (now: number, travels: readonly Travel[]) => travels.find((t) => now >= t.start && now < t.start + t.dur);

export const TravelShot: React.FC<{
  readonly now: number;
  readonly keys: readonly CamKey[];
  readonly worldW: number;
  readonly shot: string;
  readonly travels: readonly Travel[];
  readonly render: (ts: number) => React.ReactNode;
}> = ({ now, keys, worldW, shot, travels, render }) => {
  const tr = activeTravel(now, travels);
  if (!tr) {
    return (
      <SafeShot now={now} keys={keys} worldW={worldW} shot={shot}>
        {render(now)}
      </SafeShot>
    );
  }
  const end = travelEnd(tr);
  const outer = (
    <SafeShot now={tr.start} keys={keys} worldW={worldW} shot={shot}>
      {render(tr.start)}
    </SafeShot>
  );
  const inner = (
    <SafeShot now={end} keys={keys} worldW={worldW} shot={shot}>
      {render(end)}
    </SafeShot>
  );
  if (tr.kind === "circle") {
    const c = circleOnScreen(keys, tr.start, tr, worldW);
    return (
      <PortalZoom
        now={now}
        start={tr.start}
        dur={tr.dur}
        portal={{ kind: "circle", ...c }}
        outer={outer}
        inner={inner}
        fadeIn={tr.fadeIn ?? [0.1, 0.42]}
        innerBg={tr.innerBg}
        rim={tr.rim ?? null}
        flash={tr.flash ?? null}
        lines={tr.lines ?? false}
      />
    );
  }
  const r = rectOnScreen(keys, tr.start, tr, worldW);
  return <PortalZoom now={now} start={tr.start} dur={tr.dur} portal={{ kind: "rect", ...r }} outer={outer} inner={inner} fadeIn={tr.fadeIn ?? [0, 0.35]} innerBg={tr.innerBg} flash={tr.flash ?? "#ffffff"} />;
};
