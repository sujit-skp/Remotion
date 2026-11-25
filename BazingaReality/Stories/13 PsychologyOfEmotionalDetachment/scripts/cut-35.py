"""Story 13: trim the voiceover to ~35 min (user, 2026-11-25: "it was supposed to be 35 minutes").

  python -I -X utf8 scripts/cut-35.py      (from the story folder)

Input: `voiceover script (full 48 min).txt` (the word-for-word script). Output: `voiceover script.txt` + `cuts.md`.
Rule: only DELETE — whole lines (by line number in the full script) or a clause inside a line (TRIM: exact text removed).
No word is added or reworded. Repetition goes first, and lines the source check flagged (research.md) where a cut fixes them.
"""
import re
from pathlib import Path

S = Path(__file__).resolve().parents[1]
full = (S / "voiceover script (full 48 min).txt").read_text(encoding="utf8").splitlines()

CUT = {
    # SEG 0 hook
    6, 12, 17, 20, 29, 31, 45, 48, 55, 56, 57, 58,
    # SEG 1 Cyberball (84 = "the exact same alarm … broken bone", not in the paper)
    72, 80, 84, 87, 88,
    # SEG 2 low/high road
    103, 104, 105, 109,
    # SEG 3 remote
    124, 127, 130, 137, 138,
    # SEG 5 suppression (173/177 overstate Butler 2003; 176 repeat)
    173, 176, 177, 181, 182,
    # SEG 6 hatch / glass
    186, 200, 201, 204, 210, 218,
    # SEG 7 approval tax
    224, 228, 235, 238, 239, 240, 241, 242, 243, 251,
    # SEG 8 last word
    258, 261, 263, 264, 269, 270, 271, 273, 286, 293,
    # SEG 9 contagion
    304, 306, 309, 310, 314, 319, 321,
    # SEG 10 outcome addiction
    340, 341, 347, 348, 350, 351, 352,
    # SEG 11-12 pulse check, target
    364, 367, 374,
    # SEG 13-14 law one
    401, 402, 403, 411, 419, 420,
    # SEG 15 law two (469 = "exact same region you strengthen", unsupported)
    431, 434, 436, 446, 461, 466, 468, 469, 471, 473,
    # SEG 16-17 law three (495-497 "longitudinal … weeks later", 499 "brain's chemistry": not what the studies measured)
    481, 489, 490, 495, 496, 497, 499, 502, 503, 504, 506, 507, 508, 515, 516,
    # SEG 18 law four
    525, 529, 533, 547, 553, 559, 562,
    # SEG 19 law five
    571, 579, 580, 581, 588, 589, 604, 610, 613, 616,
    # SEG 20-23 scenarios
    620, 641, 669, 670, 680, 692,
    # SEG 24-25 dark price
    699, 703, 723, 733, 734, 735, 740, 741,
    # SEG 26-27 return + CTA
    768, 769, 776, 785, 789,
}
TRIM = {
    7: " a stranger leaving a smug comment under something you worked on for three weeks,",
    18: " rehearsing sharper comebacks, checking your phone just to see if three little typing dots appeared,",
    40: "spikes their stress hormones and ",  # Butler 2003 measured blood pressure only
    98: " a sarcastic smirk, a raised voice, a passive-aggressive message,",
    174: ["And here is the part that surprised even the researchers: the", " too"],  # it was their prediction
    575: " one of the most heavily validated concepts in modern psychology:",
    653: " Your D A C C lights up with abandonment pain.",
    745: " a man who spent decades as a literal slave before becoming",  # "decades" undocumented
    786: ", and when you scroll through the comments, you will see thousands of people quietly cutting the exact same cord tonight",
}
FIX_CASE = {174: ("The blood pressure", None)}

out, log = [], []
for n, line in enumerate(full, 1):
    if n in CUT:
        assert line.startswith("["), (n, line)
        log.append(f"- L{n} CUT: {re.sub(r'^\[[^\]]+\]\s*', '', line)}")
        continue
    if n in TRIM:
        parts = TRIM[n] if isinstance(TRIM[n], list) else [TRIM[n]]
        new = line
        for p in parts:
            assert p in new, (n, p)
            new = new.replace(p, "", 1)
        if n == 174:
            new = new.replace("] The blood", "] The blood").replace("] the blood", "] The blood")
        if n == 575:
            new = new.replace("formalized Internal", "formalized Internal")
        new = re.sub(r"\s+", " ", new).replace(" ,", ",").replace(" .", ".")
        log.append(f"- L{n} TRIM: removed “{' … '.join(p.strip() for p in parts)}” → {re.sub(r'^\[[^\]]+\]\s*', '', new)}")
        line = new
    out.append(line)

# collapse runs of blank lines left by cut paragraphs; drop empty segments' extra blanks
text = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).strip() + "\n"
(S / "voiceover script.txt").write_text(text, encoding="utf8")
words = lambda t: len(" ".join(re.sub(r"^\[[^\]]+\]\s*", "", l) for l in t.splitlines() if l.startswith("[")).split())
w_full, w_new = words("\n".join(full)), words(text)
(S / "cuts.md").write_text(
    "# Story 13 — cuts to reach ~35 min (2026-11-25)\n\n"
    f"Full script {w_full} words (~{w_full / 153:.0f} min at the measured 153 wpm) → {w_new} words (~{w_new / 153:.1f} min).\n"
    "Only deletions: no word added or reworded. Full version kept in `voiceover script (full 48 min).txt`; the user's\n"
    "story file is untouched. Line numbers refer to the full script.\n\n" + "\n".join(log) + "\n", encoding="utf8")
print(f"{w_full} → {w_new} words · cut {w_full - w_new} · ≈ {w_new / 153:.1f} min at 153 wpm · {len(CUT)} lines cut, {len(TRIM)} trimmed")
