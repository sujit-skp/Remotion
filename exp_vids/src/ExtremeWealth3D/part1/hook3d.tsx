// 3D version — Section 1: HOOK (0:00 – 0:32)
import React from "react";
import { interpolateColors } from "remotion";
import { Gradient, GoldRoom, Sunburst } from "../../ExtremeWealth/lib/backgrounds";
import { Arrow, Bubble, Draw, HandText, Sparkle, Title } from "../../ExtremeWealth/lib/draw";
import { Tag } from "../../ExtremeWealth/lib/props";
import { GOLD, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain3D } from "../lib/Brain3D";
import { CamKey, Floor, Scene3D, camLerp, ease, toScreen } from "../lib/core";
import {
  Bench3D,
  BrainLab3D,
  CapsuleWord,
  Door3D,
  Gift3D,
  Globe3D,
  GoldStage3D,
  Laser3D,
  QuestionMark3D,
  Smoke3D,
  Stars3D,
  Steam3D,
  Street3D,
} from "../lib/sets";
import { Billionaire3D, Bouncer3D, Everyman3D, Toon, YesMan3D } from "../lib/Toon";

const CitySky: React.FC = () => (
  <>
    <Gradient id="sky3d-city" top="#ffd27a" bottom="#ff9c73" />
    <circle cx={1540} cy={230} r={120} fill="#fff1b8" stroke="none" />
  </>
);

const LabSky: React.FC = () => <Gradient id="sky3d-lab" top="#4a2f8a" bottom="#1f1646" />;

// "Here's a question I want you to actually sit with for a second."
export const S01Question3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0.6, 2.5, 10.5], target: [0, 1.7, 0] }, { pos: [0.3, 2.3, 8.6], target: [0.3, 1.8, 0] }, ease(ramp(now, 0, 3.8)));
  const walking = now < 1.3;
  const tag = toScreen(cam, [2.0, 1.7, 0]);
  return (
    <Scene3D cam={cam} backdrop={<CitySky />} overlay={<Tag x={tag[0]} y={tag[1]} text="sit with it..." scale={popAt(now, 2.4)} rotate={-4} size={52} />}>
      <Street3D />
      <Bench3D pos={[0, 0, -0.3]} />
      <Everyman3D
        pos={walking ? [ramp(now, 0, 1.3, -4.5, 0), 0, 0.3] : [0, 0, -0.25]}
        rotY={walking ? Math.PI / 2 : 0}
        walk={walking ? now * 9 : undefined}
        sitting={!walking}
        expr={walking ? "happy" : "neutral"}
        rightArm={walking ? [22, 8] : [150 + Math.sin(now * 8) * 6, 55]}
        lookUp={walking ? 0 : 0.15}
      />
      <QuestionMark3D pos={[2.0, 3.3, 0]} scale={1.4 * popAt(now, 0.6, 9)} spin={Math.sin(now * 2) * 0.5} />
    </Scene3D>
  );
};

// "When was the last time someone told you no?"
export const S02LastNo3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 6.1;
  const cam = camLerp({ pos: [0.5, 2.35, 4.8], target: [0.2, 2.0, 0] }, { pos: [0.4, 2.35, 4.1], target: [0.2, 2.05, 0] }, ease(ramp(now, 3.8, 6.1)));
  const shocked = now >= hit;
  const slam = shocked ? 3 - 2 * popAt(now, hit, 14, 240) : 0;
  const hmm = toScreen(cam, [-1.1, 2.85, 0]);
  return (
    <Scene3D cam={cam} backdrop={<CitySky />} shake={shakeAt(now, hit, 0.08)} overlay={<HandText x={hmm[0]} y={hmm[1]} text="hmm..." size={64} scale={popAt(now, 4.2)} rotate={-8} />}>
      <Street3D />
      <Bench3D pos={[0, 0, -0.3]} />
      <Everyman3D
        pos={[0, 0, -0.25]}
        sitting
        expr={shocked ? "shock" : "worried"}
        rightArm={shocked ? [150, 20] : [150, 55]}
        leftArm={shocked ? [150, 20] : [22, 8]}
        lookUp={0.1}
      />
      <CapsuleWord text="NO" pos={[1.25, 2.95, 0.2]} scale={0.5 * slam} color="#e8372c" glow={0.35} rotation={[0, -0.25, 0.05]} />
    </Scene3D>
  );
};

