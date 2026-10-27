// 1-minute 720p demo video of "The Three Little Pigs and the Big Sneezy Wolf" (Story 7)
// Built by Antigravity in CucuAdventures/agLearning/demo/DemoPigs.tsx
// Demonstrates:
//   1. 60-second iconic scene: Barnaby's visit to the straw house & the big sneeze (voiceover 353.0s–413.0s).
//   2. Film editing style: still camera shots with clean CUTS on dialogue & speaker actions.
//   3. High-contrast character palette against hazed background biomes (Straw Field).
//   4. Automated mouth lip-sync synced to word timestamps via talkOf().
//   5. Straw house squash, lift, and physics disintegration under SneezeGust.
//   6. Channel watermark and music ducking.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../../src/brand/Watermark";
import { type Cam, Shot, VIEW, camAt, frameOn, holdKeys } from "../../src/Pigs/cam";
import { Barnaby, DandelionFluff, Pip } from "../../src/Pigs/cast";
import { SneezeGust } from "../../src/Pigs/props";
import { FPS, talkOf } from "../../src/Pigs/timing";
import { AT, STRAW_SPOT, ScreenFore, VALLEY_W, Valley, ValleySky, feetY } from "../../src/Pigs/valley";

export const DEMO_FROM = 353.0;
export const DEMO_DURATION_SEC = 60.0;
export const DEMO_FRAMES = Math.round(DEMO_DURATION_SEC * FPS); // 1800 frames

const S = AT.straw;
const BX = S + 720; // Barnaby position (left of house)
const HOUSE_X = S + STRAW_SPOT.house; // Straw house position (x = S + 1300)
const PIP_SEAT = S + 1380; // Pip's position on grass after sneeze
const PIP_RUN_END = S + 2100; // Where Pip runs to at the end

// Framings (following the "still shots with clean cuts" editing standard)
const TWO_SHOT = [1.12, S + 1060, 640] as const;
const CU_BARNABY = frameOn(BX, feetY(BX), 520, 0.78);
const CU_DOOR = [1.45, HOUSE_X - 40, 680] as const;
const CU_PIP = frameOn(PIP_SEAT, feetY(PIP_SEAT), 360, 0.75);
const WIDE_SNEEZE = [0.98, S + 1150, 620] as const;

const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;

// Camera cuts scheduled on exact dialogue beats
const SHOT_KEYS = holdKeys(TWO_SHOT, [
  cut(353.4, CU_BARNABY), // Line 40: Barnaby speaks ("Excuse me, little pig...")
  cut(363.2, CU_DOOR), // Line 41: Narrator ("Pip peeked through the straw...")
  cut(369.1, CU_PIP), // Line 42: Pip yells ("Oh my curly tail! Not by the hair...")
  cut(375.3, CU_BARNABY), // Line 43: Barnaby ("Oh dear... dandelion fluff on my nose... huff... puff...")
  cut(388.6, WIDE_SNEEZE), // "ah... ah... achoo!" -> Big Wide Sneeze & house lift
  cut(395.2, CU_PIP), // Line 44: Narrator ("Look at Pip! He's got a fluffy yellow straw wig!")
  cut(405.6, TWO_SHOT), // Line 45: Barnaby ("Oh, goodness me! Do you have a tissue?")
]);

// Ease curve helper
const ease = (k: number) => k * k * (3 - 2 * k);

