// PART 4, sequences D–G (6:53.0 – 8:04.0): the dentures, Maria's shoe, the debate, and the honest gap
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Brain } from "../../ExtremeWealth/lib/Brain";
import { Bubble, Draw, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Figure, Scientist } from "../../ExtremeWealth/lib/Figure";
import { Magnifier, Tag } from "../../ExtremeWealth/lib/props";
import { Cobwebs } from "../../ExtremeWealth/lib/props5";
import { Vault } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, H, RED, SceneProps, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../lib/camera";
import { HeartMonitor, HospitalBed, HospitalRoom, Medic, Paddle, Patient } from "../lib/hospital";
import { HospitalExterior, TennisShoe } from "../lib/props";
import { CaseFolder, Podium } from "../lib/props2";
import { CrashCart, Dentures, Flames } from "../lib/props4";
import { Glow, Soul } from "../lib/spirit";

const Wash: React.FC<{ readonly color: string; readonly o: number }> = ({ color, o }) =>
  o <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={o} />;

// D — "In a 2001 study by Pim van Lommel, a comatose patient from cardiac arrest was resuscitated and later told a nurse
// he recognized her because, while out of his body, he'd seen her remove his dentures and place them in a specific
// drawer on a crash cart. The stunned nurse confirmed the dentures were exactly where he said they were. How do you
// explain that as private hallucination?"
export const D_Dentures: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = now >= 420.1 && now < 427.0;
  const zap = 417.2;
  const jolt = now < zap ? 0 : Math.max(0, Math.sin((now - zap) * 18)) * ramp(now, zap, zap + 0.35, 1, 0);
  // Nurse path during the flashback: bedside → cart → bedside
  const toCart = ease(ramp(now, 423.6, 424.4));
  const fromCart = ease(ramp(now, 426.8, 427.4));
  const nurseX = 1180 + 280 * toCart - 280 * fromCart;
  const holding = now > 423.0 && now < 425.4;
  const drawer = flash ? ramp(now, 424.6, 425.0) * ramp(now, 425.6, 426.1, 1, 0) : ramp(now, 428.1, 428.5);
  const awake = now > 417.8 && !flash;
  const study = ramp(now, 413.3, 413.7) * ramp(now, 415.8, 416.2, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [413.0, 1, 960, 540],
          [427.8, 1, 960, 540],
          [428.6, 1.25, 1250, 520],
          [431.6, 1.25, 1250, 520],
          [432.3, 1, 960, 540],
        ]}
      >
        <HospitalRoom now={now} alarm={now > 416 && now < 417.6 ? 0.8 : 0} />
        <HeartMonitor x={220} s={0.95} now={now} flatAt={now < zap ? 0 : Infinity} />
        <CrashCart x={1560} s={1.1} open={drawer}>
          {(flash ? now > 425.0 : true) && <Dentures s={0.9} />}
        </CrashCart>
        <Medic x={560} y={FLOOR_Y} scale={1.8} expression="worried" leftArm={now > 416.3 && now < 417.8 ? 100 : 30} leftItem={now > 416.3 && now < 417.8 ? <Paddle /> : undefined} opacity={now < 418 ? 1 : 0} />
        <HospitalBed x={820} s={1.4}>
          <Patient cap={false} shirt="#8a8f98" expression={awake ? "happy" : "asleep"} jolt={jolt} talking={now > 418.2 && now < 419.8} />
        </HospitalBed>
        <Medic
          x={nurseX}
          y={FLOOR_Y}
          scale={1.8}
          color="#9b59d0"
          hair="bun"
          hairColor="#3b2a20"
          facing={toCart > 0.5 && fromCart < 0.5 ? 1 : -1}
          walkPhase={(now > 423.6 && now < 424.4) || (now > 426.8 && now < 427.4) ? now * 9 : undefined}
          expression={now > 428.1 ? "shock" : "neutral"}
          leftArm={holding || (now > 428.1 && now < 430) ? 100 : 30}
          rightArm={now > 428.1 ? 160 : 30}
          leftItem={holding ? <Dentures s={0.8} /> : undefined}
        />
        {flash && <Soul id="p4d-soul" x={640} y={480 + Math.sin(now * 2) * 8} scale={1.1} cap={false} expression="neutral" opacity={ramp(now, 420.1, 420.5)} />}
        {flash && <path d="M 700 250 Q 1000 180 1300 420" stroke={WHITE} strokeWidth={6} strokeDasharray="14 14" opacity={ramp(now, 422.4, 422.8)} />}
        <Bubble x={1000} y={260} w={340} h={140} tx={940} ty={400} text="It's you!" size={64} scale={popAt(now, 418.9) * ramp(now, 419.9, 420.1, 1, 0)} />
        <Glow id="p4d-found" x={1390} y={560} r={180 * ramp(now, 428.5, 428.9)} color="#fff1a8" />
        <Tag x={1390} y={330} text="EXACTLY THERE" size={52} color="#2f9e44" scale={popAt(now, 430.0) * ramp(now, 431.8, 432.1, 1, 0)} rotate={-3} />
      </Shot>
      {/* The study */}
      {study > 0 && (
        <g opacity={study}>
          <Wash color="#1d2a5a" o={0.55} />
          <Scientist x={620} y={FLOOR_Y} scale={1.7} expression="happy" rightArm={110} />
          <CaseFolder x={1260} y={520} s={popAt(now, 413.6)} title="2001 STUDY" rotate={-3} />
          <Tag x={620} y={250} text="PIM VAN LOMMEL" size={56} color="#1f63c6" scale={popAt(now, 414.5)} rotate={-3} />
        </g>
      )}
      {flash && (
        <>
          <Wash color="#d9b777" o={0.22} />
          <Tag x={260} y={110} text="while out of his body..." size={46} color="#8a5a3c" scale={popAt(now, 420.3)} rotate={-3} />
        </>
      )}
      <Tag x={1450} y={110} text="COMATOSE PATIENT" size={48} color="#5b6472" scale={popAt(now, 416.1) * ramp(now, 417.6, 417.9, 1, 0)} rotate={2} />
      <Tag x={1450} y={110} text="dentures" size={50} color="#ff6f80" scale={popAt(now, 423.4) * (flash ? 1 : 0)} rotate={2} />
      <Tag x={1450} y={210} text="the crash cart drawer" size={46} color={RED} scale={popAt(now, 425.4) * (flash ? 1 : 0)} rotate={-2} />
      {/* How do you explain that? */}
      <g opacity={ramp(now, 432.1, 432.5)}>
        <Wash color="#15173a" o={0.55} />
        <Brain x={960} y={FLOOR_Y} scale={1.5} mood="worried" leftArm={150} rightArm={150} />
        <Title x={960} y={300} text="?" size={200} color={GOLD} scale={popAt(now, 432.4, 9)} />
        <Tag x={960} y={120} text="PRIVATE HALLUCINATION?" size={56} color={RED} scale={popAt(now, 433.3)} rotate={-2} />
      </g>
    </Stage>
  );
};

