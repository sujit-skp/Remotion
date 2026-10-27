// Master Composition for Part 2 (320.0s – 635.0s / 5m 15s)
// "The Three Little Pigs and the Big Sneezy Wolf"
// Sections 4 (end), 5 (The First Sneeze), 6 (Puddles' Jam House), 7 (The Second Sneeze)

import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { VIEW, Shot, camAt, Cam } from "../../src/Pigs/cam";
import { Barnaby, Bumble, Penny, Pip, Puddles, Scooter } from "../../src/Pigs/cast";
import { SneezeGust } from "../../src/Pigs/props";
import { withWatermark } from "../../src/brand/Watermark";
import { AT, WOODS_SPOT, Valley, ValleySky, ScreenFore, feetY, VALLEY_W } from "../../src/Pigs/valley";
import { PART2_CAM_KEYS } from "./camera";
import { FeatherGameOverlay, AchooBadge, ScooterRideBadge, PennyRhymeOverlay } from "./overlays";
import { FPS, PART2_START, PART2_LINES, talkOf } from "./timing";

const S = AT.straw;
const Wd = AT.woods;

const ease = (k: number) => k * k * (3 - 2 * k);
const ramp = (now: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (now - a) / (b - a))));

export const Part2: React.FC = () => {
  const frame = useCurrentFrame();
  const now = PART2_START + frame / FPS;

  // Active camera framing
  const cam: Cam = camAt(now, PART2_CAM_KEYS, VALLEY_W);

  // -------------------------------- Place Change Transition: Straw Field -> Twig Woods (0.9s Dip-to-White)
  let dipWhite = 0;
  if (now >= 427.5 && now <= 428.4) {
    dipWhite = 1 - Math.abs((now - 427.95) / 0.45);
  }
  dipWhite = Math.max(0, Math.min(1, dipWhite));

  // -------------------------------- Scene 5: Straw House & First Giant Sneeze (320.0s – 428.0s)
  const isStrawScene = now < 428.0;

  // Barnaby approach to straw door
  const barnabyApproachK = now >= 332.2 && now < 343.6 ? ramp(now, 332.2, 343.0) : now >= 343.6 ? 1 : 0;
  const barnabyStrawX = S + 600 + barnabyApproachK * 480; // starts at S+600, arrives outside door at S+1080 (cleanly right of pond/haybale)

  // Fluff floating to Barnaby's nose
  const isFluffFloating = now >= 370.0 && now < 376.0;
  const fluffK = isFluffFloating ? ramp(now, 370.0, 375.5) : 0;
  const fluffX = S + 1460 - fluffK * 380;
  const fluffY = feetY(S + 1300) - 220 + Math.sin(now * 5) * 30 + fluffK * 60;

  // Sneeze 1 physics
  const isSneeze1 = now >= 389.0 && now < 393.5;
  const sneeze1GustP = isSneeze1 ? (now - 389.0) / 2.0 : 0;
  const strawHouseLift = now < 390.8 ? 0 : ease(Math.min(1, (now - 390.8) / 2.2));
  const strawHouseGone = now >= 393.5;

  // Pip running down path away from Barnaby
  const isPipRunAway = now >= 413.2 && now < 427.5;
  const pipRunK = isPipRunAway ? ramp(now, 413.2, 424.0) : 0;
  const pipStrawX = S + 1400 + pipRunK * 1600;

  // -------------------------------- Scene 6 & 7: Whispering Twig Woods & Second Giant Sneeze (428.0s – 635.0s)
  const isWoodsScene = now >= 427.5;

  // Pip tumbling in
  const isPipTumble = now >= 469.0 && now < 475.0;
  const pipTumbleK = isPipTumble ? ramp(now, 469.0, 474.0) : now >= 475.0 ? 1 : 0;
  const pipWoodsX = Wd + 700 + pipTumbleK * 1140; // starts cleanly at Wd + 700, arrives beside Puddles at Wd + 1840!

  // Barnaby approach to twig door
  const barnabyWoodsApproachK = now >= 523.5 && now < 535.0 ? ramp(now, 523.5, 534.5) : now >= 535.0 ? 1 : 0;
  const barnabyWoodsX = Wd + 400 + barnabyWoodsApproachK * 650; // arrives outside door at Wd + 1050!

  // Feathers on door
  const feathersCount = now < 520.0 ? 0 : 3;

  // Sneeze 2 physics
  const isSneeze2 = now >= 593.5 && now < 598.0;
  const sneeze2GustP = isSneeze2 ? (now - 593.5) / 2.2 : 0;
  const stickHousePop = now < 595.0 ? 0 : ramp(now, 595.0, 600.0);
  const woodPileAppear = now < 599.0 ? 0 : ramp(now, 599.0, 603.0);

  // Scooter surf-riding a stick
  const isScooterSurfing = now >= 595.5 && now < 614.0;
  const scooterSurfK = isScooterSurfing ? ramp(now, 595.5, 604.0) : 0;
  const scooterX = now >= 523.5 && !isScooterSurfing ? Wd + 1350 : Wd + WOODS_SPOT.scooter + scooterSurfK * 370;
  const scooterY = feetY(Wd + WOODS_SPOT.scooter) - Math.sin(scooterSurfK * Math.PI) * 120;

  // Pip and Puddles run off straight up Red Clay Hill
  const isPigsRunToHill = now >= 622.5;
  const pigsRunHillK = isPigsRunToHill ? ramp(now, 622.5, 634.0) : 0;
  const brothersRunX = pigsRunHillK * 1400;

  // Character visibility rules ("Fully in or fully out" - 0 sliced characters at screen edges)
  const showScooter = !(now >= 456.1 && now < 469.4);
  const showPuddles =
    !(now >= 442.6 && now < 456.1) &&
    !(now >= 523.5 && now < 570.9) &&
    !(now >= 575.5 && now < 595.0) &&
    !(now >= 614.0 && now < 620.5);
  const showPipWoods =
    now >= 469.0 &&
    !(now >= 523.5 && now < 570.9) &&
    !(now >= 575.5 && now < 595.0) &&
    !(now >= 614.0 && now < 620.5);

  // Master 2.5s End Fade to Black at 632.5s
  const endFade = now >= 632.5 ? 1 - ease((now - 632.5) / 2.5) : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#3fb4ff", opacity: endFade }}>
      <svg viewBox={VIEW} width={1920} height={1080}>
        <ValleySky t={now} fx={cam.fx} />
        <Shot cam={cam}>
          <Valley
            st={{
              t: now,
              strawBuilt: isStrawScene ? (strawHouseGone ? 0 : 1) : 0,
              strawLift: isStrawScene ? strawHouseLift : 0,
              strawGone: isStrawScene ? strawHouseGone : true,
              stickBuilt: isWoodsScene ? 1 : 0,
              stickPop: isWoodsScene ? stickHousePop : 0,
              woodPile: isWoodsScene ? woodPileAppear : 0,
              feathers: feathersCount,
            }}
          >
            {/* =========================================================================
                SCENE 5: SUNNY STRAW FIELD (320.0s – 428.0s)
            ========================================================================= */}
            {isStrawScene && (
              <>
                {/* Bumble the Bee */}
                <g transform={`translate(${S + 1460 + Math.sin(now * 3) * 40} ${feetY(S + 1300) - 220 + Math.cos(now * 4) * 35})`}>
                  <Bumble
                    t={now}
                    s={1.05}
                    mood={now < 390.0 ? "happy" : "scared"}
                    talk={talkOf(now, "BUMBLE")}
                    carry={isFluffFloating ? null : "fluff"}
                    tilt={Math.sin(now * 3) * 10}
                  />
                </g>

                {/* Floating Dandelion Fluff toward Barnaby's nose */}
                {isFluffFloating && (
                  <g transform={`translate(${fluffX} ${fluffY}) scale(0.95)`}>
                    <circle r={14} fill="#ffffff" opacity={0.9} />
                    <line x1={0} y1={0} x2={0} y2={24} stroke="#c4a06a" strokeWidth={2} />
                  </g>
                )}

                {/* Barnaby the Wolf */}
                {now >= 332.0 && (
                  <g transform={`translate(${barnabyStrawX} ${feetY(barnabyStrawX)})`}>
                    <Barnaby
                      t={now}
                      s={0.96}
                      face={
                        now < 375.4
                          ? talkOf(now, "BARNABY")
                            ? "sniffly"
                            : "smile"
                          : now < 389.0
                          ? "puff"
                          : now < 393.5
                          ? "achoo"
                          : "sniffly"
                      }
                      talk={talkOf(now, "BARNABY")}
                      holdL="teacup"
                      armL={20}
                      armR={now >= 405.0 && now < 413.0 ? -90 : -20}
                      hold={now >= 405.0 && now < 413.0 ? "hanky" : null}
                      cold={0.8}
                      walk={now >= 332.2 && now < 343.0 ? now * 8 : undefined}
                      look={[0.8, 0]}
                    />
                    {isSneeze1 && (
                      <g transform="translate(60 -320)">
                        <SneezeGust p={sneeze1GustP} s={1.1} t={now} dir={1} />
                      </g>
                    )}
                  </g>
                )}

                {/* Pip at Straw House */}
                <g transform={`translate(${pipStrawX} ${feetY(pipStrawX)})`}>
                  <Pip
                    t={now}
                    s={1.08}
                    wig={now >= 393.0 ? 1 : 0}
                    mood={
                      now < 363.0
                        ? "happy"
                        : now < 393.0
                        ? "scared"
                        : now < 413.0
                        ? "wow"
                        : "scared"
                    }
                    talk={talkOf(now, "PIP")}
                    hold={now < 332.0 ? "kazoo" : null}
                    armR={now < 332.0 ? -120 : isPipRunAway ? -40 - Math.sin(now * 16) * 30 : -20}
                    armL={isPipRunAway ? 40 + Math.sin(now * 16) * 30 : 20}
                    walk={isPipRunAway ? now * 16 : undefined}
                    hop={isPipRunAway ? Math.abs(Math.sin(now * 16)) * 16 : 0}
                    look={isPipRunAway ? [0.9, 0] : [-0.8, 0]}
                  />
                </g>
              </>
            )}

            {/* =========================================================================
                SCENE 6 & 7: WHISPERING TWIG WOODS (428.0s – 635.0s)
            ========================================================================= */}
            {isWoodsScene && (
              <>
                {/* Scooter the Squirrel */}
                {showScooter && (
                  <g transform={`translate(${scooterX} ${scooterY})`}>
                    <Scooter
                      t={now}
                      s={1.15}
                      talk={talkOf(now, "SCOOTER")}
                      mood={isScooterSurfing ? "laugh" : "happy"}
                      look={now < 469.0 ? [0.8, 0] : [-0.8, 0]}
                      hold={now < 460.0 ? "bucket" : null}
                      armR={isScooterSurfing ? -110 : -20}
                      armL={isScooterSurfing ? 110 : 20}
                      tilt={isScooterSurfing ? Math.sin(now * 12) * 15 : 0}
                    />
                  </g>
                )}

                {/* Barnaby approaching Whispering Twig Woods */}
                {now >= 523.5 && now < 622.0 && !(now >= 570.9 && now < 575.5) && (
                  <g transform={`translate(${barnabyWoodsX} ${feetY(barnabyWoodsX)})`}>
                    <Barnaby
                      t={now}
                      s={0.96}
                      face={
                        now < 575.5
                          ? talkOf(now, "BARNABY")
                            ? "sniffly"
                            : "smile"
                          : now < 593.5
                          ? "puff"
                          : now < 598.0
                          ? "achoo"
                          : "sniffly"
                      }
                      talk={talkOf(now, "BARNABY")}
                      holdL="teacup"
                      armL={20}
                      cold={0.8}
                      walk={now >= 523.5 && now < 534.5 ? now * 8 : undefined}
                      look={[0.8, 0]}
                    />
                    {isSneeze2 && (
                      <g transform="translate(60 -320)">
                        <SneezeGust p={sneeze2GustP} s={1.25} t={now} dir={1} gold={true} />
                      </g>
                    )}
                  </g>
                )}

                {/* Pip in Whispering Twig Woods */}
                {showPipWoods && (
                  <g transform={`translate(${pipWoodsX + brothersRunX} ${feetY(pipWoodsX + brothersRunX)})`}>
                    <Pip
                      t={now}
                      s={1.08}
                      wig={now < 595.0 ? 1 : 0}
                      jam={now >= 600.0 ? 1 : 0}
                      mood={
                        now < 475.0
                          ? "scared"
                          : now < 593.0
                          ? "scared"
                          : now < 605.0
                          ? "wow"
                          : "happy"
                      }
                      talk={talkOf(now, "PIP")}
                      walk={isPigsRunToHill ? now * 16 : isPipTumble ? now * 12 : undefined}
                      hop={isPigsRunToHill ? Math.abs(Math.sin(now * 16)) * 16 : 0}
                      look={isPigsRunToHill ? [0.9, 0] : [-0.8, 0]}
                      armL={isPigsRunToHill ? 40 + Math.sin(now * 16) * 30 : 20}
                      armR={isPigsRunToHill ? -40 - Math.sin(now * 16) * 30 : -20}
                    />
                  </g>
                )}

                {/* Puddles in Whispering Twig Woods */}
                {showPuddles && (
                  <g transform={`translate(${Wd + WOODS_SPOT.puddles + brothersRunX} ${feetY(Wd + WOODS_SPOT.puddles + brothersRunX)})`}>
                    <Puddles
                      t={now}
                      s={1.08}
                      jam={now >= 600.0 ? 1 : 0}
                      mood={now < 570.0 ? "happy" : now < 598.0 ? "scared" : "happy"}
                      talk={talkOf(now, "PUDDLES")}
                      walk={isPigsRunToHill ? now * 16 : undefined}
                      hop={isPigsRunToHill ? Math.abs(Math.sin(now * 16)) * 16 : 0}
                      armL={now < 469.0 ? 110 + Math.sin(now * 4) * 20 : isPigsRunToHill ? 40 + Math.sin(now * 16) * 30 : 20}
                      armR={isPigsRunToHill ? -40 - Math.sin(now * 16) * 30 : -20}
                      look={isPigsRunToHill ? [0.9, 0] : [-0.8, 0]}
                    />
                  </g>
                )}

                {/* Penny on Red Clay Hill (500.0s – 520.0s) */}
                {now >= 500.0 && now <= 520.0 && (
                  <g transform={`translate(${AT.hill + 1650} ${feetY(AT.hill + 1650)})`}>
                    <Penny
                      t={now}
                      s={1.08}
                      mood="smile"
                      talk={talkOf(now, "PENNY")}
                      hold="trowel"
                      holdL="brick"
                      look={[-0.6, 0]}
                    />
                  </g>
                )}
              </>
            )}
          </Valley>
        </Shot>
        <ScreenFore t={now} fx={cam.fx} z={cam.z} />

        {/* Dynamic Overlays & Interactive Play-Alongs */}
        <AchooBadge now={now} tSneeze={390.8} />
        <AchooBadge now={now} tSneeze={595.0} />
        <FeatherGameOverlay now={now} />
        <PennyRhymeOverlay now={now} />
        <ScooterRideBadge now={now} />

        {/* 0.9s Soft Dip-to-White between Places */}
        {dipWhite > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fffaf0" opacity={dipWhite} />}
      </svg>

      {/* Synchronized Master Audio: Voiceover */}
      <Html5Audio
        src={staticFile("pigs/voiceover.wav")}
        trimBefore={Math.round(PART2_START * FPS)}
        volume={(f) => {
          const currentSec = PART2_START + f / FPS;
          return currentSec >= 632.5 ? Math.max(0, 1 - (currentSec - 632.5) / 2.5) : 1;
        }}
      />

      {/* Synchronized Master Audio: Story 7 Background Music */}
      <Html5Audio
        src={staticFile("pigs/music.mp3")}
        trimBefore={Math.round(PART2_START * FPS)}
        volume={(f) => {
          const currentSec = PART2_START + f / FPS;
          const isSpeaking = PART2_LINES.some((l) => currentSec >= l.start - 0.1 && currentSec <= l.end + 0.1);
          const base = isSpeaking ? 0.05 : 0.14;
          const fade = currentSec >= 632.5 ? Math.max(0, 1 - (currentSec - 632.5) / 2.5) : 1;
          return base * fade;
        }}
      />

      {/* =========================================================================
          SFX CUES FOR PART 2
      ========================================================================= */}
      {/* Barnaby Walk 1: 332.2s – 343.3s ("bomp, bomp, bomp") */}
      <Sequence from={Math.round((332.2 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((334.9 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((337.6 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((340.3 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>

      {/* 343.8s: Barnaby squishy door tap */}
      <Sequence from={Math.round((343.8 - PART2_START) * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/bubbles.mp3")} volume={0.65} />
      </Sequence>

      {/* 390.8s: First giant sneeze whoosh blast */}
      <Sequence from={Math.round((390.8 - PART2_START) * FPS)} durationInFrames={Math.round(3.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/whoosh-synth.mp3")} volume={0.85} />
      </Sequence>

      {/* Pip Trotter Run 1: 413.2s – 424.0s ("tippy tappy, tippy tappy") */}
      <Sequence from={Math.round((413.2 - PART2_START) * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round((417.2 - PART2_START) * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round((421.2 - PART2_START) * FPS)} durationInFrames={Math.round(3.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.7} />
      </Sequence>

      {/* 456.5s: Purple berry jam splat */}
      <Sequence from={Math.round((456.5 - PART2_START) * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/bonk.mp3")} volume={0.6} />
      </Sequence>

      {/* Pip Skid, Tumble & Plop: 469.0s – 474.0s */}
      <Sequence from={Math.round((469.2 - PART2_START) * FPS)} durationInFrames={Math.round(1.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/whoosh-soft.mp3")} volume={0.6} />
      </Sequence>
      <Sequence from={Math.round((470.2 - PART2_START) * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/boing.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round((471.5 - PART2_START) * FPS)} durationInFrames={Math.round(1.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/bonk.mp3")} volume={0.65} />
      </Sequence>

      {/* Barnaby Walk 2: 523.5s – 534.5s (forest path approach) */}
      <Sequence from={Math.round((523.5 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((526.2 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((528.9 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>
      <Sequence from={Math.round((531.6 - PART2_START) * FPS)} durationInFrames={Math.round(2.7 * FPS)}>
        <Html5Audio src={staticFile("sfx/footsteps.mp3")} volume={0.65} />
      </Sequence>

      {/* 541.2s, 543.8s, 546.2s: Three feather chime chimes */}
      <Sequence from={Math.round((541.2 - PART2_START) * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/ding.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round((543.8 - PART2_START) * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/ding.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round((546.2 - PART2_START) * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/ding.mp3")} volume={0.75} />
      </Sequence>

      {/* 557.0s: Barnaby knock knock on crooked twig door */}
      <Sequence from={Math.round((557.0 - PART2_START) * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/bonk.mp3")} volume={0.65} />
      </Sequence>

      {/* 595.0s: Second giant sneeze blast & stick pop */}
      <Sequence from={Math.round((595.0 - PART2_START) * FPS)} durationInFrames={Math.round(3.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/whoosh-synth.mp3")} volume={0.9} />
      </Sequence>
      <Sequence from={Math.round((596.2 - PART2_START) * FPS)} durationInFrames={Math.round(2.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/pop.mp3")} volume={0.8} />
      </Sequence>

      {/* Piglets Zoom Run Up Hill: 622.5s – 634.0s ("zoom, zoom, zoom") */}
      <Sequence from={Math.round((622.5 - PART2_START) * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round((626.5 - PART2_START) * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.75} />
      </Sequence>
      <Sequence from={Math.round((630.5 - PART2_START) * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/tap-run.mp3")} volume={0.75} />
      </Sequence>
    </AbsoluteFill>
  );
};

export const Part2WithWatermark = withWatermark(Part2);
