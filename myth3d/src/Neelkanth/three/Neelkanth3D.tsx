import React, { useMemo } from "react";
import * as THREE from "three";
import { loadFont } from "@remotion/google-fonts/TiroDevanagariHindi";
import { noise2D, noise3D } from "@remotion/noise";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Ball, CamKey, CameraRig, Glow, Limb, Mat, V3, camLerp, ease, lerp3, ramp } from "../../lib/core";
import { Mahadev, Trishul } from "../../Shiva/Mahadev";
import { B, ClosingLine, FPS, FadeInOut, LightLeak, NeelkanthSfx, TitleCard, TypeStyle, churnAngle, poisonAmount, pullSide } from "../shared";

const SERIF = loadFont("normal", { weights: ["400"], subsets: ["devanagari", "latin"] }).fontFamily;
const TYPE: TypeStyle = { font: SERIF, color: "#fff4dc", shadow: "0 4px 24px rgba(0,0,0,0.75), 0 0 40px rgba(255,200,120,0.45)", titleSize: 150, lineSize: 60 };

const PEAK = 30;
const mix = (a: number, b: number, u: number) => a + (b - a) * u;
const coneR = (h: number) => 9 * (1 - h / PEAK);

// ---------- Camera ----------
const KEYS: { at: number; cam: CamKey }[] = [
  { at: 0, cam: { pos: [0, 5, 96], target: [0, 2, 0], fov: 45 } },
  { at: 3.8, cam: { pos: [0, 5, 74], target: [0, 4, 0], fov: 45 } },
  { at: 5.8, cam: { pos: [0, 13, 80], target: [0, 13, 0], fov: 45 } },
  { at: 9.0, cam: { pos: [24, 15, 72], target: [0, 12, 0], fov: 45 } },
  { at: 12.0, cam: { pos: [10, 26, 86], target: [0, 28, 0], fov: 48 } },
  { at: 14.2, cam: { pos: [0, 22, 90], target: [0, 24, 0], fov: 48 } },
  { at: 15.0, cam: { pos: [-40, 7, 24], target: [-27, 4, 2], fov: 42 } },
  { at: 16.2, cam: { pos: [-38, 7.5, 21], target: [-27, 4.5, 2], fov: 42 } },
  { at: 16.9, cam: { pos: [40, 7, 24], target: [27, 4, 2], fov: 42 } },
  { at: 17.8, cam: { pos: [38, 7.5, 21], target: [27, 4.5, 2], fov: 42 } },
  { at: 18.9, cam: { pos: [0, 30, 58], target: [0, 33, 0], fov: 44 } },
  { at: 20.4, cam: { pos: [0, 35, 24], target: [0, 34, 0], fov: 38 } },
  { at: 22.0, cam: { pos: [0, 35.4, 17], target: [0.6, 34.4, 0], fov: 38 } },
  { at: 24.0, cam: { pos: [3, 35, 17.5], target: [1.2, 34.2, 0], fov: 38 } },
  { at: 26.6, cam: { pos: [0, 36, 32], target: [0, 34, 0], fov: 40 } },
  { at: 30, cam: { pos: [0, 40, 64], target: [0, 30, 0], fov: 42 } },
];
const camAt = (t: number): CamKey => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (t <= b.at) return camLerp(a.cam, b.cam, ease(ramp(t, a.at, b.at)));
  }
  return KEYS[KEYS.length - 1].cam;
};

// ---------- Colour moods ----------
const c = (h: string) => new THREE.Color(h);
const mood = (t: number) => {
  const poison = ramp(t, B.poisonTurn[0], B.poisonTurn[1]) * (1 - ramp(t, B.clear[0], B.clear[1]));
  const dawn = ramp(t, B.clear[0], B.clear[1]);
  const sea = c("#2c5f9e").lerp(c("#1e4a24"), poison).lerp(c("#c98a3e"), dawn);
  const fog = c("#2a3354").lerp(c("#17301a"), poison).lerp(c("#f0b27a"), dawn);
  return { poison, dawn, sea, fog };
};

