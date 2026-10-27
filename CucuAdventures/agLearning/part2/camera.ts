// Camera Keys and Shot Definitions for Part 2 (320.0s – 635.0s)
// "The Three Little Pigs and the Big Sneezy Wolf"
// Film Editing Rules: Still shots inside biomes, cuts on spoken beats, 0.9s zoom-through between places.

import { AT } from "../../src/Pigs/valley";
import { holdKeys, CamKey } from "../../src/Pigs/cam";

const S = AT.straw;
const Wd = AT.woods;

// -------------------------------- Shot Definitions for Sunny Straw Field (320.0s – 428.0s)
// Wide shot: Barnaby's path on left, house at center/right (S+1300), Bumble at S+1560
export const STRAW_WIDE = [1.02, S + 1400, 600] as const;

// Pip and Bumble conversation at straw house
export const PIP_BUMBLE_MED = [1.2, S + 1420, 650] as const;

// Barnaby approaches holding empty teacup
export const BARNABY_APPROACH_SHOT = [1.15, S + 880, 620] as const;

// Barnaby taps on straw door (goes squish!) & speaks
export const CU_BARNABY_DOOR = [1.22, S + 980, 600] as const;

// Pip peeking through straw gap, terrified eyes
export const CU_PIP_PEEK = [1.28, S + 1300, 660] as const;

// Barnaby cheeks puffing up with dandelion fluff on his nose
export const CU_BARNABY_SNEEZE_PUFF = [1.25, S + 960, 580] as const;

// Wide dramatic shot of the giant sneeze blowing straw house into the sky
export const SNEEZE1_WIDE = [1.0, S + 1350, 580] as const;

// Pip sitting in grass with straw wig after the house flies away
export const CU_PIP_WIG = [1.28, S + 1320, 670] as const;

// Barnaby offering hanky / asking for tissue
export const CU_BARNABY_TISSUE = [1.2, S + 950, 600] as const;

// Pip dashing down the path towards the woods
export const PIP_RUN_PATH = [1.15, S + 2100, 660] as const;

// -------------------------------- Shot Definitions for Whispering Twig Woods (428.0s – 635.0s)
// Wide shot of Whispering Twig Woods: stick house at center (Wd+1600), Scooter (1180), Puddles (2020)
export const WOODS_WIDE = [1.05, Wd + 1600, 620] as const;

// Scooter and Puddles working on the stick house
export const SCOOTER_PUDDLES_MED = [1.18, Wd + 1600, 640] as const;

// Scooter the Squirrel CU (round glasses, berry jam bucket)
export const CU_SCOOTER = [1.28, Wd + 1200, 660] as const;

// Puddles CU (licking berry jam off fingers, smiling)
export const CU_PUDDLES_JAM = [1.25, Wd + 2000, 660] as const;

// Pip tumbling in (skid, tumble, plop!)
export const PIP_TUMBLE_SHOT = [1.05, Wd + 1500, 620] as const;

// Brothers inside/outside twig house talking
export const BROTHERS_TWIG_MED = [1.2, Wd + 1700, 650] as const;

// Look-Cloud / Cut to Penny working on Red Clay Hill
export const PENNY_HILL_CUT = [1.02, AT.hill + 1750, 520] as const;

// Barnaby approaching Whispering Twig Woods with teacup
export const BARNABY_WOODS_APPROACH = [1.15, Wd + 950, 620] as const;

// Three fluffy feathers stuck to the sticky jam door
export const FEATHERS_DOOR_SHOT = [1.25, Wd + 1600, 620] as const;

// Barnaby knocking on crooked door
export const CU_BARNABY_WOODS = [1.22, Wd + 1050, 600] as const;

// Pip & Puddles inside twig house hugging tight
export const BROTHERS_SCARED_CU = [1.22, Wd + 1920, 640] as const;

// Barnaby sneezing (feathers tickle nose)
export const CU_BARNABY_SNEEZE2 = [1.22, Wd + 1050, 580] as const;

// Second giant sneeze wide (rainbow wind gust, sticks pop into air)
export const SNEEZE2_WIDE = [1.02, Wd + 1550, 580] as const;

// Scooter surfing stick into leaf pile & Pip/Puddles with jam crowns
export const JAM_CROWNS_SHOT = [1.18, Wd + 1750, 640] as const;

