"""10 Taiping: Taiping.md (user's script) -> 'Story Script.txt' (spoken words only) + visuals.md (the notes).

Keeps the user's spoken words, except the FIXES below (strict quality gate: claims that are wrong, disputed or rest on
one popular source are corrected or hedged; each is listed in review.md). Drops the production notes ([VISUAL: ...],
[SFX: ...]) and the markdown (** bold, * italics). Each COLD OPEN / ACT heading becomes a '## N. Title' chapter.

Usage: python -I -X utf8 prep_script.py   (run inside the story folder)
"""
import re

FIXES = [
    # 200-ft breach: one popular source only
    ("the blast will rip a two-hundred-foot breach through Ming-era masonry",
     "the blast will rip a huge breach through Ming-era masonry"),
    ("and dropped it into a sloping rubble ramp two hundred feet wide.",
     "and dropped it into a broad, sloping ramp of rubble."),
    # the tracts: God's name Ye-huo-hua held the 'huo' of Hong's birth name (Spence); the 'quan' claim is not sourced
    ("Even the Chinese characters seemed written directly to him: Liang Fa repeatedly used the character *quan*—\"all\" or "
     "\"whole\"—the exact character Hong had taken in his adult name, Hong Xiuquan. Even his surname *Hong* matched the "
     "biblical character for \"flood.\"",
     "Even the words seemed to call his name. The tracts wrote God's name, Jehovah, as Ye-huo-hua, and huo was the very "
     "character in Hong's birth name, Huoxiu. Out of reverence, he soon changed his name to Hong Xiuquan. And his surname, "
     "Hong, was the word the tracts used for Noah's flood."),
    # the uprising fell on his birthday by the Chinese calendar (born 1 Jan 1814 Gregorian)
    ("On January 11, 1851—Hong Xiuquan's thirty-seventh birthday—",
     "On January 11, 1851—Hong Xiuquan's birthday by the Chinese calendar—"),
    # the Taiping grew their hair and stopped shaving the forehead
    ("Every man in the crowd cut off his braided queue—the mandatory hairstyle",
     "Every man in the crowd turned his back on the braided queue—the shaved forehead and long braid"),
    ("Under Qing law, cutting your queue meant high treason and instant execution.",
     "Under Qing law, refusing the queue meant high treason and instant execution."),
    # Feng died in an ambush, Xiao by a cannon shot at Changsha
    ("—the voice of Jesus—were killed by Qing artillery.", "—the voice of Jesus—were killed in battle."),
    # women sitting state exams is a disputed later legend
    ("Women served in dedicated administrative offices, fought in all-female combat units, and sat for state civil service "
     "exams—where Confucian classics had been scrapped overnight in favor of Hong Xiuquan's annotated Bible and religious tracts.",
     "Women served in dedicated administrative offices and fought in all-female combat units. Even the state's civil "
     "service exams changed: the Confucian classics were scrapped overnight in favor of Hong Xiuquan's annotated Bible "
     "and religious tracts."),
    # Northern Expedition size: estimates vary
    ("Northern Expedition** of roughly twenty to forty thousand soldiers toward Beijing.",
     "Northern Expedition**—by most estimates a few tens of thousands of soldiers—toward Beijing."),
    ("Yang had previously humiliated Wei in public, flogged his relatives, and stripped away his troops.",
     "Yang had previously humiliated Wei in public, punished members of his family, and stripped away his troops."),
    ("Within weeks, Shi Dakai assembled a furious army of one hundred thousand Taiping veterans outside the capital",
     "Within weeks, Shi Dakai assembled a furious army of Taiping veterans—by some accounts a hundred thousand strong—outside the capital"),
    ("This time, the palace guards—including Hong's fierce female bodyguards and surviving loyalists inside the walls—held the gates.",
     "This time, the palace guards and surviving loyalists inside the walls held the gates."),
    ("taking roughly one hundred thousand of the Taiping's finest veterans west",
     "taking the Taiping's finest veterans—by some estimates a hundred thousand or more—west"),
    # Hangzhou fell for good in December 1861
    ("capturing Suzhou and Hangzhou and bearing straight down", "capturing Suzhou and bearing straight down"),
    # no sourced edict 'ordering Queen Victoria to submit'
    ("read Hong's edicts—ordering Queen Victoria to submit to God's Chinese younger brother—",
     "read Hong's edicts—which treated every foreign ruler as a subject of God's Chinese younger brother—"),
    ("Ward had already packed several lifetimes into twenty-eight years—clipper-ship mate, filibuster mercenary in Mexico, "
     "French officer in the Crimea.",
     "Ward had already packed several lifetimes into twenty-eight years—clipper-ship mate, filibuster in Mexico, and, by "
     "some accounts, an officer in the French army in the Crimea."),
    ("where a Taiping bullet tore through Ward's jaw", "where, by most accounts, a Taiping bullet tore through Ward's jaw"),
    # Ward: wounded 21 Sept, died 21 or 22 Sept depending on the source
    ("and died on September 22, 1862, at just thirty", "and died in September 1862, at just thirty"),
    ("the Ever-Victorious Army only ever fought within roughly a hundred miles of Shanghai.",
     "the Ever-Victorious Army fought mostly in the delta around Shanghai."),
    # Chen Yucheng executed June 1862, nine months after Anqing
    ("Eight months later, the Taiping's finest young field general", "Nine months later, the Taiping's finest young field general"),
    # Hong Tianguifu was born November 1849 (14 in June 1864)
    ("his frightened fifteen-year-old son, Hong Tianguifu,", "his frightened teenage son, Hong Tianguifu,"),
    ("and that not a single senior Taiping loyalist inside the breached citadel had begged for mercy.",
     "and that not one of them had surrendered."),
    ("Zeng inspected the body himself to verify the dead prophet's identity—noting his graying beard and tall frame—then "
     "ordered the remains cremated. Those ashes were mixed",
     "Zeng had the body identified, then ordered the remains burned. According to a widely told account, the ashes were mixed"),
    ("blown to rubble years earlier during the 1856 purge so enemy sharpshooters could not occupy it.",
     "blown to rubble during the turmoil of 1856, reportedly so enemies could not use it to watch the city."),
    ("both of whom studied the Taiping's peasant mobilization closely", "both of whom looked back to the Taiping"),
]

