// Motion sample for the user (2026-10-26, v3): the end of the straw-field stretch flowing into Whispering Twig Woods.
// Editing (user): still shots with CUTS between them inside a place (wide → the speaker's own shot → back to wide);
// a change of place → a 0.9 s zoom-through: push in on the old place, dip to soft white, the new one settles out of it.
// Voice seconds 405–445 of the voiceover. Render: npx remotion render src/pigs.ts PG-Sample <out.mp4> --scale=0.6667
import React from "react";
import { AbsoluteFill, Html5Audio, staticFile, useCurrentFrame } from "remotion";
import { type Cam, Shot, VIEW, camAt, frameOn, holdKeys } from "./cam";
import { Barnaby, Pip, Puddles, Scooter } from "./cast";
import { FPS, lineAt, talkOf, wordAt } from "./timing";
import { AT, ScreenFore, VALLEY_W, Valley, ValleySky, WOODS_SPOT, feetY } from "./valley";

export const SAMPLE_FROM = 405;
export const SAMPLE_TO = 445;
const ease = (k: number) => k * k * (3 - 2 * k);
const ramp = (now: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (now - a) / (b - a))));

const S = AT.straw;
const Wd = AT.woods;
// where everyone stands (feet x)
const BX = S + 720; // Barnaby
const PIP_A = S + 1810; // Pip after the sneeze
const PIP_B = S + 2250; // Pip stops here to shout
const PIP_C = S + 2950; // …then dashes off down the path (out of the shot)
const SX = Wd + WOODS_SPOT.scooter;
const UX = Wd + WOODS_SPOT.puddles;

// Shots (user, 2026-10-26 v4: film editing, not camera moves). Inside a place each SHOT is a still camera; a character who
// talks (or does what the narrator describes) gets their own shot by a CUT, the narrator cuts back to the wide shot.
// Only a change of place is a zoom-in → dissolve → zoom-out.
const WIDE_STRAW = [1.02, S + 1475, 560] as const; // Barnaby + Pip
const CU_BARNABY = frameOn(BX, feetY(BX), 560, 0.8);
const PIP_RUN = [1.35, S + 1955, 680] as const; // the stretch of path Pip runs along (Barnaby out of shot)
const CU_PIP = frameOn(PIP_B, feetY(PIP_B), 420);
const WOODS_WIDE = [1.15, Wd + 1650, 600] as const;
const MED_PUDDLES = frameOn(UX, feetY(UX), 420, 0.62);
const MED_SCOOTER = frameOn(SX + 60, feetY(SX), 400, 0.62);

// Place change = a short ZOOM-THROUGH (v5; the user found the long dive into the empty path "pathetic"): the straw-field wide
// pushes in straight to its centre (no sideways slide) and dips to a soft white; the woods wide comes out of the white,
// settling from a slight zoom to normal. 0.9 s, never two scenes on screen at once.
const T0 = 426.9;
const T1 = 427.8;
const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;
const KEYS_A = holdKeys(WIDE_STRAW, [
  cut(wordAt(45, "Excuse") - 0.05, CU_BARNABY), // BARNABY: "…Excuse me! Wait, little piglet!"
  cut(lineAt(46) - 0.08, PIP_RUN), // narrator: "But Pip was already running away…"
  cut(lineAt(47) - 0.08, CU_PIP), // PIP: "Wait for me, Puddles!"
  cut(lineAt(48) - 0.08, WIDE_STRAW), // narrator: "One house down, two to go…" (Pip dashes off)
]);
const KEYS_B = holdKeys(WOODS_WIDE, [
  cut(wordAt(49, "Puddles") - 0.05, MED_PUDDLES), // "…Puddles was finishing a house of brown sticks"
  cut(wordAt(49, "Helping") - 0.05, WOODS_WIDE), // "Helping him was his chatty forest neighbour,"
  cut(wordAt(49, "Scooter") - 0.05, MED_SCOOTER), // "Scooter the Squirrel…" and his own line after it
]);
const camA = (t: number): Cam => camAt(t, KEYS_A, VALLEY_W);
const camB = (t: number): Cam => camAt(t, KEYS_B, VALLEY_W);
const zoomed = (c: Cam, f: number): Cam => ({ ...c, z: c.z * f });

