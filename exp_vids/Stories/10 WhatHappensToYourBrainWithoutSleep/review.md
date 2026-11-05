# Story review — What Happens to Your Brain Without Sleep (bible → v1)

Skill: `tools/yt-skills/story-review` + `yt-script`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept untouched: `WhatHappensToYourBrainWithoutSleep.md` (the user's production bible; only the hook + Ch 1–2 were
written out, Ch 3–8 were an outline + prompts for other accounts).
Master script: `script-beats.md` → `scripts/gen-scripts.py` → `voiceover script.txt` (narrator, tagged, `# SKIT n` markers),
`skits.txt` (8 skits, `dialogue.mjs` format), `Story Script.txt` (plain).
v1: **5,153 narrator words (286 lines) + 8 skits (350 words)** → estimate ≈ 37.7 min (bible target 41; user 2026-11-05: expand to ~40).
First draft was 3,857 words ≈ 29 min after cutting unsourced material; expanded with cited research (below).

## Score

| # | Check | Bible | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 2.8 (28 WEAK) | **8.6 (86 STRONG)** | Bible opened with a 40-word Tripp summary. New: "Lose one night of sleep, and you test like you're drunk. But you'd never notice. One man lost eight. What actually happens to your brain without sleep?" — the title question, stakes for "you", a concrete number. |
| 2 | **Promise** | 7 | **9** | The hook asks the title word for word; Ch 8 repeats the question and answers it stop by stop. |
| 3 | **Turn** by 0:45 | 6 | **9** | "So we're going to do it with you. Hour by hour." → Ethan wakes Monday 7 AM; the countdown strip (24 → 264 h) is shown. |
| 4 | **Open loops** | 8 | **9** | Every chapter ends on a teaser that the next chapter opens on (brake → local sleep → clean-up crew → glass booth → the record → the family → the night wash). |
| 5 | **One idea per beat** | 5 | **9** | Bible beats carried 3–5 ideas + jargon per 12 s; now one line + one ON SCREEN note. |
| 6 | **Pacing** | 5 | **8** | Ch 3–8 written; jargon cut (A2A, ciliary muscles, MERTK, Iba1, codon 178 kept only as "one changed gene"). A skit per chapter. |
| 7 | **Payoff** | 6 | **9** | Ch 8 answers the question as a recap of the countdown, then "in a healthy brain, sleep gives most of it back" + four studied habits. |
| 8 | **Close** | 6 | **9** | One pointer to Stories 07 + 09, a "not medical advice" line, the channel subscribe line. |
| 9 | **Voice fit** | 6 | **9** | Calm, wry, second person; dropped "chemical heist", "sober-drunk", "went nuclear", "synaptic cannibalism", "terrifying". No caps/stretched spoken words (gen-scripts.py). |
| 10 | **Facts** | 3 | **9** | Many fixes, below. Every number traces to a source. |
| | **Total** | **54.8** | **88.6** | Target ≥ 85 ✅ |

## Hooks tried (`hookscore.py`, digits for the scorer)
| Score | Hook |
|---|---|
| **86 STRONG** ✅ | Lose 1 night of sleep and you test like you're drunk, but you'd never notice. One man lost 8. What actually happens to your brain without sleep? |
| 89 STRONG | You could lose 1 night of sleep and test drunk, and never notice. But one man lost 8. … ("test drunk" reads unnaturally aloud) |
| 82 STRONG | You could lose 1 night of sleep and test like you're drunk, and never notice. But one man lost 8. What actually happens…? |
| 77 STRONG | …You'd never notice. One man lost 8. What was left of his brain? |
| 53 WEAK | Stay awake 24 hours and your brain tests like it's legally drunk. Stay awake 8 days… |
| 28 WEAK (bible) | In January 1959, New York radio star Peter Tripp locked himself inside a glass booth… |