// ---------- Ocean: a displaced plane with a whirlpool around the mountain ----------
const Ocean: React.FC<{ readonly t: number; readonly color: THREE.Color }> = ({ t, color }) => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(460, 460, 150, 150);
    g.rotateX(-Math.PI / 2);
    return g;
  }, []);
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array as Float32Array), [geo]);
  const churn = ramp(t, B.churn[0], B.churn[0] + 1.5) * (1 - ramp(t, B.letGo[0], B.letGo[1] + 2));
  const calm = ramp(t, B.clear[0], B.clear[1]);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = base[i * 3];
    const z = base[i * 3 + 2];
    const r = Math.hypot(x, z);
    const a = Math.atan2(z, x);
    const amp = 1 - calm * 0.7;
    let y = (Math.sin(x * 0.07 + t * 1.1) * 0.55 + Math.cos(z * 0.055 + t * 0.8) * 0.55 + Math.sin((x + z) * 0.16 + t * 2.1) * 0.18) * amp;
    y -= churn * 3.2 * Math.exp(-r / 22);
    y += churn * 0.5 * Math.sin(a * 3 - t * 4 + r * 0.35) * Math.exp(-r / 45);
    pos.setY(i, y);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return (
    <mesh geometry={geo}>
      <meshStandardMaterial color={color} roughness={0.18} metalness={0.55} />
    </mesh>
  );
};

// ---------- Mount Mandara: a rocky, low-poly cone that rises and turns ----------
const Mountain: React.FC<{ readonly t: number }> = ({ t }) => {
  const geo = useMemo(() => {
    const g = new THREE.ConeGeometry(9, PEAK, 36, 22);
    g.translate(0, PEAK / 2, 0);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      const n = noise3D("rock", x * 0.25, y * 0.25, z * 0.25);
      const k = 1 + n * 0.3 * (0.35 + 0.65 * (1 - y / PEAK));
      const jag = y > PEAK - 4 ? noise3D("tip", x, y, z) * 1.6 : 0;
      p.setXYZ(i, x * k + jag * 0.4, y + jag, z * k);
    }
    g.computeVertexNormals();
    return g;
  }, []);
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  return (
    <group position={[0, mix(-34, 0, rise), 0]} rotation={[0, churnAngle(t) * 1.4, 0]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#8d7862" roughness={0.9} flatShading />
      </mesh>
      {new Array(18).fill(true).map((_, i) => {
        const h = 4 + random(`th${i}`) * 20;
        const a = random(`ta${i}`) * Math.PI * 2;
        const r = coneR(h) * 0.95;
        return (
          <mesh key={i} position={[Math.cos(a) * r, h, Math.sin(a) * r]}>
            <coneGeometry args={[0.7, 1.8, 6]} />
            <meshStandardMaterial color="#2e5e33" flatShading />
          </mesh>
        );
      })}
    </group>
  );
};


// ---------- Vasuki: one tube from the devas' side, coiled round the mountain, out to the asuras ----------
const serpentPoints = (): THREE.Vector3[] => {
  const pts: V3[] = [
    [-44, 2.4, 7],
    [-32, 3.7, 4.5],
    [-20, 3.7, 3.4],
    [-11, 5.2, 2.2],
  ];
  const N = 40;
  for (let k = 0; k <= N; k++) {
    const h = 6 + (k / N) * 16;
    const a = Math.PI + (k / N) * Math.PI * 5;
    const r = coneR(h) + 1.3;
    pts.push([Math.cos(a) * r, h, -Math.sin(a) * r]);
  }
  pts.push([12, 6, 2.4], [21, 3.7, 3.4], [33, 3.7, 4.5], [43, 3.4, 7]);
  return pts.map((p) => new THREE.Vector3(...p));
};

