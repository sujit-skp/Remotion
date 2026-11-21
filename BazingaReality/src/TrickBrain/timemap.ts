// v2 time map: the scenes were built on the v1 voiceover; the v2 voiceover (story-review rewrite) keeps
// most sentences, so each scene plays in v1 time while the film runs in v2 time.
// Data: `node scripts/timemap.cjs "<story>/voiceover - v1.json" "<story>/voiceover.json" src/TrickBrain/timemap-data.json`
// Segment [n0, n1, o0, o1]: v2 time n0..n1 plays v1 time o0..o1; o0 = null is a NEW stretch with its own scene.
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneDef } from "../ExtremeWealth/Timeline";
import data from "./timemap-data.json";

type Seg = readonly [number, number, number | null, number | null];

const lerp = (x: number, a: number, b: number, c: number, d: number) => (b - a < 1e-6 ? c : c + ((x - a) / (b - a)) * (d - c));

// A time map from timemap.cjs segments (also used for v2/take-map.json: first v2 take -> current take)
export const makeMap = (segs: readonly Seg[]) => {
  const KEPT = segs.filter((s) => s[2] !== null) as (readonly [number, number, number, number])[];
  // new time -> old time. Inside a NEW stretch the old clock holds still (a new scene covers it).
  const warp = (t: number): number => {
    let lo = 0;
    let hi = segs.length - 1;
    if (t < segs[0][0]) return t;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (segs[mid][0] <= t) lo = mid;
      else hi = mid - 1;
    }
    const [n0, n1, o0, o1] = segs[lo];
    if (o0 === null || o1 === null) {
      const prev = segs.slice(0, lo).reverse().find((s) => s[3] !== null);
      return prev ? (prev[3] as number) : (KEPT[0]?.[2] ?? 0);
    }
    return t >= n1 ? o1 + (t - n1) : lerp(t, n0, n1, o0, o1);
  };
  // old time -> new time, or null when that moment was cut
  const unwarp = (o: number): number | null => {
    if (KEPT.length && o < KEPT[0][2]) return KEPT[0][0] - (KEPT[0][2] - o);
    const s = KEPT.find((k) => o >= k[2] && o < k[3]);
    return s ? lerp(o, s[2], s[3], s[0], s[1]) : null;
  };
  // old time -> new time for boundaries: a time inside a cut snaps to where the cut happens
  const snap = (o: number): number => {
    for (const [n0, n1, o0, o1] of KEPT) {
      if (o < o1) return o >= o0 ? lerp(o, o0, o1, n0, n1) : n0;
    }
    const last = KEPT[KEPT.length - 1];
    return last[1] + (o - last[3]);
  };
  return { warp, unwarp, snap };
};

export const { warp, unwarp, snap } = makeMap(data.segs as unknown as Seg[]);

// v1 scenes moved to v2 time and clipped around the NEW scenes, which are added in their slots
export const mapScenes = (scenes: readonly SceneDef[], fresh: readonly SceneDef[]): SceneDef[] => {
  let out: SceneDef[] = scenes.map((s) => ({ ...s, from: snap(s.from), to: snap(s.to) })).filter((s) => s.to - s.from > 0.05);
  for (const f of fresh) {
    out = out.flatMap((s) => {
      if (s.to <= f.from || s.from >= f.to) return [s];
      const parts: SceneDef[] = [];
      if (s.from < f.from) parts.push({ ...s, to: f.from });
      if (s.to > f.to) parts.push({ ...s, from: f.to });
      return parts.filter((p) => p.to - p.from > 0.05);
    });
  }
  return [...out, ...fresh].sort((x, y) => x.from - y.from);
};

// v1 SFX cues moved to v2 time; cues inside cut stretches are dropped
export const mapSfx = (cues: readonly SfxCue[]): SfxCue[] =>
  cues.flatMap((c) => {
    const at = unwarp(c.at);
    return at === null ? [] : [{ ...c, at }];
  });
