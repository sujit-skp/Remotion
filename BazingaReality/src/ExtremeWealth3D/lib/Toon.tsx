import React from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { Ball, Clay, Limb, RBox, V3 } from "./core";

export type Expr = "neutral" | "happy" | "grin" | "sad" | "angry" | "shock" | "smug" | "worried";

export interface ToonProps {
  readonly pos?: V3;
  readonly rotY?: number;
  readonly scale?: number;
  readonly shirt?: string;
  readonly pants?: string;
  readonly shoes?: string;
  readonly skin?: string;
  readonly outfit?: "casual" | "suit";
  readonly tie?: string;
  readonly hat?: "none" | "cap" | "tophat";
  readonly hatColor?: string;
  readonly hair?: string;
  readonly expr?: Expr;
  readonly talking?: boolean;
  // [raise, forward] in degrees: raise 0 = down, 90 = sideways, 180 = up; forward 90 = pointing at camera
  readonly leftArm?: [number, number];
  readonly rightArm?: [number, number];
  readonly crossed?: boolean;
  readonly walk?: number;
  readonly sitting?: boolean;
  readonly shades?: boolean;
  readonly monocle?: boolean;
  readonly earpiece?: boolean;
  readonly heart?: number;
  readonly heartDrain?: number;
  readonly blinkOffset?: number;
  readonly lookUp?: number;
  readonly rightItem?: React.ReactNode;
  readonly leftItem?: React.ReactNode;
}

const ARM = 0.8;
const INK = "#1f1f1f";

const darker = (c: string, f = 0.78) => `#${new THREE.Color(c).multiplyScalar(f).getHexString()}`;

