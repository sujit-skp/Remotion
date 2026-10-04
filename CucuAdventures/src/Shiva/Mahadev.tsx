import React from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { Ball, Glow, Limb, Mat, RBox, V3 } from "../lib/core";

const SKIN = "#5d8fe0";
const SKIN_DARK = "#4a78c4";
const HAIR = "#2a1d17";
const TIGER = "#e8962e";
const RUDRAKSHA = "#7a3e1d";
const SNAKE = "#2f9e5a";
const GOLD = "#f5c542";

// Closed eyelid: a small downward arc
const ClosedEye: React.FC<{ readonly pos: V3 }> = ({ pos }) => (
  <mesh position={pos} rotation={[0, 0, Math.PI]}>
    <torusGeometry args={[0.07, 0.016, 8, 20, Math.PI]} />
    <Mat color="#1c1c2e" />
  </mesh>
);

// Mahadev seated in padmasana (meditation), facing +z. Seat surface at y = 0.
// `thirdEye` 0 = closed, 1 = fully open and blazing. `glow` drives the aura.
export const Mahadev: React.FC<{ readonly pos?: V3; readonly scale?: number; readonly thirdEye?: number; readonly glow?: number }> = ({
  pos = [0, 0, 0],
  scale = 1,
  thirdEye = 0,
  glow = 0.5,
}) => {
  const frame = useCurrentFrame();
  const breathe = Math.sin(frame * 0.07) * 0.015;
  const headY = 1.88 + breathe;

  return (
    <group position={pos} scale={scale}>
      {/* Crossed legs: tiger-skin dhoti over the thighs, blue shins crossing in front */}
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Limb from={[s * 0.2, 0.28, 0]} to={[s * 0.82, 0.22, 0.38]} radius={0.21} color={TIGER} roughness={0.8} />
          <Limb from={[s * 0.78, 0.2, 0.42]} to={[-s * 0.22, 0.16, 0.62]} radius={0.14} color={SKIN} />
          <Ball pos={[-s * 0.28, 0.14, 0.66]} r={1} scale={[0.14, 0.08, 0.2]} color={SKIN_DARK} />
        </React.Fragment>
      ))}
      {/* Tiger stripes */}
      {[-0.55, -0.35, 0.35, 0.55].map((x) => (
        <RBox key={x} pos={[x, 0.46, 0.2 + Math.abs(x) * 0.2]} size={[0.05, 0.05, 0.28]} color="#2b1a0e" radius={0.02} rotation={[0.3, x > 0 ? -0.6 : 0.6, 0]} />
      ))}

      {/* Torso */}
      <Limb from={[0, 0.5, 0]} to={[0, 1.2 + breathe, 0]} radius={0.42} color={SKIN} roughness={0.5} />
      {/* Sacred thread (janeu) */}
      <mesh position={[0.02, 0.95 + breathe, 0.05]} rotation={[0.35, 0, 0.6]}>
        <torusGeometry args={[0.46, 0.012, 6, 48]} />
        <Mat color="#fff7df" />
      </mesh>

      {/* Rudraksha mala */}
      {new Array(18).fill(true).map((_, i) => {
        const a = (i / 18) * Math.PI * 1.2 + Math.PI * 0.9;
        return <Ball key={i} pos={[Math.cos(a) * 0.36, 1.18 + breathe + Math.sin(a) * 0.3 - 0.05, 0.3 + Math.abs(Math.cos(a)) * 0.05]} r={0.05} color={RUDRAKSHA} roughness={0.7} />;
      })}

      {/* Vasuki, the serpent around the neck */}
      <mesh position={[0, 1.44 + breathe, 0.02]} rotation={[Math.PI / 2 - 0.15, 0, 0]} castShadow>
        <torusGeometry args={[0.32, 0.065, 12, 40]} />
        <Mat color={SNAKE} roughness={0.4} />
      </mesh>
      <group position={[0.34, 1.62 + breathe, 0.26]} rotation={[0, -0.4, 0]}>
        <Limb from={[0, -0.18, 0]} to={[0, 0.02, 0]} radius={0.06} color={SNAKE} roughness={0.4} />
        <Ball pos={[0, 0.1, 0.03]} r={1} scale={[0.12, 0.09, 0.13]} color={SNAKE} roughness={0.4} />
        <Ball pos={[-0.05, 0.14, 0.1]} r={0.018} color="#111" />
        <Ball pos={[0.05, 0.14, 0.1]} r={0.018} color="#111" />
      </group>

      {/* Arms: hands resting on the knees in gyan mudra */}
      {[-1, 1].map((s) => (
        <React.Fragment key={`a${s}`}>
          <Ball pos={[s * 0.44, 1.28 + breathe, 0]} r={0.14} color={SKIN} />
          <Limb from={[s * 0.46, 1.25 + breathe, 0]} to={[s * 0.72, 0.8, 0.22]} radius={0.11} color={SKIN} />
          <Limb from={[s * 0.72, 0.8, 0.22]} to={[s * 0.8, 0.42, 0.5]} radius={0.1} color={SKIN} />
          <Ball pos={[s * 0.8, 0.38, 0.55]} r={0.11} color={SKIN} />
          <mesh position={[s * 0.8, 0.42, 0.62]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.04, 0.018, 8, 16]} />
            <Mat color={SKIN_DARK} />
          </mesh>
          {/* Rudraksha armband */}
          <mesh position={[s * 0.6, 1.02 + breathe, 0.12]} rotation={[Math.PI / 2 - 0.3, s * 0.4, 0]}>
            <torusGeometry args={[0.12, 0.025, 8, 20]} />
            <Mat color={RUDRAKSHA} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Head */}
      <group position={[0, headY, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.5, 48, 36]} />
          <Mat color={SKIN} roughness={0.45} />
        </mesh>
        {/* Serene closed eyes and a gentle smile */}
        <ClosedEye pos={[-0.17, 0.02, 0.47]} />
        <ClosedEye pos={[0.17, 0.02, 0.47]} />
        <mesh position={[0, -0.2, 0.46]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.08, 0.016, 8, 20, Math.PI]} />
          <Mat color="#1c1c2e" />
        </mesh>
        <Ball pos={[0, -0.07, 0.5]} r={0.045} color={SKIN_DARK} />
        {/* Tripundra (three white lines) */}
        {[0.2, 0.25, 0.3].map((y) => (
          <RBox key={y} pos={[0, y, 0.43 - (y - 0.2) * 0.35]} size={[0.44, 0.022, 0.02]} color="#fbf7ee" radius={0.01} rotation={[-0.35, 0, 0]} />
        ))}
        {/* Third eye: closed line, then opens with a blaze of light */}
        {thirdEye < 0.05 ? (
          <RBox pos={[0, 0.26, 0.45]} size={[0.018, 0.1, 0.02]} color="#b3202a" radius={0.008} rotation={[-0.35, 0, 0]} />
        ) : (
          <group position={[0, 0.26, 0.46]} rotation={[-0.35, 0, 0]}>
            <Ball pos={[0, 0, 0]} r={1} scale={[0.035 * thirdEye + 0.01, 0.07, 0.02]} color="#ffd27a" emissive="#ff7a1a" emissiveIntensity={3 * thirdEye} />
            <Glow pos={[0, 0, 0.02]} r={0.12 * thirdEye} color="#ffb347" intensity={2.5} opacity={0.35} />
          </group>
        )}
        {/* Ears with kundal */}
        {[-1, 1].map((s) => (
          <React.Fragment key={`e${s}`}>
            <Ball pos={[s * 0.49, -0.02, 0]} r={1} scale={[0.07, 0.13, 0.08]} color={SKIN} />
            <mesh position={[s * 0.52, -0.2, 0.02]} rotation={[0, s * Math.PI / 2, 0]}>
              <torusGeometry args={[0.06, 0.015, 8, 20]} />
              <Mat color={GOLD} metalness={0.7} roughness={0.25} />
            </mesh>
          </React.Fragment>
        ))}
        {/* Hair: cap at the back + flowing locks to the shoulders */}
        <mesh position={[0, 0.03, -0.04]} castShadow>
          <sphereGeometry args={[0.53, 40, 24, 0, Math.PI * 2, 0, 1.1]} />
          <Mat color={HAIR} roughness={0.9} />
        </mesh>
        <mesh position={[0, 0, -0.08]} castShadow>
          <sphereGeometry args={[0.54, 40, 24, Math.PI * 0.62, Math.PI * 0.76, 0.6, 1.9]} />
          <meshStandardMaterial color={HAIR} roughness={0.9} side={THREE.DoubleSide} />
        </mesh>
        {[-1, 1].map((s) => (
          <Limb key={`l${s}`} from={[s * 0.4, -0.1, -0.2]} to={[s * 0.5, -0.65, -0.1]} radius={0.09} color={HAIR} roughness={0.9} />
        ))}
        {/* Jata (matted hair bun) wrapped with rudraksha */}
        <Ball pos={[0, 0.58, -0.06]} r={0.3} color={HAIR} roughness={0.9} />
        <Ball pos={[0, 0.84, -0.08]} r={0.22} color={HAIR} roughness={0.9} />
        <Ball pos={[0, 1.04, -0.09]} r={0.14} color={HAIR} roughness={0.9} />
        <mesh position={[0, 0.7, -0.07]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.26, 0.03, 8, 24]} />
          <Mat color={RUDRAKSHA} />
        </mesh>
        {/* Crescent moon */}
        <mesh position={[0.2, 0.82, 0.12]} rotation={[0, 0.3, -0.6]}>
          <torusGeometry args={[0.14, 0.035, 10, 28, Math.PI * 1.15]} />
          <Mat color="#fffbe8" emissive="#fff3c4" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* Aura behind the head */}
      <group position={[0, headY + 0.1, -0.55]}>
        <mesh>
          <torusGeometry args={[0.95, 0.03, 8, 64]} />
          <Mat color={GOLD} emissive={GOLD} emissiveIntensity={0.8 + glow * 2} />
        </mesh>
        <mesh>
          <circleGeometry args={[0.93, 64]} />
          <meshBasicMaterial color="#ffe7a3" transparent opacity={0.15 + glow * 0.25} />
        </mesh>
      </group>
    </group>
  );
};

