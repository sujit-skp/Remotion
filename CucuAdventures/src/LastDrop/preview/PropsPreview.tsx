import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT } from "../theme";
import {
  Badge,
  BigSign,
  Bird,
  Bubbles,
  Bucket,
  Burst,
  Confetti,
  CountNumber,
  Cup,
  CycleArrows,
  DropFall,
  Dust,
  Footprint,
  Hearts,
  Hose,
  Key,
  Litter,
  Mud,
  NameTag,
  Pipe,
  PointDrop,
  Pointer,
  Puddle,
  Puppy,
  Rain,
  RainBarrel,
  Ripple,
  Shower,
  Sign,
  Sparkles,
  Splash,
  SpeechBurst,
  Steam,
  Thought,
  Timer,
  Toothbrush,
  TrashBag,
  Word,
  Wrench,
  WashingMachine,
  WaterDrop,
  WaterStream,
  WateringCan,
} from "../props";

// Art check for the Props kit: one page per second (frame 0, 30, 60 …). Each page is a labelled sheet of props in several states.
export const PROPS_PAGES = 8;

const TITLES = ["Hand props", "Hose · watering can · pipes", "Water effects", "Rain · bubbles · steam · traces", "Magic + game pieces", "Signs · words · tags", "Thoughts · counting · water cycle", "Town life + litter"];

