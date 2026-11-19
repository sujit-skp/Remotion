# 03 Israel — plan and status

**Channel:** Quill & Kingdom History — read `QuillAndKingdom/CLAUDE.md` and `docs/VIDEO-RULES.md` first.
**Working title:** The Entire History of Israel in 47 Minutes (thread: why has this small strip of land been fought over for so long?)
**Process:** the same as 01 Russia / 02 France (script → OK → VO → beats/shots → preview/look OK → build per chapter
→ dense stills → render parts (4K part loop, 5 min GPU rest) → join → QC → Package.md in the Bazinga-style format).

## RESUME HERE (2026-11-19, session 1)
- ✅ Research: `research.md` (recent events checked 2026-11-19; topic-angle note vs the HistorySuitcase reference).
- ✅ Script written + story-review: `Story Script.txt` (7,452 words ≈ 47:46, 19 chapters), `review.md` (82 → 85),
  hook 89 STRONG (`hooks.txt`), `wry.txt`, `chapters.txt` (estimated timings).
- ✅ `voiceover script.txt` (529 tagged beats, via `tools/vo_format.py . --wry wry.txt`).
- ⏳ **WAITING for the user's OK on the script** (rule: show the full script, wait for OK before the voiceover).
- NEXT after the OK:
  1. Re-check the ch. 18 "as we record this" lines (review.md → "Re-check"), regenerate `voiceover script.txt` if edited.
  2. Voiceover (andrew-hd, `--wav`, rate 0) → `media/audio/voiceover.wav`; zero-length word check (France: `vo_post.py`,
     `vo-zero-check.json`); −16 LUFS copy hard-linked to `public/stories/03_Israel/voiceover.wav`; `tools/vo_beats.py` →
     `beats.json` / `words.json`; real chapter times into `chapters.txt`; fix the title's minutes.
  3. Own music (never reuse France/Russia beds): `tools/israelmusic.py` on top of `kathamusic.py` — ideas: oud + frame
     drum (ancient), Levantine modal strings (Ottoman / Mandate), a dark drone (wars, text cards), a quiet hopeful bed (ending).
  4. Maps: `public/maps/il-overview` (Levant: Nile delta → Euphrates), `il-near` (Jezreel / Megiddo close-up for the
     battles), `il-world` if needed; regions in `src/stories/israel/kit.ts` (Canaan city-states, Israel/Judah, Assyrian
     and Babylonian empires, Ptolemies/Seleucids, Hasmonean kingdom, Roman Judea, Crusader states, Mandate 1922,
     Peel 1937, UN 1947, Green Line 1949, 1967 lines, Oslo Areas A/B/C, Gaza 2026). Borders are approximate; Golan /
     East Jerusalem / West Bank shown as occupied/disputed on present-day maps (like Crimea in 01 Russia).
  5. Kit: hats/garments (Egyptian nemes, Assyrian, Roman, crusader, Mamluk, Ottoman fez/turban, keffiyeh, kippah,
     British pith helmet/peaked cap, 1948 fighters); sets (Megiddo tel + valley, Jerusalem Old City walls + Dome, desert
     /Masada, Tel Aviv dunes, kibbutz, Acre sea walls); look sheet → **wait for the user's look OK** before building.
  6. Archive list (Commons PD/CC only, framed, never full screen): Merneptah Stele, Tel Dan Stele, Kurkh Monolith,
     Siloam inscription, Lachish reliefs, Cyrus Cylinder, Arch of Titus menorah, Bar Kokhba coin, Madaba Map, Dome of the
     Rock, Hattin miniature, Suleiman's walls, Acre 1799 print, Herzl (Basel), Balfour letter, Allenby at Jaffa Gate,
     Tel Aviv seashell lottery (Soskin), Ben-Gurion 14 May 1948, Sadat–Begin–Carter, Rabin–Arafat 1993 (US gov PD).
     Real photo first for named people (root rule). No graphic war photos; the gravest beats (1099, Holocaust, 1948
     villages, 7 October, Gaza) are TEXT CARDS (VIDEO-RULES §4).
  7. Part 1 (0:00–2:30) → stills check → 4K part loop → package (5 title/thumbnail pairs, community cards, etc.).
