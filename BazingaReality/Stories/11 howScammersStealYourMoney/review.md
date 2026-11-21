# Story review — How Scammers Steal Your Money (bible → v1)

Skill: `tools/yt-skills/story-review` + `yt-script`. Channel voice: `tools/yt-skills/voices/bazinga-reality.md`.
Original kept untouched: `howScammersStealYourMoney.md` (the user's production bible: research log, source tables,
hook + 8 chapters written out, 5,912 words ≈ 42 min).
Master script: `script-beats.md` → `scripts/gen-scripts.py` → `voiceover script.txt` (narrator, tagged, `# SKIT n` markers),
`skits.txt` (8 skits, `dialogue.mjs` format), `Story Script.txt` (plain).
v1: **4,422 narrator words (232 lines) + 8 skits (469 words)** → estimate ≈ 33.4 min (Story 10 shipped at 33:51).
The drop from 5,912 words comes from cutting unverified details and overclaims, not from cutting chapters.

## Score

| # | Check | Bible | v1 | What changed |
|---|---|---|---|---|
| 1 | **Hook** (`hookscore.py` ÷ 10) | 4.0 (40 WEAK) | **8.6 (86 STRONG)** | Bible opened with a 40-word scene-setter ("In October 2023, a woman named…"). New: "You'd never lose fifty thousand dollars to a phone call. A money columnist did. In five hours. So how do scammers actually steal your money?" — the title question, "you" first, a real number. |
| 2 | **Promise** | 7 | **9** | The hook asks the title word for word; the close asks it again and answers it. |
| 3 | **Turn** by 0:45 | 6 | **9** | "We're going to open their playbook, page by page… and at the end, three simple rules." The PLAYBOOK binder (8 tabs) is the spine; each chapter is one page. |
| 4 | **Open loops** | 9 | **9** | Kept the bible's strong chapter-end teasers, shortened. Chapter 1 plants "SECRET = DANGER", paid off in Rule 3. |
| 5 | **One idea per beat** | 5 | **9** | Bible paragraphs carried 4–6 ideas each; now one line + one ON SCREEN note. |
| 6 | **Pacing** | 6 | **8** | Long lists cut (seven principles kept as seven one-line cards); a skit per chapter; technical jargon (peel chains, OTC brokers, Developer Tools, F12) cut. |
| 7 | **Payoff** | 7 | **9** | "So, how do scammers steal your money?" answered in four lines (levers → panic → small yes → fake proof → isolation), then the three rules. |
| 8 | **Close** | 5 | **9** | Bible closed with three asks + a wrong runtime ("forty-one-minute documentary"). Now: one pointer to Stories 07 + 09, the three rules in one line, subscribe. |
| 9 | **Voice fit** | 6 | **9** | Calm, wry, second person; dropped "psychological predator", "dark genius", "masterclass", "devastating", "staggering", "horrifying", "untouchable", "unbreakable". No caps/stretched spoken words (gen-scripts.py; "caller ID" is the only flag, Azure reads it fine). |
| 10 | **Facts** | 3 | **9** | Many fixes, below. Every number traces to a source. |
| | **Total** | **58** | **88.6** | Target ≥ 85 ✅ |

## Hooks tried (`hookscore.py`, digits for the scorer)

| Score | Hook |
|---|---|
| **86 STRONG** ✅ | You'd never lose $50,000 to a phone call. A money columnist did, in 5 hours. So how do scammers actually steal your money? |
| 92 STRONG | You'd never lose $50,000 to a phone call. Neither did she, until she did. So how… (unclear who "she" is when heard cold) |
| 86 STRONG | You think only gullible people get scammed. A bank CEO lost $47 million. How do scammers steal your money before you notice? ("lost" is wrong: Hanes embezzled it) |
| 85 STRONG | You could lose $50,000 to one phone call and never see it coming. A money columnist did. How do scammers actually steal your money? |
| 74 STRONG | You think you'd never hand a stranger $50,000 in a shoebox. A money columnist did. How do scammers steal your money? |
| 56 WORKABLE | A financial advice columnist put $50,000 in a shoebox and handed it to a stranger. Could you be next? … |
| 40 WEAK (bible) | In October 2023, a woman named Charlotte Cowles walked into her bank in New York City and withdrew fifty thousand dollars… |

