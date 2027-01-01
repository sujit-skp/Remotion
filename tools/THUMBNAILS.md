# Thumbnails: the one method for every project

**STRICT and global** (user, 2026-12-31, after 003 Finland: "the way we created thumbnails, same way we should create the thumbnails in
future for all the projects"). Bazinga Reality, Cucu Adventures, Dev Katha HQ, Quill & Kingdom, and any new channel. Where an older rule or
memory note says something else, this file wins. Finished films keep the thumbnails they have.

Reference: `QuillAndKingdom/src/stories/finland/thumbs.tsx`, `QuillAndKingdom/Stories/003_WhyStalinDidNotTakeFinland/`
(`thumbnail-research.md`, `media/images/thumbnails/`).

## Steps, in this order, none skipped
1. **Research YouTube first.** `yt-dlp` on public listings only: find the videos on this topic that beat their own channel's median
   (`yt-viral` skill), and LOOK at the thumbnails of the best ones (about 20). Save `thumbnail-research.md` in the story: video, views, x,
   what the picture shows, what the best share, and the words already taken. Never copy a competitor's words or picture.
2. **Two ideas for the film's one title** (user, 2027-01-01) (`yt-package`, `title.py --title … --thumb …`). One idea per thumbnail, 2 to 3 heavy words
   that don't repeat the title, only what the film really says.
3. **Characters from Google Flow.** Claude writes the prompts (template below) into the story's `prompts.txt` and loads them with
   `node tools/flow-load.mjs "<story folder>"`; the user sets Flow to **3:4 portrait** and presses Start. Then wait for "images done".
   Don't fill in with characters drawn in code.
4. **Remove the Flow star** (work on copies named `<name>-clean.png`):
   `python -X utf8 tools/gemini-dewm.py <files> --inplace --size 116 --margin 234 --alpha 0.287` (measured on 1752×2336 portraits;
   other sizes: see the tool's help). Look at a zoomed crop of every picture.
5. **Plain cutout, no filter on the character** (no paint, comic, ink or skin effect). From `QuillAndKingdom/`:
   `py -3.11 -X utf8 tools/comic_cutout.py <dir>/cutouts <dir>/<name>-clean.png …` (used only for its mask; it prints the crop x y), then
   `py -3.11 -X utf8 tools/plain_cutout.py <dir> <name> <cropx> <cropy>` → `cutouts/<name>-cut.png`.
   Many at once, same result, about 4 s each (2027-01-01): `py -3.11 -X utf8 tools/flow_cutouts.py <dir>/<name>-clean.png … [--key <ship or object>-clean.png]`.
   Fast stills for several films: `tools/painted_thumbs.mjs` + `src/stories/painted-thumbs.tsx` (Boxer, Ottoman, Persia, Baltic).
   Keep the cutouts in `media/images/thumbnails/cutouts/`, hard-linked into `public/`.
6. **Layout in code** (`thumbs.tsx`, 1920×1080):
   - one big character, or two against each other, filling most of the height, looking at the subject; thin white edge + soft dark shadow;
   - the subject big and bright in its own colour on a simple background in one strong opposite colour (history: a map, the country as its
     flag beside solid red);
   - at most a few white arrows with a black outline, or one prop;
   - 2 to 3 words in very heavy type, white, on the free side;
   - nothing on a face, nothing cropped by accident, nothing important bottom-right (YouTube's time stamp).
7. **Check** each one full size and at 320 px and 168×94 px: idea clear in one second, words readable. If not, redo it.
8. **Deliver exactly 2 finals** (user, 2027-01-01; was 3): 3840×2160 JPG (`--scale=2 --gl=angle`, then `ffmpeg -q:v 2`), each under 2 MB, named
   `<Story>-T1-<Words>.jpg`, in `media/images/thumbnails/`. Delete drafts, extra versions and PNG copies. ⭐ the recommended one in `Package.md`.
   One title per film: T1 is uploaded, T2 is for YouTube's thumbnail test.
9. **`ai-content: yes`** in `Package.md`, and `node tools/flow-load.mjs --reset`.
10. **Flow originals** stay in `Downloads/DevKathaHQ/<story>/` until the thumbnails are final; then ask the user before deleting them.

## Flow prompt template
> Highly detailed digital painting in a bold magazine-cover illustration style, visible brushwork, clearly an illustration and not a
> photograph, strong side light, crisp clean outline, high contrast, saturated colour. Portrait of **[who: age, hair, face, clothes]**.
> **[which way the face is turned, where the eyes look, one clear emotion and the reason for it]**. Chest-up, one person only, centred, the
> whole head and both shoulders inside the frame with empty space above the head, nothing cropped. **[Plain flat light grey / mid blue]**
> background, completely even, no shadow on it. No text, letters, numbers, flags, symbols, medals, badges, logos or watermarks. No border, no
> frame, a single full-bleed picture, not a grid. Tall 3:4 portrait composition. Still image only.

- Background colour: the one that is NOT in the clothes or hair (white clothes → blue).
- 6 to 8 pictures: 2 or 3 expressions of the lead, the opponent, one spare. For a famous name, add the same prompt without the name.
- Real people: always clearly an illustration, never a photo-like invented scene and nothing that degrades them. Living people: an unchanged,
  licensed portrait as a plain cutout, or an obvious illustration.

## What stays different per channel (only this)
| Channel | Keeps |
|---|---|
| Bazinga Reality | logo top-left (`branded()` from `src/branding/ChannelBadges.tsx`) |
| Cucu Adventures | logo top-left (`tools/brand-thumbs.py` run once per file on the PNG, before making the JPG); lettering in Luckiest Guy (yellow to orange, thick dark outline, red drop, dark shade behind; user, 2026-11-18); friendly storybook painting instead of the magazine style; the character must be the film's own character (same colours, clothes, animal), so give the user a clean still of it to attach in Flow as reference |
| Dev Katha HQ | Hindi words in Kalam, white with red glow, small logo top-left; prompts in the `THUMBNAIL PROMPTS` section at the end of `prompts.txt`; respectful painting of the deities, with the story's lock strings |
| Quill & Kingdom | Anton type, map backgrounds, no logo |