const Serpent: React.FC<{ readonly t: number }> = ({ t }) => {
  const { geo, tex, head } = useMemo(() => {
    const pts = serpentPoints();
    const curve = new THREE.CatmullRomCurve3(pts);
    const g = new THREE.TubeGeometry(curve, 700, 0.95, 12, false);
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 16;
    const ctx = canvas.getContext("2d") as CanvasRenderingContext2D;
    ctx.fillStyle = "#2f8f6a";
    ctx.fillRect(0, 0, 64, 16);
    ctx.fillStyle = "#1d5f45";
    for (let i = 0; i < 4; i++) ctx.fillRect(i * 16, 0, 7, 16);
    ctx.fillStyle = "#a7d6a0";
    ctx.fillRect(0, 12, 64, 4);
    const tx = new THREE.CanvasTexture(canvas);
    tx.wrapS = THREE.RepeatWrapping;
    tx.wrapT = THREE.RepeatWrapping;
    tx.repeat.set(220, 1);
    return { geo: g, tex: tx, head: pts[pts.length - 1] };
  }, []);
  const grow = ease(ramp(t, B.serpent[0], B.serpent[1]));
  const index = geo.index as THREE.BufferAttribute;
  geo.setDrawRange(0, Math.floor(index.count * grow));
  tex.offset.x = churnAngle(t) * 6;
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  if (grow <= 0 || rise < 0.95) return null;
  const fear = ramp(t, B.letGo[0], B.letGo[1]);
  return (
    <group>
      <mesh geometry={geo}>
        <meshStandardMaterial map={tex} roughness={0.5} metalness={0.15} />
      </mesh>
      {grow > 0.98 && (
        <group position={[head.x, head.y + 1.2, head.z]} rotation={[0.2, -0.6 + Math.sin(t * 2) * 0.1, fear * 0.4]} scale={1.9}>
          <Ball pos={[0, 1.4, 0]} r={1} scale={[2.2, 2.6, 0.6]} color="#2f8f6a" shadow={false} />
          <Ball pos={[0, 1.2, 0.35]} r={1} scale={[1.2, 1.8, 0.4]} color="#a7d6a0" shadow={false} />
          <Ball pos={[0, 0.4, 0.9]} r={1} scale={[0.9, 0.7, 1.3]} color="#2f8f6a" shadow={false} />
          <Glow pos={[-0.35, 0.65, 1.8]} r={0.14} color="#ffd23f" intensity={2} />
          <Glow pos={[0.35, 0.65, 1.8]} r={0.14} color="#ffd23f" intensity={2} />
        </group>
      )}
    </group>
  );
};

// ---------- Devas and asuras on their rocks ----------
const Puller: React.FC<{ readonly pos: V3; readonly side: number; readonly asura: boolean; readonly t: number; readonly i: number }> = ({ pos, side, asura, t, i }) => {
  const skin = asura ? "#7a2d4a" : "#f0c08a";
  const cloth = asura ? "#2c2244" : "#f3e6c2";
  const fear = ramp(t, B.letGo[0], B.letGo[0] + 0.5);
  const pulling = (side < 0 ? pullSide(t) > 0 : pullSide(t) < 0) ? 1 : 0;
  const on = ramp(t, B.churn[0], B.churn[0] + 0.6) * (1 - fear);
  const lean = (pulling ? 0.35 : -0.1) * on * -side - fear * 0.3 * -side;
  const back = ease(ramp(t, B.letGo[0], B.letGo[1] + 0.6)) * 2.2 * side;
  const shake = fear * Math.sin(t * 38 + i) * 0.04;
  const hand: V3 = fear > 0.5 ? [0.1 * -side, 2.3, 0.35] : [-side * 0.5, 1.15, -1.3];
  return (
    <group position={[pos[0] + back, pos[1], pos[2]]} rotation={[0, 0, lean + shake]} scale={1.6}>
      <Limb from={[-0.22, 0.95, 0]} to={[-0.32, 0, 0.1]} radius={0.16} color={skin} />
      <Limb from={[0.22, 0.95, 0]} to={[0.34, 0, -0.1]} radius={0.16} color={skin} />
      <Ball pos={[0, 1.0, 0]} r={1} scale={[0.5, 0.35, 0.4]} color={cloth} />
      <Limb from={[0, 1.1, 0]} to={[0, 1.9, 0]} radius={0.36} color={skin} />
      <Limb from={[0.3, 1.9, 0.1]} to={hand} radius={0.12} color={skin} />
      <Limb from={[-0.3, 1.9, -0.1]} to={[hand[0], hand[1] - 0.1, hand[2] - 0.2]} radius={0.12} color={skin} />
      <Ball pos={[0, 2.5, 0]} r={0.34} color={skin} />
      {asura ? (
        <>
          <mesh position={[-0.2, 2.9, 0]} rotation={[0, 0, 0.5]}>
            <coneGeometry args={[0.08, 0.45, 8]} />
            <Mat color="#efe3c6" />
          </mesh>
          <mesh position={[0.2, 2.9, 0]} rotation={[0, 0, -0.5]}>
            <coneGeometry args={[0.08, 0.45, 8]} />
            <Mat color="#efe3c6" />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 2.95, 0]}>
          <coneGeometry args={[0.24, 0.45, 8]} />
          <Mat color="#f2c24a" metalness={0.6} roughness={0.3} />
        </mesh>
      )}
    </group>
  );
};