// E — "Another famous story is Maria and the tennis shoe. While recovering from cardiac arrest, she claims she floated
// outside her hospital and saw a single tennis shoe on a third floor window ledge. A skeptical social worker went to
// check and found the shoe just as she described it, down to specific details like a worn out toe."
export const E_MariaShoe: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const float = ease(ramp(now, 441.4, 442.6));
  const reach = ease(ramp(now, 450.2, 450.9));
  const walk = ease(ramp(now, 448.6, 449.9));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [434.99, 1, 960, 540],
          [443.4, 1, 960, 540],
          [444.6, 2.0, 1320, 320],
          [447.6, 2.0, 1320, 320],
          [448.4, 1, 960, 540],
          [450.0, 1, 960, 540],
          [450.8, 2.2, 1320, 320],
          [455.58, 2.4, 1330, 300],
        ]}
      >
        <HospitalExterior now={now} />
        <TennisShoe x={1320} y={292} s={0.42} />
        {/* The social worker's arm reaching out of the window */}
        {reach > 0 && <path d={`M 1210 250 L ${1210 + 70 * reach} ${262 + 10 * reach}`} stroke="#ffe0bd" strokeWidth={22} />}
        <Soul id="p4e-maria" x={430 + 200 * float} y={820 - 120 * float + Math.sin(now * 2) * 10} scale={1.45} cap={false} hair="long" hairColor="#6d4c2f" expression={now > 444 ? "shock" : "neutral"} rightArm={now > 443.4 && now < 448 ? 110 : 30} />
        <Figure x={-150 + 1100 * walk} y={FLOOR_Y} scale={1.5} shirt="#5b6472" hair="bun" hairColor="#3b2a20" glasses expression="neutral" walkPhase={now > 448.6 && now < 449.9 ? now * 9 : undefined} crossedArms={now < 448.6} opacity={ramp(now, 449.9, 450.2, 1, 0)} />
        <Tag x={560} y={150} text="MARIA" size={56} color="#6d4c2f" scale={popAt(now, 436.3) * ramp(now, 443.2, 443.5, 1, 0)} rotate={-3} />
        <Tag x={560} y={250} text="cardiac arrest" size={46} color={RED} scale={popAt(now, 439.8) * ramp(now, 443.2, 443.5, 1, 0)} rotate={2} />
      </Shot>
      <Tag x={W / 2} y={960} text="3rd-floor window ledge" size={52} color="#8a5a3c" scale={popAt(now, 446.3) * ramp(now, 447.6, 447.9, 1, 0)} rotate={-2} />
      <Tag x={W / 2} y={120} text="SKEPTICAL SOCIAL WORKER" size={52} color="#5b6472" scale={popAt(now, 448.6) * ramp(now, 450.1, 450.4, 1, 0)} rotate={2} />
      {now > 453.6 && (
        <g transform={`translate(1060 700) scale(${1.6 * popAt(now, 453.8)})`}>
          <Magnifier />
        </g>
      )}
      <Tag x={W / 2} y={960} text="worn-out toe" size={56} color="#8a5a3c" scale={popAt(now, 455.0)} rotate={-2} />
      <Stamp now={now} at={451.6} x={600} y={700} text="FOUND" size={90} color="#2f9e44" />
    </Stage>
  );
};

