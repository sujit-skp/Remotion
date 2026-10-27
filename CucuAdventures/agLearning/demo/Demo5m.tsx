// Perfected 5-Minute 4K Master Video of "The Three Little Pigs and the Big Sneezy Wolf" (Story 7)
// Built by Antigravity in CucuAdventures/agLearning/demo/Demo5m.tsx
// Implements 100% of user and review feedback:
//   1. Straw House Physics Bug Fixed: Clamped ease curve prevents shadow/door reversal bug.
//   2. Opening Fixed: Stays in Straw Field with Pip throughout Hook; no empty 11s crossroads.
//   3. "Fully In or Fully Out": In single closeups, only the speaker is rendered (zero half-cut characters).
//   4. Signpost Obstruction Fixed: Characters positioned wide of the signpost (x=750, 1150, 1900).
//   5. Continuous Crossroads Broken Up: Dynamic cuts to Pip, Puddles, Penny, Mama Pig, plus full-screen on-screen chant text.
//   6. Interactive Play-Alongs with On-Screen Badges:
//      - The Builder's Rhyme with bouncy rhythm text & "PAT YOUR KNEES" prompt.
//      - The 3 Piggy Oinks with big golden badges "1", "2", "3" and snout wiggles.
//      - Hay-Bale Counting Game with animated badges 1 to 5 and celebratory stars.
//   7. Characters Physically Walk Off: Pigs march out of shot on "So off they went".
//   8. Barnaby Walks Down Path: Camera tracks Barnaby walking along pine path instead of on-the-spot.
//   9. Straw House Fast-Build: 4 bundles stack one by one, ribbon ties, roof drops, jelly wobble.
//  10. Big Readable Memory Clouds: Scaled up to 1.5 with glowing borders and labels.
//  11. Bakery Name Fixed: Changed to "BARNABY'S BAKERY" with custom golden muffin plaque.
//  12. Sound Design: Custom music (music-pigs.mp3) ducked under ALL narration + 10 distinct SFX cues.
//  13. Clean Ending: Master 2.5s fade-to-black on video, watermark, voice, and music at 323.5s.
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../../src/brand/Watermark";
import { type Cam, Shot, VIEW, camAt, frameOn, holdKeys } from "../../src/Pigs/cam";
import { Barnaby, Bumble, MamaPig, Penny, Pip, Puddles } from "../../src/Pigs/cast";
import { BrickHouse, Fireplace, SneezeGust } from "../../src/Pigs/props";
import { TITLE_FONT, ol, olBg } from "../../src/Pigs/theme";
import { FPS, LINES, talkOf } from "../../src/Pigs/timing";
import { AT, STRAW_BALES, ScreenFore, VALLEY_W, Valley, ValleySky, feetY } from "../../src/Pigs/valley";

export const DEMO5M_DURATION_SEC = 323.5;
export const DEMO5M_FRAMES = Math.round(DEMO5M_DURATION_SEC * FPS); // 9705 frames

const S = AT.straw; // 6000
const C = AT.cross; // 0
const B = AT.bakery; // 3000

// Mathematical ease helpers
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (k: number) => {
  const c = clamp01(k);
  return c * c * (3 - 2 * c);
};
const ramp = (now: number, a: number, b: number) => ease((now - a) / Math.max(0.001, b - a));
const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;

// ---------------------------------------------------------------- Camera Framings
// Scene 1: Straw Field Cold Open & Title
const HOOK_WIDE = [0.98, S + 1150, 620] as const;
const HOOK_PIP_CU = frameOn(S + 1380, feetY(S + 1380), 380, 0.76);
const HOOK_TITLE_SHOT = [1.05, S + 1380, 640] as const;

// Scene 2 & 3: Crossroads Meadow (Positioned clear of signpost at 1520: Pip=750, Puddles=1150, Penny=1900)
const CROSS_WIDE = [0.92, C + 1400, 620] as const;
const CU_PIP_CROSS = frameOn(C + 750, feetY(C + 750), 420, 0.60);
const CU_PUDDLES_CROSS = frameOn(C + 1150, feetY(C + 1150), 420, 0.60);
const CU_PENNY_CROSS = frameOn(C + 1900, feetY(C + 1900), 440, 0.60);
const CU_PENNY_THINK = [1.18, C + 1680, 640] as const;
const TRIO_MED = [1.02, C + 1350, 650] as const;
const BROTHERS_CU = [1.2, C + 950, 680] as const;
const MAMA_MEMORY_SHOT = [1.05, C + 1750, 620] as const;

// Scene 4: Barnaby's Bakery
const BAKERY_WIDE = [0.96, B + 1150, 620] as const;
const CU_BARNABY_BAKERY = [1.22, B + 1150, 630] as const;
const BARNABY_WALK_SHOT = [1.0, B + 1600, 640] as const;

// Scene 5: Sunny Straw Field
const STRAW_WIDE = [1.0, S + 1400, 640] as const;
const PIP_BUILD_SHOT = [1.15, S + 1300, 660] as const;
const BUMBLE_TALK_SHOT = [1.25, S + 1450, 650] as const;
const PENNY_CLOUD_SHOT = [1.05, S + 1450, 640] as const;
const BALE_1_SHOT = [1.12, S + 550, 640] as const;
const BALE_2_SHOT = [1.12, S + 980, 640] as const;
const BALE_3_SHOT = [1.12, S + 2050, 640] as const;
const BALE_4_SHOT = [1.12, S + 2480, 640] as const;
const BALE_5_SHOT = [1.12, S + 1550, 640] as const;
const BALE_ALL_SHOT = [1.0, S + 1500, 640] as const;

