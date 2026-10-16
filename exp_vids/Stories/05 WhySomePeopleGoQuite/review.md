# Story review — Why Some People Go Quiet When They're Hurt (spec → v1)

Skill: `tools/yt-skills/story-review` + `yt-script`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept untouched: `Why Some People Go Quiet When They're Hurt.md` (the user's production spec).
Master script: `script-beats.md` → `voiceover script.txt` (tags) and `Story Script.txt` (plain) generated from it.
v1: 2,189 words ≈ 13 min at Story 04's pace (167 words/min incl. capped pauses).

## Score

| # | Check | Spec | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 4 (41 WEAK) | **8 (84 STRONG)** | Opened with "In our last video…" (a callback is not a hook; it loses new viewers). New hook asks the title's question in second person and names the cost (below). |
| 2 | **Promise** | 7 | **9** | First sentence is the title's question; "What does it cost?" is answered in the poker-face and demand-withdraw sections. |
| 3 | **Turn by 0:45** | 8 | **9** | The sequel callback moved after the hook; "we flip the camera around" at ~0:20; roadmap at ~1:20. |
| 4 | **Open loops** | 8 | **9** | Kept "Which raises a frustrating question", "what costs more"; added "you have to look much further back", "even in babies", "Gottman tricked couples mid-argument". |
| 5 | **One idea per beat** | 8 | **9** | Every line has an ON SCREEN beat; invented on-screen numbers (138 BPM, "35% memory") dropped. |
| 6 | **Pacing** | 7 | **8** | Duplicate re-hook ("Which raises another question") and filler cut; long lines split. 13 min is inside the channel's 10–15. |
| 7 | **Payoff** | 9 | **9** | 3 fixes + the 3:14 callback where Ethan actually sends the message. |
| 8 | **Close** | 6 | **8** | Spec closed with two asks; now the Part 1 pointer is an end-screen line and one subscribe ask. |
| 9 | **Voice fit** | 8 | **9** | Second person, wry; no banned words; no all-caps or stretched spoken words. |
| 10 | **Facts** | 5 | **9** | See fact fixes below — several claims in the spec overstated or mis-attributed the studies. |
| | **Total** | **70** | **87** | Target ≥ 80 ✅ |

## Hooks tried (`hookscore.py`)

| Score | Hook |
|---|---|
| **84 STRONG** ✅ | Why do you go silent when you're hurt, and never say why? You look calm. But lab sensors caught your heart racing past 100. What does it cost? |
| 88 STRONG | …But 1988 sensors caught your heart past 130. What does it cost? *(rejected: "130" overstates Gottman's data and "1988 sensors" sounds unnatural)* |
| 82 STRONG | …You look calm, but your heart is racing past 100. So what does it cost you? |
| 78 STRONG | Why can't you speak when you're hurt? You look calm. But 1988 lab sensors caught your heart racing past 130. What does that cost you? |
| 77 STRONG | Why do you go quiet when you're hurt, even when you want to talk? A 1988 lab found out. But what does that silence cost you? |
| 55 WORKABLE | They read your message. Typed three dots. Deleted them. Went silent. Why? … |
| 41 WEAK (spec) | In our last video, we watched what happens in your brain when someone leaves your message on Seen. It hurts like a physical injury. But what if we flip the camera around? |

Formula: The Question. It fits because the title is the question, and the viewer who goes quiet (or loves someone who does) wants the reason.

## Fact fixes (spec → v1)
- **Love lab**: the spec put the 1988 lab at the University of Washington with heart rates "130 or higher". Gottman & Levenson's couples work ran through the 1980s (Illinois/Indiana/Berkeley, then UW); the recorded finding is heart rates over ~100 bpm in flooded stonewallers. Now: "In the 1980s… often shot past one hundred". Added Gottman's ~85% of stonewallers are men (Gottman 1994).
- **1996 PET study** (Rauch, van der Kolk et al.): volunteers were **PTSD patients** hearing scripts of their own trauma — the spec said "volunteers". Now stated, and the everyday version is hedged ("many researchers think a milder version…").
- **Poker face**: Gross & Levenson (1993) found suppression raised sympathetic activation (blood vessels constricting, more palm sweat) — the spec's "significantly higher cardiovascular stress" was close; wording now matches the measures. The memory cost is from Richards & Gross (2000), not Butler 2003; Butler et al. (2003) found the **partner's** blood pressure rose. The invented "35%" is gone.
- **Polyvagal theory**: contested; added one hedge line ("Scientists still argue about the details… the freeze response itself is real"). "Million-year-old circuit" → "very old circuit".
- **20-minute rule**: framed as Gottman's advice (break ≥ 20 min), not a measured "metabolize" constant.
- **Eye contact**: hedged ("tends to stir the amygdala… especially in people who are already anxious"); "words come back ten times faster" (invented) removed.

## Added research (real, cited)
- Sroufe & Waters (1977) — avoidant-looking infants kept playing at reunion but their heart rates rose too (*Merrill-Palmer Quarterly*, "Heart rate as a convergent measure…").
- Gottman's "magazine break" — couples told the equipment needed fixing read magazines ~30 min; on resuming, heart rates were lower and the talk more positive (Gottman & Silver, *The Seven Principles for Making Marriage Work*, 1999).
- Kircanski, Lieberman & Craske (2012), *Psychological Science* — spider-fearful people who labelled their fear near a tarantula had lower skin-conductance responses a week later.

## Sources (for Package.md)
- Levenson & Gottman (1983, 1985), *JPSP* — physiological linkage; Gottman & Levenson (1988) "The social psychophysiology of marriage".
- Gottman (1994), *What Predicts Divorce?* / *Why Marriages Succeed or Fail* — stonewalling, flooding (DPA), ~85% male stonewallers, 100 bpm rule of thumb, 20-minute breaks.
- Rauch, van der Kolk et al. (1996), *Archives of General Psychiatry* 53:380–387 — PET, script-driven imagery; amygdala ↑, Broca's area ↓.
- van der Kolk (2014), *The Body Keeps the Score* — "speechless terror".
- Gross & Levenson (1993), *JPSP* 64:970–986; Gross & Levenson (1997), *J. Abnormal Psychology*.
- Richards & Gross (2000), *JPSP* 79:410–424 — suppression impairs memory.
- Butler, Egloff, Wilhelm, Smith, Erickson & Gross (2003), *Emotion* 3:48–67.
- Porges (1995, 2011) — polyvagal theory (contested; e.g. Grossman & Taylor 2007 critiques).
- Sroufe & Waters (1977), *Merrill-Palmer Quarterly* 23:3–27.
- Lieberman et al. (2007), *Psychological Science* 18:421–428 — affect labelling, RVLPFC ↑, amygdala ↓.
- Kircanski, Lieberman & Craske (2012), *Psychological Science* 23:1086–1091.
- Christensen & Heavey (1990); Schrodt et al. (2014) — demand-withdraw.
