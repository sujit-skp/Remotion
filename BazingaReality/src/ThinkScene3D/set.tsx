import React from "react";
import * as THREE from "three";
import { random } from "remotion";
import { Ball, Clay, Limb, V3 } from "./parts";

const WOOD = "#c68b59";

// Floating round platform with a curved peach back wall, rug and a window
export const Room: React.FC = () => (
  <group>
    <mesh position={[0, -0.25, 0]} receiveShadow>
      <cylinderGeometry args={[4.2, 4.0, 0.5, 64]} />
      <Clay color="#f3e3cf" />
    </mesh>
    <mesh position={[0, 2.25, 0]} receiveShadow>
      <cylinderGeometry args={[3.95, 3.95, 4.5, 64, 1, true, Math.PI / 2, Math.PI]} />
      <meshStandardMaterial color="#f5b99a" roughness={0.9} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0.3, 0.02, 0.35]} receiveShadow>
      <cylinderGeometry args={[1.5, 1.5, 0.04, 64]} />
      <Clay color="#7cc6bd" roughness={0.95} />
    </mesh>
    <group position={[1.1, 2.9, -3.6]}>
      <mesh>
        <circleGeometry args={[0.75, 48]} />
        <meshBasicMaterial color="#cdeaff" />
      </mesh>
      <mesh>
        <torusGeometry args={[0.75, 0.07, 12, 48]} />
        <Clay color="#ffffff" />
      </mesh>
      <mesh>
        <boxGeometry args={[1.5, 0.06, 0.06]} />
        <Clay color="#ffffff" />
      </mesh>
      <mesh>
        <boxGeometry args={[0.06, 1.5, 0.06]} />
        <Clay color="#ffffff" />
      </mesh>
    </group>
  </group>
);

export const Stool: React.FC = () => (
  <group>
    <mesh position={[0, 0.8, 0.1]} castShadow receiveShadow>
      <cylinderGeometry args={[0.44, 0.42, 0.1, 40]} />
      <Clay color={WOOD} />
    </mesh>
    {[0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      return (
        <Limb
          key={i}
          from={[Math.sin(a) * 0.26, 0.76, 0.1 + Math.cos(a) * 0.26]}
          to={[Math.sin(a) * 0.36, 0.03, 0.1 + Math.cos(a) * 0.36]}
          radius={0.045}
          color={WOOD}
        />
      );
    })}
  </group>
);

const LEAVES: [number, number, number][] = [
  [0, 1.3, 0.2],
  [0.7, 1.15, 0.9],
  [-0.6, 1.2, -0.8],
  [1.4, 1.0, 0.5],
  [-1.3, 1.05, 0.4],
  [2.2, 0.95, 0.6],
  [-2.1, 0.9, -0.5],
];

export const Plant: React.FC<{ readonly frame: number }> = ({ frame }) => (
  <group position={[-2.75, 0, -1.9]}>
    <mesh position={[0, 0.3, 0]} castShadow>
      <cylinderGeometry args={[0.36, 0.26, 0.6, 32]} />
      <Clay color="#d9774f" />
    </mesh>
    {LEAVES.map(([angle, height, tilt], i) => (
      <group key={i} rotation={[0, angle, tilt * 0.5 + Math.sin(frame * 0.05 + i) * 0.03]}>
        <Limb from={[0, 0.55, 0]} to={[0.15, height, 0]} radius={0.025} color="#3f8f3f" />
        <Ball pos={[0.3, height + 0.05, 0]} r={1} scale={[0.34, 0.12, 0.2]} color="#4caf50" />
      </group>
    ))}
  </group>
);

export const Lamp: React.FC = () => (
  <group position={[2.65, 0, -1.8]}>
    <mesh position={[0, 0.04, 0]} castShadow>
      <cylinderGeometry args={[0.3, 0.34, 0.08, 32]} />
      <Clay color="#3b3b3b" />
    </mesh>
    <Limb from={[0, 0.05, 0]} to={[0, 2.5, 0]} radius={0.035} color="#3b3b3b" />
    <mesh position={[0, 2.6, 0]}>
      <cylinderGeometry args={[0.22, 0.46, 0.45, 32, 1, true]} />
      <meshStandardMaterial
        color="#fff1d6"
        emissive="#ffd48a"
        emissiveIntensity={0.9}
        side={THREE.DoubleSide}
      />
    </mesh>
    <pointLight position={[0, 2.45, 0.2]} color="#ffcf8a" intensity={9} distance={7} decay={2} />
  </group>
);