## Fact fixes (bible → v1)
- **"Brain cells shrink 60 %"** → the *space between* cells grows ≈ 60 % in sleep, **in mice** (Xie 2013). Added the 2024 Imperial
  College counter-result (Miao et al., *Nat Neurosci*: clearance slower in sleep, mice) and Shokri-Kojori 2018 (*PNAS*, 20 people,
  ≈ +5 % beta-amyloid in hippocampus/thalamus after one night).
- **"Eighty years of experiments"** → "more than a hundred years" (Patrick & Gilbert 1896, Iowa, 3 men, 90 h).
- **Dawson & Reid**: all bible numbers confirmed from the paper, except **"11.6 % drop at 24 h"** → that figure belongs to the alcohol
  arm (1.16 % per 0.01 % BAC) → cut. "Four shots of whiskey" → cut. Drink-drive limits stated as 0.05 % (much of Europe) / 0.08 % (US).
- **PET "up to 11 %"** → regional figure unverifiable → cut; Ch 3 says only that energy use drops further at 48/72 h (Thomas et al. 2000/2003).
- **"Missing 40 % of visual signals"** → invented → replaced by Van Dongen 2003 (sleepiness levels off, performance keeps falling, people unaware).
- **Hippocampus "−40 %"** → Walker's popular figure; the 2007 *Nat Neurosci* paper reports **≈ 19 % less remembered** + a quieter hippocampus.
- **SCN "20,000 neurons"** → true for the pair together → "a pair of tiny clusters, about twenty thousand nerve cells in all".
- **Spiegel 2004**: confirmed (12 young men, 2 nights of 4 h, leptin −18 %, ghrelin +28 %, carb craving up).
- **"500-million-year-old smoke detector"** → cut ("smoke alarm" kept as the picture).
- **Yoo 2007**: n 26, ≈ 35 h, 100 images, +60 % amygdala, weaker mPFC link, stronger brainstem link — confirmed. **"Volume tripled"** → unverifiable → cut.
- **Huettel** → the study is Venkatraman, Chuah, Huettel & Chee 2007 (*Sleep*): gains up, loss response (insula) down.
- **Faces**: Goldstein-Piekarski 2015 — 70 faces, friendly → threatening (graded, not "morphing").
- **Pain**: Krause 2019 — somatosensory up, striatum + insula down ("pain control quieter"); "dopamine and endorphin painkillers" → cut.
- **"KGB prized the 36-hour window above torture"** → invented → "an old interrogation tool; prisoners of Soviet jails in the 1940s wrote
  about it" (Begin's memoir, cited by Human Rights Watch 2005).
- **Frenda 2016**: confirmed (88, escape key, 50 % vs 18 %).
- **"For more than a century every neurologist believed…"** → "for a long time, sleep was pictured as one big switch".
- **Local sleep**: Vyazovskiy 2011 is **rats** (chip on screen); human evidence = **Nir et al. 2017** *Nat Med* (not 2011).
- **Disasters**: Chernobyl 1:23 AM, TMI ≈ 4 AM, Exxon Valdez 12:04 AM (not "1–5 AM"); fatigue named only for the Valdez (NTSB), the
  others only "in the small hours". 65 mph × 3 s ≈ 286 ft (checked).
- **Bellesi 2017**: 5.7 / 7.3 / 8.4 / 13.5 % (sleep / wake / acute / chronic ≈ 5 days), mice; Bellesi's quote "literally eaten by
  astrocytes because of sleep loss" (press reports). Added the honest caveat: some trimming may be normal upkeep; long-term effect unknown.
- **Rechtschaffen**: 1983 *Science* says only "severe pathology and death"; survival 11–32 days, more food + weight loss, temperature fall
  from the 1989 *Sleep* series (Everson, Rechtschaffen et al.) → script: "within about two to five weeks". **Verify "ate more, lost weight,
  temperature fell" against Everson 1989 before the voiceover** (well known; not seen in the abstracts read).
