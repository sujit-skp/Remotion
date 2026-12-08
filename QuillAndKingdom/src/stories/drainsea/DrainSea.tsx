// 00 Drain the North Sea — sample of the "drain the sea" effect (2026-12-07).
// Real data: Sentinel-2 cloudless 2017 land (tools/crop_s2.py, public/maps/northsea-fill.jpg) on an AWS Terrain Tiles
// height grid (tools/crop_dem.py, public/maps/northsea-dem.bin). One three.js mesh: vertices below the sea level are
// held flat at the level (the water surface), so lowering uSea drains the sea and shows the seabed, coloured per pixel
// (satellite land, sand seabed with 10 m contours, teal water with a foam line). Labels are SVG at projected lon/lat.
import React, { useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, continueRender, delayRender, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import vo from "../../../Stories/00_DrainTheNorthSea/voiceover.json";
import { Host, type HostMood } from "../../branding/HostV4";
import { mouthAt, talkAt, type Words } from "../../kit/timing";

const { fontFamily: CINZEL } = loadCinzel("normal", { weights: ["700", "900"], subsets: ["latin"] });
const { fontFamily: INTER } = loadInter("normal", { weights: ["700", "800"], subsets: ["latin"] });

export const DS_FPS = 30;
export const DS_SECONDS = 54;
const VO_AT = 1.0; // voiceover starts 1 s in; every time below is film time

// music ducking like 07 Japan: bed (−24 LUFS) at 0.11 while the voice (−16.6 LUFS) speaks, 0.17 in the gaps
const WORDS = (vo as { words: { start: number; end: number }[] }).words.map((w) => [w.start + VO_AT - 0.05, w.end + VO_AT + 0.12] as const);
const VO_WORDS: Words = (vo as { words: { start: number; end: number; word: string }[] }).words.map((w) => [w.start + VO_AT, w.end + VO_AT, w.word]);

// the host (v4) on the map, bottom right — like the other Quill films, only part of the time (user, 2026-12-07:
// "not all the time"): the hook + start of the drain, and the ferry joke at the end (≈ 14 s of 54)
const HOST_X = 1735;
const HOST_SCALE = 0.9;
const HOST_IN: [number, number][] = [
  [0.3, 7.8],
  [43.6, 49.8],
];
const hostIn = (t: number) => Math.max(...HOST_IN.map(([a, b]) => Math.min(ramp(t, a, a + 0.55, 0, 1, Easing.out(Easing.back(1.4))), 1 - ramp(t, b - 0.45, b))));
const hostMood = (t: number): HostMood => (t > 4.8 && t < 8.2 ? "surprised" : t > 44.6 ? "smug" : "happy");
/** Arm angle: at the sea / Doggerland (≈ 95°), up at the 1931 card (≈ 118°), down at the strait (≈ 82°). */
const hostPoint = (t: number) => (t < 20 ? 96 : t < 38 ? 118 : 82) + 5 * Math.sin(t * 1.3);
type Box = { x0: number; y0: number; x1: number; y1: number; o: number };

const speaking = (sec: number) => (WORDS.some(([a, b]) => sec >= a && sec <= b) ? 1 : 0);
const duck = (sec: number) => {
  let sp = 0;
  for (let k = -2; k <= 2; k++) sp += speaking(sec + k * 0.125);
  sp /= 5;
  return 0.11 * sp + 0.17 * (1 - sp);
};

const SW = 1920;
const SH = 1080;
const GOLD = "#f7bd2f";
const BLUE = "#2552c4";
const CRIMSON = "#dc3b33";
const INK = "#2a1d12";
const PARCH = "#f7e8c6";

// ---------- grid (public/maps/northsea-dem.json) ----------
const GW = 1536;
const GH = 1515;
const LONW = -6;
const LONE = 12;
const LATS = 48.5;
const LATN = 59;
const PAR = 53.75;
const KX = Math.cos((PAR * Math.PI) / 180) * 111.32 * (LONE - LONW); // map width, km
const KZ = 111.32 * (LATN - LATS); // map height, km
const CELL = KX / GW;
const E_LAND = 22; // vertical exaggeration on land
const E_SEA = 55; // and on the seabed (the North Sea is very flat)

const lonX = (lon: number) => ((lon - LONW) / (LONE - LONW)) * KX - KX / 2;
const latZ = (lat: number) => ((LATN - lat) / (LATN - LATS)) * KZ - KZ / 2; // north = -z
const disp = (h: number) => (h > 0 ? (h / 1000) * E_LAND : (h / 1000) * E_SEA);

const heightAt = (H: Float32Array, lon: number, lat: number) => {
  const px = ((lon - LONW) / (LONE - LONW)) * GW - 0.5;
  const py = ((LATN - lat) / (LATN - LATS)) * GH - 0.5;
  const ix = Math.max(0, Math.min(GW - 2, Math.floor(px)));
  const iy = Math.max(0, Math.min(GH - 2, Math.floor(py)));
  const fx = Math.max(0, Math.min(1, px - ix));
  const fy = Math.max(0, Math.min(1, py - iy));
  const a = H[iy * GW + ix];
  const b = H[iy * GW + ix + 1];
  const c = H[(iy + 1) * GW + ix];
  const d = H[(iy + 1) * GW + ix + 1];
  return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
};

// ---------- timeline helpers ----------
const ease = Easing.inOut(Easing.cubic);
const ramp = (t: number, a: number, b: number, from = 0, to = 1, e = ease) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e });
const win = (t: number, a: number, b: number, fade = 0.35) => Math.min(ramp(t, a, a + fade), 1 - ramp(t, b - fade, b));
const pop = (t: number, a: number) => interpolate(t, [a, a + 0.18, a + 0.3], [0, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Sea level (m) over film time: drain to -120, refill with a hold at -27 (Dogger Bank an island), back to 0. */
const seaAt = (t: number) => {
  if (t < 34.6) return ramp(t, 4.6, 11.4, 0, -120, Easing.inOut(Easing.quad));
  if (t < 38.6) return ramp(t, 34.6, 37.2, -120, -27, Easing.inOut(Easing.quad));
  return ramp(t, 38.6, 41.6, -27, 0, Easing.inOut(Easing.quad));
};
/** How green the exposed seabed is (Doggerland as living land). */
const greenAt = (t: number) => ramp(t, 17.6, 21.0) * (1 - ramp(t, 34.6, 37.0));

// ---------- camera ----------
type Key = { t: number; lon: number; lat: number; dist: number; pitch: number; yaw: number };
const KEYS: Key[] = [
  { t: 0, lon: 3.0, lat: 53.7, dist: 960, pitch: 89.5, yaw: 0 },
  { t: 4.4, lon: 2.9, lat: 53.6, dist: 900, pitch: 89.5, yaw: 0 },
  { t: 11.8, lon: 2.6, lat: 53.2, dist: 760, pitch: 50, yaw: -6 },
  { t: 13.2, lon: 2.6, lat: 53.0, dist: 700, pitch: 49, yaw: -6 },
  { t: 17.4, lon: 2.8, lat: 52.7, dist: 600, pitch: 47, yaw: -2 },
  { t: 19.4, lon: 2.6, lat: 53.4, dist: 860, pitch: 54, yaw: 0 },
  { t: 21.4, lon: 2.0, lat: 51.9, dist: 720, pitch: 64, yaw: 0 },
  { t: 25.6, lon: 2.0, lat: 51.95, dist: 690, pitch: 64, yaw: 0 },
  { t: 27.6, lon: 2.1, lat: 53.1, dist: 560, pitch: 46, yaw: 0 },
  { t: 33.4, lon: 2.2, lat: 53.2, dist: 520, pitch: 45, yaw: -3 },
  { t: 35.4, lon: 2.6, lat: 54.0, dist: 820, pitch: 52, yaw: 0 },
  { t: 40.4, lon: 2.5, lat: 54.2, dist: 780, pitch: 55, yaw: 3 },
  { t: 43.6, lon: 1.4, lat: 51.4, dist: 560, pitch: 72, yaw: 0 },
  { t: 46.0, lon: 1.6, lat: 51.05, dist: 230, pitch: 89.5, yaw: 0 },
  { t: 54, lon: 1.6, lat: 51.05, dist: 205, pitch: 89.5, yaw: 0 },
];
const FOV = 35;
type CamP = { pos: THREE.Vector3; target: THREE.Vector3 };
const camAt = (t: number): CamP => {
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i];
  const b = KEYS[i + 1];
  const k = ramp(t, a.t, b.t, 0, 1, Easing.inOut(Easing.sin));
  const m = (x: number, y: number) => x + (y - x) * k;
  const lon = m(a.lon, b.lon);
  const lat = m(a.lat, b.lat);
  const dist = m(a.dist, b.dist);
  const pitch = (m(a.pitch, b.pitch) * Math.PI) / 180;
  const yaw = (m(a.yaw, b.yaw) * Math.PI) / 180;
  const target = new THREE.Vector3(lonX(lon), 0, latZ(lat));
  const pos = new THREE.Vector3(
    target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
    Math.sin(pitch) * dist,
    target.z + Math.cos(yaw) * Math.cos(pitch) * dist,
  );
  return { pos, target };
};
const makeCam = (c: CamP) => {
  const cam = new THREE.PerspectiveCamera(FOV, SW / SH, 5, 6000);
  cam.position.copy(c.pos);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return cam;
};

const Rig: React.FC<{ c: CamP }> = ({ c }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  cam.fov = FOV;
  cam.near = 5;
  cam.far = 6000;
  cam.position.copy(c.pos);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return null;
};

// ---------- terrain shader ----------
const HFUN = /* glsl */ `
uniform sampler2D uH;
uniform vec2 uRes;
float hAt(vec2 uv) {
  vec2 p = vec2(uv.x, 1.0 - uv.y) * uRes - 0.5;
  vec2 i = floor(p);
  vec2 f = clamp(p - i, 0.0, 1.0);
  ivec2 a = ivec2(clamp(i, vec2(0.0), uRes - 1.0));
  ivec2 b = ivec2(clamp(i + 1.0, vec2(0.0), uRes - 1.0));
  float h00 = texelFetch(uH, ivec2(a.x, a.y), 0).r;
  float h10 = texelFetch(uH, ivec2(b.x, a.y), 0).r;
  float h01 = texelFetch(uH, ivec2(a.x, b.y), 0).r;
  float h11 = texelFetch(uH, ivec2(b.x, b.y), 0).r;
  return mix(mix(h00, h10, f.x), mix(h01, h11, f.x), f.y);
}
uniform float uEL;
uniform float uES;
float disp(float h) { return h > 0.0 ? h * 0.001 * uEL : h * 0.001 * uES; }
`;

const VERT = /* glsl */ `
${HFUN}
uniform float uSea;
varying vec2 vUv;
varying float vDist;
void main() {
  vUv = uv;
  float h = max(hAt(uv), uSea);
  vec3 p = vec3(position.x, disp(h), -position.y);
  vec4 mv = viewMatrix * vec4(p, 1.0);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */ `
${HFUN}
uniform sampler2D uSat;
uniform float uSea;
uniform float uGreen;
uniform float uCell;
uniform vec3 uHaze;
uniform float uFogNear;
uniform float uFogFar;
varying vec2 vUv;
varying float vDist;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}

