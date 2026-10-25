# 🎵 Antigravity Workspace Guidelines — @skpsd (sUjIt P)

> [!IMPORTANT]
> **Channel:** `@skpsd` (sUjIt P)  
> **Official Channel Logo:** `skpsd/skp-logo.png` (installed at `DevKathaHQ/public/brand/skp-logo.png`)  
> **Rule Zero:** **ZERO DevKatha logo / branding.** Always use `skp-logo.png`.  
> **Reference Benchmark:** `DevKathaHQ/Stories/00 Sample Test/Reference Thumbnail.png` (Om Vayuveeraya Swaha)

---

## 🖼️ 1. YouTube Thumbnails (16:9 • 3840×2160 UHD)

All thumbnails MUST strictly follow this proven channel benchmark:

1. **Character Placement (Always on the RIGHT):**
   - The hero character / deity must stand/sit firmly on the **RIGHT** half of the canvas (centered around `x ≈ 70%–75%`).
   - The character must NEVER be hidden under the text or placed in the center where text overlaps them.
   - **Facing Direction:** The character must face towards the left (looking towards the text).
   - **Handling Left-Facing Images (SS3 Rule):** If the raw scene image has the character on the left facing right, **MIRROR the image (`mirror: true`)** so the character moves to the RIGHT facing left, and the open background/sky moves to the LEFT where the text belongs.

2. **Zero Cropping (Scale = 1.0 • Full Stance & Crown):**
   - **NEVER** apply aggressive zoom or scaling (`scale > 1.0`) that cuts off the sacred **Mukut crown jewels at the top**, weapons/hands on the sides, or dancing feet at the bottom.
   - Use `transformOrigin: "center top"` to anchor the top edge and preserve the full height and majestic detail of the deity.

3. **Soft Translucent Atmospheric Shadow on the Left (NOT Pitch Black):**
   - Behind the text on the left, apply a **translucent, warm atmospheric darkening** (max opacity `0.45–0.65`).
   - **NEVER** create a solid, opaque pitch-black wall (`0.90+` opacity) that creates a harsh black void.
   - The temple pillars, warm golden god-rays, falling marigold/rose petals, and incense smoke MUST stay gracefully visible through the shadow.

4. **Channel Logo (`skp-logo.png`) Placement:**
   - Centered horizontally **directly above the top gold divider** (width ~146px with golden drop shadow).
   - **NEVER** stick the logo into the far top-left screen corner away from the text block.

5. **Text & Calligraphy Styling:**
   - Font: **Kalam** (Devanagari calligraphy), weight 700.
   - Lettering: Pure white core (`#FFFFFF`) with sharp dark edge occlusion backing (`0 4px 14px rgba(0,0,0,0.95), 0 2px 4px rgba(0,0,0,1)`) plus radiant neon glow bloom (`#FF1F3D` / `#FF3B00`).
   - Framed above and below by **gold double-line filigree dividers** with central lotus flourishes and diamond ends (`width ≈ 800px`).

6. **4K Badge:**
   - Gold metallic rounded badge anchored at the bottom-left corner (`left: 54px, bottom: 64px`).

---

## 📱 2. YouTube Community Post (1:1 Square • 2048×2048)

1. **Directly Edit the User's Flow Artwork:**
   - In Phase 4, the user generates a native 1:1 square card in Google Flow (`scene6.png`).
   - **NEVER substitute, recreate, or replace this image with another file!**
   - **DIRECTLY EDIT THAT EXACT FLOW 1:1 IMAGE** to produce `media/images/community_post.png`.

2. **Visual Layout:**
   - **Header:** Official `@skpsd` channel logo (`skp-logo.png`) centered at the top (`top: 64px, width: ~230px`).
   - **Hanuman in Center/Upper Half:** 100% unobstructed, crown, face, smiling expression, and aura fully radiant.
   - **Footer Plaque (Bottom 25–30%):**
     - Soft, translucent warm darkening at the bottom (`0.45–0.65` opacity, temple floor and fallen petals remain visible).
     - Gold filigree divider (`width: 1200px`).
     - Main Title in Kalam calligraphy + radiant neon glow (e.g. *जय जय जय बजरंगबली*).
     - Subtitle in Kalam calligraphy (e.g. *नाच रहे हैं वीर हनुमान*).
     - Gold filigree divider (flipped).
     - Status tag badge (e.g. `🚩 NEW 4K BHAJAN OUT NOW 🚩`).
   - **4K Badge:** Gold badge at bottom-left corner.

---

## 🎬 3. 4K Master Video & Writing-Along Lyrics

1. **Subtitles / Lyrics Presentation:**
   - **Strictly Writing-Along:** Lyrics must use character-by-character write-on animation (`WritingLyrics`) synced in real-time with the singing.
   - **NEVER** use static label boxes, subtitle cards, or rectangular background plaques at the bottom of the screen.
2. **Channel Watermark:**
   - Subtle `@skpsd` channel logo watermark in the top-left corner (~100–120px, 85–90% opacity, soft drop shadow).
3. **Video Playback:**
   - Pure full-screen playback (no picture-in-picture borders, no blurred background frames).
   - All Veo video clips transcoded to **30.0 FPS CFR All-Intra (`-g 1`)** before composition.
4. **Master Resolution:**
   - **3840×2160 True 4K UHD** (`--scale=2`, `--crf=14`, `--gl=angle`).

---

## 📝 4. YouTube Package (`Package.md`) & SEO Keywords

1. **NO Timestamps in Song Descriptions:**
   - Songs are continuous musical listening experiences. **Never include timestamp breakdowns** (e.g. `0:14 - मुखड़ा`) in devotional song descriptions.
2. **Exhaustive SEO Keyword Blocks Embedded in Description:**
   - Always append large, comprehensive blocks of **English (Romanized)** and **Hindi (Devanagari)** search keywords directly at the bottom of the YouTube description (mirroring the reference benchmark in `package ref.txt`).
   - Include specific song line variations, title variations, and broad devotional search queries so the video ranks across all YouTube search surfaces.
3. **Tags & Pinned Comments:**
   - Both Devanagari and English tags.
   - Pinned comment ready to paste with devotional CTA.
