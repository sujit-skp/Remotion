# 🌲 Seam Tree Transitions, 5-Place World Architecture & Contrast Rules
### Lessons from User Feedback Round 1 on Story 7 (Three Little Pigs)
*Documented by Antigravity in `CucuAdventures/agLearning/`*

---

## 🎯 1. The Core Problems Flagged by the User

During Look Sheet v1 review, the user provided three critical architectural critiques:

1. **"Check the background colour, the characters are not visible"**
   - *Root cause:* The original background had wide swathes of pinks, oranges, and lavender that visually competed with pink piglets and lavender-grey Barnaby.
2. **"The setup looks like a long beach"**
   - *Root cause:* A single continuous 7680-px horizontal strip felt monotonous and flat like an endless beach strip.
3. **"Change place every 2–3 minutes, not every few seconds, and not too slow"**
   - *Root cause:* Transitions were either too frantic or camera movements were creeping slowly across flat terrain.

---

## 🎨 2. The Contrast Pass Standard (`theme.ts`)

To ensure characters always pop out from vector backgrounds:

### A. Background Color Hierarchy (`BG`)
- **Far Layers:** Must be pushed back into cool, hazy distances using soft blues and mints (`BG.farA = "#b4dcf5"`, `BG.farB = "#a8e6d4"`).
- **Near Ground:** Fresh, vibrant grass green (`BG.grass = "#6fcf5a"`).
- **Haze Function:** Push background elements back with `hazed()`:
  ```ts
  export const hazed = (col: string, k = 0.45) => blend(col, BG.haze, k);
  ```
- **Interior Walls:** Interior cottage walls changed from warm peach to **soft sky blue (`#d4edff`)** so pink pig characters stand out with extreme clarity.

### B. Dual-Tier Outline System (`ol` vs `olBg`)
- **Characters:** Crisp 3px stroke with a deep self-colored ink tone:
  ```ts
  export const ol = (fill: string, w = 3) => {
    const n = parseInt(fill.slice(1), 16);
    const lo = Math.min(n >> 16, (n >> 8) & 255, n & 255);
    return {
      stroke: lo > 215 ? "#b39c88" : deeper(fill, 0.6),
      strokeWidth: w,
      strokeLinejoin: "round" as const,
      strokeLinecap: "round" as const,
    };
  };
  ```
- **Backgrounds:** Softer 2px stroke using a lighter stroke blend:
  ```ts
  export const olBg = (fill: string, w = 2) => ({
    stroke: deeper(fill, 0.84),
    strokeWidth: w,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
  });
  ```

---

## 🏞️ 3. The 5-Place World Architecture (`valley.tsx`)

Instead of one unbroken flat strip, Berry-Blossom Valley is divided into **five distinct, character-rich biomes**:

```
[ Crossroads Meadow ] ──(Seam Tree 1 / Dip)──▶ [ Barnaby's Bakery ] ──(Seam Tree 2 / Dip)──▶ [ Sunny Straw Field ]
                                                                                                      │
┌─────────────────────────────────────────────────────────────────────────────────────────────────────┘
│
└──(Seam Tree 3 / Dip)──▶ [ Whispering Twig Woods ] ──(Seam Tree 4 / Dip)──▶ [ Red Clay Hill Plateau ]
```

1. **Crossroads Meadow:** Open grassy plain with signposts and the distant silhouette of Red Clay Hill.
2. **Barnaby's Bakery:** Forest edge with tall pines, distant blue mountains, and the bakery labeled with "BARNABY'S BAKERY".
3. **Sunny Straw Field:** Golden haystacks, duck pond, apple tree, and distant red barn.
4. **Whispering Twig Woods:** Deep inside an autumn wood with sunbeams, tangled branches, and tree canopy framing the top of the screen.
5. **Red Clay Hill:** Rising hill slope (`y=1880` to `y=1500`), red clay cliff face, and the plateau with the brick house.

---

## 🌳 4. Biome Transition Mechanisms (Dip-to-White & Seam Trees)

To achieve clean, natural transitions between biomes:

### A. 0.9s Soft Dip-to-White (Place Changes)
When the story moves between distinct story locations:
- A warm white veil (`#fffaf0`) ramps in over 0.45s and fades out over 0.45s.
- This gives viewers an instinctive sense of travel without disorienting jumps or long empty camera pans.

### B. Seam Tree Transitions (Continuous Walks)
When a character physically travels between adjacent biomes on foot:
1. A **massive foreground tree (the Seam Tree)** is anchored directly on the boundary between Place A and Place B.
2. As a character walks or runs toward the next biome, the camera tracks with them.
3. The character runs **behind the wide trunk of the Seam Tree**.
4. While the camera passes the trunk (taking ~0.8 to 1.2 seconds), the background layers seamlessly switch from Place A to Place B.
5. The character emerges on the other side inside the new biome!

### Code Implementation (`Sample.tsx`):
```ts
const PIP0 = AT.straw + STRAW_SPOT.house + 220; // Pip's straw house
const PIP1 = AT.woods + 20;                     // Behind the seam tree trunk

// Camera blends from base staging to follow-cam tracking Pip
const base = camAt(now, KEYS, VALLEY_W);
const follow = camAt(now, [[0, 1.35, pipX(now) + 200, 640]], VALLEY_W);
const w = ramp(now, 413.0, 413.8) * (1 - ramp(now, 419.6, 420.3));
const cam = {
  z: base.z + (follow.z - base.z) * w,
  fx: base.fx + (follow.fx - base.fx) * w,
  fy: base.fy + (follow.fy - base.fy) * w,
};
```

---

## ⏱️ 5. Pacing Standard & Location Schedule

- **Rule:** Change place every **2 to 3.5 minutes**. Never hop every 10 seconds, and never let the camera creep along at a slow crawl.
- **Look-Clouds for Distant Dialogue:** When Penny calls across the valley from Red Clay Hill (Sections 4 & 6), **do not pan the camera 4000px across the map**. Instead, render a compact **look-cloud / speech vignette** of Penny on her hill in the corner of the frame while keeping the camera focused on the action in the Straw Field!

### Master Location Schedule (Three Little Pigs):
- `0:00–0:25` (25s): Straw Field cold open, then magic rewind.
- `0:25–2:50` (2m 25s): Crossroads Meadow (trio introduction & chant).
- `2:50–3:38` (48s): Barnaby's Bakery (Barnaby's entrance).
- `3:38–7:08` (3m 30s): Sunny Straw Field (Pip's house & first sneeze).
- `7:08–10:35` (3m 27s): Whispering Twig Woods (Puddles' house & second sneeze).
- `10:35–14:05` (3m 30s): Red Clay Hill (Penny's brick house & biggest sneeze).
- `14:05–16:21` (2m 16s): Inside the Brick Cottage (tea, bedtime, and sign-off).

---

## 🗣️ 6. Automated Character Lip-Sync (`talkOf`)

Lip-sync mouth shapes are driven automatically in real-time from `voiceover.json` word timestamps:

```ts
// src/Pigs/timing.ts
export const talkOf = (now: number, who: string): number => {
  for (const l of LINES) {
    if (now < l.start || now > l.end) continue;
    if (!(GROUPS[l.speaker] ?? [l.speaker]).includes(who)) continue;
    for (const w of l.words) {
      if (now >= w.s && now <= w.e) {
        // Natural oscillating mouth animation during each word
        return 0.35 + 0.55 * Math.abs(Math.sin((now - w.s) * 17));
      }
    }
  }
  return 0; // Closed mouth when silent
};
```

---

## 🎞️ 7. The Motion Sample Step

Before building all parts, Claude renders a **40-second 720p motion sample**:
```bash
npx remotion render src/pigs.ts PG-Sample "Stories/<story>/media/videos/sample-straw-to-woods-720p.mp4" --scale=0.6667
```
This tests:
1. True motion speed (not too slow, not too fast).
2. Character visibility against backgrounds in motion.
3. Seam tree wipe smoothness.
4. Voice lip-sync accuracy.