void main() {
  vec2 t = 1.0 / uRes;
  float h = hAt(vUv);
  float hx1 = hAt(vUv + vec2(t.x, 0.0)), hx0 = hAt(vUv - vec2(t.x, 0.0));
  float hy1 = hAt(vUv + vec2(0.0, t.y)), hy0 = hAt(vUv - vec2(0.0, t.y));
  // hillshade from the real relief (not the flat water surface), light from the north-west
  vec3 n = normalize(vec3(-(disp(hx1) - disp(hx0)) / (2.0 * uCell), 1.0, (disp(hy1) - disp(hy0)) / (2.0 * uCell)));
  vec3 L = normalize(vec3(-0.55, 0.75, -0.45));
  float shade = clamp(dot(n, L) / L.y, 0.35, 1.5);

  vec3 col;
  if (h >= uSea) {
    if (h > 0.0) {
      // satellite land, brightened (Quill: colours bright, never dull)
      vec3 s = texture2D(uSat, vUv).rgb;
      float g = dot(s, vec3(0.299, 0.587, 0.114));
      s = mix(vec3(g), s, 1.35) * 1.18 + 0.02;
      col = s * mix(1.0, shade, 0.55);
    } else {
      // exposed seabed: sand, darker with depth, 10 m contours, wet margin just above the water
      float depth = -h;
      vec3 bed = mix(vec3(0.89, 0.79, 0.60), vec3(0.62, 0.47, 0.33), smoothstep(0.0, 140.0, depth));
      bed *= 0.94 + 0.12 * noise(vUv * 900.0);
      float f = fract(h / 10.0);
      float dl = min(f, 1.0 - f) * 10.0;
      float fw = max(fwidth(h), 1e-4);
      float line = 1.0 - smoothstep(0.6 * fw, 1.6 * fw, dl);
      // Doggerland alive: grass and scrub with soft patches
      float nz = noise(vUv * 260.0) * 0.6 + noise(vUv * 1100.0) * 0.4;
      vec3 grass = mix(vec3(0.30, 0.42, 0.22), vec3(0.52, 0.55, 0.32), nz);
      float gm = uGreen * smoothstep(uSea + 0.5, uSea + 4.0, h);
      bed = mix(bed, grass, gm * 0.88);
      bed = mix(bed, bed * 0.72, line * (0.55 - 0.35 * gm));
      bed *= mix(0.74, 1.0, smoothstep(0.0, 5.0, h - uSea));
      col = bed * mix(1.0, shade, 0.85);
    }
  } else {
    float d = uSea - h;
    vec3 w = mix(vec3(0.22, 0.64, 0.70), vec3(0.06, 0.33, 0.47), smoothstep(0.0, 90.0, d));
    w *= mix(1.0, shade, 0.22 * (1.0 - smoothstep(0.0, 60.0, d)));
    float fw = max(fwidth(d), 1e-4);
    float foam = 1.0 - smoothstep(0.0, 2.2 * fw, d);
    col = mix(w, vec3(0.93, 0.98, 0.98), foam * 0.85);
  }
  float fog = smoothstep(uFogNear, uFogFar, vDist);
  gl_FragColor = vec4(mix(col, uHaze, fog), 1.0);
}
`;

type Data = { H: Float32Array; tex: THREE.DataTexture; sat: THREE.Texture };
let cache: Promise<Data> | null = null;
const loadData = () => {
  if (!cache) {
    cache = (async () => {
      const buf = await (await fetch(staticFile("maps/northsea-dem.bin"))).arrayBuffer();
      const H = new Float32Array(buf);
      const tex = new THREE.DataTexture(H, GW, GH, THREE.RedFormat, THREE.FloatType);
      tex.minFilter = THREE.NearestFilter;
      tex.magFilter = THREE.NearestFilter;
      tex.flipY = false;
      tex.needsUpdate = true;
      const sat = await new THREE.TextureLoader().loadAsync(staticFile("maps/northsea-fill.jpg"));
      sat.colorSpace = THREE.NoColorSpace;
      sat.anisotropy = 8;
      sat.generateMipmaps = true;
      sat.minFilter = THREE.LinearMipmapLinearFilter;
      return { H, tex, sat };
    })();
  }
  return cache;
};

const Terrain: React.FC<{ d: Data; sea: number; green: number; fog: [number, number] }> = ({ d, sea, green, fog }) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(KX, KZ, 1023, 1009), []);
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uH: { value: d.tex },
          uSat: { value: d.sat },
          uRes: { value: new THREE.Vector2(GW, GH) },
          uSea: { value: 0 },
          uGreen: { value: 0 },
          uEL: { value: E_LAND },
          uES: { value: E_SEA },
          uCell: { value: CELL },
          uHaze: { value: new THREE.Color("#cfe1e6") },
          uFogNear: { value: 1200 },
          uFogFar: { value: 2600 },
        },
      }),
    [d],
  );
  mat.uniforms.uSea.value = sea;
  mat.uniforms.uGreen.value = green;
  mat.uniforms.uFogNear.value = fog[0];
  mat.uniforms.uFogFar.value = fog[1];
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
};

// ---------- overlay pieces ----------
type P2 = { x: number; y: number; ok: boolean };
const Label: React.FC<{ p: P2; text: string; size: number; o: number; s?: number; color?: string; font?: string; spacing?: number; avoid?: Box }> = ({
  p,
  text,
  size,
  o,
  s = 1,
  color = "#ffffff",
  font = CINZEL,
  spacing = 0.12,
  avoid,
}) => {
  // fade out before any part of the text would leave the frame (rule: nothing cropped)
  const hw = (text.length * size * (font === CINZEL ? 0.5 : 0.36) + 24) * s;
  const hh = size * 0.7;
  const edge = Math.min(
    interpolate(p.x - hw, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(SW - (p.x + hw), [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(p.y - hh, [0, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(SH - (p.y + hh), [0, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
  );
  o *= edge;
  // never under the host: fade out while he stands over the label
  if (avoid && avoid.o > 0 && p.x + hw > avoid.x0 && p.x - hw < avoid.x1 && p.y + hh > avoid.y0 && p.y - hh < avoid.y1) o *= 1 - avoid.o;
  return p.ok && o > 0.01 ? (
    <div
      style={{
        position: "absolute",
        left: p.x,
        top: p.y,
        transform: `translate(-50%, -50%) scale(${s})`,
        opacity: o,
        fontFamily: font,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: `${spacing}em`,
        color,
        whiteSpace: "nowrap",
        textShadow: "0 3px 0 rgba(20,14,8,0.85), 0 0 18px rgba(0,0,0,0.55), 2px 0 0 rgba(20,14,8,0.6), -2px 0 0 rgba(20,14,8,0.6)",
      }}
    >
      {text}
    </div>
  ) : null;
};

const Chip: React.FC<{ text: string; o: number }> = ({ text, o }) => (
  <div style={{ position: "absolute", top: 46, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: o }}>
    <div
      style={{
        background: BLUE,
        border: `3px solid ${GOLD}`,
        borderRadius: 14,
        padding: "8px 26px",
        fontFamily: INTER,
        fontWeight: 800,
        fontSize: 34,
        letterSpacing: "0.08em",
        color: "#fff",
        boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
      }}
    >
      {text}
    </div>
  </div>
);

const Gauge: React.FC<{ sea: number; o: number }> = ({ sea, o }) => {
  // compact box in the top-right corner (the host stands bottom right)
  const barH = 92;
  const fill = (1 - -sea / 120) * barH;
  return (
    <div
      style={{
        position: "absolute",
        right: 44,
        top: 38,
        width: 250,
        height: 112,
        opacity: o,
        background: "rgba(42,29,18,0.62)",
        border: "3px solid #fff",
        borderRadius: 14,
        boxShadow: "0 6px 18px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ position: "absolute", left: 16, top: 8, width: 26, height: barH, borderRadius: 7, border: "2px solid #fff", overflow: "hidden", background: "rgba(0,0,0,0.25)" }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: fill, background: "linear-gradient(#5fc4d4, #1d6f8c)" }} />
      </div>
      <div style={{ position: "absolute", left: 58, top: 12, fontFamily: INTER, fontWeight: 800, fontSize: 22, letterSpacing: "0.1em", color: "#fff" }}>SEA LEVEL</div>
      <div style={{ position: "absolute", left: 56, top: 38, fontFamily: INTER, fontWeight: 800, fontSize: 50, color: GOLD, lineHeight: 1.1 }}>
        {sea > -0.5 ? "0 m" : `−${Math.round(-sea)} m`}
      </div>
    </div>
  );
};

/** SVG path through projected points, drawn on from 0 to `k` of its length (by point count). */
const partialPath = (pts: P2[], k: number) => {
  const n = pts.length - 1;
  const upto = k * n;
  const out: string[] = [];
  for (let i = 0; i <= n; i++) {
    if (i > upto) {
      const a = pts[i - 1];
      const b = pts[i];
      const f = upto - (i - 1);
      out.push(`L${a.x + (b.x - a.x) * f} ${a.y + (b.y - a.y) * f}`);
      break;
    }
    out.push(`${i ? "L" : "M"}${pts[i].x} ${pts[i].y}`);
  }
  return out.join(" ");
};

const densify = (pts: [number, number][], per = 8): [number, number][] => {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++)
    for (let j = 0; j < per; j++) {
      const f = j / per;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]);
    }
  out.push(pts[pts.length - 1]);
  return out;
};

const THAMES = densify([[0.55, 51.5], [1.1, 51.58], [1.6, 51.6], [2.05, 51.5]]);
const RHINE = densify([[4.15, 51.98], [3.6, 51.85], [3.0, 51.7], [2.45, 51.58], [2.05, 51.5]]);
const CHANNEL = densify([[2.05, 51.5], [1.65, 51.15], [1.2, 50.85], [0.4, 50.55], [-0.8, 50.3], [-2.2, 50.05], [-3.4, 49.85]]);
const WALK = densify([[1.6, 52.6], [2.4, 52.55], [3.3, 52.35], [4.3, 52.1]], 10);
const FIND: [number, number] = [1.95, 53.15]; // ~25 miles off Norfolk, between the Leman and Ower banks (approximate)
const CAMPS: [number, number, number][] = [
  [2.7, 53.5, 26.3],
  [3.8, 53.85, 26.55],
  [1.5, 53.95, 26.8],
];
const DOVER: [number, number] = [1.31, 51.12];
const CALAIS: [number, number] = [1.86, 50.96];

const Camp: React.FC<{ p: P2; s: number; t: number }> = ({ p, s, t }) =>
  p.ok && s > 0.01 ? (
    <svg style={{ position: "absolute", left: p.x - 40, top: p.y - 70, overflow: "visible" }} width={80} height={80}>
      <g transform={`translate(40 70) scale(${s})`}>
        <ellipse cx={0} cy={0} rx={34} ry={8} fill="rgba(0,0,0,0.25)" />
        <path d="M-30 0 L-12 -40 L6 0 Z" fill="#b07a45" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
        <path d="M-12 -40 L-12 0" stroke={INK} strokeWidth={2} />
        <path d="M-16 -46 L-12 -40 L-8 -47" stroke={INK} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d={`M18 0 Q${12 + Math.sin(t * 9) * 3} -14 20 -22 Q${27 + Math.cos(t * 11) * 3} -12 24 0 Z`} fill="#ff8a1f" stroke={INK} strokeWidth={2.5} />
        <path d="M14 2 L30 -3 M14 -3 L30 2" stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <circle cx={22 + Math.sin(t * 2) * 4} cy={-34 - ((t * 18) % 16)} r={5} fill="rgba(230,230,230,0.7)" />
      </g>
    </svg>
  ) : null;

const Harpoon: React.FC = () => (
  <svg width={300} height={70} viewBox="0 0 300 70">
    <path
      d="M12 38 L230 30 L288 34 L230 40 L12 44 Z"
      fill="#e9d7b4"
      stroke={INK}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    {[70, 115, 160, 205].map((x) => (
      <path key={x} d={`M${x} 31 L${x - 22} 14 L${x - 8} 31 Z`} fill="#e9d7b4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    ))}
  </svg>
);

const Ship: React.FC = () => (
  <svg width={120} height={56} viewBox="-60 -28 120 56" style={{ overflow: "visible" }}>
    <path d="M-52 4 L44 4 L56 -2 L48 16 L-44 16 Z" fill="#ffffff" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
    <rect x={-34} y={-12} width={52} height={16} rx={3} fill={BLUE} stroke={INK} strokeWidth={3} />
    <rect x={-6} y={-24} width={12} height={12} fill={CRIMSON} stroke={INK} strokeWidth={3} />
    {[-26, -14, -2, 10].map((x) => (
      <rect key={x} x={x} y={-8} width={6} height={6} fill="#cfe8ff" />
    ))}
  </svg>
);

// ---------- the film ----------
const CHIPS: [number, number, string][] = [
  [0, 4.4, "TODAY"],
  [4.4, 17.7, "≈ 20,000 YEARS AGO"],
  [17.7, 33.9, "STONE AGE · DOGGERLAND"],
  [33.9, 41.2, "THE ICE MELTS"],
  [41.2, 44.8, "≈ 8,000 YEARS AGO"],
  [44.8, 54, "TODAY"],
];

const SFX: [number, string, number][] = [
  [0.0, "sea-waves", 0.22],
  [4.5, "rumble-low", 0.22],
  [5.0, "gurgle", 0.3],
  [12.9, "pop-small-v", 0.2],
  [13.4, "pop-small-v1", 0.2],
  [17.7, "whoosh-soft", 0.35],
  [17.9, "pop-v", 0.4],
  [26.3, "pop-small-v2", 0.3],
  [26.55, "pop-small-v3", 0.3],
  [26.8, "pop-small-v4", 0.3],
  [28.4, "pop-synth", 0.4],
  [34.0, "sea-waves-synth", 0.35],
  [34.6, "rumble-low1", 0.28],
  [37.0, "pop-small-synth", 0.35],
  [41.3, "whoosh-soft-synth", 0.35],
  [44.6, "whoosh-soft-synth1", 0.3],
  [45.5, "sea-waves-synth1", 0.28],
  [47.2, "ship-horn", 0.22],
];

export const DrainSea: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / DS_FPS;
  const [data, setData] = useState<Data | null>(null);
  const [handle] = useState(() => delayRender("terrain data"));
  React.useEffect(() => {
    loadData().then((d) => {
      setData(d);
      continueRender(handle);
    });
  }, [handle]);

  const sea = seaAt(t);
  const green = greenAt(t);
  const c = camAt(t);
  const cam = makeCam(c);
  const camH = c.pos.y;
  const fog: [number, number] = [camH * 1.6 + 400, camH * 3.2 + 900];

  const proj = (lon: number, lat: number, lift = 0): P2 => {
    const h = data ? heightAt(data.H, lon, lat) : 0;
    const v = new THREE.Vector3(lonX(lon), disp(Math.max(h, sea)) + lift, latZ(lat)).project(cam);
    return { x: ((v.x + 1) / 2) * SW, y: ((1 - v.y) / 2) * SH, ok: v.z < 1 && v.z > -1 };
  };
  const path = (pts: [number, number][]) => pts.map(([lo, la]) => proj(lo, la, 0.4));

  const chip = CHIPS.find(([a, b]) => t >= a && t < b) ?? CHIPS[0];
  const chipO = Math.min(win(t, chip[0], chip[1], 0.25), 1) * (1 - ramp(t, 52.6, 53.4));
  const fadeOut = ramp(t, 53.1, 54);

  const riverK = ramp(t, 19.6, 22.0);
  const chanK = ramp(t, 21.6, 24.4);
  const riverO = win(t, 19.6, 26.6, 0.5);
  const walkK = ramp(t, 14.0, 16.6);
  const walkO = win(t, 13.9, 17.8, 0.4);
  const find = proj(FIND[0], FIND[1], 0.5);
  const cardO = win(t, 28.3, 33.8, 0.35);
  const cardS = pop(t, 28.3);
  const ferryK = ramp(t, 45.6, 53.0, 0, 1, Easing.inOut(Easing.sin));
  const ferryP = proj(DOVER[0] + (CALAIS[0] - DOVER[0]) * ferryK, DOVER[1] + (CALAIS[1] - DOVER[1]) * ferryK, 0.2);
  const dv = proj(DOVER[0], DOVER[1]);
  const ca = proj(CALAIS[0], CALAIS[1]);
  const doverRing = proj(1.58, 51.03, 0.3);
  const hIn = hostIn(t);
  const hostX = HOST_X + (1 - hIn) * 420;
  const hb: Box = { x0: hostX - 230, y0: 1068 - 760 * HOST_SCALE - 20, x1: SW, y1: SH, o: Math.min(1, hIn * 1.5) };

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#9fcbe0, #d7e8ec 55%, #cfe1e6)" }}>
      {data && (
        <ThreeCanvas width={SW} height={SH} camera={{ fov: FOV, position: [c.pos.x, c.pos.y, c.pos.z], near: 5, far: 6000 }} gl={{ antialias: true }}>
          <Rig c={c} />
          <Terrain d={data} sea={sea} green={green} fog={fog} />
        </ThreeCanvas>
      )}

      {/* vignette, light */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(10,20,30,0.28) 100%)" }} />

      {/* labels */}
      <Label avoid={hb} p={proj(3.2, 55.6)} text="NORTH SEA" size={64} o={win(t, 0.4, 4.6)} s={pop(t, 0.4)} />
      <Label avoid={hb} p={proj(-0.7, 52.55, 2)} text="BRITAIN" size={58} o={win(t, 12.6, 44.6)} s={pop(t, 12.6)} />
      <Label avoid={hb} p={proj(5.3, 51.65, 2)} text="EUROPE" size={58} o={win(t, 13.0, 44.6)} s={pop(t, 13.0)} />
      <Label avoid={hb} p={proj(3.3, 54.75, 1)} text="DOGGERLAND" size={92} o={win(t, 17.9, 28.2)} s={pop(t, 17.9)} color={GOLD} />
      <Label avoid={hb} p={proj(2.4, 55.0, 1)} text="DOGGER BANK" size={50} o={win(t, 37.0, 44.6)} s={pop(t, 37.0)} color={GOLD} />
      <Label avoid={hb} p={proj(2.4, 54.62, 1)} text="today ≈ 15 m under the sea" size={30} o={win(t, 41.4, 44.6)} font={INTER} spacing={0.02} />
      <Label avoid={hb} p={proj(2.8, 51.14, 1)} text="STRAIT OF DOVER" size={34} o={win(t, 41.6, 45.2)} font={INTER} spacing={0.06} />

      <svg width={SW} height={SH} style={{ position: "absolute", left: 0, top: 0 }}>
        {/* walking route England -> Netherlands */}
        <g opacity={walkO}>
          <path d={partialPath(path(WALK), walkK)} stroke={INK} strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.5} />
          <path d={partialPath(path(WALK), walkK)} stroke={GOLD} strokeWidth={6} fill="none" strokeDasharray="14 12" strokeLinecap="round" />
        </g>
        {/* rivers */}
        <g opacity={riverO} fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[
            [THAMES, riverK],
            [RHINE, riverK],
            [CHANNEL, chanK],
          ].map(([pts, k], i) => {
            const d = partialPath(path(pts as [number, number][]), k as number);
            return (
              <g key={i}>
                <path d={d} stroke="#ffffff" strokeWidth={i === 2 ? 15 : 11} />
                <path d={d} stroke="#2f8fd8" strokeWidth={i === 2 ? 9 : 6} />
              </g>
            );
          })}
        </g>
        {/* 1931 find spot pin + leader to the card */}
        {find.ok && cardO > 0.01 && (
          <g opacity={cardO}>
            <line x1={find.x} y1={find.y} x2={680} y2={330} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
            <circle cx={find.x} cy={find.y} r={16 * cardS} fill={CRIMSON} stroke="#fff" strokeWidth={5} />
          </g>
        )}
        {/* Dover strait pulse */}
        {doverRing.ok && t > 41.3 && t < 45.4 && (
          <circle cx={doverRing.x} cy={doverRing.y} r={30 + ((t - 41.3) % 1.2) * 70} fill="none" stroke={GOLD} strokeWidth={5} opacity={(1 - ((t - 41.3) % 1.2) / 1.2) * win(t, 41.3, 45.4)} />
        )}
        {/* ferry route */}
        {t > 45 && (
          <g opacity={win(t, 45.2, 54, 0.5)}>
            <line x1={dv.x} y1={dv.y} x2={ca.x} y2={ca.y} stroke="#fff" strokeWidth={5} strokeDasharray="16 12" opacity={0.85} />
            <circle cx={dv.x} cy={dv.y} r={11} fill={GOLD} stroke={INK} strokeWidth={4} />
            <circle cx={ca.x} cy={ca.y} r={11} fill={GOLD} stroke={INK} strokeWidth={4} />
          </g>
        )}
      </svg>

      {/* river names */}
      <Label avoid={hb} p={proj(0.9, 51.75, 1)} text="THAMES" size={30} o={win(t, 20.2, 26.6)} font={INTER} spacing={0.08} />
      <Label avoid={hb} p={proj(3.7, 52.15, 1)} text="RHINE" size={30} o={win(t, 20.4, 26.6)} font={INTER} spacing={0.08} />
      <Label avoid={hb} p={proj(-0.6, 50.05, 1)} text="CHANNEL RIVER" size={34} o={win(t, 22.6, 26.6)} font={INTER} spacing={0.08} />

      {/* camps */}
      {CAMPS.map(([lo, la, at]) => (
        <Camp key={at} p={proj(lo, la, 0.3)} s={pop(t, at) * win(t, at, 33.9)} t={t} />
      ))}

      {/* 1931 card */}
      {cardO > 0.01 && (
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 160,
            width: 560,
            padding: "22px 28px",
            background: PARCH,
            border: `4px solid ${INK}`,
            borderRadius: 18,
            boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
            opacity: cardO,
            transform: `scale(${cardS})`,
            transformOrigin: "100% 50%",
          }}
        >
          <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: 84, color: CRIMSON, lineHeight: 1 }}>1931</div>
          <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 30, color: INK, marginTop: 8, lineHeight: 1.2 }}>
            A trawler drags up a block of peat.
          </div>
          <div style={{ fontFamily: INTER, fontWeight: 700, fontSize: 26, color: INK, opacity: 0.8, marginTop: 6 }}>Inside: a harpoon of red-deer antler</div>
          <div style={{ marginTop: 10, opacity: ramp(t, 30.6, 31.2), transform: `translateX(${(1 - ramp(t, 30.6, 31.4)) * -30}px)` }}>
            <Harpoon />
          </div>
        </div>
      )}

      {/* ferry */}
      {t > 45 && ferryP.ok && (
        <div style={{ position: "absolute", left: ferryP.x - 60, top: ferryP.y - 28, opacity: win(t, 45.2, 54, 0.5), transform: `rotate(${Math.atan2(ca.y - dv.y, ca.x - dv.x) * (180 / Math.PI)}deg)` }}>
          <Ship />
        </div>
      )}
      <Label avoid={hb} p={{ x: dv.x - 70, y: dv.y - 40, ok: dv.ok }} text="DOVER" size={30} o={win(t, 45.4, 54)} font={INTER} spacing={0.08} />
      <Label avoid={hb} p={{ x: ca.x + 70, y: ca.y + 44, ok: ca.ok }} text="CALAIS" size={30} o={win(t, 45.6, 54)} font={INTER} spacing={0.08} />

      {/* title */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 360,
          bottom: 120,
          textAlign: "center",
          fontFamily: CINZEL,
          fontWeight: 900,
          fontSize: 96,
          color: GOLD,
          letterSpacing: "0.06em",
          opacity: win(t, 0.3, 4.2),
          transform: `scale(${pop(t, 0.3)})`,
          textShadow: "0 5px 0 rgba(20,14,8,0.9), 0 0 30px rgba(0,0,0,0.6)",
        }}
      >
        DRAIN THE NORTH SEA
      </div>

      {/* the host */}
      {hIn > 0.01 && (
        <svg viewBox={`0 0 ${SW} ${SH}`} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 10px rgba(0,0,0,0.55))" }}>
          <Host
            x={hostX}
            y={1068}
            scale={HOST_SCALE}
            facing={-1}
            point={hostPoint(t)}
            mood={hostMood(t)}
            look={0.6}
            talk={talkAt(VO_WORDS, t)}
            mouthShape={mouthAt(VO_WORDS, t) ?? undefined}
            blink={frame % 113 < 4}
          />
        </svg>
      )}

      <Chip text={chip[2]} o={chipO} />
      <Gauge sea={sea} o={win(t, 4.3, 44.4, 0.4)} />

      <AbsoluteFill style={{ background: "#000", opacity: fadeOut }} />

      {/* sound */}
      <Sequence from={Math.round(VO_AT * DS_FPS)}>
        <Audio src={staticFile("stories/00_DrainTheNorthSea/voiceover.wav")} />
      </Sequence>
      <Audio src={staticFile("stories/00_DrainTheNorthSea/bgm.wav")} volume={(f) => duck(f / DS_FPS) * interpolate(f / DS_FPS, [0, 1.5, 52, 54], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      {SFX.map(([at, file, vol]) => (
        <Sequence key={`${at}${file}`} from={Math.round(at * DS_FPS)}>
          <Audio src={staticFile(`sfx/norm/${file}.mp3`)} volume={vol * 0.6} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
