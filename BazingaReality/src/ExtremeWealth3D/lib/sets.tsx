import React, { useMemo } from "react";
import * as THREE from "three";
import { random } from "remotion";
import { Ball, Clay, Floor, Glow, Limb, RBox, V3 } from "./core";

// ---------- Letters built from capsules (N, O, V, I, P) ----------

type Seg = [number, number, number, number];
const LETTERS: Record<string, { segs: Seg[]; ring?: [number, number, number]; bowl?: [number, number, number]; w: number }> = {
  N: { segs: [[0, 0, 0, 1.4], [0, 1.4, 1, 0], [1, 0, 1, 1.4]], w: 1 },
  O: { segs: [], ring: [0.55, 0.7, 0.55], w: 1.1 },
  V: { segs: [[0, 1.4, 0.5, 0], [0.5, 0, 1, 1.4]], w: 1 },
  I: { segs: [[0.2, 0, 0.2, 1.4]], w: 0.4 },
  P: { segs: [[0, 0, 0, 1.4]], bowl: [0, 1.05, 0.35], w: 0.8 },
};

export const CapsuleWord: React.FC<{
  readonly text: string;
  readonly pos: V3;
  readonly scale?: number;
  readonly color: string;
  readonly glow?: number;
  readonly thickness?: number;
  readonly rotation?: V3;
}> = ({ text, pos, scale = 1, color, glow = 0.3, thickness = 0.14, rotation = [0, 0, 0] }) => {
  if (scale < 0.01) {
    return null;
  }
  const gap = 0.35;
  const total = text.split("").reduce((w, ch) => w + (LETTERS[ch]?.w ?? 0.6) + gap, -gap);
  let cursor = -total / 2;
  return (
    <group position={pos} scale={scale} rotation={rotation}>
      {text.split("").map((ch, i) => {
        const L = LETTERS[ch];
        const x0 = cursor;
        cursor += (L?.w ?? 0.6) + gap;
        if (!L) {
          return null;
        }
        return (
          <group key={i} position={[x0, -0.7, 0]}>
            {L.segs.map(([x1, y1, x2, y2], k) => (
              <Limb key={k} from={[x1, y1, 0]} to={[x2, y2, 0]} radius={thickness} color={color} emissive={color} emissiveIntensity={glow} />
            ))}
            {L.ring && (
              <mesh position={[L.ring[0], L.ring[1], 0]} castShadow>
                <torusGeometry args={[L.ring[2], thickness, 16, 40]} />
                <Clay color={color} emissive={color} emissiveIntensity={glow} roughness={0.3} />
              </mesh>
            )}
            {L.bowl && (
              <mesh position={[L.bowl[0], L.bowl[1], 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
                <torusGeometry args={[L.bowl[2], thickness, 16, 32, Math.PI]} />
                <Clay color={color} emissive={color} emissiveIntensity={glow} roughness={0.3} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};

// Glossy inflated question mark
export const QuestionMark3D: React.FC<{ readonly pos: V3; readonly scale: number; readonly spin?: number; readonly color?: string }> = ({
  pos,
  scale,
  spin = 0,
  color = "#f5b700",
}) => {
  if (scale < 0.01) {
    return null;
  }
  const r = 0.36;
  const tube = 0.13;
  const end = (210 * Math.PI) / 180;
  const mat = <Clay color={color} emissive={color} emissiveIntensity={0.25} roughness={0.25} />;
  return (
    <group position={pos} scale={scale} rotation={[0, spin, 0]}>
      <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[r, tube, 20, 48, end + Math.PI / 2]} />
        {mat}
      </mesh>
      <mesh position={[Math.cos(end) * r, Math.sin(end) * r, 0]}>
        <sphereGeometry args={[tube, 20, 16]} />
        {mat}
      </mesh>
      <mesh position={[0, -r - 0.16, 0]} castShadow>
        <capsuleGeometry args={[tube, 0.3, 8, 20]} />
        {mat}
      </mesh>
      <mesh position={[0, -r - 0.74, 0]} castShadow>
        <sphereGeometry args={[tube * 1.25, 20, 16]} />
        {mat}
      </mesh>
    </group>
  );
};

// ---------- Street ----------

const BUILDINGS: [number, number, string][] = [
  [-10, 5.2, "#f7875f"],
  [-7.2, 7.2, "#f36f55"],
  [-4.4, 4.6, "#ff9a6b"],
  [-1.6, 6.6, "#f7875f"],
  [1.2, 5.4, "#f36f55"],
  [4.0, 7.6, "#ff9a6b"],
  [6.8, 4.9, "#f7875f"],
  [9.6, 6.4, "#f36f55"],
];

export const Street3D: React.FC = () => (
  <group>
    <Floor color="#e9c6a4" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -4.2]} receiveShadow>
      <planeGeometry args={[80, 2.6]} />
      <meshStandardMaterial color="#8a7466" roughness={0.9} />
    </mesh>
    <RBox pos={[0, 0.08, -2.8]} size={[60, 0.16, 0.3]} color="#d4a887" radius={0.04} />
    {BUILDINGS.map(([x, h, c]) => (
      <group key={x} position={[x, 0, -7.5]}>
        <RBox pos={[0, h / 2, 0]} size={[2.5, h, 2.2]} color={c} radius={0.08} />
        {new Array(Math.floor((h - 1) / 1.2)).fill(true).map((_, row) =>
          [-0.55, 0.55].map((wx) => (
            <RBox
              key={`${row}${wx}`}
              pos={[wx, 1.1 + row * 1.2, 1.12]}
              size={[0.6, 0.7, 0.08]}
              radius={0.05}
              color={(row + Math.round(wx * 2) + Math.round(x)) % 3 === 0 ? "#ffe9a8" : "#ffd4b8"}
              emissive="#ffd88a"
              emissiveIntensity={(row + Math.round(x)) % 3 === 0 ? 0.35 : 0}
            />
          )),
        )}
      </group>
    ))}
    {[-4.8, 4.8].map((x) => (
      <group key={x}>
        <Limb from={[x, 0, -2.4]} to={[x, 3.6, -2.4]} radius={0.06} color="#3a3a3a" />
        <Glow pos={[x, 3.7, -2.4]} r={0.2} color="#fff1b8" intensity={1.2} />
      </group>
    ))}
  </group>
);

export const Bench3D: React.FC<{ readonly pos: V3 }> = ({ pos }) => (
  <group position={pos}>
    <RBox pos={[0, 0.72, 0]} size={[2.4, 0.12, 0.62]} color="#c47a45" />
    <RBox pos={[0, 1.15, -0.3]} size={[2.4, 0.5, 0.1]} color="#b06a3b" />
    {[-1, 1].map((s) => (
      <RBox key={s} pos={[s * 1.0, 0.33, 0]} size={[0.12, 0.66, 0.5]} color="#3a3a3a" />
    ))}
  </group>
);

export const Door3D: React.FC<{ readonly pos: V3; readonly open: number }> = ({ pos, open }) => (
  <group position={pos}>
    <RBox pos={[-0.95, 1.6, 0]} size={[0.22, 3.2, 0.3]} color="#6b4a33" />
    <RBox pos={[0.95, 1.6, 0]} size={[0.22, 3.2, 0.3]} color="#6b4a33" />
    <RBox pos={[0, 3.25, 0]} size={[2.12, 0.22, 0.3]} color="#6b4a33" />
    <RBox pos={[0, 1.55, -0.1]} size={[1.7, 3.1, 0.05]} color="#2b1d15" />
    <group position={[-0.84, 0, 0.02]} rotation={[0, -open * 1.6, 0]}>
      <group position={[0.84, 0, 0]}>
        <RBox pos={[0, 1.55, 0]} size={[1.66, 3.08, 0.12]} color="#c98a4b" />
        <RBox pos={[0, 2.3, 0.07]} size={[1.2, 1.1, 0.04]} color="#b87a3e" />
        <RBox pos={[0, 0.9, 0.07]} size={[1.2, 1.1, 0.04]} color="#b87a3e" />
        <Ball pos={[0.62, 1.5, 0.12]} r={0.08} color="#f5b700" roughness={0.3} />
      </group>
    </group>
  </group>
);

// ---------- Space / globe ----------

const CONTINENTS: [number, number, number, number][] = [
  [0.4, 0.3, 0.8, 0.55],
  [-0.3, 1.6, 0.9, 0.6],
  [0.9, 2.6, 0.7, 0.5],
  [-0.6, 3.6, 0.8, 0.45],
  [0.2, 4.6, 0.6, 0.5],
  [-0.9, 5.5, 0.7, 0.4],
  [1.1, 1.0, 0.5, 0.35],
];

export const Globe3D: React.FC<{ readonly pos: V3; readonly r: number; readonly spin: number }> = ({ pos, r, spin }) => (
  <group position={pos}>
    <group rotation={[0.2, spin, 0]}>
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[r, 64, 48]} />
        <Clay color="#6fb8ff" roughness={0.5} />
      </mesh>
      {CONTINENTS.map(([lat, lon, w, h], i) => {
        const n = new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
        const p = n.clone().multiplyScalar(r * 0.985);
        return (
          <mesh key={i} position={p} quaternion={q} scale={[w * r * 0.55, h * r * 0.55, 0.12 * r]}>
            <sphereGeometry args={[1, 24, 16]} />
            <Clay color="#3fae55" roughness={0.7} />
          </mesh>
        );
      })}
    </group>
  </group>
);

export const Stars3D: React.FC<{ readonly now: number; readonly count?: number }> = ({ now, count = 90 }) => (
  <group>
    {new Array(count).fill(true).map((_, i) => {
      const a = random(`sa${i}`) * Math.PI * 2;
      const y = (random(`sy${i}`) - 0.3) * 30;
      return (
        <Glow
          key={i}
          pos={[Math.cos(a) * 30, y, -12 - random(`sz${i}`) * 25]}
          r={0.06 + random(`sr${i}`) * 0.08}
          color="#ffffff"
          intensity={1 + Math.sin(now * 3 + i) * 0.6}
        />
      );
    })}
  </group>
);

// ---------- Gold room ----------

export const Sparkles3D: React.FC<{ readonly now: number; readonly count?: number; readonly color?: string; readonly spread?: V3 }> = ({
  now,
  count = 26,
  color = "#fff3b0",
  spread = [12, 6, 6],
}) => (
  <group>
    {new Array(count).fill(true).map((_, i) => {
      const s = 0.06 + 0.06 * Math.max(0, Math.sin(now * 4 + i * 1.7));
      return (
        <mesh
          key={i}
          position={[(random(`px${i}`) - 0.5) * spread[0], 0.6 + random(`py${i}`) * spread[1] + Math.sin(now + i) * 0.1, -1 - random(`pz${i}`) * spread[2]]}
          rotation={[now + i, now * 1.3 + i, 0]}
          scale={s}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} />
        </mesh>
      );
    })}
  </group>
);

export const GoldStage3D: React.FC<{ readonly now: number }> = ({ now }) => (
  <group>
    <Floor color="#b8433f" />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
      <circleGeometry args={[4.5, 64]} />
      <meshStandardMaterial color="#d44b45" roughness={0.9} />
    </mesh>
    <Sparkles3D now={now} />
  </group>
);

export const Gift3D: React.FC<{ readonly pos: V3; readonly scale?: number; readonly lid?: number }> = ({ pos, scale = 1, lid = 0 }) =>
  scale < 0.01 ? null : (
    <group position={pos} scale={scale}>
      <RBox pos={[0, 0.75, 0]} size={[1.6, 1.5, 1.6]} color="#e8372c" radius={0.05} />
      <RBox pos={[0, 0.75, 0]} size={[0.24, 1.52, 1.62]} color="#f5b700" radius={0.03} />
      <RBox pos={[0, 0.75, 0]} size={[1.62, 1.52, 0.24]} color="#f5b700" radius={0.03} />
      <group position={[lid * 2.2, 1.6 + lid * 2.6, lid * 0.4]} rotation={[lid * 0.6, lid * 0.8, -lid * 0.9]}>
        <RBox pos={[0, 0, 0]} size={[1.8, 0.32, 1.8]} color="#e8372c" radius={0.05} />
        <RBox pos={[0, 0, 0]} size={[0.26, 0.34, 1.82]} color="#f5b700" radius={0.03} />
        {[-1, 1].map((s) => (
          <mesh key={s} position={[s * 0.25, 0.32, 0]} rotation={[0, 0, s * 0.6]}>
            <torusGeometry args={[0.24, 0.07, 10, 24]} />
            <Clay color="#f5b700" roughness={0.35} />
          </mesh>
        ))}
      </group>
    </group>
  );

export const Smoke3D: React.FC<{ readonly pos: V3; readonly grow: number; readonly now: number }> = ({ pos, grow, now }) =>
  grow < 0.01 ? null : (
    <group position={pos} scale={grow}>
      {[
        [0, 0, 0, 0.9],
        [-0.8, -0.2, 0.1, 0.7],
        [0.8, -0.1, 0, 0.75],
        [-0.4, 0.6, -0.1, 0.7],
        [0.45, 0.65, 0, 0.72],
        [0, 1.1, -0.2, 0.6],
      ].map(([x, y, z, r], i) => (
        <Ball key={i} pos={[x + Math.sin(now * 2 + i) * 0.05, y + Math.sin(now * 3 + i) * 0.05, z]} r={r} color="#3d3d48" roughness={0.9} />
      ))}
    </group>
  );

// ---------- Brain lab ----------

export const BrainLab3D: React.FC<{ readonly now: number; readonly floor?: string }> = ({ now, floor = "#3a2a6b" }) => {
  const nodes = useMemo(
    () => new Array(14).fill(true).map((_, i) => [(random(`nx${i}`) - 0.5) * 18, 1 + random(`ny${i}`) * 6, -4 - random(`nz${i}`) * 8] as V3),
    [],
  );
  return (
    <group>
      <Floor color={floor} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]} receiveShadow>
        <circleGeometry args={[5, 64]} />
        <meshStandardMaterial color="#6a52c9" roughness={0.6} />
      </mesh>
      {nodes.map((p, i) => (
        <React.Fragment key={i}>
          <Glow pos={p} r={0.14} color="#d9c9ff" intensity={0.6 + Math.max(0, Math.sin(now * 4 + i * 1.3)) * 1.6} />
          <Limb from={p} to={nodes[(i + 3) % nodes.length]} radius={0.015} color="#9c7cff" emissive="#9c7cff" emissiveIntensity={0.6} />
        </React.Fragment>
      ))}
    </group>
  );
};

// ---------- Suburb ----------

export const Tree3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    <Limb from={[0, 0, 0]} to={[0, 1.6, 0]} radius={0.14} color="#8a5a3c" />
    <Ball pos={[0, 2.1, 0]} r={0.8} color="#4fb35a" />
    <Ball pos={[0.45, 1.8, 0.2]} r={0.55} color="#5cc266" />
    <Ball pos={[-0.45, 1.85, 0.1]} r={0.55} color="#46a852" />
  </group>
);

export const Cloud3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) => (
  <group position={pos} scale={s}>
    {[
      [0, 0, 0, 0.7],
      [-0.7, -0.15, 0, 0.5],
      [0.7, -0.1, 0, 0.55],
      [0.3, 0.35, 0, 0.5],
    ].map(([x, y, z, r], i) => (
      <Ball key={i} pos={[x, y, z]} r={r} color="#ffffff" roughness={0.9} shadow={false} />
    ))}
  </group>
);

