# Story review — 05 America ("The Entire History of America in 60 Minutes")

Reviewed 2026-11-23 with the `story-review` skill, the channel voice file (`tools/yt-skills/voices/quill-and-kingdom.md`)
and `QuillAndKingdom/docs/VIDEO-RULES.md`. **Source: the user's script `HistoryOfAmerica.md` (kept untouched).**
Edited script: `Story Script.txt`. The user asked to start the VO straight away ("start the VO, bgm, and start the film
and finish it"), so the script-OK stop was skipped; the user should read `Story Script.txt` (edits after VO = re-voice
only those chapters).

Note: the user's draft follows the beats of Ziro History's "The Entire History of AMERICA in 56 minutes" (the reference
video the user asked us to follow). Our edited wording is our own (VIDEO-RULES §8: never copy their wording).

## Scores (out of 10)
| # | Check | Original | Final | Notes |
|---|---|---|---|---|
| 1 | Hook (hookscore ÷ 10) | 3 (28 WEAK) | **8** (83 STRONG) | "You could have watched America almost die in 1776. 6 days left, 2,400 men, 1 frozen river. Victory or death. You'd never guess what came next. Why?" |
| 2 | Promise | 8 | **9** | America + 1776 in sentence 1; the five near-death moments + the one question by ~1:30 |
| 3 | Turn by 0:45 | 7 | **8** | straight into the Delaware crossing, then "fast forward" |
| 4 | Open loops | 9 | **9** | the five near-deaths; "Remember that letter" (Franklin); the 1787 IOU (→ 1860 → Antietam → ending); the river (→ ending) |
| 5 | One idea per beat | 8 | **8** | each paragraph = a map, scene, stat card or archival image |
| 6 | Pacing | 6 | **8** | 10,600 → 9,421 spoken words (≈60 min at 156 wpm); 25 chapters ≈ 2.4 min each |
| 7 | Payoff | 7 | **9** | ch. 24 answers the question in three parts: the land, luck and gambles (with their bills), the argument |
| 8 | Close | 5 | **9** | two spoken comment asks + a Cuban-missile end-screen pitch removed (comment question goes in the description, VIDEO-RULES §5); ends on the river, then one line teasing 06 Mongols |
| 9 | Voice fit | 7 | **8** | plainer words, 7 wry lines (none about deaths), each side's memory (Thanksgiving / Day of Mourning; Native nations in the Revolution; Louisiana land) |
| 10 | Facts | 6 | **9** | ~35 claims corrected or hedged (list below) |
| | **Total** | **66** | **85** | |

## Hooks scored (`hookscore.py`; all candidates in `hooks.txt`, `hooks2.txt`, `hooks3.txt`)
| Hook | Score |
|---|---|
| **You could have watched America almost die in 1776. 6 days left, 2,400 men, 1 frozen river. Victory or death. You'd never guess what came next. Why?** | **83 STRONG** ✅ |
| …1 frozen river. Some lost everything. You'd never guess who won. Why? | 85 (rejected: misleading — America won) |
| You'd have bet against America in 1776. 6 days to live. 2,400 freezing men. Most lost everything… | 84 (rejected: untrue) |
| …Most bet against them. You'd never guess why they lost. Why? | 80 (rejected: muddled) |
| You could stand on the frozen river where America nearly died… | 76 |
| Six days. That was all the time left on the clock. On the night of December 25, 1776… (original) | 28 |
"1 frozen river" / "6 days" are digits for the scorer; Azure says "one", "six".

