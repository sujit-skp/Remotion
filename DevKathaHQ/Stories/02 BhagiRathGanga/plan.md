# 02 · भगीरथ और गंगा अवतरण का रहस्य — plan

Composition `Katha-BhagirathGanga` · slug `bhagirath` · source files `characters.txt`, `scenes.txt` (everything else is generated).

## Story refinement (vs the original .txt)
- **Authentic Puranic Narrative**: Faithfully retained every detail of the Valmiki Ramayana (Balakanda) and Bhagavata Purana with absolute reverence toward all deities:
  - King Sagar's Ashvamedha yajna in Ayodhya and Devraj Indra testing the sacrifice by taking the horse.
  - The horse placed in Patala near the silent, sacred hermitage of Maharshi Kapila.
  - The 60,000 princes digging open the earth to Patala and mistaking the meditating sage for the thief.
  - The blazing ascetic radiance of Kapila Muni's eyes instantly reducing all 60,000 princes to a towering mountain of ash.
  - Prince Anshuman's humble arrival, Kapila Muni's revelation that only the descent of celestial river Mata Ganga can liberate their souls.
  - Two generations of royal penance: Anshuman and King Dilip giving their lives to penance without success.
  - King Bhagirath ascending the throne, immediately renouncing all royal luxuries and the throne because his ancestors remain unredeemed.
  - Thousands of years of austere penance in the Himalayas pleasing Lord Brahma.
  - Brahma granting the boon of Ganga's descent, but warning that earth cannot withstand her overwhelming celestial torrent.
  - Brahma directing Bhagirath to Mahadev Shiva, the supreme cosmic refuge capable of holding her divine deluge.
  - Bhagirath's superhuman penance on Mount Kailash, standing on one toe chanting the sacred mantra *“ॐ नमः शिवाय”*.
  - Mata Ganga descending from the heavens with unprecedented celestial velocity and power.
  - Mahadev spreading his vast matted jata locks across the sky like an infinite cosmic web.
  - The monumental impact on Shiva's locks; the entire celestial torrent peacefully accommodated within his jata without a single destructive drop falling to earth.
  - Mata Ganga's turbulent velocity calmed into tranquil grace through Lord Shiva's divine touch.
  - Shiva gently releasing a single sacred lock to let her nectar-like stream descend softly to the earth.
  - Shiva dividing Ganga into seven sacred currents: three east (Hladini, Pavani, Nalini), three west (Suchakshu, Sita, Sindhu), and the seventh following Bhagirath as *Bhagirathi*.
  - Sage Jahnu's hermitage swept by the rushing waters, Jahnu drinking the torrent, and upon Bhagirath's prayer, releasing her as his daughter from his ear (*Jahnavi*).
  - The holy waters reaching Patala, the instant spiritual redemption of the 60,000 ancestors ascending in celestial vimanas.
  - Sacred spiritual message on divine harmony, cosmic grace, and unwavering resolve (*Bhagirath Prayas*).
- **Dialogue & Voice Delivery**: Direct quoted speech converted into character lines: Brahma (Scenes 31, 33, 35, 38), Bhagirath (Scene 32), Shiva (Scene 48).
- **Pacing & Hook**: Hook tightened from long prose (score 38) to a crisp question with 78 STRONG hook score. Ending jaikara and CTA placed cleanly at the conclusion.

## Numbers
- **86 scenes** (words per scene 12–29, avg 20.4), Mode B 67 (77 %) / Mode A 19 (23 %).
- **Animated scenes**: 46 / 86 (53 %) with 8-second Veo 3.1 Lite video prompts, matching the 50–60% target.
- **Prompts**: 11 character reference sheets, 86 scene prompts, 2 community posts (1:1), 4 thumbnail prompts with title pairs.

## Voices (`cast.json` via Azure TTS — `tools/cast.mjs`)
- **NARRATOR**: `hi-IN-ArjunNeural` (rate: 0, pitch: 0) — signature authentic DevKathaHQ narrator voice.
- **SHIVA**: `hi-IN-MadhurNeural` (rate: −6 %, pitch: −6 %) — deep, calm, authoritative Mahadev.
- **BRAHMA**: `hi-IN-AaravNeural` (rate: −4 %, pitch: −2 %) — clear, expressive, venerable creator deity.
- **BHAGIRATH**: `hi-IN-RehaanNeural` (rate: 0, pitch: 0) — noble, determined ascetic royal devotee.