export const House3D: React.FC<{ readonly pos: V3; readonly s?: number; readonly big?: boolean; readonly color?: string; readonly rotY?: number }> = ({
  pos,
  s = 1,
  big = false,
  color = "#ffd166",
  rotY = 0,
}) => {
  const w = big ? 3.4 : 2.2;
  const h = big ? 2.6 : 1.9;
  return (
    <group position={pos} scale={s} rotation={[0, rotY, 0]}>
      <RBox pos={[0, h / 2, 0]} size={[w, h, 2]} color={color} radius={0.05} />
      <mesh position={[0, h + 0.55, 0]} rotation={[0, Math.PI / 4, 0]} scale={[w * 0.78, 1, 1.55]} castShadow>
        <coneGeometry args={[1, 1.1, 4]} />
        <Clay color="#e76f51" />
      </mesh>
      <RBox pos={[0, 0.55, 1.01]} size={[0.55, 1.1, 0.06]} color="#8d5a3b" radius={0.03} />
      {[-1, 1].map((sx) => (
        <RBox key={sx} pos={[sx * w * 0.3, h * 0.62, 1.01]} size={[0.5, 0.45, 0.06]} color="#cdeaff" radius={0.03} emissive="#bfe3ff" emissiveIntensity={0.15} />
      ))}
      {big && (
        <>
          <RBox pos={[-w * 0.3, h * 0.28, 1.01]} size={[0.5, 0.45, 0.06]} color="#cdeaff" radius={0.03} />
          <RBox pos={[w * 0.3, h * 0.28, 1.01]} size={[0.5, 0.45, 0.06]} color="#cdeaff" radius={0.03} />
          <RBox pos={[w * 0.28, h + 0.9, -0.3]} size={[0.3, 0.8, 0.3]} color="#b5543c" radius={0.03} />
        </>
      )}
    </group>
  );
};