// "Not a polite no — a real one."
export const S03PoliteVsReal3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.3, 11], target: [0, 1.7, 0] };
  const slam = now < 7.45 ? 0 : 2.3 - 1.3 * popAt(now, 7.45, 14, 240);
  const pb = toScreen(cam, [-2.7, 4.35, 0]);
  const ph = toScreen(cam, [-2.7, 3.1, 0]);
  const rb = toScreen(cam, [2.7, 4.35, 0]);
  const rh = toScreen(cam, [2.7, 3.1, 0]);
  return (
    <Scene3D
      cam={cam}
      shake={shakeAt(now, 7.45, 0.06)}
      backdrop={
        <>
          <rect x={-80} y={-80} width={1040} height={1240} fill="#cdf3c6" stroke="none" />
          <rect x={960} y={-80} width={1040} height={1240} fill="#ffc9c2" stroke="none" />
        </>
      }
      overlay={
        <>
          <path d="M 960 -80 L 930 250 L 990 480 L 950 640" strokeWidth={8} />
          <HandText x={480} y={90} text="polite no" size={64} color="#3d7a35" />
          <HandText x={1440} y={90} text="real no" size={64} color={RED} />
          <Bubble x={pb[0]} y={pb[1]} w={440} h={160} tx={ph[0] + 10} ty={ph[1] - 40} text="maybe later? :)" size={56} scale={popAt(now, 6.55)} />
          <Draw d={`M ${pb[0] - 220} ${pb[1] - 80} L ${pb[0] + 220} ${pb[1] + 80}`} progress={ramp(now, 7.0, 7.15)} stroke={RED} strokeWidth={14} />
          <Draw d={`M ${pb[0] - 220} ${pb[1] + 80} L ${pb[0] + 220} ${pb[1] - 80}`} progress={ramp(now, 7.12, 7.27)} stroke={RED} strokeWidth={14} />
          <Bubble x={rb[0]} y={rb[1]} w={330} h={180} tx={rh[0] - 10} ty={rh[1] - 40} text="NO." size={120} color={RED} bold scale={slam} />
        </>
      }
    >
      <Floor color="#eadcc8" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.7, 0.01, 0]} receiveShadow>
        <circleGeometry args={[1.8, 48]} />
        <meshStandardMaterial color="#9fdc92" />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[2.7, 0.01, 0]} receiveShadow>
        <circleGeometry args={[1.8, 48]} />
        <meshStandardMaterial color="#ff9c90" />
      </mesh>
      <Toon pos={[-2.7, 0, 0]} rotY={0.25} shirt="#2f9e44" hair="#7a4a2b" expr="happy" leftArm={[25, 10]} rightArm={[60, 40]} />
      <Toon pos={[2.7, 0, 0]} rotY={-0.25} scale={popAt(now, 7.2)} shirt="#e8372c" hair="#2e2e2e" expr="angry" crossed />
    </Scene3D>
  );
};