src = open("Taiping.md", encoding="utf-8").read()
for old, new in FIXES:
    assert src.count(old) == 1, ("fix not found exactly once", old[:80])
    src = src.replace(old, new)
body = src.split("## 4. Full Production Script", 1)[1]

out, notes, n = [], [], 0
for raw in body.splitlines():
    line = raw.strip()
    if not line or line == "---":
        continue
    m = re.match(r"^### (COLD OPEN|ACT [IVX]+) — (.*?)\s*\((.*)\)$", line)
    if m:
        n += 1
        title = m.group(2).strip().capitalize().replace(":", " —")
        for w in ("tianjing", "thistle", "zion", "1856"):
            pass
        act = f"{n}. {title}"
        out.append(f"## {act}")
        notes.append(f"\n## {act}  (original plan {m.group(3)})")
        continue
    if line.startswith("`["):
        notes.append(line.strip("`"))
        continue
    line = line.replace("**", "")
    line = re.sub(r"(?<!\w)\*(?!\s)|(?<!\s)\*(?!\w)", "", line)
    assert "*" not in line and "[" not in line and "`" not in line, line
    out.append(line)

text = "\n\n".join(out) + "\n"
open("Story Script.txt", "w", encoding="utf-8").write(text)
open("visuals.md", "w", encoding="utf-8").write(
    "# 10 Taiping — the script's own visual / SFX notes, per chapter (from Taiping.md)\n" + "\n".join(notes) + "\n")
words = sum(len(l.split()) for l in out if not l.startswith("## "))
print(f"Story Script.txt: {n} chapters, {sum(1 for l in out if not l.startswith('## '))} paragraphs, {words} words")