export const Suburb3D: React.FC<{ readonly now: number }> = ({ now }) => (
  <group>
    <Floor color="#86cf73" />
    {[
      [-14, -26, 12, "#a5e08f"],
      [6, -30, 16, "#9bd986"],
      [20, -24, 10, "#a5e08f"],
    ].map(([x, z, r, c]) => (
      <mesh key={x as number} position={[x as number, -r * 0.55, z as number]} scale={[1.6, 1, 1]}>
        <sphereGeometry args={[r as number, 48, 24]} />
        <Clay color={c as string} roughness={0.95} />
      </mesh>
    ))}
    <Tree3D pos={[-6.5, 0, -3.5]} s={1.2} />
    <Tree3D pos={[6.8, 0, -4]} s={1.3} />
    <Tree3D pos={[-9, 0, -8]} s={1.1} />
    <House3D pos={[9.5, 0, -10]} s={0.9} color="#ffb3c1" rotY={-0.3} />
    <House3D pos={[-11, 0, -11]} s={0.9} color="#bde0fe" rotY={0.3} />
    <Cloud3D pos={[-5 + ((now * 0.4) % 6), 6.5, -12]} s={1.4} />
    <Cloud3D pos={[5 - ((now * 0.3) % 6), 7.2, -14]} s={1.2} />
  </group>
);