// "A line you couldn't cross,"
export const S04Line3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 8.95;
  const cam: CamKey = { pos: [0.2, 2.4, 10], target: [0.2, 1.7, 0] };
  const moving = now < hit;
  const x = moving ? ramp(now, 8.0, hit, -4.5, 1.35) : 1.35 - ramp(now, hit, hit + 0.12, 0, 0.45) + ramp(now, hit + 0.12, hit + 0.4, 0, 0.15);
  const line = toScreen(cam, [2.2, 4.55, 0]);
  const bonk = toScreen(cam, [1.3, 3.6, 0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<CitySky />}
      shake={shakeAt(now, hit, 0.06)}
      overlay={
        <>
          <Tag x={line[0]} y={line[1]} text="THE LINE" color={RED} scale={popAt(now, 8.2)} size={54} />
          <Title x={bonk[0] - 60} y={bonk[1]} text="BONK!" size={90} color={RED} rotate={-10} scale={popAt(now, hit, 8)} />
        </>
      }
    >
      <Street3D />
      <Laser3D pos={[2.2, 0, 0]} grow={ramp(now, 8.0, 8.3)} now={now} />
      <Everyman3D
        pos={[x, 0, 0]}
        rotY={moving ? Math.PI / 2 : 0.5}
        walk={moving ? now * 10 : undefined}
        expr={moving ? "happy" : "shock"}
        leftArm={moving ? [22, 8] : [150, 20]}
        rightArm={moving ? [22, 8] : [150, 20]}
      />
    </Scene3D>
  );
};

// "a door that stayed shut,"
export const S05Door3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hit = 10.3;
  const cam: CamKey = { pos: [0, 2.4, 9.6], target: [0.3, 1.8, 0] };
  const slamT = toScreen(cam, [1.6, 3.9, 0]);
  const sign = toScreen(cam, [1.6, 2.35, 0.3]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<CitySky />}
      shake={shakeAt(now, hit, 0.08)}
      overlay={
        <>
          <Title x={slamT[0]} y={slamT[1]} text="SLAM!" size={84} color={WHITE} rotate={-8} scale={popAt(now, hit, 8) * ramp(now, hit + 0.5, hit + 0.7, 1, 0)} />
          <Tag x={sign[0]} y={sign[1]} text="CLOSED" color={RED} size={48} scale={popAt(now, hit + 0.1)} rotate={-4} />
        </>
      }
    >
      <Street3D />
      <Door3D pos={[1.6, 0, -0.3]} open={ramp(now, 10.05, hit, 1, 0)} />
      <Everyman3D pos={[-1.2, 0, 0.4]} rotY={0.45} expr={now < hit ? "happy" : "shock"} rightArm={now < hit ? [80, 60] : [22, 8]} />
    </Scene3D>
  );
};

// "a person who genuinely did not care who you were."
export const S06Bouncer3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shocked = now > 12.9;
  const cam: CamKey = { pos: [0, 2.5, 11], target: [0, 1.9, 0] };
  const eb = toScreen(cam, [-2.1, 4.3, 0.3]);
  const eh = toScreen(cam, [-2.0, 3.1, 0.3]);
  const bb = toScreen(cam, [3.6, 4.2, -0.6]);
  const bh = toScreen(cam, [1.8, 3.4, -0.6]);
  return (
    <Scene3D
      cam={cam}
      bg="#ff86c0"
      overlay={
        <>
          <Bubble x={eb[0]} y={eb[1]} w={430} h={170} tx={eh[0]} ty={eh[1]} text={"Do you know\nwho I am?"} size={54} scale={popAt(now, 11.2)} />
          <Bubble x={bb[0]} y={bb[1]} w={270} h={130} tx={bh[0]} ty={bh[1]} text="Nope." size={76} scale={popAt(now, 12.55)} />
        </>
      }
    >
      <Floor color="#7a3a64" />
      <mesh position={[0, 4, -2.6]} receiveShadow>
        <planeGeometry args={[40, 10]} />
        <meshStandardMaterial color="#ff86c0" roughness={1} />
      </mesh>
      <mesh position={[1.8, 1.7, -2.55]}>
        <boxGeometry args={[2.3, 3.4, 0.1]} />
        <meshStandardMaterial color="#3a1030" />
      </mesh>
      <CapsuleWord text="VIP" pos={[1.8, 4.35, -2.4]} scale={0.55} color="#f5b700" glow={0.6 + 0.4 * Math.sin(now * 10)} thickness={0.12} />
      <group position={[-0.2, 0, 0.2]}>
        <mesh position={[0, 0.7, 0]} castShadow>
          <cylinderGeometry args={[0.06, 0.06, 1.4, 16]} />
          <meshStandardMaterial color="#f5b700" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.45, 0]}>
          <sphereGeometry args={[0.12, 16, 12]} />
          <meshStandardMaterial color="#f5b700" metalness={0.6} roughness={0.3} />
        </mesh>
        <mesh position={[0.7, 1.3, -0.35]} rotation={[0, 0.45, Math.PI]}>
          <torusGeometry args={[0.8, 0.05, 10, 32, Math.PI]} />
          <meshStandardMaterial color="#e8372c" />
        </mesh>
      </group>
      <Bouncer3D pos={[1.8, 0, -0.6]} scale={1.15} rotY={-0.2} />
      <Everyman3D pos={[-2.0, 0, 0.3]} rotY={0.35} expr={shocked ? "shock" : "smug"} leftArm={shocked ? [150, 20] : [22, 8]} rightArm={shocked ? [150, 20] : [60, 70]} />
    </Scene3D>
  );
};