// Pigs running right straight up Red Clay Hill
export const RUN_TO_HILL_WIDE = [1.02, Wd + 2200, 640] as const;

// Helper to make an instant film cut at t
const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;

// Master Camera Keys for Part 2
export const PART2_CAM_KEYS: CamKey[] = holdKeys(STRAW_WIDE, [
  cut(322.8, PIP_BUMBLE_MED), // Bumble: "Bzz! Pip, do you want these big ones...?"
  cut(327.7, PIP_BUMBLE_MED), // Pip: "Later, Bumble! Kazoo time first!"
  cut(332.2, BARNABY_APPROACH_SHOT), // Narrator: "someone came walking up the path..."
  cut(343.6, CU_BARNABY_DOOR), // Barnaby taps gently on floppy straw door (squish!)
  cut(353.4, CU_BARNABY_DOOR), // Barnaby: "Excuse me, little pig, little pig..."
  cut(363.3, CU_PIP_PEEK), // Pip peeks through straw gap, big furry nose
  cut(369.2, CU_PIP_PEEK), // Pip: "Oh my curly tail! No, no, no!..."
  cut(375.4, CU_BARNABY_SNEEZE_PUFF), // Barnaby: "Oh dear... dandelion fluff... ah... ah... achoo!"
  cut(391.0, SNEEZE1_WIDE), // Giant Sneeze! Straw house lifts into sky, golden straw rains down
  cut(400.0, CU_PIP_WIG), // Pip sits in grass with straw wig!
  cut(405.7, CU_BARNABY_TISSUE), // Barnaby: "Oh goodness me! Do you have a tissue?"
  cut(413.2, PIP_RUN_PATH), // Pip dashes away: "Wait for me, Puddles!"
  cut(420.5, STRAW_WIDE), // Narrator: "One house down, two to go..."

  // 427.5s - 428.4s: Zoom-through dip-to-white place change to Whispering Twig Woods
  cut(428.5, WOODS_WIDE), // Section 6: "Up in Whispering Twig Woods..."
  cut(442.6, CU_SCOOTER), // Scooter: "Chitter, chatter! Puddles..."
  cut(456.1, CU_PUDDLES_JAM), // Puddles: "Of course, Scooter! Berry jam is super sticky..."
  cut(469.4, PIP_TUMBLE_SHOT), // Skid, tumble, plop! Pip rolls in with straw on ear
  cut(477.4, BROTHERS_TWIG_MED), // Pip: "Puddles! There's a giant furry wolf..."
  cut(489.3, BROTHERS_TWIG_MED), // Puddles: "Don't worry, Pip! My house is made of real forest sticks..."
  cut(500.0, PENNY_HILL_CUT), // Penny on Red Clay Hill singing builder's rhyme
  cut(519.7, BROTHERS_TWIG_MED), // Puddles: "We're safe and cosy in our twig castle, Penny!"

  // Section 7: The Second Sneeze
  cut(523.7, BARNABY_WOODS_APPROACH), // Barnaby approaches forest path with teacup
  cut(535.0, FEATHERS_DOOR_SHOT), // Three fluffy feathers stuck to the door jam!
  cut(556.8, CU_BARNABY_WOODS), // Barnaby knocks: "Hello in there, little pigs..."
  cut(570.9, BROTHERS_SCARED_CU), // Pip & Puddles: "No, no, no! Not by the hair of our chinny chin chins!"
  cut(575.5, CU_BARNABY_SNEEZE2), // Barnaby: "Oh crumbs! Feathers stuck in jam... ah... ah... achoo!"
  cut(595.1, SNEEZE2_WIDE), // Giant Second Sneeze! Rainbow wind gust, sticks pop into air
  cut(605.0, JAM_CROWNS_SHOT), // Pip & Puddles in leaf pile with jam crowns, Scooter surfing
  cut(614.0, CU_BARNABY_WOODS), // Barnaby: "Excuse me again! I only need a warm cup of tea!"
  cut(620.5, JAM_CROWNS_SHOT), // Pip & Puddles: "Run to Penny's house!"
  cut(622.5, RUN_TO_HILL_WIDE), // Narrator: "And off they trotted, wiggle, wobble, zoom, zoom, zoom..."
]);
