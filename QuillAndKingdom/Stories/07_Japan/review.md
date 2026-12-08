# Story review — 07 Japan ("The Entire History of Japan in N Minutes")

Reviewed 2026-12-03 with the `story-review` skill, the channel voice file (`tools/yt-skills/voices/quill-and-kingdom.md`)
and `QuillAndKingdom/docs/VIDEO-RULES.md`. **Source: the user's draft `japan.md` (kept untouched)**, a forensic
analysis of Ziro History's "The Entire History of Japan in 50 minutes" plus a remake script. Edited script:
`Story Script.txt`. The user asked to go straight to the voiceover ("you can start with VO"), so the script-OK stop
was skipped; edits after the VO = re-voice only those chapters.

The draft's spine is kept: **four reinventions + the quiet fifth test**, the 1281 *kamikaze* plant paid off in 1944,
the 1889 constitution's supreme-command clause paid off in the 1930s, Shotoku's "harmony" (604) paid off by Reiwa (2019),
and the 1853 shore as the bookend. The wording is our own (VIDEO-RULES §8).

## Scores (out of 10)
| # | Check | Original | Final | Notes |
|---|---|---|---|---|
| 1 | Hook (hookscore ÷ 10) | 3 (29 WEAK) | **8** (84 STRONG) | "You could have watched the samurai world start to die in 1853. 4 black ships, swords against cannons. You'd never guess what came next. Why?" |
| 2 | Promise | 8 | **9** | Japan + 1853 in sentence 1; the four reinventions + four questions by ~1:45 |
| 3 | Turn by 0:45 | 7 | **8** | straight onto Perry's ships, then the 52 / 88 / 92 / 115-year whiplash |
| 4 | Open loops | 9 | **9** | four reinventions counted out loud; kamikaze (1281 → 1944); the 1889 clause (→ 1931–36); "harmony" (604 → Reiwa); the 1853 shore (→ ending) |
| 5 | One idea per beat | 7 | **8** | each paragraph = a map, scene, stat card or archival image; SFX/VISUAL cues removed from the spoken text |
| 6 | Pacing | 4 | **8** | ~9,640 → 6,666 spoken words (≈ 43–44 min at ~152 wpm, inside the 40–45 min rule); 17 chapters ≈ 2.6 min each |
| 7 | Payoff | 8 | **9** | ch. 16 answers the question (not by staying the same; what it borrowed and what each reinvention cost) |
| 8 | Close | 4 | **9** | removed the mid-film "tell me in the comments" break, the closing two-question comment ask and the "click the deep dive" pitch (comment question goes in the description, VIDEO-RULES §5); ends on the empty classroom + one line teasing 08 China |
| 9 | Voice fit | 6 | **8** | hype words cut ("annihilate", "mathematically breaks every rule", "jaw-dropping", the Game of Thrones line); 10 wry lines, none about deaths; each side's memory (Korea 1592 and 1910–45, Kanto massacre of Koreans, Nanjing with attributed figures, comfort women, the atomic-bomb debate, Article 9 supporters vs critics) |
| 10 | Facts | 5 | **9** | ~50 claims corrected, hedged or cut (list below); present day checked online 2026-12-03 |
| | **Total** | **61** | **85** | |

## Hooks scored (`hookscore.py`; all candidates in `hooks.txt`, `hooks2.txt`)
| Hook | Score |
|---|---|
| **You could have watched the samurai world start to die in 1853. 4 black ships, swords against cannons. You'd never guess what came next. Why?** | **84 STRONG** ✅ |
| You could have watched Japan's old world die in 1853. 4 black ships, 2 centuries behind locked doors, swords against cannons… | 81 |
| You could have stood on this shore in 1853 and watched Japan's old world die… How? | 80 |
| You'd never guess what 4 black ships did to Japan in 1853. Swords against cannons. 92 years later, it lay in ashes… | 72 |
| You could have watched Japan risk everything 4 times. Mongol fleets, black ships, atomic bombs… | 71 |
| 4 black ships, 1 frightened coast, swords against cannons… | 60 |
| At dawn on July 8, 1853, a fisherman… (original) | 29 |
"4 black ships" is a digit for the scorer; Azure says "four".

