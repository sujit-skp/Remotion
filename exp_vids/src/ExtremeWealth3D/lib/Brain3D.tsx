import React from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { Ball, Clay, Limb, V3 } from "./core";

export type BrainMood3D = "happy" | "neutral" | "shock" | "worried" | "scared";

const LOBES: [number, number, number, number][] = [
  [-0.36, 0.08, 0, 0.44],
  [0.36, 0.08, 0, 0.44],
  [-0.16, 0.34, -0.05, 0.42],
  [0.18, 0.34, -0.05, 0.42],
  [-0.52, -0.1, -0.06, 0.34],
  [0.52, -0.1, -0.06, 0.34],
  [0, -0.06, 0.04, 0.44],
  [0, 0.2, -0.26, 0.44],
];

// Zig-zag crack polylines on the front of the brain
const CRACKS: V3[][] = [
  [
    [-0.3, 0.55, 0.3],
    [-0.2, 0.38, 0.42],
    [-0.34, 0.24, 0.44],
    [-0.22, 0.12, 0.48],
  ],
  [
    [0.55, 0.3, 0.28],
    [0.42, 0.2, 0.4],
    [0.52, 0.02, 0.42],
    [0.4, -0.08, 0.44],
  ],
  [
    [-0.7, -0.05, 0.2],
    [-0.52, -0.12, 0.34],
    [-0.5, -0.3, 0.3],
  ],
  [
    [0.1, -0.44, 0.34],
    [0.05, -0.3, 0.44],
    [0.18, -0.22, 0.44],
  ],
];

// Cute pink brain mascot, feet at y = 0, ~2.3 units tall, facing +z
export const Brain3D: React.FC<{
  readonly pos?: V3;
  readonly scale?: number;
  readonly rotY?: number;
  readonly mood?: BrainMood3D;
  readonly cracks?: number;
  readonly drain?: number;
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly lookX?: number;
  readonly walk?: number;
  readonly talking?: boolean;
}> = ({ pos = [0, 0, 0], scale = 1, rotY = 0, mood = "happy", cracks = 0, drain = 0, leftArm = 35, rightArm = 35, lookX = 0, walk, talking = false }) => {
  const frame = useCurrentFrame();
  if (scale < 0.01) {
    return null;
  }
  const color = `#${new THREE.Color("#ff9ec0").lerp(new THREE.Color("#b5b5b5"), drain).getHexString()}`;
  const fold = `#${new THREE.Color("#e87aa3").lerp(new THREE.Color("#969696"), drain).getHexString()}`;
  const bob = walk === undefined ? Math.sin(frame * 0.12) * 0.03 : Math.abs(Math.sin(walk)) * 0.06;
  const swing = walk === undefined ? 0 : Math.sin(walk) * 0.5;
  const blink = frame % 110 < 4 ? 0.1 : 1;
  const scared = mood === "shock" || mood === "scared";
  const open = talking ? Math.abs(Math.sin(frame * 0.55)) : 0;
  const arm = (side: 1 | -1, deg: number): V3 => {
    const a = (deg * Math.PI) / 180;
    return [side * (0.66 + Math.sin(a) * 0.55), 1.25 - Math.cos(a) * 0.55, 0.05];
  };

  return (
    <group position={pos} rotation={[0, rotY, 0]} scale={scale}>
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Limb from={[s * 0.2, 0.9, 0]} to={[s * 0.24, 0.08, Math.sin(s * swing) * 0.3]} radius={0.05} color="#2a2a2a" />
          <Ball pos={[s * 0.24, 0.06, 0.08 + Math.sin(s * swing) * 0.3]} r={1} scale={[0.12, 0.06, 0.18]} color="#2a2a2a" />
          <Limb from={[s * 0.62, 1.25, 0]} to={arm(s as 1 | -1, s === 1 ? rightArm : leftArm)} radius={0.045} color="#2a2a2a" />
          <Ball pos={arm(s as 1 | -1, s === 1 ? rightArm : leftArm)} r={0.08} color="#2a2a2a" />
        </React.Fragment>
      ))}

      <group position={[0, 1.45 + bob, 0]}>
        {LOBES.map(([x, y, z, r]) => (
          <Ball key={`${x}${y}${z}`} pos={[x, y, z]} r={r} color={color} roughness={0.45} />
        ))}
        {/* Central fissure and a few folds */}
        <mesh position={[0, 0.62, -0.1]} rotation={[Math.PI / 2 - 0.2, 0, 0]}>
          <capsuleGeometry args={[0.03, 0.5, 4, 8]} />
          <Clay color={fold} />
        </mesh>
        {[
          [-0.55, 0.2, 0.3, 0.6],
          [0.55, 0.22, 0.3, -0.6],
          [-0.3, -0.35, 0.38, 0.2],
          [0.35, -0.33, 0.38, -0.2],
        ].map(([x, y, z, rz]) => (
          <mesh key={`${x}${y}`} position={[x, y, z]} rotation={[0, 0, rz]}>
            <torusGeometry args={[0.12, 0.02, 6, 16, Math.PI]} />
            <Clay color={fold} />
          </mesh>
        ))}

        {/* Eyes */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.21, 0.08, 0.42]} scale={[1, blink, 1]}>
            <Ball pos={[0, 0, 0]} r={1} scale={[0.19, 0.22, 0.12]} color="#ffffff" roughness={0.3} />
            <Ball pos={[lookX * 0.06, 0, 0.1]} r={scared ? 0.06 : 0.085} color="#1f1f1f" roughness={0.2} />
            <mesh position={[lookX * 0.06 + 0.03, 0.035, 0.17]}>
              <sphereGeometry args={[0.025, 10, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
        {(mood === "worried" || mood === "scared") &&
          [-1, 1].map((s) => (
            <mesh key={`b${s}`} position={[s * 0.21, 0.36, 0.44]} rotation={[0, 0, Math.PI / 2 - s * 0.35]}>
              <capsuleGeometry args={[0.02, 0.14, 4, 8]} />
              <Clay color="#2a2a2a" />
            </mesh>
          ))}

        {/* Mouth */}
        {talking ? (
          <Ball pos={[0, -0.26, 0.46]} r={1} scale={[0.1, 0.02 + open * 0.07, 0.04]} color="#7a1f3d" />
        ) : mood === "happy" ? (
          <group position={[0, -0.24, 0.45]}>
            <Ball pos={[0, 0, 0]} r={1} scale={[0.13, 0.08, 0.05]} color="#c2185b" />
          </group>
        ) : scared ? (
          <Ball pos={[0, -0.27, 0.45]} r={1} scale={[0.07, 0.1, 0.04]} color="#3a0f1f" />
        ) : mood === "worried" ? (
          <Ball pos={[0, -0.26, 0.46]} r={1} scale={[0.09, 0.015, 0.03]} color="#3a0f1f" />
        ) : (
          <Ball pos={[0, -0.25, 0.46]} r={1} scale={[0.08, 0.014, 0.03]} color="#3a0f1f" />
        )}

        {/* Cracks appear segment by segment */}
        {CRACKS.map((line, li) =>
          line.slice(1).map((p, si) => {
            const t = cracks * CRACKS.length - li;
            const need = (si + 1) / (line.length - 1);
            if (t < need - 1 / (line.length - 1) + 0.01) {
              return null;
            }
            return <Limb key={`${li}-${si}`} from={line[si]} to={p} radius={0.03} color="#2a2a2a" />;
          }),
        )}
      </group>
    </group>
  );
};
