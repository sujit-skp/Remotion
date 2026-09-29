// PART 8, sequences K–M (11:41.5 – 12:20.3): 12. THE INVISIBLE DECLINE. Night turns to morning, the camera dives under an
// iceberg, then tracks along the versions of "you".
import React from "react";
import { Bubble, ChapterTag, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire } from "../../ExtremeWealth/lib/Figure";
import { Tag } from "../../ExtremeWealth/lib/props";
import { WallClock } from "../../ExtremeWealth/lib/props2";
import { Knob } from "../../ExtremeWealth/lib/props5";
import { Armchair, EmptyHeart, Iceberg, MonsterShadow, PictureFrame } from "../../ExtremeWealth/lib/props8";
import { FLOOR_Y, GOLD, PURPLE, RED, SceneProps, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { BigBed, Bedroom, DeepSea, HangingHat, MutedRoom, Wash8 } from "../lib/p8-props";

const out = (now: number, at: number) => ramp(now, at, at + 0.3, 1, 0);

// K — "Here's the part that keeps me up at night: you would not notice this happening to you. There's no moment where a
// billionaire wakes up and says, 'I think I'll stop caring about other people today.'"
export const K_Night: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const day = ease(ramp(now, 706.2, 707.2));
  const up = now >= 707.9;
  const hop = up ? Math.max(0, Math.sin((now - 707.9) * 9)) * ramp(now, 707.9, 708.4, 1, 0) * 40 : 0;
  const stretch = ramp(now, 708.0, 708.4);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [701.5, 1.2, 760, 600],
          [704.0, 1, 960, 540],
          [707.7, 1, 960, 540],
          [708.9, 1.1, 1000, 520],
        ]}
      >
        <Bedroom day={day} />
        <WallClock x={260} y={330} hour={3} minute={now < 706.2 ? now * 3 : 35 + now * 0.5} r={95} />
        {day < 1 && <Wash8 color="#0b0f2a" opacity={0.25 * (1 - day)} />}
        <BigBed x={640} s={1.25} head={up ? "none" : "awake"} thrown={ramp(now, 707.9, 708.3)} />
        {!up && <HangingHat x={200} y={FLOOR_Y - 400} s={0.9} />}
        {up && (
          <Billionaire
            x={1320}
            y={FLOOR_Y - hop}
            scale={1.7}
            expression={now < 709.1 ? "happy" : "grin"}
            leftArm={30 + 135 * stretch}
            rightArm={30 + 135 * stretch}
            talking={now > 709.1 && now < 710.8}
          />
        )}
        {up && now < 708.8 && [0, 1, 2].map((i) => <Sparkle key={i} x={1180 + i * 140} y={260 + (i % 2) * 60} size={26} now={now} phase={i} color={GOLD} />)}
      </Shot>
      <Title x={960} y={150} text="YOU WOULDN'T NOTICE" size={96} color={WHITE} scale={popAt(now, 704.5, 10) * out(now, 706.1)} />
      <Bubble x={640} y={230} w={700} h={170} tx={1150} ty={330} text={"“I think I'll stop caring\nabout other people today!”"} size={44} scale={popAt(now, 709.15)} />
      <Stamp now={now} at={710.9} x={640} y={560} text="NEVER HAPPENS" size={84} rotate={-6} />
      <ChapterTag now={now} at={701.7} label="THE INVISIBLE DECLINE" color={PURPLE} hold={2.6} />
    </Stage>
  );
};

// L — "The whole process is gradual, invisible, and entirely beneath conscious awareness. The mirror neurons dial down a
// little. The friction disappears a little. The feedback loop loosens a little."
const DIALS = [
  { x: 420, label: "mirror neurons", at: 717.3 },
  { x: 960, label: "friction", at: 718.1 },
  { x: 1500, label: "feedback loop", at: 719.85 },
];
export const L_Iceberg: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [711.6, 1.15, 960, 470],
          [712.8, 1, 960, 540],
          [715.3, 1, 960, 540],
          [716.6, 1, 960, 1440],
        ]}
      >
        <DeepSea now={now} />
        <Iceberg x={960} y={560} s={1.1} now={now} />
        <Tag x={420} y={260} text="gradual" size={56} scale={popAt(now, 713.1)} rotate={-4} />
        <Tag x={960} y={150} text="invisible" size={56} scale={popAt(now, 713.55)} rotate={2} />
        <Tag x={1500} y={260} text="beneath awareness" size={56} scale={popAt(now, 714.75)} rotate={4} />
        <HandText x={960} y={1150} text="what's actually happening…" size={54} color={WHITE} opacity={ramp(now, 715.6, 716.0)} />
        {DIALS.map((d, i) => (
          <g key={d.label}>
            <Knob x={d.x} y={1450} value={ramp(now, d.at, d.at + 0.6, 0.88, 0.58)} s={1.05 * popAt(now, 715.9 + i * 0.15)} />
            <Tag x={d.x} y={1690} text={d.label} size={48} scale={popAt(now, 716.1 + i * 0.15)} />
            <HandText x={d.x} y={1790} text="…a little" size={48} color="#ffd6d6" opacity={ramp(now, d.at + 0.3, d.at + 0.6)} />
          </g>
        ))}
      </Shot>
    </Stage>
  );
};

