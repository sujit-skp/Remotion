import React, { useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

// Procedural smoke: domain-warped fBm drawn on a small canvas, upscaled (smoke is soft anyway)
const W = 384;
const H = 216;

const makeNoise = (seed: number) => {
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  let s = seed;
  for (let i = 255; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [p[i], p[j]] = [p[j], p[i]];
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const fade = (t: number) => t * t * (3 - 2 * t);
  const noise = (x: number, y: number) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const X = xi & 255;
    const Y = yi & 255;
    const a = perm[perm[X] + Y] / 255;
    const b = perm[perm[X + 1] + Y] / 255;
    const c = perm[perm[X] + Y + 1] / 255;
    const d = perm[perm[X + 1] + Y + 1] / 255;
    const u = fade(xf);
    const v = fade(yf);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  return (x: number, y: number) => {
    let v = 0;
    let amp = 0.5;
    let f = 1;
    for (let o = 0; o < 5; o++) {
      v += amp * noise(x * f, y * f);
      f *= 2.03;
      amp *= 0.5;
    }
    return v;
  };
};

export const Smoke: React.FC<{ readonly opacity?: number }> = ({ opacity = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ref = useRef<HTMLCanvasElement>(null);
  const fbm = useMemo(() => makeNoise(7), []);
  const img = useMemo(() => new ImageData(W, H), []);

  useLayoutEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const t = frame / fps;
    const data = img.data;
    for (let y = 0; y < H; y++) {
      const ny = y / H;
      for (let x = 0; x < W; x++) {
        const nx = x / W;
        // coordinates drift upward over time
        const px = nx * 3.2;
        const py = ny * 1.8 + t * 0.07;
        const wx = fbm(px + t * 0.03, py);
        const wy = fbm(px + 5.2, py + 1.3 - t * 0.02);
        const n = fbm(px + 2.2 * wx, py + 2.2 * wy);
        let a = Math.min(1, Math.max(0, (n - 0.42) * 2.6));
        a = a * a;
        // denser at the bottom and at the sides, keep the face/centre clearer
        const bottom = 0.35 + 0.65 * ny * ny;
        const dx = nx - 0.5;
        const dy = ny - 0.32;
        const centre = Math.min(1, Math.sqrt(dx * dx * 5 + dy * dy * 9));
        a *= bottom * (0.25 + 0.75 * centre);
        const i = (y * W + x) * 4;
        // warm cream, a touch of amber in the thick parts
        data[i] = 255;
        data[i + 1] = 232 - 30 * wx;
        data[i + 2] = 205 - 50 * wx;
        data[i + 3] = a * 190;
      }
    }
    ctx.putImageData(img, 0, 0);
  }, [frame, fps, fbm, img]);

  return (
    <AbsoluteFill style={{ opacity, mixBlendMode: "screen" }}>
      <canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "100%", filter: "blur(6px)" }} />
    </AbsoluteFill>
  );
};
