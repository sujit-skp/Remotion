# ⚡ Cucu Adventures — Story Production Cheatsheet & Command Reference

This is a concise, operational command reference for Antigravity when initiating and building new stories in `CucuAdventures`.

---

## 📂 Story Directory Hierarchy Standard

When starting Story `<N> <Title>`, create this structure:
```
Stories/<N> <Title>/
├── media/
│   ├── audio/
│   │   ├── voiceover.wav       # Generated master dialogue track
│   │   └── music.mp3           # Generated background music
│   ├── images/
│   │   ├── preview/            # Look sheets (cast-sheet, poses, sets)
│   │   ├── thumbnails/         # 8K UHD PNG thumbnails
│   │   └── pinterest/          # 1000×1500 moral pins (pin1..3.png)
│   └── videos/
│       ├── parts/              # Rendered 4K story parts
│       ├── shorts/             # Rendered 4K Shorts
│       └── <Title>-4K.mp4      # Master concatted 4K film
├── vo-cache/                   # Cached line WAVs from tools/cast.mjs
├── cast.json                   # Voice, rate, pitch, and style map
├── review.md                   # 10-point retention score
├── Story Script.txt            # Final formatted dialogue script
├── <Story>.md                  # Raw unedited blueprint
├── voiceover.json              # Frame-exact word & line timings
├── voiceover.srt               # Subtitles
└── Package.md                  # Publishing metadata & SEO keywords
```

And corresponding Remotion code:
```
src/<StoryCode>/
├── theme.ts                    # Colors, gradients, and font constants
├── cast.tsx                    # Character SVG components & poses
├── props.tsx                   # Houses, props, FX
├── world.tsx                   # Wide world sets & SPOT coordinates
├── sets.tsx                    # Camera framings & look sheet stills
├── castSheet.tsx               # Preview compositions
├── timing.ts                   # Generated line/word timing constants
├── Film.tsx                    # Master film sequence & transitions
├── Shorts.tsx                  # 9:16 Shorts
├── Thumbnails.tsx              # 8K Thumbnails
├── Pins.tsx                    # Pinterest pins
└── Root.tsx                    # Story root composition registry
```

---

## 🛠️ Step-by-Step Command Playbook

### Step 1: Voiceover Generation
```powershell
# From CucuAdventures/
node ../tools/cast.mjs "Stories/<N> <Title>/Story Script.txt"
```
*Checks:*
- `cast.json` must have `"rate": 0` on all voices.
- `cast.json` must have `"styleMap": { "sad": "friendly" }`.
- Script must contain zero letter-stretched or capitalized sound words (`achoo`, not `ACHOO`).

### Step 2: Background Music Synthesis
```powershell
# Calculate target seconds from voiceover.json duration + 10s padding
python ../tools/kidsmusic.py --seconds <DURATION> --out "Stories/<N> <Title>/media/audio/music.mp3"
```

### Step 3: Render Look Sheets (Approval Gate)
```powershell
# Character card overview
npx remotion still src/<Story>/castSheet.tsx <Code>-Cast "Stories/<N> <Title>/media/images/preview/cast-sheet.png" --frame=15

# Lead character poses
npx remotion still src/<Story>/castSheet.tsx <Code>-Poses "Stories/<N> <Title>/media/images/preview/poses.png" --frame=15

# Props and houses
npx remotion still src/<Story>/castSheet.tsx <Code>-Props "Stories/<N> <Title>/media/images/preview/props.png" --frame=15

# Wide sets & camera shots
npx remotion still src/<Story>/castSheet.tsx <Code>-Set1 "Stories/<N> <Title>/media/images/preview/set-01-wide.png" --frame=15
npx remotion still src/<Story>/castSheet.tsx <Code>-Set2 "Stories/<N> <Title>/media/images/preview/set-02-scene.png" --frame=15
```
**STOP HERE AND REQUEST USER CONFIRMATION!**

### Step 4: Stills Check Validation
```powershell
# TypeScript & ESLint check
npx tsc --noEmit
npx eslint src

# Dense stills inspection (key dialogue cuts & interaction moments)
node ld-stills.mjs "Stories/<N> <Title>/stills-check" 0.3 4 18 42 58 76 88 102 156 172 188 209 245 300 318 --entry src/<storyEntry>.ts --comp <Story>-Part1
```
*Mandatory Visual Inspection Checks:*
- **Film Editing Standard:** Inside a biome, camera framings are STILL and CUT on dialogue beats. Zero continuous sliding camera moves during speech.
- **Fully In or Fully Out:** In solo/medium close-up shots, non-speaking characters must NEVER be sliced in half at screen borders.
- **Prop & Signpost Clearance:** Characters must never stand directly behind or under signposts. Keep characters ≥ 350px away from signpost poles so boards are never clipped or overlapping heads.
- **Bakery Signage:** Must read "BARNABY'S BAKERY" (never "Pineberry Bakery"), centered with zero text cutoffs in all shots.
- **Interactive Badges:** Signature chants, piggy snort badges 1-2-3, and counting game badges 1-5 must have generous headroom above character hats.
- **Dynamic Motion:** When characters travel ("So off they went", "Down the path he went"), world `x` coordinates physically animate with camera tracking.
- **Safe Margins:** All characters, props, and labels ≥ 60px inside 1920×1080.
- **Eyes:** Completely unobstructed (hat brims above eyes, clear glasses).

### Step 5: Render in 4K GPU Parts
```powershell
# Render all parts with GPU acceleration
node ../tools/render-parts.mjs <CompId> "Stories/<N> <Title>/media/videos/<Title>-4K.mp4" --4k --gpu --vo "Stories/<N> <Title>/voiceover.json"

# Re-render only modified parts if needed
node ../tools/render-parts.mjs <CompId> "Stories/<N> <Title>/media/videos/<Title>-4K.mp4" --4k --gpu --vo "Stories/<N> <Title>/voiceover.json" --only 2,4
```

### Step 6: Dynamic Caption Slotting for Shorts
```powershell
# Calculate optimal caption placement avoiding character occlusions
node ../tools/caption-slots.mjs src/<storyEntry>.ts <ShortId> "Stories/<N> <Title>/media/audio/caption-slots.json" '{"n":0}'
```

### Step 7: Render 8K Thumbnails & Pinterest Pins
```powershell
# 8K UHD Thumbnails (7680×4320)
npx remotion still src/<storyEntry>.ts <Story>-Thumb1 "Stories/<N> <Title>/media/images/thumbnails/thumb1-8k.png" --scale=4 --frame=15

# Pinterest Pins (1000×1500)
npx remotion still src/<storyEntry>.ts <Story>-Pin1 "Stories/<N> <Title>/media/images/pinterest/pin1.png" --frame=15
```

---

## 🎨 Vector Styling Quick Template (`theme.ts`)

```ts
import { blend } from "./theme";

// Self-colored outline helper
export const ol = (fill: string, width = 2.4) => ({
  stroke: blend(fill, "#000000", 0.28),
  strokeWidth: width,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
});

// Blink calculation (t in seconds)
export const blink = (t: number) => {
  const p = (t * 0.4) % 1;
  return p < 0.05 ? 1 - p / 0.05 : 0;
};
```
