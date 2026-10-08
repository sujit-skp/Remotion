# yt-skills — YouTube retention skills for every channel

Adapted from [youtube-agent-skill](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT,
`LICENSE-youtube-agent-skill`) for this repo's three channels.

Changes from upstream: no "ask for three videos" / "ship it?" approval stops (repo rule); channel
voice files in `voices/` instead of one personal `voice.md`; `python -I -X utf8` instead of
`python3`; the scorers read Hindi (Devanagari) and Hinglish (`hookscore.py` word lists + god
names, Hindi formula patterns in `hooks.json`, Devanagari digits in `title.py`); a new
`story-review` skill that scores → edits → re-scores every new story before the pipeline runs.

| skill | used when |
|---|---|
| `story-review` | every new story, first step, all projects |
| `yt-script` | hooks: 21 formulas + `hookscore.py` |
| `yt-package` | 4 titles + thumbnail words for `Package.md` (`title.py`) |
| `yt-shorts` | picking Shorts moments |
| `yt-seo` | description's first lines + tags |
| `yt-retention` | after upload: Studio retention CSV → where viewers left (`retention.py`) |
| `yt-comment`, `yt-viral` | comment replies; niche outlier research (`swipe.py`) |

Install (once per machine/account): `powershell -File tools\yt-skills\install.ps1` — junctions each
skill into `%USERPROFILE%\.claude\skills`, so they are global and edits here are live.