## Fact changes (STRICT gate)
- "Within 125 years, overtake the British Empire as richest economy" → "By the 1870s, the largest economy on Earth".
- Beringia "wider than Texas" → "hundreds of miles wide"; "15,000 years ago" → "at least fifteen thousand years ago, and possibly much earlier".
- Cahokia "20,000, larger than London" → "perhaps ten to twenty thousand, by some estimates as big as London"; Monks Mound base "wider than" → "about as big as" the Great Pyramid's.
- Franklin "studied their alliance" → his 1751 letter; Columbus "died insisting he was right" → "never accepted that he hadn't".
- "90 percent died within a century; the single greatest loss" → "estimates vary… as much as ninety percent within about a century and a half… by some measures, one of the greatest".
- Jamestown: "two-thirds dead within eight months" → "by the next January, only about thirty-eight were still alive"; "four centuries later" skull → 2012 dig.
- 1619: "seized from a Portuguese slave ship… bought for provisions" kept, named the White Lion, quoted "twenty and odd".
- Squanto "sold in Europe" → "sold in Spain"; Thanksgiving + National Day of Mourning (since 1970) side by side.
- 1664 "renamed it without firing a shot" → the Dutch governor gave it up without a fight; "150 years of salutary neglect" → "for decades… one British politician later called it".
- "war doubled the debt" → "nearly doubled"; Tea Party "$1.7 million… roughly sixty men… by moonlight" → "by one modern estimate, over a million dollars", group size dropped.
- Lexington "roughly seventy" → "about seventy-seven"; 273 = "killed, wounded or gone missing".
- Paine "bankrupt corset-maker… barely a year" → failed corset-maker and tax officer, "just over a year"; "120,000 in three months; proportionally the greatest bestseller" → "Paine claimed over a hundred thousand… historians argue over the numbers".
- Franklin "hang together" → "is supposed to have said… nobody wrote it down at the time".
- "32,000… largest amphibious invasion until D-Day" → "the biggest force it had ever sent overseas"; Washington "never led more than a few hundred" → "never led a large army in battle"; "20,000 → fewer than 3,000" → "a few thousand".
- Trenton "45 minutes" → "about an hour"; Yorktown "force-marched 450 miles" → "hundreds of miles"; "World Turned Upside Down" → "by tradition".
- George III quote → "according to the painter Benjamin West".
- Convention "nailed the windows shut, armed guards" → "met in secret, with the windows shut".
- Louisiana "greatest real estate heist in history" → "one of the greatest land deals" + whose land it was; Sacagawea "guided" → interpreted; Dolley Madison "portrait under her arm" → "making sure… was saved"; Key "back of an envelope" → "back of a letter".
- Comment break removed; replaced with the Haiti point (US recognised Haiti only in 1862).
- "Jackson ignored the court" → "Jackson did nothing to enforce the ruling. Georgia ignored it." "Manifest Destiny" now defined (newspaper editor, 1840s) before use.
- Mexican Cession "nearly half its territory… parts of Colorado and Wyoming" → "about half of the land it had claimed, counting Texas"; Lincoln "condemned the war" → "challenged the president over how the war began".
- Enslaved people's value "greater than every railroad, factory and bank" → "more than all the railroads and factories".
- Antietam "nineteen-year-old Ohio farm boy… 23,000 dead or mutilated" → "a young Union soldier… about twenty-three thousand dead, wounded or missing".
- Pickett "half never walked back; the Confederacy never recovered" → "about half killed, wounded or captured; Lee never invaded the North again".
- Civil War deaths "more than WWI, WWII, Korea and Vietnam combined" → "roughly as many as in all the country's other wars put together".
- "1865: behind Britain, France and Germany" (Germany didn't exist until 1871) → "Britain was the workshop of the world".
- "Within three decades, more track than all of Europe" → "more railroad track than any other country"; "six months → six days" → "months → about a week".
- Carnegie "more steel than the entire British Empire" → "by 1900… more than all of Britain"; "By 1900 more steel than Britain and Germany combined" → "more steel than any other country"; 1898 "ten-week war" → "a short war".
- "Pinkerton armies hired to gun down strikers" → "companies sometimes hired private guards to break strikes by force".
- "Army 17th in the world in Dec 1941, smaller than Romania's" → "two years earlier, by one common count, around seventeenth".
- Liberty ships "one every day" → "by 1943, about three a day"; Omaha "2,400 killed" → "at least two thousand casualties"; Manhattan Project "hidden in New Mexico" → sites across the country, lab at Los Alamos; Oppenheimer quote → "years later… said".
- "Better than European royalty" line cut; TV "forty million living rooms… first time in history" → "television brought the pictures into homes".
- Vietnam "first war the US ever lost" → "widely seen as"; Saigon "roof of the embassy" → rooftops "including the U.S. embassy"; Moon "one-fifth of everyone alive" → "about one in every six".
- Oil embargo "gas prices quadrupled overnight" → "the price of oil quadrupled"; Reagan "already bankrupt Soviet Union" → "a Soviet economy that was already struggling".
- "Out of garages poured the PC and the global Internet" → "American companies turned the personal computer and the internet into everyday tools"; Fukuyama "book" → essay.
- Flight 93 "almost certainly saving the Capitol" → "short of its target… most likely the Capitol or the White House"; Kabul: the Taliban took the country as the last troops were leaving (not after).
- COVID "killed more than one million Americans" (in 2020) → "over the next few years".
- Present day: "military investing more than the next nine countries" → "bigger than the next several countries combined".
- **Added** (so the user's Trump thumbnail matches the film): 2016 election of Donald Trump with supporters' and opponents' views side by side; he lost 2020 to Joe Biden; the January 6 crowd were his supporters; he won again in 2024, the first non-consecutive second term since the 1890s (Grover Cleveland).

## Re-check before the final render
1. Ch. 23 "as we record this, in late 2026": no new event named after the 2024 election.
2. Next-country tease = **06 Mongol Empire** (Stories/ order).