// F — "These stories are compelling, but they often rely on personal testimony and are hotly debated."
export const F_Testimony: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hot = popAt(now, 460.2);
  return (
    <Stage>
      <Gradient id="p4f-bg" top="#e8defc" bottom="#b9a6ef" />
      <Floor color="#8f7ad6" />
      <Scientist x={260} y={FLOOR_Y} scale={1.6} expression="angry" talking={now > 459.8} leftArm={30} rightArm={now > 459.8 ? 140 : 40} />
      <Podium x={290} label="FOR" s={0.9} />
      <Scientist x={1660} y={FLOOR_Y} scale={1.6} shirt="#ff8a3d" facing={-1} expression="angry" talking={now > 460.3} leftArm={now > 460.3 ? 140 : 30} />
      <Podium x={1630} label="AGAINST" s={0.9} color="#b0413e" />
      <Flames x={500} y={FLOOR_Y} s={1.3 * hot} now={now} />
      <Flames x={1420} y={FLOOR_Y} s={1.3 * hot} now={now} />
      <CaseFolder x={960} y={420} s={popAt(now, 455.7)} title="THE CASES" rotate={-3} star />
      <Tag x={960} y={680} text="COMPELLING" size={56} color="#2f9e44" scale={popAt(now, 456.4)} rotate={2} />
      <Bubble x={960} y={860} w={460} h={130} tx={960} ty={760} text="personal testimony" size={50} scale={popAt(now, 459.0)} />
      <Title x={960} y={150} text="HOTLY DEBATED" size={100} color={RED} scale={popAt(now, 460.4, 10)} />
    </Stage>
  );
};