export const Car3D: React.FC<{ readonly pos: V3; readonly color?: string; readonly wheelSpin?: number; readonly rotY?: number; readonly s?: number }> = ({
  pos,
  color = "#e8372c",
  wheelSpin = 0,
  rotY = 0,
  s = 1,
}) => (
  <group position={pos} rotation={[0, rotY, 0]} scale={s}>
    <RBox pos={[0, 0.65, 0]} size={[3.4, 0.7, 1.6]} color={color} radius={0.25} roughness={0.3} />
    <RBox pos={[-0.2, 1.2, 0]} size={[1.9, 0.6, 1.4]} color={color} radius={0.22} roughness={0.3} />
    <RBox pos={[-0.2, 1.22, 0]} size={[1.7, 0.45, 1.42]} color="#cdeaff" radius={0.15} roughness={0.1} />
    <Glow pos={[1.7, 0.72, 0.5]} r={0.1} color="#fff4b0" />
    <Glow pos={[1.7, 0.72, -0.5]} r={0.1} color="#fff4b0" />
    {[-1.1, 1.1].map((x) =>
      [-0.78, 0.78].map((z) => (
        <group key={`${x}${z}`} position={[x, 0.38, z]} rotation={[Math.PI / 2, 0, 0]}>
          <group rotation={[0, wheelSpin, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.38, 0.38, 0.28, 24]} />
              <Clay color="#1f1f1f" />
            </mesh>
            <RBox pos={[0, 0, 0]} size={[0.5, 0.3, 0.12]} color="#d9d9d9" radius={0.04} />
          </group>
        </group>
      )),
    )}
  </group>
);

