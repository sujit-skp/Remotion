import React from "react";
import * as THREE from "three";
import { interpolate } from "remotion";

export type V3 = [number, number, number];

export const ramp = (
  frame: number,
  start: number,
  end: number,
  from = 0,
  to = 1,
) =>
  interpolate(frame, [start, end], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const lerp3 = (a: V3, b: V3, t: number): V3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

// Eyelids close for 4 frames roughly every 2.7 seconds
export const blinkAt = (frame: number, offset = 0) =>
  (frame + offset) % 80 < 4 ? 0.1 : 1;

// Soft matte "clay toy" material
export const Clay: React.FC<{
  readonly color: string;
  readonly roughness?: number;
  readonly emissive?: string;
  readonly emissiveIntensity?: number;
}> = ({ color, roughness = 0.65, emissive = "#000000", emissiveIntensity = 0 }) => (
  <meshStandardMaterial
    color={color}
    roughness={roughness}
    metalness={0}
    emissive={emissive}
    emissiveIntensity={emissiveIntensity}
  />
);

export const Ball: React.FC<{
  readonly pos: V3;
  readonly r: number;
  readonly color: string;
  readonly scale?: V3;
  readonly roughness?: number;
}> = ({ pos, r, color, scale = [1, 1, 1], roughness }) => (
  <mesh position={pos} scale={scale} castShadow>
    <sphereGeometry args={[r, 32, 32]} />
    <Clay color={color} roughness={roughness} />
  </mesh>
);

const UP = new THREE.Vector3(0, 1, 0);

// Capsule stretched between two points: arms, legs, torsos
export const Limb: React.FC<{
  readonly from: V3;
  readonly to: V3;
  readonly radius: number;
  readonly color: string;
}> = ({ from, to, radius, color }) => {
  const a = new THREE.Vector3(...from);
  const b = new THREE.Vector3(...to);
  const dir = b.clone().sub(a);
  const length = dir.length();
  const mid = a.add(b).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
  return (
    <mesh position={mid} quaternion={quaternion} castShadow>
      <capsuleGeometry args={[radius, length, 8, 20]} />
      <Clay color={color} />
    </mesh>
  );
};

export interface HeadProps {
  readonly r: number;
  readonly skin: string;
  readonly hair: "messy" | "bob";
  readonly hairColor: string;
  readonly blink: number;
  readonly eyeScale?: number;
  readonly browLift?: number;
  readonly browRaiseRight?: number;
  readonly mouthOpen?: number;
  readonly mouthWidth?: number;
  readonly mouthX?: number;
  readonly glasses?: boolean;
}

const MESSY_HAIR: [number, number, number, number][] = [
  [0, 0.78, -0.08, 0.52],
  [-0.46, 0.62, 0.05, 0.44],
  [0.46, 0.66, 0.0, 0.46],
  [-0.18, 0.8, 0.36, 0.38],
  [0.26, 0.78, 0.38, 0.36],
  [0, 0.5, -0.56, 0.6],
  [-0.64, 0.25, -0.26, 0.44],
  [0.64, 0.25, -0.26, 0.44],
  [0.08, 0.64, 0.62, 0.3],
  [-0.32, 0.6, 0.6, 0.28],
];

// Big round toy head, facing +z. Face features are placed in units of r.
export const Head: React.FC<HeadProps> = ({
  r,
  skin,
  hair,
  hairColor,
  blink,
  eyeScale = 1,
  browLift = 0,
  browRaiseRight = 0,
  mouthOpen = 0,
  mouthWidth = 0.1,
  mouthX = 0,
  glasses = false,
}) => (
  <group>
    <mesh castShadow>
      <sphereGeometry args={[r, 48, 48]} />
      <Clay color={skin} roughness={0.55} />
    </mesh>

    {/* Eyes with a little highlight */}
    {[-1, 1].map((s) => (
      <group
        key={`eye${s}`}
        position={[s * 0.34 * r, 0.09 * r, 0.9 * r]}
        scale={[eyeScale, blink * eyeScale, eyeScale]}
      >
        <mesh>
          <sphereGeometry args={[0.14 * r, 20, 20]} />
          <meshStandardMaterial color="#1b1b1b" roughness={0.25} />
        </mesh>
        <mesh position={[0.045 * r, 0.05 * r, 0.11 * r]}>
          <sphereGeometry args={[0.04 * r, 12, 12]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>
    ))}

    {/* Eyebrows */}
    {[-1, 1].map((s) => (
      <mesh
        key={`brow${s}`}
        position={[
          s * 0.34 * r,
          (0.38 + browLift * 0.1 + (s === 1 ? browRaiseRight * 0.08 : 0)) * r,
          0.9 * r,
        ]}
        rotation={[0, 0, Math.PI / 2 - s * (0.12 + (s === 1 ? browRaiseRight * 0.2 : 0))]}
      >
        <capsuleGeometry args={[0.035 * r, 0.2 * r, 4, 8]} />
        <Clay color={hairColor} />
      </mesh>
    ))}

    {/* Nose, cheeks, mouth */}
    <Ball pos={[0, -0.12 * r, 0.98 * r]} r={0.1 * r} color={skin} />
    {[-1, 1].map((s) => (
      <mesh key={`cheek${s}`} position={[s * 0.55 * r, -0.2 * r, 0.78 * r]} scale={[1, 0.7, 0.4]}>
        <sphereGeometry args={[0.13 * r, 16, 16]} />
        <meshStandardMaterial color="#f59a8f" roughness={0.8} />
      </mesh>
    ))}
    <mesh
      position={[mouthX * r, -0.38 * r, 0.92 * r]}
      scale={[mouthWidth * r * 1.8, (0.025 + mouthOpen * 0.09) * r * 1.8, 0.05 * r]}
    >
      <sphereGeometry args={[1, 20, 20]} />
      <meshStandardMaterial color="#5b2626" roughness={0.5} />
    </mesh>

    {hair === "messy" &&
      MESSY_HAIR.map(([x, y, z, s]) => (
        <Ball key={`${x}${y}${z}`} pos={[x * r, y * r, z * r]} r={s * r} color={hairColor} roughness={0.8} />
      ))}
    {hair === "bob" && (
      <>
        {/* Back of the bob, then the fringe over the forehead */}
        <mesh castShadow>
          <sphereGeometry args={[r * 1.1, 48, 32, Math.PI, Math.PI, 0, 2.15]} />
          <meshStandardMaterial color={hairColor} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
        <mesh castShadow>
          <sphereGeometry args={[r * 1.08, 48, 32, 0, Math.PI, 0, 0.95]} />
          <meshStandardMaterial color={hairColor} roughness={0.8} side={THREE.DoubleSide} />
        </mesh>
      </>
    )}

    {glasses && (
      <group position={[0, 0.09 * r, 0.99 * r]}>
        {[-1, 1].map((s) => (
          <mesh key={`lens${s}`} position={[s * 0.34 * r, 0, 0]}>
            <torusGeometry args={[0.22 * r, 0.035 * r, 10, 32]} />
            <meshStandardMaterial color="#2b2b2b" roughness={0.3} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03 * r, 0.03 * r, 0.24 * r, 8]} />
          <meshStandardMaterial color="#2b2b2b" />
        </mesh>
      </group>
    )}
  </group>
);
