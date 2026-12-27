// 3D terrain map shot for the Quill film engine (kind "terrain", from 08 China) — the look of the 00 Drain the North Sea
// sample, made reusable: a satellite image draped on a real height grid (tools/crop_s2.py + tools/crop_dem.py →
// public/maps/<map>-fill.jpg, <map>-dem.bin/.json), a moving camera, and SVG overlays projected from lon/lat.
// The water level can move (`sea`): raise it to flood a plain (the Yellow River), lower it to drain a sea.
import React, { useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, staticFile } from "remotion";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { Host, type HostMood } from "../branding/HostV4";
import { DatePill, Tape } from "../kit/ui";
import { camAt, FOV, geom, SH, SW, type CamP, type Meta, type TKey } from "./terrainCam";

export type { TKey };

const { fontFamily: CINZEL } = loadCinzel("normal", { weights: ["700", "900"], subsets: ["latin"] });
const { fontFamily: INTER } = loadInter("normal", { weights: ["700", "800"], subsets: ["latin"] });

const GOLD = "#f7bd2f";
const CRIMSON = "#dc3b33";
const INK = "#2a1d12";
const PARCH = "#f7e8c6";

type LL = [number, number];
type Rings = number[][][];


/** Overlays. `t` = absolute voice time (s) when it appears (overrides `at`, a fraction of the shot); `out` = when it
 *  goes (fraction of the shot, default: stays). */
export type TLayer = { t?: number; at?: number; out?: number } & (
  | { label: LL; text: string; size?: number; color?: string; small?: boolean }
  | { city: LL; text: string; dx?: number; dy?: number; capital?: boolean }
  | { pin: LL; title: string; sub?: string; box?: LL }
  | { pulse: LL; color?: string }
  | { river: LL[]; dur?: number; w?: number }
  | { route: LL[]; color?: string; dur?: number; dash?: boolean; w?: number }
  | { region: Rings | string; fill: string; stroke?: string; text?: [number, number, string] }
);

export interface TerrainSpec {
  /** base name: maps/<map>-dem.bin + <map>-dem.json + <map>-fill.jpg */
  map: string;
  cam: TKey[];
  /** water level (m) over the shot: [fraction, metres][]; default 0 */
  sea?: [number, number][];
  /** vertical exaggeration on land (default 14) */
  ex?: number;
  layers: TLayer[];
  date?: string;
  tape?: string;
  host?: "l" | "r";
  mood?: HostMood;
  /** arm angle for the host's pointing hand (default ~92) */
  point?: number;
}

export interface TCtx {
  t: number;
  from: number;
  sec: number;
  dur: number;
  talk: number;
  mouth: Parameters<typeof Host>[0]["mouthShape"] | null;
  blink: boolean;
}

// ---------- data ----------
type Data = { meta: Meta; H: Float32Array; tex: THREE.DataTexture; sat: THREE.Texture };
const cache = new Map<string, Promise<Data>>();
const load = (map: string) => {
  let p = cache.get(map);
  if (!p) {
    p = (async () => {
      const meta = (await (await fetch(staticFile(`maps/${map}-dem.json`))).json()) as Meta;
      const H = new Float32Array(await (await fetch(staticFile(`maps/${map}-dem.bin`))).arrayBuffer());
      const tex = new THREE.DataTexture(H, meta.width, meta.height, THREE.RedFormat, THREE.FloatType);
      tex.minFilter = THREE.NearestFilter;
      tex.magFilter = THREE.NearestFilter;
      tex.flipY = false;
      tex.needsUpdate = true;
      const sat = await new THREE.TextureLoader().loadAsync(staticFile(`maps/${map}-fill.jpg`));
      sat.colorSpace = THREE.NoColorSpace;
      sat.anisotropy = 8;
      sat.generateMipmaps = true;
      sat.minFilter = THREE.LinearMipmapLinearFilter;
      return { meta, H, tex, sat };
    })();
    cache.set(map, p);
  }
  return p;
};

