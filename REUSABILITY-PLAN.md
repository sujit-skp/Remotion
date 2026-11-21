# Reusability refactor — all three projects (planned 2026-10-16)

Approved by the user. **Start after Story 05 "Go Quiet" (BazingaReality) ships**; don't start while any render queue runs.
Rule: no rendered pixel changes. Before/after stills of the current story's parts (and one older part per project)
must be identical, so no finished part needs re-rendering. One step at a time in the main session; no parallel builders.

## Audit (2026-10-16)
| Project | Score | Shape |
|---|---|---|
| tools/ (shared) | ~85% | TTS/cast/dialogue JSON, synth.py, sfxnorm, render-parts, caption-slots: shared and flag-driven |
| DevKathaHQ | ~85% | Data-driven engine (`src/Katha/`: Katha, Cards, Effects, timeline, types); a story is a ~15-line StoryConfig over scenes.json + voiceover.json + assets.json. The model to copy. |
| BazingaReality | ~50% | Phrase timing + Timeline + sfx rotation are good; shared lib lives in old story folders (ExtremeWealth/lib, WhenYouDie/lib, WhyIgnoring/lib); Toon/words/MindBrain copied per story; hand-typed x/y everywhere; SFX declared twice; per-story compositions/voice/sfx/sample boilerplate; Shorts kit stuck in WhyIgnoring. |
| CucuAdventures | ~40% | Every story re-creates the same ~12-file skeleton (timing, cues, theme, kit, Film, Shorts, Thumbnails, Pins, castSheet, Root); Boo vs Pumpkin timing.ts differ by ~10 lines, Film.tsx by ~35; Boo imports from Pumpkin; `src/lib/core.tsx` is the old three.js kit (unused by the 2D stories). 65k lines. |

Cross-project duplication: all three read the same `tools/cast.mjs` / `tts.mjs` JSON with three different readers
(BazingaReality `words.ts` phrase search, Cucu `timing.ts` L/W/WE/talk, DevKatha `timeline.ts`); voice + SFX tracks, Shorts
captions (BazingaReality `shorts/kit.tsx` vs 5 Cucu `Shorts.tsx`), end tags, fades, thumbnail/pin/community frames are
re-written per project and per story.

## Step 0 — shared kit package (all projects)
`kit/` as an npm workspace (`@remotion-videos/kit`, added to root `workspaces`; projects depend on it with `-w`).
Only channel-neutral code; art (characters, sets, palettes) stays in each project.
- `vo`: one reader for tts/cast/dialogue JSON → `at("phrase", after)`, `endOf`, `line(id, who)`, `word(id, w, nth)`,
  `section(n)`, `talk(name, t)` (lip sync), `partsAt([...])` cut in pauses.
- `audio`: VoiceTrack, SfxTrack, rotateVariants, variant families, SfxName generated from the shared library
  (`BazingaReality/public/sfx`, norm/ copies via sfxnorm).
- `story`: `defineStory({ id, voice, vo, parts, sfxGroups, size })` → part comps, Full audio comp, hook sample,
  stills comp, and a `<StoryCompositions>` element for Root.tsx.
- `motion`: ramp/popAt/ease/lerp, keyframe camera that never leaves the set (Cam04 logic), fade-to-black tail.
- `shorts`: ShortShell (1080×1920), Captions (reads caption-slots JSON), EndTag, hook timing.
- `publish`: ThumbFrame (8K, logo per channel), PinFrame (2:3), CommunityCard (1:1), CastSheet grid — data-driven,
  branding passed in per channel.
Then point tools/cue.mjs at the kit's vo reader (it still hard-codes TrickBrain3).

## BazingaReality (after Story 05 ships)
1. `src/core/`: Toon, MindBrain, palette, one Tag/Stamp/Banner/Speech/Thought/HeldPhone; old paths keep one-line
   `export * from` stubs so archived stories build. Stories import from core/kit only, never from another story.
2. Story 05 on `defineStory()` (drop compositions.tsx / voice.ts / sfx.ts / sample.tsx boilerplate).
3. Beats that register their own SFX: `<PopIn at="phrase" sfx="pop">`, SlideIn, StampIn.
4. Named spots on sets + `<Label near="Ethan">` that avoids heads and stays ≥ 60 px inside the frame at the current zoom.

## CucuAdventures
1. `src/lib/` (2D): move the story skeleton's common parts — timing (→ kit vo), Film shell, Shorts shell, Pins,
   Thumbnails, castSheet — into the kit/lib; a story keeps only cast, sets/world, theme, scenes, cues.
2. Remove Boo → Pumpkin imports (shared characters/props move to `src/lib/`).
3. Move the three.js `lib/core.tsx` to `src/legacy3d/` (still used by Neelkanth/Shiva 3D) so it isn't mistaken for the 2D core.
4. Goal: a new kids story = cast.json + Story Script + cast/sets/scenes files, nothing else.

## DevKathaHQ
Already data-driven. Only: use the kit's vo reader, audio tracks and ThumbFrame/Shorts; keep `src/Katha/` as is.

## Expected
BazingaReality ~85%, CucuAdventures ~80%, DevKathaHQ ~90%. Update each project's CLAUDE.md "Code layout" when done.