// ---------- Theatre ----------

export const Theatre3D: React.FC<{ readonly open: number; readonly now: number }> = ({ open, now }) => (
  <group>
    <Floor color="#6b3a22" />
    <mesh position={[0, 4, -3.2]}>
      <planeGeometry args={[30, 10]} />
      <meshStandardMaterial color="#2a0c16" roughness={1} />
    </mesh>
    {[-1, 1].map((side) =>
      new Array(7).fill(true).map((_, i) => (
        <mesh key={`${side}${i}`} position={[side * (1.2 + open * 3.6 + i * 0.62), 3.5, -2 + Math.sin(i + now) * 0.05]} castShadow>
          <cylinderGeometry args={[0.38, 0.38, 7.5, 20]} />
          <Clay color={i % 2 ? "#b8202f" : "#cf2a3a"} roughness={0.8} />
        </mesh>
      )),
    )}
    <RBox pos={[0, 6.8, -1.8]} size={[16, 1.2, 0.6]} color="#a51f30" radius={0.2} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0.5]}>
      <circleGeometry args={[2.6, 48]} />
      <meshBasicMaterial color="#fff1c1" transparent opacity={0.28} />
    </mesh>
    <spotLight position={[0, 9, 5]} angle={0.35} penumbra={0.6} intensity={60} color="#fff1c1" castShadow />
  </group>
);