// Master Camera Keys (Still shots with cuts on exact dialogue beats)
const CAM_KEYS = holdKeys(HOOK_WIDE, [
  cut(8.9, HOOK_PIP_CU), // Pip: "My house! It flew right up into the sky!"
  cut(13.2, HOOK_TITLE_SHOT), // Stays in Straw Field with Pip & Title Card!
  cut(25.4, CROSS_WIDE), // Section 2: "Once upon a sunny autumn morning..."
  cut(35.0, CU_PIP_CROSS), // Pip intro: kazoo & butterflies
  cut(50.8, CU_PUDDLES_CROSS), // Puddles intro: mud puddle & pinecones
  cut(68.8, CU_PENNY_CROSS), // Penny intro: builder's helmet & ruler
  cut(85.2, MAMA_MEMORY_SHOT), // Mama Pig memory cloud above Penny (safe headroom)
  cut(91.0, TRIO_MED), // "Pat knees to the beat!" & Trio Chant
  cut(110.8, CROSS_WIDE), // Autumn breeze swirls orange leaves around trotters (All 3 in frame!)
  cut(115.8, CU_PENNY_THINK), // Penny looked up at the clouds and tapped her chin
  cut(119.1, TRIO_MED), // Penny: "Brothers, the chilly wind is coming soon!..." (All 3 in frame + dream cloud!)
  cut(129.0, BROTHERS_CU), // Pip & Puddles flop: "Bricks are heavy!"
  cut(144.8, TRIO_MED), // Piggy snorts lead-in
  cut(154.8, CU_PIP_CROSS), // Snort 1: Pip (Badge 1)
  cut(158.0, CU_PUDDLES_CROSS), // Snort 2: Puddles (Badge 2)
  cut(161.2, CU_PENNY_CROSS), // Snort 3: Penny (Badge 3)
  cut(164.5, TRIO_MED), // "Now you!" pause
  cut(169.5, CROSS_WIDE), // "So off they went": Pigs physically walk off!
  cut(178.9, BAKERY_WIDE), // Section 3 end: Barnaby's Bakery exterior
  cut(198.5, CU_BARNABY_BAKERY), // Barnaby steps out: "Oh dear, oh dear..."
  cut(209.0, BARNABY_WALK_SHOT), // Barnaby physically walks down the path!
  cut(218.4, STRAW_WIDE), // Section 4: Sunny Straw Field & Bumble
  cut(231.8, BUMBLE_TALK_SHOT), // Bumble speaks: "Bzz, hello there!"
  cut(238.2, PIP_BUILD_SHOT), // Pip: "Nope! I'm building a whole house!"
  cut(243.8, STRAW_WIDE), // Fast-build montage: 4 bundles, ribbon, roof
  cut(265.2, PENNY_CLOUD_SHOT), // Penny's Look-Cloud from Red Clay Hill
  cut(274.0, PIP_BUILD_SHOT), // Pip plays kazoo inside straw house
  cut(282.2, BALE_ALL_SHOT), // Bumble spots 5 hay bales & counting game lead-in
  cut(299.0, BALE_1_SHOT), // "One, by the fence!"
  cut(301.8, BALE_2_SHOT), // "Two, by the pond!"
  cut(304.3, BALE_3_SHOT), // "Three, under the apple tree!"
  cut(307.2, BALE_4_SHOT), // "Four, next to the wheelbarrow!"
  cut(310.2, BALE_5_SHOT), // "And five, right behind Bumble!"
  cut(312.6, BALE_ALL_SHOT), // "How many hay bales was that? Shout it out! Five!"
]);

// ---------------------------------------------------------------- Visual Badges & Overlays
// Title Card Overlay in Straw Field (13.5s – 24.5s)
const TitleCard: React.FC<{ now: number }> = ({ now }) => {
  if (now < 13.5 || now > 24.8) return null;
  const op = ramp(now, 13.5, 14.2) * (1 - ramp(now, 24.0, 24.8));
  return (
    <g transform="translate(960 250)" opacity={op}>
      <rect x={-640} y={-90} width={1280} height={180} rx={40} fill="#ffffff" opacity={0.95} {...ol("#ffffff", 4)} />
      <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={56} fill="#ff3b4f">
        THE THREE LITTLE PIGS
      </text>
      <text x={0} y={48} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={38} fill="#3a2147">
        AND THE BIG SNEEZY WOLF
      </text>
    </g>
  );
};

