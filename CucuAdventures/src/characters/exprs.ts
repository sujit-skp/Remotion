// Expression presets for the traced characters (Leo, Milo). See FaceOverlay in rig.tsx.
import type { Expr } from "./rig";

export const EXPRS = {
  neutral: {},
  happy: { mouth: "grin", open: 0.45 },
  excited: { brow: { rot: 0, dy: -12 }, mouth: "grin", open: 0.85 },
  surprised: { brow: { rot: 4, dy: -18 }, pupil: 0.78, mouth: "O", open: 0.7 },
  curious: { brow: { rot: -6, dy: -8 }, look: [0.6, -0.2] },
  confused: { brow: { rot: 10, dy: -4 }, look: [0.7, -0.4], mouth: "frown" },
  worried: { brow: { rot: 16, dy: -4 }, lid: 0.18, lidTilt: 14, look: [0, 0.35], mouth: "frown" },
  scared: { brow: { rot: 20, dy: -14 }, pupil: 0.68, mouth: "frownOpen", open: 0.6 },
  nervous: { brow: { rot: 14, dy: -6 }, look: [0.3, 0.3], mouth: "frown" },
  angry: { brow: { rot: -20, dy: 8 }, lid: 0.32, lidTilt: -18, mouth: "frownOpen", open: 0.5 },
  determined: { brow: { rot: -16, dy: 4 }, lid: 0.26, lidTilt: -14 },
  sad: { brow: { rot: 18, dy: -2 }, lid: 0.22, lidTilt: 14, look: [0, 0.5], mouth: "frown" },
  hopeful: { brow: { rot: 10, dy: -10 }, look: [0, -0.7] },
  sleep: { eye: "closed" },
  laugh: { eye: "happy", brow: { rot: 6, dy: -8 }, mouth: "grin", open: 1 },
  joy: { eye: "happy", mouth: "grin", open: 0.7 },
  grateful: { eye: "happy", brow: { rot: 10, dy: -4 } },
  emotional: { eye: "happy", brow: { rot: 12, dy: -6 }, tear: true },
  proud: { eye: "happy", brow: { rot: -4, dy: 0 } },
  tired: { brow: { rot: 12, dy: 0 }, lid: 0.5, lidTilt: 8, mouth: "frownOpen", open: 0.35 },
  concentrate: { brow: { rot: -12, dy: 2 }, lid: 0.35, lidTilt: -8, look: [0.5, 0.2] },
  chew: { brow: { rot: -14, dy: 4 }, lid: 0.28, lidTilt: -12, mouth: "chew", open: 0.5 },
  yawn: { eye: "closed", brow: { rot: 8, dy: -10 }, mouth: "O", open: 1 },
  sneeze: { eye: "happy", brow: { rot: 16, dy: -6 }, mouth: "open", open: 0.8 },
  roar: { eye: "happy", brow: { rot: -18, dy: 4 }, mouth: "open", open: 1 },
} satisfies Record<string, Expr>;
export type ExprName = keyof typeof EXPRS;
export const exprOf = (n: ExprName): Expr => EXPRS[n] as Expr;
