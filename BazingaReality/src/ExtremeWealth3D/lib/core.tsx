import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { Stage } from "../../ExtremeWealth/lib/draw";

export type V3 = [number, number, number];

export const lerp3 = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// Soft matte "clay toy" material
export const Clay: React.FC<{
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
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly opacity?: number;
  readonly shadow?: boolean;
}> = ({ pos, r, color, scale = [1, 1, 1], roughness, emissive, emissiveIntensity, opacity, shadow = true }) => (
  <mesh position={pos} scale={scale} castShadow={shadow}>
    <sphereGeometry args={[r, 32, 24]} />
    <Clay color={color} roughness={roughness} emissive={emissive} emissiveIntensity={emissiveIntensity} opacity={opacity} />
  </mesh>
);

const UP = new THREE.Vector3(0, 1, 0);

// Capsule stretched between two points: arms, legs, torsos, poles
export const Limb: React.FC<{
  readonly from: V3;
  readonly to: V3;
  readonly radius: number;
  readonly color: string;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
}> = ({ from, to, radius, color, emissive, emissiveIntensity }) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const length = Math.max(dir.length(), 0.0001);
  const mid = a.add(b).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
  return (
    <mesh position={mid} quaternion={quaternion} castShadow>
      <capsuleGeometry args={[radius, length, 6, 16]} />
      <Clay color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} />
    </mesh>
  );
};

// Rounded box — the toy-like building block for most props
export const RBox: React.FC<{
  readonly pos: V3;
  readonly size: V3;
  readonly color: string;
  readonly radius?: number;
  readonly rotation?: V3;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
  readonly roughness?: number;
  readonly opacity?: number;
  readonly receive?: boolean;
}> = ({ pos, size, color, radius = 0.06, rotation = [0, 0, 0], emissive, emissiveIntensity, roughness, opacity, receive = true }) => {
  const [w, h, d] = size;
  const r = Math.min(radius, w / 2.01, h / 2.01, d / 2.01);
  const geometry = useMemo(() => new RoundedBoxGeometry(w, h, d, 3, r), [w, h, d, r]);
  return (
    <mesh position={pos} rotation={rotation} geometry={geometry} castShadow receiveShadow={receive}>
      <Clay color={color} emissive={emissive} emissiveIntensity={emissiveIntensity} roughness={roughness} opacity={opacity} />
    </mesh>
  );
};

export const Floor: React.FC<{ readonly color: string; readonly size?: number; readonly y?: number }> = ({ color, size = 80, y = 0 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]} receiveShadow>
    <planeGeometry args={[size, size]} />
    <meshStandardMaterial color={color} roughness={0.95} />
  </mesh>
);

export interface CamKey {
  readonly pos: V3;
  readonly target: V3;
  readonly fov?: number;
}

const CameraRig: React.FC<{ readonly cam: CamKey; readonly shake: number }> = ({ cam, shake }) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  camera.fov = cam.fov ?? 35;
  camera.near = 0.05;
  camera.far = 200;
  camera.updateProjectionMatrix();
  camera.position.set(cam.pos[0] + shake, cam.pos[1] + shake * 0.6, cam.pos[2]);
  camera.lookAt(cam.target[0], cam.target[1], cam.target[2]);
  return null;
};

// One 3D shot: a 2D backdrop (sky, sunburst…) behind a transparent 3D canvas,
// then an optional 2D overlay (titles, bubbles, labels) on top.
export const Scene3D: React.FC<{
  readonly cam: CamKey;
  readonly backdrop?: React.ReactNode;
  readonly bg?: string;
  readonly overlay?: React.ReactNode;
  readonly shake?: number;
  readonly light?: number;
  readonly sun?: V3;
  readonly children: React.ReactNode;
}> = ({ cam, backdrop, bg = "#fff4ea", overlay, shake = 0, light = 1, sun = [5, 9, 7], children }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      {backdrop && <Stage>{backdrop}</Stage>}
      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows camera={{ fov: 35, position: [0, 3, 12] }}>
          <CameraRig cam={cam} shake={shake} />
          <ambientLight intensity={0.55 * light} color="#fff4ea" />
          <hemisphereLight args={["#fff8f0", "#caa58f", 0.85 * light]} />
          <directionalLight
            position={sun}
            intensity={2.3 * light}
            color="#fff6ea"
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-left={-12}
            shadow-camera-right={12}
            shadow-camera-top={12}
            shadow-camera-bottom={-12}
            shadow-bias={-0.0005}
          />
          {children}
        </ThreeCanvas>
      </AbsoluteFill>
      {overlay && <Stage>{overlay}</Stage>}
    </AbsoluteFill>
  );
};

// Small glowing sphere (neurons, sparks, lamps)
export const Glow: React.FC<{ readonly pos: V3; readonly r: number; readonly color: string; readonly intensity?: number; readonly opacity?: number }> = ({
  pos,
  r,
  color,
  intensity = 1.5,
  opacity = 1,
}) => (
  <mesh position={pos}>
    <sphereGeometry args={[r, 16, 12]} />
    <meshStandardMaterial color={color} emissive={color} emissiveIntensity={intensity} transparent={opacity < 1} opacity={opacity} />
  </mesh>
);

// Smooth ease-in-out for camera moves
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export const camLerp = (a: CamKey, b: CamKey, t: number): CamKey => ({
  pos: lerp3(a.pos, b.pos, t),
  target: lerp3(a.target, b.target, t),
  fov: (a.fov ?? 35) + ((b.fov ?? 35) - (a.fov ?? 35)) * t,
});

// Where a 3D point lands on the 1920×1080 frame, so 2D labels can be pinned to 3D objects
const projector = new THREE.PerspectiveCamera();
export const toScreen = (cam: CamKey, p: V3): [number, number] => {
  projector.fov = cam.fov ?? 35;
  projector.aspect = 16 / 9;
  projector.near = 0.05;
  projector.far = 200;
  projector.updateProjectionMatrix();
  projector.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
  projector.lookAt(cam.target[0], cam.target[1], cam.target[2]);
  projector.updateMatrixWorld();
  const v = new THREE.Vector3(p[0], p[1], p[2]).project(projector);
  return [((v.x + 1) / 2) * 1920, ((1 - v.y) / 2) * 1080];
};
