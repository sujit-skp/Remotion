# Story 07: images and footage (hybrid format)

Target mix for the 41-minute film (user's format table, 2026-10-21):

| Type | Share | Screen time | Status |
|---|---|---|---|
| 2D Remotion drawings | ~90% | ~37 min | Claude builds (after the look-sheet OK) |
| Real archival photos + satellite maps (Ken Burns + SVG overlays) | ~7% | ~2.9 min | **28 files downloaded** → `media/images/archival/` |
| AI images (Google Flow) / vectorized portraits | ~2% | ~50 s + thumbnails | **7 portraits made** (`media/images/portraits/`); **5 Flow images queued** in the extension (`prompts.txt`) |
| Live-action / stock video | <1% | ~10–20 s | **2 public-domain clips** → `media/videos/archival/` |

Licences and authors for every file: `media/archival-credits.json` (goes into the description's credits block).
Rules: public-domain / CC0 / CC BY / CC BY-SA only (credit CC files in the description). AI images (Flow) MAY
stand in where no free photo exists (user, 2026-10-21: they tick YouTube's "altered or synthetic" box, so
`ai-content: yes` for this video). Real photos first, AI to fill the gaps; still no AI video.

## Real photos and maps (downloaded from Wikimedia Commons)
| Key | What | Licence |
|---|---|---|
| hook-mkultra-memo / -doc2 / -lsd | Declassified MKULTRA pages (Subproject 8 approval, Gottlieb's LSD approval, proposal) | PD (CIA) |
| hook-night-map | NASA City Lights 2012 flat world map, 12150×6075 (lab dots go on it) | PD (NASA) |
| ch1-pavlov-portrait | Pavlov portrait (NLM) | PD |
| ch1-pavlov-dog-demo / -five-dogs | Pavlov demonstrating on a dog; five dogs in his lab (Wellcome) | CC BY 4.0 |
| ch1-little-albert | Little Albert crawling away, caption "Now he fears even Santa Claus" (Watson 1920) | PD |
| ch1-watson-portrait | John B. Watson, pre-1923 | PD |
| ch2-big-switch-1 | Operation Big Switch, Panmunjom 1953 (NARA) | PD |
| ch2-pow-camp5 | POW Camp No. 5, Pyoktong, North Korea (Yalu River) | PD |
| ch2-korea-night | Korean Peninsula at night from the ISS | PD (NASA) |
| ch3-dulles | Allen Dulles | PD (US gov) |
| ch3-allan-memorial | Allan Memorial Institute, Montreal | CC BY-SA 4.0 (Thomas1313) |
| ch3-ravenscrag-1870s | Ravenscrag (the same building) in the 1870s | CC0 |
| ch3-cameron-portrait | Donald Ewen Cameron (CMAJ) | PD |
| ch3-ect-machine | Siemens Konvulsator III ECT machine | CC0 |
| ch5-milgram-ad | Milgram's 1961 newspaper ad "Persons needed for a study of memory", $4 per hour | PD |
| ch5-milgram-portrait | Stanley Milgram, 1974 | PD (per Commons) |
| ch5-yale-old-campus | Yale Old Campus | CC BY-SA 3.0 |
| ch6-spe-ad | 1971 ad "Male college students needed for psychological study of prison life. $15 per day" | CC BY-SA 4.0 (Zimbardo) |
| ch6-spe-arrest-8612 / -guards-yard / -prisoner-4325 | Real Stanford Prison Experiment photos | CC BY-SA 4.0 (Zimbardo) |
| ch6-spe-plaque | Plaque at the site, Jordan Hall | CC BY 2.0 |
| ch6-zimbardo-portrait | Philip Zimbardo | CC BY-SA 4.0 |
| ch8-skinner-portrait | B. F. Skinner at Harvard, c. 1950 | CC BY 3.0 |
| ch8-skinner-box | Skinner box diagram for pigeons and rats | CC0 |

Not found free (→ 2D): Asch's line cards and sessions (simple lines anyway), Edward Hunter, Lifton, Schein, Asch,
Festinger, Dorothy Martin / the 1954 newspaper, Hebb's isolation cubicles, a Milgram shock-generator photo.

## Stock video (public domain)
- `vid-little-albert-1920.webm`: Watson's own 1920 film of Little Albert (322×242, shown small inside an old-TV/projector frame).
- `vid-globe-night-4k.webm`: NASA Black Marble rotating globe at night, 3840×2160 (hook and Ch 2 opener).

## Vectorized portraits (made by `scripts/vector-portrait.py` from the real photos above)
`media/images/portraits/`: pavlov, watson, dulles, cameron, milgram, zimbardo, skinner (flat duotone poster
style, 1024² PNG, for the gold `FramedPortrait`). Everyone else: a name-tagged Toon figure.

## AI images: the Flow auto-pilot (user runs it)
`prompts.txt` is synced into `DevKathaHQ/extension/story_data.js` (story "07 HowBrainwashingActuallyWorks").
`flow_helper.py` and `log_server.js` now also find BazingaReality stories, so downloads land in
`media/images/inbox/` automatically.
1. Scene 1–4: text-free thumbnail backgrounds (ERASE A MIND / 65% OBEYED / REAL CIA FILES / WIRED IN 7 DAYS).
2. Scene 5: Ch 8 opener, man in bed lit by his phone at 3 a.m. (still only: no AI video in this story, user 2026-10-21).
Run: `DevKathaHQ\tools\start-flow-chrome.cmd` → Flow → extension → Start.
