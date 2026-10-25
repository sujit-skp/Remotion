# 🎵 sUjIt P (`@skpsd`) — Song-to-YouTube Production Workflow

> [!IMPORTANT]
> **Channel:** `@skpsd` (sUjIt P)  
> **Official Channel Logo:** [`skp-logo.png`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/skpsd/skp-logo.png) (installed at [`DevKathaHQ/public/brand/skp-logo.png`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/public/brand/skp-logo.png))  
> **Render Engine:** DevKathaHQ Remotion project at [`C:\Users\Sujit Prasad\Documents\Remotion\DevKathaHQ`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ)  
> **Song Archive:** [`C:\Users\Sujit Prasad\Documents\Remotion\skpsd`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/skpsd)

---

## 🏷️ Brand Identity & Logo Specification (`@skpsd`)

All deliverables under `skpsd/` use the official **[`skp-logo.png`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/skpsd/skp-logo.png)** for consistent channel branding:

| Asset | Logo Placement & Style | Specification |
|-------|------------------------|---------------|
| **4K Master Video** | **Top-Left (or Top-Right) Corner Watermark** | Subtle, elegant channel watermark throughout the video. Sized ~100–120px with soft drop-shadow (`drop-shadow(0 2px 8px rgba(0,0,0,0.6))`) and 80–90% opacity for reverent, professional broadcast look. |
| **YouTube Thumbnails (16:9)** | **Top-Left Corner Badge** | Sized ~128–140px at top-left (mirroring the reference thumbnail standard), framed cleanly above dark atmospheric vignetting. |
| **Community Post (1:1)** | **Emblem Header / Corner Stamp** | Displayed on the 1:1 square artwork to establish instant brand recognition in subscriber mobile feeds. |

> [!CAUTION]
> **Zero DevKatha Logo:** Never use the legacy DevKatha logo on `skpsd` songs. Always use `skp-logo.png`.

---

## Overview

```mermaid
flowchart LR
    A["🎤 You: Create Song Folder\n+ Drop WAV/MP3"] --> B["🤖 Phase 1\nAudio Analysis"]
    B --> C["🤖 Phase 2\nLyrics & Timing"]
    C --> D["🤖 Phase 3\nScene Prompts"]
    D --> E["🎨 You: Generate\nImages in Flow"]
    E --> F["🤖 Phase 4\nComposition Code"]
    F --> G["🤖 Phase 5\nThumbnail + Community Post"]
    G --> H["🤖 Phase 6\nYouTube Package"]
    H --> I["🤖 Phase 7\n4K Master Render"]
    I --> J["✅ Upload-Ready\nDeliverables"]
```

---

## Folder Convention

You create a numbered folder inside `skpsd/` and drop your audio file in it. That's it — I take over from there.

```
skpsd/
├── skp-logo.png                          # Channel logo (shared)
├── package ref.txt                       # Reference Package format
├── WORKFLOW.md                           # This document
│
├── 01 SankatMochanBhajan/                # ✅ Completed
│   ├── song.wav  (or part1.wav, part2.wav)
│   ├── lyrics.txt
│   ├── Package.md
│   └── media/
│       ├── audio/          → normalized WAV(s) for Remotion
│       ├── images/
│       │   ├── originals/  → raw AI-generated images from Flow
│       │   ├── scene1.png … sceneN.png  → cleaned & watermark-free
│       │   ├── characters/ → character reference cards
│       │   └── thumbnails/ → thumb1.png, thumb2.png …
│       └── videos/
│           ├── scenes/     → AI video clips (scene1.mp4 …)
│           └── FinalVideo-4K.mp4
│
├── 02 NextSongName/                      # ← You create this
│   └── song.wav                          # ← You drop audio here
└── ...
```

---

## Phase-by-Phase Breakdown

### Phase 1: Audio Analysis 🤖 *(Automated by me)*

**Trigger:** You tell me a new song folder is ready.