// "Think about how that felt. The flash of frustration."
export const S07Frustration3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rage = ramp(now, 14.6, 15.6);
  const shake = Math.sin(now * 70) * ramp(now, 15.3, 15.8, 0, 0.06);
  const cam = camLerp({ pos: [0, 2.3, 7.2], target: [0, 1.9, 0] }, { pos: [0, 2.35, 6.0], target: [0, 2.0, 0] }, ease(ramp(now, 13.6, 16.4)));
  const grr = toScreen(cam, [-1.9, 3.4, 0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<Sunburst now={now} c1={interpolateColors(rage, [0, 1], ["#ffb38a", "#ff5a3c"])} c2={interpolateColors(rage, [0, 1], ["#ffc9a8", "#ff7a52"])} cy={420} speed={10 + rage * 30} />}
      overlay={
        <>
          <Title x={grr[0]} y={grr[1]} text="GRRR!" size={110} color={RED} rotate={-12} scale={popAt(now, 15.5, 8)} />
          <Draw d="M 1300 230 L 1340 170 L 1370 240 L 1410 160 L 1440 230 L 1480 170" progress={ramp(now, 15.6, 15.9)} stroke={RED} strokeWidth={9} />
        </>
      }
    >
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[4, 64]} />
        <meshStandardMaterial color="#c9563a" />
      </mesh>
      <Everyman3D
        pos={[shake, 0, 0]}
        skin={interpolateColors(rage, [0, 1], ["#f3c6a0", "#ff7a66"])}
        expr={now < 14.3 ? "worried" : "angry"}
        leftArm={[12, 10]}
        rightArm={[12, 10]}
      />
      <Steam3D pos={[-0.55, 3.0, 0]} now={now} start={15.4} dir={-1} />
      <Steam3D pos={[0.55, 3.0, 0]} now={now} start={15.4} />
    </Scene3D>
  );
};

// "The tiny reminder that the world does not revolve around you."
export const S08World3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0, 3.1, 2.4], target: [0, 2.7, 0] }, { pos: [0, 1.3, 10.5], target: [0, 0.7, 0] }, ease(ramp(now, 16.4, 17.4)));
  const you = toScreen(cam, [0, 3.05, 0]);
  return (
    <Scene3D
      cam={cam}
      bg="#1a2150"
      backdrop={
        <>
          <Gradient id="sky3d-space" top="#1a2150" bottom="#3a2a70" />
          {new Array(26).fill(true).map((_, i) => (
            <Sparkle key={i} x={(i * 397) % 1920} y={(i * 211) % 1000} size={6 + (i % 4) * 3} now={now} phase={i} />
          ))}
        </>
      }
      overlay={
        <>
          <HandText x={you[0] + 380} y={you[1] - 90} text="you" size={80} color={GOLD} scale={popAt(now, 17.4)} />
          <Arrow from={[you[0] + 330, you[1] - 70]} to={[you[0] + 40, you[1]]} progress={ramp(now, 17.5, 17.8)} color={GOLD} />
          <Tag x={960} y={970} text="NOT the center of the universe" size={50} color={RED} scale={popAt(now, 18.5)} />
        </>
      }
    >
      <Stars3D now={now} />
      <Globe3D pos={[0, 0, 0]} r={2.2} spin={now * 0.5} />
      <mesh rotation={[Math.PI / 2 - 0.35, 0, 0]}>
        <torusGeometry args={[3.5, 0.025, 8, 96]} />
        <meshStandardMaterial color="#9fb4ff" emissive="#9fb4ff" emissiveIntensity={0.8} />
      </mesh>
      <Everyman3D pos={[0, 2.18, 0]} scale={0.3} expr="happy" leftArm={[40, 10]} rightArm={[140, 10]} />
    </Scene3D>
  );
};

