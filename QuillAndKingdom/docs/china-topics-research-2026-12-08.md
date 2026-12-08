# China follow-up topics — research 2026-12-08

After 08 China ("The 4,000-Year Loop That Explains China"). Method: yt-dlp public search listings (39 topic searches ×25
results, then 16 searches with upload date + channel subscriber counts for long videos ≥15 min), overlap count against
the 08 China and 07 Japan scripts, title.py lint, and an exact-phrase YouTube search for every proposed title.

Baseline: our 5 public films had 24 / 32 / 84 / 116 / 287 views (2026-12-08). 1k–5k is ~10× where we are.

## Final five (user asked for at least 5, 2026-12-08) — folders with topic.md briefs
09_HongKong · 10_Taiping · 11_Manchukuo · 12_Cixi · 13_BoxerRebellion (renumbered 2026-12-08: China first; Ottoman → 14, Persia → 15). Boxer Rebellion replaced Taiwan after a second
check: Shores of Tripoli (242 subs) 20.7k, California Cantonese (99 subs) 5.8k, History Rumble (4.6k) 4.7k, Historian at
Midnight (3.4k) 3.3k; 0 mentions in 08 China. Taiwan = backup #6. Also tested and dropped: Warlord Era (tiny channels
16–708 views), Chinese Civil War / Nanjing 1937 / Puyi (owned by 300k–5M-sub channels).

## Ranking (first pass)
| # | Topic | Proof a small channel can win it | Overlap with our films | Crowding |
|---|---|---|---|---|
| 1 | **Hong Kong, 1841–1997** (+ before/after) | Rupee Capital (5k subs) 96.5k views, 32 min, Oct 2026; Edward's Living History 12k; only ~3 long English docs | China script: 1 mention | low |
| 2 | **Taiping Rebellion / Heavenly Kingdom** (1850–64) | Historical (11k subs) 7.9k, Pacific War Channel 32k, DaveeyG (7k) 13k; no animated 40-min doc | 1 mention | low–medium (short slop videos only) |
| 3 | **Manchukuo** (1932–45) | UsedtoExist (7.7k subs) 79k; Pacific War 37k | Japan: 0 Manchukuo, 4 Manchuria | low |
| 4 | Empress Dowager Cixi | Historis (2.1k subs) 28k, 42 min; Inner Court (7.5k) 80k | 0 | medium (slop) |
| 5 | Taiwan, 400 years | small channels 1.6k–16k (History Found, Edward's) | 2 | high (8 uploads 2025–26) |

Avoid: Song / Ming / Qing deep-dives (13 mentions each in our China film = repeats it); Yellow River (small channels got
0–371 views); Zheng He, Grand Canal, Macau, Sanxingdui (small channels ~200–2.5k); Qin Shi Huang mercury tomb and
An Lushan (flooded by tiny faceless channels at 30–400 views).

## Titles
Hook-only titles are already farmed by tiny channels (all < ~1.5k views): "The Failed Exam That Killed 20 Million
People" (3 copies), "The Concubine Who Ruled China for 47 Years From Behind a Curtain", "The Island Everyone Wanted:
Taiwan…", "Japan Built a Fake Country in China", "Hong Kong Handover: The 99-Year Lease That Ran Out", "How 156 years of
British rule shaped Hong Kong" (Vox). Winners lead with the searched subject, then a film-specific detail.

Checked unique on YouTube 2026-12-08 (title.py score with thumbnail text):
- Hong Kong: "From Possession Point to Handover: The Story of Hong Kong" [1841 → 1997] 80 ·
  "Opium, Pirates and a Walled City: How Hong Kong Was Made" [1841 → 1997] 80
- Taiping: "Taiping: The Heavenly Kingdom That Nearly Took China" [20,000,000 DEAD] 80 ·
  "A Pamphlet, a Fever Dream and China's Deadliest War" [JESUS'S BROTHER?] 80 ·
  "Hong Xiuquan's Heavenly Kingdom and China's Deadliest War" [JESUS'S BROTHER?] 80
- Manchukuo: "Manchukuo: The Empire Japan Built for China's Last Emperor" [PUPPET 1932–45] 80
- Cixi: "Cixi: From Low-Rank Concubine to China's Real Ruler" [47 YEARS] 80
- Taiwan: "Zeelandia to Taipei 101: The Story of Taiwan" [6 FLAGS] 98

## Facts checked for the hooks (sources to re-open when scripting)
- Taiping deaths 20–30 million (up to ~70 million with famine/disease) — Wikipedia, History.com. Hong Xiuquan failed the
  exam four times (Biographical Dictionary of Chinese Christianity; Britannica: 1827–1843); died 1 June 1864, cause
  disputed (illness vs suicide) — hedge it.
- Palmerston's "barren island with hardly a house upon it" (1841): only secondary sources (Massachusetts Historical
  Society, HK Yearbook 2003) — don't use as a title; quote with "reportedly" or find the despatch.
- Yellow River: 26 major course changes, ~1,600 levee breaches 602 BCE–1949 (UNESCO); 1887 flood 0.9–2 million dead
  (Britannica); 1938 deliberate breach ~500k–900k (Britannica). Kept only as a possible chapter, not a film.