// ---------- Classroom ----------

export const Classroom3D: React.FC = () => (
  <group>
    <Floor color="#d9a066" />
    <mesh position={[0, 5, -3.2]} receiveShadow>
      <planeGeometry args={[40, 12]} />
      <meshStandardMaterial color="#b9ecd9" roughness={1} />
    </mesh>
    <RBox pos={[0, 3.1, -3.1]} size={[8.2, 4.0, 0.12]} color="#b9814e" radius={0.08} />
    <RBox pos={[0, 3.1, -3.02]} size={[7.7, 3.5, 0.08]} color="#2f5d50" radius={0.04} roughness={0.95} />
    <RBox pos={[0, 1.2, -2.85]} size={[6.8, 0.14, 0.35]} color="#a06d3f" radius={0.04} />
  </group>
);

// ---------- Small props ----------

export const Monitor3D: React.FC<{ readonly pos: V3; readonly s?: number; readonly screen?: string }> = ({ pos, s = 1, screen = "#0e1a3d" }) => (
  <group position={pos} scale={s}>
    <RBox pos={[0, 0, 0]} size={[4.6, 3.1, 1.2]} color="#e7e2d6" radius={0.25} />
    <RBox pos={[0, 0.05, 0.6]} size={[4.0, 2.55, 0.06]} color={screen} radius={0.12} emissive={screen} emissiveIntensity={0.6} roughness={0.2} />
    <RBox pos={[0, -1.9, 0]} size={[0.8, 0.8, 0.5]} color="#d4cdbd" radius={0.08} />
    <RBox pos={[0, -2.3, 0.1]} size={[2.2, 0.16, 1.2]} color="#d4cdbd" radius={0.06} />
  </group>
);

export const Magnifier3D: React.FC = () => (
  <group rotation={[0, 0, -0.7]}>
    <Limb from={[0, 0, 0]} to={[0, 0.5, 0]} radius={0.05} color="#8a5a3c" />
    <mesh position={[0, 0.85, 0]} rotation={[0, 0, 0]}>
      <torusGeometry args={[0.32, 0.05, 12, 32]} />
      <Clay color="#2b2b2b" roughness={0.3} />
    </mesh>
    <mesh position={[0, 0.85, 0]}>
      <circleGeometry args={[0.3, 32]} />
      <meshStandardMaterial color="#dff4ff" transparent opacity={0.45} roughness={0.05} side={THREE.DoubleSide} />
    </mesh>
  </group>
);

export const Pointer3D: React.FC = () => <Limb from={[0, 0, 0]} to={[0.5, 0.9, 0.2]} radius={0.03} color="#8a5a3c" />;

export const FoldedShirt3D: React.FC = () => (
  <group position={[-0.1, 0.05, 0.25]}>
    <RBox pos={[0, 0, 0]} size={[0.6, 0.18, 0.45]} color="#9ad0ff" radius={0.05} />
    <RBox pos={[0, 0.14, 0]} size={[0.6, 0.12, 0.45]} color="#ffb3c1" radius={0.04} />
  </group>
);

export const DramaMask3D: React.FC = () => (
  <group position={[0, 0.25, 0.15]} rotation={[0, 0, 0.2]}>
    <Ball pos={[0, 0, 0]} r={1} scale={[0.35, 0.42, 0.12]} color="#f5b700" roughness={0.3} />
    {[-1, 1].map((s) => (
      <Ball key={s} pos={[s * 0.12, 0.08, 0.1]} r={1} scale={[0.07, 0.04, 0.03]} color="#1f1f1f" />
    ))}
    <mesh position={[0, -0.12, 0.1]} rotation={[0, 0, Math.PI]}>
      <torusGeometry args={[0.1, 0.025, 8, 16, Math.PI]} />
      <Clay color="#1f1f1f" />
    </mesh>
  </group>
);