// "Now, here's the thing. Nobody tells you about being rich."
export const S09BeingRich3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const enter = popAt(now, 21.0, 14);
  const cam: CamKey = { pos: [0, 2.5, 10.8], target: [0, 1.9, 0] };
  return (
    <Scene3D cam={cam} backdrop={<GoldRoom now={now} />} overlay={<Title x={1150} y={120} text="BEING RICH" size={140} color={GOLD} scale={popAt(now, 22.1, 10)} />}>
      <GoldStage3D now={now} />
      <Everyman3D pos={[-2.4, 0, 0.3]} rotY={0.45} expr={now < 21.3 ? "neutral" : "shock"} />
      <Billionaire3D pos={[7.5 - 6.2 * enter, 0, 0]} rotY={-0.3} rightArm={[75, 30]} scale={1.08} />
    </Scene3D>
  );
};

// "The wealthiest people on the planet almost never feel that anymore."
const YES_MEN_3D = [
  { x: -3.7, z: 0.3, text: "YES!", at: 22.8 },
  { x: -1.95, z: 0.9, text: "Of course!", at: 23.3 },
  { x: 1.95, z: 0.9, text: "Absolutely!", at: 23.8 },
  { x: 3.7, z: 0.3, text: "Great idea,\nboss!", at: 24.3 },
];

export const S10YesMen3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam: CamKey = { pos: [0, 2.7, 12], target: [0, 1.9, 0] };
  const no = popAt(now, 24.8);
  const swatted = ramp(now, 25.2, 25.6);
  const nb = toScreen(cam, [0.5, 4.9, -0.3]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<GoldRoom now={now} />}
      overlay={
        <>
          {YES_MEN_3D.map((m) => {
            const b = toScreen(cam, [m.x, 4.35, m.z]);
            const h = toScreen(cam, [m.x, 3.1, m.z]);
            return (
              <Bubble key={m.x} x={b[0]} y={b[1]} w={250} h={m.text.includes("\n") ? 150 : 105} tx={h[0]} ty={h[1]} text={m.text} size={46} scale={popAt(now, m.at)} />
            );
          })}
          <g transform={`translate(${swatted * 900} ${-swatted * 400}) rotate(${swatted * 200} ${nb[0]} ${nb[1]})`}>
            <Bubble x={nb[0]} y={nb[1]} w={170} h={100} tx={nb[0] + 30} ty={nb[1] + 80} text="no?" size={50} color={RED} scale={no * (1 - swatted * 0.5)} />
          </g>
          <Tag x={960} y={70} text={'times heard "NO" this year: 0'} size={48} scale={popAt(now, 25.4)} />
        </>
      }
    >
      <GoldStage3D now={now} />
      <Billionaire3D pos={[0, 0, -0.3]} expr="grin" scale={1.05} leftArm={[60, 20]} rightArm={[60, 20]} />
      {YES_MEN_3D.map((m, i) => (
        <YesMan3D
          key={m.x}
          pos={[m.x, Math.abs(Math.sin(now * 6 + i)) * 0.15, m.z]}
          rotY={m.x < 0 ? 0.55 : -0.55}
          scale={0.9 * popAt(now, m.at - 0.2)}
          leftArm={[150 + Math.sin(now * 8 + i) * 12, 20]}
          rightArm={[150 - Math.sin(now * 8 + i) * 12, 20]}
          blinkOffset={i * 20}
        />
      ))}
    </Scene3D>
  );
};