## Name cards (handwritten Kalam font, bottom centre / clear slots)
1. `indra@right-low` (Scene 7)
2. `sagar_sons@left-low` (Scene 9)
3. `ashva@right-low` (Scene 11)
4. `kapil@right-low` (Scene 13)
5. `anshuman@left-low` (Scene 16)
6. `dilip@right-low` (Scene 21)
7. `bhagirath@right-low` (Scene 23)
8. `brahma@top` (Scene 30)
9. `ganga@right-low` (Scene 43)
10. `shiva@top` (Scene 46)
11. `jahnu@left-low` (Scene 73)

## Music moods (by section)
- **परिचय · हुक और संकल्प**: `mystery` (cello)
- **खंड 1 · श्राप की नींव और सगर-पुत्रों का विनाश**: `tension` (standoff)
- **खंड 2 · पीढ़ियों की तपस्या और भगीरथ का प्रण**: `calm` (temple)
- **खंड 3 · ब्रह्मा का वरदान और नया महासंकट**: `divine` (cello)
- **खंड 4 · कैलाश पर तपस्या और गंगा अवतरण**: `bhakti` (krishna)
- **खंड 5 · वेग और स्थिरता का महामिलन**: `tension` (standoff)
- **खंड 6 · पावन वेग का शांत होना और सात धाराएं**: `divine` (cello)
- **खंड 7 · महर्षि जह्नु की परीक्षा और जाह्नवी का रहस्य**: `bhakti` (krishna)
- **खंड 8 · पाताल में भस्म-स्पर्श और पूर्वजों की मुक्ति**: `bhakti` (krishna)
- **निष्कर्ष · अटूट संकल्प और महामंत्र**: `calm` (temple)

## Status
- [x] Step 1 — Refined story, micro-beats, `story-refined.txt`, `review.md` (Hook Score 78 STRONG, Rubric 99/100, strict deity reverence audited)
- [x] Step 2–6 — Characters, lock strings, colour palette, mode map, `scenes.txt`
- [x] Step 7 — `build_story.py` run → `prompts.txt`, `script.txt`, `scenes.json` (86 scenes, 67 B, 46 Veo videos)
- [x] Step 7b — Thumbnail prompts added to `prompts.txt` (4 prompts paired with title variants)
- [x] Step 8 — Voiceover via Azure TTS with Arjun voice (`tools/cast.mjs`: 12:46 duration, 86 scenes, 48 kHz WAV, synchronized `voiceover.json` & `.srt`)
- [x] Step 9 — Background score (`music_plan.py` + `bgm_mix.py` → 775.5s `media/audio/music.mp3` at -26.3 LUFS master mix)
- [x] Step 10 — Remotion composition setup (`src/stories/bhagirath.ts`, `src/Root.tsx`, verified with test render of frame 1500)
- [x] Step 11 — Flow Generation Complete: all 86 scene stills and 46 Veo animated clips downloaded and verified
- [x] Step 12 — Inpainting & 4K Stills: 100% watermark removed via GPU LaMa; all 86 scenes upscaled to 4K (`media/images/4k/scene*.jpg`)
- [x] Step 13 — Asset Linking: 86 4K images and 46 videos linked to `DevKathaHQ/public/bhagirath/` via NTFS hard links; `assets.json` updated
- [x] Step 14 — Packaging & Thumbnails: 4 YouTube thumbnails (`thumb1.png`–`thumb4.png`) and 2 Community Posts (`post1.png`, `post2.png`) rendered; `Package.md` finalized
- [x] Step 15 — Clutter Purged: all 86 intermediate `.png` files, empty `inbox/`, and `originals/` removed (clean 5-item `media/images` layout)
- [x] Step 16 — **Final 4K Master Video Render**: Complete! `BhagirathGanga-4K.mp4` (12m 55s, 3840×2160 @ 30 fps, 5.85 GB, 60.3 Mbps NVENC master quality, 48 kHz / 320 kbps AAC stereo audio)

---

## 4K Master Video Rendering (Production Standby Guide)

> [!IMPORTANT]
> The final video render is fully configured and ready. It will execute on demand whenever requested by the user or an assistant.

### 1. How to Trigger the Render