## Fact fixes (bible → v1)

- **Cowles**: "forty-eight hours" → **about five hours on the phone, one day (31 Oct 2023)**. "Nine bank accounts, four credit
  cards, vehicles and real estate" → **22 bank accounts, nine vehicles, four properties, > $3 million wired abroad**. "Laptops" →
  **$8,000 of MacBooks and iPads**. "Passenger window of a stranger's SUV" → **the back window of a car outside her home**.
  Added (sourced): badge number, home address + last four SSN digits, warrants in Maryland and Texas, car near the Mexican border
  "with blood and drugs in the trunk", "don't tell anyone, everyone is a suspect", she reported it. **Cut** (not found): hundred-
  dollar bills, taped box, "official government badge numbers and spoofed caller IDs", son "two years old", "watching her house",
  "phone and home bugged", "forbade her from speaking to her husband", "new government-protected identity", "federal reserve locker".
- **Lea, Fischer & Evans 2009**: "victims not less educated; heaviest losses to engineers, doctors, executives" and "illusion of
  invulnerability" → **not found** → replaced with what the report says: interviews, text-mining of scam letters, their own
  simulated scam; "greedy/gullible" labels unhelpful; no decision-error measure separated victims from non-victims; victims often
  hid it from family for fear of being told off. "Seventy years of research prove the smarter you are, the more dangerous" → cut.
- **Stajano & Wilson**: Wilson is a magician / con-trick expert from BBC's *The Real Hustle* (not "a researcher"). The seven
  principles kept (Distraction, Social Compliance, Herd, Dishonesty, Kindness, Need and Greed, Time). Tech report 2009, CACM 2011.
- **Lustig**: kept 1925, the newspaper story, the forger, Deputy Director-General of the Ministry of Posts and Telegraphs, an
  expensive hotel, André Poisson (wanted into the top business circle), the "underpaid official" bribe, ≈ 70,000 francs (hedged
  "by one account"), left for Austria, Poisson too ashamed to report, 1935 counterfeiting arrest in New York, rope escape,
  recaptured in Pittsburgh, Alcatraz. **Fixed**: the second attempt **failed** (police were told; he fled to America); the escape
  used a rope, not bedsheets. **Cut** (not in the source read): May, six dealers, Hôtel de Crillon, 7,000 tons, the tower tour,
  Poisson's wife, train to Vienna with a suitcase, agent Peter Rubano. *(Smithsonian pages returned 403; Wikipedia used.)*
- **Loewenstein 1996**: kept the visceral-factors idea (attention narrows, time horizon shrinks). **Cut**: "two competing systems",
  "heart rate from seventy-two past one hundred and ten", "Loewenstein's research proved maternal fear… cortisol".
- **Fear-then-relief**: the bible named it without a source → **Dolinski & Nawrat 1998** (*J Exp Soc Psychol* 34:27, five
  experiments). Described without the unverified percentages.
- **Silent pause**: "machine handing you off to a psychological predator… three seconds" → "many scam calls start that way;
  automated dialers call lots of numbers at once" (hedged).
- **Modic & Lea 2013**: "74 % / 30 % / 33 %" and "n = 284 students" → **not found** in any source (sample size differs between
  sources) → cut; kept: 14 scenarios, "most had fallen for at least one scam at some level, at least finding one believable",
  the four factors (authority, social influence, self-control, need for consistency). Foot-in-the-door → **Freedman & Fraser 1966**.
- **"Corrupt teller" cover story**: kept as a typical script (hypothetical) + the sourced FBI line "don't tell anyone".
  "Scam centers literally coach victims…" and "keep the phone connected in your coat pocket" kept only in Rule 2 as things real
  banks never ask.
