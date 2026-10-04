import React from "react";
import { loadFont as loadYatra } from "@remotion/google-fonts/YatraOne";
import { loadFont as loadTiro } from "@remotion/google-fonts/TiroDevanagariHindi";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Ball, CamKey, CameraRig, Glow, Mat, V3, camLerp, ease, ramp } from "../lib/core";
import { Mahadev, Trishul } from "./Mahadev";

const TITLE_FONT = loadYatra("normal", { weights: ["400"], subsets: ["devanagari"] }).fontFamily;
const TEXT_FONT = loadTiro("normal", { weights: ["400"], subsets: ["devanagari"] }).fontFamily;

export const KAILASH_DURATION = 420; // 14 s at 30 fps

// Snowy mountain: a cone with a white cap
const Peak: React.FC<{ readonly pos: V3; readonly r: number; readonly h: number; readonly rock?: string }> = ({ pos, r, h, rock = "#2d3a5c" }) => (
  <group position={pos}>
    <mesh position={[0, h / 2, 0]} receiveShadow>
      <coneGeometry args={[r, h, 7]} />
      <Mat color={rock} roughness={0.95} />
    </mesh>
    <mesh position={[0, h * 0.82, 0]}>
      <coneGeometry args={[r * 0.36, h * 0.36, 7]} />
      <Mat color="#eef4ff" roughness={0.7} />
    </mesh>
  </group>
);

const PEAKS: [number, number, number, number, number][] = [
  [-38, -60, 18, 26, 0],
  [-18, -75, 22, 34, 1],
  [22, -70, 20, 30, 0],
  [44, -55, 16, 22, 1],
  [-60, -45, 14, 18, 1],
  [64, -40, 14, 18, 0],
];

// Ganga flowing from the jata: droplets along a falling arc, streaming continuously
const Ganga: React.FC<{ readonly origin: V3; readonly t: number }> = ({ origin, t }) => (
  <group position={origin}>
    {new Array(46).fill(true).map((_, i) => {
      const p = (((t * 0.55 + i / 46) % 1) + 1) % 1;
      const x = -p * 1.1 - p * p * 0.5;
      const y = 0.4 * p - 3.2 * p * p;
      const z = -0.25 - p * 0.6;
      return <Ball key={i} pos={[x, y, z]} r={0.05 + p * 0.03} color="#9fdcff" emissive="#6fc7ff" emissiveIntensity={0.9} opacity={0.75 * (1 - p * 0.6)} shadow={false} />;
    })}
  </group>
);

const Snow: React.FC<{ readonly t: number }> = ({ t }) => (
  <group>
    {new Array(160).fill(true).map((_, i) => {
      const x = (random(`sx${i}`) - 0.5) * 30;
      const z = (random(`sz${i}`) - 0.5) * 30 - 2;
      const y = 12 - ((random(`sy${i}`) * 14 + t * (0.9 + random(`sv${i}`) * 0.6)) % 14);
      return <Ball key={i} pos={[x + Math.sin(t + i) * 0.3, y, z]} r={0.035} color="#ffffff" emissive="#ffffff" emissiveIntensity={0.4} shadow={false} />;
    })}
  </group>
);

const Stars: React.FC<{ readonly t: number }> = ({ t }) => (
  <group>
    {new Array(140).fill(true).map((_, i) => {
      const a = random(`a${i}`) * Math.PI - Math.PI;
      const e = 0.12 + random(`e${i}`) * 1.2;
      const R = 150;
      return (
        <Glow
          key={i}
          pos={[Math.cos(a) * Math.cos(e) * R, Math.sin(e) * R * 0.8, Math.sin(a) * Math.cos(e) * R - 20]}
          r={0.25 + random(`r${i}`) * 0.35}
          color="#ffffff"
          intensity={1 + Math.sin(t * 3 + i) * 0.7}
        />
      );
    })}
  </group>
);

// Light rays behind Mahadev when the third eye opens
const Rays: React.FC<{ readonly strength: number; readonly t: number }> = ({ strength, t }) =>
  strength < 0.01 ? null : (
    <group position={[0, 2.1, -1.2]} rotation={[0, 0, t * 0.2]}>
      {new Array(16).fill(true).map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i / 16) * Math.PI * 2]} position={[0, 0, 0]}>
          <planeGeometry args={[0.18, 9 * strength]} />
          <meshBasicMaterial color="#ffd27a" transparent opacity={0.22 * strength} />
        </mesh>
      ))}
    </group>
  );

const KEYS: { at: number; cam: CamKey }[] = [
  { at: 0, cam: { pos: [0, 16, 60], target: [0, 8, -20], fov: 40 } },
  { at: 4.5, cam: { pos: [0, 4.2, 15], target: [0, 1.9, 0], fov: 38 } },
  { at: 9.5, cam: { pos: [0.8, 2.6, 6.2], target: [0, 1.9, 0], fov: 35 } },
  { at: 11.5, cam: { pos: [0, 2.35, 3.4], target: [0, 2.2, 0], fov: 32 } },
  { at: 14, cam: { pos: [0, 3.2, 10.5], target: [0, 2.2, 0], fov: 36 } },
];

const camAt = (t: number): CamKey => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i];
    const b = KEYS[i + 1];
    if (t <= b.at) {
      return camLerp(a.cam, b.cam, ease(ramp(t, a.at, b.at)));
    }
  }
  return KEYS[KEYS.length - 1].cam;
};

