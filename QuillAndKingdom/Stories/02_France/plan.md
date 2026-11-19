# 02 France — plan and status

**Channel:** Quill & Kingdom History — read `QuillAndKingdom/CLAUDE.md` and `docs/VIDEO-RULES.md` first.
**Working title:** The Entire History of France in 43 Minutes (thread: why the French keep tearing down their rulers)
**Process:** the same as `Stories/01_Russia/plan.md` (script → OK → VO → beats/shots → preview/look OK → build per chapter
→ dense stills → render parts → join → QC → Package.md in the Bazinga-style format, CLAUDE.md 2026-11-19).

## RESUME HERE (2026-11-19)
- ✅ Research (`research.md`), script `Story Script.txt` (6,739 words, 18 sections, ≈ 43 min), story-review 83 → 85
  (`review.md`), hook 83 STRONG (`hooks.txt`), tagged VO script `voiceover script.txt` (547 beats; `wry.txt`).
- ⏸ WAITING for the user's OK on the script (rule: show the full VO script before any voiceover).
- Next after the OK: re-check the "as we record this" line (ch. 17), then the voiceover:
  `node ../tools/tts.mjs` with andrew-hd, `--wav`, default pauses (same command as 01 Russia), output to
  `media/audio/voiceover.wav` + `voiceover.json`/`.srt` in this folder; verify every word (`tools/vo_spot_check.mjs`,
  zero-length timings repaired as in Russia); write `chapters.txt` from the real timings.
- Then: archive list (`archive-list.tsv` → `tools/commons_fetch.py`, Commons PD/CC only; user images ≤ 5 s each),
  satellite map crops for France/Europe/Algeria/Haiti (`tools/crop_map.py`), preview look sheet for the user's OK.