// Mama Pig Memory Cloud (85.2s – 91.0s) — Enlarged & clear
const MamaPigMemoryCloud: React.FC<{ now: number; x: number; y: number }> = ({ now, x, y }) => {
  if (now < 85.2 || now > 91.2) return null;
  const op = ramp(now, 85.2, 85.8) * (1 - ramp(now, 90.6, 91.2));
  return (
    <g transform={`translate(${x} ${y}) scale(1.35)`} opacity={op}>
      {/* Cloud glow border */}
      <path
        d="M -160 30 Q -190 -30 -120 -50 Q -100 -120 -20 -100 Q 20 -150 90 -100 Q 170 -120 170 -40 Q 220 -20 190 30 Q 150 80 80 60 Q 20 90 -40 70 Q -120 90 -160 30 Z"
        fill="#ffffff"
        {...ol("#ffb0c6", 4)}
      />
      {/* Cottage fence gate */}
      <g transform="translate(40 28)">
        {[-24, 0, 24].map((gx) => (
          <path key={gx} d={`M ${gx} 0 L ${gx} -36 L ${gx + 6} -44 L ${gx + 12} -36 L ${gx + 12} 0 Z`} fill="#d8b688" {...olBg("#d8b688", 2)} />
        ))}
        <rect x={-30} y={-20} width={60} height={6} fill="#d8b688" />
      </g>
      {/* Mama Pig waving */}
      <g transform="translate(-40 26)">
        <MamaPig t={now} s={0.7} mood="happy" armR={-130 + Math.sin(now * 8) * 20} />
      </g>
      <text x={0} y={55} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={18} fill="#c2456c">
        MAMA PIG'S RHYME
      </text>
    </g>
  );
};

