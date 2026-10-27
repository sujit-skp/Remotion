# 🎥 Camera Choreography, Film Editing Standard & Biome Sets Architecture
### Story 7+ Standard: The Cuts-and-Shots Cinematic System in Remotion
*Refined from user directives and Claude's live production in `src/Pigs/`.*

---

## 🌍 1. Chained Biome Panorama Architecture

Instead of isolated, disjointed scenes or an uncontrolled sliding strip, Cucu Adventures builds an expansive **15,400-pixel chained biome panorama** (`PLACES = [CROSS, BAKERY, STRAW, WOODS, HILL]`), stitched together at natural transition points with Seam Trees.

### Berry-Blossom Valley (15,400 × 2160)
The 5 adventure biomes are laid out horizontally:

| Place Offset | Biome | Description |
|:---:|---|---|
| `x = 0` | **Crossroads Meadow** (`w = 3000`) | Where the 3 piglets meet, chant Mama Pig's rhyme, and part ways. Signpost at `x = 1520`. |
| `x = 3000` | **Barnaby's Bakery** (`w = 3000`) | Forest edge where Barnaby lived, bakery building at `x = 1150` with custom golden plaque. |
| `x = 6000` | **Sunny Straw Field** (`w = 3200`) | Pip's straw house (`x = 1300`), pond (`x = 760`), apple tree (`x = 1960`), 5 hay bales. |
| `x = 9200` | **Whispering Twig Woods** (`w = 3000`) | Puddles' berry-jam stick house (`x = 1600`) with Scooter the squirrel (`x = 1180`). |
| `x = 12200` | **Red Clay Hill** (`w = 3200`) | Penny's sturdy brick house on the plateau (`x = 1750`). |

---

## 🎬 2. The Cuts-and-Shots Film Editing Standard

> [!CAUTION]
> **Why Continuous Camera Sliding Was Rejected:**  
> Slow, continuous camera pans during dialogue cause viewer fatigue, leave characters lingering at only ~20% of frame height, and result in non-speaking characters being awkwardly sliced in half at screen edges.

### The Modern Camera Rule
Inside any single place/biome:
1. **Camera framings are STILL and CUT on dialogue beats** (`cut(t, framing)` via `holdKeys`).
2. **Shot Progression:**
   - **Establishing Wide Shot:** E.g., `CROSS_WIDE` (`z = 0.92`), `STRAW_WIDE` (`z = 1.0`). Introduces characters and environment.
   - **Medium / Close-Up on Active Speaker:** E.g., `CU_PIP_CROSS`, `CU_PENNY_CROSS`, `CU_BARNABY_BAKERY`. Frame with `frameOn(x, feetY, height, fill = 0.60)` so the speaker fills ~60% of frame height with generous sky headroom.
   - **Two-Shots / Reaction Shots:** E.g., `BROTHERS_CU` (`z = 1.2`) for Pip and Puddles flopping together.
3. **Camera Movement is Reserved for Physical Travel:**
   The camera moves ONLY when a character is physically travelling across the world path (e.g. Barnaby walking down the path, or piglets walking off screen).

### The "Fully In or Fully Out" Rule
- When cutting to a solo close-up or medium shot of a speaking character, other characters must **NEVER be cut in half** at the screen edge.
- If a character cannot be cleanly framed in full, either:
  - Reposition them completely outside the camera's field of view.
  - Suppress their rendering conditionally (`!isPipSingle && !isPennySingle`).

### Signpost & Prop Clearance Rule
- Characters must **never stand directly behind or under signposts or props** where boards, arrows, or roofs overlap their heads or get clipped off-screen.
- Keep characters at least 350px away from signposts and major props.

---

## 🚪 3. Place-to-Place Transitions

When moving between distinct biomes or locations:
1. **0.9s Soft Dip-to-White:** A gentle flash of warm white (`#fffaf0`) that eases up over 0.45s and fades down over 0.45s, smoothly resetting the viewer's eye between places.
2. **Seam Tree Wipes:** Big canopy trees with wide trunks masking the join between adjacent biomes (`w = 160–220px`). As the camera or characters cross the trunk, the background changes completely.
3. **Day-to-Night Palette Shifts:** Re-render the same physical world geometry with altered color uniforms (`day` → `breezy` → `evening` → `night` → `morning`).

---

## 🖼️ 4. The Dense Stills Quality Verification System

Claude executes this command pattern to build the master overview for user approval:

```bash
# 1. Render all 12 individual framing stills
npx remotion still src/Pigs/castSheet.tsx PG-Set1 "Stories/7 ThreeLittlePig/media/images/preview/set-01-valley-wide.png" --frame=15
# ... through Set 12 ...

# 2. Compile 4x3 Contact Sheet via ffmpeg tile filter (2880 × 1620)
ffmpeg -hide_banner -loglevel error -y \
  -framerate 1 \
  -i "Stories/7 ThreeLittlePig/media/images/preview/set-%02d*.png" \
  -vf "scale=720:540,tile=4x3:padding=0" \
  -frames:v 1 \
  "Stories/7 ThreeLittlePig/media/images/preview/sets-overview.png"
```

This single 2880×1620 image allows the user to review every key setting, character position, and lighting mood across the entire 16-minute film in seconds.