- **Tripp**: 201 h, 1959, Times Square booth, March of Dimes, cobwebs/spiders in shoes, mice/kittens, flames from a drawer (thought it a test),
  doubted he was Peter Tripp, stimulants for the last 66 h (Dement blamed Ritalin), payola conviction — kept. **Cut** (unverifiable):
  "venomous", "screaming", "doctor as undertaker", "suit of worms", Louis Jolyon West's role, how long he slept after.
- **Gardner**: 17, San Diego, science-fair project, from Dec 28 1963, 264 h ≈ 11 days (Jan 8 1964), no stimulants, Ross + Dement, pinball,
  serial 7s stopped at 65, moody/clumsy day 3, hallucinating day 5 (Ross 1965), ≈ 14 h recovery sleep, later insomnia ("karmic payback",
  NPR 2017), Guinness no longer accepts the record. **Cut**: friends' names, street sign → person / Paul Lowe, "14 h 40 min", Guinness year.
- **FFI**: Lugaresi 1986 (53-year-old man, Bologna), relatives with the same illness, mediodorsal/anterior thalamus, gene (PRNP D178N)
  found **1992** (Medori), agrypnia excitata, mean survival ≈ 18 months (wide range). "Dead within ~9 months" and the name "Silvano" → cut;
  "does the insomnia itself kill?" presented as unknown. Framing fix: Ethan can't reach it; not contagious, not caused by sleep loss.
- **Fix protocol**: "90-minute caffeine delay" (no evidence, 2024 review), "NSDR flush", "1 °C core drop triggers glymphatic switch" →
  replaced by: caffeine cut-off (Drake 2013: 400 mg 6 h before bed → > 1 h less sleep, unnoticed); warm bath/shower 1–2 h before bed
  (Haghayegh 2019: ≈ 9 min faster); 10-min nap (Brooks & Lack 2006); fixed wake time + morning light (social jetlag, Wittmann 2006).

## Expansion (user: "expand to ~40 min"), all checked 2026-11-05
- Ch 3: dolphins sleep one hemisphere at a time, often one eye open (Mukhametov & Supin, 1970s; Lyamin et al. review) · great
  frigatebirds sleep in flight ≈ 41 min/day, bouts ≈ 11 s, one or both hemispheres; on land "more than half the day" (Rattenborg
  et al. 2016 *Nat Commun* 7:12468) · first-night effect, 35 people, left hemisphere on watch (Tamaki et al. 2016 *Curr Biol*
  26:1190) · AAA Foundation: ≈ 21 % of fatal crashes involve a drowsy driver (Tefft 2014); dashcam ≈ 9.5 % of crashes, ~8× official
  figures (AAA 2018) · PVT lapse = reaction ≥ 500 ms (Basner & Dinges).
- Ch 4: Ethan check-in uses Ross 1965 observations · Everson et al. 1989 *Sleep* 12:13 (more food, weight loss, > 2× energy use,
  tail/paw lesions, death 11–32 days); temperature fall: Rechtschaffen et al. 1989 *Sleep* 12:68 · Vaccaro … Rogulja 2020 *Cell*
  181:1307 (flies: gut ROS, antioxidants → normal lifespan; mice gut ROS) · Prather et al. 2015 *Sleep* 38:1353 (164 adults,
  ≤ 6 h ≈ 4× more colds).
- Ch 5: Dement 1960 *Science* 131:1705 (dream deprivation, up to 30 awakenings on the last night, REM rebound, controls) ·
  Kleitman once stayed awake 180 h (UChicago obituary 1999; no date given).
- Ch 6: Gulevich et al. 1966: recovery deep sleep rose only modestly, no more than after ~100 h ("big rebound" claims cut).
- Ch 8: Van Dongen et al. 2003 (6 h × 14 nights ≈ 2 nights awake, unaware) · Kitamura et al. 2016 *Sci Rep* 6:35812 (1 h debt ≈ 4
  days to recover) · IARC night shift Group 2A (2007, 2019 Vol. 124; evidence limited, hazard not risk) · Walker et al. 2002
  *Neuron* 35:205 (≈ 20 % faster after sleep, no gain awake).