export const BallotBox3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) =>
  s < 0.01 ? null : (
    <group position={pos} scale={s}>
      <RBox pos={[0, 0.7, 0]} size={[1.5, 1.4, 1.2]} color="#1f63c6" radius={0.08} />
      <RBox pos={[0, 1.41, 0]} size={[0.8, 0.04, 0.12]} color="#1f1f1f" radius={0.01} />
      <RBox pos={[0.05, 1.6, 0]} size={[0.5, 0.4, 0.03]} color="#ffffff" radius={0.01} rotation={[0, 0, 0.1]} />
      <RBox pos={[0, 0.75, 0.61]} size={[0.9, 0.3, 0.03]} color="#ffffff" radius={0.03} />
    </group>
  );

// A bar-chart character — "the data"
export const Chart3D: React.FC<{ readonly pos: V3; readonly s?: number; readonly shrug?: number }> = ({ pos, s = 1, shrug = 0 }) =>
  s < 0.01 ? null : (
    <group position={pos} scale={s}>
      {[-1, 1].map((x) => (
        <Limb key={x} from={[x * 0.35, 0.9, 0]} to={[x * 0.45, 0.05, 0]} radius={0.05} color="#2a2a2a" />
      ))}
      <RBox pos={[0, 2.0, 0]} size={[1.9, 2.2, 0.3]} color="#ffffff" radius={0.1} />
      {[
        [-0.55, 0.8, "#4aa3ff"],
        [0, 1.3, "#ff8a3d"],
        [0.55, 1.05, "#2f9e44"],
      ].map(([x, h, c]) => (
        <RBox key={x as number} pos={[x as number, 1.05 + (h as number) / 2, 0.2]} size={[0.38, h as number, 0.14]} color={c as string} radius={0.04} />
      ))}
      <Ball pos={[-0.3, 2.75, 0.18]} r={0.06} color="#1f1f1f" />
      <Ball pos={[0.3, 2.75, 0.18]} r={0.06} color="#1f1f1f" />
      {[-1, 1].map((x) => (
        <Limb key={`a${x}`} from={[x * 0.95, 2.2, 0]} to={[x * 1.5, 2.2 + shrug * 0.55, 0.1]} radius={0.05} color="#2a2a2a" />
      ))}
    </group>
  );

export const Microscope3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) =>
  s < 0.01 ? null : (
    <group position={pos} scale={s}>
      <RBox pos={[0, 0.1, 0]} size={[1.4, 0.2, 1.0]} color="#5a6ad6" radius={0.06} />
      <mesh position={[0.35, 0.9, 0]} rotation={[0, 0, 0.1]} castShadow>
        <torusGeometry args={[0.7, 0.12, 12, 24, Math.PI * 0.9]} />
        <Clay color="#5a6ad6" />
      </mesh>
      <RBox pos={[-0.2, 1.7, 0]} size={[0.32, 0.9, 0.32]} color="#e7e2d6" radius={0.1} rotation={[0, 0, 0.45]} />
      <RBox pos={[0, 0.75, 0]} size={[0.9, 0.08, 0.7]} color="#d9d9d9" radius={0.02} />
    </group>
  );

export const MoneyPile3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) =>
  s < 0.01 ? null : (
    <group position={pos} scale={s}>
      {/* Stacks of coins (x, z, height in coins) plus a few scattered on the floor */}
      {[
        [-0.7, 0, 6],
        [0, -0.2, 10],
        [0.7, 0.05, 7],
        [0.3, 0.55, 4],
        [-0.35, 0.5, 3],
      ].map(([x, z, n]) =>
        new Array(n).fill(true).map((_, k) => (
          <mesh key={`${x}-${k}`} position={[x + Math.sin(k * 1.7) * 0.02, 0.07 + k * 0.13, z]} castShadow>
            <cylinderGeometry args={[0.28, 0.28, 0.12, 28]} />
            <Clay color="#f5b700" metalness={0.5} roughness={0.3} emissive="#f5a300" emissiveIntensity={0.15} />
          </mesh>
        )),
      )}
      {[
        [-1.2, 0.4, 0.3],
        [1.25, 0.5, -0.4],
        [0.9, 0.9, 0.8],
      ].map(([x, z, r]) => (
        <mesh key={`s${x}`} position={[x, 0.06, z]} rotation={[0, r, 0]} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.12, 28]} />
          <Clay color="#f5b700" metalness={0.5} roughness={0.3} emissive="#f5a300" emissiveIntensity={0.15} />
        </mesh>
      ))}
    </group>
  );