- **Phantom Hacker**: IC3 PSA **29 Sept 2023** (not "October, San Francisco office"); three phases confirmed; "almost half the
  victims over 60, two thirds of losses" added; Robert Tripp's quote replaced with the confirmed wording ("The criminals are using
  the victims' own attentiveness against them"). Tech support losses updated to **2025: ≈ $2.13 B** (FBI IC3 2025). The page-
  editing trick hedged ("security researchers describe a common trick"); F12, command prompt, "Moscow / Beijing", Razer Gold,
  "cryptographic magnetic security voucher" cut. FTC quote on gift cards added.
- **FBI numbers**: updated to the **2025 IC3 report** (released April 2026): ≈ $20.9 B total, investment fraud ≈ $8.6 B. The bible's
  2024 figures ($16.6 B, $6.57 B, $1.46 B) were correct for 2024.
- **Age**: "#1 age group losing money is 30–49" → **2023: ages 30–49 filed the most crypto-investment complaints; over-60s lost the
  most money** (both said).
- **Whitty 2013**: "seven-stage model", "rewires dopamine and oxytocin circuits", "hired models on video calls" → cut; kept: 20
  interviews, grooming before any money request, stages, the near-win effect.
- **Pig butchering mechanics** (wrong-number text, fake app, small withdrawal allowed, fee to withdraw) kept as the typical pattern,
  as hypothetical "you" beats, no invented numbers beyond the example amounts. "Truman Show platform", "Bloomberg tickers" cut.
- **Hanes**: kept CEO of Heartland Tri-State Bank, Elkhart, Kansas; church, investment club, daughter's college savings; 11 wires,
  May–July 2023, $47.1 M; bank closed July 2023; 293 months (Aug 2024). **Fixed**: the $12 M — he **asked his neighbour to lend it,
  and was refused** (Bloomberg). **Cut**: "Sunday school teacher", Kansas/American Bankers Association roles, "fifty-three",
  "wiping out shareholders" (≈ $9 M shareholder loss is reported; not needed).
- **Money trail**: Griffin & Mei: "4,200+ addresses" → **addresses from more than 4,000 victims**; **at least $75.3 B to exchanges,
  Jan 2020–Feb 2024**; "84 % in Tether" → not confirmed from the paper → "much of it moved through Tether" + Tether disputed the
  study; Tron detail attributed to "other trackers" (TRM Labs). "Ten-minute blockchain wash", "peel chains", "OTC brokers in Dubai",
  gift-card "70–80 cents", "within thirty seconds" → cut (unsourced).
- **Recovery scams**: kept (FTC warning). "Mary Aiken", "suckers lists" → cut. **Shame**: "the vast majority never report" → AARP
  2025 survey: 21 % told local police, 14 % told the FBI or FTC; FTC estimate of up to $195.9 B true cost in 2024.
- **Compounds**: "over 200,000 people trafficked (UNODC 2025)" → **UN Human Rights Office, Aug 2023: at least 120,000 in Myanmar
  and ≈ 100,000 in Cambodia may be held** (credible estimates). "Sixteen-hour shifts, racks of twenty phones, departments,
  electroshock, resold for $10–30k" → cut; kept fake job ads, passports taken, threats/beatings/torture (OHCHR report).
- **Deepfakes**: "600 % between February and July 2024 (Inflection Point 2025)" → **UNODC October 2024 report, Feb–June 2024,
  monitored criminal Telegram channels and forums**; > 10 deepfake software providers added. "AI needs as little as 3 seconds" →
  attributed to **McAfee's 2023 test (85 % match)**.
- **Arup**: kept Jan 2024, Hong Kong, message from the "UK finance chief", video call of deepfaked colleagues, 15 transfers, 5
  accounts, HK$200 M ≈ US$25 M, found on checking with head office. **Fixed**: Greig's quote → "technology-enhanced social
  engineering… none of our systems were compromised" (WEF). **Cut**: "hologram", "helped design the Sydney Opera House",
  "suspected phishing first", employee's gender (reports differ).