| Step | What I Do | Tool |
|------|-----------|------|
| 1.1 | Detect audio file (`.wav` / `.mp3`) in the song folder | File system scan |
| 1.2 | Read duration, sample rate, channels via `ffprobe` | ffprobe |
| 1.3 | Determine if the song needs splitting into parts (if > 4 minutes) | Duration check |
| 1.4 | Copy / convert audio to `media/audio/` as normalized WAV for Remotion | ffmpeg |
| 1.5 | Symlink or copy audio into `DevKathaHQ/public/<songkey>/audio/` so Remotion can access it | File copy |

**Output:** `media/audio/song.wav` (or `part1.wav`, `part2.wav` if split)

---

### Phase 2: Lyrics & Timing 🤖 *(Automated / Semi-automated)*

| Step | What Happens | Who |
|------|-------------|-----|
| 2.1 | **If you provide `lyrics.txt`:** I use your lyrics directly | You provide |
| 2.2 | **If lyrics not provided:** I auto-transcribe using **ffmpeg's built-in Whisper filter** (already installed, used for SankatMochanBhajan) | Me |
| 2.3 | I create **word-level timed lyric cues** (start, end, text per word/phrase) by aligning lyrics to audio duration | Me |
| 2.4 | Generate `.srt`, `.vtt`, `.json` (with word-level segments), `.tsv`, `.txt` transcription files | Me |

> [!TIP]
> **ffmpeg has built-in Whisper** (`--enable-whisper` via whisper.cpp). This is already installed and was used for SankatMochanBhajan. Auto-transcription works out of the box — no extra install needed.

> [!IMPORTANT]
> **Lyric Style: Writing-Along (NOT Label-Based)**
> 
> Lyrics will NOT appear as a static subtitle card/label at the bottom. Instead, they will use a **writing-along animation** — each character/word reveals progressively in sync with the singing, like handwriting appearing in real time.
> 
> | ❌ Old Style (Label) | ✅ New Style (Writing-Along) |
> |---|---|
> | Full line appears instantly as a card | Characters reveal one-by-one as they're sung |
> | Static box at bottom of screen | Text flows naturally, each word emerges with the voice |
> | Pops in / pops out | Smooth write-on animation synced to vocal timing |
> 
> **Implementation:** A custom `WritingLyrics` component will replace the static lyric card. It uses `interpolate()` to progressively reveal characters based on elapsed time within each lyric cue, creating a handwriting / karaoke-flow effect. This will be a new reusable component added to the DevKathaHQ codebase.

**Output:** `lyrics.txt`, word-level timed lyric cues (embedded in composition code), `.srt` for reference

---

### Phase 3: Scene Prompts & Visual Plan 🤖 *(Automated by me)*

> [!TIP]
> **Media Policy: Flow-First + Cross-Song Asset Reuse**
> * **All media originates from Google Flow** (16:9 scene stills, 1:1 community post artwork, Veo motion clips).
> * **Cross-Song Reusability:** We maintain a shared visual pool across all songs in `skpsd/` and `DevKathaHQ/Stories/`. High-value assets (sacred temple sanctums, puja thalis, cosmic backgrounds, deity forms, and Veo video loops) can be reused across songs whenever they fit the lyrics.
> * This saves Google Flow generation time, maintains visual consistency across your channel, and avoids burning unnecessary credits.

| Step | What I Do |
|------|-----------|
| 3.1 | Analyze lyrics verse-by-verse to determine visual scenes (8–12 scenes for a ~3 min song) |
| 3.2 | **Check Existing Media Pool:** Audit available Flow assets from previous songs (`skpsd/01 SankatMochanBhajan`, etc.) for potential high-quality reuses |
| 3.3 | Write detailed AI image generation prompts for all *new* scenes (16:9 widescreen) |
| 3.4 | **Write a dedicated 1:1 Square Community Post prompt:** Designed specifically for Google Flow to generate a square hero artwork for YouTube's mobile feed |
| 3.5 | Optionally write Veo video clip prompts for key highlight scenes |
| 3.6 | Save all prompts to `prompts.txt` in the song folder, clearly labeled:  
  • `[REUSE from Song X]` → automatically copied from existing library  
  • `[NEW FLOW 16:9]` → paste into Google Flow (Widescreen)  
  • `[NEW FLOW 1:1]` → paste into Google Flow (Square) for Community Post  
  • `[OPTIONAL VEO]` → animate card in Flow |