export const DemoPigs: React.FC = () => {
  const frame = useCurrentFrame();
  const now = DEMO_FROM + frame / FPS;

  // Active camera framing (instant cuts between held shots)
  const cam: Cam = camAt(now, SHOT_KEYS, VALLEY_W);

  // ------------------------------------------------ Sneeze & House Physics
  const isAchoo = now >= 390.05 && now < 391.8;
  const isSneezeGust = now >= 390.05 && now < 392.5;
  const gustP = isSneezeGust ? (now - 390.05) / 2.0 : 0;

  // Straw house lift progress (0 to 1)
  let strawLift = 0;
  if (now >= 390.15) {
    strawLift = Math.min(1, ease((now - 390.15) / 1.8));
  }
  const strawGone = now >= 391.5;
  const strawWobble = now < 390.0 ? Math.sin(now * 4) * 0.15 : now < 391.5 ? Math.sin(now * 25) * 1.4 : 0;

  // ------------------------------------------------ Pip State & Running
  const hasWig = now >= 390.5;
  const pipRunning = now >= 412.0;
  const pipRunK = pipRunning ? Math.min(1, (now - 412.0) / 1.0) : 0;
  const pipX = PIP_SEAT + (PIP_RUN_END - PIP_SEAT) * ease(pipRunK);

  // ------------------------------------------------ Barnaby Acting
  let wolfFace: "smile" | "sniffly" | "puff" | "achoo" | "sad" = "smile";
  let wolfTilt = 0;
  let showFluff = false;

  if (now < 363.0) {
    wolfFace = "smile";
  } else if (now < 375.0) {
    wolfFace = "sniffly";
  } else if (now >= 375.0 && now < 381.0) {
    wolfFace = "sniffly";
  } else if (now >= 381.0 && now < 383.5) {
    wolfFace = "sniffly";
    showFluff = true;
  } else if (now >= 383.5 && now < 388.5) {
    // Huff and puff
    wolfFace = "puff";
    showFluff = true;
  } else if (now >= 388.5 && now < 390.05) {
    // "ah... ah..."
    wolfFace = "puff";
    wolfTilt = -10;
    showFluff = true;
  } else if (isAchoo) {
    // "ACHOO!"
    wolfFace = "achoo";
    wolfTilt = 6;
  } else if (now >= 391.8 && now < 405.5) {
    wolfFace = "sniffly";
  } else {
    // Apologetic
    wolfFace = "sad";
  }

  // Lip-sync calculations
  const wolfTalk = talkOf(now, "BARNABY");
  const pipTalk = talkOf(now, "PIP");

  // Arm positions
  const wolfArmR = now > 405.5 ? -20 : -45; // holds teacup or relaxes
  const wolfArmL = now > 405.5 ? 30 : -20; // holds hanky to apologize
  const wolfHold = now < 405.5 ? "teacup" : null;
  const wolfHoldL = now > 405.5 ? "hanky" : null;

  return (
    <AbsoluteFill style={{ backgroundColor: "#3fb4ff" }}>
      <svg viewBox={VIEW} width={1920} height={1080}>
        <ValleySky t={now} fx={cam.fx} />
        <Shot cam={cam}>
          <Valley st={{ t: now, strawLift, strawWobble, strawGone }}>
            {/* Barnaby the Baker Wolf */}
            <g transform={`translate(${BX} ${feetY(BX)})`}>
              <Barnaby
                t={now}
                s={0.96}
                face={wolfFace}
                talk={wolfTalk}
                tilt={wolfTilt}
                hold={wolfHold}
                holdL={wolfHoldL}
                armR={wolfArmR}
                armL={wolfArmL}
                cold={now > 363.0 ? 0.7 : 0.2}
                look={now < 390.0 ? [0.8, 0] : [0.5, 0]}
              />
              {/* Dandelion fluff landing on Barnaby's nose */}
              {showFluff && (
                <g transform="translate(42 -350)">
                  <DandelionFluff s={1.1} t={now} />
                </g>
              )}
              {/* Sneeze Gust erupting from Barnaby's nose towards the house */}
              {isSneezeGust && (
                <g transform="translate(60 -320)">
                  <SneezeGust p={gustP} s={0.9} t={now} dir={1} />
                </g>
              )}
            </g>

            {/* Pip the Piglet */}
            {/* Pip is shown sitting or running once the house starts lifting */}
            {(now >= 363.0 || strawLift > 0.1) && (
              <g transform={`translate(${now < 390.15 ? HOUSE_X - 10 : pipX} ${feetY(pipX)})`}>
                <Pip
                  t={now}
                  s={1.12}
                  wig={hasWig ? 1 : 0}
                  mood={pipRunning ? "scared" : now < 369.0 ? "smile" : now < 375.2 ? "wow" : hasWig ? "wow" : "happy"}
                  talk={pipTalk}
                  walk={pipRunning ? now * 18 : undefined}
                  hop={pipRunning ? Math.abs(Math.sin(now * 18)) * 16 : 0}
                  armL={pipRunning ? 40 + Math.sin(now * 18) * 35 : now > 390.5 && now < 405.5 ? 90 : 20}
                  armR={pipRunning ? -40 - Math.sin(now * 18) * 35 : now > 390.5 && now < 405.5 ? -90 : -20}
                  look={pipRunning ? [0.9, 0] : [-0.8, 0]}
                />
              </g>
            )}
          </Valley>
        </Shot>
        <ScreenFore t={now} fx={cam.fx} z={cam.z} />
      </svg>

      {/* Synchronized Master Audio */}
      <Html5Audio src={staticFile("pigs/voiceover.wav")} trimBefore={Math.round(DEMO_FROM * FPS)} volume={1} />

      {/* Cheerful Background Music (ducked under speech) */}
      <Html5Audio
        src={staticFile("pumpkin/music.mp3")}
        trimBefore={Math.round(60 * FPS)}
        volume={(f) => {
          const currentVoiceSec = DEMO_FROM + f / FPS;
          const isSpeaking = talkOf(currentVoiceSec, "BARNABY") > 0 || talkOf(currentVoiceSec, "PIP") > 0;
          return isSpeaking ? 0.05 : 0.13;
        }}
      />

      {/* Sneeze SFX Swoosh */}
      <Sequence from={Math.round((390.05 - DEMO_FROM) * FPS)} durationInFrames={Math.round(2.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/whoosh-soft.mp3")} volume={0.8} />
      </Sequence>
    </AbsoluteFill>
  );
};

// Watermarked composition wrapper
export const DemoPigsWithWatermark = withWatermark(DemoPigs);
