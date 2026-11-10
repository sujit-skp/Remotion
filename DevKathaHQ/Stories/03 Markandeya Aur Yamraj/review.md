# Story Review – 03 Markandeya Aur Yamraj (मार्कण्डेय और यमराज)

Claude picked and wrote this story (the user asked for "a new story for Dev Katha"), so there is no user original. The review scores the first draft against the final.
Checked with `tools/yt-skills/story-review/SKILL.md` and `tools/yt-skills/voices/dev-katha-hq.md`.

## 1. Hooks (`hookscore.py`)

| # | Hook | Spec | Addr | Stake | Cur | Brev | Verdict |
|---|---|---|---|---|---|---|---|
| Draft | क्या आप जानते हैं कि जिस बालक की उम्र सिर्फ़ 16 साल लिखी थी, उसे बचाने के लिए महादेव ने स्वयं यमराज को क्यों रोका? | 62 | 76 | 62 | 93 | 93 | 71 WORKABLE |
| **Winner** | **क्या आप जानते हैं कि 16 साल के एक बालक के लिए महादेव ने मृत्यु के देवता यमराज को ही क्यों गिरा दिया?** | 90 | 76 | 88 | 76 | 100 | **82 STRONG** |
| 3 | क्या आप जानते हैं कि मौत से कभी न हारने वाले यमराज 16 साल के एक बालक के सामने क्यों हार गए? | 78 | 76 | 100 | 76 | 100 | 82 STRONG (rejected: Yama was struck down by Shiva, not beaten by the boy) |
| 4 | आपकी उम्र अगर सिर्फ़ 16 साल लिखी हो, और मौत खुद लेने आए, तो क्या भक्ति आपको बचा सकती है? | 56 | 96 | 62 | 76 | 100 | 69 WORKABLE |
| 5 | आप सोचिए, 16 साल का एक बालक, सामने यमराज का पाश, और महादेव शिवलिंग से क्यों प्रकट हुए? | 84 | 76 | 62 | 59 | 100 | 69 WORKABLE |
| 6 | ज़्यादातर लोग जानते हैं कि मृत्यु को कोई नहीं रोक सकता, लेकिन क्या आप जानते हैं… | 62 | 46 | 62 | 100 | 79 | 60 WORKABLE |
| (tested) | क्या आप जानते हैं, आपके महादेव ने 16 साल के… | — | 96 | — | — | — | 84 (rejected: "आपके महादेव" sounds unnatural) |

## 2. Rubric

| # | Check | Draft | Final | Note |
|---|---|:-:|:-:|---|
| 1 | Hook | 7 | 8 | 71 → 82 STRONG |
| 2 | Promise | 9 | 10 | Scene 1 = the title question (Shiva vs Yama for a 16-year-old) |
| 3 | Turn ≤ 0:45 | 8 | 10 | Title card after scene 2 (~0:15); scene 5 starts the katha (~0:40) |
| 4 | Open loops | 7 | 10 | Shiva's two-son riddle (sc 15–17), parents' hidden fear (31–33), Yama arrives (44), noose on the linga (55), "how will the world run without Yama?" (63) |
| 5 | One idea per beat | 9 | 10 | 78 beats, 6–29 words, avg 18.7 |
| 6 | Pacing | 8 | 9 | 2,326 words ≈ 16.4 min (user asked for 15+); the second half adds new places (pralaya, cosmos) and a new loop at sc 72 |
| 7 | Payoff | 7 | 10 | Scene 75 answers the hook explicitly |
| 8 | Close | 9 | 10 | One jaikara + one ask, scene 78 only |
| 9 | Voice fit | 9 | 9 | Spoken Hindi, reverent; Yama shown as dutiful, never evil |
| 10 | Facts | 8 | 9 | Unsourced bits cut (see below) |
| | **Total** | **81** | **95** | |

## 3. Fact edits
- Cut: "धरती पर किसी की मृत्यु नहीं हो रही थी" (not in the sources) → the devas worry about the balance of creation; they asked Shiva to revive Yama (sourced).
- Cut: "स्वयंभू" for the linga (not sourced).
- Hedged as tradition: Markandeya Purana and the Mahamrityunjaya Stotra linked to Markandeya; Thirukkadaiyur as the place.
- The mother is not named (sources disagree), only "ऋषि मृकण्डु की धर्मपत्नी".

## 4. Lengthened to 16+ min (2026-11-06)
- Added the sourced sequel from Srimad Bhagavatam 12.8–12.10 (Indra's test, Nara-Narayana, the pralaya, the infant on the banyan leaf, Shiva–Parvati's boons): 48 new beats. Scene 5 now promises it ("और अमर होकर उसने प्रलय में ऐसा क्या देखा?"), scene 72 opens it, the conclusion ties both halves ("जिस बालक की आयु केवल सोलह वर्ष लिखी थी, वही सृष्टि के प्रलय का साक्षी बना").
- Demand check: see plan.md.
