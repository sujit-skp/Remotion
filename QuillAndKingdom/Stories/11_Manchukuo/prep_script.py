"""11 Manchukuo: Manchukuo.md (user's script) -> 'Story Script.txt' (spoken words only) + visuals.md (the notes).

Keeps the user's spoken words, except the FIXES below (strict quality gate: claims that are wrong, disputed or rest on
one popular source are corrected or hedged). Drops the production notes ([VISUAL: ...], [AUDIO: ...]) and the
markdown (** bold, * italics). Each COLD OPEN / ACT heading becomes a '## N. Title' chapter.

Usage: python -I -X utf8 prep_script.py   (run inside the story folder)
"""
import re

FIXES = [
    # cold open: Puyi was waiting for a plane to Japan; the sword detail is not sourced
    ("He is waiting to refuel. In less than two hours, he expects to be airborne, bound for Japan.",
     "He is waiting for the next plane. Within hours, he expects to be airborne, bound for Japan."),
    ("The Japanese officers guarding the waiting room unbuckle their swords and lay them quietly on the floor.",
     "The Japanese guards at the airfield put down their weapons without a fight."),
    # recognition: some twenty states recognised Manchukuo (Japan, Italy, Germany, Spain, El Salvador...)
    ("Except almost no one on earth recognized it as a real country.",
     "Except most of the world refused to recognize it as a real country."),
    # the ticket anecdote is a popular story (the film); he did return to the palace as an ordinary visitor
    ("ended his days buying a ticket to visit his own palace.",
     "ended his days walking into his own palace as an ordinary visitor."),
    ("whenever Puyi wanted to visit the Forbidden City—the vast gilded palace where he had been carried onto the Dragon "
     "Throne as a weeping toddler—he had to stand in line with tourists and buy an admission ticket.",
     "when Puyi went back to the Forbidden City—the vast gilded palace where he had been carried onto the Dragon "
     "Throne as a weeping toddler—he walked in as an ordinary visitor, among the tourists."),
    # Willow Palisade: built over decades, migration leaked through in the 1800s
    ("For two centuries, that policy held.", "For two centuries, that policy largely held."),
    # the Chinese Eastern Railway shortcut is ~500 km, not 500 miles
    ("Cutting straight across Chinese Manchuria shaved more than five hundred miles off the journey.",
     "Cutting straight across Chinese Manchuria shaved hundreds of miles off the journey."),
    # Japan had domestic coal
    ("the home islands lacked iron, oil, coal, and enough farmland", "the home islands lacked iron ore, oil, and enough farmland"),
    ("Half-owned by the Japanese government, *Mantetsu* was modeled on the British East India Company.",
     "Half-owned by the Japanese government, *Mantetsu* was often compared to the British East India Company."),
    ("its own sprawling intelligence and economic Research Department staffed by thousands of scholars.",
     "its own sprawling intelligence and economic Research Department that grew to thousands of staff."),
    # the settlement ban had crumbled before 1912
    ("Meanwhile, the Qing Dynasty had collapsed in 1912, lifting the old restrictions on settlement for good. Millions",
     "Meanwhile, the old ban on settlement had crumbled, and after the Qing Dynasty collapsed in 1912, millions"),
    # Huanggutun: bombs at the rail crossing; Zhang died hours later
    ("Kōmoto packed explosives beneath a railway overpass outside Mukden. On June 4, 1928, as Zhang Zuolin's armored "
     "private train rolled underneath, Kōmoto blew it off the rails, killing the warlord instantly.",
     "Kōmoto's men packed explosives at a railway crossing outside Mukden. On June 4, 1928, as Zhang Zuolin's armored "
     "private train rolled through, the blast tore it apart. The warlord died within hours."),
    ("took over and immediately pledged allegiance", "took over and within months pledged allegiance"),
    # Ishiwara was born January 1889 (39 in late 1928)
    ("Lieutenant Colonel Ishiwara Kanji was forty years old, eccentric,", "Lieutenant Colonel Ishiwara Kanji was eccentric,"),
    # Mukden blast: most accounts give ~1.5 m of one rail; time 'around 10:20'
    ("At 10:20 on the night of September 18, 1931,", "At around 10:20 on the night of September 18, 1931,"),
    ("When the smoke cleared, the explosion had blown out a gap roughly thirty-one inches wide on one side of the track.",
     "When the smoke cleared, by most accounts the explosion had damaged barely five feet of rail on one side of the track."),
    ("two 240-millimeter siege guns that Ishiwara and Itagaki had secretly shipped into Mukden weeks earlier.",
     "two heavy 240-millimeter guns that had been secretly installed in Mukden weeks earlier."),
    ("Inside the Chinese barracks, ten thousand troops under Zhang Xueliang",
     "Inside the Chinese barracks, several thousand troops under Zhang Xueliang"),
    # Puyi in Tianjin
    ("twenty-five-year-old Aisin-Gioro Puyi was living a strange half-life three hundred miles to the south",
     "twenty-five-year-old Aisin-Gioro Puyi was living a strange half-life hundreds of miles to the south"),
    ("surrounded by thousands of eunuchs who still bowed", "surrounded by eunuchs and courtiers who still bowed"),
    ("In Tianjin, the deposed emperor dressed in Savile Row suits, drove American cars, danced at ballroom clubs, and called himself \"Henry\".",
     "In Tianjin, the deposed emperor wore tailored Western suits, played tennis, and called himself \"Henry\"."),
    # memoir: bombs in a fruit basket; the café warning was a phone call from a waiter
    ("tucked beneath the apples were two unprimed bombs. Japanese agents bribed a local café worker to warn Puyi that "
     "Nationalist assassins had put a contract on his head.",
     "tucked beneath the fruit were two bombs. A waiter from a café he liked phoned to warn him that assassins were "
     "waiting for him."),
    ("inside a dusty former salt-tax administration building in Changchun,", "inside a hastily converted government building in Changchun,"),
    ("For six months, the five commissioners traveled", "For months, the five commissioners traveled"),
    ("Japanese officials sat directly beside the Chief Executive, feeding him answers.",
     "Japanese officials sat directly beside the Chief Executive, and he recited the answers he had been given."),
    ("—many risking execution—", "—many at real risk to themselves—"),
    ("the hundred-page Lytton Report was finally published.", "the Lytton Report was finally published."),
    ("In Rome and Berlin, Benito Mussolini and Adolf Hitler watched carefully—and learned that the world's peacekeepers had no teeth.",
     "In Rome and Berlin, Benito Mussolini and Adolf Hitler were watching—and the lesson was plain: the world's peacekeepers had no teeth."),
    # 1934: Puyi's tears not sourced; the secret letter handing control to the Kwantung Army was signed in March 1932
    ("Puyi wept with joy. He believed the dynasty had returned.", "Puyi believed the dynasty had returned."),
    ("In truth, he had just signed a secret protocol handing total command of national defense, railways, ports, mines, "
     "and personnel appointments directly to the commander of the Kwantung Army. He was the emperor of a state that did "
     "not even let him choose his own dinner guests.",
     "In truth, back in 1932 he had already signed a secret letter handing national defense, railways, ports, waterways, "
     "and the appointment of officials directly to the commander of the Kwantung Army. He was the emperor of a state that "
     "did not even let him choose his own visitors."),
    # Xinjing
    ("Planners carved massive sixty-meter-wide boulevards radiating", "Planners carved boulevards wider than any in Tokyo, radiating"),
    ("They installed modern flush-toilet sewage networks, piped clean water, dedicated industrial zoning, and vast public "
     "parks covering a fifth of the urban core. Within a single decade, Xinjing's population more than quadrupled past half a million.",
     "They installed modern sewers, piped clean water, dedicated industrial zoning, and vast public parks. Within a "
     "single decade, Xinjing's population passed half a million."),
    ("rose a brand-new architectural style called *Kōa-shiki*—Manchukuo Revival.",
     "rose a brand-new architectural style, sometimes called *Kōa-shiki*—the Rising Asia style."),
    # Asia Express: Dalian-Xinjing from Nov 1934, extended to Harbin in 1935; US trains had air-conditioning from 1931
    ("it raced along the 586-mile corridor from the port of Dalian through Xinjing to Harbin in just thirteen hours. Every "
     "single passenger carriage—even third class—was fully enclosed and mechanically air-conditioned, a world-first "
     "achievement that beat most American and European express trains. First-class passengers sat in leather armchairs "
     "inside a panoramic rear observation salon stocked with bookshelves, dining on chilled seafood stored in onboard refrigerators.",
     "it raced from the port of Dalian to Xinjing, and from 1935 all the way to Harbin, 586 miles in about thirteen and "
     "a half hours. Every passenger carriage—even third class—was sealed and air-conditioned, a rare luxury anywhere in "
     "the world in 1934. First-class passengers sat in armchairs inside a panoramic rear observation car, and a dining "
     "car served Western meals."),
    ("When American journalists rode the inaugural run, they wrote glowing dispatches praising *Mantetsu* for bringing "
     "order and futuristic modernity to a chaotic corner of China. The train appeared on postage stamps, travel posters, "
     "and children's textbooks. To reinforce the image,",
     "*Mantetsu* showed the train off to foreign visitors as proof that Japan had brought order and modernity to a "
     "chaotic corner of China, and it became the star of the company's travel posters. To reinforce the image,"),
    ("*Gozoku Kyōwa*, \"Five Races Under One Union\"", "*Gozoku Kyōwa*, the \"Harmony of Five Races\""),
    ("and answered directly to the Kwantung Army's General Affairs Board.",
     "and worked through a Japanese-run General Affairs Board that took its lead from the Kwantung Army."),
    ("Even the state flag—a yellow field symbolizing Manchus, with four small stripes of red, blue, white, and black "
     "crammed into the upper corner—mirrored an unspoken racial hierarchy. Japanese citizens",
     "Japanese citizens"),
    ("White rice was reserved by law for Japanese residents;", "In the war years, white rice was reserved for Japanese residents;"),
    ("Empress Wanrong, isolated and watched day and night by Japanese maids,", "Empress Wanrong, isolated and watched day and night,"),
    ("turning Manchukuo into the single most industrialized region on the Asian mainland outside Japan itself.",
     "turning Manchukuo into one of the most industrialized regions in Asia outside Japan itself."),
    ("First, forced and coerced Chinese labor—millions of workers conscripted under harsh quotas",
     "First, forced and coerced Chinese labor—millions of workers, many recruited by force under harsh quotas"),
    ("turning narcotic addiction into one of the regime's largest single sources of off-the-books revenue.",
     "turning narcotic addiction into one of the regime's biggest sources of revenue."),
    # settlers
    ("recruiting tens of thousands of teenage boys—some barely fourteen years old—",
     "recruiting tens of thousands of teenage boys—many still in their mid-teens—"),
    ("a tenant farmer who owned half an acre in Nagano could suddenly command twenty-five acres of rich black earth.",
     "a tenant farmer who worked half an acre in Nagano was promised around twenty-five acres of rich black earth."),
    ("twelve miles south of Harbin, behind a high brick wall", "just south of Harbin, behind a high wall"),
    # Unit 731: academic ranges, hedged
    ("roughly three thousand scientists, physicians, technicians, and guards drawn from Japan's most prestigious medical universities.",
     "roughly three thousand scientists, physicians, technicians, and guards, including doctors from Japan's leading medical schools."),
    ("According to peer-reviewed historical scholarship—including American historian Sheldon H. Harris, Hal Gold, and joint "
     "Chinese-Japanese archival commissions—**more than three thousand prisoners** were murdered inside the Pingfang facility "
     "alone between 1940 and 1945, and at least **ten thousand prisoners** perished across Unit 731 and its sister biological "
     "warfare branches. There are no documented survivors; prisoners who did not die from the initial experiment were killed for dissection.",
     "Historians such as Sheldon H. Harris and Hal Gold estimate that **more than three thousand prisoners** were murdered "
     "inside the Pingfang facility alone between 1940 and 1945, and that **ten thousand or more** perished across Unit 731 "
     "and its sister branches. No prisoner is known to have survived."),
    ("but leading academic estimates place the death toll from Japanese biological warfare operations across China at "
     "roughly **200,000 to 300,000 people**.",
     "but some scholarly estimates place the death toll from Japanese biological warfare operations across China at "
     "**200,000 or more**."),
    ("was simultaneously mass-producing plague fleas a few miles from the train's northern terminus.",
     "was simultaneously mass-producing plague fleas just outside the train's northern terminus."),
    ("in several field trials, outbreaks rebounded onto Japanese troops themselves.",
     "in at least one campaign, the disease rebounded onto Japanese troops themselves."),
    # August Storm
    ("On paper, the Kwantung Army still fielded over one million men—including auxiliary forces. In reality, its divisions "
     "lacked artillery, anti-tank rifles, and ammunition; it possessed fewer than four hundred obsolete light tanks across "
     "an area the size of Western Europe.",
     "On paper, the Kwantung Army and its auxiliaries still fielded close to a million men. In reality, its divisions "
     "lacked artillery, anti-tank weapons, and ammunition, and its few tanks were light, outdated models spread across "
     "an area the size of Western Europe."),
    ("They were wrong by a month.", "They were wrong."),
    ("At 11:00 p.m. on August 8, 1945—two days after the atomic bomb leveled Hiroshima—",
     "On August 8, 1945—two days after the atomic bomb leveled Hiroshima—"),
    ("One hour later, just after midnight on **August 9**, the sky along three thousand miles of border exploded.",
     "Hours later, just after midnight on **August 9**, the sky along thousands of miles of border exploded."),
    ("twenty-seven thousand artillery pieces, and more than thirty-seven hundred combat aircraft.",
     "some twenty-six thousand guns and mortars, and thousands of aircraft."),
    ("over the trackless Greater Khingan Mountains in monsoon rain,", "over the trackless Greater Khingan Mountains,"),
    ("On August 10—barely twenty-four hours into the invasion—Kwantung Army commanders secretly packed their own families "
     "and senior bureaucrats onto south-bound evacuation trains, leaving Xinjing in the dark.",
     "Within days of the invasion, the first evacuation trains out of Xinjing carried mostly the families of army "
     "officers and senior officials south."),
    ("According to historian Sandra Wilson's academic accounting, roughly", "Historians estimate that roughly"),
    ("On August 9, he ordered all remaining prisoners executed,", "Within days, he ordered all remaining prisoners executed,"),
    ("Only twelve Unit 731 personnel captured by the Red Army ever faced justice,",
     "Only twelve Japanese defendants tied to the germ-warfare program, captured by the Red Army, ever faced justice,"),
    ("Where, on the rainy tarmac of August 19,", "Where, on the airfield on August 19,"),
    # Act VIII
    ("On **December 4, 1959**, Chairman Mao granted him a special amnesty.",
     "On **December 4, 1959**, he was released under a special pardon."),
    ("fell directly into the hands of Mao's armies, becoming the economic launchpad that won the Chinese Civil War and "
     "powered China's industrial Northeast for decades.",
     "fell into the hands of Mao's armies, helping to power their victory in the Chinese Civil War and China's "
     "industrial Northeast for decades."),
    ("was elected Prime Minister of Japan, helping architect the economic boom of the modern Japanese state.",
     "became Prime Minister of Japan, in the years of its postwar economic boom."),
    ("Manchukuo lasted thirteen years, five months, and seventeen days. On paper, it was a phantom—a nation recognized by "
     "barely a handful of Axis allies,",
     "Manchukuo lasted barely thirteen and a half years. On paper, it was a phantom—a nation recognized mostly by "
     "Japan's allies and friends,"),
    ("Tsar Nicholas II was building", "Tsar Nicholas the Second was building"),
    # trims to stay under the ~6,700-word cap (channel rule, 40-45 min)
    (" Its flat central plains could grow enough soybeans and sorghum to feed an industrializing continent.", ""),
    (" Radio broadcasts celebrated heroic soldiers braving Manchurian blizzards.", ""),
    (" Tokyo was cramped, earthquake-prone, and tangled in medieval alleys.", ""),
    ("Known to Soviet historians as the Manchurian Strategic Offensive Operation—and in the West as **Operation August Storm**—",
     "Known in the West as **Operation August Storm**, "),
    ("Despite relentless prefecture quotas and propaganda drives, the five-million dream", "The five-million dream"),
    (" Each morning, he rode the public bus to work, swept greenhouse paths, watered orchids, and potted seedlings.",
     " He swept greenhouse paths, watered plants, and potted seedlings."),
    ("When Puyi visited Tokyo in 1935 and 1940, Japanese crowds cheered him, and the flattering reception temporarily went "
     "to his head—yet on his second trip, he was pressured",
     "On a visit to Tokyo in 1940, he was pressured"),
]