const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly label: string; readonly dark?: boolean }> = ({ x, y, w, h, label, dark = false }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={22} fill={dark ? "#2f6fd0" : "#ffffff"} stroke={dark ? "#1f4fa0" : "#9fd8f5"} strokeWidth={3} />
    <text x={x + w / 2} y={y + h - 16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={dark ? "#ffffff" : "#1f5f9f"}>
      {label}
    </text>
  </g>
);

const Page: React.FC<{ readonly page: number; readonly t: number }> = ({ page, t }) => {
  const t0 = page; // page start in seconds
  if (page === 0) {
    return (
      <g>
        <Card x={40} y={110} w={600} h={300} label="Toothbrush foam 0 / 0.5 / 1 (+paste)" />
        <Toothbrush x={130} y={250} s={1.1} t={t} paste={1} />
        <Toothbrush x={300} y={300} s={1.1} t={t} foam={0.5} color="#38b6ff" rot={-10} />
        <Toothbrush x={470} y={250} s={1.1} t={t} foam={1} color="#5fe08a" />
        <Card x={660} y={110} w={600} h={300} label="Cup: empty · half · glass full · glass half" />
        <Cup x={740} y={340} s={1.4} />
        <Cup x={880} y={340} s={1.4} water={1} color="#ff5fa2" />
        <Cup x={1020} y={340} s={1.4} glass water={0.9} t={t} />
        <Cup x={1160} y={340} s={1.4} glass water={0.4} t={t} />
        <Card x={1280} y={110} w={600} h={300} label="Wrench" />
        <Wrench x={1540} y={250} s={1.3} rot={-12} />
        <Card x={40} y={430} w={1840} h={600} label="Bucket: empty · full · leaking · broken + leaking · broken (no handle)" />
        <Bucket x={260} y={900} s={2} t={t} />
        <Bucket x={620} y={900} s={2} t={t} water={1} color="#38b6ff" />
        <Bucket x={980} y={900} s={2} t={t} water={0.8} leak={1} color="#ffb020" />
        <Bucket x={1340} y={900} s={2} t={t} broken leak={0.7} color="#a05cff" />
        <Bucket x={1680} y={900} s={2} t={t} broken handle={false} color="#5fe08a" />
      </g>
    );
  }
  if (page === 1) {
    return (
      <g>
        <Card x={40} y={110} w={900} h={440} label="Hose: off · spray · spray + wiggle" />
        <Hose x={330} y={220} s={0.7} t={t} />
        <Hose x={520} y={250} s={0.7} t={t} spray={1} />
        <Hose x={540} y={420} s={0.7} t={t} spray={1} wiggle={1} aim={-20} />
        <Card x={960} y={110} w={920} h={440} label="WateringCan pour 0 · 0.5 · 1" />
        <WateringCan x={1080} y={240} s={0.9} t={t} />
        <WateringCan x={1360} y={240} s={0.9} t={t} pour={0.5} color="#ff7a3d" />
        <WateringCan x={1620} y={240} s={0.9} t={t} pour={1} color="#ff5fa2" />
        <Card x={40} y={570} w={1840} h={460} label="Pipe: sound · drip 0.25 · spray 0.7 · spray 1 · patched" />
        <Pipe x={80} y={700} t={t} len={300} />
        <Pipe x={440} y={700} t={t} len={300} leak={0.25} color="#ffb020" />
        <Pipe x={800} y={760} t={t} len={300} leak={0.7} color="#5fe08a" />
        <Pipe x={1160} y={760} t={t} len={300} leak={1} sprayAng={-115} />
        <Pipe x={1520} y={760} t={t} len={300} leak={1} patch={1} color="#ff8fc7" />
      </g>
    );
  }
  if (page === 2) {
    return (
      <g>
        <Card x={40} y={110} w={1000} h={460} label="WaterStream flow 1 · 0.5 · drips 0.08 · bent · head 0.5" />
        <WaterStream x={140} y={150} t={t} flow={1} len={330} />
        <WaterStream x={330} y={150} t={t} flow={0.5} len={330} />
        <WaterStream x={500} y={150} t={t} flow={0.08} len={330} />
        <WaterStream x={660} y={150} t={t} flow={0.9} len={330} bend={120} />
        <WaterStream x={920} y={150} t={t} flow={1} len={330} head={0.5} />
        <Card x={1060} y={110} w={820} h={460} label="Splash · DropFall (hang → fall → plop) · drop faces" />
        <Splash x={1220} y={430} t={t} at={t0 + 0.15} s={1.2} />
        <DropFall x={1450} y0={160} y1={460} t={t} t0={t0 + 0.2} t1={t0 + 0.45} face s={1.6} />
        <DropFall x={1560} y0={160} y1={460} t={t} t0={t0 + 0.6} t1={t0 + 0.9} s={1.6} />
        <WaterDrop x={1720} y={300} r={36} face />
        <WaterDrop x={1820} y={300} r={26} face happy={false} color="#9fe0ff" />
        <Card x={40} y={590} w={900} h={440} label="Puddle · Ripple (loop) · Ripple at" dark />
        <Puddle x={240} y={820} t={t} w={300} />
        <Ripple x={240} y={820} t={t} r={110} />
        <Puddle x={620} y={760} t={t} w={200} seed={3} />
        <Ripple x={760} y={920} t={t} at={t0} r={120} />
        <Card x={960} y={590} w={920} h={440} label="Shower off · on" dark />
        <Shower x={1220} y={720} t={t} />
        <Shower x={1640} y={720} t={t} spray={1} len={260} />
      </g>
    );
  }
  if (page === 3) {
    return (
      <g>
        <Card x={40} y={110} w={900} h={440} label="Rain (on 1, with ground splashes)" dark />
        <svg x={40} y={110} width={900} height={440} viewBox="0 0 900 440">
          <Rain t={t} w={900} h={440} n={90} ground={400} />
        </svg>
        <Card x={960} y={110} w={460} h={440} label="Bubbles" dark />
        <Bubbles x={1190} y={500} t={t} n={12} w={300} h={360} />
        <Card x={1440} y={110} w={440} h={440} label="Steam · Sparkles" dark />
        <Steam x={1560} y={470} t={t} />
        <Sparkles x={1760} y={300} t={t} n={8} r={100} />
        <Card x={40} y={570} w={600} h={460} label="Footprints (wet → drying)" />
        {[0, 1, 2, 3].map((i) => (
          <Footprint key={i} x={120 + i * 130} y={900 - (i % 2) * 60} s={1.4} rot={70} on={1 - i * 0.2} />
        ))}
        <Card x={660} y={570} w={500} h={460} label="Mud splats" />
        <Mud x={800} y={760} seed={1} />
        <Mud x={1000} y={860} seed={4} s={0.8} flat={0.5} />
        <Card x={1180} y={570} w={700} h={460} label="RainBarrel: half + rain in · full + tap" />
        <RainBarrel x={1340} y={990} s={1.4} t={t} water={0.5} rain={1} spout />
        <RainBarrel x={1700} y={990} s={1.4} t={t} water={1} tap={1} spout={false} color="#38b6ff" />
      </g>
    );
  }
  if (page === 4) {
    return (
      <g>
        <Card x={40} y={110} w={900} h={440} label="Key of drops: glow 0 · glow 1" dark />
        <Key x={260} y={300} s={0.9} t={t} />
        <Key x={700} y={330} s={0.9} t={t} glow={1} rot={-15} />
        <Card x={960} y={110} w={460} h={440} label="PointDrop flying → +1" dark />
        <PointDrop from={[1020, 480]} to={[1360, 200]} t={t} at={t0 + 0.1} dur={0.5} label="+1" />
        <WaterDrop x={1080} y={250} r={20} face />
        <Card x={1440} y={110} w={440} h={440} label="Badge" />
        <Badge x={1660} y={310} s={1.8} t={t} />
        <Card x={40} y={570} w={900} h={460} label="Timer 5:00 · 3:41 · beeping 0:00" />
        <Timer x={200} y={960} s={1.4} t={t} secs={300} />
        <Timer x={490} y={960} s={1.4} t={t} secs={221 - t} color="#ff8fc7" />
        <Timer x={780} y={960} s={1.4} t={t} secs={0} beep={1} color="#ffb020" />
        <Card x={960} y={570} w={920} h={460} label="WashingMachine: one shirt (spinning) · full load · off" />
        <WashingMachine x={1110} y={970} s={1.15} t={t} spin={2} />
        <WashingMachine x={1420} y={970} s={1.15} t={t} spin={1} load={1} />
        <WashingMachine x={1730} y={970} s={1.15} t={t} spin={0} />
      </g>
    );
  }
  if (page === 5) {
    return (
      <g>
        <Card x={40} y={110} w={560} h={460} label="Sign (two lines) · Sign" />
        <Sign x={200} y={530} s={1} t={t} text={"TURN OFF\nTHE TAP!"} />
        <Sign x={460} y={530} s={0.9} t={t} text="SHORT SHOWERS" color="#ff5fa2" textColor="#a05cff" size={34} />
        <Card x={620} y={110} w={1260} h={460} label="BigSign" />
        <BigSign x={1250} y={540} s={0.82} t={t} text={"EVERY DROP\nCOUNTS!"} w={1200} h={360} post={120} />
        <Card x={40} y={590} w={760} h={440} label="NameTag (+ subtitle)" />
        <NameTag x={420} y={720} s={1} name="WALLY" sub="a very friendly water drop" />
        <NameTag x={420} y={900} s={1} name="MR. DRIP" sub="collector of lost drops" color="#c9a2ff" textColor="#7f3fb8" subColor="#38b6ff" />
        <Card x={820} y={590} w={1060} h={440} label="Word samples · SpeechBurst" />
        <Word x={980} y={720} s={1} t={t} text="PLOP!" color="#38b6ff" size={100} />
        <Word x={1220} y={760} s={1} t={t} text="DRIP!" color="#9fe0ff" size={90} rot={6} />
        <Word x={1020} y={920} s={1} t={t} text="SPLASH!" color="#ffd23f" size={100} rot={-4} />
        <Word x={1330} y={960} s={1} t={t} text="ACHOO!" color="#ff6fb1" size={84} rot={8} />
        <SpeechBurst x={1630} y={800} s={0.9} t={t} text={"TURN IT\nOFF!"} tail={[-140, 150]} />
      </g>
    );
  }
  if (page === 6) {
    return (
      <g>
        <Card x={40} y={110} w={560} h={440} label="Thought (full colour content)" />
        <Thought x={330} y={260} s={1} w={380} h={240} tx={110} ty={500} t={t}>
          <rect x={-120} y={-30} width={80} height={14} rx={6} fill="#c6d3e3" stroke="#8fa2ba" strokeWidth={2} />
          <WaterStream x={-60} y={-16} t={t} flow={0.7} len={60} w={14} splash={false} />
          <Word x={-60} y={78} s={1} text="?" color="#ff5fa2" size={60} rot={0} />
          <WaterDrop x={70} y={20} r={40} face happy={false} />
        </Thought>
        <Card x={620} y={110} w={1260} h={440} label="CountNumber 1 · 2 · 3 · 4 (pop + hop)" />
        {[1, 2, 3, 4].map((n, i) => (
          <CountNumber key={n} x={790 + i * 300} y={300} s={0.75} t={t} n={n} at={t0 - 0.3 + i * 0.1} color={["#ffd23f", "#ff8fc7", "#5fe08a", "#ffffff"][i]} />
        ))}
        <Card x={40} y={570} w={1480} h={460} label="CycleArrows step 0 · 1 · 2 · 3 · 4" />
        {[0, 1, 2, 3, 4].map((st, i) => (
          <CycleArrows key={st} x={190 + i * 290} y={780} s={0.42} t={t} step={st} />
        ))}
        <Card x={1540} y={570} w={340} h={460} label="Pointer · Hearts · Burst" />
        <Pointer x={1630} y={850} s={0.9} t={t} />
        <Hearts x={1780} y={900} t={t} on={1} />
        <Burst x={1760} y={700} t={t} at={t0 + 0.2} s={0.8} />
        <Confetti t={t} at={t0} n={50} />
      </g>
    );
  }
  return (
    <g>
      <Card x={40} y={110} w={1100} h={460} label="Puppy: clean wagging · muddy trotting · muddy sad" />
      <Puppy x={220} y={480} s={1.3} t={t} />
      <Puppy x={560} y={480} s={1.3} t={t} muddy={1} walk={1} />
      <Puppy x={900} y={480} s={1.3} t={t} muddy={0.7} wag={0} happy={false} flip />
      <Card x={1160} y={110} w={720} h={460} label="Birds · Dust" />
      <Bird x={1300} y={240} t={t} s={1.3} />
      <Bird x={1480} y={300} t={t + 0.2} s={1.1} color="#ff8a3d" />
      <Bird x={1680} y={230} t={t + 0.4} s={1.2} color="#ff5fa2" flip />
      <Dust x={1500} y={500} t={t} at={t0 + 0.1} s={1.2} />
      <Card x={40} y={590} w={1840} h={440} label="TrashBag · Litter: bottle · can · wrapper · bag (floating on a puddle)" />
      <TrashBagRow t={t} />
    </g>
  );
};

const TrashBagRow: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <TrashBag x={220} y={960} s={1.6} />
    <TrashBag x={440} y={960} s={1.3} color="#38b6ff" rot={-6} />
    <Puddle x={1200} y={900} t={t} w={900} />
    {(["bottle", "can", "wrapper", "bag"] as const).map((k, i) => (
      <Litter key={k} x={830 + i * 240} y={900} s={1.4} t={t} kind={k} bob seed={i} rot={i === 0 ? -70 : 0} />
    ))}
  </g>
);

export const PropsPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const page = Math.min(PROPS_PAGES - 1, Math.floor(frame / 30));
  const t = frame / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe6ff" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <text x={60} y={78} fontFamily={FONT} fontWeight={800} fontSize={52} fill="#1f86e0" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
          {`Props ${page + 1}/${PROPS_PAGES} — ${TITLES[page]}`}
        </text>
        <Page page={page} t={t} />
      </svg>
    </AbsoluteFill>
  );
};
