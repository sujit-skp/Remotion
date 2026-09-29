// Smooth camera moves inside one continuous set, so a sequence can reframe without cutting
import React from "react";
import { Cam } from "../../ExtremeWealth/lib/draw";
import { H, W } from "../../ExtremeWealth/lib/theme";

// [time (s), zoom, focus x, focus y] — the focus point is placed at the centre of the frame
export type CamKey = readonly [number, number, number, number];

export const ease = (k: number) => k * k * (3 - 2 * k);

export const camAt = (now: number, keys: readonly CamKey[]) => {
  if (now <= keys[0][0]) {
    return keys[0];
  }
  for (let i = 1; i < keys.length; i++) {
    const [t1, z1, x1, y1] = keys[i];
    const [t0, z0, x0, y0] = keys[i - 1];
    if (now <= t1) {
      const k = ease((now - t0) / Math.max(0.001, t1 - t0));
      return [now, z0 + (z1 - z0) * k, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k] as const;
    }
  }
  return keys[keys.length - 1];
};

export const Shot: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly dx?: number; readonly dy?: number; readonly children: React.ReactNode }> = ({
  now,
  keys,
  dx = 0,
  dy = 0,
  children,
}) => {
  const [, zoom, fx, fy] = camAt(now, keys);
  return (
    <Cam zoom={zoom} fx={fx} fy={fy} dx={W / 2 - fx + dx} dy={H / 2 - fy + dy}>
      {children}
    </Cam>
  );
};