const Teams: React.FC<{ readonly t: number }> = ({ t }) => (
  <group>
    {[-1, 1].map((side) => (
      <group key={side}>
        <mesh position={[side * 30, -1.2, 4]} scale={[14, 3.2, 8]}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#2a2d40" roughness={1} flatShading />
        </mesh>
        {[0, 1, 2, 3].map((i) => (
          <Puller key={i} i={i} t={t} side={side} asura={side > 0} pos={[side * (21 + i * 3.6), 1.9, 6.0 + i * 0.35]} />
        ))}
      </group>
    ))}
  </group>
);

// ---------- Poison: a rising column that spreads into a canopy, then spirals into Shiva ----------
const MOUTH = new THREE.Vector3(0, 35.5, 1.2);
const PUFFS = new Array(170).fill(true).map((_, i) => ({
  u: random(`u${i}`),
  a: random(`a${i}`) * Math.PI * 2,
  r: 1.6 + random(`r${i}`) * 3.4,
  cx: (random(`cx${i}`) - 0.5) * 150,
  cy: 34 + random(`cy${i}`) * 26,
  cz: -40 + random(`cz${i}`) * 60,
  lag: random(`l${i}`) * 0.5,
}));

// Soft, lumpy smoke puff drawn once into a texture
const useSmokeTexture = () =>
  useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 128;
    cv.height = 128;
    const ctx = cv.getContext("2d") as CanvasRenderingContext2D;
    for (let k = 0; k < 9; k++) {
      const x = 64 + (random(`sm${k}`) - 0.5) * 50;
      const y = 64 + (random(`sn${k}`) - 0.5) * 50;
      const r = 26 + random(`so${k}`) * 30;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, "rgba(255,255,255,0.55)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    }
    return new THREE.CanvasTexture(cv);
  }, []);

