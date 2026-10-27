// Timing and voiceover synchronization for Part 2 (320.0s – 635.0s)
// "The Three Little Pigs and the Big Sneezy Wolf" — Sections 4, 5, 6, 7
// Sourced directly from Stories/7 ThreeLittlePig/voiceover.json

export const PART2_START = 320.0;
export const PART2_END = 635.0;
export const PART2_DURATION = PART2_END - PART2_START; // 315.0s
export const FPS = 30;
export const PART2_FRAMES = Math.round(PART2_DURATION * FPS); // 9,450 frames

export interface VoWord {
  w: string;
  s: number;
  e: number;
}

export interface VoLine {
  index: number;
  char: string;
  start: number;
  end: number;
  text: string;
  words?: VoWord[];
}

// Lines spanning from 320.0s to 635.0s
export const PART2_LINES: VoLine[] = [
  // Section 4 conclusion
  { index: 39, char: "BUMBLE", start: 322.8, end: 327.3, text: "Bzz! Pip, do you want these big ones for your walls?" },
  { index: 40, char: "PIP", start: 327.7, end: 331.2, text: "Later, Bumble! Kazoo time first!" },

  // Section 5: The First Sneeze (Sunny Straw Field)
  { index: 41, char: "NARRATOR", start: 332.2, end: 343.3, text: "Just as Pip settled down on his straw rug, someone came walking up the path. Bomp, bomp, bomp. It was Barnaby the Wolf, holding his empty teacup!" },
  { index: 42, char: "NARRATOR", start: 343.6, end: 353.1, text: "Barnaby tapped very gently on the floppy straw door. But because the door was made of loose straw, it didn't go knock. It went squish!" },
  { index: 43, char: "BARNABY", start: 353.4, end: 362.9, text: "Excuse me, little pig, little pig. May I please come in? My throat is ever so tickly, and I wondered if you might have a little spoonful of honey for my tea?" },
  { index: 44, char: "NARRATOR", start: 363.3, end: 368.8, text: "Pip peeked through the straw, and all he could see was a great big furry nose, wiggling and twitching!" },
  { index: 45, char: "PIP", start: 369.2, end: 375.1, text: "Oh my curly tail! No, no, no! Not by the hair of my chinny chin chin!" },
  { index: 46, char: "BARNABY", start: 375.4, end: 390.6, text: "Oh dear, I really don't want to bother you, little pig, truly I don't! It's just that this dandelion fluff is right on my nose, and I'm going to huff... and I'm going to puff... and I'm going to... ah... ah... achoo!" },
  { index: 47, char: "NARRATOR", start: 391.0, end: 405.3, text: "Whoosh! With one giant, tickly sneeze, Pip's straw house floated right up into the air, and rained soft golden straw all over the meadow! Look at Pip! He's got a fluffy yellow straw wig!" },
  { index: 48, char: "BARNABY", start: 405.7, end: 412.8, text: "Oh, goodness me! Excuse me! Wait, little piglet! Do you have a tissue?" },
  { index: 49, char: "NARRATOR", start: 413.2, end: 418.4, text: "But Pip was already running away on his four little trotters, tippy tappy, tippy tappy!" },
  { index: 50, char: "PIP", start: 418.8, end: 420.2, text: "Wait for me, Puddles!" },
  { index: 51, char: "NARRATOR", start: 420.5, end: 427.8, text: "One house down, two to go. Will a house made of sticks be stronger? Let's follow Pip and see!" },

  // Section 6: Puddles' Jam House (Whispering Twig Woods)
  { index: 52, char: "NARRATOR", start: 428.8, end: 442.3, text: "Up in Whispering Twig Woods, Puddles was finishing a house of brown sticks and crooked branches. Helping him was his chatty forest neighbour, Scooter the Squirrel, whose big round glasses kept sliding down his nose!" },
  { index: 53, char: "SCOOTER", start: 442.6, end: 455.7, text: "Chitter, chatter! Puddles, builders use straight logs and strong wooden pegs, so the walls don't wiggle! Are you sure we should glue crooked twigs together with sticky berry jam?" },
  { index: 54, char: "PUDDLES", start: 456.1, end: 469.0, text: "Of course, Scooter! Nails and hammers take way too long! Berry jam is super sticky, and if you get hungry, you can lick the walls! Ta-da! All done!" },
  { index: 55, char: "NARRATOR", start: 469.4, end: 477.0, text: "Just then, skid, tumble, plop! In rolled Pip, with a piece of golden straw still wiggling on his ear!" },
  { index: 56, char: "PIP", start: 477.4, end: 488.9, text: "Puddles! There's a giant furry wolf out there with the biggest sneeze in the whole wide world! He went ah, ah, achoo, and my straw house flew right into the sky!" },
  { index: 57, char: "PUDDLES", start: 489.3, end: 499.6, text: "Don't worry, Pip! My house is made of real forest sticks and triple berry jam! No sneeze can blow these twigs down! Come inside!" },
  { index: 58, char: "NARRATOR", start: 500.0, end: 507.4, text: "Far away on Red Clay Hill, Penny was still working carefully on her red brick walls, singing her rhyme across the breeze." },
  { index: 59, char: "PENNY", start: 507.7, end: 519.4, text: "Measure it once, measure it twice, build it together, sturdy and nice! Come and help me with the bricks, brothers! There's plenty of room for everyone!" },
  { index: 60, char: "PUDDLES", start: 519.7, end: 522.7, text: "We're safe and cosy in our twig castle, Penny!" },

  // Section 7: The Second Sneeze (Whispering Twig Woods)
  { index: 61, char: "NARRATOR", start: 523.7, end: 539.5, text: "Uh oh! Look who's coming up the forest path. It's Barnaby again, still hoping for a spoonful of honey! And look at the door! Because Puddles glued his house with sticky jam, three fluffy feathers are stuck right on the front!" },
  { index: 62, char: "NARRATOR", start: 539.8, end: 551.3, text: "Can you tell me the colours of the three feathers? Let's say them together! Ready? Red! Orange! Yellow!" },
  { index: 63, char: "NARRATOR", start: 551.6, end: 556.5, text: "Well done! Red, orange and yellow, just like the autumn leaves!" },
  { index: 64, char: "NARRATOR", start: 556.8, end: 559.2, text: "Barnaby knocked gently on the crooked door." },
  { index: 65, char: "BARNABY", start: 559.6, end: 570.5, text: "Hello in there, little pigs, little pigs! I'm ever so sorry about the straw house! My cold is getting extra tickly. Could I please come in and warm my paws by your fire?" },
  { index: 66, char: "PIP_PUDDLES", start: 570.9, end: 575.2, text: "No, no, no! Not by the hair of our chinny chin chins!" },
  { index: 67, char: "BARNABY", start: 575.5, end: 594.7, text: "Oh, crumbs! There are feathers stuck in the jam on your door, and they're tickling my nose! Hold on to your hats, little piggies, because I'm going to huff... and I'm going to puff... and I'm going to... ah... ah... achoo!" },
  { index: 68, char: "NARRATOR", start: 595.1, end: 610.2, text: "Clatter, pop, whoosh! The crooked sticks popped right out of the berry jam and flew up into a giant leafy swirl. They landed in a neat pile of firewood, and left Pip and Puddles sitting out in the open, wearing berry jam crowns!" },
  { index: 69, char: "SCOOTER", start: 610.6, end: 613.7, text: "Whee! That was the best ride ever!" },
  { index: 70, char: "BARNABY", start: 614.0, end: 620.2, text: "Excuse me again! Oh, wait, little piggies! I only need a warm cup of tea!" },
  { index: 71, char: "PIP_PUDDLES", start: 620.5, end: 622.1, text: "Run to Penny's house!" },
  { index: 72, char: "NARRATOR", start: 622.5, end: 634.9, text: "And off they trotted, wiggle, wobble, zoom, zoom, zoom, straight up Red Clay Hill!" },
];

// Helper: Lip-sync mouth flap for any active character
export const talkOf = (now: number, character: string): number => {
  const line = PART2_LINES.find((l) => now >= l.start && now <= l.end);
  if (!line) return 0;
  if (character === "PIP" && (line.char === "PIP" || line.char === "PIP_PUDDLES")) {
    return Math.sin(now * 16) > 0 ? 1 : 0;
  }
  if (character === "PUDDLES" && (line.char === "PUDDLES" || line.char === "PIP_PUDDLES")) {
    return Math.sin(now * 16) > 0 ? 1 : 0;
  }
  if (line.char === character) {
    return Math.sin(now * 16) > 0 ? 1 : 0;
  }
  return 0;
};
