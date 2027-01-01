# Story media on the hard drive

Media of **posted** stories is kept on the external drive (label "Backup Plus"), not on the laptop (user, 1 Jan 2027): `D:\Youtube\<channel>\<story>\media\` with the same
folders as here (`videos/`, `images/`, `audio/`). Scripts, packages, plans and timings stay in this repo.

- **When:** after a story is posted. Unposted stories stay on the laptop.
- **How:** copy, compare SHA-256 of every file, and only then delete the laptop copy **and** its hard links in `public/` (the space is free only when both are gone).
- **To work on an old film again:** copy its `media/` back into the story folder, then hard-link the files into `public/` as listed in `D:\Youtube\moved-from-laptop-2027-01-01.tsv`.
- This drive holds the only copy of these files. A second backup is wise.

| Moved 1 Jan 2027 | Files | MB |
|---|---|---|
| BazingaReality/03 How To Trick Your Brain | 3 | 16 |
| BazingaReality/07 HowBrainwashingActuallyWorks | 1 | 427 |
| BazingaReality/08 WhyBeingToAwareHurts | 1 | 374 |
| BazingaReality/09 WhatTotalIsolationActuallyDoes | 1 | 469 |
| BazingaReality/10 WhatHappensToYourBrainWithoutSleep | 1 | 390 |
| BazingaReality/11 howScammersStealYourMoney | 3 | 2,237 |
| BazingaReality/12 WhatOverthinkingDoesToYourBrain | 2 | 227 |
| BazingaReality/13 PsychologyOfEmotionalDetachment | 1 | 0 |
| BazingaReality/14 PsychologyOfSelfControl | 1 | 0 |
| BazingaReality/15NeverBrushYourTeeth | 3 | 0 |
| BazingaReality/16NeverSleepInABedAgain | 1 | 0 |
| BazingaReality/17.1HowToActuallyResetYourDopamineIn2027 | 68 | 1,764 |
| BazingaReality/17.2FiveRealLabTestsYourBrainFailsRightNow | 59 | 1,469 |
| BazingaReality/17.3EveryLevelOfDarkManipulationUsedOnYouDaily | 65 | 1,671 |
| BazingaReality/17TwoWitnessOneAccident | 1 | 0 |
| BazingaReality/18.1SevenLevelsOfDreamingMostPeopleNeverReach | 77 | 2,493 |
| BazingaReality/18.2HowDifferentIQLevelsActuallyExperienceReality70To160 | 86 | 2,214 |
| QuillAndKingdom/001_WhyUsaAttackedCuba | 239 | 7,950 |
| QuillAndKingdom/002_AmericaTriedToTakeCanada | 145 | 2,391 |
| QuillAndKingdom/003_WhyStalinDidNotTakeFinland | 220 | 4,147 |
| QuillAndKingdom/01_Russia | 1 | 0 |
| QuillAndKingdom/02_France | 1 | 0 |
| QuillAndKingdom/03_Israel | 1 | 0 |
| QuillAndKingdom/04_India | 3 | 0 |
| QuillAndKingdom/05_America | 2 | 0 |
| QuillAndKingdom/07_Japan | 1 | 0 |
| QuillAndKingdom/08_China | 3 | 2 |
| QuillAndKingdom/09_HongKong | 2 | 0 |
| QuillAndKingdom/10_Taiping | 3 | 2 |
| QuillAndKingdom/11_Manchukuo | 1 | 0 |
| QuillAndKingdom/12_Cixi | 2 | 0 |