**Output:** `prompts.txt` with clear breakdown of reused assets vs. new Flow prompts to generate

---

### Phase 4: Visual Asset Generation 🎨 *(You do this — requires Google Flow)*

> [!IMPORTANT]
> This is the **only step I cannot automate** — AI image/video generation requires your browser and Google Flow canvas.
> All fresh media is generated in **Google Flow**, and any reused assets are pulled automatically from your existing song folders.

| Step | What You Do | Aspect Ratio | Source |
|------|-------------|:------------:|:------:|
| 4.1 | Open Google Flow in Chrome | — | — |
| 4.2 | Check `prompts.txt`: any scenes marked `[REUSE]` will be handled automatically by me | — | Existing Songs |
| 4.3 | Paste the `[NEW FLOW 16:9]` scene prompts one by one | **16:9** | Google Flow |
| 4.4 | Paste the **`[NEW FLOW 1:1]` Community Post prompt** | **1:1 (Square)** | Google Flow |
| 4.5 | Generate each image (2K upscaled in Flow) | Both | Google Flow |
| 4.6 | Download 16:9 scenes to `media/images/originals/` | 16:9 | Google Flow |
| 4.7 | Download 1:1 Community Post image to `media/images/originals/community_post_raw.png` (or `.jpg`) | 1:1 | Google Flow |
| 4.8 | *(Optional)* Animate 3–5 key scenes with Veo → save to `media/videos/scenes/` | 16:9 | Google Flow Veo |

> [!TIP]
> If the DevKathaHQ Flow automation extension is running, it can auto-submit prompts, auto-upscale to 2K, and auto-download — just like we did for SankatMochanBhajan.

**Output:** 16:9 scene images + 1:1 community post image in `media/images/originals/`, optional video clips in `media/videos/scenes/`, plus any reused assets linked in

---

### Phase 5: Composition & Code 🤖 *(Automated by me)*

Once you tell me the images are ready, I:

| Step | What I Do | Reused From |
|------|-----------|-------------|
| 5.1 | Clean images (remove AI watermarks if any), rename to `scene1.png` … `sceneN.png` | Custom script |
| 5.2 | Copy cleaned images to `DevKathaHQ/public/<songkey>/img/` | — |
| 5.3 | Copy audio to `DevKathaHQ/public/<songkey>/audio/` | — |
| 5.4 | If video clips exist: transcode to 30 FPS CFR All-Intra (`-g 1`) for stutter-free Remotion playback | ffmpeg |
| 5.5 | Write new Remotion composition TSX file in `DevKathaHQ/src/stories/<songkey>.tsx` | Reuses: `BhajanPlayer` with `@skpsd` logo watermark overlay, `WritingLyrics` write-along text, `Effects.tsx` overlays, `Flash`, camera moves |
| 5.6 | Write thumbnail definitions in `DevKathaHQ/src/stories/<songkey>-thumbs.ts` | Reuses: `Thumbnail.tsx` component with `skp-logo.png` branded at top-left |
| 5.7 | Register new compositions in `DevKathaHQ/src/Root.tsx` | Existing pattern |
| 5.8 | Run `npm run lint` to verify zero errors | eslint + tsc |

**Reusable components from DevKathaHQ:**

| Component | File | What It Provides |
|-----------|------|-----------------|
| `Overlays` | [`Effects.tsx`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/src/Katha/Effects.tsx) | Glow, mist, dust, embers, petals, lightning, beam, smoke effects |
| `Flash` | [`Effects.tsx`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/src/Katha/Effects.tsx) | Scene transition divine flash |
| `Thumbnail` | [`Thumbnail.tsx`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/src/Katha/Thumbnail.tsx) | Gold filigree dividers, neon glow text, 4K badge, configurable layout |
| `BhajanPlayer` | [`sankatmochan.tsx`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/src/stories/sankatmochan.tsx) | Shot timeline, crossfades, full-screen video playback |
| `WritingLyrics` | *New component — to be built* | Writing-along lyric animation (character-by-character reveal synced to vocals) |
| Camera moves | `sankatmochan.tsx` | push-in, pull-out, pan-left, pan-right, rise, drift |
| Google Fonts | `@remotion/google-fonts` | Kalam (Hindi calligraphy) |