TITLES = ["The tarmac at Shenyang", "The vacuum between three empires", "Five feet of track",
          "The smuggled emperor", "Xinjing and the illusion of utopia", "The settler gamble",
          "The Pingfang secret", "Eleven days in August", "The gardener of Beijing"]

src = open("Manchukuo.md", encoding="utf-8").read()
for old, new in FIXES:
    assert src.count(old) == 1, ("fix not found exactly once", old[:80])
    src = src.replace(old, new)
body = src.split("## Part 2: Complete Documentary Script", 1)[1].split("\n", 1)[1].split("### Production & Retention Summary", 1)[0]

out, notes, n = [], [], 0
for raw in body.splitlines():
    line = raw.strip()
    if not line or line == "---" or line.startswith(">"):
        continue
    m = re.match(r"^### (COLD OPEN|ACT [IVX]+): (.*?)\s*\((.*)\)$", line)
    if m:
        act = f"{n + 1}. {TITLES[n]}"
        n += 1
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
    "# 11 Manchukuo — the script's own visual / audio notes, per chapter (from Manchukuo.md)\n" + "\n".join(notes) + "\n")
words = sum(len(l.split()) for l in out if not l.startswith("## "))
print(f"Story Script.txt: {n} chapters, {sum(1 for l in out if not l.startswith('## '))} paragraphs, {words} words")