// G — "Cases like these raise fascinating questions. Hallucinations are internal and private. They don't typically gather
// real-world, verifiable information. Furthermore, there's a popular idea that many experiences occur when there is no
// measurable brain activity at all. However, this is very difficult to prove, and for most cases, detailed brain scan data
// simply doesn't exist. We have to be honest about that gap."
export const G_Gap: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gap = ease(ramp(now, 482.7, 483.6));
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [461.43, 1, 960, 540],
          [484.0, 1, 960, 540],
        ]}
      >
        <Gradient id="p4g-bg" top="#2b2f6e" bottom="#15173a" />
        <Floor color="#23265a" />
        <Brain x={620} y={FLOOR_Y} scale={1.4} mood={now > 474 ? "worried" : "neutral"} />
        {[0, 1, 2].map((i) => (
          <Title key={i} x={420 + i * 200} y={220 + (i % 2) * 60} text="?" size={110} color={GOLD} scale={popAt(now, 462.4 + i * 0.2) * ramp(now, 463.8, 464.1, 1, 0)} />
        ))}
        {/* A hallucination stays locked inside */}
        <g opacity={ramp(now, 467.4, 467.8, 1, 0)}>
          <Vault x={1060} s={0.5 * popAt(now, 464.2)} />
          <Tag x={1050} y={380} text="INTERNAL & PRIVATE" size={46} color="#7b4bd6" scale={popAt(now, 464.5)} rotate={-3} />
          <TennisShoe x={1450} y={880} s={0.8 * popAt(now, 465.6)} />
          <Draw d="M 1180 700 Q 1320 640 1400 820" progress={ramp(now, 465.8, 466.3)} stroke="#6fd3ff" strokeWidth={8} />
          <Draw d="M 1260 680 L 1360 800 M 1360 680 L 1260 800" progress={ramp(now, 466.4, 466.7)} stroke={RED} strokeWidth={12} />
          <Tag x={1450} y={560} text="real-world info" size={44} color="#2f9e44" scale={popAt(now, 466.3)} rotate={2} />
        </g>
        {/* No measurable brain activity? */}
        <g opacity={ramp(now, 468.4, 468.8)}>
          <HeartMonitor x={1150} s={1.0} now={now} label="BRAIN" flatAt={0} bpm="" />
          <Tag x={1150} y={140} text="NO BRAIN ACTIVITY?" size={48} color={RED} scale={popAt(now, 471.7)} rotate={-2} />
          <Stamp now={now} at={476.3} x={1150} y={380} text="HARD TO PROVE" size={64} />
          <CaseFolder x={1620} y={720} s={0.75 * popAt(now, 480.4)} title="BRAIN SCANS" rotate={4} />
          <Cobwebs x={1620} y={640} s={0.9 * popAt(now, 481.2)} />
          <Tag x={1620} y={930} text="data doesn't exist" size={42} color="#5b6472" scale={popAt(now, 481.4)} rotate={-3} />
        </g>
        {/* The honest gap */}
        {gap > 0 && (
          <g>
            <path d={`M ${880 - 170 * gap} ${FLOOR_Y} L ${880 + 170 * gap} ${FLOOR_Y} L ${880 + 90 * gap} ${H + 80} L ${880 - 90 * gap} ${H + 80} Z`} fill="#05030c" strokeWidth={6} />
            <Tag x={880} y={560} text="THE GAP" size={70} color={RED} scale={popAt(now, 483.5)} rotate={-3} />
          </g>
        )}
      </Shot>
    </Stage>
  );
};
