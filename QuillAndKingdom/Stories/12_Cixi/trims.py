"""12 Cixi: trims applied after prep_script.py's FIXES, to bring the script under the channel's ~6,700-word cap
(40-45 min; the user's script measured 8,255 words, not the ~6,200 it states). Imported by prep_script.py."""
TRIMS = [
    # cold open
    ("When the neutron activation analysis and atomic spectrometry readings finally came back, the arsenic concentration "
     "along that single strand of hair was more than two thousand times higher than normal. Not slow environmental seepage "
     "from tomb soil. Not trace impurities from traditional herbal medicine. One sudden, massive, acute lethal spike.",
     "When the readings came back, the arsenic in his hair was more than two thousand times higher than normal. Not "
     "seepage from the tomb soil. Not herbal medicine. One sudden, massive dose."),
    ("History remembers her through two incompatible caricatures: either a monstrous, greedy dragon lady who squandered "
     "an empire's navy on a marble pleasure garden, or a misunderstood pragmatist desperately trying to drag a medieval "
     "dynasty into the twentieth century.",
     "History remembers her as one of two caricatures: a greedy dragon lady who squandered a navy on a marble garden, or "
     "a misunderstood reformer trying to drag a medieval dynasty into the modern world."),
    # ch2
    ("It was not open to the Han Chinese majority who made up more than ninety percent of the empire's population. It "
     "belonged exclusively to the Eight Banners—the hereditary Manchu, Mongol, and martial-Han clans whose ancestors had "
     "ridden out of Manchuria in 1644 and conquered Ming China.",
     "It belonged only to the Eight Banners—the hereditary clans whose ancestors had ridden out of Manchuria in 1644 and "
     "conquered China."),
    ("Rejection meant returning home to a normal aristocratic wedding, a private courtyard, and the freedom to see your "
     "parents and brothers. Selection meant",
     "Rejection meant a normal wedding back home. Selection meant"),
    (" Her family was not poor in the way peasants were poor, but inside the cutthroat aristocratic hierarchy of Beijing, "
     "they had no grand dukes protecting them and no sprawling estates to fall back on.", ""),
    ("That placed her on the sixth rung of an eight-tier hierarchy: below the Empress, the Imperial Noble Consort, the "
     "Noble Consorts, the Consorts, and the Imperial Concubines. Below her sat only seventh-rank First-Class Attendants "
     "and eighth-rank Second-Class Attendants.",
     "That placed her sixth on an eight-rung ladder, with only two ranks of attendants below her."),
    ("An empress commanded a small army of attendants, prime central palaces, and formal authority over the entire Inner Court.",
     "An empress commanded a small army of attendants."),
    ("According to palace accounts written down much later, even the emperor's nights followed a procedure. Each evening "
     "after dinner, a senior eunuch from the Bureau of Imperial Affairs presented the emperor with a silver tray holding "
     "small green-tipped wooden plaques, each engraved with a consort's name. If the emperor turned a plaque over, that "
     "woman was summoned, searched for hidden blades or poison, wrapped in a quilted cloak, and carried on a eunuch's "
     "back to the emperor's chamber.\n\nA eunuch waited outside with a ledger, logging the date and hour, so that any "
     "child's paternity could be proven. When the eunuch called out that the time was up, she was carried back to her "
     "courtyard.\n\nIf those accounts are right, it was a system built for one purpose: to guarantee a continuous supply "
     "of male heirs while preventing any single woman from forming an emotional or political partnership with the monarch.",
     "According to palace accounts written down much later, even the emperor's nights followed a procedure. Each evening, "
     "a eunuch offered him a tray of green-tipped name plaques. The woman whose plaque he turned over was summoned, and a "
     "ledger logged the date and hour, so that any child's paternity could be proven. If those accounts are right, it "
     "was a system built to produce heirs while keeping any single woman from getting close to power."),
    (" His first empress had died young before he even took the throne.", ""),
    ("Overwhelmed by crises he had neither the energy nor the statecraft to solve, Xianfeng, by many accounts,",
     "Overwhelmed by crises, Xianfeng, by many accounts,"),
    ("Every morning, memorials stacked higher on his lacquered desk: urgent dispatches from provincial governors begging "
     "for silver, battle reports of cities falling in the south, humiliating demands from British and French diplomats "
     "pushing to crack open China's interior trade.",
     "Every morning, memorials stacked higher on his desk: pleas for silver, cities falling in the south, demands from "
     "British and French diplomats."),
    ("Other concubines tried to capture Xianfeng's attention through beauty, flattery, or quiet obedience. According to "
     "later accounts, Lan studied the paperwork. Because she could read the memorials and remembered the names and "
     "rivalries of provincial governors, she slowly made herself useful",
     "Other concubines tried beauty or obedience. According to later accounts, Lan studied the paperwork, and slowly "
     "made herself useful"),
    ("It was a solid step up, yet she was still one woman among dozens competing for the attention of a distracted, "
     "exhausted monarch. She had no aristocratic backing, no army, and no political future—unless she delivered the one "
     "thing the Forbidden City valued above gold, jade, or beauty.",
     "Yet she was still one woman among many, with no backing and no future—unless she delivered the one thing the "
     "Forbidden City valued above gold."),
    # ch3
    (" She had done it through an extraordinary convergence of biology, luck, and relentless mental preparation.", ""),
    ("To understand the ruthless pragmatism Cixi developed over the next four decades, you have to understand the twin "
     "nightmares of the decade in which she learned statecraft. Outside the palace walls,",
     "Outside the palace walls,"),
    ("The first was civil war on a scale almost unimaginable in the nineteenth century: the Taiping Rebellion. Led by Hong "
     "Xiuquan, a failed civil-service examinee who believed he was the younger brother of Jesus Christ, Taiping armies "
     "had marched north from Guangxi, captured Nanjing—the historic southern capital—and carved a rival revolutionary "
     "state straight through China's richest rice- and tax-producing heartland. Before the rebellion was finally crushed "
     "in 1864, by most estimates more than twenty million people would die. For the panicked court in Beijing, the "
     "Taiping war exposed two brutal truths: the central treasury was virtually empty, and the hereditary Manchu Banner "
     "armies had rotted into uselessness. To survive, the throne had no choice but to delegate military power and tax "
     "collection to regional Han Chinese scholar-generals like Zeng Guofan—a shift in the ethnic balance of power that "
     "terrified conservative Manchu princes.",
     "The first was the Taiping Rebellion: a failed examination candidate who believed he was the younger brother of "
     "Jesus Christ had carved a rival state across China's richest heartland, with its capital at Nanjing. Before it was "
     "crushed in 1864, by most estimates more than twenty million people would die. It left the treasury empty and the "
     "Manchu Banner armies exposed, so the throne had to hand armies and taxes to Han Chinese scholar-generals like Zeng "
     "Guofan—a shift that terrified conservative Manchu princes."),
    ("While the Taiping bled the south white, the second catastrophe marched straight up the highway to Beijing. In the "
     "autumn of 1860, during the climax of the Second Opium War, a combined British and French expeditionary force "
     "shattered the Qing imperial cavalry at Palikao Bridge just miles outside the capital. The emperor's troops fought "
     "with bows, lances, matchlocks, and obsolete smoothbore cannons against breech-loading Armstrong artillery and "
     "rifled muskets.",
     "The second catastrophe marched straight up the road to Beijing. In September 1860, during the Second Opium War, a "
     "British and French force shattered the Qing cavalry at Palikao Bridge, just miles from the capital."),
    (" Nobody inside the court believed a word of it.", ""),
    ("Weeks later, in deliberate retaliation for the Qing court's torture and execution of British and French envoys who "
     "had been seized earlier under a flag of truce, the British High Commissioner, Lord Elgin, ordered his soldiers to "
     "loot and burn the Yuanmingyuan",
     "Weeks later, in revenge for the torture and killing of British and French envoys seized under a flag of truce, "
     "Lord Elgin ordered his troops to loot and burn the Yuanmingyuan"),
    ("A century and a half of imperial collections, old paintings, bronze vessels, cloisonné, porcelain, and Baroque "
     "marble fountains designed by Jesuit architects were smashed, stripped, and torched.",
     "A century and a half of treasures, paintings, porcelain, and European-style marble palaces were stripped, smashed, "
     "and torched."),
    (" in October 1860 to get foreign troops out of the capital.", " in October 1860."),
    (" of an empire in meltdown—provincial tax arrears, foreign treaty demands, troop deployments, and the bitter personal "
     "hatreds dividing the imperial family.", " of an empire in meltdown."),
    ("Leading them was Sushun, a sharp-tongued, intensely ambitious imperial clansman who despised Prince Gong, distrusted "
     "palace women, and recognized instantly what Noble Consort Yi was becoming.",
     "Leading them was Sushun, an ambitious imperial clansman who despised Prince Gong and distrusted palace women."),
    # ch4
    ("On paper, Sushun and his seven fellow regents held total command over China. They controlled the imperial "
     "bodyguard surrounding the Rehe resort. They controlled the Grand Council clerks. They drafted every imperial decree "
     "issued in the five-year-old emperor's name.",
     "On paper, Sushun and his seven fellow regents now ran China in the boy emperor's name."),
    ("Yet Xianfeng had embedded a tiny bureaucratic choke point inside his deathbed arrangement. Before any decree "
     "written by the Eight Regents became legally binding across the provinces, it required",
     "Yet before any decree of the Eight Regents became law, it required"),
    (" One carried the unimpeachable seniority of the late emperor's legal wife. The other carried the primal leverage of "
     "the reigning emperor's mother.", ""),
    ("Cixi and Ci'an refused to stamp decrees they had not reviewed, or quietly stalled orders that strengthened the "
     "regents' personal faction. When Sushun snapped at them that imperial widows had no business questioning senior "
     "ministers—even allegedly banging tables and refusing them audiences—Cixi did not erupt in useless rage. She "
     "analyzed the chessboard.",
     "Cixi and Ci'an refused to stamp decrees they had not reviewed. When Sushun snapped that imperial widows had no "
     "business questioning ministers, Cixi did not rage. She studied the board."),
    ("First, Empress Dowager Ci'an—pious, mild-tempered, and completely uninterested in daily administration—was deeply "
     "offended and frightened by Sushun's arrogance. Cixi cultivated her co-widow with meticulous patience, always "
     "yielding ceremonial precedence to Ci'an, always consulting her first, and convincing her",
     "First, Ci'an—mild and uninterested in daily government—was offended and frightened by Sushun's arrogance. Cixi "
     "won her over patiently, always deferring to her, and convincing her"),
    ("Alone, Cixi was merely a promoted concubine. Standing shoulder to shoulder with Empress Dowager Ci'an, she held "
     "unassailable dynastic legitimacy.",
     "Alone, Cixi was a promoted concubine. Beside Ci'an, she spoke for the dynasty."),
    ("While Sushun and the regents had fled safely north with Xianfeng in 1860, Prince Gong had stayed behind to "
     "negotiate peace with the British and French, earning diplomatic credibility with Western ministers—",
     "Prince Gong had stayed behind in 1860 to make peace with Britain and France, winning the trust of Western ministers—"),
    ("Under Confucian filial piety, Sushun could not refuse a prince the right to mourn his emperor—so instead, Sushun tried",
     "Sushun could not refuse a brother the right to mourn—so instead, he tried"),
    ("Historical accounts vary on how they bypassed Sushun's guards—some say Prince Gong slipped into the inner quarters "
     "disguised as a minor officer, others that Ci'an used her unchallengeable rank as Senior Empress Dowager to dismiss "
     "the regents from the mourning chamber for a private family conversation. Either way,",
     "Accounts differ on how they got past Sushun's watch. Either way,"),
    ("to secure the city gates, line up loyal Banner troops, and prepare pre-written arrest warrants.",
     "to prepare troops and arrest orders."),
    ("Cixi calmly argued that the five-year-old emperor and two grieving widows could not survive weeks sleeping in "
     "freezing roadside tents. They should take a fast, direct route ahead to Beijing and wait at the city gates to "
     "formally receive the late emperor's casket.",
     "Cixi argued that the boy emperor and the two widows should go ahead by a faster road and wait in Beijing to receive "
     "the coffin."),
    ("—clinging to the medieval assumption that real authority marched beside the dead monarch's body.", "."),
    ("charging all Eight Regents with sabotaging peace negotiations, usurping authority, and sowing discord inside the "
     "royal family.", "charging the regents with usurping authority."),
    ("The remaining five regents were stripped of titles, banished to the frontier, or reduced to commoners.",
     "The other five were dismissed or banished."),
    ("Because strict Qing palace etiquette forbade male ministers from looking directly upon the faces of imperial widows,",
     "Because male ministers could not look upon the faces of imperial widows,"),
    ("Each morning at dawn, grand councilors knelt on the cold marble floor to report on rebellions, floods, silver "
     "deficits, and foreign treaties.", "At dawn, grand councilors knelt to report on rebellions, floods, and treaties."),
    # ch5
    ("For the first time in imperial history, the Qing court established a permanent modern foreign office, the Zongli "
     "Yamen, quietly loosening the centuries-old fiction that foreign nations were merely tributary vassals bringing gifts "
     "to the Son of Heaven.",
     "The court set up its first foreign office, the Zongli Yamen, quietly loosening the old fiction that foreign nations "
     "were vassals bringing tribute to the Son of Heaven."),
    ("She backed the creation of the Tongwen Guan, a Western-style interpreter and science college where young Chinese "
     "officials studied international law, astronomy, mathematics, and European languages.",
     "She backed the Tongwen Guan, a college for foreign languages and science."),
    ("then built some of China's first modern arms factories, like the Jiangnan Arsenal in Shanghai, steamship dockyards "
     "at Fuzhou, coal mines, telegraph networks, and a state-backed steamship merchant fleet.",
     "then built arsenals like Jiangnan in Shanghai, the Fuzhou shipyard, mines, telegraphs, and a steamship company."),
    ("began exercising too much independent authority and drawing praise from Western diplomats as the true head of China,",
     "grew too powerful,"),
    ("When conservatives petitioned furiously that telegraph poles disturbed ancestral feng shui and railways desecrated graves,",
     "When conservatives protested that railways disturbed graves and feng shui,"),
    ("the exact opposite of Japan's Meiji Restoration, which launched in 1868 and ruthlessly centralized Japan's entire tax "
     "system, army, navy, and education apparatus around national survival.",
     "the opposite of Japan's Meiji Restoration, which from 1868 pulled taxes, army, navy, and schools into one national machine."),
    ("After twelve years at the pinnacle of power, Cixi was legally required to retire into ceremonial motherhood.",
     "After twelve years in power, Cixi had to step back."),
    ("Raised by obsequious eunuchs under his mother's suffocating scrutiny, Tongzhi chafed bitterly against her control. "
     "Even his imperial wedding degenerated into a cold proxy war between",
     "Tongzhi chafed against his mother's control. Even his wedding became a contest between"),
    ("Unprepared for the grind of state administration and resentful of his mother's interference in his marriage, the "
     "teenage emperor, according to persistent rumors,", "According to persistent rumors, the teenage emperor"),
    ("—so the new child emperor could perform ancestral sacrifices as the adopted son of Tongzhi.", "."),
    ("Modern historians generally attribute Ci'an's death to a sudden cerebral hemorrhage or stroke, though dark rumors of "
     "poisoned pastries lingered for generations.",
     "Historians generally think it was a stroke, though rumors of poisoned cakes lingered for generations."),
    ("And over the next fourteen years, she would walk straight into the controversy that still defines her name around the globe.",
     "And she was about to walk into the controversy that still defines her name."),
    # ch6
    ("For more than a century, tour guides, textbooks, and online documentaries have repeated the same clean, devastating "
     "indictment about this stone boat and the sprawling Summer Palace behind it: that while Meiji Japan built modern "
     "steel warships across the Yellow Sea, Empress Dowager Cixi embezzled the Chinese navy's budget to renovate her "
     "luxury garden for her sixtieth birthday—starving the Beiyang Fleet of modern cruisers and ammunition, and "
     "single-handedly causing China's catastrophic defeat in the First Sino-Japanese War of 1894.",
     "For more than a century, guides, textbooks, and documentaries have told the same story about it: while Japan built "
     "steel warships, Cixi spent the Chinese navy's budget on her garden for her sixtieth birthday—and single-handedly "
     "lost China's war with Japan in 1894."),
    ("Yes—that part is thoroughly documented. We have the primary paper trail. In 1885, after France humiliated China's "
     "southern fleet during the Sino-French War,",
     "Yes—that part is well documented. In 1885, after France destroyed a Chinese fleet in the Sino-French War,"),
    ("Eager to honor Cixi ahead of her upcoming formal retirement in 1889 and her landmark sixtieth birthday in 1894, "
     "Prince Chun and court officials initiated a massive reconstruction of the ruined imperial gardens northwest of "
     "Beijing, which had sat damaged since the 1860 burning.",
     "Eager to honor Cixi before her retirement and her sixtieth birthday, Prince Chun began rebuilding the imperial "
     "gardens northwest of Beijing, ruined since 1860."),
    ("In 1888, right as the Summer Palace reconstruction gathered speed, China's", "In 1888, China's"),
    ("First, the Beiyang Fleet did not lose simply because Cixi bought marble pavilions. It lost a technological arms "
     "race in rate of fire.", "First, the fleet lost an arms race in rate of fire."),
    ("To be clear, her retirement was never complete—she still reviewed major memorials, controlled key senior "
     "appointments, and expected Guangxu to come and pay his respects regularly. Yet the aggressive push into war with "
     "Japan over Korea in 1894 was championed heavily by Guangxu's own hawkish Confucian tutors, who convinced the "
     "idealistic young emperor that China could effortlessly smash Japan in weeks.",
     "Her retirement was never complete—she still saw major memorials and controlled top appointments. Yet the push for "
     "war over Korea in 1894 came largely from Guangxu's own hawkish tutors."),
    ("Instead, China suffered its most psychologically devastating defeat of the nineteenth century. Under",
     "The result was a crushing defeat. Under"),
    ("What it did expose—with blinding clarity—was a decayed imperial system where an aging autocrat's birthday spectacle "
     "and a courtier's flattery could command millions of taels while front-line sailors went to war with mismatched "
     "ammunition.",
     "What it exposed was a court where a birthday spectacle could command millions of taels while sailors went to war "
     "short of good shells."),
    ("He had reached an explosive conclusion: buying foreign cannons and steamships was no longer enough. China had to "
     "tear down and rebuild its entire political system.",
     "His conclusion: buying foreign guns was not enough; China had to rebuild its whole political system."),
    # ch7
    ("an astonishing blizzard of more than a hundred imperial decrees", "more than a hundred decrees"),
    ("the establishment of modern bureaus for commerce, mining, agriculture, and railways, the modernization of the army "
     "and legal system,", "new bureaus for trade, mining, and railways, a modern army,"),
    ("Here is a crucial fact omitted by almost every surface-level Cixi video:", "Here is a fact many retellings skip:"),
    ("Because Guangxu and Kang Youwei did not merely try to reform an empire—they attempted to rewrite a "
     "two-thousand-year-old bureaucracy in about a hundred days, alienated almost every vested interest in Beijing "
     "simultaneously, and then stumbled into an amateurish military plot.",
     "Because the reformers tried to rewrite a two-thousand-year-old bureaucracy in about a hundred days, alienated almost "
     "every interest in Beijing at once, and then stumbled into a military plot."),
    ("panicked officials whose livelihoods Guangxu had just erased with a stroke of his brush were pouring out to the "
     "Summer Palace, weeping on the marble flagstones and begging Cixi to save the dynasty from what they called a cabal "
     "of reckless zealots.",
     "officials who had lost their posts were hurrying to the Summer Palace, begging Cixi to save the dynasty from "
     "reckless zealots."),
    ("Rumors reached his inner study that Cixi and Ronglu intended to depose him during an upcoming military inspection "
     "scheduled for Tianjin in October.",
     "Rumors said Cixi and Ronglu planned to depose him at a military review in Tianjin in October."),
    ("a rising, fiercely pragmatic military modernizer named Yuan Shikai, commander of a Western-drilled "
     "seven-thousand-man elite division stationed south of Beijing.",
     "Yuan Shikai, commander of a Western-drilled army of about seven thousand men near Tianjin."),
    ("slipped secretly into Yuan Shikai's Beijing residence and placed an audacious proposition on the table: march your "
     "troops swiftly to the Summer Palace, assassinate Ronglu, surround Empress Dowager Cixi's residence, and, by Yuan's "
     "own account, take control of the Empress Dowager so the emperor can govern without interference.",
     "came secretly to Yuan Shikai's lodgings in Beijing with an audacious proposal: kill Ronglu, bring your troops to "
     "Beijing, surround the Summer Palace—and, by Yuan's own account, take the Empress Dowager out of the way so the "
     "emperor can govern."),
    ("Yuan Shikai listened silently. He looked at the power equation with cold clarity.", "Yuan weighed the odds."),
    ("and controlled Ronglu's entire northern military apparatus.", "and had Ronglu's armies."),
    ("who deliberately refused to flee because he believed no true revolution succeeded without martyrs",
     "who refused to flee, saying reform needed martyrs"),
    ("escaped narrowly to Hong Kong and Japan with British and Japanese assistance.",
     "escaped abroad with British and Japanese help."),
    ("a small, scenic island jutting into the South Lake just west of the Forbidden City.",
     "a small island in the South Lake beside the Forbidden City."),
    ("sat in a silent lakeside pavilion watching wind ripple through lotus reeds, escorted out only on formal court "
     "mornings to sit wordlessly beside his aunt like a painted statue while she governed once again from behind the "
     "yellow silk screen.",
     "sat in a silent lakeside pavilion, brought out for court ceremonies to sit wordlessly beside his aunt while she "
     "governed once again."),
    # ch8
    ("deeply embittered by Western diplomatic meddling, and surrounded by fiercely xenophobic Manchu princes who fed her "
     "pride and fury.", "bitter at Western meddling, and surrounded by anti-foreign princes who fed her anger."),
    ("Driven by famine, economic displacement from foreign railways, and rage over aggressive foreign missionaries and "
     "territorial grabs, the Boxers practiced spirit-possession martial rituals they claimed rendered their bodies "
     "impervious to European bullets.",
     "Driven by famine and by rage at missionaries and foreign land grabs, the Boxers believed their rituals made them "
     "immune to bullets."),
    ("sixty-four-year-old Cixi—the woman who had survived four decades through ice-cold calculation—",
     "Cixi—who had survived four decades by cold calculation—"),
    ("tore through the Boxers' supposed bullet-proof charms, smashed Beijing's eastern gates,", "fought its way into Beijing"),
    ("alongside permanent foreign garrisons stationed inside the capital.", "plus foreign troops stationed in the capital."),
    # ch9
    ("she enacted almost every single modernization measure she had executed Guangxu's advisers for proposing four years earlier.",
     "she enacted much of what she had executed Guangxu's reformers for proposing."),
    ("The foreign powers had calculated that executing her would shatter China into warlord chaos and destroy "
     "international commerce. So they allowed her to keep the throne.",
     "The foreign powers had decided that toppling her would only bring chaos, so they let her keep the throne."),
    ("She invited the wives of foreign ambassadors directly into the Forbidden City for elaborate garden banquets—",
     "She invited diplomats' wives into the palace—"),
    (", bringing modern Western glass-plate cameras into the sacred imperial courtyards.", ", to photograph her."),
    # ch10
    ("a joint investigation uniting the China Institute of Atomic Energy, the Beijing Public Security Bureau's Forensic "
     "Science Center, and the Qing History Compilation Commission subjected two strands of Guangxu's hair, bone fragments, "
     "and swatches of his burial garments to neutron activation analysis and atomic fluorescence spectrometry.",
     "a joint team of nuclear scientists, police forensic experts, and Qing historians tested two strands of Guangxu's "
     "hair, bone fragments, and pieces of his burial clothes."),
    ("Yet Yuan held no unrestricted physical access to the locked inner chambers of Yingtai Island without palace accomplices.",
     "Yet Yuan could not reach the guarded island without palace accomplices."),
    # ch11
    ("—even ordering completed halls torn down and rebuilt with rare hardwoods, gold leaf, and carved marble ramps that "
     "positioned her imperial phoenix above the emperor's dragon, literally inverting centuries of dynastic iconography.",
     "—even having finished halls torn down and rebuilt with rare hardwoods and gold leaf, and a carved marble ramp that "
     "puts her phoenix above the emperor's dragon."),
    ("When soldiers hacked open Cixi's outer and inner lacquered coffins with axes and bayonets, witnesses later claimed "
     "her face had remained eerily lifelike inside the airtight vault—until rushing outside air darkened her skin.",
     "When the soldiers broke open her coffin, witnesses later claimed, her face still looked eerily lifelike—until the "
     "air reached it."),
]

