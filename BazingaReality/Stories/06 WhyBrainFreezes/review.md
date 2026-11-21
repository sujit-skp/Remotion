# Story review — Why Your Brain Freezes When Someone Compliments You (spec → v1)

Skill: `tools/yt-skills/story-review` + `yt-script`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept untouched: `WhyYourBrainFreezes.md` (the user's production package).
Master script: `script-beats.md` → `voiceover script.txt` (tags) and `Story Script.txt` (plain) generated from it.
v1: 1,992 words ≈ 12–13 min.

## Score

| # | Check | Spec | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 4 (37 WEAK) | **9 (86 STRONG)** | The spec opened on a scene ("Someone looks Ethan dead in the eye…") with no question and no stakes. The new hook asks the title's question, names the reflex, names a real study and asks what it costs. |
| 2 | **Promise** | 7 | **9** | First sentence is the title question; the scene that proves it follows straight after. |
| 3 | **Turn by 0:45** | 7 | **9** | Roadmap (four switches, the cost, the two-second trick) lands at ~1:30. The spec's version was 4 long paragraphs; now it's a short build with one picture per switch. |
| 4 | **Open loops** | 8 | **9** | Kept "But wait, what if he knows…", "why does it feel so physical?"; added "here's the strange part" (the crossfire), "it went further" (choosing critics), "what does it actually cost you?". |
| 5 | **One idea per beat** | 8 | **9** | Every line has an ON SCREEN beat. |
| 6 | **Pacing** | 7 | **8** | Long paragraphs split; repetition cut; the 4 studies spaced ~2 min apart. 1,992 words is inside 10–15 min. |
| 7 | **Payoff** | 8 | **9** | The hook question is answered in one line at the end ("guarding its map, dodging a contract, hiding from a spotlight, bracing for a but") + the trophy callback. "What does it cost?" gets its own section. |
| 8 | **Close** | 5 | **8** | The spec ended on a teaser for a doorway-effect video (#19) that doesn't exist on the channel yet. Now: one pointer to Story 05 (a real, related video) + one subscribe ask. The doorway effect is noted as a possible next story. |
| 9 | **Voice fit** | 7 | **9** | "Most destructive communication habit in modern history", "ruthless", "landmark" toned down; no banned words; no all-caps spoken words ("BUT" → "but"). |
| 10 | **Facts** | 4 | **9** | Several attributions and numbers in the spec were wrong or invented — see below. |
| | **Total** | **65** | **88** | Target ≥ 80 ✅ |

## Hook used (user's choice, 2026-10-17)
> Why does a compliment make you freeze? Why do you list three of your own mistakes before you can even stop yourself? A 1992 Texas lab finally found out... and the cost might surprise you.

`hookscore.py`: **56 WORKABLE** (specificity 96, address 100, stakes 100, curiosity 75, brevity 23 — 36 words vs the 9–24 band).
The user's wording replaces the 86-point version below; it reads more naturally and still names the cost, which the "What it costs" section pays off.

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **86 STRONG** ✅ | Why does a compliment make you freeze? You list three mistakes before you can stop. A 1992 Texas lab found why. What does it cost? |
| 86 STRONG | Why does praise make you freeze? You list three mistakes before you can stop. A 1992 Texas lab found why. What does it cost you? |
| 85 STRONG | Why does a compliment make you freeze? You list three mistakes before you can stop. In 1992, William Swann found why. What does it cost you? |
| 82 STRONG | Why does a compliment make you freeze? You list three mistakes before you can stop yourself. A 1992 Texas lab found why. What does that reflex cost you? |
| 67 WORKABLE | Why does a compliment make your face burn? You list three mistakes and argue them out of it. A 1992 Texas lab found why. But what does that reflex cost you? |
| 37 WEAK (spec) | Someone looks Ethan dead in the eye and says, "You did an amazing job on that project." Now, logically, this is a victory… |

Formula: The Question. It fits because the title is the question, and the viewer who deflects praise wants the reason. "1992 Texas lab" = Swann, Stein-Seroussi & Giesler (1992) and Swann, Hixon & De La Ronde (1992), both at UT Austin.

## Fact fixes (spec → v1)
- **"Within 400 milliseconds"** and **"the prefrontal cortex takes 1.5–2 seconds to come online"**: no source; removed. The two-second pause is now a practical rule ("the slower, thinking part of your brain needs a moment"), not a measured constant.
- **Waterloo 2017**: the paper is Kille, **Eibach**, Wood & **Holmes** (2017, *JESP*) — not "Kille, Forest & Wood". It did not measure an "anxiety spike": low-self-esteem people reacted less positively to a partner's compliment (felt less good, less secure), and felt better when prompted to think about it abstractly. Wording matches now, and the abstract-thinking result became the bonus tip.
- **Fear of positive evaluation** is Justin Weeks's construct (Weeks, Heimberg & Rodebaugh 2008), not a Waterloo finding; credited correctly.
- **"2008 Baylor fMRI (Chiu et al.)"**: that paper (*Neuron* 57:463) is about self-responses in the cingulate cortex in autism, not praise or social status. Removed. Switch 3 now rests on real sources: the evolutionary social-rank account of fear of positive evaluation (Gilbert 2001; Weeks & Howell 2012), Keltner & Buswell (1997) on embarrassment as appeasement, and Dijk, de Jong & Peters (2009) on blushing being judged favourably.
- **Swann**: "rated evaluators as less accurate and less trustworthy" → "rated glowing feedback as less accurate than criticism" (Swann et al. 1987, "cognitive–affective crossfire", which also found they still *felt* better — added as "their gut smiled, their head called it wrong"). The partner-choice finding (Swann et al. 1992) is kept, hedged as "many". "Flipped that assumption upside down" → "complicated that picture".
- **Brummelman 2014 (PNAS)**: it measured challenge-seeking, not anxiety. "Their anxiety spiked" removed; the finding (adults give more inflated praise to low-SE kids; inflated praise made low-SE kids avoid challenges) is stated as found.
- **Pavlovian conditioning / amygdala**: stated as an explanation by analogy ("the same way Pavlov's dogs learned"), not a measured study about compliment sandwiches.
- **"Eight-word override"**: the line has nine words; the count is dropped.
- **"99% of human history" / "tribes of 50 to 150"**: softened to "most of human history… small groups".

## Added research (real, cited)
- Swann, Griffin, Predmore & Gaines (1987), *JPSP* 52:881–889 — the cognitive–affective crossfire.
- Swann, Hixon & De La Ronde (1992), *Psychological Science* 3:118–121 — married people with negative self-views were more committed to spouses who saw them negatively.
- Mueller & Dweck (1998), *JPSP* 75:33–52 — praise for intelligence → easier problems, less persistence, more misreported scores.
- Keltner & Buswell (1997), *Psychological Bulletin* 122:250–270 — embarrassment as appeasement.
- Dijk, de Jong & Peters (2009), *Emotion* 9:287–291 — blushing after a mishap is judged favourably.
- Zhao & Epley (2021), *Psychological Science* 32:239–256 — givers underestimate how good compliments make people feel.

## Sources (for Package.md)
- Swann (1983), in *Psychological Perspectives on the Self*, Vol. 2 — self-verification.
- Swann, Stein-Seroussi & Giesler (1992), *JPSP* 62:392–401 — "Why people self-verify".
- Swann, Hixon & De La Ronde (1992), *Psychological Science* 3:118–121.
- Swann, Griffin, Predmore & Gaines (1987), *JPSP* 52:881–889.
- Kille, Eibach, Wood & Holmes (2017), *Journal of Experimental Social Psychology* 68:40–49.
- Weeks, Heimberg & Rodebaugh (2008), *Journal of Anxiety Disorders* 22:44–55 — Fear of Positive Evaluation Scale.
- Weeks & Howell (2012), *Cognitive Behaviour Therapy* 41:83–95 — bivalent fear of evaluation model.
- Gilbert (2001), *Psychiatric Clinics of North America* 24:723–751 — evolution and social anxiety (social rank).
- Keltner & Buswell (1997), *Psychological Bulletin* 122:250–270.
- Dijk, de Jong & Peters (2009), *Emotion* 9:287–291.
- Brummelman, Thomaes, Orobio de Castro, Overbeek & Bushman (2014), *PNAS* — inflated praise and low self-esteem.
- Mueller & Dweck (1998), *JPSP* 75:33–52.
- Zhao & Epley (2021), *Psychological Science* 32:239–256.

## Spec items changed to fit the channel rules (BazingaReality/CLAUDE.md)
- **Look**: the spec's dark slate `#0F111A` background, white 6-px stick strokes and neon palette → the channel's bright sets, adult Toon characters with thin 2-px outlines and the colour-blind-friendly palette (blue vs orange + ✓/✗, not red vs green).
- **Music**: the spec's 7 BGM zones are dropped — the channel uses voice + SFX only (decided 2026-10-09).
- **SFX**: heavy cues (klaxon, record scratch, anvil, door slam) used at most once per ~30–45 s; most cues light (pops, swipes, dings, ticks). Built from the existing library + `synth.py`.
- **No talking mouths, no screaming**: the Brain's "IT'S A TRAP!" is a sign, quoted lines are speech bubbles.
- **Nothing told by subtitle**: only chapter banners, study cards, short labels.
- **Thumbnails** follow the channel rules (logo top-left, 8K PNG); the spec's four concepts are the starting point.
- **Shorts**: the spec's three Short scripts are kept for step 9 (re-scored, voiced separately).