const heightAt = (d: Data, lon: number, lat: number) => {
  const { width: GW, height: GH, lonW, lonE, latS, latN } = d.meta;
  const px = ((lon - lonW) / (lonE - lonW)) * GW - 0.5;
  const py = ((latN - lat) / (latN - latS)) * GH - 0.5;
  const ix = Math.max(0, Math.min(GW - 2, Math.floor(px)));
  const iy = Math.max(0, Math.min(GH - 2, Math.floor(py)));
  const fx = Math.max(0, Math.min(1, px - ix));
  const fy = Math.max(0, Math.min(1, py - iy));
  const H = d.H;
  return (H[iy * GW + ix] * (1 - fx) + H[iy * GW + ix + 1] * fx) * (1 - fy) + (H[(iy + 1) * GW + ix] * (1 - fx) + H[(iy + 1) * GW + ix + 1] * fx) * fy;
};

// ---------- shader (same as the North Sea sample, plus muddy flood water on land) ----------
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
float disp(float h) { return h > 0.0 ? h * 0.001 * uEL : h * 0.001 * 2.0; }
`;
const VERT = /* glsl */ `
${HFUN}
uniform float uSea;
varying vec2 vUv;
varying float vDist;
void main() {
  vUv = uv;
  float h = max(hAt(uv), max(uSea, 0.0));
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
uniform float uCell;
uniform vec3 uHaze;
uniform float uFogNear;
uniform float uFogFar;
varying vec2 vUv;
varying float vDist;
void main() {
  vec2 t = 1.0 / uRes;
  float h = hAt(vUv);
  float hx1 = hAt(vUv + vec2(t.x, 0.0)), hx0 = hAt(vUv - vec2(t.x, 0.0));
  float hy1 = hAt(vUv + vec2(0.0, t.y)), hy0 = hAt(vUv - vec2(0.0, t.y));
  vec3 n = normalize(vec3(-(disp(hx1) - disp(hx0)) / (2.0 * uCell), 1.0, (disp(hy1) - disp(hy0)) / (2.0 * uCell)));
  vec3 L = normalize(vec3(-0.55, 0.75, -0.45));
  float shade = clamp(dot(n, L) / L.y, 0.35, 1.5);
  float sea = max(uSea, 0.0);
  vec3 col;
  if (h > 0.0 && h >= sea) {
    vec3 s = texture2D(uSat, vUv).rgb;
    float g = dot(s, vec3(0.299, 0.587, 0.114));
    s = mix(vec3(g), s, 1.35) * 1.22 + 0.03;
    col = s * mix(1.0, shade, 0.6);
  } else if (h > 0.0) {
    // flood water over land: silty yellow-brown (the Yellow River), lighter at the edge
    float d = sea - h;
    vec3 w = mix(vec3(0.80, 0.66, 0.38), vec3(0.62, 0.47, 0.25), smoothstep(0.0, 40.0, d));
    float fw = max(fwidth(d), 1e-4);
    float foam = 1.0 - smoothstep(0.0, 2.2 * fw, d);
    col = mix(w, vec3(0.97, 0.93, 0.80), foam * 0.8);
  } else {
    float d = -h;
    vec3 w = mix(vec3(0.22, 0.60, 0.70), vec3(0.05, 0.26, 0.45), smoothstep(0.0, 400.0, d));
    float fw = max(fwidth(h), 1e-4);
    float foam = 1.0 - smoothstep(0.0, 2.2 * fw, d);
    col = mix(w, vec3(0.93, 0.98, 0.98), foam * 0.7);
  }
  float fog = smoothstep(uFogNear, uFogFar, vDist);
  gl_FragColor = vec4(mix(col, uHaze, fog), 1.0);
}
`;

const Mesh: React.FC<{ d: Data; ex: number; sea: number; fog: [number, number] }> = ({ d, ex, sea, fog }) => {
  const g = geom(d.meta);
  const geo = useMemo(() => new THREE.PlaneGeometry(g.KX, g.KZ, 1023, Math.round((1023 * d.meta.height) / d.meta.width)), [d]); // eslint-disable-line react-hooks/exhaustive-deps
  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        uniforms: {
          uH: { value: d.tex },
          uSat: { value: d.sat },
          uRes: { value: new THREE.Vector2(d.meta.width, d.meta.height) },
          uSea: { value: 0 },
          uEL: { value: ex },
          uCell: { value: g.cell },
          uHaze: { value: new THREE.Color("#d5e4ea") },
          uFogNear: { value: 1e5 },
          uFogFar: { value: 2e5 },
        },
      }),
    [d], // eslint-disable-line react-hooks/exhaustive-deps
  );
  mat.uniforms.uSea.value = sea;
  mat.uniforms.uEL.value = ex;
  mat.uniforms.uFogNear.value = fog[0];
  mat.uniforms.uFogFar.value = fog[1];
  return <mesh geometry={geo} material={mat} frustumCulled={false} />;
};

const setCam = (cam: THREE.PerspectiveCamera, c: CamP) => {
  cam.fov = FOV;
  cam.aspect = SW / SH;
  cam.near = c.near;
  cam.far = c.far;
  cam.position.copy(c.pos);
  cam.up.set(0, 1, 0);
  cam.lookAt(c.target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return cam;
};
const Rig: React.FC<{ c: CamP }> = ({ c }) => {
  setCam(useThree((s) => s.camera) as THREE.PerspectiveCamera, c);
  return null;
};

// ---------- overlay pieces ----------
type P2 = { x: number; y: number; ok: boolean };
type Box = { x0: number; y0: number; x1: number; y1: number; o: number };
const fade = (v: number, d: number) => interpolate(v, [0, d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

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
  const hw = (text.length * size * (font === CINZEL ? 0.5 : 0.36) + 24) * s;
  const hh = size * 0.7;
  o *= Math.min(fade(p.x - hw, 40), fade(SW - (p.x + hw), 40), fade(p.y - hh, 30), fade(SH - (p.y + hh), 30)); // nothing cropped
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

const partialPath = (pts: P2[], k: number) => {
  const n = pts.length - 1;
  const upto = k * n;
  const out: string[] = [];
  for (let i = 0; i <= n; i++) {
    if (i > upto) {
      const a = pts[i - 1];
      const b = pts[i];
      const f = upto - (i - 1);
      out.push(`L${(a.x + (b.x - a.x) * f).toFixed(1)} ${(a.y + (b.y - a.y) * f).toFixed(1)}`);
      break;
    }
    out.push(`${i ? "L" : "M"}${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`);
  }
  return out.join(" ");
};
/** Catmull-Rom through lon/lat points, `per` samples per segment (so draped paths bend smoothly). */
const smoothLL = (pts: LL[], per = 10): LL[] => {
  if (pts.length < 3) return pts;
  const out: LL[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < per; s++) {
      const t = s / per;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};

// ---------- the shot ----------
export const TerrainView: React.FC<{ s: TerrainSpec; c: TCtx; regions: Record<string, Rings>; hostScale: number }> = ({ s, c, regions, hostScale }) => {
  // keyed by map: when one TerrainView instance switches maps (e.g. ot-straits → ot-med on the next shot) it must not draw
  // the old map's data, and the frame must wait for the new map (14 Ottoman, Part 2 stills: a stale straits tile).
  const [loaded, setLoaded] = useState<{ map: string; d: Data } | null>(null);
  const [handles] = useState(() => new Map<string, number>());
  if (loaded?.map !== s.map && !handles.has(s.map)) handles.set(s.map, delayRender(`terrain ${s.map}`));
  React.useEffect(() => {
    let live = true;
    load(s.map).then((d) => {
      if (live) setLoaded({ map: s.map, d });
      const h = handles.get(s.map);
      if (h !== undefined) {
        continueRender(h);
        handles.delete(s.map);
      }
    });
    return () => {
      live = false;
    };
  }, [handles, s.map]);
  const data = loaded?.map === s.map ? loaded.d : null;
  if (!data) return <AbsoluteFill style={{ background: "linear-gradient(#9fcbe0, #d7e8ec 55%, #cfe1e6)" }} />;

  const g = geom(data.meta);
  const ex = s.ex ?? 14;
  const sea = s.sea ? interpolate(c.t, s.sea.map(([f]) => f), s.sea.map(([, v]) => v), { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) }) : 0;
  const cp = camAt(s.cam, c.t, g);
  const cam = setCam(new THREE.PerspectiveCamera(), cp);
  const camH = cp.pos.y;
  const fog: [number, number] = [camH * 1.8 + 300, camH * 4 + 1200];
  const disp = (h: number) => (h > 0 ? (h / 1000) * ex : (h / 1000) * 2);
  const proj = (lon: number, lat: number, lift = 0): P2 => {
    const h = heightAt(data, lon, lat);
    const v = new THREE.Vector3(g.lonX(lon), disp(Math.max(h, sea, 0)) + lift, g.latZ(lat)).project(cam);
    return { x: ((v.x + 1) / 2) * SW, y: ((1 - v.y) / 2) * SH, ok: v.z < 1 && v.z > -1 };
  };
  const lift = camH * 0.004;
  const when = (L: TLayer) => (L.t !== undefined ? L.t - c.from : (L.at ?? 0) * c.dur);
  const gone = (L: TLayer) => (L.out !== undefined ? L.out * c.dur : c.dur + 10);
  const vis = (L: TLayer) => fade(c.sec - when(L), 0.4) * (1 - fade(c.sec - gone(L), 0.4));
  const popS = (L: TLayer) => interpolate(c.sec - when(L), [0, 0.18, 0.3], [0, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const hx = s.host === "l" ? 170 : 1750;
  const hb: Box | undefined = s.host ? { x0: s.host === "l" ? 0 : hx - 230, y0: 1068 - 760 * hostScale - 20, x1: s.host === "l" ? hx + 230 : SW, y1: SH, o: 1 } : undefined;

  const svg: React.ReactNode[] = [];
  const html: React.ReactNode[] = [];
  s.layers.forEach((L, i) => {
    const o = vis(L);
    if (o <= 0.01) return;
    if ("region" in L) {
      const rings = typeof L.region === "string" ? regions[L.region] : L.region;
      if (!rings) throw new Error(`no region ${String(L.region)}`);
      const d = rings
        .map((ring) => {
          const step = Math.max(1, Math.floor(ring.length / 400));
          const pts = ring.filter((_, k) => k % step === 0).map(([lo, la]) => proj(lo, la, lift * 0.5));
          return pts.map((p, k) => `${k ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";
        })
        .join(" ");
      svg.push(
        <path key={i} d={d} fill={L.fill} stroke={L.stroke ?? "#ffe08a"} strokeWidth={4} strokeLinejoin="round" fillRule="evenodd" opacity={o} />,
      );
      if (L.text) html.push(<Label key={`t${i}`} avoid={hb} p={proj(L.text[0], L.text[1], lift)} text={L.text[2]} size={58} o={o} s={popS(L)} color={GOLD} />);
    } else if ("river" in L || "route" in L) {
      const pts = smoothLL("river" in L ? L.river : L.route).map(([lo, la]) => proj(lo, la, lift));
      const k = fade(c.sec - when(L), ("dur" in L && L.dur) || 1.6);
      const dpath = partialPath(pts, Easing.inOut(Easing.sin)(k));
      if ("river" in L) {
        const w = L.w ?? 7;
        svg.push(
          <g key={i} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={dpath} stroke="#ffffff" strokeWidth={w + 6} />
            <path d={dpath} stroke="#2f8fd8" strokeWidth={w} />
          </g>,
        );
      } else {
        const w = L.w ?? 7;
        svg.push(
          <g key={i} opacity={o} fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d={dpath} stroke={INK} strokeWidth={w + 5} opacity={0.5} />
            <path d={dpath} stroke={L.color ?? GOLD} strokeWidth={w} strokeDasharray={L.dash === false ? undefined : "16 12"} />
          </g>,
        );
      }
    } else if ("pulse" in L) {
      const p = proj(L.pulse[0], L.pulse[1], lift);
      const ph = ((c.sec - when(L)) % 1.2) / 1.2;
      if (p.ok) svg.push(<circle key={i} cx={p.x} cy={p.y} r={26 + ph * 70} fill="none" stroke={L.color ?? GOLD} strokeWidth={5} opacity={(1 - ph) * o} />);
    } else if ("city" in L) {
      const p = proj(L.city[0], L.city[1], lift);
      const sc = popS(L);
      if (p.ok) {
        svg.push(
          <g key={i} opacity={o}>
            {L.capital ? (
              <path d={`M${p.x} ${p.y - 17 * sc} L${p.x + 5 * sc} ${p.y - 5 * sc} L${p.x + 17 * sc} ${p.y - 5 * sc} L${p.x + 7 * sc} ${p.y + 3 * sc} L${p.x + 11 * sc} ${p.y + 16 * sc} L${p.x} ${p.y + 8 * sc} L${p.x - 11 * sc} ${p.y + 16 * sc} L${p.x - 7 * sc} ${p.y + 3 * sc} L${p.x - 17 * sc} ${p.y - 5 * sc} L${p.x - 5 * sc} ${p.y - 5 * sc} Z`} fill={GOLD} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
            ) : (
              <circle cx={p.x} cy={p.y} r={11 * sc} fill={GOLD} stroke={INK} strokeWidth={4} />
            )}
          </g>,
        );
        html.push(<Label key={`c${i}`} avoid={hb} p={{ x: p.x + (L.dx ?? 0), y: p.y + (L.dy ?? -42), ok: p.ok }} text={L.text} size={34} o={o} font={INTER} spacing={0.08} />);
      }
    } else if ("label" in L) {
      html.push(
        <Label key={i} avoid={hb} p={proj(L.label[0], L.label[1], lift)} text={L.text} size={L.size ?? (L.small ? 32 : 62)} o={o} s={popS(L)} color={L.color} font={L.small ? INTER : CINZEL} spacing={L.small ? 0.04 : 0.12} />,
      );
    } else if ("pin" in L) {
      const p = proj(L.pin[0], L.pin[1], lift);
      const sc = popS(L);
      const bx = L.box ? proj(L.box[0], L.box[1], lift) : { x: p.x < SW / 2 ? p.x + 260 : p.x - 260, y: Math.max(170, p.y - 210), ok: true };
      if (p.ok) {
        svg.push(
          <g key={i} opacity={o}>
            <line x1={p.x} y1={p.y} x2={bx.x} y2={bx.y} stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
            <circle cx={p.x} cy={p.y} r={15 * sc} fill={CRIMSON} stroke="#fff" strokeWidth={5} />
          </g>,
        );
        html.push(
          <div
            key={`p${i}`}
            style={{
              position: "absolute",
              left: Math.min(SW - 520, Math.max(40, bx.x - 240)),
              top: Math.min(SH - 200, Math.max(110, bx.y - 60)),
              width: 480,
              padding: "16px 24px",
              background: PARCH,
              border: `4px solid ${INK}`,
              borderRadius: 16,
              boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
              opacity: o,
              transform: `scale(${sc})`,
            }}
          >
            <div style={{ fontFamily: CINZEL, fontWeight: 900, fontSize: Math.min(46, (46 * 11.8) / Math.max(...L.title.split(" ").map((w) => w.length))), color: CRIMSON, lineHeight: 1.05 }}>{L.title}</div>
            {L.sub && <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 26, color: INK, marginTop: 8, lineHeight: 1.2 }}>{L.sub}</div>}
          </div>,
        );
      }
    }
  });

  return (
    <AbsoluteFill style={{ background: "linear-gradient(#9fcbe0, #d7e8ec 55%, #d5e4ea)" }}>
      <ThreeCanvas width={SW} height={SH} camera={{ fov: FOV, position: [cp.pos.x, cp.pos.y, cp.pos.z], near: cp.near, far: cp.far }} gl={{ antialias: true }}>
        <Rig c={cp} />
        <Mesh d={data} ex={ex} sea={sea} fog={fog} />
      </ThreeCanvas>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(10,20,30,0.28) 100%)" }} />
      <svg width={SW} height={SH} style={{ position: "absolute", left: 0, top: 0 }}>
        {svg}
      </svg>
      {html}
      {s.date && <DatePill text={s.date} />}
      {s.tape && <Tape x={s.host === "r" ? 760 : s.host === "l" ? 1160 : 960} y={968} text={s.tape} size={32} rotate={1} />}
      {s.host && (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 10px rgba(0,0,0,0.55))" }}>
          <Host
            x={hx}
            y={1068}
            scale={hostScale}
            facing={s.host === "l" ? 1 : -1}
            point={(s.point ?? 92) + 6 * Math.sin(c.sec * 1.3)}
            mood={s.mood ?? "happy"}
            look={0.6}
            talk={c.talk}
            mouthShape={c.mouth ?? undefined}
            blink={c.blink}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};