// Small round side table with an hourglass that empties as progress goes 0 → 1
export const HourglassTable: React.FC<{ readonly progress: number }> = ({ progress }) => {
  const bulbH = 0.3;
  const neckY = 1.36;
  const top = Math.max(0.001, 1 - progress);
  const bottom = Math.max(0.001, progress);
  const flowing = progress > 0 && progress < 1;
  return (
    <group position={[1.75, 0, 0.75]}>
      <mesh position={[0, 0.84, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.38, 0.07, 40]} />
        <Clay color={WOOD} />
      </mesh>
      <Limb from={[0, 0.82, 0]} to={[0, 0.06, 0]} radius={0.05} color={WOOD} />
      <mesh position={[0, 0.03, 0]} castShadow>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 32]} />
        <Clay color={WOOD} />
      </mesh>

      {/* Hourglass frame */}
      {[0.9, neckY + bulbH + 0.03].map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 0.06, 32]} />
          <Clay color="#e3a857" />
        </mesh>
      ))}
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return (
          <Limb
            key={i}
            from={[Math.sin(a) * 0.18, 0.92, Math.cos(a) * 0.18]}
            to={[Math.sin(a) * 0.18, neckY + bulbH, Math.cos(a) * 0.18]}
            radius={0.018}
            color="#e3a857"
          />
        );
      })}

      {/* Glass bulbs */}
      <mesh position={[0, neckY + bulbH / 2, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.16, bulbH, 32, 1, true]} />
        <meshStandardMaterial color="#e8f6ff" transparent opacity={0.35} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, neckY - bulbH / 2, 0]}>
        <coneGeometry args={[0.16, bulbH, 32, 1, true]} />
        <meshStandardMaterial color="#e8f6ff" transparent opacity={0.35} roughness={0.1} side={THREE.DoubleSide} />
      </mesh>

      {/* Sand: top cone shrinks toward the neck, bottom pile grows */}
      <mesh position={[0, neckY + (bulbH * 0.85 * top) / 2, 0]} rotation={[Math.PI, 0, 0]} scale={[top, top, top]}>
        <coneGeometry args={[0.14, bulbH * 0.85, 32]} />
        <Clay color="#f2b705" emissive="#f2a900" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, 0.93 + (bulbH * 0.7 * bottom) / 2, 0]} scale={[Math.sqrt(bottom), bottom, Math.sqrt(bottom)]}>
        <coneGeometry args={[0.15, bulbH * 0.7, 32]} />
        <Clay color="#f2b705" emissive="#f2a900" emissiveIntensity={0.35} />
      </mesh>
      {flowing && <Limb from={[0, neckY, 0]} to={[0, 0.95 + bulbH * 0.7 * bottom, 0]} radius={0.012} color="#f2b705" />}
    </group>
  );
};

const RED_TOY = {
  color: "#ff5a4e",
  emissive: "#ff3b2f",
  emissiveIntensity: 0.35,
  roughness: 0.25,
  metalness: 0.05,
};

// Chunky glossy question mark: a torus arc hook, a stem and a dot
export const QuestionMark: React.FC<{
  readonly position: V3;
  readonly scale: number;
  readonly spin: number;
}> = ({ position, scale, spin }) => {
  if (scale < 0.01) {
    return null;
  }
  const r = 0.36;
  const tube = 0.13;
  const endAngle = (210 * Math.PI) / 180;
  return (
    <group position={position} scale={scale} rotation={[0, spin, 0]}>
      <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[r, tube, 24, 64, endAngle + Math.PI / 2]} />
        <meshStandardMaterial {...RED_TOY} />
      </mesh>
      <mesh position={[Math.cos(endAngle) * r, Math.sin(endAngle) * r, 0]} castShadow>
        <sphereGeometry args={[tube, 24, 24]} />
        <meshStandardMaterial {...RED_TOY} />
      </mesh>
      <mesh position={[0, -r - 0.16, 0]} castShadow>
        <capsuleGeometry args={[tube, 0.3, 8, 24]} />
        <meshStandardMaterial {...RED_TOY} />
      </mesh>
      <mesh position={[0, -r - 0.74, 0]} castShadow>
        <sphereGeometry args={[tube * 1.25, 24, 24]} />
        <meshStandardMaterial {...RED_TOY} />
      </mesh>
    </group>
  );
};

// Big inflated "NO" made of capsules and a torus
export const NoSign: React.FC<{
  readonly position: V3;
  readonly scale: number;
  readonly wobble: number;
}> = ({ position, scale, wobble }) => {
  if (scale < 0.01) {
    return null;
  }
  const t = 0.13;
  const diag = Math.atan2(0.6, 0.9);
  return (
    <group position={position} scale={scale} rotation={[0, wobble, wobble * 0.3]}>
      <group position={[-0.62, 0, 0]}>
        {[-0.3, 0.3].map((x) => (
          <mesh key={x} position={[x, 0, 0]} castShadow>
            <capsuleGeometry args={[t, 0.9, 8, 24]} />
            <meshStandardMaterial {...RED_TOY} />
          </mesh>
        ))}
        <mesh rotation={[0, 0, diag]} castShadow>
          <capsuleGeometry args={[t, Math.hypot(0.6, 0.9), 8, 24]} />
          <meshStandardMaterial {...RED_TOY} />
        </mesh>
      </group>
      <mesh position={[0.62, 0, 0]} castShadow>
        <torusGeometry args={[0.42, t, 24, 64]} />
        <meshStandardMaterial {...RED_TOY} />
      </mesh>
    </group>
  );
};

// Warm floating dust specks drifting upward
export const Dust: React.FC<{ readonly frame: number }> = ({ frame }) => (
  <group>
    {new Array(40).fill(true).map((_, i) => {
      const x = (random(`dx${i}`) - 0.5) * 8;
      const z = (random(`dz${i}`) - 0.5) * 5;
      const y = 0.3 + ((random(`dy${i}`) * 5 + frame * 0.006 * (0.5 + random(`ds${i}`))) % 5);
      return (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.02 + random(`dr${i}`) * 0.02, 8, 8]} />
          <meshBasicMaterial color="#fff4d6" transparent opacity={0.7} />
        </mesh>
      );
    })}
  </group>
);