// Chunky toy character, ~2.9 units tall, feet at y = 0, facing +z
export const Toon: React.FC<ToonProps> = ({
  pos = [0, 0, 0],
  rotY = 0,
  scale = 1,
  shirt = "#1f63c6",
  pants = "#3b4252",
  shoes = "#fafafa",
  skin = "#f3c6a0",
  outfit = "casual",
  tie = "#e8372c",
  hat = "none",
  hatColor = "#1f63c6",
  hair = "#5b3a24",
  expr = "neutral",
  talking = false,
  leftArm = [22, 8],
  rightArm = [22, 8],
  crossed = false,
  walk,
  sitting = false,
  shades = false,
  monocle = false,
  earpiece = false,
  heart = 0,
  heartDrain = 0,
  blinkOffset = 0,
  lookUp = 0,
  rightItem,
  leftItem,
}) => {
  const frame = useCurrentFrame();
  if (scale < 0.01) {
    return null;
  }
  const dy = sitting ? -0.15 : 0;
  const walking = walk !== undefined;
  const swing = walking ? Math.sin(walk) : 0;
  const bounce = walking ? Math.abs(Math.sin(walk)) * 0.05 : 0;
  const blink = (frame + blinkOffset) % 90 < 4 ? 0.12 : 1;
  const open = talking ? Math.abs(Math.sin(frame * 0.55)) : 0;

  // Arms
  const hand = (side: 1 | -1, [raise, fwd]: [number, number]): V3 => {
    const r = (raise * Math.PI) / 180;
    const f = ((fwd + (walking ? side * swing * 25 : 0)) * Math.PI) / 180;
    const sx = side * 0.42;
    const sy = 1.72 + dy;
    return [sx + side * Math.sin(r) * Math.cos(f) * ARM, sy - Math.cos(r) * ARM, Math.sin(r) * Math.sin(f) * ARM];
  };
  const L: V3 = crossed ? [0.24, 1.5 + dy, 0.44] : hand(-1, leftArm);
  const R: V3 = crossed ? [-0.24, 1.44 + dy, 0.46] : hand(1, rightArm);

  // Legs
  const legs: { hip: V3; knee?: V3; foot: V3 }[] = [-1, 1].map((s) => {
    if (sitting) {
      return { hip: [s * 0.17, 0.87, 0], knee: [s * 0.19, 0.87, 0.52], foot: [s * 0.19, 0.2, 0.58] };
    }
    const a = walking ? s * swing * 0.5 : 0;
    return { hip: [s * 0.17, 1.02, 0], foot: [s * 0.19, 1.02 - Math.cos(a) * 0.82, Math.sin(a) * 0.82 + 0.03] };
  });

  const heartColor = `#${new THREE.Color("#e8372c").lerp(new THREE.Color("#9a9a9a"), heartDrain).getHexString()}`;
  const pulse = 1 + Math.sin(frame * 0.25) * 0.07 * (1 - heartDrain);

  // Mouth
  const mouth = (() => {
    if (talking) {
      return <Ball pos={[0, -0.21, 0.46]} r={1} scale={[0.09, 0.02 + open * 0.06, 0.04]} color="#5b2626" />;
    }
    switch (expr) {
      case "happy":
        return (
          <mesh position={[0, -0.16, 0.46]} rotation={[0, 0, Math.PI]}>
            <torusGeometry args={[0.1, 0.022, 8, 20, Math.PI]} />
            <Clay color="#5b2626" />
          </mesh>
        );
      case "smug":
        return (
          <mesh position={[0.05, -0.17, 0.46]} rotation={[0, 0, Math.PI + 0.3]}>
            <torusGeometry args={[0.08, 0.02, 8, 20, Math.PI]} />
            <Clay color="#5b2626" />
          </mesh>
        );
      case "sad":
      case "angry":
        return (
          <mesh position={[0, -0.26, 0.45]}>
            <torusGeometry args={[0.08, 0.02, 8, 20, Math.PI]} />
            <Clay color="#5b2626" />
          </mesh>
        );
      case "grin":
        return (
          <group position={[0, -0.2, 0.44]}>
            <Ball pos={[0, 0, 0]} r={1} scale={[0.15, 0.09, 0.05]} color="#5b2626" />
            <Ball pos={[0, 0.045, 0.02]} r={1} scale={[0.12, 0.025, 0.03]} color="#ffffff" />
          </group>
        );
      case "shock":
        return <Ball pos={[0, -0.21, 0.45]} r={1} scale={[0.07, 0.09, 0.04]} color="#5b2626" />;
      default:
        return <Ball pos={[0, -0.2, 0.465]} r={1} scale={[0.08, 0.014, 0.03]} color="#5b2626" />;
    }
  })();
  const browTilt = expr === "angry" ? 0.38 : expr === "worried" || expr === "sad" ? -0.3 : 0;
  const browLift = expr === "shock" ? 0.06 : 0;
  const eyeScale = expr === "shock" ? 1.3 : 1;

  return (
    <group position={[pos[0], pos[1] + bounce, pos[2]]} rotation={[0, rotY, 0]} scale={scale}>
      {/* Legs and shoes */}
      {legs.map(({ hip, knee, foot }, i) => (
        <React.Fragment key={i}>
          {knee ? (
            <>
              <Limb from={hip} to={knee} radius={0.15} color={pants} />
              <Limb from={knee} to={foot} radius={0.14} color={pants} />
            </>
          ) : (
            <Limb from={hip} to={foot} radius={0.15} color={pants} />
          )}
          <Ball pos={[foot[0], Math.max(0.1, foot[1] - 0.1), foot[2] + 0.08]} r={1} scale={[0.16, 0.1, 0.26]} color={shoes} />
        </React.Fragment>
      ))}

      {/* Torso */}
      <Limb from={[0, 1.2 + dy, 0]} to={[0, 1.75 + dy, 0]} radius={0.38} color={shirt} />
      {outfit === "casual" ? (
        <mesh position={[0, 2.08 + dy, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.06, 10, 24]} />
          <Clay color={darker(shirt)} />
        </mesh>
      ) : (
        <>
          <Ball pos={[0, 1.86 + dy, 0.27]} r={1} scale={[0.11, 0.15, 0.05]} color="#ffffff" />
          <RBox pos={[0, 1.72 + dy, 0.36]} size={[0.08, 0.34, 0.04]} radius={0.02} color={tie} rotation={[-0.12, 0, 0]} />
          <Ball pos={[0, 1.42 + dy, 0.38]} r={0.03} color={INK} />
          <Ball pos={[0, 1.28 + dy, 0.37]} r={0.03} color={INK} />
        </>
      )}

      {heart > 0 && (
        <group position={[-0.17, 1.6 + dy, 0.37]} scale={heart * pulse}>
          <Ball pos={[-0.05, 0.03, 0]} r={0.07} color={heartColor} emissive="#ff2a1a" emissiveIntensity={0.5 * (1 - heartDrain)} roughness={0.3} />
          <Ball pos={[0.05, 0.03, 0]} r={0.07} color={heartColor} emissive="#ff2a1a" emissiveIntensity={0.5 * (1 - heartDrain)} roughness={0.3} />
          <mesh position={[0, -0.06, 0]} rotation={[0, 0, Math.PI]}>
            <coneGeometry args={[0.105, 0.15, 24]} />
            <Clay color={heartColor} emissive="#ff2a1a" emissiveIntensity={0.5 * (1 - heartDrain)} roughness={0.3} />
          </mesh>
          <Ball pos={[0, 0, 0]} r={0.17} color="#ff4a3a" opacity={0.22 * (1 - heartDrain)} shadow={false} />
        </group>
      )}

      {/* Arms */}
      <Limb from={[-0.42, 1.72 + dy, 0]} to={L} radius={0.1} color={shirt} />
      <Limb from={[0.42, 1.72 + dy, 0]} to={R} radius={0.1} color={shirt} />
      <Ball pos={L} r={0.11} color={skin} />
      <Ball pos={R} r={0.11} color={skin} />
      {leftItem && <group position={L}>{leftItem}</group>}
      {rightItem && <group position={R}>{rightItem}</group>}

      {/* Head */}
      <group position={[0, 2.45 + dy, 0]} rotation={[-lookUp, 0, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.5, 48, 36]} />
          <Clay color={skin} roughness={0.55} />
        </mesh>
        {shades ? (
          <>
            {[-1, 1].map((s) => (
              <RBox key={s} pos={[s * 0.17, 0.06, 0.47]} size={[0.2, 0.12, 0.05]} radius={0.03} color={INK} roughness={0.2} />
            ))}
            <RBox pos={[0, 0.08, 0.49]} size={[0.12, 0.025, 0.02]} radius={0.01} color={INK} />
          </>
        ) : (
          [-1, 1].map((s) => (
            <group key={s} position={[s * 0.17, 0.05, 0.45]} scale={[eyeScale, blink * eyeScale, eyeScale]}>
              <mesh>
                <sphereGeometry args={[0.07, 20, 16]} />
                <meshStandardMaterial color={INK} roughness={0.2} />
              </mesh>
              <mesh position={[0.022, 0.025, 0.055]}>
                <sphereGeometry args={[0.02, 10, 8]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
          ))
        )}
        {[-1, 1].map((s) => (
          <mesh key={`b${s}`} position={[s * 0.17, 0.2 + browLift, 0.45]} rotation={[0, 0, Math.PI / 2 + s * browTilt]}>
            <capsuleGeometry args={[0.018, 0.1, 4, 8]} />
            <Clay color={darker(hair, 0.9)} />
          </mesh>
        ))}
        <Ball pos={[0, -0.05, 0.5]} r={0.045} color={darker(skin, 0.95)} />
        {[-1, 1].map((s) => (
          <Ball key={`c${s}`} pos={[s * 0.28, -0.1, 0.39]} r={1} scale={[0.07, 0.05, 0.03]} color="#f59a8f" shadow={false} />
        ))}
        {mouth}

        {hat === "none" && (
          <mesh position={[0, 0.02, -0.02]} castShadow>
            <sphereGeometry args={[0.53, 40, 20, 0, Math.PI * 2, 0, 1.25]} />
            <Clay color={hair} roughness={0.85} />
          </mesh>
        )}
        {hat === "cap" && (
          <>
            <mesh position={[0, 0.01, -0.01]} castShadow>
              <sphereGeometry args={[0.54, 40, 20, 0, Math.PI * 2, 0, 1.18]} />
              <Clay color={hatColor} />
            </mesh>
            <mesh position={[0, 0.22, 0.4]} rotation={[0.1, 0, 0]} scale={[1, 1, 1.15]} castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.04, 32, 1, false, -Math.PI / 2, Math.PI]} />
              <Clay color={hatColor} />
            </mesh>
          </>
        )}
        {hat === "tophat" && (
          <>
            <mesh position={[0, 0.42, 0]} castShadow>
              <cylinderGeometry args={[0.5, 0.5, 0.05, 40]} />
              <Clay color={INK} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.74, 0]} castShadow>
              <cylinderGeometry args={[0.3, 0.3, 0.62, 40]} />
              <Clay color={INK} roughness={0.35} />
            </mesh>
            <mesh position={[0, 0.52, 0]}>
              <cylinderGeometry args={[0.305, 0.305, 0.1, 40]} />
              <Clay color="#e8372c" />
            </mesh>
          </>
        )}
        {monocle && (
          <>
            <mesh position={[0.17, 0.05, 0.5]}>
              <torusGeometry args={[0.1, 0.016, 10, 28]} />
              <Clay color="#f5b700" metalness={0.6} roughness={0.3} />
            </mesh>
            <Limb from={[0.27, 0.04, 0.46]} to={[0.3, -0.45, 0.28]} radius={0.008} color="#f5b700" />
          </>
        )}
        {earpiece && (
          <>
            <Ball pos={[-0.5, -0.02, 0.05]} r={0.05} color={INK} />
            <Limb from={[-0.5, -0.06, 0.05]} to={[-0.36, -0.5, 0.12]} radius={0.01} color={INK} />
          </>
        )}
      </group>
    </group>
  );
};

type CastProps = Omit<ToonProps, "shirt" | "hat" | "hatColor" | "outfit">;

export const Everyman3D: React.FC<CastProps> = (p) => <Toon shirt="#1f63c6" hat="cap" hatColor="#1f63c6" pants="#3b4252" {...p} />;

export const Billionaire3D: React.FC<CastProps> = ({ heart = 1, ...p }) => (
  <Toon shirt="#f5b700" outfit="suit" tie="#e8372c" hat="tophat" monocle heart={heart} pants="#c98f00" shoes="#2b2b2b" expr="smug" {...p} />
);

export const YesMan3D: React.FC<CastProps> = (p) => (
  <Toon shirt="#5b6472" outfit="suit" tie="#2b2b2b" pants="#4a515c" shoes="#2b2b2b" earpiece expr="grin" hair="#2e2e2e" {...p} />
);

export const Bouncer3D: React.FC<CastProps> = (p) => (
  <Toon shirt="#232323" outfit="suit" tie="#111111" pants="#1b1b1b" shoes="#111111" shades crossed hair="#111111" {...p} />
);

export const Plain3D: React.FC<ToonProps> = (p) => <Toon {...p} />;
