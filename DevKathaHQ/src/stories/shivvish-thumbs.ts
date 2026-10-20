// Thumbnails for story 01 (Package.md titles 1-4), in the style of the user's reference thumbnail
// (Stories/00 Sample Test/Reference Thumbnail.png). Each pairs with one title; the words never repeat it
// (tools/yt-skills/yt-package/title.py). `image` is the user's Flow art (watermark removed,
// media/images/thumbnails/art/thN.png, hard-linked to public/shivvish/thumbs/); thumb 3 uses a film still until
// its art arrives.
import type { ThumbProps } from "../Katha/Thumbnail";

export const SHIVVISH_THUMBS: { id: string; props: ThumbProps }[] = [
  {
    // title 1: शिव ने विष निगला क्यों नहीं? | नीलकंठ का असली रहस्य
    id: "Thumb-ShivVish-1",
    props: { image: "shivvish/thumbs/th2.png", side: "left", shift: 170, main: "ज़हर कहाँ रुका?", sub: "महादेव की कथा" },
  },
  {
    // title 2: महादेव का गला नीला क्यों है? | हलाहल विष की पूरी कथा
    id: "Thumb-ShivVish-2",
    props: { image: "shivvish/thumbs/th3.png", side: "left", dark: -0.6, main: "ब्रह्मांड बचा कैसे?", sub: "समुद्र मंथन" },
  },
  {
    // title 3: शिव के गले में साँप क्यों है? | वासुकी का बलिदान
    id: "Thumb-ShivVish-3",
    props: { image: "shivvish/img/scene5.jpg", mirror: true, focus: "35% 35%", side: "right", main: "मौत या गहना?", sub: "नागराज की कथा" },
  },
  {
    // title 4: नीलकंठ का रहस्य | हलाहल विष और वासुकी का बलिदान
    id: "Thumb-ShivVish-4",
    props: { image: "shivvish/thumbs/th1.png", side: "bottom", main: "दो नायक?", sub: "एक मंथन" },
  },
];
