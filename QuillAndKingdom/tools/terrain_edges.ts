// Map-edge scan for 3D terrain shots (kind "terrain"): for every terrain shot of a film, every 0.1 s, cast rays
// through the screen corners and edge midpoints onto the ground plane; report when any ray misses the map (sky or the
// map's side would show). Conservative: the ground plane is sea level, real relief is higher (hits come sooner).
// Usage (from QuillAndKingdom/): npx tsx tools/terrain_edges.ts china [from s] [to s]
import fs from "node:fs";
import path from "node:path";
import * as THREE from "three";
import { planShots } from "../src/kit/timing";
import { camAt, FOV, geom, SH, SW, type Meta } from "../src/kit3d/terrainCam";

const story = process.argv[2] ?? "china";
const from = Number(process.argv[3] ?? 0);
const to = Number(process.argv[4] ?? 1e9);
(async () => {
const mod = await import(`../src/stories/${story}/shots/index.ts`);
const { SHOTS, beats, words, FILM_SECONDS } = mod;
const plan = planShots(SHOTS, beats, words, FILM_SECONDS);
const metas = new Map<string, Meta>();
const meta = (m: string) => {
  if (!metas.has(m)) metas.set(m, JSON.parse(fs.readFileSync(path.join("public", "maps", `${m}-dem.json`), "utf8")));
  return metas.get(m)!;
};
const PTS: [number, number][] = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [-1, 0], [1, 0]];
const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;
let bad = 0;
for (const p of plan) {
  const s = p.shot;
  if (s.kind !== "terrain" || p.to < from || p.from > to) continue;
  const g = geom(meta(s.map));
  let run: [number, number, string] | null = null;
  const flush = () => {
    if (run) {
      console.log(`EDGE  b${s.b}  ${fmt(run[0])}–${fmt(run[1])}  ${run[2]}  (${s.note.slice(0, 60)})`);
      bad++;
      run = null;
    }
  };
  for (let t = p.from; t <= p.to; t += 0.1) {
    const c = camAt(s.cam, Math.min(1, Math.max(0, (t - p.from) / (p.to - p.from))), g);
    const cam = new THREE.PerspectiveCamera(FOV, SW / SH, c.near, c.far);
    cam.position.copy(c.pos);
    cam.up.set(0, 1, 0);
    cam.lookAt(c.target);
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
    const miss: string[] = [];
    for (const [x, y] of PTS) {
      const d = new THREE.Vector3(x, y, 0.5).unproject(cam).sub(cam.position).normalize();
      const k = d.y < -1e-6 ? -cam.position.y / d.y : Infinity;
      const hx = cam.position.x + d.x * k;
      const hz = cam.position.z + d.z * k;
      const where = `${y > 0 ? "top" : y < 0 ? "bottom" : "mid"}-${x > 0 ? "right" : x < 0 ? "left" : "centre"}`;
      if (!isFinite(k) || Math.abs(hx) > g.KX / 2 || Math.abs(hz) > g.KZ / 2) miss.push(where);
    }
    if (miss.length) {
      if (run) run[1] = t;
      else run = [t, t, miss.join(",")];
    } else flush();
  }
  flush();
}
console.log(bad ? `${bad} terrain stretch(es) show the map edge` : "terrain edges: clean");
})();