---

### Phase 6: Thumbnails + Community Post Image 🤖 *(Automated by me)*

| Deliverable | Source / Generation | Format | Processing / Render |
|-------------|--------------------|--------|---------------------|
| **YouTube Thumbnail(s)** | Rendered from 16:9 hero scenes via Remotion | 3840×2160 (16:9) PNG | `npx remotion still <ThumbId> <output> --scale=2` |
| **Community Post Image** | **Direct edit of Flow 1:1 image (`scene6.png`)** | 2048×2048 (1:1 Square) PNG | Formatted with `@skpsd` branding, typography & soft atmospheric shadow |

> [!IMPORTANT]
> **Strict Rules for YouTube Thumbnails (Channel Standard):**
> 1. **Character on the RIGHT:** Hero character / deity must be positioned on the right half (centered around `x ≈ 70%–75%`), facing left towards the text.
> 2. **Mirror Left-Facing Characters:** If the raw image has the character on the left facing right, **MIRROR the image (`mirror: true`)** so the character moves to the right and open sky/background moves to the left. Never place text on top of the character.
> 3. **Zero Cropping (Scale = 1.0):** Never apply aggressive zoom or scaling. Keep the sacred Mukut crown at the top, weapons/hands, and feet 100% intact with `transformOrigin: "center top"`.
> 4. **Soft Translucent Atmospheric Shadow (NOT Pitch Black):** Left-side shadow must be translucent warm darkening (`0.45–0.65` max opacity). Temple architecture, lights, and petals must remain gracefully visible.
> 5. **Channel Logo Position:** Official `@skpsd` logo centered horizontally **directly above the top gold divider**.
> 6. **Calligraphy & Dividers:** Pure white Kalam font + dark edge occlusion + radiant neon glow (`#FF1F3D` / `#FF3B00`), framed above and below by gold filigree dividers.
> 7. **4K Badge:** Gold rounded badge anchored bottom-left.

> [!IMPORTANT]
> **Strict Rules for Community Post (1:1 Square):**
> 1. **Direct Edit of Flow 1:1 Image:** Never substitute or replace the user's Flow 1:1 image. Always edit that exact image directly (`scene6.png` -> `community_post.png`).
> 2. **Header:** Official `@skpsd` channel logo centered at the top.
> 3. **Unobstructed Deity:** Hanuman's face, crown, smiling expression, and aura in the center/upper half must remain 100% unobstructed.
> 4. **Footer Plaque:** Soft, translucent warm darkening at the bottom (`0.45–0.65` opacity, floor and petals visible), gold filigree dividers, and title typography.
> 5. **4K Badge:** Anchored at bottom-left corner.

**Community Post Image Workflow (Google Flow 1:1):**
1. **Flow Prompt:** Generated in Phase 3 specifically for square framing (balanced central subject, high impact on mobile feed).
2. **Generation:** You generate the 1:1 card in Google Flow (`scene6.png`).
3. **Automated Finishing:** I directly take that exact 1:1 Flow image, apply `@skpsd` channel logo, Kalam title calligraphy, and soft atmospheric shadow via Remotion, outputting to `media/images/community_post.png`.
4. **Community Caption:** Formatted in `Package.md` ready to copy-paste alongside this 1:1 image.

**Output:** 
- `media/images/thumbnails/thumb1.png`, `thumb2.png`, `thumb3.png` (3840×2160 UHD)
- `media/images/community_post.png` (2048×2048 1:1 Square, upload-ready for YouTube Community tab)

---

### Phase 7: YouTube Package 🤖 *(Automated by me)*

