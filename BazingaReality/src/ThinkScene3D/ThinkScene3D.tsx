import React from "react";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Narrator, Thinker } from "./characters";
import { V3, lerp3, ramp } from "./parts";
import {
  Dust,
  HourglassTable,
  Lamp,
  NoSign,
  Plant,
  QuestionMark,
  Room,
  Stool,
} from "./set";

// "Here's a question I want you to actually sit with for a second.
//  When was the last time someone told you no?"
// Beat 1 (0–150): push in on the thinker, a question mark pops up, the hourglass runs.
// Beat 2 (150–270): the question mark vanishes and a big red "NO" drops in.
export const THINK_SCENE_DURATION = 270;
const NO_DROP = 162;

const THINKER_POS: V3 = [0.45, 0, 0];

const CameraRig: React.FC<{ readonly frame: number }> = ({ frame }) => {
  const camera = useThree((state) => state.camera);
  const ease = Easing.inOut(Easing.cubic);
  const push = interpolate(frame, [0, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const back = interpolate(frame, [150, 205], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const drift = ramp(frame, 205, THINK_SCENE_DURATION);

  const pos = lerp3(lerp3([-1.6, 3.6, 13], [1.2, 2.7, 8.2], push), [0.2, 2.8, 10], back);
  const target = lerp3(lerp3([0, 1.9, 0], [0.4, 2.45, 0], push), [0.3, 2.6, 0], back);
  const shake = ramp(frame, NO_DROP + 10, NO_DROP + 26, 0.07, 0) * (frame > NO_DROP + 9 ? 1 : 0);

  camera.position.set(
    pos[0] + drift * 0.7 + Math.sin(frame * 2.3) * shake,
    pos[1] + Math.cos(frame * 2.9) * shake,
    pos[2],
  );
  camera.lookAt(target[0], target[1], target[2]);
  return null;
};

export const ThinkScene3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const qPop = spring({ frame: frame - 35, fps, config: { damping: 10, stiffness: 120 } });
  const qScale = qPop * ramp(frame, NO_DROP - 12, NO_DROP, 1, 0);
  const qSpin = Math.sin(frame * 0.045) * 0.45 + ramp(frame, NO_DROP - 12, NO_DROP, 0, 4);
  const bob = Math.sin(frame * 0.08) * 0.08;

  const drop = spring({ frame: frame - NO_DROP, fps, config: { damping: 9, stiffness: 110 } });
  const noLanded = frame >= NO_DROP;
  const noY = interpolate(drop, [0, 1], [7.5, 3.75]);
  const noGlow = noLanded ? 3 + Math.sin(frame * 0.2) * 1.2 : 0;

  const aboveHead: V3 = [THINKER_POS[0] + 0.05, 4.3 + bob, 0.35];
  const fadeIn = ramp(frame, 0, 15, 1, 0);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 38%, #fff4ea 0%, #f7d9c6 55%, #e8b9a5 100%)",
      }}
    >
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={{ fov: 35, position: [0, 3, 12], near: 0.1, far: 100 }}
      >
        <CameraRig frame={frame} />

        <ambientLight intensity={0.55} color="#fff1e4" />
        <hemisphereLight args={["#fff6ec", "#d9a98f", 0.9]} />
        <directionalLight
          position={[4, 8, 6]}
          intensity={2.4}
          color="#fff4e6"
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          shadow-bias={-0.0005}
        />

        <Room />
        <Plant frame={frame} />
        <Lamp />
        <HourglassTable progress={ramp(frame, 45, 250)} />

        <group position={THINKER_POS} rotation={[0, -0.3, 0]}>
          <Stool />
          <Thinker frame={frame} />
        </group>
        <group position={[-2.1, 0, 0.9]} rotation={[0, 0.6, 0]}>
          <Narrator frame={frame} />
        </group>

        <QuestionMark position={aboveHead} scale={qScale} spin={qSpin} />
        <NoSign
          position={[THINKER_POS[0], noLanded ? noY + bob * 0.5 : 7.5, 0.35]}
          scale={noLanded ? 1.05 : 0}
          wobble={Math.sin(frame * 0.06) * 0.25}
        />
        <pointLight position={[THINKER_POS[0], 3.6, 1.4]} color="#ff4a3d" intensity={noGlow} distance={5} decay={2} />

        <Dust frame={frame} />
      </ThreeCanvas>
      <AbsoluteFill style={{ backgroundColor: "#fff4ea", opacity: fadeIn }} />
    </AbsoluteFill>
  );
};