- The Rechtschaffen open item is closed (Everson 1989 abstract confirms).

## Spec items changed to fit the channel / user rules
- **Hook**: no free photo of Tripp or his booth → real 1950s Times Square (LOC, PD) + a Flow still of a glass booth ("Illustration · AI image")
  → `ai-content: yes`. Gardner has real 1964 newspaper photos (Commons, PD).
- **Real photos found** (Commons, licence from each file page): Gardner ×3 (PD), Walker (CC BY-SA 4.0), Loftus (CC BY-SA 3.0), Tononi
  (PD, tiny), Times Square 1952/1953 (PD), Chernobyl (CC BY-SA 2.0, IAEA), Three Mile Island (PD, DOE), Exxon Valdez cleanup (PD, check tag),
  glymphatic schematic (PD, Iliff), brain coronal slice (CC BY 2.5, Beal). **None free**: Tripp, Dement, Nedergaard, Cirelli, Lugaresi,
  West, Dawson → name cards.
- **Skits**: voices only (`tools/dialogue.mjs`), no mouth animation; tags `[wry humor]` / `[playful]` / `[urgent]`.
- **Biometric panel numbers** (BPM, HRV, "adenosine 68 %") → cut; the hours-awake clock replaces it.
- **Palette**: blue vs orange + ✓/✗ (the bible's red/green/cyan scheme adapted).

## Sources
Dawson & Reid 1997 *Nature* 388:235 · Thomas et al. 2000 *J Sleep Res* 9:335 (+ Part II, 48/72 h) · Van Dongen et al. 2003 *Sleep* 26:117 ·
Yoo et al. 2007 *Curr Biol* 17:R877 · Yoo et al. 2007 *Nat Neurosci* 10:385 · Spiegel et al. 2004 *Ann Intern Med* 141:846 · Borbély 1982 ·
BioNumbers (SCN cell count) · Gujar et al. 2011 *J Neurosci* 31:4466 · Venkatraman et al. 2007 *Sleep* 30:603 · Goldstein-Piekarski et al.
2015 *J Neurosci* 35:10135 · Krause et al. 2019 *J Neurosci* 39:2291 · Human Rights Watch 2005 (Begin's memoir) · Frenda et al. 2016 *PNAS*
113:2047 · Vyazovskiy et al. 2011 *Nature* 472:443 · Nir et al. 2017 *Nat Med* 23:1474 · Britannica (Chernobyl), History.com (TMI), NTSB via
Wikipedia (Exxon Valdez) · Bellesi et al. 2017 *J Neurosci* 37:5263 + ScienceAlert · Rechtschaffen et al. 1983 *Science* 221:182; Everson et
al. 1989 *Sleep* 12:13 · Wikipedia + Gizmodo (Peter Tripp) · Patrick & Gilbert 1896 *Psychol Rev* 3:469 · Ross 1965 *Arch Neurol* 12:399;
Gulevich, Dement & Johnson 1966 *Arch Gen Psychiatry* 15:29; NPR 2017 + 2024 (Gardner) · Lugaresi et al. 1986 *NEJM* 315:997; Medori et
al. 1992 *NEJM* 326:444; JNNP review (survival) · Xie et al. 2013 *Science* 342:373 · Miao et al. 2024 *Nat Neurosci* + UK DRI news ·
Shokri-Kojori et al. 2018 *PNAS* 115:4483 + NIH news · Drake et al. 2013 *J Clin Sleep Med* 9:1195 · Haghayegh et al. 2019 *Sleep Med Rev*
46:124 · Brooks & Lack 2006 *Sleep* 29:831 · Wittmann et al. 2006 *Chronobiol Int* 23:497.
