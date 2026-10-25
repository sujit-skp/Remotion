// Thumbnails for story 02 JaiJaiJaiBajarangBali (Channel: @skpsd / sUjIt P)
// Styled following the benchmark reference (character on right, deep dark shadow on left, text & logo centered on left)
import type { ThumbProps } from "../Katha/Thumbnail";

export const JAIJAIJAI_THUMBS: { id: string; props: ThumbProps }[] = [
  {
    // Thumbnail 1: नाच रहे हैं वीर हनुमान (Hero Dancing Form on Right)
    id: "Thumb-JaiJaiJai-Dancing",
    props: {
      image: "jaijaijai/img/scene4_thumb_base.png",
      side: "left",
      shift: 0,
      main: "नाच रहे हैं",
      sub: "वीर हनुमान",
      glow: "#FF3B00", // radiant vermilion-amber neon glow
      logo: "brand/skp-logo.png", // @skpsd channel branding
    },
  },
  {
    // Thumbnail 2: जय जय जय बजरंगबली (Hridaya Darshan Form on Right)
    id: "Thumb-JaiJaiJai-Darshan",
    props: {
      image: "jaijaijai/img/scene5_thumb_base.png",
      side: "left",
      shift: 0,
      main: "जय जय जय",
      sub: "बजरंगबली",
      glow: "#FF1F3D", // radiant sacred red neon glow (exact match to reference)
      logo: "brand/skp-logo.png", // @skpsd channel branding
    },
  },
  {
    // Thumbnail 3: हे महावीर हे बलवान (Protective Mahabali Form on Right)
    id: "Thumb-JaiJaiJai-Protector",
    props: {
      image: "jaijaijai/img/scene3_thumb_base.png",
      side: "left",
      shift: 0,
      main: "हे महावीर",
      sub: "हे बलवान",
      glow: "#FF5100", // warm divine vermilion neon glow
      logo: "brand/skp-logo.png", // @skpsd channel branding
    },
  },
];
