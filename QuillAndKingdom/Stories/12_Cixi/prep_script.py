"""12 Cixi: Cixi.md (user's script) -> 'Story Script.txt' (spoken words only) + visuals.md (the notes).

Keeps the user's spoken words, except the FIXES below (strict quality gate: claims that are wrong, disputed or rest on
popular legend are corrected or hedged). Drops the production notes ([VISUAL: ...], [SFX: ...]) and the markdown
(** bold, * italics). Each COLD OPEN / CHAPTER heading becomes a '## N. Title' chapter.

Usage: python -I -X utf8 prep_script.py   (run inside the story folder)
"""
import re

FIXES = [
    # cold open: the study ran 2003-2008, results announced Nov 2008; samples from Chongling (Western Qing Tombs)
    ("In November 2008, a team of Chinese forensic police scientists, historians, and nuclear physicists stepped into a "
     "high-security laboratory outside Beijing carrying a tiny, century-old strand of human hair. It had been lifted "
     "decades earlier from an imperial coffin buried in the western hills. For one hundred years, the official court "
     "medical diaries had insisted that the man inside that coffin—the thirty-seven-year-old Guangxu Emperor—had wasted "
     "away slowly from chronic kidney failure, tuberculosis, and lifelong weakness.",
     "In November 2008, a team of Chinese forensic police scientists, historians, and nuclear physicists announced what "
     "they had found in a few century-old strands of human hair. The hair had come from an imperial coffin in the "
     "Western Qing Tombs. For one hundred years, the official story had been that the man inside that coffin—the "
     "thirty-seven-year-old Guangxu Emperor—had wasted away from a long illness."),
    ("The lab tests took five years of painstaking cross-checking to verify.",
     "The tests took five years of painstaking cross-checking."),
    ("The Guangxu Emperor had been murdered.", "The Guangxu Emperor had been poisoned."),
    ("she was a sixteen-year-old girl from a financially struggling Manchu bureaucratic family,",
     "she was a sixteen-year-old girl from a Manchu official's family of modest standing,"),
    ("we have to follow five physical objects she left behind: a jade seal, a stone boat,",
     "we have to follow five physical objects she left behind: a carved seal, a stone boat,"),
    # ch1
    ("She was neither unusually tall nor conventionally plump by the standards of nineteenth-century Qing court beauty. "
     "Yet contemporary observers noted her sharp, calculating gaze, erect bearing, and one skill that separated her "
     "immediately from most Manchu Banner girls: she was genuinely literate in classical Chinese, not merely "
     "conversational Manchu. She could read official dispatches, follow court calligraphy, and recite historical precedents.",
     "By most accounts, she had one skill that set her apart from most Manchu Banner girls: she could read Chinese, "
     "not merely speak Manchu. In time, she would read official dispatches as well as any clerk."),
    # Qing palace rules: a guiren's yearly allowance was 100 taels, with four maids
    ("received a modest annual stipend of two hundred taels of silver, fixed daily rations of pork, rice, tea, and "
     "charcoal, and just four palace maids. She could not speak to the emperor unless spoken to. She could not write "
     "freely to the outside world without eunuch oversight.",
     "received a modest annual stipend of one hundred taels of silver, fixed daily rations of pork, rice, tea, and "
     "charcoal, and just four palace maids."),
    ("Most sixth-rank concubines spent forty silent years", "Many low-rank concubines spent decades"),
    # the name-plaque ritual comes from later palace accounts
    ("Even the mechanics of imperial intimacy were deliberately engineered to strip palace women of personal influence. "
     "Each evening after dinner,",
     "According to palace accounts written down much later, even the emperor's nights followed a procedure. Each evening after dinner,"),
    ("If the emperor flipped a plaque face down, that woman was summoned. She was bathed, stripped completely bare to "
     "prove she carried no concealed blades or poison, wrapped tightly in a quilted cloak, and carried on a eunuch's "
     "back into the emperor's bedchamber.",
     "If the emperor turned a plaque over, that woman was summoned, searched for hidden blades or poison, wrapped in a "
     "quilted cloak, and carried on a eunuch's back to the emperor's chamber."),
    ("The eunuch waited outside the threshold with a leather-bound ledger, logging the exact date and hour of the "
     "encounter so court historians could verify paternity if a child resulted. When the eunuch called out that the "
     "allotted time had expired, the woman slid backward out of the bed from the foot end, was wrapped again in her "
     "cloak, and was carried back to her courtyard.",
     "A eunuch waited outside with a ledger, logging the date and hour, so that any child's paternity could be proven. "
     "When the eunuch called out that the time was up, she was carried back to her courtyard."),
    ("It was a biological assembly line built for one purpose:", "If those accounts are right, it was a system built for one purpose:"),
    ("He had inherited the throne at nineteen in 1850,", "He had inherited the throne at eighteen in 1850,"),
    ("He was physically frail, walked with a slight limp from a boyhood horse-riding accident,",
     "He was physically frail, by many accounts walked with a slight limp from a riding accident,"),
    ("Xianfeng increasingly retreated into wine, Peking opera, and opium.",
     "Xianfeng, by many accounts, increasingly retreated into wine, opera, and opium."),
    ("Lan studied the paperwork. Because she could read classical Chinese memorials rapidly, remembered the names and "
     "rivalries of provincial governors, and possessed a crisp, disciplined hand with a brush, she quietly made herself "
     "indispensable in the one room where imperial power actually lived—the emperor's study.",
     "According to later accounts, Lan studied the paperwork. Because she could read the memorials and remembered the "
     "names and rivalries of provincial governors, she slowly made herself useful in the one room where imperial power "
     "actually lived—the emperor's study."),
    # ch2
    ("Inside the Forbidden City, a daughter brought a polite ceremonial bolt of silk and a line in the registry. A son",
     "Inside the Forbidden City, a son"),
    ("Within hours, Xianfeng promoted her to Consort Yi.", "That same day, Xianfeng promoted her to Consort Yi."),
    # guiren -> pin -> fei -> guifei = three steps
    ("In five years, the impoverished circuit intendant's daughter from Pewter Lane had climbed four rungs of the Qing hierarchy.",
     "In five years, the circuit intendant's daughter had climbed three rungs of the Qing hierarchy."),
    ("Before the rebellion was finally crushed in 1864, more than twenty million people would die.",
     "Before the rebellion was finally crushed in 1864, by most estimates more than twenty million people would die."),
    # Xianfeng was born July 1831: 29 in September 1860
    ("the thirty-year-old emperor announced", "the twenty-nine-year-old emperor announced"),
    ("For three days and three nights, black ash rained down over northwestern Beijing. Three centuries of imperial "
     "archives, Song and Ming paintings,",
     "For days, black ash rained down over northwestern Beijing. A century and a half of imperial collections, old paintings,"),
    ("Two hundred kilometers away in the mountain villas of Rehe,", "More than two hundred kilometers away in the mountain villas of Rehe,"),
    ("Xianfeng had always been fragile; humiliation destroyed what was left of him. He coughed blood into silk "
     "handkerchiefs, drank heavy yellow wine through the afternoon, smoked opium deep into the night, and refused",
     "Xianfeng had always been fragile; humiliation destroyed what was left of him. By court accounts, he coughed blood, "
     "drank through the afternoon, and refused"),
    ("he leaned ever harder on Noble Consort Yi to read incoming memorials aloud and draft his vermilion replies. For "
     "the first time in Qing history, an imperial concubine was reading the raw intelligence",
     "he leaned, by many accounts, on Noble Consort Yi to read incoming memorials and help draft his replies. An "
     "imperial concubine was now reading the raw intelligence"),
    ("According to court memoirs, Sushun privately urged", "According to one later story, Sushun privately urged"),
    # ch3: the seals' material isn't sure; keep them 'small seals'
    ("it required two small jade seals stamped at the beginning and end of the document.",
     "it required two small seals stamped at the beginning and end of the document."),
    ("Prince Gong**, the late emperor's sixth brother.", "Prince Gong**, the late emperor's younger brother."),
    ("and, far more importantly, securing the loyalty of **Shengbao** and **Ronglu**, military commanders controlling "
     "the garrisons around the capital.",
     "and, far more importantly, the loyalty of commanders like **Shengbao**, whose troops stood near the capital."),
    ("so instead, Sushun ordered that the two Empress Dowagers never be left alone with Prince Gong for a single minute.",
     "so instead, Sushun tried to make sure the two Empress Dowagers were never left alone with Prince Gong."),
    ("Carried on the shoulders of more than a hundred bearers", "Carried on the shoulders of well over a hundred bearers"),
    ("Before Sushun was even within fifty miles of Beijing, the iron jaws snapped shut.",
     "Before Sushun had even reached Beijing, the trap snapped shut."),
    ("On the morning of November 2, Zaiyuan and Duanhua marched confidently to the Hall of Mental Cultivation expecting "
     "a routine court session.",
     "On November 2, Zaiyuan and Duanhua came to the palace expecting a routine court session."),
    ("When the two princes roared that imperial widows had no right to arrest them, Prince Gong stepped forward with "
     "armed imperial guards and dragged them out in chains.",
     "When the two princes protested that imperial widows had no right to arrest them, guards loyal to Prince Gong "
     "seized them on the spot."),
    ("They found him fast asleep inside a roadside inn at Miyun, yanked him out of bed in his underclothes, and hauled "
     "him back to Beijing inside an open prison cart while angry crowds pelted him with dirt and cabbage leaves.",
     "According to popular accounts, they found him asleep at his lodgings in Miyun, pulled him out of bed, and hauled "
     "him back to Beijing in chains."),
    ("Barely three drops of vermilion ink, two small jade seals, and superior logistics",
     "A stamped edict, two small seals, and superior logistics"),
    ("Three days after Sushun's execution, the court formally inaugurated", "Within weeks, the court formally inaugurated"),
    ("wading through fifty bureaucratic memorials every morning.", "wading through dozens of memorials every morning."),
    # ch4
    ("the **Zongli Yamen**, quietly abandoning", "the **Zongli Yamen**, quietly loosening"),
    ("then built China's first modern arms factories at the Jiangnan Arsenal in Shanghai,",
     "then built some of China's first modern arms factories, like the Jiangnan Arsenal in Shanghai,"),
    ("Seizing on a minor charge of disrespect in court procedure, she stripped him of his title as Prince-Regent, "
     "forcing him to kneel weeping before the throne before partially reinstating him to the Grand Council—humbled, "
     "compliant, and permanently cured of independent ambition.",
     "Seizing on a censor's charge of arrogance, she stripped him of all his posts. By the accounts of the time, he "
     "wept before the throne; weeks later she gave most of his posts back, but never the title of Prince-Regent. "
     "He came back humbled."),
    ("Cixi allowed them to vent—then quietly approved the railway and telegraph contracts anyway.",
     "Cixi allowed them to vent—and, in time, approved the railway and telegraph lines anyway."),
    # Tongzhi was born April 1856: 16 in February 1873
    ("In February 1873, the Tongzhi Emperor turned seventeen and formally assumed personal rule.",
     "In February 1873, the teenage Tongzhi Emperor formally assumed personal rule."),
    ("the teenage emperor began slipping out of the Forbidden City in disguise after dark, wandering Beijing's "
     "teahouses and brothel districts alongside indulgent eunuchs.",
     "the teenage emperor, according to persistent rumors, began slipping out of the Forbidden City in disguise after "
     "dark, wandering Beijing's teahouses and pleasure districts."),
    ("Soldiers dragged the terrified toddler out of his parents' warm bed in the middle of a January night, bundling him "
     "crying into an imperial yellow sedan chair.",
     "According to accounts of that night, the toddler was carried from his parents' home in the January dark, "
     "crying, and taken to the palace in a sedan chair."),
    ("By 1881, Prince Gong was weakened,", "By 1881, Prince Gong was humbled,"),
    ("a fragile nine-year-old boy who trembled whenever his aunt raised her voice.",
     "a nine-year-old boy who was said to tremble whenever his aunt raised her voice."),
    # ch5: the boat has a stone hull; its wooden upper decks were painted to look like marble
    ("a thirty-six-meter pleasure pavilion shaped like a European paddle-wheel steamer, constructed out of solid marble.",
     "a thirty-six-meter pleasure pavilion shaped like a European paddle-wheel steamer, built on a hull of stone."),
    ("As construction costs swelled past twenty million taels of silver, the Admiralty solicited special \"naval defense "
     "contributions\" from provincial governors, parked the silver in banks, and quietly funneled the interest—and "
     "eventually large tranches of principal—into",
     "As construction costs swelled into the millions of taels, the Admiralty solicited special \"naval defense "
     "contributions\" from provincial governors, parked the silver in banks, and quietly funneled the interest—and, by "
     "many estimates, some of the principal—into"),
    ("We know contemporary officials saw right through the accounting shell game. The *Draft History of Qing* preserves "
     "furious memorials from upright court censors like Wu Zhaotai and Wang Renkan. One censor warned bluntly that even "
     "if administrators claimed they were using \"special contributions\" rather than regular tax lines, every tael "
     "pulled out of the provinces was still squeezed from famine-hit farmers while warships went unfunded. Cixi did not "
     "appreciate the lecture—she angrily stripped Wu Zhaotai of his official post.",
     "Officials at the time saw through the accounting game. Court censors protested in writing that, whatever the "
     "label on the money, every tael pulled out of the provinces was still squeezed from the people while warships "
     "went unfunded. Cixi did not appreciate the lecture."),
    ("was widely ranked by foreign naval attaches as the strongest fleet in East Asia, heavier on paper than Japan's.",
     "was often rated the strongest fleet in East Asia, heavier on paper than Japan's."),
    ("Naval historians and revisionist scholars who re-examined the Admiralty's ledgers point to four structural "
     "failures that no single palace renovation can explain:",
     "Naval historians point to four structural failures that no single palace renovation can explain:"),
    ("European shipyards revolutionized naval warfare with rapid-fire breach-loading artillery and faster protected "
     "cruisers. Even if Cixi had never laid a single tile at the Summer Palace, the Qing Empire's decentralized tax "
     "system collected a fraction of the per-capita revenue",
     "European shipyards revolutionized naval warfare with quick-firing guns and faster cruisers, and Japan bought "
     "them while China's fleet stopped growing. Even if Cixi had never laid a single tile at the Summer Palace, the "
     "Qing Empire's decentralized tax system collected, by most estimates, a fraction of the per-capita revenue"),
    ("When Japan attacked Li Hongzhang's northern Beiyang Fleet, China's southern fleets stayed anchored in their home "
     "ports, refusing to sail north to sacrifice their provincial governors' ships.",
     "When Japan attacked Li Hongzhang's northern Beiyang Fleet, China's southern fleets largely stayed in their home "
     "waters, unwilling to risk their provincial governors' ships."),
    ("**systemic corruption rotted the fleet from within**—down to procurement clerks pocketing kickbacks and supplying "
     "warships with defective shells packed with cement or substandard black powder instead of high explosive.",
     "**systemic corruption rotted the fleet from within**—by many accounts down to kickbacks on supplies, and shells "
     "that turned out to be filled with sand or cement instead of explosive."),
    ("When Guangxu reached eighteen, Cixi turned the court over to him", "When Guangxu came of age, Cixi turned the court over to him"),
    ("and expected Guangxu to travel out to kowtow to her every few days.", "and expected Guangxu to come and pay his respects regularly."),
    ("—nearly three years of total imperial government revenue.", "—well over two years of the imperial government's total revenue."),
    # Guangxu was born August 1871: 23 in April 1895
    ("the twenty-four-year-old Guangxu Emperor.", "the twenty-three-year-old Guangxu Emperor."),
    ("For three bitter years after Shimonoseki, Guangxu sat inside the Forbidden City devouring translated histories of "
     "Peter the Great of Russia and Emperor Meiji of Japan.",
     "In the bitter years after Shimonoseki, Guangxu read the reformers' books, including studies of Peter the Great "
     "of Russia and of Meiji Japan."),
    # ch6
    ("and the immediate abolition of dozens of traditional government agencies that employed tens of thousands of "
     "Manchu and Han bureaucrats.",
     "and the abolition of old government offices whose officials suddenly had no jobs."),
    ("In June 1898, she told Guangxu plainly that", "According to court accounts, she told Guangxu that"),
    ("they attempted to rewrite a two-thousand-year-old bureaucracy in twelve weeks,",
     "they attempted to rewrite a two-thousand-year-old bureaucracy in about a hundred days,"),
    ("Top: Cixi", "Top: Cixi"),
    ("and place her under permanent confinement so the emperor can govern without interference.",
     "and, by Yuan's own account, take control of the Empress Dowager so the emperor can govern without interference."),
    ("Yuan Shikai boarded the next train back to Tianjin—and handed the entire plot straight to Ronglu.",
     "Yuan Shikai went back to Tianjin—and told Ronglu. Historians still argue whether his betrayal started the "
     "crackdown or only made it harsher."),
    ("Before dawn on September 21, 1898, she swept back from the Summer Palace into the Forbidden City flanked by loyal "
     "guards. Guangxu was ambushed inside his own chambers, forced to kneel before his furious aunt as she raged at his "
     "betrayal, and stripped instantly of effective authority.",
     "Having returned from the Summer Palace two days earlier, on September 21, 1898, she announced that she was taking "
     "back the government. By later accounts, she confronted Guangxu furiously, and he was stripped of all real authority."),
    ("Her first instinct was to depose him outright. She even invited a French legation physician to examine Guangxu, "
     "hoping to publish an official medical certificate declaring him too sick to reign, and she quietly named a "
     "fourteen-year-old son of a conservative Manchu prince as heir apparent.",
     "Her first instinct, many believed, was to depose him outright. The court announced that he was gravely ill, a "
     "French legation doctor was allowed to examine him, and in early 1900 she named the teenage son of a conservative "
     "Manchu prince as heir apparent."),
    ("In winter, when the lake froze solid, palace guards patrolled the ice. In summer, the single wooden bridge linking "
     "the island to the northern shore was physically removed whenever she wished. Every eunuch who brought his meals "
     "reported directly to Cixi.",
     "According to the stories told later, the bridge linking the island to the shore could be taken away, and the "
     "eunuchs who served him reported to Cixi."),
    # ch7
    ("In June 1900, she issued an imperial decree formally declaring war on eight foreign powers simultaneously: "
     "Britain, France, Germany, Russia, the United States, Japan, Italy, and Austria-Hungary.",
     "In June 1900, she issued an imperial decree declaring war on the foreign powers—in effect, on eight nations at "
     "once: Britain, France, Germany, Russia, the United States, Japan, Italy, and Austria-Hungary."),
    ("The war lasted fifty-five days.", "The siege of the foreign legations in Beijing lasted fifty-five days."),
    ("coolly dismissed the imperial war edict as a \"rebel forgery,\" ignored Beijing's orders,",
     "treated the war edict as an illegitimate order, ignored it,"),
    ("the supreme ruler of China stripped off her embroidered silk robes, dressed in coarse blue cotton peasant clothes, "
     "trimmed off her famously long imperial fingernails, and climbed into a rattling, springless mule cart.",
     "the supreme ruler of China, by the accounts of those with her, dressed in plain blue cotton clothes, put up her "
     "hair like a commoner, and climbed into a rattling mule cart."),
    ("Minutes before fleeing, according to well-established palace testimony, she ordered her eunuchs to throw "
     "Guangxu's outspoken Pearl Consort down a narrow stone well inside the Forbidden City—declaring that the young "
     "woman was too fragile to travel and risked dishonor at the hands of invading soldiers.",
     "Before fleeing, according to the later testimony of palace eunuchs, she had Guangxu's outspoken Pearl Consort "
     "thrown down a well inside the Forbidden City."),
    ("For months, Cixi and her captive emperor fled across seven hundred miles", "For two months, Cixi and her captive emperor fled across hundreds of miles"),
    ("At one impoverished village stop, the woman who routinely dined before a hundred dishes served on jade and "
     "porcelain ate coarse millet porridge out of a chipped earthenware bowl with her fingers.",
     "At one poor village stop, she later recalled, the woman who usually dined before dozens of dishes was glad of "
     "plain millet porridge."),
    ("Newspapers in London, Berlin, and New York demanded she be hunted down and executed as a war criminal.",
     "Foreign voices in London, Berlin, and New York demanded that she be punished."),
    # ch8: Cixi was born November 1835 -> 67 in 1903
    ("At the center sits a sixty-eight-year-old woman", "At the center sits a sixty-seven-year-old woman"),
    ("Every pearl tassel, every branch of bamboo, every diffused angle of shadowless daylight was art-directed "
     "personally by Empress Dowager Cixi.",
     "Every pearl tassel and every branch of bamboo was there because Empress Dowager Cixi wanted it there."),
    ("standing boldly at the carriage window waving to astonished foreign officers lining the city ramparts—",
     "and, by eyewitness accounts, bowing to the foreigners watching from the city walls—"),
    ("She banned foot-binding for Han women,", "She issued an edict urging an end to foot-binding,"),
    ("clasping the hands of American envoy Sarah Conger with tears in her eyes and speaking warmly of global sisterhood.",
     "holding the hands of Sarah Conger, wife of the American minister, and, by Conger's own account, speaking with "
     "emotion of her regret for the siege."),
    ("where it hung as a centerpiece of the Chinese exhibition before being presented personally to President Theodore Roosevelt.",
     "where it was a centerpiece of the Chinese exhibition before being presented as a gift to the United States."),
    ("Initially wary that photography might steal a person's spirit, Cixi rapidly mastered the medium. She inspected "
     "wet glass proofs carefully, rejected exposures with unflattering shadows across her face, ordered manual "
     "retouching directly on the negatives, and distributed signed formal portraits as diplomatic gifts to European "
     "kings and heads of state.",
     "Cixi took to the medium quickly. Her portraits were retouched on the glass, and she sent formal prints as "
     "gifts to foreign rulers and envoys."),
    ("She grasped something almost no other traditional Asian monarch recognized yet:", "She grasped something new:"),
    ("Within three years, the very Western newspapers that had branded her", "Within a few years, some of the same Western newspapers that had branded her"),
    ("Everyone inside Beijing understood the mortal equation:", "Many inside Beijing understood the mortal equation:"),
    ("avenge his executed 1898 reformers, and almost certainly order the heads of the men",
     "avenge his executed 1898 reformers, and very likely go after the men"),
    # ch9: her birthday was in early November (lunar 10th month); she was 72
    ("In early November 1908, Cixi celebrated her seventy-third birthday at the Summer Palace. Days later, after eating "
     "crab apples and clotted cream, she suffered a violent relapse of dysentery.",
     "In early November 1908, Cixi celebrated her birthday. Days later, she suffered a violent relapse of dysentery."),
    ("—yet according to court records and diplomatic dispatches, he had been walking, writing, and conversing coherently "
     "days earlier. Nothing in his medical chart indicated imminent sudden death.",
     "—yet by some accounts he had been up, reading, and talking only days earlier. Few expected him to die first."),
    ("According to accounts later recorded by palace attendants, he clutched his stomach, writhed across his bed crying "
     "out that his insides were burning, and died around five o'clock in the evening.",
     "According to one of his doctors, he was in terrible pain, clutching his stomach. He died that evening."),
    ("Less than twenty-two hours later, at three o'clock on the afternoon of November 15, 1908,",
     "Less than a day later, on the afternoon of November 15, 1908,"),
    ("Her alleged final political admonition", "Her reported final political admonition"),
    ("For exactly one hundred years, historians debated", "For a hundred years, historians debated"),
    ("They ruled out every innocent hypothesis systematically. Was it arsenic leaching from tomb soil? No—earth samples "
     "outside the coffin and hair taken from Guangxu's empress buried beside him showed normal baseline levels. Was it "
     "long-term exposure from traditional Chinese herbal remedies? No—chronic ingestion distributes arsenic evenly along "
     "the length of a hair shaft. Guangxu's hair displayed an explosive, concentrated spike along a single narrow "
     "segment, while the inner lining of his burial robe around his stomach carried massive concentrations of "
     "**arsenic trioxide**—pure, odorless white arsenic—far exceeding a fatal human dose of two hundred milligrams. "
     "Peak arsenic levels in his hair registered more than two thousand times higher than normal.",
     "They tested the innocent explanations one by one. Was it arsenic from the tomb itself? The samples from around "
     "the remains did not explain it. Was it a lifetime of herbal remedies? The pattern did not fit that either. The "
     "arsenic was concentrated where his stomach had been: the burial clothes over his stomach carried huge amounts of "
     "**arsenic trioxide**—odorless white arsenic. By the team's estimate, the samples alone held around two hundred "
     "milligrams of it—far more than enough to kill. Peak levels in his hair were more than two thousand times higher "
     "than normal. Their conclusion: acute arsenic poisoning."),
    ("Historians today narrow the prime suspects to three figures:", "Historians usually name three prime suspects:"),
    ("According to multiple court recollections—including remarks reportedly overheard by palace attendants during her "
     "final week—Cixi declared bluntly: *\"I cannot die before him.\"*",
     "According to stories told after her death, she was heard to say: *\"I cannot die before him.\"*"),
    ("Most historians today conclude that even if an underling slipped the white powder into Guangxu's bowl of sour "
     "milk or medicine, nothing of that magnitude occurred inside those guarded walls without Empress Dowager Cixi's "
     "explicit command—or her unmistakable nod.",
     "Many historians argue that even if an underling slipped the white powder into Guangxu's food or medicine, "
     "nothing of that magnitude happened inside those guarded walls without Empress Dowager Cixi's command—or her nod. "
     "No document has ever proven it."),
    # ch10
    ("even ordering completed halls torn down and rebuilt with rare golden nanmu timber and carved marble ramps",
     "even ordering completed halls torn down and rebuilt with rare hardwoods, gold leaf, and carved marble ramps"),
    ("she was buried amid staggering treasure:", "she was buried, according to a list that survives, amid staggering treasure:"),
    ("and—placed directly inside her mouth to preserve her corpse from decay—a legendary luminous night-pearl.",
     "and—said to have been placed inside her mouth—a legendary luminous night-pearl."),
    ("Court officials swore oaths of secrecy regarding the burial inventory. After the Qing Dynasty fell in 1912, "
     "impoverished former eunuchs sold the catalog anyway—a leaked inventory known as the **Ai Yuxuan Notebook**.",
     "The inventory was meant to stay secret. But a record of it, said to come from the family of her chief eunuch, "
     "later circulated—known as the **Aiyuexuan Notes**."),
    ("In the summer of 1928, a copy of that list reached the desk of **Sun Dianying**, a former bandit turned "
     "Nationalist warlord whose troops were unpaid, mutinous, and facing imminent disbandment.",
     "In the summer of 1928, the tombs drew the attention of **Sun Dianying**, a former bandit turned Nationalist "
     "army commander whose troops were short of money."),
    ("Sun sealed off the Eastern Qing Tombs, posted proclamations declaring his army was protecting the imperial graves, "
     "and handed his soldiers sticks of dynamite.",
     "Sun sealed off the Eastern Qing Tombs and handed his soldiers explosives."),
    ("The soldiers showed zero reverence. They ripped the pearl-encrusted robes from her corpse, pried the luminous pearl "
     "straight out of her mouth with a bayonet, hacked off her embroidered shoes for the gems stitched into the soles, "
     "and tossed the woman who had commanded four hundred million people face-down across the splinters of her own "
     "coffin lid. Military trucks hauled away crates of jade and pearls through the night—wealth Sun Dianying later used "
     "lavishly to bribe high Nationalist officials so he would never see the inside of a prison cell.",
     "According to later accounts, the soldiers stripped the pearl robes, took the pearl from her mouth, and left the "
     "woman who had commanded four hundred million people face-down on the floor of her own vault. Crates of jade and "
     "pearls vanished with the troops. Sun Dianying was never punished; rumors said the loot bought him protection."),
    ("When loyalist emissaries dispatched by the deposed Last Emperor Puyi arrived weeks later to inspect the "
     "desecration, they found her desiccated body lying half-naked in the damp gloom, dusted with mold, her silver hair "
     "tangled across the broken stone floor.",
     "When officials sent by the deposed Last Emperor Puyi arrived weeks later to rebury her, they found her body "
     "still lying in the damp gloom of the broken vault."),
    ("She built railways and glass-plate portraits, overturned an emperor's will with two jade seals, and almost "
     "certainly ensured her own nephew did not outlive her by a single day.",
     "She built railways and glass-plate portraits, overturned an emperor's will with two small seals, and may well "
     "have ensured her own nephew did not outlive her by a single day."),
]

