# 14 Ottoman Empire — research, angle and fact sheet

Script: `Story Script.txt` (18 chapters, 6,977 spoken words ≈ 46 min at our ~152 wpm; user, 2026-12-22: "45-50 minutes",
"from the start till 2027"). Written by Claude from research (user: "I don't have scripts … do real research"; "do not use
youtube skill" — so no story-review / hookscore; the hook follows VIDEO-RULES §5 by hand).

## 1. How competing Ottoman videos engage viewers (measured 2026-12-22 with yt-dlp: metadata, chapters, top comments, opening transcript)

| Video | Channel (subs) | Views | Length | What it does |
|---|---|---|---|---|
| The Entire History of the Ottoman Empire | This Is History (318K) | 1.93M | 21:34 | Opens on Turkey's 2023 centenary; Turkic migration → 1922; 12 chapters |
| The Entire History Of The Ottoman Empire in 43 Minutes | Ziro History (37.8K) | 145K | 43:20 | Hook: "one family, 36 rulers, 623 years … the most dangerous job was being the sultan's little brother"; ends 1922 |
| How a Tiny Turkish Principality Became a 600-Year Empire | History Found (46K) | 422K | 1:44:14 | Sultan-by-sultan; viewers complain: no maps, AI pictures, repetition |
| The Fall of the Ottoman Empire: Why the Middle East Still Burns Today | Get.history (187K) | 74K | 52:33 | The only one that goes past 1923 (Sykes-Picot, Kurds); comments: "one-sided", Turkish and Armenian viewers both angry |
| Also in the search: Kings and Generals (multi-hour series), Knowledgia 10.3M (1:30), Simply Explained 7.0M (7:31), Dekho Suno Jano 14.1M (Urdu), Ertugrul family-tree video 4.1M (Urdu/Hindi) — a huge South-Asian audience came through the *Ertugrul* TV series. |

What the comment sections reward or punish:
- **Maps and borders**: the most-liked critical comments are about wrong or too-small borders ("never colouring more than the
  essential cities") and modern borders on medieval maps → our dated maps show period extents (tools/ottoman_regions.py).
- **Fairness**: Turkish viewers attack one-sided Western framing; Armenian viewers ask where the genocide is. → each side's
  experience side by side, numbers attributed (Balkan Muslim refugees, Sarikamis, Gallipoli; 1894–96 and 1915; Smyrna).
- **Vivid human moments** get named in comments: the Bayezid–Timur letters, Mehmed's letter to his father, the 19 brothers,
  the Janissary ladder, the "ottoman" footstool joke. → each chapter has one concrete human scene.
- **Today's news**: "here because of the Israel–Palestine war" (809 likes). → the film runs to 2027.

**Gap we fill**: nearly every competitor stops in 1922–24. Ours runs from the steppe to the start of 2027 and is built on
one building and one family:
- **Spine / bookend**: Hagia Sophia on 24 July 2020 — "whose building is this?" — church 537, mosque 1453 (481 years),
  museum 1934 (86 years), mosque 2020. The last chapter returns to the dome and the same three groups of people.
- **Thread**: the House of Osman — a frontier camp → three continents → exile in 1924 → Ertugrul Osman in a
  rent-controlled Lexington Avenue apartment (NYT obituary) → Harun Osman (head since 2021).
- **Chain of cause and effect**: every chapter ends with the reason for the next (VIDEO-RULES §5).
- Title direction (to lint at package time, not the "Entire History" template): e.g. "The Ottoman Empire Never Really
  Ended", "Whose Building Is This? 600 Years of the Ottomans".

## 2. Fact sheet (strict gate: sourced, hedged, or cut)

Hook / today
- Hagia Sophia: Council of State annulled the 24 Nov 1934 museum decree on 10 July 2020; first Friday prayer 24 July 2020,
  "first time in 86 years" (Al Jazeera, NPR, Daily Sabah). Crowd sizes contested (Erdogan claimed 350,000) → "thousands".
  Greek churches tolled bells in mourning that day (widely reported). Built 537.
- Ertugrul Osman (1912–2009): "the last Ottoman" (BBC/Turkish press); NYT: 64 years in a rent-controlled apartment on
  Lexington Avenue; visited Turkey 1992; citizenship 2004; died Istanbul 23 Sept 2009, aged 97. Harun Osman, born
  Damascus 1932, head of the house since 2021 (succeeded Dundar Ali Osman, d. 18 Jan 2021).
- Resurrection: Ertugrul (TRT, 2014–19); PTV began airing it in Urdu 25 April 2020 at PM Imran Khan's urging; PTV
  reported 133 million viewers in the first weeks (broadcaster's own figure → "it reported"). Turkey "second only to the
  US" in TV-series exports (Qantara, Daily Sabah → "by several estimates").
- Turkiye at the UN: 2022. Earthquakes 6 Feb 2023: more than 50,000 dead in Turkey. Centenary 29 Oct 2023.
- Assad fell Dec 2024; PKK announced disbandment May 2025 and began destroying weapons (July 2025 ceremony).
- Imamoglu arrested March 2025 (denies charges); mass trial began March 2026; prosecutors sought up to 377 years
  (late 2026); next hearing January → "his trial is still going on" as of recording.
- Footstool: French *ottomane* (Britannica via Hunker: c. 1729), English "ottoman" footstool 19th c.

Medieval → 1600s
- Manzikert 1071 (Romanos IV captured); Kose Dag 1243; Osman d. c. 1324; dream legend from chronicles written >100 years
  later (Asikpasazade); Bapheus 1302; Bursa 1326; Gallipoli earthquake 2 March 1354; Edirne c. 1369 (date disputed);
  Kosovo 15 June 1389 (Murad I and Lazar both killed; the knight story = Serbian tradition); Nicopolis 1396; Ankara
  28 July 1402 (cage = legend); Interregnum 1402–1413.
- Varna 10 Nov 1444; Murad II's abdication 1444; the letter = "a famous story", possibly polished. Rumeli Hisari 1452;
  Urban; siege 6 April – 29 May 1453; 20 April sea fight (Barbaro's diary: Mehmed rode into the sea); ~70 ships overland
  22 April; army 50–80k (modern estimates), defenders ~7–8k; Constantine XI's body never identified with certainty;
  fratricide clause in Mehmed's kanunname ("for the order of the world"). Gennadios named patriarch 1454.
- Selim I: deposed Bayezid II 1512; Chaldiran 23 Aug 1514; Marj Dabiq 24 Aug 1516; Ridaniya 22 Jan 1517; Tuman Bay hanged
  at Bab Zuweila; caliph-transfer story = later tradition (hedged); "nearly doubled" → "by some measures".
- Suleiman 1520–66: Belgrade 1521, Rhodes 1522, Mohacs 29 Aug 1526 (Louis II drowned), Vienna 1529, pen name Muhibbi,
  Hurrem (Ruthenian, enslaved, freed and married), Ibrahim executed 1536, Mustafa strangled 1553 (Hurrem's role debated),
  died at Szigetvar 1566, death hidden. Sinan ~50-year career, hundreds of buildings.
- Barbarossa, Preveza 1538; Indian Ocean vs Portugal; Aceh expedition 1560s; Piri Reis map 1513 (cites a Columbus map;
  Topkapi). Malta 1565 (~4 months); Cyprus 1570–71; Lepanto 7 Oct 1571; Sokollu's "beard" remark (Venetian reports);
  new fleet within about a year. Coffee houses from the mid-1500s.
- Mehmed III's 19 brothers (1595); Ahmed I spares Mustafa (1603) → the kafes; seniority; Kosem murdered 1651; Osman II
  killed 1622; Murad IV's bans and night patrols ("by contemporary accounts"), Baghdad 1638; Koprulu 1656, Crete 1669.
- Vienna 14 July – 12 Sept 1683; Starhemberg ~15,000 (hedged "perhaps"); Kara Mustafa strangled in Belgrade 25 Dec 1683;
  croissant = legend; Buda 1686; Karlowitz 1699.

1700s → today
- Tulip Era (Ahmed III); Muteferrika's press licensed 1727, first book 1729 (Vankulu dictionary); minority presses since
  the 1490s; Patrona Halil 1730; Napoleon in Egypt 1798, French out by 1801; Kucuk Kaynarca 1774; Crimea annexed 1783;
  Selim III deposed 1807, killed 1808; Auspicious Incident June 1826; fez for officials (1829).
- Greece 1821–1830, Navarino 1827; Muhammad Ali; Gulhane edict 1839; "sick man" (Nicholas I to Seymour, 1853 —
  "reportedly"); Crimean War 1853–56, Nightingale at Uskudar (Selimiye barracks); first loan 1854; Dolmabahce 1856;
  default 1875; OPDA 1881 ("by some accounts" more staff than the finance ministry); constitution 1876, suspended 1878;
  Berlin 1878.
- Abdul Hamid II: carpentry ("by many accounts"); Hejaz Railway (Damascus–Medina, 1908, donations); Hamidian massacres
  1894–96, estimates ~100,000–300,000; 1908 revolution; deposed 1909; Libya 1911 (first aerial bombing, Nov 1911);
  Balkan Wars 1912–13; 23 Jan 1913 coup.
- WWI: German alliance 2 Aug 1914; Black Sea raid 29 Oct 1914; Sarikamis ("tens of thousands"); Gallipoli Apr 1915 – Jan
  1916, >100,000 dead on both sides; Kemal's "I order you to die" (his own later account); Armenian genocide from 24
  April 1915 — estimates ~600,000–1.5 million; Medz Yeghern; US recognition 2021; Turkey's position given in its own
  terms; Assyrians and Greeks also; Kut April 1916 (~13,000); Arab Revolt June 1916; McMahon–Hussein; Sykes–Picot May
  1916; Balfour Nov 1917; Mudros 30 Oct 1918.
- 1918–24: CUP leaders fled Nov 1918; Greek landing at Izmir 15 May 1919; Kemal at Samsun 19 May 1919; Sevres 10 Aug
  1920; Sakarya 1921; Great Offensive Aug 1922; Smyrna fire Sept 1922 (blame disputed); sultanate abolished 1 Nov 1922;
  Mehmed VI left on HMS Malaya 17 Nov 1922, died San Remo 1926; Lausanne 24 July 1923 + exchange (~1.2 million /
  ~400,000); Ankara capital 13 Oct 1923; Republic 29 Oct 1923; caliphate abolished 3 March 1924, dynasty exiled.
- Mosul to Iraq 1926; alphabet 1928; museum decree 1934; Ataturk died at Dolmabahce 10 Nov 1938; princesses back 1952,
  princes 1974.

Sources (for the package): Al Jazeera / NPR / Daily Sabah (Hagia Sophia 2020); NYT obituary via Bend Bulletin, BBC,
TRT World (Ertugrul Osman); Wikipedia Osmanoglu family (heads); ISAS NUS paper, Qantara, Tribune (Ertugrul series);
Al-Monitor, CFR tracker (PKK); Stockholm Center for Freedom, bluewin (Imamoglu trial); Merriam-Webster, Etymonline,
Britannica via Hunker (ottoman footstool); standard histories for the Ottoman narrative (Finkel, *Osman's Dream*;
Quataert, *The Ottoman Empire 1700–1922*; Inalcik, *The Ottoman Empire: The Classical Age*; Rogan, *The Fall of the
Ottomans*; Suny, *They Can Live in the Desert but Nowhere Else*).