## Fact changes (STRICT gate) — sources in `research.md`
- Fisherman who "had no word for" steamships, temple bells, samurai racing to beaches, "four rows of cannons", "open your doors or we will blow them off the hinges" — invented colour; cut. Kept: four ships, two of them steamers, Fillmore's letter, the name "black ships".
- "Annihilate the Russian Empire" (1905) → beat Russia at sea; "66 cities" → more than sixty; "No nation in history climbed this high…" cut.
- "Voluntarily lock itself away for 250 years" → two centuries (sakoku c. 1639–1853).
- "Nearly 7,000 islands" → more than 14,000 (GSI recount, 2023); "same footprint as Germany or California" → a little bigger than Germany; 1,500 quakes → "by one common count… people feel".
- "Land bridges linking the islands to mainland Asia" → seas lower, crossing much shorter; mammoths dropped.
- Jomon "longer than Egypt, Greece, Rome, medieval Europe and the modern world combined" (those overlap) → about twice as long as all the time since the first pharaohs.
- Yayoi "around 300 BCE… ended overnight" → by around 300 BCE, perhaps much earlier; "overnight" cut.
- Himiko: "with blending political cunning and spiritual dread… thirty rival states" trimmed to what the Records of Wei say; "nearly 1,800 years" mystery kept as "Nobody knows where Yamatai was".
- Daisen Kofun "nearly 500 m" → about 486 m; "engineers estimate thousands of workers for 15 years" → one Japanese building company (Obayashi, 1985): 2,000 workers a day, over 15 years.
- "Oldest continuous hereditary monarchy in human history" → "by most counts"; "Every European royal line has shattered" cut.
- Shotoku: "issued" → "is said to have issued" (authorship debated); "a principle that would echo" kept as a plant.
- Tang missions "fleets of young scholars… copy everything" → missions to Sui/Tang China; the calendar and city-planning list trimmed.
- Todai-ji "the largest wooden building on planet Earth… devoured virtually all of Japan's bronze… brink of collapse" → for centuries among the biggest wooden buildings; huge amounts of bronze and gold; strained the country.
- Genji "1,000-page… six hundred years before Shakespeare" → often called the world's first novel, more than five hundred years before Shakespeare was born (c. 1008 vs 1564).
- Antoku "two-year-old… seven-year-old" → a small child; six years old at Dan-no-ura (born 1178, died 1185); the drowning told as the Tale of the Heike tells it.
- Kamakura "500 km away" → far to the east; "the main reason the monarchy survived" → one big reason.
- Bushido "wouldn't be written down for another four hundred years" → written up much later, mostly in peacetime, made famous around 1900 (Nitobe).
- Mongol envoys "beheaded on the beach" → later envoys were executed (1275, 1279); "poisoned arrows" and the "laughing phalanxes" cut; 1274 storm → "tradition says" (historians debate it); 30,000 → "by common estimates"; 4,000 ships / 140,000 → "traditional figures… historians think smaller"; "seven brutal weeks" → about two months.
- Onin War "two armies totaling roughly 200,000" cut; Sengoku "130 years" → more than a century; Game of Thrones line cut.
- Tanegashima: duck shot out of the air, "within twelve months", "more firearms than any nation in Europe within thirty years" → the story goes; guns made by the thousands within decades; "by some accounts" as many as any nation in Europe (Perrin's claim, disputed).
- Okehazama "25,000 vs 2,500… under an hour… head on a spear" → an army many times bigger; storm; Yoshimoto killed.
- Nagashino "3,000 gunners… rotating volleys… mowed down in minutes" → the famous account; historians argue about the details.
- Mount Hiei "every living soul" → by the chronicles' account, thousands, including women and children.
- Hideyoshi "200 km… five blistering days" → far to the west; marched back in little more than a week; sandal-warming and "Monkey" → legend.
- Korea 1592 "iron-spiked turtle ships… hundreds of thousands perished for nothing" → armoured turtle ships; the war wrecked much of Korea; Koreans remember it as one of the worst disasters in their history.
- Ieyasu "executing his own wife and eldest son" → by the traditional account, obeying an order that his eldest son must die; Sekigahara "30,000 dead" cut.
- **Alternate attendance was Ieyasu's** → made law under his grandson (Iemitsu, 1635).
- "The only major society to voluntarily walk away from gunpowder" (Perrin, disputed) → guns kept under tight control and faded from daily life.
- Shimabara "37,000" → tens of thousands; fumi-e "refusal meant crucifixion" → could mean torture or death.
- Dejima "barely the size of two football fields" cut; Korea via Tsushima added.
- "250 years of peace… zero wars" → more than two hundred years without a major war; Edo "largest metropolis on Earth… dwarfing London and Paris" → possibly the biggest city in the world; literacy "40% of men" → "by one well-known estimate… by the 1860s".
- Mid-film comment break removed.
- Perry "fired thunderous blank broadsides… 200-year-old bronze cannons… nine warships" → handed over the letter, returned in early 1854 with a bigger squadron; Japan opened two ports.
- Kagoshima "flattened… in a single afternoon… forty-eight hours" → bombarded in 1863, much of the town burned; Choshu forts smashed by a four-nation fleet in 1864.
- "The most audacious top-down revolution in human history" → Reinvention number three.
- Banking "from Wall Street and London" → banks (generic); army "drilled like Prussia's" → French and then German lines.
- Emperor "publicly ate beef, breaking a thousand-year taboo" → was served beef, a meat taboo centuries old.
- Satsuma Rebellion "30,000… Gatling guns… teenage farm boys… six months" → tens of thousands; conscript army; eight months.
- "Electrified capital" cut; "Asia's first modern constitution" → first in East Asia (the Ottoman constitution of 1876 came first).
- Tsushima "dreadnoughts… 21 ships in forty-eight hours" → most of the Russian fleet sunk or captured in two days, for three torpedo boats ("dreadnought" did not exist until 1906).
- Tsar's "racist contempt" cut; Korea 1910–45 given Korea's memory (land, language, names).
- Kanto "four endless minutes… 38,000 in fifteen minutes… roughly 140,000 dead" → around 38,000 at the clothing depot; more than 100,000 dead (current estimate ~105,000); the killing of Koreans "by many estimates thousands", plus Chinese workers.
- Mukden "puppet empire three times the size of Japan" cut; Feb 26 "murdered three top cabinet ministers" → killed senior statesmen.
- Nanjing → Chinese government's 300,000, historians' range, denial by a few in Japan; comfort women added.
- "America's economy roughly ten times larger" cut; Yamamoto's words → "is reported to have warned".
- Pearl Harbor "353… eighteen warships" → more than 350 planes; eight battleships sunk or damaged; about 2,400 killed.
- Singapore "in one week… 80,000" → surrendered February 1942, tens of thousands captured.
- Midway "fourth went under by evening… elite pilots died with them" → three carriers in a few minutes, a fourth hit later that day.
- Saipan "clutching their own babies" → hundreds of civilians jumped from cliffs.
- Tokyo raid "canals literally boiled… 300+ B-29s" → about 300 B-29s; around 100,000 dead, "by many estimates the deadliest single air raid".
- Hiroshima "70,000 evaporated" → tens of thousands at once, ~140,000 by the end of 1945; the debate over the bombs and the survivors' "never again" added.
- Emperor's "formal, high-pitched voice" cut; Asian deaths "tens of millions" → China alone, estimates well over ten million.
- "**For the very first time… a foreign army was about to step onto Japanese soil**" was wrong (the Mongols landed in 1274 and 1281) → first time Japan would be occupied by a foreign army.
- MacArthur "zero weapons" cut; Hirohito's 1946 statement "broadcast… renouncing his divinity" → a New Year statement widely read as giving up any claim to be a living god.
- Article 9 "never again offensive forces" → never to keep forces for war; Self-Defense Forces and the long argument added.
- Shinkansen "Nothing in America or Europe came close" cut; "every teenager on Earth" → teenagers everywhere.
- Bubble "few square kilometres" cut; Nikkei regained its 1989 peak in 2024 added; Kobe "over 6,000" kept; sarin details trimmed.
- 2011 "nudged the main island east by eight feet" cut; "40 metres high" → ran about forty metres up the land in places; "no looting, no mob panic" → the world noticed the queues.
- "More adult diapers sold than baby diapers" → as far back as 2011, one big Japanese maker (Unicharm) said so; "a third or more lost by 2100" cut; 2025 births lowest since records began (1899) added.
- "One of the largest economic powerhouses… cleanest, safest metropolises humanity has ever built" → one of the largest economies; cities among the safest. Japan vs India ranking deliberately not stated (IMF vintages disagree, 2026).
- **Added** (so the user's thumbnails match the film): Sanae Takaichi, first woman prime minister (Oct 2025); February 2026 election, LDP more than two thirds of the lower house on its own; her long support for constitutional revision incl. Article 9, with supporters' and critics' views; her Nov 2025 G20 Johannesburg meeting with Narendra Modi.
- Reiwa "the exact same word Prince Shotoku inked" → the government translates it "beautiful harmony"; the name comes from the Man'yōshū; its second character, wa, is the "harmony" of Shotoku's first article.
- Closing comment ask and "click the Meiji deep dive" removed; ends with one line teasing 08 China.

## Re-check before the final render
1. Ch. 15 "as we record this, at the end of 2026": nothing newer than Nov 2026 named; re-check Takaichi is still PM on render day.
2. Ch. 16 last line teases 08 China — change (and re-voice one line) if the next film is a different country.
