import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useThree } from "@react-three/fiber";
import { interpolate } from "remotion";

export type V3 = [number, number, number];

export const ramp = (x: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(x, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

export const Mat: React.FC<{
  readonly color: string;
  readonly roughness?: number;
  readonly metalness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly opacity?: number;
}> = ({ color, roughness = 0.6, metalness = 0, emissive = "#000000", emissiveIntensity = 0, opacity = 1 }) => (
  <meshStandardMaterial
    color={color}
    roughness={roughness}
    metalness={metalness}
    emissive={emissive}
    emissiveIntensity={emissiveIntensity}
    transparent={opacity < 1}
    opacity={opacity}
  />
);

export const Ball: React.FC<{
  readonly pos: V3;
  readonly r: number;
  readonly color: string;
  readonly scale?: V3;
  readonly roughness?: number;
  readonly metalness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly opacity?: number;
  readonly shadow?: boolean;
}> = ({ pos, r, color, scale = [1, 1, 1], shadow = true, ...m }) => (
  <mesh position={pos} scale={scale} castShadow={shadow}>
    <sphereGeometry args={[r, 32, 24]} />
    <Mat color={color} {...m} />
  </mesh>
);

const UP = new THREE.Vector3(0, 1, 0);

export const Limb: React.FC<{
  readonly from: V3;
  readonly to: V3;
  readonly radius: number;
  readonly color: string;
  readonly metalness?: number;
  readonly roughness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
}> = ({ from, to, radius, color, ...m }) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const length = Math.max(dir.length(), 0.0001);
  const mid = a.add(b).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
  return (
    <mesh position={mid} quaternion={quaternion} castShadow>
      <capsuleGeometry args={[radius, length, 6, 16]} />
      <Mat color={color} {...m} />
    </mesh>
  );
};

export const RBox: React.FC<{
  readonly pos: V3;
  readonly size: V3;
  readonly color: string;
  readonly radius?: number;
  readonly rotation?: V3;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly metalness?: number;
  readonly roughness?: number;
}> = ({ pos, size, color, radius = 0.05, rotation = [0, 0, 0], ...m }) => {
  const [w, h, d] = size;
  const r = Math.min(radius, w / 2.01, h / 2.01, d / 2.01);
  const geometry = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, r), [w, h, d, r]);
  return (
    <mesh position={pos} rotation={rotation} geometry={geometry} castShadow receiveShadow>
      <Mat color={color} {...m} />
    </mesh>
  );
};

export const Glow: React.FC<{ readonly pos: V3; readonly r: number; readonly color: string; readonly intensity?: number; readonly opacity?: number }> = ({
  pos,
  r,
  color,
  intensity = 1.5,
  opacity = 1,
}) => (
  <mesh position={pos}>
    <sphereGeometry args={[r, 12, 10]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} transparent={opacity < 1} opacity={opacity} />
  </mesh>
);

export interface CamKey {
  readonly pos: V3;
  readonly target: V3;
  readonly fov?: number;
}

export const camLerp = (a: CamKey, b: CamKey, t: number): CamKey => ({
  pos: lerp3(a.pos, b.pos, t),
  target: lerp3(a.target, b.target, t),
  fov: (a.fov ?? 35) + ((b.fov ?? 35) - (a.fov ?? 35)) * t,
});

export const CameraRig: React.FC<{ readonly cam: CamKey; readonly shake?: number }> = ({ cam, shake = 0 }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.fov = cam.fov ?? 35;
  camera.near = 0.05;
  camera.far = 400;
  camera.updateProjectionMatrix();
  camera.position.set(cam.pos[0] + shake, cam.pos[1] + shake * 0.6, cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);
  return null;
};