export const Smiley3D: React.FC<{ readonly pos: V3; readonly s?: number }> = ({ pos, s = 1 }) =>
  s < 0.01 ? null : (
    <group position={pos} scale={s}>
      <Ball pos={[0, 0, 0]} r={0.9} color="#ffd43b" roughness={0.4} />
      {[-1, 1].map((x) => (
        <Ball key={x} pos={[x * 0.3, 0.2, 0.8]} r={1} scale={[0.1, 0.16, 0.06]} color="#1f1f1f" />
      ))}
      <mesh position={[0, -0.12, 0.82]} rotation={[0, 0, Math.PI]}>
        <torusGeometry args={[0.35, 0.06, 10, 24, Math.PI]} />
        <Clay color="#1f1f1f" />
      </mesh>
    </group>
  );

// Rising puffs of steam
export const Steam3D: React.FC<{ readonly pos: V3; readonly now: number; readonly start: number; readonly dir?: 1 | -1 }> = ({ pos, now, start, dir = 1 }) =>
  now < start ? null : (
    <group position={pos}>
      {[0, 1, 2].map((k) => {
        const t = ((((now - start) * 1.2 + k / 3) % 1) + 1) % 1;
        return <Ball key={k} pos={[dir * t * 0.5, t * 1.3, 0]} r={0.14 + t * 0.2} color="#f4f4f4" opacity={(1 - t) * 0.9} shadow={false} />;
      })}
    </group>
  );

// Glowing tube that "draws" itself along a curve as progress goes 0 → 1
export const Wire3D: React.FC<{ readonly points: V3[]; readonly progress: number; readonly color: string; readonly radius?: number }> = ({
  points,
  progress,
  color,
  radius = 0.04,
}) => {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 120, radius, 8, false);
  }, [points, radius]);
  const count = geometry.index ? geometry.index.count : 0;
  geometry.setDrawRange(0, Math.floor((count * Math.max(0, Math.min(1, progress))) / 6) * 6);
  if (progress <= 0) {
    return null;
  }
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.2} />
    </mesh>
  );
};

export const Laser3D: React.FC<{ readonly pos: V3; readonly grow: number; readonly now: number }> = ({ pos, grow, now }) =>
  grow < 0.01 ? null : (
    <group position={pos} scale={[1, grow, 1]}>
      <RBox pos={[0, 2.1, 0]} size={[0.14, 4.2, 3]} color="#ff2a1a" radius={0.05} emissive="#ff2a1a" emissiveIntensity={1.6} />
      <mesh position={[0, 2.1, 0]}>
        <boxGeometry args={[0.6, 4.3, 3.2]} />
        <meshBasicMaterial color="#ff4a3a" transparent opacity={0.12 + 0.05 * Math.sin(now * 12)} />
      </mesh>
    </group>
  );

// Big side-profile head with a see-through skull (S22)
export const BigHead3D: React.FC<{ readonly pos: V3; readonly s?: number; readonly xray?: number }> = ({ pos, s = 1, xray = 0 }) => (
  <group position={pos} scale={s}>
    <mesh>
      <sphereGeometry args={[2.2, 64, 48]} />
      <meshStandardMaterial color="#ffd9bd" transparent opacity={1 - xray * 0.7} roughness={0.5} depthWrite={xray < 0.5} />
    </mesh>
    <Ball pos={[0, -2.4, 0]} r={1} scale={[1, 0.8, 1]} color="#ffd9bd" opacity={1 - xray * 0.7} />
    <Ball pos={[0, -0.2, 2.15]} r={0.35} color="#f7c6a3" opacity={1 - xray * 0.7} />
    {[-1, 1].map((x) => (
      <Ball key={x} pos={[x * 2.15, 0, 0]} r={1} scale={[0.25, 0.45, 0.3]} color="#f7c6a3" opacity={1 - xray * 0.7} />
    ))}
  </group>
);