TRIMS += [
    # second pass (7,048 -> ~6,600 words)
    ("He named his five-year-old son Zaichun as the new emperor—who would reign under the era name Tongzhi. To run the "
     "empire until the boy reached adulthood, Xianfeng appointed a Board of Eight Regents, tightly controlled by Sushun "
     "alongside two powerful Manchu princes, Zaiyuan and Duanhua. Neither Prince Gong in Beijing nor the boy's mother "
     "were given seats on that board.",
     "He named his five-year-old son Zaichun as the new emperor, to reign as Tongzhi, and appointed eight regents to rule "
     "for him, led by Sushun and two Manchu princes, Zaiyuan and Duanhua. Neither Prince Gong nor the boy's mother got a seat."),
    ("Xianfeng had always been fragile; humiliation destroyed what was left of him. By court accounts, he coughed blood, "
     "drank through the afternoon, and refused to return to Beijing even after Prince Gong signed the humiliating "
     "Convention of Peking in October 1860.",
     "Humiliation broke what was left of Xianfeng. He refused to return to Beijing even after Prince Gong signed the "
     "Convention of Peking in October 1860."),
    ("Second, Sushun had left an armed, brilliant mortal enemy waiting back in Beijing:", "Second, Sushun had left a mortal enemy in Beijing:"),
    ("In late October, the court had to transport Xianfeng's massive lacquered timber coffin back to Beijing for state "
     "burial. Carried on the shoulders of well over a hundred bearers across steep mountain passes, the funeral cortege "
     "moved at an agonizing crawl—barely a few miles per day.",
     "In late October, Xianfeng's huge coffin had to go back to Beijing. Carried by well over a hundred bearers over "
     "mountain passes, it moved at a crawl."),
    ("rolled safely through the gates of the Forbidden City. Prince Gong was waiting inside with armed troops loyal to him.",
     "reached Beijing safely. Prince Gong was waiting with troops loyal to him."),
    ("Because Zaiyuan and Duanhua were imperial princes, they were \"granted the imperial mercy\" of hanging themselves "
     "with strips of white silk inside their prison cells.",
     "Zaiyuan and Duanhua, as imperial princes, were \"allowed\" to take their own lives."),
    ("Cixi grasped a hard reality that older Manchu aristocrats refused to admit: Confucian essays and Manchu archery "
     "could not stop European steamships or Taiping rifles. Working closely with Prince Gong, she authorized the "
     "Self-Strengthening Movement—Ziqiang Yundong.",
     "Working with Prince Gong, she backed what became known as the Self-Strengthening Movement."),
    ("Even more decisively, she broke old Manchu ethnic taboos by granting sweeping military and fiscal authority to "
     "gifted Han Chinese provincial leaders—", "She also gave sweeping military and tax powers to Han Chinese leaders—"),
    ("The answer lies in Cixi's supreme governing rule. She was not an ideologue of reform, and she was not an ideologue "
     "of reaction. She was an ideologue of equilibrium—specifically, the political equilibrium that kept her "
     "indispensable at the center.",
     "The answer lies in her one governing rule. She was not a reformer, and not a reactionary. She was a keeper of "
     "balance—the balance that kept her at the center."),
    ("Whenever any minister grew powerful enough to threaten her personal authority, she clipped his wings swiftly enough "
     "to remind the entire court who held the reins.",
     "Whenever any minister grew powerful enough to threaten her, she clipped his wings."),
    ("It was brilliant short-term crisis management. It kept the Qing throne upright. Yet it also guaranteed that Chinese "
     "modernization stayed fragmented, regionalized, and hostage to court rivalries—",
     "It kept the throne upright. Yet it also kept Chinese modernization fragmented and hostage to court rivalries—"),
    ("Meanwhile, inside the Forbidden City, Cixi confronted an unavoidable biological clock: her own son was growing up.",
     "Meanwhile, her own son was growing up."),
    ("—a personal slight his mother never forgave.", "—a slight his mother did not forget."),
    ("In December 1874, he came down with what palace physicians officially diagnosed as smallpox—though persistent "
     "whispers across Beijing claimed it was syphilis.",
     "In December 1874, he fell ill with what the palace called smallpox—though whispers across Beijing said syphilis."),
    ("If that law were followed, Tongzhi's young widow, Lady Alute, would automatically become the new Empress Dowager "
     "and regent—while Cixi would be kicked upstairs into powerless retirement as a \"Grand Empress Dowager.\"",
     "If that law were followed, Cixi would be kicked upstairs as a powerless \"Grand Empress Dowager.\""),
    ("Because Zaitian belonged to the same generation as Tongzhi, he could not be adopted as Tongzhi's son. Instead, Cixi "
     "had him adopted retroactively as Xianfeng's son—making herself, once again,",
     "Zaitian was of Tongzhi's own generation, so he was adopted as Xianfeng's son instead—making Cixi, once again,"),
    ("Six years later, in April 1881, Empress Dowager Ci'an—Cixi's only remaining co-regent and the sole person inside "
     "the palace who technically outranked her—fell suddenly ill after a morning audience and died that very evening at "
     "forty-three years old.",
     "In April 1881, Ci'an—the only person in the palace who technically outranked Cixi—fell suddenly ill and died "
     "that evening, at forty-three."),
    ("Second, China did not fight Japan as a unified nation. The Qing military maintained four separate regional "
     "fleets—Beiyang, Nanyang, Fujian, and Guangdong.",
     "Second, China did not fight Japan as one nation. It kept four separate regional fleets."),
    ("Even if Cixi had never laid a single tile at the Summer Palace, the Qing Empire's decentralized tax system "
     "collected, by most estimates, a fraction of the per-capita revenue that Meiji Japan's centralized industrial state "
     "poured into naval expansion.",
     "Even without the Summer Palace, the Qing's loose tax system raised, by most estimates, a fraction of what Meiji "
     "Japan's central state poured into its navy."),
    ("Guided by the radical Cantonese scholar Kang Youwei and his brilliant young disciple Liang Qichao,",
     "Guided by the scholar Kang Youwei and his disciple Liang Qichao,"),
    ("Then she hit an immovable diplomatic wall: Western powers and China's own powerful southern Han governors made "
     "clear that removing Guangxu would trigger open provincial revolt and foreign intervention.",
     "Then she hit a wall: foreign powers and China's powerful southern governors made clear they would not accept it."),
    ("It was Cixi's most complete victory over domestic rivals. And by surrounding herself exclusively with hardline "
     "anti-foreign Manchu princes in its aftermath, it blinded her straight into the worst disaster of her entire life.",
     "It was her most complete victory at home. But it left her surrounded by anti-foreign princes—and led her into the "
     "worst disaster of her life."),
    ("Second, she launched an audacious international public-relations campaign aimed directly at Western capitals.",
     "Second, she set out to win over the West."),
    ("She hired an American portrait painter, Katharine Carl, to reside inside the palace for nine months and execute a "
     "monumental oil portrait of her to ship to the 1904 St. Louis World's Fair—where it was a centerpiece of the "
     "Chinese exhibition before being presented as a gift to the United States.",
     "The American painter Katharine Carl spent about nine months at court painting her portrait for the 1904 St. Louis "
     "World's Fair; afterwards it was given to the United States."),
    ("Across the palace complex, Emperor Guangxu was also chronically unwell, plagued by fatigue, back pain, and "
     "respiratory complaints—", "Guangxu was also chronically ill—"),
    ("Suspect Two: Chief Eunuch Li Lianying or panicked senior eunuchs acting on their own survival instincts, knowing "
     "Guangxu despised them and would execute them the instant he stepped off his island.",
     "Suspect Two: Chief Eunuch Li Lianying, or senior eunuchs who feared what Guangxu would do to them once he was free."),
]