// M — "And every step feels normal, because each new version of you is the only version you can remember being. By the time
// the empathy is gone, you have no reference point for what you lost. You wouldn't even know it was there. That's the
// cruelty of it. It doesn't feel like becoming a monster. It feels like finally being comfortable."
const VX = (i: number) => 240 + i * 330;
export const M_Versions: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lastX = VX(4);
  const drain = ramp(now, 728.6, 729.5);
  const dim = ramp(now, 734.3, 734.9) * ramp(now, 738.3, 739.0, 1, 0.3);
  const chair = ease(ramp(now, 738.3, 738.9));
  const sit = now > 738.8;
  const monster = ramp(now, 736.9, 737.4) * ramp(now, 738.0, 738.5, 1, 0);
  const olderOut = ramp(now, 726.4, 727.0, 1, 0.3) * ramp(now, 728.0, 728.5, 1, 0);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [720.8, 1.45, 620, 600],
          [721.6, 1.45, 620, 600],
          [725.6, 1.45, 1320, 600],
          [727.9, 1.45, 1320, 600],
          [728.6, 1.6, 1400, 640],
          [733.9, 1.6, 1400, 640],
          [734.8, 1.25, 1200, 560],
        ]}
      >
        <MutedRoom id="ew2p8-muted" />
        <Wash8 color="#1c1236" opacity={0.45 * dim} />
        {monster > 0 && <MonsterShadow x={lastX - 20} s={1.25} opacity={monster} />}
        {[0, 1, 2, 3].map((i) => (
          <g key={i} opacity={olderOut}>
            <Billionaire x={VX(i)} y={FLOOR_Y} scale={1.25 * popAt(now, 721.3 + i * 0.9)} heart={1 - i * 0.2} heartDrain={i * 0.22} expression="neutral" />
            <HandText x={VX(i)} y={400} text={`you, v${i + 1}`} size={44} opacity={ramp(now, 721.5 + i * 0.9, 721.8 + i * 0.9)} />
          </g>
        ))}
        <Armchair x={lastX + 700 * (1 - chair)} y={FLOOR_Y} s={1.0} />
        <Billionaire
          x={lastX}
          y={sit ? FLOOR_Y - 60 : FLOOR_Y}
          scale={1.25 * popAt(now, 724.9)}
          sitting={sit}
          heart={0.2 * (1 - drain)}
          heartDrain={0.9}
          expression={sit ? "happy" : now > 729.4 ? "neutral" : "happy"}
          crossedArms={sit}
        />
        {drain > 0.95 && <EmptyHeart x={lastX - 28} y={(sit ? FLOOR_Y - 60 : FLOOR_Y) - 190} s={0.36 * popAt(now, 729.4)} />}
        <HandText x={lastX} y={400} text="you, today" size={44} opacity={ramp(now, 725.1, 725.4) * out(now, 728.2)} />
        <Bubble x={1230} y={300} w={400} h={110} tx={1490} ty={450} text="I feel normal." size={46} scale={popAt(now, 725.5) * out(now, 728.2)} />
        <PictureFrame x={1080} y={430} s={0.62 * popAt(now, 730.7) * out(now, 736.6)}>
          <Title x={0} y={0} text="?" size={170} color="#b0b0b0" />
        </PictureFrame>
        <Tag x={1080} y={620} text="no reference point" size={40} scale={popAt(now, 730.9) * out(now, 736.6)} rotate={2} />
        <HandText x={1080} y={700} text={"you wouldn't even\nknow it was there"} size={36} color={PURPLE} opacity={ramp(now, 732.8, 733.1) * out(now, 736.6)} />
        <Tag x={lastX} y={370} text="empathy: gone" size={40} color={RED} scale={popAt(now, 729.6) * out(now, 734.2)} />
      </Shot>
      <Tag x={960} y={90} text="every step feels normal" size={50} scale={popAt(now, 721.8) * out(now, 725.1)} rotate={-2} />
      <Title x={960} y={130} text="THE CRUELTY" size={110} color={RED} scale={popAt(now, 734.75, 10) * out(now, 738.1)} />
      <Tag x={560} y={420} text="becoming a monster?" size={52} color={WHITE} bg="#3b2a6b" scale={popAt(now, 737.1) * out(now, 738.2)} rotate={-3} />
      <Title x={700} y={300} text={"FINALLY…\nCOMFORTABLE"} size={84} color="#c9b3ff" scale={popAt(now, 739.2, 10)} rotate={-3} />
    </Stage>
  );
};