TITLES = ["Twenty-four hours in November", "Noble Lady Lan", "The only son and the burning gardens",
          "Eight regents, two seals, one coup", "Behind the yellow silk screen", "The marble boat and the silver trail",
          "A hundred days and an island cage", "The gambler's flight", "The glass plate empress",
          "Twenty-four hours and a nuclear lab", "Dynamite in the eastern hills"]

from trims import TRIMS
src = open("Cixi.md", encoding="utf-8").read()
for old, new in FIXES:
    if old == new:
        continue
    assert src.count(old) == 1, ("fix not found exactly once", old[:80])
    src = src.replace(old, new)
body = src.split("# Part 2: Complete", 1)[1].split("\n", 1)[1].split("### Production Word-Count", 1)[0]

out, notes, n = [], [], 0
for raw in body.splitlines():
    line = raw.strip()
    if not line or line == "---" or line.startswith(">"):
        continue
    m = re.match(r"^## (COLD OPEN|CHAPTER \d+): (.*?)\s*\((.*)\)$", line)
    if m:
        act = f"{n + 1}. {TITLES[n]}"
        n += 1
        out.append(f"## {act}")
        notes.append(f"\n## {act}  (original plan {m.group(3)})")
        continue
    if line.startswith("["):
        notes.append(line)
        continue
    line = line.replace("**", "")
    line = re.sub(r"(?<!\w)\*(?!\s)|(?<!\s)\*(?!\w)", "", line)
    assert "*" not in line and "[" not in line and "`" not in line, line
    out.append(line)

text = "\n\n".join(out) + "\n"
for old, new in TRIMS:
    assert text.count(old) == 1, ("trim not found exactly once", old[:80])
    text = text.replace(old, new)
open("Story Script.txt", "w", encoding="utf-8").write(text)
open("visuals.md", "w", encoding="utf-8").write(
    "# 12 Cixi — the script's own visual / audio notes, per chapter (from Cixi.md)\n" + "\n".join(notes) + "\n")
words = sum(len(l.split()) for l in text.splitlines() if l and not l.startswith("## "))
print(f"Story Script.txt: {n} chapters, {sum(1 for l in out if not l.startswith('## '))} paragraphs, {words} words")
