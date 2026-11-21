import React from "react";
import { Ball, Head, Limb, blinkAt, lerp3, ramp } from "./parts";

const SKIN = "#f3c6a0";

// Young character in a blue hoodie, sitting on the stool, chin on fist.
// The "NO" lands around frame 170; the thinker startles at that moment.
export const Thinker: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const shock = ramp(frame, 168, 176);
  const handDrop = ramp(frame, 170, 184);
  const hop = frame >= 170 && frame < 190 ? Math.sin(((frame - 170) / 20) * Math.PI) * 0.12 : 0;
  const breathe = Math.sin(frame * 0.12) * 0.015;
  const lookUp = -0.12 + ramp(frame, 40, 70, 0, -0.12) - shock * 0.22;
  const tilt = Math.sin(frame * 0.035) * 0.07 * (1 - shock);

  const hand = lerp3([0.06, 1.74, 0.82], [0.34, 1.08, 0.72], handDrop);
  const elbow = lerp3([0.3, 1.22, 0.64], [0.5, 1.3, 0.38], handDrop);

  const HOODIE = "#3d7be0";
  const PANTS = "#8d939c";

  return (
    <group position={[0, hop, 0]}>
      {/* Legs */}
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Limb from={[s * 0.19, 1.0, 0.05]} to={[s * 0.22, 1.0, 0.62]} radius={0.16} color={PANTS} />
          <Limb from={[s * 0.22, 1.0, 0.62]} to={[s * 0.22, 0.24, 0.7]} radius={0.14} color={PANTS} />
          <Ball pos={[s * 0.22, 0.12, 0.8]} r={1} scale={[0.17, 0.11, 0.27]} color="#fafafa" />
        </React.Fragment>
      ))}

      {/* Hoodie torso and hood ring */}
      <Limb from={[0, 1.25, 0.05]} to={[0, 1.72 + breathe, 0.2]} radius={0.37} color={HOODIE} />
      <mesh position={[0, 1.86 + breathe, 0.12]} rotation={[Math.PI / 2 - 0.35, 0, 0]} castShadow>
        <torusGeometry args={[0.3, 0.12, 12, 32]} />
        <meshStandardMaterial color="#2f65bf" roughness={0.7} />
      </mesh>
      {[-1, 1].map((s) => (
        <Limb key={`cord${s}`} from={[s * 0.09, 1.8, 0.5]} to={[s * 0.1, 1.55, 0.56]} radius={0.018} color="#ffffff" />
      ))}

      {/* Thinking arm: elbow on knee, fist under the chin */}
      <Limb from={[0.4, 1.6, 0.16]} to={elbow} radius={0.11} color={HOODIE} />
      <Limb from={elbow} to={hand} radius={0.1} color={HOODIE} />
      <Ball pos={hand} r={0.12} color={SKIN} />
      {/* Resting arm */}
      <Limb from={[-0.4, 1.6, 0.16]} to={[-0.52, 1.18, 0.36]} radius={0.11} color={HOODIE} />
      <Limb from={[-0.52, 1.18, 0.36]} to={[-0.32, 1.06, 0.64]} radius={0.1} color={HOODIE} />
      <Ball pos={[-0.32, 1.06, 0.66]} r={0.12} color={SKIN} />

      <group position={[0, 2.3 + breathe, 0.3]} rotation={[lookUp, 0, tilt]}>
        <Head
          r={0.55}
          skin={SKIN}
          hair="messy"
          hairColor="#6b4428"
          blink={shock > 0.5 ? 1 : blinkAt(frame, 7)}
          eyeScale={1 + shock * 0.35}
          browLift={shock}
          browRaiseRight={1 - shock}
          mouthOpen={shock * 0.9}
          mouthWidth={0.1 - shock * 0.03}
          mouthX={0.08 * (1 - shock)}
        />
      </group>
    </group>
  );
};

// Older narrator in a mustard cardigan who asks the question
export const Narrator: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const talking = (frame >= 12 && frame < 120) || (frame >= 150 && frame < 235);
  const mouthOpen = talking ? 0.35 + 0.35 * Math.sin(frame * 0.9) : 0;
  const gesture = Math.max(
    Math.min(ramp(frame, 15, 35), ramp(frame, 118, 138, 1, 0)),
    ramp(frame, 150, 168),
  );
  const nod = talking ? Math.sin(frame * 0.25) * 0.04 : 0;

  const CARDIGAN = "#e0a526";
  const TROUSERS = "#2f6b4f";
  const hand = lerp3([0.46, 0.98, 0.12], [0.98, 1.62, 0.5], gesture);
  const elbow = lerp3([0.5, 1.32, 0.06], [0.66, 1.42, 0.3], gesture);

  return (
    <group>
      {[-1, 1].map((s) => (
        <React.Fragment key={s}>
          <Limb from={[s * 0.17, 1.02, 0]} to={[s * 0.18, 0.22, 0.03]} radius={0.15} color={TROUSERS} />
          <Ball pos={[s * 0.18, 0.1, 0.12]} r={1} scale={[0.16, 0.1, 0.26]} color="#7a4a2b" />
        </React.Fragment>
      ))}
      <Limb from={[0, 1.2, 0]} to={[0, 1.75, 0]} radius={0.38} color={CARDIGAN} />
      {[1.5, 1.32].map((y) => (
        <Ball key={y} pos={[0, y, 0.38]} r={0.035} color="#8a5a12" />
      ))}

      {/* Gesturing arm: open palm toward the thinker */}
      <Limb from={[0.4, 1.72, 0]} to={elbow} radius={0.11} color={CARDIGAN} />
      <Limb from={elbow} to={hand} radius={0.1} color={CARDIGAN} />
      <Ball pos={hand} r={1} scale={[0.13, 0.11, 0.07]} color={SKIN} />
      <Limb from={[-0.4, 1.72, 0]} to={[-0.5, 1.32, 0.05]} radius={0.11} color={CARDIGAN} />
      <Limb from={[-0.5, 1.32, 0.05]} to={[-0.46, 0.98, 0.12]} radius={0.1} color={CARDIGAN} />
      <Ball pos={[-0.46, 0.96, 0.12]} r={0.11} color={SKIN} />

      <group position={[0, 2.45, 0]} rotation={[nod, 0, 0]}>
        <Head
          r={0.5}
          skin="#eab896"
          hair="bob"
          hairColor="#b9bac4"
          blink={blinkAt(frame, 31)}
          mouthOpen={mouthOpen}
          mouthWidth={0.12}
          glasses
        />
      </group>
    </group>
  );
};
