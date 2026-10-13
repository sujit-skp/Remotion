# Story review: Rapunzel and the Missing Star of the Forest (v1 → v2)

Skill: `tools/yt-skills/story-review`. Channel voice: `tools/yt-skills/voices/cucu-adventures.md`.
The original is kept as `Story Script - original.txt`. The edited script is `Story Script.txt`, in cast format (`SPEAKER (style): line`, `>` on-screen notes).

## Score

| # | Check | v1 | v2 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 4 (38 WEAK) | **8 (75 STRONG)** | The Question + Direct Address: *"What would you do if a talking star fell into your room, and said Rapunzel's whole forest would lose its magic before sunrise?"* The stakes are the story's own and gentle (the forest's magic, not danger). It's followed straight away by Twinkle's crash-landing joke as a cold open. |
| 2 | **Promise** | 6 | **9** | The first sentence names Rapunzel, the star and the forest. In v1 Rapunzel wasn't named until the 5th line. |
| 3 | **Turn** | 5 | **8** | Cut "But before we discover what happened, let me tell you a story…" and tightened the tower set-up. The star lands at ~1:45 (v1: ~2:15). |
| 4 | **Open loops** | 7 | **9** | Every loop is now closed. Twinkle says *why* he fell. The Moonseed "jingles like a tiny bell", which sets up the later *ding… ding…*. Bumble's fear of the dark is resolved (his cave glows with the forest). There's a new re-hook into the last act: "someone was about to find an empty room…" |
| 5 | **One idea per beat** | 8 | **9** | An `[ON SCREEN]` note (`>`) on every beat. Memories and the telling-the-story recap are full-colour picture bubbles. |
| 6 | **Pacing** | 6 | **8** | 2,884 → 2,333 spoken words (~19 → ~17 min). Runs of one-word fragments are joined ("A butterfly. A blue river…", "One golden. One pink…"). The triple ending (sections 6–7 + the question) is trimmed by about half. |
| 7 | **Payoff** | 8 | **9** | The hook's question is answered on screen: the forest is saved just as the sky turns pink. The hair's secret is paid off twice. |
| 8 | **Close** | 4 | **9** | v1 had about 5 morals (Guardian speech, "brave heart never runs out of dreams", "every adventure begins with one step"…), "The end" plus "happily ever after", then a question and "tell your grown-up". v2 says the moral **once** (Rapunzel), sings the song, says goodbye, and makes **one ask**: subscribe. |
| 9 | **Voice fit** | 7 | **9** | Join-in moments: say hello to the forest, knock along, spot the clue, count the sparks 1-2-3, sing Twinkle's song. The scary whispers now fade as soon as the friends hold on to each other (a quick, safe resolution). The Guardian lands kindly instead of only booming. |
| 10 | **Facts / consistency** | 7 | **9** | No new facts are invented. Small story holes are fixed. The hair clue (a blue butterfly) didn't match the blue-mushroom path; now the clue is blue mushrooms. The Hedgehog's "afternoon nap" happened at night; it's now his beauty sleep. The seed "rolled past last night" when it fell tonight. The tower had no door; the door is now a hidden one. "Wicked" is now "naughty". |
| | **Total** | **62** | **87** | Target ≥ 80 met, hook STRONG |

Runtime: 2,333 spoken words ≈ 17:15 at ~145 wpm, with line gaps (section time windows are in the script).

## Hooks tried (`hookscore.py`)

| Score | Formula | Hook |
|---|---|---|
| **75 STRONG** ✅ | The Question | What would you do if a talking star fell into your room, and said Rapunzel's whole forest would lose its magic before sunrise? |
| 73 STRONG (runner-up) | The Question | What would you do if a talking star fell into your room? Rapunzel had 1 night, and 3 kind gifts to find, before the forest lost its magic! |
| 72 STRONG | The Question | What would you do if a tiny talking star crashed into your flowerpot? Rapunzel's did, and before sunrise, the forest would lose its magic! |
| 67 WORKABLE | The Question | Could you help a tiny talking star? It fell into Rapunzel's tower, and before sunrise, the whole Enchanted Forest could lose its magic. But how? |
| 61 WORKABLE | The Question | What if your hair could glow and show you a magic path? Rapunzel never left her tower, until a talking star fell in before sunrise. |
| 40 WEAK | The Question | What if your hair could glow and draw you a magic map? Rapunzel's could… |
| 38 WEAK (v1) | — | Have you ever seen a star fall from the sky? Well, one magical night, a tiny star fell straight into a girl's bedroom. And guess what? That little star could TALK! |
| 33 WEAK | — | TING! A tiny star landed in Rapunzel's flowerpot. "Ow! Terrible landing!"… (kept as the cold-open line after the hook, not as the hook) |

## Changes in short
- Cold-open hook + Twinkle's "I'm a star, not a potato!" joke + title card; the narrator's "let me tell you a story" lead-in is gone.
- The tower set-up is tighter, and Madame Briar is introduced through her own line.
- Twinkle explains his fall (a gust of wind while carrying the Moonseed) and gives the seed's bell-like jingle.
- The Whispering Woods: the whispers fade when the friends go on together, so the scare has a quick, safe resolution.
- Bumble's fear of the dark gets a payoff: the restored forest lights his cave.
- The Guardian's long moral speech is now one line. The single lesson is Rapunzel's: *brave enough to try, kind enough to help, never alone*.
- The ending is merged into one sunrise reunion, a short "ever after" montage, the song as a join-in, a goodbye and a subscribe ask.

## Notes for later steps
- **Title vs story**: the star isn't actually missing (the Moonseed is). At package time, test titles such as "Rapunzel and the Fallen Star" or "Rapunzel and the Lost Moonseed" against the current one with `title.py`. The hook works with any of them.
- **Cast to voice** (`cast.json`): Narrator, Rapunzel (girl), Twinkle (small, grumpy, comic), Madame Briar (adult woman), Hedgehog (fussy old gent), Mother Rabbit, Baby Rabbit (tiny child), Bumble (soft little boy), Guardian (deep, warm, slow-ish but ≥ 130 wpm), CREATURES and FRIENDS groups. Pip is a tweet SFX voice (`sfx`), like Goldie's honks. Map `sad` to `friendly` on every voice.
- New SFX that may be needed in the shared library: star *ting*, tiny bell jingle, magic *whoom*, knock, owl swoop, gentle forest whispers.