const Caption: React.FC<{ readonly text: string; readonly sub?: string; readonly opacity: number; readonly top?: number; readonly size?: number }> = ({
  text,
  sub,
  opacity,
  top = 90,
  size = 110,
}) => (
  <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", opacity, transform: `translateY(${(1 - opacity) * 20}px)` }}>
    <div
      style={{
        fontFamily: TITLE_FONT,
        fontSize: size,
        color: "#ffd86b",
        textShadow: "0 0 30px rgba(255,170,60,0.85), 0 4px 0 #6b3a00",
        letterSpacing: 2,
      }}
    >
      {text}
    </div>
    {sub && <div style={{ fontFamily: TEXT_FONT, fontSize: 48, color: "#fff6dc", marginTop: 6, textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>{sub}</div>}
  </div>
);

export const KailashScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const t = frame / 30;
  const eye = ramp(t, 10.3, 11.0);
  const glow = 0.4 + 0.2 * Math.sin(t * 2) + eye * 0.8;
  const shake = t > 10.9 && t < 11.6 ? Math.sin(t * 80) * ramp(t, 10.9, 11.6, 0.05, 0) : 0;
  const flash = ramp(t, 10.8, 11.0) * ramp(t, 11.0, 11.6, 1, 0);

  return (
    <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 30%, #2a3f7a 0%, #141d42 55%, #070a1c 100%)" }}>
      <ThreeCanvas width={width} height={height} shadows camera={{ fov: 40, position: [0, 16, 60] }}>
        <CameraRig cam={camAt(t)} shake={shake} />
        <ambientLight intensity={0.35} color="#9fb4ff" />
        <hemisphereLight args={["#aebcff", "#1a1f3a", 0.6]} />
        <directionalLight position={[-20, 30, 20]} intensity={1.6} color="#dfe7ff" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} />
        <pointLight position={[0, 2.5, 2.5]} intensity={6 + eye * 30} distance={12} decay={2} color="#ffcc80" />

        <Stars t={t} />
        {/* Moon */}
        <Glow pos={[-45, 55, -110]} r={7} color="#fff6d6" intensity={1.6} />
        <Glow pos={[-45, 55, -112]} r={11} color="#fff1c1" intensity={0.8} opacity={0.2} />

        {PEAKS.map(([x, z, r, h, v]) => (
          <Peak key={x} pos={[x, -2, z]} r={r} h={h} rock={v ? "#26324f" : "#324169"} />
        ))}
        {/* Mount Kailash — the tall four-sided peak behind Mahadev */}
        <group position={[0, -2, -32]}>
          <mesh position={[0, 14, 0]} rotation={[0, Math.PI / 4, 0]} receiveShadow>
            <coneGeometry args={[14, 28, 4]} />
            <Mat color="#3a4a78" roughness={0.9} />
          </mesh>
          <mesh position={[0, 22.5, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[6.2, 11, 4]} />
            <Mat color="#f4f8ff" roughness={0.6} emissive="#cfdcff" emissiveIntensity={0.15} />
          </mesh>
        </group>

        {/* Snowy ground and the meditation rock */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]} receiveShadow>
          <circleGeometry args={[60, 64]} />
          <Mat color="#dbe5f7" roughness={0.9} />
        </mesh>
        <mesh position={[0, -0.45, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[1.8, 2.2, 0.9, 9]} />
          <Mat color="#6b7894" roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.02, 0.1]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <circleGeometry args={[1.35, 40]} />
          <Mat color="#e8962e" roughness={0.9} />
        </mesh>
        {[-0.8, -0.3, 0.3, 0.8].map((x) => (
          <mesh key={x} position={[x, 0.03, 0.1 + Math.abs(x) * 0.2]} rotation={[-Math.PI / 2, 0, x * 0.4]}>
            <planeGeometry args={[0.1, 0.9]} />
            <Mat color="#2b1a0e" />
          </mesh>
        ))}

        <Mahadev pos={[0, 0.04, 0]} thirdEye={eye} glow={glow} />
        <Ganga origin={[0, 3.0, -0.1]} t={t} />
        <Trishul pos={[1.6, 0, -0.6]} glow={eye} />
        <Rays strength={eye} t={t} />

        {/* Diyas on the rock */}
        {[-1.3, 1.3].map((x) => (
          <group key={x} position={[x, 0, 0.9]}>
            <mesh>
              <cylinderGeometry args={[0.12, 0.08, 0.08, 16]} />
              <Mat color="#b5774a" />
            </mesh>
            <Glow pos={[0, 0.12 + Math.sin(t * 9 + x) * 0.01, 0]} r={0.05} color="#ffb347" intensity={3} />
            <pointLight position={[0, 0.3, 0]} intensity={1.2} distance={3} color="#ffb347" />
          </group>
        ))}

        <Snow t={t} />
      </ThreeCanvas>

      <AbsoluteFill style={{ backgroundColor: "#fff3d0", opacity: flash * 0.7, mixBlendMode: "screen" }} />
      <Caption text="कैलाश पर्वत" sub="जहाँ महादेव ध्यान में लीन हैं" opacity={ramp(t, 0.8, 1.6) * ramp(t, 4.0, 4.6, 1, 0)} />
      <Caption text="त्रिनेत्र" size={100} top={860} opacity={ramp(t, 10.6, 11.1) * ramp(t, 11.9, 12.3, 1, 0)} />
      <Caption text="ॐ नमः शिवाय" size={130} top={70} opacity={ramp(t, 12.3, 13.1)} />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: ramp(t, 0, 0.8, 1, 0) }} />
    </AbsoluteFill>
  );
};