const Poison: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.poisonRise[0], B.poisonRise[1]));
  const spread = ease(ramp(t, B.poisonSpread[0], B.poisonSpread[1]));
  const amount = poisonAmount(t);
  const smoke = useSmokeTexture();
  if (rise <= 0 || t > B.gather[1] + 0.4) return null;
  return (
    <group>
      {PUFFS.map((p, i) => {
        if (p.u > rise) return null;
        const colR = 11 + noise2D(`n${i}`, t * 0.3, 0) * 2;
        const col = new THREE.Vector3(Math.cos(p.a + t * 0.4) * colR, p.u * 44, Math.sin(p.a + t * 0.4) * colR);
        const canopy = new THREE.Vector3(p.cx + noise2D(`x${i}`, t * 0.15, 1) * 5, p.cy, p.cz + noise2D(`z${i}`, t * 0.15, 2) * 5);
        const here = col.lerp(canopy, spread);
        // Gathering: each puff spirals into Shiva's mouth in turn
        const g = ramp(t, B.gather[0] + p.lag, B.gather[0] + p.lag + 1.1);
        const sp = (1 - g) * 12;
        const target = new THREE.Vector3(MOUTH.x + Math.cos(t * 6 + i) * sp, MOUTH.y + (1 - g) * 6, MOUTH.z + Math.sin(t * 6 + i) * sp);
        const at = here.lerp(target, ease(g));
        const scale = p.r * (0.5 + 0.7 * spread) * (1 - g * 0.9);
        if (scale < 0.05) return null;
        const op = Math.max(amount, g > 0 ? 1 : 0);
        return (
          <group key={i} position={at}>
            <sprite scale={[scale * 3.4, scale * 3.4, 1]}>
              <spriteMaterial map={smoke} color={i % 3 ? "#3f8f3a" : "#23501f"} transparent opacity={0.75 * op} depthWrite={false} rotation={t * 0.2 + i} />
            </sprite>
            <sprite scale={[scale * 2.0, scale * 2.0, 1]}>
              <spriteMaterial map={smoke} color="#9be36a" transparent opacity={0.28 * op} depthWrite={false} blending={THREE.AdditiveBlending} rotation={-t * 0.3 + i} />
            </sprite>
          </group>
        );
      })}
      <pointLight position={[0, 30, 10]} intensity={400 * amount} distance={120} color="#6fdc5a" />
    </group>
  );
};

// ---------- Sky: storm clouds and lightning ----------
const Clouds: React.FC<{ readonly t: number; readonly dawn: number }> = ({ t, dawn }) => (
  <group>
    {new Array(14).fill(true).map((_, i) => {
      const x = ((random(`kx${i}`) * 400 + t * 2) % 400) - 200;
      const y = 55 + random(`ky${i}`) * 25;
      const z = -80 - random(`kz${i}`) * 120;
      const col = new THREE.Color("#1f2442").lerp(new THREE.Color("#fff0dc"), dawn);
      return (
        <group key={i} position={[x, y, z]}>
          {[0, 1, 2, 3].map((k) => (
            <mesh key={k} position={[(k - 1.5) * 9, Math.sin(k) * 2, 0]} scale={[10 + k * 2, 6, 8]}>
              <sphereGeometry args={[1, 14, 10]} />
              <meshStandardMaterial color={col} roughness={1} />
            </mesh>
          ))}
        </group>
      );
    })}
  </group>
);

const STRIKES = [
  { at: 0.6, x: 40 },
  { at: 11.2, x: -50 },
  { at: 12.7, x: 60 },
];
const flashAt = (t: number) => STRIKES.reduce((m, s) => Math.max(m, t > s.at && t < s.at + 0.35 ? 1 - (t - s.at) / 0.35 : 0), 0);

const Lightning: React.FC<{ readonly t: number }> = ({ t }) => (
  <group>
    {STRIKES.map((s, i) => {
      const u = (t - s.at) / 0.3;
      if (u < 0 || u > 1) return null;
      const pts: V3[] = [];
      let x = s.x;
      for (let k = 0; k <= 7; k++) {
        pts.push([x, 70 - k * 10, -40]);
        x += (random(`lb${i}${k}`) - 0.5) * 10;
      }
      return (
        <group key={i}>
          {pts.slice(0, -1).map((p, k) => (
            <Limb key={k} from={p} to={pts[k + 1]} radius={0.35} color={i ? "#caff9a" : "#eaf1ff"} emissive={i ? "#caff9a" : "#eaf1ff"} emissiveIntensity={4 * (1 - u)} />
          ))}
        </group>
      );
    })}
  </group>
);