const pipX = (now: number) => {
  if (now < 413.6) return PIP_A;
  if (now < 418.3) return PIP_A + (PIP_B - PIP_A) * ease((now - 413.6) / 4.7);
  if (now < 420.6) return PIP_B;
  return PIP_B + (PIP_C - PIP_B) * Math.min(1, (now - 420.6) / 1.6);
};
const pipRunning = (now: number) => (now > 413.6 && now < 418.3) || (now > 420.6 && now < 422.2);

const World: React.FC<{ now: number; cam: Cam }> = ({ now, cam }) => {
  const px = pipX(now);
  const run = pipRunning(now);
  return (
    <g>
      <ValleySky t={now} fx={cam.fx} />
      <Shot cam={cam}>
        <Valley st={{ t: now, strawLift: 1, strawGone: true, stickBuilt: 1 }}>
          <g transform={`translate(${BX} ${feetY(BX)})`}>
            <Barnaby t={now} s={1.0} face={talkOf(now, "BARNABY") ? "sniffly" : "smile"} talk={talkOf(now, "BARNABY")} holdL="hanky" armL={now < 409 ? -40 : 20} armR={now > 413 && now < 418 ? -150 + Math.sin(now * 9) * 20 : -12} look={[0.8, 0]} />
          </g>
          {px < S + 2900 && (
            <g transform={`translate(${px} ${feetY(px)})`}>
              <Pip t={now} s={1.15} wig={1} mood={run ? "scared" : "wow"} talk={talkOf(now, "PIP")} walk={run ? now * 16 : undefined} hop={run ? Math.abs(Math.sin(now * 16)) * 16 : 0} armL={run ? 40 + Math.sin(now * 16) * 30 : 120} armR={run ? -40 - Math.sin(now * 16) * 30 : -30} look={run ? [0.9, 0] : [-0.8, 0]} />
            </g>
          )}
          <g transform={`translate(${SX} ${feetY(SX)})`}>
            <Scooter t={now} s={1.2} talk={talkOf(now, "SCOOTER")} mood="happy" look={[0.8, 0]} armR={now > 437 ? -40 + Math.sin(now * 5) * 25 : -10} />
          </g>
          <g transform={`translate(${UX} ${feetY(UX)})`}>
            <Puddles t={now} s={1.12} mood="happy" talk={talkOf(now, "PUDDLES")} armL={110 + Math.sin(now * 3) * 30} look={[-0.8, 0]} />
          </g>
        </Valley>
      </Shot>
      <ScreenFore t={now} fx={cam.fx} z={cam.z} />
    </g>
  );
};

export const Sample: React.FC = () => {
  const now = SAMPLE_FROM + useCurrentFrame() / FPS;
  const k = ramp(now, T0, T1); // 0 → 1 across the place change
  return (
    <AbsoluteFill>
      <svg viewBox={VIEW} width={1920} height={1080}>
        {/* never two scenes at once (a dissolve ghosts the characters): first half the old place zooms in and fades to a soft
            white, second half the new place zooms out of it */}
        {k < 0.5 ? <World now={now} cam={zoomed(camA(now), 1 + 0.5 * k)} /> : <World now={now} cam={zoomed(camB(now), 1.25 - 0.5 * (k - 0.5))} />}
        {k > 0 && k < 1 && <rect x={0} y={0} width={1920} height={1080} fill="#fffaf0" opacity={1 - Math.abs(k - 0.5) * 2} />}
      </svg>
      <Html5Audio src={staticFile("pigs/voiceover.wav")} trimBefore={Math.round(SAMPLE_FROM * FPS)} />
    </AbsoluteFill>
  );
};
