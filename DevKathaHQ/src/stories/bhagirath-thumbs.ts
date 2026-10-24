// Thumbnails for story 02 (Package.md titles 1-4), in the style of the user's reference thumbnail
import type { ThumbProps } from "../Katha/Thumbnail";

export const BHAGIRATH_THUMBS: { id: string; props: ThumbProps }[] = [
  {
    // title 1: गंगा शिव की जटाओं में क्यों समाई? | भगीरथ का अटूट संकल्प
    id: "Thumb-Bhagirath-1",
    props: { image: "bhagirath/img/scene1.jpg", side: "left", shift: 120, main: "जटाओं में प्रलय", sub: "महादेव का रहस्य" },
  },
  {
    // title 2: स्वर्ग से उतरी महाविनाश की गंगा | महादेव का अद्‍भुत रहस्य
    id: "Thumb-Bhagirath-2",
    props: { image: "bhagirath/img/scene4.jpg", side: "left", shift: 80, main: "पावन वेग", sub: "महादेव की कृपा" },
  },
  {
    // title 3: साठ हज़ार पूर्वजों का उद्धार | भगीरथ और गंगा अवतरण
    id: "Thumb-Bhagirath-3",
    props: { image: "bhagirath/img/scene2.jpg", mirror: true, side: "right", main: "अटूट प्रतिज्ञा", sub: "भगीरथ का तप" },
  },
  {
    // title 4: माँ गंगा का पावन वेग और महादेव की जटाएं | सम्पूर्ण पौराणिक कथा
    id: "Thumb-Bhagirath-4",
    props: { image: "bhagirath/img/scene66.jpg", side: "left", main: "शिव की कृपा", sub: "सात पावन धाराएं" },
  },
];