// ---------- Shiva on the peak, and Parvati beside him ----------
const Parvati: React.FC<{ readonly t: number }> = ({ t }) => {
  const appear = ease(ramp(t, B.parvati[0], B.parvati[0] + 0.8));
  const reach = ease(ramp(t, 22.9, 23.5)) * (1 - ease(ramp(t, 25.4, 26.0)));
  if (appear <= 0) return null;
  const hand: V3 = lerp3([0.35, 0.9, 0.2], [-0.95, 1.45, 0.25], reach);
  return (
    <group position={[2.9, 30.2, 0.8]} scale={3 * appear} rotation={[0, -0.5, 0]}>
      <mesh position={[0, 0.55, 0]}>
        <coneGeometry args={[0.42, 1.1, 20]} />
        <Mat color="#b3213a" roughness={0.6} />
      </mesh>
      <Limb from={[0, 1.05, 0]} to={[0, 1.45, 0]} radius={0.2} color="#b3213a" />
      <Limb from={[0.12, 1.5, 0.05]} to={[-0.14, 1.1, 0.12]} radius={0.05} color="#e8b73a" metalness={0.7} roughness={0.3} />
      <Limb from={[-0.18, 1.5, 0]} to={hand} radius={0.055} color="#e6b088" />
      <Limb from={[0.18, 1.5, 0]} to={[0.28, 1.0, 0.15]} radius={0.055} color="#e6b088" />
      <Ball pos={[0, 1.62, 0]} r={0.08} color="#e6b088" />
      <Ball pos={[0, 1.83, 0]} r={0.19} color="#e6b088" />
      <Ball pos={[0, 1.88, -0.07]} r={0.2} color="#1d1411" />
      <Ball pos={[0, 1.95, -0.22]} r={0.12} color="#1d1411" />
      <mesh position={[0, 2.1, 0]}>
        <coneGeometry args={[0.16, 0.3, 12]} />
        <Mat color="#e8b73a" metalness={0.7} roughness={0.3} />
      </mesh>
      <Ball pos={[0, 1.9, 0.18]} r={0.018} color="#c8202e" />
      <Ball pos={[-0.065, 1.84, 0.165]} r={0.022} color="#1a1210" />
      <Ball pos={[0.065, 1.84, 0.165]} r={0.022} color="#1a1210" />
      <Limb from={[-0.04, 1.75, 0.17]} to={[0.04, 1.75, 0.17]} radius={0.012} color="#9e2336" />
      <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.41, 0.035, 8, 32]} />
        <Mat color="#e8b73a" metalness={0.7} roughness={0.3} />
      </mesh>
      <Ball pos={[-0.2, 1.8, 0]} r={0.035} color="#e8b73a" metalness={0.7} roughness={0.3} />
      <Ball pos={[0.2, 1.8, 0]} r={0.035} color="#e8b73a" metalness={0.7} roughness={0.3} />
      <pointLight position={[0, 1.8, 1.2]} intensity={6 * appear} distance={10} color="#ffd9a0" />
    </group>
  );
};

const ShivaOnPeak: React.FC<{ readonly t: number }> = ({ t }) => {
  const appear = ease(ramp(t, B.shivaAppear[0], B.shivaAppear[1]));
  if (appear <= 0) return null;
  const green = ramp(t, 22.4, 22.9) * (1 - ramp(t, 24.0, 24.6));
  const blue = ramp(t, B.blueThroat[0], B.blueThroat[1]);
  const throatCol = new THREE.Color("#7dff5a").lerp(new THREE.Color("#3f7bff"), blue);
  const eye = ramp(t, 23.2, 23.6) * (1 - ramp(t, 24.4, 25.0));
  return (
    <group>
      {/* Pillar of light */}
      <mesh position={[0, 70, 0]}>
        <cylinderGeometry args={[3.2 * appear, 3.2 * appear, 80, 24, 1, true]} />
        <meshBasicMaterial color="#cfe0ff" transparent opacity={0.22 * (1 - ramp(t, 20, 21.5))} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      <group position={[0, 30.2, 0]} scale={3 * appear}>
        <Mahadev thirdEye={eye} glow={0.6 + blue * 0.6} />
      </group>
      <Trishul pos={[-3.2, 30.2, -0.6]} scale={2.6 * appear} glow={blue} />
      {(green > 0 || blue > 0) && <Glow pos={[0, 34.55, 0.95]} r={0.55} color={`#${throatCol.getHexString()}`} intensity={3} opacity={0.75} />}
      {(green > 0 || blue > 0) && <pointLight position={[0, 34.6, 2.4]} intensity={30 * Math.max(green, blue)} distance={12} color={throatCol} />}
      <pointLight position={[0, 40, 8]} intensity={260 * appear} distance={60} color="#dfe8ff" />
    </group>
  );
};