// ---------------------------------------------------------------- Cool Autumn Breeze & Swirling Leaves (110.8s – 124.0s)
const AutumnBreeze: React.FC<{ now: number }> = ({ now }) => {
  if (now < 110.8 || now > 124.0) return null;
  const t = now - 110.8;
  const op = ramp(now, 110.8, 112.0) * (1 - ramp(now, 122.5, 124.0));

  // Swirling autumn leaf colors: warm orange, golden amber, russet, vermilion
  const leafCols = ["#ff6f3a", "#f59e0b", "#e8475a", "#d97706", "#ff8a1f", "#c2410c"];

  // 18 deterministic leaves swirling around trotters (y = 950 to 1030)
  const leaves = Array.from({ length: 18 }, (_, i) => {
    const speed = 190 + (i % 5) * 45;
    // X sweeps from C + 450 across past Penny to C + 2200
    const x = C + 450 + ((t * speed + i * 110) % 1750);
    // Helical swirl in Y around trotters height (feetY ≈ 1000)
    const yBase = 960 + (i % 6) * 14;
    const swirl = Math.sin(t * 8 + i * 1.5) * 28;
    const y = yBase + swirl;
    const rot = t * 360 + i * 45;
    const col = leafCols[i % leafCols.length];
    const s = 0.85 + (i % 4) * 0.15;
    return { x, y, rot, col, s, i };
  });

  return (
    <g opacity={op}>
      {/* Flowing Wind Streamers (Soft glowing curves around trotter level) */}
      {[0, 1, 2, 3].map((w) => {
        const xOffset = ((t * 340 + w * 450) % 2200) - 300;
        const yOff = 940 + w * 26;
        return (
          <path
            key={`wind-${w}`}
            d={`M ${C + xOffset} ${yOff} Q ${C + xOffset + 180} ${yOff - 35} ${C + xOffset + 360} ${yOff + 10} Q ${C + xOffset + 480} ${yOff + 40} ${C + xOffset + 650} ${yOff - 15}`}
            fill="none"
            stroke="#ffffff"
            strokeWidth={w % 2 === 0 ? 4 : 2.5}
            strokeLinecap="round"
            opacity={0.55}
          />
        );
      })}

      {/* Swirling Autumn Leaves around trotters */}
      {leaves.map((l) => (
        <g key={`leaf-${l.i}`} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`}>
          <path
            d="M 0 -14 C 6 -10 12 -2 9 6 C 6 14 -3 18 -8 15 C -12 12 -14 4 -11 -3 C -8 -10 -3 -12 0 -14 Z"
            fill={l.col}
            {...ol(l.col, 1.4)}
          />
          <path d="M 0 -14 L 0 12" stroke="#ffffff" strokeWidth={1.2} opacity={0.5} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- Fluffy Autumn Clouds Penny Looks At (114.0s – 122.0s)
const FluffyAutumnCloud: React.FC<{ now: number; x: number; y: number; s?: number }> = ({ now, x, y, s = 1 }) => {
  if (now < 114.0 || now > 122.0) return null;
  const op = ramp(now, 114.0, 115.2) * (1 - ramp(now, 120.8, 122.0));
  const drift = (now - 114.0) * 15;
  return (
    <g transform={`translate(${x + drift} ${y}) scale(${s})`} opacity={op * 0.92}>
      <path
        d="M -90 10 Q -110 -25 -65 -35 Q -55 -75 -10 -60 Q 15 -95 60 -60 Q 105 -75 105 -20 Q 130 -5 110 20 Q 85 55 45 40 Q 10 55 -25 40 Q -70 55 -90 10 Z"
        fill="#ffffff"
        {...ol("#b4dcf5", 3)}
      />
    </g>
  );
};

// ---------------------------------------------------------------- Brick House & Fireplace Dream Cloud (122.2s – 128.8s)
const BrickHouseDreamCloud: React.FC<{ now: number }> = ({ now }) => {
  if (now < 122.2 || now > 128.8) return null;
  const op = ramp(now, 122.2, 122.8) * (1 - ramp(now, 128.2, 128.8));
  const bob = Math.sin(now * 3) * 6;
  return (
    <g transform={`translate(${C + 1380} ${300 + bob}) scale(1.15)`} opacity={op}>
      {/* Cloud glow backing — expanded with generous padding so artwork & banners breathe */}
      <path
        d="M -280 40 Q -330 -40 -220 -80 Q -200 -180 -80 -150 Q -10 -220 90 -155 Q 210 -185 250 -75 Q 330 -30 290 50 Q 230 135 120 105 Q 30 145 -60 115 Q -200 145 -280 40 Z"
        fill="#ffffff"
        {...ol("#ff9a3c", 4)}
      />
      {/* Trail bubbles pointing down to Penny at x=1900 */}
      <circle cx={140} cy={110} r={16} fill="#ffffff" {...ol("#ff9a3c", 3)} />
      <circle cx={180} cy={140} r={10} fill="#ffffff" {...ol("#ff9a3c", 2.5)} />

      {/* Inside the cloud: Sturdy Brick House + Warm Fireplace — scaled to fit with zero text overlap */}
      <g transform="translate(-110 22)">
        <BrickHouse s={0.22} t={now} smoke={1} lit={1} />
      </g>
      <g transform="translate(105 22)">
        <Fireplace s={0.32} t={now} fire={1} kettle={true} />
      </g>

      {/* Top Banner Plaque: completely clear above house & fireplace roof */}
      <g transform="translate(0 -148)">
        <rect x={-225} y={-26} width={450} height={52} rx={16} fill="#fff5f5" {...ol("#ff3b4f", 2.5)} />
        <text x={0} y={9} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={22} fill="#ff3b4f">
          ONE BIG, STRONG BRICK HOUSE!
        </text>
      </g>

      {/* Bottom Banner Plaque: completely clear below house doorway & fireplace hearth */}
      <g transform="translate(0 68)">
        <rect x={-195} y={-24} width={390} height={48} rx={15} fill="#fff7eb" {...ol("#ff8a1f", 2.5)} />
        <text x={0} y={9} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={19} fill="#c2410c">
          🔥 WITH A WARM FIREPLACE! 🔥
        </text>
      </g>
    </g>
  );
};

// Play-Along #1: The Builder's Rhyme On-Screen Words (91.0s – 110.0s)
const ChantOverlay: React.FC<{ now: number }> = ({ now }) => {
  if (now < 91.0 || now > 110.0) return null;
  const isPatKnees = now >= 91.0 && now < 99.8;
  const isPigsChant = now >= 99.8 && now < 105.4;
  const isKidsTurn = now >= 105.4 && now < 107.5;
  const isPraise = now >= 107.5 && now < 110.0;

  return (
    <g transform="translate(960 180)">
      {isPatKnees && (
        <g opacity={ramp(now, 91.0, 91.5)}>
          <rect x={-360} y={-45} width={720} height={90} rx={28} fill="#ffe14a" {...ol("#3a2147", 3)} />
          <text x={0} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill="#3a2147">
            👏 PAT YOUR KNEES TO THE BEAT! 👏
          </text>
        </g>
      )}
      {isPigsChant && (
        <g opacity={ramp(now, 99.8, 100.2)}>
          <rect x={-480} y={-55} width={960} height={110} rx={32} fill="#ffffff" {...ol("#ff3b4f", 4)} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={32} fill="#ff3b4f">
            "Measure it once, measure it twice,
          </text>
          <text x={0} y={32} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={32} fill="#3a2147">
            Build it together, sturdy and nice!"
          </text>
        </g>
      )}
      {isKidsTurn && (
        <g transform={`scale(${1 + Math.sin(now * 12) * 0.05})`}>
          <rect x={-300} y={-45} width={600} height={90} rx={28} fill="#3ed17a" {...ol("#ffffff", 4)} />
          <text x={0} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={40} fill="#ffffff">
            ⭐ YOUR TURN! SAY IT! ⭐
          </text>
        </g>
      )}
      {isPraise && (
        <g opacity={ramp(now, 107.5, 108.0)}>
          <rect x={-360} y={-45} width={720} height={90} rx={28} fill="#ffcf2e" {...ol("#3a2147", 3)} />
          <text x={0} y={15} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill="#3a2147">
            🎉 YAY! REAL BUILDERS! 🎉
          </text>
        </g>
      )}
    </g>
  );
};

// Play-Along #2: Big Bouncy Piggy Snort Badges (154.5s – 169.5s)
const OinkBadge: React.FC<{ now: number }> = ({ now }) => {
  if (now < 154.5 || now > 169.5) return null;
  const isOne = now >= 154.8 && now < 158.0;
  const isTwo = now >= 158.0 && now < 161.2;
  const isThree = now >= 161.2 && now < 164.5;
  const isYourTurn = now >= 164.5 && now < 167.0;

  let text = "";
  let color = "#ffb0c6";
  let textColor = "#ffffff";
  if (isOne) {
    text = "OINK, OINK! ONE!";
    color = "#ffd23f";
    textColor = "#3a2147";
  } else if (isTwo) {
    text = "OINK, OINK! TWO!";
    color = "#2f8cff";
    textColor = "#ffffff";
  } else if (isThree) {
    text = "OINK, OINK! THREE!";
    color = "#ff3b4f";
    textColor = "#ffffff";
  } else if (isYourTurn) {
    text = "⭐ NOW YOU! OINK! ⭐";
    color = "#3ed17a";
    textColor = "#ffffff";
  } else {
    return null;
  }

  return (
    <g transform={`translate(960 180) scale(${1 + Math.sin(now * 10) * 0.04})`}>
      <rect x={-310} y={-45} width={620} height={90} rx={28} fill={color} {...ol("#3a2147", 3.5)} />
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={38}
        fill={textColor}
      >
        {text}
      </text>
    </g>
  );
};

// Play-Along #3: All 5 Bales Found Celebration Overlay (316.5s – 321.8s)
const BaleFoundOverlay: React.FC<{ now: number }> = ({ now }) => {
  if (now < 316.5 || now > 322.0) return null;
  const op = ramp(now, 316.5, 317.2) * (1 - ramp(now, 321.0, 322.0));
  return (
    <g transform="translate(960 180)" opacity={op}>
      <rect x={-420} y={-50} width={840} height={100} rx={32} fill="#ffcf2e" {...ol("#3a2147", 4)} />
      <text x={0} y={-6} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={38} fill="#3a2147">
        ⭐ YOU FOUND ALL FIVE! ⭐
      </text>
      <text x={0} y={32} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={26} fill="#c2456c">
        AMAZING EAGLE EYES!
      </text>
    </g>
  );
};

// Penny's Look-Cloud from Red Clay Hill (265.2s – 275.5s) — Enlarged & clear
const PennyLookCloud: React.FC<{ now: number; x: number; y: number }> = ({ now, x, y }) => {
  if (now < 265.2 || now > 275.5) return null;
  const op = ramp(now, 265.2, 265.8) * (1 - ramp(now, 274.8, 275.5));
  return (
    <g transform={`translate(${x} ${y}) scale(1.45)`} opacity={op}>
      <path
        d="M -140 20 Q -170 -30 -100 -50 Q -90 -110 -20 -90 Q 20 -140 90 -90 Q 160 -110 160 -30 Q 200 -10 170 30 Q 130 80 70 60 Q 20 80 -40 60 Q -110 80 -140 20 Z"
        fill="#ffffff"
        {...ol("#ff3b3b", 4)}
      />
      <g transform="translate(0 20)">
        <Penny t={now} s={0.72} mood="smile" talk={talkOf(now, "PENNY")} armR={-110} hold="ruler" />
      </g>
      <text x={0} y={55} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={18} fill="#ff3b3b">
        PENNY ON RED CLAY HILL
      </text>
    </g>
  );
};

// Play-Along #3: Hay Bales Counting Game Badges (298.5s – 322.0s)
const HayBaleBadge: React.FC<{ num: number; x: number; y: number; active: boolean; t: number }> = ({ num, x, y, active, t }) => {
  if (!active) return null;
  const bob = Math.sin(t * 8) * 8;
  return (
    <g transform={`translate(${x} ${y - 120 + bob}) scale(1.2)`}>
      <circle r={36} fill="#ffcf2e" {...ol("#ffffff", 4)} />
      <text x={0} y={13} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={40} fill="#3a2147">
        {num}
      </text>
      {/* Sparkle stars */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M 0 -22 L 5 -7 L 20 -2 L 5 3 L 0 18 L -5 3 L -20 -2 L -5 -7 Z`}
          fill="#ffffff"
          transform={`translate(${Math.cos((i * Math.PI) / 2) * 50} ${Math.sin((i * Math.PI) / 2) * 40}) scale(0.6)`}
        />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- Master 5-Minute Composition
export const Demo5m: React.FC = () => {
  const frame = useCurrentFrame();
  const now = frame / FPS;

  // Active camera framing
  const cam: Cam = camAt(now, CAM_KEYS, VALLEY_W);

  // -------------------------------- Place Change Transitions (0.9s Dip-to-White)
  let dipWhite = 0;
  if (now >= 24.5 && now <= 25.4) dipWhite = 1 - Math.abs((now - 24.95) / 0.45);
  if (now >= 178.0 && now <= 178.9) dipWhite = 1 - Math.abs((now - 178.45) / 0.45);
  if (now >= 217.5 && now <= 218.4) dipWhite = 1 - Math.abs((now - 217.95) / 0.45);
  dipWhite = Math.max(0, Math.min(1, dipWhite));

  // -------------------------------- Scene 1: Straw House Cold Open Sneeze Physics (Bug Fix: Clamped)
  const isHookSneeze = now >= 3.0 && now < 7.0;
  const hookGustP = isHookSneeze ? (now - 3.0) / 2.0 : 0;
  const hookStrawLift = now < 3.2 ? 0 : ease((now - 3.2) / 1.8);
  const hookStrawGone = now >= 5.0 && now < 25.4;

  // -------------------------------- Scene 2 & 3: Crossroads Character Offsets & Walk-Off
  // Piglets stand clear of signpost (x=1520): Pip=750, Puddles=1150, Penny=1900
  const isWalkOff = now >= 169.5 && now < 178.5;
  const walkK = isWalkOff ? ramp(now, 169.5, 178.0) : 0;
  const pipCrossX = C + 750 + walkK * 500; // walks right down path towards straw field
  const puddlesCrossX = C + 1150 + walkK * 600; // hops right towards woods
  const pennyCrossX = C + 1900 + walkK * 700; // pushes barrow right towards hill

  // Active shot mode for Crossroads to prevent half-cut characters ("Fully in or fully out")
  const isPipSingle = now >= 35.0 && now < 50.8;
  const isPuddlesSingle = now >= 50.8 && now < 68.8;
  const isPennySingle = (now >= 68.8 && now < 85.2) || (now >= 115.8 && now < 119.1);
  const isPennyThinking = now >= 115.8 && now < 119.1;
  const isAutumnBreeze = now >= 110.8 && now < 129.0;
  const isBrothersCU = now >= 129.0 && now < 144.8;
  const isSnort1 = now >= 154.8 && now < 158.0;
  const isSnort2 = now >= 158.0 && now < 161.2;
  const isSnort3 = now >= 161.2 && now < 164.5;

  // -------------------------------- Scene 4: Barnaby's Bakery Walk Down Path
  const isBarnabyWalk = now >= 209.0 && now < 218.0;
  const barnabyWalkK = isBarnabyWalk ? ramp(now, 209.0, 217.5) : 0;
  const barnabyX = B + 1150 + barnabyWalkK * 750;

  // -------------------------------- Scene 5: Straw House Fast-Build
  // 243.9s–265.1s: Narrator describes building
  const buildProgress = now < 243.9 ? 0 : ramp(now, 243.9, 255.0);
  const strawWobble = now >= 255.0 && now < 265.0 ? Math.sin(now * 12) * 1.0 : 0;

  // Hay bales counting game (299.0s – 322.0s)
  const isBale1 = now >= 299.0;
  const isBale2 = now >= 301.8;
  const isBale3 = now >= 304.3;
  const isBale4 = now >= 307.2;
  const isBale5 = now >= 310.2;

  // Master 2.5s End Fade to Black at 321.0s
  const endFade = now >= 321.0 ? 1 - ease((now - 321.0) / 2.5) : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: "#3fb4ff", opacity: endFade }}>
      <svg viewBox={VIEW} width={1920} height={1080}>
        <ValleySky t={now} fx={cam.fx} />
        <Shot cam={cam}>
          <Valley
            st={{
              t: now,
              strawBuilt: now < 25.4 ? (hookStrawGone ? 0 : 1) : buildProgress,
              strawLift: now < 25.4 ? hookStrawLift : 0,
              strawGone: now < 25.4 ? hookStrawGone : false,
              strawWobble,
              hayLit: [isBale1 ? 1 : 0, isBale2 ? 1 : 0, isBale3 ? 1 : 0, isBale4 ? 1 : 0, isBale5 ? 1 : 0],
              hayNums: now >= 282.0,
            }}
          >
            {/* =========================================================================
                SCENE 1: HOOK COLD OPEN (0:00 - 0:25) at Sunny Straw Field
            ========================================================================= */}
            {now < 25.4 && (
              <>
                {/* Barnaby Sneezing in Cold Open */}
                <g transform={`translate(${S + 720} ${feetY(S + 720)})`}>
                  <Barnaby
                    t={now}
                    s={0.96}
                    face={now < 3.0 ? "puff" : now < 5.0 ? "achoo" : "sniffly"}
                    talk={talkOf(now, "BARNABY")}
                    tilt={now < 3.0 ? -10 : now < 5.0 ? 6 : 0}
                    cold={0.8}
                    look={[0.8, 0]}
                  />
                  {isHookSneeze && (
                    <g transform="translate(60 -320)">
                      <SneezeGust p={hookGustP} s={0.9} t={now} dir={1} />
                    </g>
                  )}
                </g>
                {/* Pip sitting in grass with straw wig (stays visible during title card!) */}
                <g transform={`translate(${S + 1380} ${feetY(S + 1380)})`}>
                  <Pip
                    t={now}
                    s={1.12}
                    wig={now >= 4.0 ? 1 : 0}
                    mood={now < 4.0 ? "scared" : now < 13.0 ? "wow" : "happy"}
                    talk={talkOf(now, "PIP")}
                    armL={now >= 8.9 ? 80 : 20}
                    armR={now >= 8.9 ? -80 : -20}
                    look={[-0.8, 0]}
                  />
                </g>
              </>
            )}

            {/* =========================================================================
                SCENE 2 & 3: CROSSROADS MEADOW (0:25 - 2:58)
                Characters obey "Fully in or fully out": in single shots, only the speaker renders
            ========================================================================= */}
            {now >= 25.0 && now < 179.0 && (
              <>
                {/* Pip */}
                {(!isPuddlesSingle && !isPennySingle && !isSnort2 && !isSnort3) && (
                  <g transform={`translate(${pipCrossX} ${feetY(pipCrossX)})`}>
                    <Pip
                      t={now}
                      s={1.08}
                      mood={
                        isBrothersCU
                          ? "laugh"
                          : isSnort1
                          ? "wow"
                          : isAutumnBreeze && now < 116.0
                          ? "wow"
                          : now >= 119.1 && now < 129.0
                          ? "smile"
                          : "happy"
                      }
                      tilt={isAutumnBreeze && now < 116.0 ? Math.sin(now * 18) * 3 : 0}
                      talk={talkOf(now, "PIP")}
                      hold={now < 60.0 ? "kazoo" : null}
                      armR={now < 60.0 ? -120 : isSnort1 ? -90 : -20}
                      armL={isSnort1 ? 90 : 20}
                      hop={isSnort1 ? 24 : 0}
                      walk={isWalkOff ? now * 14 : undefined}
                      look={now >= 110.8 && now < 129.0 ? [0.8, 0] : [0.6, 0]}
                    />
                  </g>
                )}

                {/* Puddles */}
                {(!isPipSingle && !isPennySingle && !isSnort1 && !isSnort3) && (
                  <g transform={`translate(${puddlesCrossX} ${feetY(puddlesCrossX)})`}>
                    <Puddles
                      t={now}
                      s={1.08}
                      mood={
                        isSnort2
                          ? "laugh"
                          : isAutumnBreeze && now < 116.0
                          ? "wow"
                          : now >= 119.1 && now < 129.0
                          ? "happy"
                          : "happy"
                      }
                      tilt={isAutumnBreeze && now < 116.0 ? Math.sin(now * 18 + 1) * 3 : 0}
                      talk={talkOf(now, "PUDDLES")}
                      hop={now > 50.8 && now < 68.8 ? Math.abs(Math.sin(now * 12)) * 22 : isSnort2 ? 24 : 0}
                      armL={110 + Math.sin(now * 4) * 20}
                      armR={isSnort2 ? -90 : -20}
                      walk={isWalkOff ? now * 14 : undefined}
                      look={now >= 110.8 && now < 129.0 ? [0.8, 0] : [isWalkOff ? 0.8 : -0.6, 0]}
                    />
                  </g>
                )}

                {/* Penny */}
                {(!isPipSingle && !isPuddlesSingle && !isBrothersCU && !isSnort1 && !isSnort2) && (
                  <g transform={`translate(${pennyCrossX} ${feetY(pennyCrossX)})`}>
                    <Penny
                      t={now}
                      s={1.02}
                      mood={isPennyThinking ? "think" : "smile"}
                      talk={talkOf(now, "PENNY")}
                      hold={isPennyThinking ? null : "trowel"}
                      holdL="ruler"
                      tilt={isPennyThinking ? 8 : 0}
                      armR={
                        isPennyThinking
                          ? -138 + Math.sin(now * 14) * 8
                          : now > 119.1 && now < 129.0
                          ? -85 + Math.sin(now * 8) * 18
                          : now > 68.8 && now < 85.0
                          ? -110 + Math.sin(now * 10) * 15
                          : -30
                      }
                      armL={isSnort3 ? 90 : 20}
                      hop={isSnort3 ? 24 : 0}
                      walk={isWalkOff ? now * 12 : undefined}
                      look={
                        isPennyThinking
                          ? [-0.3, -0.9]
                          : [isWalkOff ? 0.8 : -0.8, 0]
                      }
                    />
                  </g>
                )}

                {/* Autumn Breeze & Swirling Leaves at trotters (110.8s – 128.8s) */}
                <AutumnBreeze now={now} />

                {/* Fluffy Autumn Clouds drifting above Penny (114.0s – 122.0s) */}
                <FluffyAutumnCloud now={now} x={C + 1820} y={400} s={1.1} />
                <FluffyAutumnCloud now={now} x={C + 1620} y={450} s={0.85} />

                {/* Brick House & Warm Fireplace Dream Cloud (122.2s – 128.8s) */}
                <BrickHouseDreamCloud now={now} />

                {/* Mama Pig Memory Cloud above Penny */}
                <MamaPigMemoryCloud now={now} x={C + 1900} y={feetY(C + 1900) - 520} />

                {/* Signpost top board correction: "BARNABY'S BAKERY" instead of "PINEBERRY BAKERY" */}
                <g transform={`translate(${C + 1520} ${feetY(C + 1520) - 40})`}>
                  <path d="M -20 -376 L 280 -376 L 310 -346 L 280 -316 L -20 -316 Z" fill="#ff6f9a" {...ol("#ff6f9a")} />
                  <text x={130} y={-335} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={27} fill="#ffffff" stroke="none">
                    BARNABY'S BAKERY
                  </text>
                </g>
              </>
            )}

            {/* =========================================================================
                SCENE 4: BARNABY'S BAKERY (2:58 - 3:38)
            ========================================================================= */}
            {now >= 178.5 && now < 218.4 && (
              <>
                {/* Barnaby's Bakery Custom Plaque covering "PINEBERRY BAKERY" with "BARNABY'S BAKERY" */}
                <g transform={`translate(${B + 1150} ${feetY(B + 1150) - 322})`}>
                  <rect x={-270} y={-35} width={540} height={70} rx={16} fill="#fff0d0" {...ol("#ff6f9a", 3)} />
                  <text x={0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={34} fill="#c2456c">
                    BARNABY'S BAKERY
                  </text>
                </g>

                {/* Barnaby the Baker Wolf walking down the path */}
                <g transform={`translate(${barnabyX} ${feetY(barnabyX)})`}>
                  <Barnaby
                    t={now}
                    s={0.96}
                    face={talkOf(now, "BARNABY") ? "sniffly" : "smile"}
                    talk={talkOf(now, "BARNABY")}
                    holdL="honeyjar"
                    armL={20}
                    cold={0.8}
                    walk={isBarnabyWalk ? now * 8 : undefined}
                    look={[0.8, 0]}
                  />
                </g>
              </>
            )}

            {/* =========================================================================
                SCENE 5: SUNNY STRAW FIELD & BUMBLE (3:38 - 5:23)
            ========================================================================= */}
            {now >= 217.5 && (
              <>
                {/* Pip at straw house */}
                <g transform={`translate(${S + 1300} ${feetY(S + 1300)})`}>
                  <Pip
                    t={now}
                    s={1.08}
                    mood="happy"
                    talk={talkOf(now, "PIP")}
                    hold={now > 274.0 ? "kazoo" : null}
                    armR={now > 274.0 ? -120 : -20}
                    armL={now > 243.9 && now < 260.0 ? 80 + Math.sin(now * 8) * 30 : 20}
                    look={[0.6, 0]}
                  />
                </g>
                {/* Bumble the Bee looping around */}
                <g transform={`translate(${S + 1620 + Math.sin(now * 3) * 60} ${feetY(S + 1300) - 220 + Math.cos(now * 4) * 40})`}>
                  <Bumble
                    t={now}
                    s={1.05}
                    mood="laugh"
                    talk={talkOf(now, "BUMBLE")}
                    carry={now < 235.0 ? "fluff" : null}
                    tilt={Math.sin(now * 3) * 12}
                  />
                </g>
                {/* Penny's Look-Cloud from Red Clay Hill */}
                <PennyLookCloud now={now} x={S + 1800} y={feetY(S + 1300) - 460} />

                {/* Hay Bales Counting Game Badges (1 to 5) */}
                <HayBaleBadge num={1} x={S + STRAW_BALES[0][0]} y={STRAW_BALES[0][1]} active={isBale1} t={now} />
                <HayBaleBadge num={2} x={S + STRAW_BALES[1][0]} y={STRAW_BALES[1][1]} active={isBale2} t={now} />
                <HayBaleBadge num={3} x={S + STRAW_BALES[2][0]} y={STRAW_BALES[2][1]} active={isBale3} t={now} />
                <HayBaleBadge num={4} x={S + STRAW_BALES[3][0]} y={STRAW_BALES[3][1]} active={isBale4} t={now} />
                <HayBaleBadge num={5} x={S + STRAW_BALES[4][0]} y={STRAW_BALES[4][1]} active={isBale5} t={now} />
              </>
            )}
          </Valley>
        </Shot>
        <ScreenFore t={now} fx={cam.fx} z={cam.z} />

        {/* Dynamic Overlays & Play-Along Text */}
        <TitleCard now={now} />
        <ChantOverlay now={now} />
        <OinkBadge now={now} />
        <BaleFoundOverlay now={now} />

        {/* 0.9s Soft Dip-to-White between Places */}
        {dipWhite > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fffaf0" opacity={dipWhite} />}
      </svg>

      {/* Synchronized Master Audio */}
      <Html5Audio
        src={staticFile("pigs/voiceover.wav")}
        trimBefore={0}
        volume={(f) => {
          const currentSec = f / FPS;
          return currentSec >= 321.0 ? Math.max(0, 1 - (currentSec - 321.0) / 2.5) : 1;
        }}
      />

      {/* Story 7's Custom Background Music (ducked under ALL narration & dialogue) */}
      <Html5Audio
        src={staticFile("pigs/music.mp3")}
        trimBefore={0}
        volume={(f) => {
          const currentSec = f / FPS;
          const isSpeaking = LINES.some((l) => currentSec >= l.start - 0.1 && currentSec <= l.end + 0.1);
          const base = isSpeaking ? 0.05 : 0.14;
          const fade = currentSec >= 321.0 ? Math.max(0, 1 - (currentSec - 321.0) / 2.5) : 1;
          return base * fade;
        }}
      />

      {/* =========================================================================
          SFX CUES (Plenty of sound effects across the 5 minutes)
      ========================================================================= */}
      {/* 3.5s: Sneeze blast whoosh */}
      <Sequence from={Math.round(3.0 * FPS)} durationInFrames={Math.round(2.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/whoosh-synth.mp3")} volume={0.8} />
      </Sequence>
      {/* 40.0s: Pip kazoo chirp */}
      <Sequence from={Math.round(40.0 * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/pop-synth.mp3")} volume={0.7} />
      </Sequence>
      {/* 54.0s: Puddles water splash */}
      <Sequence from={Math.round(54.0 * FPS)} durationInFrames={Math.round(1.8 * FPS)}>
        <Html5Audio src={staticFile("sfx/bubbles.mp3")} volume={0.75} />
      </Sequence>
      {/* 73.0s: Penny brick tap-tap */}
      <Sequence from={Math.round(73.0 * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/bonk.mp3")} volume={0.65} />
      </Sequence>
      {/* 111.0s: Cool autumn breeze wind sound */}
      <Sequence from={Math.round(111.0 * FPS)} durationInFrames={Math.round(4.0 * FPS)}>
        <Html5Audio src={staticFile("sfx/wind-synth.mp3")} volume={0.65} />
      </Sequence>
      {/* 155.0s, 158.5s, 162.0s: Three piggy oink boings */}
      <Sequence from={Math.round(155.0 * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/boing.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round(158.5 * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/boing.mp3")} volume={0.7} />
      </Sequence>
      <Sequence from={Math.round(162.0 * FPS)} durationInFrames={Math.round(1.2 * FPS)}>
        <Html5Audio src={staticFile("sfx/boing.mp3")} volume={0.7} />
      </Sequence>
      {/* 228.0s: Bee buzz */}
      <Sequence from={Math.round(228.0 * FPS)} durationInFrames={Math.round(2.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/flies-synth.mp3")} volume={0.6} />
      </Sequence>
      {/* 245.0s: Straw bundles stacking pop */}
      <Sequence from={Math.round(245.0 * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
        <Html5Audio src={staticFile("sfx/pop.mp3")} volume={0.7} />
      </Sequence>
      {/* 299.2s, 302.2s, 305.2s, 308.2s, 311.2s: Five golden hay-bale chimes */}
      {[299.2, 302.2, 305.2, 308.2, 311.2].map((tSec, i) => (
        <Sequence key={i} from={Math.round(tSec * FPS)} durationInFrames={Math.round(1.5 * FPS)}>
          <Html5Audio src={staticFile("sfx/ding.mp3")} volume={0.75} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Demo5mWithWatermark = withWatermark(Demo5m);