#### Method A: From Terminal / PowerShell (Any Session)
```powershell
Set-Location "c:\Users\Sujit Prasad\Documents\Remotion\DevKathaHQ"
node ..\tools\render-parts.mjs Katha-BhagirathGanga "Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4" --4k --vo "Stories/02 BhagiRathGanga/voiceover.json"
```

#### Method B: One-Click Windows Batch File
Double-click [`Stories/02 BhagiRathGanga/Render-4K.cmd`](file:///c:/Users/Sujit%20Prasad/Documents/Remotion/DevKathaHQ/Stories/02%20BhagiRathGanga/Render-4K.cmd) in Windows Explorer.

---

### 2. Render Specifications & Timeline Breakdown
* **Composition ID**: `Katha-BhagirathGanga`
* **Target Output**: `Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4`
* **Resolution**: True 4K UHD (3840×2160, `--scale=2`, CRF 14, BT.709 colour profile)
* **Hardware Acceleration**: NVIDIA GeForce RTX 3050 Laptop GPU (ANGLE Chrome GPU sequence + Remotion NVENC `h264_nvenc`)
* **Total Timeline**: **775.5 seconds** (12m 55s), **23,267 frames** @ 30 fps
* **Real Benchmark Speed**: ~2.5 – 3.0 fps on RTX 3050 Laptop GPU
* **Estimated Total Render Time**: **~2.0 – 2.5 hours** for the full 4K film (or ~25–30 min if rendered in 1080p)

The film renders sequentially in 6 scene-aligned parts (≤ 2.5 minutes each) to guarantee zero GPU memory overflow:

| Part | Frame Range | Video Time Span | Duration | Est. 4K Render Time |
| :---: | :---: | :---: | :---: | :---: |
| **Part 1** | Frames 0 – 4,253 | 0:00 – 2:21 | 142 sec | ~23 – 28 min |
| **Part 2** | Frames 4,254 – 8,691 | 2:21 – 4:49 | 148 sec | ~24 – 29 min |
| **Part 3** | Frames 8,692 – 13,069 | 4:49 – 7:15 | 146 sec | ~24 – 29 min |
| **Part 4** | Frames 13,070 – 17,351 | 7:15 – 9:38 | 143 sec | ~23 – 28 min |
| **Part 5** | Frames 17,352 – 21,572 | 9:38 – 11:59 | 141 sec | ~23 – 28 min |
| **Part 6** | Frames 21,573 – 23,266 | 11:59 – 12:55 | 56 sec | ~9 – 12 min |
| **Audio & Join** | Master timeline | Full film | — | ~1.5 min |
| **Total Film** | **23,267 frames** | **12m 55s** | **775.5 s** | **~2.0 – 2.5 hours** |

---

### 3. What Happens Automatically During Render
1. **Video Parts Render**: Each part's video frames are rendered to temporary JPEG sequences on the GPU and encoded to MP4 via NVENC.
2. **Master Audio Track**: Full uninterrupted 48 kHz stereo audio (voiceover, ducked BGM, and SFX) is rendered once for the complete 12:55 timeline to ensure zero seam clicks or sync drift.
3. **Lossless Concat & FastStart**: ffmpeg stitches all 6 video parts (`-c:v copy`) and muxes the master 320 kbps AAC audio (`-c:a aac -b:a 320k -movflags +faststart`).
4. **Auto-Cleanup**: Intermediate frame sequences and temporary WAV/list files are automatically cleaned up.

---

### 4. Re-rendering Individual Parts (If Needed)
If a specific scene ever needs an edit later, there is no need to re-render the whole film:
```powershell
# Example: re-render only Part 2 and re-stitch the master film:
node ..\tools\render-parts.mjs Katha-BhagirathGanga "Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4" --4k --vo "Stories/02 BhagiRathGanga/voiceover.json" --only 2
```

---

### 5. Post-Render Verification Checklist
- [ ] Check file exists: `Stories/02 BhagiRathGanga/media/videos/BhagirathGanga-4K.mp4` (~1.5 – 2.0 GB).
- [ ] Verify ffprobe: 3840×2160, 30 fps, 12m 55s duration, 320 kbps AAC audio.
- [ ] Verify clean transitions across scene joins (Part 1 ↔ 2 at 2:21, Part 2 ↔ 3 at 4:49, etc.).