- **Takedowns**: "March 2025, FBI recovered $8 M" → recovered ≈ $8 M (reported Nov 2024), court ordered it shared among investors.
  "Operation HAECHI freed thousands of trafficked workers" → **HAECHI V (2024): ≈ 5,500 arrests, > $400 M seized, 40+ countries**.
  "Tether freeze function" → cut (not checked).
- **Rules**: "adrenaline clears in several minutes", "breaks one hundred percent of spoofing", "shuts down ninety-nine percent of
  every scam on Earth" → cut; "take ten minutes, let the alarm calm down" is advice, not a science claim. Family safe word →
  attributed to the FBI's advice. Third-Brain Rule tied to the sourced Exeter finding (victims hid it).
- **Close**: "forty-one-minute documentary" (Story 07 is 37:01) → no runtime.

## Spec items changed to fit the channel / user rules
- **Spine**: the scammer's PLAYBOOK binder (8 tabs = 8 chapters), torn up at the end.
- **Cast**: the bible names Ethan + Pink Brain → kept the names; Ethan gets a new look for this story (fresh-lead rule). Trump
  (host) in every scene. Skits: voices only (`tools/dialogue.mjs`), no mouth animation.
- **Real photos to look for** (Commons, licence from each file page): Eiffel Tower 1920s (PD), Victor Lustig mugshot (likely PD,
  US government), Alcatraz (PD). No free photos expected for Cowles, Hanes, Greig → name/case cards.
- **Flow stills**: hook shoe box, scam compound (generic, no real place) → "Illustration · AI image" → `ai-content: yes`.
- **Skits**: kept the bible's eight jokes, shortened to four lines each, plain words.
- **Palette**: blue vs orange + ✓/✗ (no red/green meaning).

## Sources
Cowles: Deseret News 2024-02-16 + ABC7 NY 2024-02-19 (relaying The Cut, Feb 2024) · FBI IC3 Internet Crime Report 2025 (April
2026; via CyberScoop, The Record, Nextgov) and 2024 (April 2025) · GASA & Feedzai, Global State of Scams 2025 · Lea, Fischer & Evans
2009, OFT1070 (Exeter ORE / CORE) · Stajano & Wilson 2011, *Commun ACM* 54(3):70 (UCAM-CL-TR-754) · Wikipedia, Victor Lustig (citing
Smithsonian, Sandford 2021) · Loewenstein 1996, *Organ Behav Hum Decis Process* 65:272 · Dolinski & Nawrat 1998, *J Exp Soc Psychol*
34:27 · Modic & Lea 2013, SSRN 2364464 / *J Appl Soc Psychol* 43(10) · Freedman & Fraser 1966, *J Pers Soc Psychol* 4:195 · FBI IC3
PSA230929 (29 Sept 2023) + FBI San Francisco advisory (Oct 2023, news reprints) · FTC consumer advice (gift cards, recovery scams) ·
Whitty 2013, *Br J Criminol* 53(4):665 · DOJ District of Kansas, 19 Aug 2024 (Hanes sentence) + Bloomberg 2023-09-27 ($12 M request)
+ Fortune / The Register Nov 2024 (≈ $8 M recovered) · Griffin & Mei 2024, SSRN 4742235 (via Fortune, American Banker) + TRM Labs
(Tron) · AARP Fraud Awareness Survey 2025 · FTC estimate of 2024 fraud cost (via PYMNTS) · OHCHR, Aug 2023 (scam centres) · UNODC,
Oct 2024 (Transnational organized crime and the convergence of cyber-enabled fraud…) · McAfee, "Artificial Imposters", May 2023 ·
SCMP / CNN (Arup) + World Economic Forum interview with Rob Greig · INTERPOL, HAECHI V (Nov 2024).
