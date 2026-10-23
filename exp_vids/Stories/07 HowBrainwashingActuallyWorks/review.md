# Story review — How Brainwashing Actually Works (package → v1)

Skill: `tools/yt-skills/story-review` + `yt-script`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept untouched: `How Brainwashing Actually Works.md` (the user's production package).
Master script: `script-beats.md` → `voiceover script.txt` (narrator, tagged), `skits.txt` (8 skits for
`tools/dialogue.mjs`), `Story Script.txt` (plain).
v1: **5,814 spoken words, 284 lines ≈ 40.7 min** with short pauses (user: full 41 min, no cuts).

## Score

| # | Check | Package | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 2.5 (25 WEAK) | **9.5 (95 STRONG)** | The package opened on a 29-word sentence about a memo; payoff words came after ~9 s. New hook: three short lines, "you" first, Milgram's real 26/40, ends on a question the viewer answers about themselves. |
| 2 | **Promise** | 6 | **9** | Title = how brainwashing works. Line 1 challenges "you'd never be brainwashed"; the turn says what worked and promises the four backdoors + a fix. |
| 3 | **Turn by 0:45** | 6 | **9** | The package teased "four hidden backdoors" but never named them. Now named at ~0:50 (Wire, Wipe, Tribe, Small Yes) and used as the spine of every chapter. |
| 4 | **Open loops** | 8 | **9** | Kept the chapter cliffhangers; added "here's the part that surprised everyone" (Schein), "here's the strange part" (Stanford), a halfway re-hook before Asch, "remember this one, you'll need it later" (the ally), the door-lighting device. |
| 5 | **One idea per beat** | 6 | **9** | Scene 13 (275 words on one 25 s visual) and scene 22 split into many beats; every line has an ON SCREEN note. |
| 6 | **Pacing** | 4 | **8** | Chapters 3–8 existed only as an outline; now written in full. Long paragraphs split; one skit every ~4–6 min; chapters 4–6 kept shorter than 1–3. Long for the channel, by the user's choice. |
| 7 | **Payoff** | 5 | **9** | The hook question ("would you stop before 450?") is answered at the end; the four doors get a one-line recap each, with the fix. |
| 8 | **Close** | 7 | **9** | One pointer to an existing video (When You Die, story 02) + one subscribe line. |
| 9 | **Voice fit** | 6 | **9** | Dropped "mystical Oriental sorcery", "genius of that cruelty", "masterclass", "hijack", "darkest experiments in history"; calm, wry, second person; no banned words; no all-caps/stretched spoken words. |
| 10 | **Facts** | 4 | **9** | Many fixes, below. Every number now traces to a named source. |
| | **Total** | **54.5** | **89.5** | Target ≥ 80 ✅ (pipeline target ≥ 85 ✅) |

## Hook used
> You'd never be brainwashed. But in 1961, 26 of 40 ordinary men shocked a stranger at 450 volts. How? And would you stop before 450?

`hookscore.py`: **95 STRONG** (specificity 100, address 96, stakes 100, curiosity 93, brevity 93). Formula: The Statistic,
opened as a challenge to the viewer. The very next line says the shocks were fake and the learner an actor, so nothing misleads.

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **95 STRONG** ✅ | You'd never be brainwashed. But in 1961, 26 of 40 ordinary men shocked a stranger at 450 volts. How? And would you stop before 450? |
| 86 STRONG | You'd never be brainwashed, right? But in 1961, 26 of 40 ordinary men shocked a stranger at 450 volts. Why? Would you stop? |
| 83 STRONG | You'd never be brainwashed, right? But in 1961, 26 out of 40 ordinary men flipped a 450-volt switch on a stranger. How? And would you stop? |
| 76 STRONG | You think you could never be brainwashed. But in 1961, 26 out of 40 ordinary men flipped a 450-volt switch on a stranger. How? |
| 74 STRONG | Your brain has four backdoors. Since 1904, eight experiments found them, and nobody needed drugs or torture. How do they work, and could you stop them? |
| 71 WORKABLE | You'd never confess to a crime you didn't commit. In 1953, American airmen did, on the radio, without a single bruise. How? |
| 45 WEAK | In 1953, the CIA set out to erase a human mind and write a new one. The drugs failed. What actually works is much smaller, and it works on you. |
| 25 WEAK (package) | In April 1953, a classified memorandum landed on a desk in Washington authorizing researchers to find out if a human personality could be erased… |

## Fact fixes (package → v1)
- **MKUltra opener**: "a classified memorandum … authorizing researchers to find out if a personality could be erased and rewritten" and "eight university laboratories and intelligence black sites" → MKUltra approved April 1953 by Dulles; >100 subprojects (149) at universities, hospitals and prisons, often through fronts (1977 Senate hearing).
- **Pavlov**: "a quiet basement lab in the winter of 1904 with a ticking metronome" → Nobel 1904 for digestion; his lab used metronomes among other signals. Flood: "every single conditioned reflex vanished" → some dogs lost learned habits. "Hyper-suggestible blank slate" → attributed to William Sargant's later argument (*Battle for the Mind*, 1957), not to Pavlov.
- **Little Albert**: "permanent phobia in 7 days" → 7 pairings across two sessions a week apart; "humans are only born with two fears" → *Watson believed*…; the heart-rate numbers (72→118 BPM, "past 110") were never measured: removed everywhere (also from the INSIDE panel: it shows arrows, not numbers). "His mother pulled him out" → he left the hospital before any deconditioning.
- **Watson**: "joined J. Walter Thompson in 1921 and rose to VP" → joined after leaving Hopkins (1920), VP by 1924. "Propagandists across Europe and Asia were reading the exact same papers" (invented) → one documented example: the 1940 Nazi film that cut Jewish people together with rats; shown as a text card only.
- **Edward Hunter**: the package placed his article *after* the POW story. It came first (Miami News, 24 Sept 1950, about China's thought reform of its own citizens); order flipped. "Mystical Oriental sorcery" removed.
- **Korean War**: "hundreds signed fabricated germ-warfare confessions" → captured airmen confessed on radio; many prisoners signed peace petitions / wrote for camp papers. "Not a single American escaped" removed (secondary claim). Officers separated, informers, small prizes (cigarettes, fruit): Schein (1956), as retold by Cialdini.
- **Struggle sessions**: the "none of you sleep until Ethan confesses" scene with POW squads is not documented → moved to Lifton's civilian thought-reform prisons (cellmates pushing a confession; "death and rebirth"). "Endorphins flood" removed.
- **Outcome**: added what the package left out: Schein found very few true converts; most collaborated to survive and dropped it at home; most of the 21 eventually returned.
- **"Lifton and Schein proved … every cult uses that exact blueprint"** → Lifton's eight criteria (1961), four of them read out in Ch 7.
- **Ch 3–8 outline** claims fixed before writing: "250,000× tape plays" (no source) → up to 16 hours a day for weeks; Asch "75% deny their own eyes" → ~⅓ of answers, ¾ at least once; Berns "amygdala social pain overrides visual cortex" (inverted) → conforming changed visual-spatial areas, independence raised amygdala activity; Milgram "lethal" → "a switch they believed could kill" + the shocks were fake; Stanford told with the later critiques (instructions to guards, the acting guard, 8612, BBC Prison Study); Festinger "UFO fails to land" kept, plus the people alone at home; Skinner "1953" → 1950s work, variable ratio, slot machines.
- **Removed**: "Can unlock 4,000 watch hours" style claims, the "Switch It Off 2-second neurological override" as a measured constant (now a practical rule), the end-screen "hard bridge" wording.

## Spec items changed to fit the channel / user rules
- **Music**: BGM is ON for this story (user, 2026-10-21, overriding the channel's no-music default): the package's 4 zones, made with `tools/docmusic.py` — `drone` (openers + archive photos), `pulse` (explanations), `cello` (dark reveals), and silence during the 8 skits. Ducked under the voice (pattern: `src/TrickBrain/v2/music.tsx`).
- **Skits**: voices only (`tools/dialogue.mjs`), no mouth animation; 50–100 ms gaps.
- **Real images**: hybrid format (user, 2026-10-21) with public-domain / free-licence photos only; AI images only for thumbnails and one generic scene; no AI video (user). See `assets-needed.md`.
- **Real people**: vectorized portraits from real photos where free ones exist; otherwise name-tagged figures.
- **Palette**: blue vs orange + ✓/✗ instead of red vs green (colour-blind rule).

## Sources (for Package.md)
- Pavlov, I. P. (1927). *Conditioned Reflexes*. Oxford University Press. (Nobel Prize 1904.)
- Sargant, W. (1957). *Battle for the Mind*. Heinemann.
- Watson, J. B., & Rayner, R. (1920). Conditioned emotional reactions. *Journal of Experimental Psychology*, 3(1), 1–14.
- Watson, J. B. (1925). *Behaviorism*. ("Give me a dozen healthy infants…")
- Hunter, E. (1950, Sept 24). "Brain-washing" tactics force Chinese into ranks of Communist Party. *Miami News*.
- Schein, E. H. (1956). The Chinese indoctrination program for prisoners of war. *Psychiatry*, 19, 149–172; Schein, E. H. (1961). *Coercive Persuasion*. Norton.
- Lifton, R. J. (1961). *Thought Reform and the Psychology of Totalism*. Norton.
- US Senate (1977). *Project MKULTRA, the CIA's Program of Research in Behavioral Modification*. Joint hearing.
- Bexton, W. H., Heron, W., & Scott, T. H. (1954). Effects of decreased variation in the sensory environment. *Canadian Journal of Psychology*, 8, 70–76; Heron, W. (1957). The pathology of boredom. *Scientific American*.
- Cameron, D. E. (1956). Psychic driving. *American Journal of Psychiatry*, 112, 502–509.
- Asch, S. E. (1951). Effects of group pressure upon the modification and distortion of judgments; Asch, S. E. (1956). *Psychological Monographs*, 70(9).
- Berns, G. S., et al. (2005). Neurobiological correlates of social conformity and independence during mental rotation. *Biological Psychiatry*, 58, 245–253.
- Eisenberger, N. I., Lieberman, M. D., & Williams, K. D. (2003). Does rejection hurt? *Science*, 302, 290–292.
- Milgram, S. (1963). Behavioral study of obedience. *Journal of Abnormal and Social Psychology*, 67, 371–378; Milgram, S. (1974). *Obedience to Authority*.
- Burger, J. M. (2009). Replicating Milgram. *American Psychologist*, 64, 1–11.
- Haney, C., Banks, W. C., & Zimbardo, P. G. (1973). Interpersonal dynamics in a simulated prison. *Int. J. Criminology & Penology*, 1, 69–97.
- Le Texier, T. (2019). Debunking the Stanford Prison Experiment. *American Psychologist*, 74, 823–839.
- Reicher, S., & Haslam, S. A. (2006). Rethinking the psychology of tyranny: The BBC prison study. *British Journal of Social Psychology*, 45, 1–40.
- Diener, E., Fraser, S. C., Beaman, A. L., & Kelem, R. T. (1976). Effects of deindividuation variables on stealing among Halloween trick-or-treaters. *JPSP*, 33, 178–183.
- Festinger, L., Riecken, H. W., & Schachter, S. (1956). *When Prophecy Fails*. University of Minnesota Press.
- Festinger, L., & Carlsmith, J. M. (1959). Cognitive consequences of forced compliance. *Journal of Abnormal and Social Psychology*, 58, 203–210.
- Aronson, E., & Mills, J. (1959). The effect of severity of initiation on liking for a group. *Journal of Abnormal and Social Psychology*, 59, 177–181.
- Skinner, B. F. (1953). *Science and Human Behavior*; Ferster, C. B., & Skinner, B. F. (1957). *Schedules of Reinforcement*.
- McGuire, W. J. (1961). Resistance to persuasion conferred by active and passive prior refutation. *Journal of Abnormal and Social Psychology*, 63, 326–332.
- Roozenbeek, J., van der Linden, S., Goldberg, B., Rathje, S., & Lewandowsky, S. (2022). Psychological inoculation improves resilience against misinformation on social media. *Science Advances*, 8(34).
- Image credits: `media/archival-credits.json`.