// ---------- The film ----------
export const Neelkanth3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame / FPS;
  const m = mood(t);
  const flash = flashAt(t);
  const quake = Math.max(ramp(t, 4.3, 4.5) * (1 - ramp(t, 5.4, 5.9)), flash * 0.5);
  const shake = Math.sin(t * 57) * 0.35 * quake;
  const nectar = (1 - m.poison) * (1 - ramp(t, B.churn[0], B.poisonTurn[0])) + m.dawn;
  return (
    <AbsoluteFill>
      {/* Sky behind the canvas: storm → poison → dawn */}
      <AbsoluteFill style={{ background: "linear-gradient(#0e1330 0%, #26305a 55%, #4f5a80 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(#07120a 0%, #17301a 55%, #3c6a35 100%)", opacity: m.poison }} />
      <AbsoluteFill style={{ background: "linear-gradient(#5d8fc9 0%, #f3b06a 60%, #ffe0a0 100%)", opacity: m.dawn }} />
      <ThreeCanvas width={width} height={height} camera={{ fov: 45, position: [0, 5, 96] }}>
        <CameraRig cam={camAt(t)} shake={shake} />
        <fog attach="fog" args={[m.fog, 60, 330]} />
        <ambientLight intensity={0.6 + m.dawn * 0.5} color="#a9bcff" />
        <hemisphereLight args={["#9fb2ee", "#18203a", 1.1 + m.dawn * 0.6]} />
        <directionalLight position={[-60, 70, -120]} intensity={2.2 + flash * 6 + m.dawn * 1.4} color={m.dawn > 0.5 ? "#ffd9a0" : "#d6e0ff"} />
        <directionalLight position={[30, 40, 90]} intensity={0.9 + m.dawn * 0.8} color="#c7d3ff" />
        <Glow pos={[-70, 62, -230]} r={11} color="#f4f1dc" intensity={1.6} opacity={1 - m.poison * 0.8 - m.dawn} />
        <pointLight position={[0, -3, 0]} intensity={220 * nectar * (1 - m.dawn * 0.5)} distance={50} color="#ffcf6a" />
        <Clouds t={t} dawn={m.dawn} />
        <Lightning t={t} />
        <Ocean t={t} color={m.sea} />
        <Mountain t={t} />
        <Serpent t={t} />
        <Teams t={t} />
        <Poison t={t} />
        <ShivaOnPeak t={t} />
        <Parvati t={t} />
      </ThreeCanvas>
      <AbsoluteFill style={{ backgroundColor: t > 11 ? "#c8ff9a" : "#e8efff", opacity: flash * 0.3, pointerEvents: "none" }} />
      <LightLeak at={9.0} dur={1.6} seed={4} hueShift={100} opacity={0.5} />
      <LightLeak at={18.2} dur={1.8} seed={8} hueShift={210} opacity={0.32} />
      <LightLeak at={24.1} dur={2.0} seed={1} hueShift={0} opacity={0.7} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)", pointerEvents: "none" }} />
      <TitleCard t={t} s={TYPE} top={70} />
      <ClosingLine t={t} s={TYPE} top={70} />
      <FadeInOut t={t} />
      <NeelkanthSfx />
    </AbsoluteFill>
  );
};