I write `Package.md` in the song folder following the format from [`package ref.txt`](file:///C:/Users/Sujit%20Prasad/Documents/Remotion/skpsd/package%20ref.txt):

| Section | Contents |
|---------|----------|
| **Video Deliverable** | File path, resolution, duration, category, language |
| **Titles** | 3–4 CTR-optimized title options (Hindi + English, SEO keywords) |
| **Thumbnail Spec** | Composition details, hook lines |
| **Description** | Full Hindi devotional description, lyrics with timestamps, release info, copyright |
| **Tags** | Hindi + English tags (both Devanagari and transliterated) |
| **Search Keywords** | Extended long-tail keyword list |
| **Pinned Comment** | Ready-to-paste comment with emojis and CTA |
| **Community Post Caption** | Caption text for the 1:1 image post |
| **Community Post Image** | File path to `community_post.png` |
| **Release Info** | Channel, date, genre, credits |
| **Copyright Notice** | Hindi + English legal text |

**Output:** `Package.md` (complete upload-ready metadata)

---

### Phase 8: 4K Master Render 🤖 *(Automated by me)*

| Step | What I Do |
|------|-----------|
| 8.1 | Generate `.cmd` render scripts for each video part |
| 8.2 | Execute render: `npx remotion render src/index.ts <CompositionId> <output> --scale=2 --crf=14 --gl=angle` |
| 8.3 | Verify output with `ffprobe` (resolution, duration, frame count, audio sync) |
| 8.4 | Report final file sizes and stream specs |

**Render specs:**
- Resolution: **3840×2160 UHD 4K** (1920×1080 base × `--scale=2`)
- Codec: H.264 High Profile
- Quality: CRF 14 (visually lossless)
- Frame rate: 30 FPS
- Audio: AAC 48 kHz stereo
- GPU: NVIDIA RTX 3050 via `--gl=angle`

**Output:** `media/videos/<SongName>-4K.mp4` (or Part1/Part2 if multi-part)

---

## Final Deliverables Checklist

For each song, you get:

| # | Deliverable | Format | Location |
|---|------------|--------|----------|
| 1 | 4K Master Video(s) | `.mp4` 3840×2160 | `media/videos/` |
| 2 | YouTube Thumbnail(s) | `.png` 3840×2160 | `media/images/thumbnails/` |
| 3 | Community Post Image | `.png` 1:1 Square (Flow generated) | `media/images/community_post.png` |
| 4 | Community Post Caption | Text in `Package.md` | `Package.md` → "Community Post" section |
| 5 | YouTube Package | Markdown | `Package.md` (titles, description, tags, pinned comment) |
| 6 | Render Scripts | `.cmd` | Song folder root |
| 7 | Timed Lyrics | Embedded in composition | Song folder root (`.srt` for reference only) |
| 8 | Scene Prompts | `.txt` | `prompts.txt` (16:9 Scenes + 1:1 Community Post) |

---

## Your Minimal Steps (Summary)

```mermaid
flowchart TD
    A["1️⃣ Create folder: skpsd/XX SongName/"] --> B["2️⃣ Drop song.wav or song.mp3 inside"]
    B --> C["3️⃣ Tell me: 'New song ready in XX SongName'"]
    C --> D["4️⃣ Optionally provide lyrics.txt"]
    D --> E["5️⃣ I give you prompts.txt (16:9 Scenes + 1:1 Community Post)"]
    E --> F["6️⃣ You generate in Google Flow (16:9 Scenes + 1:1 Community Image)"]
    F --> G["7️⃣ Tell me: 'Images are ready'"]
    G --> H["8️⃣ I do everything else automatically (video, write-along lyrics, package, 4K render)"]
    H --> I["✅ Upload to YouTube @skpsd"]
```

> [!TIP]
> **Fastest path:** Drop `song.wav` + `lyrics.txt` in the folder → tell me → I write prompts → you generate images → tell me → I render everything and hand you upload-ready files.

---

## What's NOT in this workflow (to be honest)

| Item | Why |
|------|-----|
| AI image generation | Requires Google Flow browser interaction — I write the prompts, you generate |
| AI video generation (Veo) | Same — browser-only. Optional enhancement, not required |
| YouTube upload | Manual — you upload the files with the Package.md metadata |
| Music creation / mixing | You bring the finished audio |