// Trishul with the damaru tied to it; base at pos
export const Trishul: React.FC<{ readonly pos: V3; readonly scale?: number; readonly glow?: number }> = ({ pos, scale = 1, glow = 0 }) => {
  const frame = useCurrentFrame();
  const sway = Math.sin(frame * 0.12) * 0.15;
  const metal = { color: "#d9dde3", metalness: 0.85, roughness: 0.2, emissive: "#ffd27a", emissiveIntensity: glow * 0.6 };
  return (
    <group position={pos} scale={scale}>
      <Limb from={[0, 0, 0]} to={[0, 3.1, 0]} radius={0.035} color="#8a5a34" roughness={0.6} />
      <Limb from={[0, 3.1, 0]} to={[0, 3.9, 0]} radius={0.04} {...metal} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Limb from={[0, 3.2, 0]} to={[s * 0.32, 3.3, 0]} radius={0.035} {...metal} />
          <Limb from={[s * 0.32, 3.3, 0]} to={[s * 0.3, 3.75, 0]} radius={0.035} {...metal} />
          <mesh position={[s * 0.3, 3.82, 0]}>
            <coneGeometry args={[0.06, 0.16, 12]} />
            <Mat {...metal} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 3.97, 0]}>
        <coneGeometry args={[0.07, 0.2, 12]} />
        <Mat {...metal} />
      </mesh>
      {/* Damaru hanging on a cord */}
      <group position={[0.02, 2.95, 0.05]} rotation={[0, 0, sway]}>
        <Limb from={[0, 0, 0]} to={[0.08, -0.3, 0]} radius={0.008} color="#c0392b" />
        <group position={[0.1, -0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.1, 0.03, 0.16, 20]} />
            <Mat color="#b5774a" />
          </mesh>
          <mesh position={[0, -0.08, 0]}>
            <cylinderGeometry args={[0.03, 0.1, 0.16, 20]} />
            <Mat color="#b5774a" />
          </mesh>
          <mesh>
            <torusGeometry args={[0.035, 0.012, 6, 16]} />
            <Mat color="#c0392b" />
          </mesh>
        </group>
      </group>
    </group>
  );
};