TRIMS += [
    ("Many low-rank concubines spent decades watering potted peonies, embroidering silk slippers, and growing old inside "
     "a courtyard until they died without ever seeing the emperor's face a second time.",
     "Many low-rank concubines grew old in a courtyard without ever seeing the emperor again."),
    ("Every Banner official's daughter between thirteen and seventeen had to present herself at the palace for inspection "
     "before her family was legally allowed to arrange her marriage.",
     "Every Banner daughter of the right age had to be inspected at the palace before her family could arrange her marriage."),
    ("Her father, Huizheng, was a mid-ranking Banner official serving as a circuit intendant in Anhui province. Within a "
     "year, he would die in disgrace and financial ruin—caught up in the administrative chaos sweeping southern China.",
     "Her father, Huizheng, was a mid-ranking official, a circuit intendant in Anhui province. Within a year, he would be "
     "disgraced and dead—caught up in the chaos sweeping southern China."),
    ("Formally, Ci'an and Cixi were equal co-regents, while Prince Gong served as Prince-Regent managing daily administration.",
     "Formally, the two widows shared the regency, with Prince Gong running daily business."),
    ("Not even her own senior Han Chinese governors obeyed her. Li Hongzhang, Zhang Zhidong, and Yuan Shikai—now governor "
     "of Shandong—treated the war edict as an illegitimate order, ignored it, and signed separate neutrality pacts with "
     "foreign consuls to keep central and southern China out of the fighting.",
     "Her own senior governors would not obey. Li Hongzhang, Zhang Zhidong, Yuan Shikai, and others treated the war "
     "edict as an illegitimate order and made their own deals with foreign consuls to keep their provinces out of the fighting."),
    ("sponsored thousands of Chinese students studying in Japan and Europe,", "sent thousands of students abroad,"),
    ("Under the cynical pretext of conducting \"military exercises\" against bandits in the hills east of Beijing,",
     "Under the cover of \"military exercises\" in the hills east of Beijing,"),
]