// "And that's not the perk you think it is."
export const S11Perk3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lid = ramp(now, 27.45, 27.75);
  const opened = now > 27.5;
  const cam: CamKey = { pos: [0, 2.6, 10.5], target: [0, 1.8, 0] };
  const tag = toScreen(cam, [2.9, 1.3, 0.3]);
  const q = toScreen(cam, [2.9, 3.6, 0]);
  const smoke = toScreen(cam, [1.6, 3.0, 0.4]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<GoldRoom now={now} />}
      light={1 - ramp(now, 27.5, 28.2, 0, 0.4)}
      overlay={
        <>
          <rect x={-80} y={-80} width={2080} height={1240} fill="#1b1030" stroke="none" opacity={ramp(now, 27.5, 28.2, 0, 0.35)} />
          <Tag x={tag[0]} y={tag[1]} text="PERK" size={52} scale={popAt(now, 26.1) * (1 - lid)} rotate={8} />
          <Title x={q[0]} y={q[1]} text="?" size={160} color={RED} scale={popAt(now, 26.6, 8) * (1 - lid)} rotate={12} />
          <HandText x={smoke[0]} y={smoke[1]} text="uh oh..." size={76} color={WHITE} opacity={ramp(now, 27.9, 28.1)} />
        </>
      }
    >
      <GoldStage3D now={now} />
      <Billionaire3D pos={[-2.3, 0, 0.2]} rotY={0.45} expr={opened ? "shock" : "grin"} rightArm={opened ? [150, 20] : [80, 45]} leftArm={opened ? [150, 20] : [22, 8]} />
      <Gift3D pos={[1.6, 0, 0]} scale={1.2 * popAt(now, 25.95)} lid={lid} />
      <Smoke3D pos={[1.6, 2.4, 0]} grow={ramp(now, 27.55, 28.1, 0, 1.15)} now={now} />
    </Scene3D>
  );
};

// "It might be the exact thing that quietly destroys their brains."
export const S12Brains3D: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const cam = camLerp({ pos: [0, 2.3, 8.8], target: [0, 1.7, 0] }, { pos: [0, 2.1, 7.0], target: [0, 1.75, 0] }, ease(ramp(now, 28.5, 32)));
  const crack = toScreen(cam, [1.9, 3.1, 0]);
  return (
    <Scene3D
      cam={cam}
      backdrop={<LabSky />}
      shake={shakeAt(now, 30.95, 0.07, 0.6)}
      overlay={
        <>
          <HandText x={960} y={110} text="quietly..." size={80} color="#e8dcff" opacity={ramp(now, 30.3, 30.6)} />
          <Title x={crack[0]} y={crack[1]} text="CRACK!" size={90} color={RED} rotate={10} scale={popAt(now, 31.0, 8)} />
          <rect x={-80} y={-80} width={2080} height={1240} fill="#7b4bd6" stroke="none" opacity={ramp(now, 31.6, 32.0, 0, 0.3)} />
        </>
      }
    >
      <BrainLab3D now={now} />
      <Brain3D
        pos={[0, 0, 0]}
        scale={1.25 * popAt(now, 28.6)}
        mood={now < 30.3 ? "happy" : now < 30.95 ? "worried" : "scared"}
        cracks={ramp(now, 30.95, 31.7)}
        drain={ramp(now, 31.0, 31.9)}
        leftArm={now < 30.95 ? 150 : 40}
        rightArm={now < 30.95 ? 150 : 40}
      />
    </Scene3D>
  );
};
