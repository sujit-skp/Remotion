import "./index.css";
import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { branded } from "./branding/ChannelBadges";
import {
  WHY_RICH_DURATION,
  WhyRichNeverHearNo,
} from "./NoVideo/WhyRichNeverHearNo";
import {
  THINK_SCENE_DURATION,
  ThinkScene3D,
} from "./ThinkScene3D/ThinkScene3D";
import { ExtremeWealthPart1, PART1_FRAMES } from "./ExtremeWealth/part1";
import { ExtremeWealthPart2, PART2_FRAMES } from "./ExtremeWealth/part2";
import { ExtremeWealthPart3, PART3_FRAMES } from "./ExtremeWealth/part3";
import { ExtremeWealthPart4, PART4_FRAMES } from "./ExtremeWealth/part4";
import { ExtremeWealthPart5, PART5_FRAMES } from "./ExtremeWealth/part5";
import { ExtremeWealthPart6, PART6_FRAMES } from "./ExtremeWealth/part6";
import { ExtremeWealthPart7, PART7_FRAMES } from "./ExtremeWealth/part7";
import { ExtremeWealthPart8, PART8_FRAMES } from "./ExtremeWealth/part8";
import { ExtremeWealthFull, FULL_FRAMES } from "./ExtremeWealth/Full";
import { ExtremeWealthPart1_3D, PART1_3D_FRAMES } from "./ExtremeWealth3D/part1";
import { PART1_FRAMES as WYD_PART1_FRAMES, WhenYouDiePart1 } from "./WhenYouDie/part1";
import { PART2_FRAMES as WYD_PART2_FRAMES, WhenYouDiePart2 } from "./WhenYouDie/part2";
import { PART3_FRAMES as WYD_PART3_FRAMES, WhenYouDiePart3 } from "./WhenYouDie/part3";
import { PART4_FRAMES as WYD_PART4_FRAMES, WhenYouDiePart4 } from "./WhenYouDie/part4";
import { PART5_FRAMES as WYD_PART5_FRAMES, WhenYouDiePart5 } from "./WhenYouDie/part5";
import { PART6_FRAMES as WYD_PART6_FRAMES, WhenYouDiePart6 } from "./WhenYouDie/part6";
import { WYD_FULL_FRAMES, WhenYouDieFull } from "./WhenYouDie/Full";
import { Thumb1, Thumb2, Thumb3, Thumb4 } from "./WhenYouDie/thumbnails";
import { NewThumb1, NewThumb2, NewThumb3, NewThumb4 } from "./WhenYouDie/thumbnails2";
import * as TBSet2 from "./TrickBrain/thumbnails2";
import * as TBPostSet2 from "./TrickBrain/community2";
import * as WYDPost from "./WhenYouDie/community";
// EW2-IMPORTS
import { PART1_FRAMES as EW2_P1, ExtremeWealthV2Part1 } from "./ExtremeWealthV2/part1";
import { PART2_FRAMES as EW2_P2, ExtremeWealthV2Part2 } from "./ExtremeWealthV2/part2";
import { EW2_FULL_FRAMES, ExtremeWealthV2Full } from "./ExtremeWealthV2/Full";
import { PART7_FRAMES as EW2_P7, ExtremeWealthV2Part7 } from "./ExtremeWealthV2/part7";
import { PART8_FRAMES as EW2_P8, ExtremeWealthV2Part8 } from "./ExtremeWealthV2/part8";
import { PART3_FRAMES as EW2_P3, ExtremeWealthV2Part3 } from "./ExtremeWealthV2/part3";
import { PART4_FRAMES as EW2_P4, ExtremeWealthV2Part4 } from "./ExtremeWealthV2/part4";
import { PART5_FRAMES as EW2_P5, ExtremeWealthV2Part5 } from "./ExtremeWealthV2/part5";
import { PART6_FRAMES as EW2_P6, ExtremeWealthV2Part6 } from "./ExtremeWealthV2/part6";


import { TB_FULL, TB_PARTS } from "./TrickBrain/compositions";
import { TB3_FULL, TB3_SEQ_COMPS } from "./TrickBrain3";
import { Post1 as TBPost1, Post2 as TBPost2, Post3 as TBPost3, Post4 as TBPost4 } from "./TrickBrain/community";
import { Banner, LogoBrain, LogoBurst, Thumb1 as TBThumb1, Thumb2 as TBThumb2, Thumb3 as TBThumb3, Thumb4 as TBThumb4 } from "./TrickBrain/branding";
import { WI_PART1, WI_PART2, WI_PART3, WI_PART4, WI_PART5, WI_PART6, WI_FULL } from "./WhyIgnoring/compositions";
import { THUMBS as WI_THUMBS } from "./WhyIgnoring/thumbs";
import { THUMBS as GQ_THUMBS } from "./GoQuiet/thumbs";
import { POSTS as GQ_POSTS } from "./GoQuiet/community";
import { POSTS as WI_POSTS } from "./WhyIgnoring/community";
import { BF_COMPS } from "./BrainFreeze/compositions";
import { BW_COMPS } from "./Brainwash/compositions";
import { AW_COMPS } from "./Aware/compositions";
import { TI_COMPS } from "./Isolation/compositions";
import { NS_COMPS } from "./NoSleep/compositions";
import { OT_COMPS } from "./Overthink/compositions";
import { ED_COMPS } from "./Detach/compositions";
import { SC_COMPS as SF_COMPS } from "./SelfControl/compositions";
import { SC_COMPS } from "./Scam/compositions";
import { SCV2_COMPS } from "./ScamV2/compositions";
import { GQ_PART1, GQ_PART2, GQ_PART3, GQ_PART4, GQ_PART5, GQ_PART6, GQ_PART7, GQ_FULL } from "./GoQuiet/compositions";

// Finished stories stay in the code but are hidden from the Studio sidebar.
// Set SHOW_ARCHIVE = true to see (or re-render) them again.
const SHOW_ARCHIVE = false;

// Each <Composition> is an entry in the sidebar!
const ArchiveCompositions: React.FC = () => {
  return (
    <>
      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          logoColor1: "#91dAE2",
          logoColor2: "#86A8E7",
        }}
      />

      <Composition
        id="WhyRichNeverHearNo"
        component={WhyRichNeverHearNo}
        durationInFrames={WHY_RICH_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="ThinkScene3D"
        component={ThinkScene3D}
        durationInFrames={THINK_SCENE_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* The Dark Psychology of Extreme Wealth — render with --scale=2 for 4K */}
      <Composition
        id="EW-Part1"
        component={ExtremeWealthPart1}
        durationInFrames={PART1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part2"
        component={ExtremeWealthPart2}
        durationInFrames={PART2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part3"
        component={ExtremeWealthPart3}
        durationInFrames={PART3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part4"
        component={ExtremeWealthPart4}
        durationInFrames={PART4_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part5"
        component={ExtremeWealthPart5}
        durationInFrames={PART5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part6"
        component={ExtremeWealthPart6}
        durationInFrames={PART6_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part7"
        component={ExtremeWealthPart7}
        durationInFrames={PART7_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part8"
        component={ExtremeWealthPart8}
        durationInFrames={PART8_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Full"
        component={ExtremeWealthFull}
        durationInFrames={FULL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      <Composition
        id="EW-Part1-3D"
        component={ExtremeWealthPart1_3D}
        durationInFrames={PART1_3D_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />

      {/* When You Die — render with --scale=2 for 4K */}
      <Composition
        id="WYD-Part1"
        component={WhenYouDiePart1}
        durationInFrames={WYD_PART1_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Part2"
        component={WhenYouDiePart2}
        durationInFrames={WYD_PART2_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Part3"
        component={WhenYouDiePart3}
        durationInFrames={WYD_PART3_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Part4"
        component={WhenYouDiePart4}
        durationInFrames={WYD_PART4_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Part5"
        component={WhenYouDiePart5}
        durationInFrames={WYD_PART5_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Part6"
        component={WhenYouDiePart6}
        durationInFrames={WYD_PART6_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="WYD-Full"
        component={WhenYouDieFull}
        durationInFrames={WYD_FULL_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      {/* When You Die — YouTube thumbnails */}
      <Composition id="WYD-Thumb1" component={branded(Thumb1)} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="WYD-Thumb2" component={branded(Thumb2)} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="WYD-Thumb3" component={branded(Thumb3)} durationInFrames={30} fps={30} width={1920} height={1080} />
      <Composition id="WYD-Thumb4" component={branded(Thumb4)} durationInFrames={30} fps={30} width={1920} height={1080} />
      {/* The Dark Psychology of Extreme Wealth — v2 (continuous style) */}
      {/* EW2-COMPS */}
      <Composition id="EW2-Part1" component={ExtremeWealthV2Part1} durationInFrames={EW2_P1} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part2" component={ExtremeWealthV2Part2} durationInFrames={EW2_P2} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Full" component={ExtremeWealthV2Full} durationInFrames={EW2_FULL_FRAMES} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part7" component={ExtremeWealthV2Part7} durationInFrames={EW2_P7} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part8" component={ExtremeWealthV2Part8} durationInFrames={EW2_P8} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part3" component={ExtremeWealthV2Part3} durationInFrames={EW2_P3} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part4" component={ExtremeWealthV2Part4} durationInFrames={EW2_P4} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part5" component={ExtremeWealthV2Part5} durationInFrames={EW2_P5} fps={30} width={1920} height={1080} />
      <Composition id="EW2-Part6" component={ExtremeWealthV2Part6} durationInFrames={EW2_P6} fps={30} width={1920} height={1080} />
      {/* Story 13 — Psychology of Emotional Detachment (delivered 2026-11-25) */}
      {ED_COMPS.map(({ id, C, frames }) => (
        <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
      ))}
    </>
  );
};

// The story currently being made
export const RemotionRoot: React.FC = () => (
  <>
    {SHOW_ARCHIVE && <ArchiveCompositions />}
    {/* Story 14 — Psychology of Self-Control (built 2026-11-27) */}
    {SF_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 12 — What Overthinking Does to Your Brain (prepared 2026-11-20, not rendered yet) */}
    {OT_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 11 v2 — neon re-colour */}
    {SCV2_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 11 — How Scammers Steal Your Money */}
    {SC_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 10 — What Happens to Your Brain Without Sleep */}
    {NS_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 09 — What Total Isolation Actually Does to Your Brain */}
    {TI_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 08 — Why Being Too Aware Exhausts Your Nervous System */}
    {AW_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 06 — Why Your Brain Freezes When Someone Compliments You */}
    {/* Story 07 — How Brainwashing Actually Works */}
    {BW_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {BF_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Story 04 — Why Ignoring Works */}
    <Composition id="GQ-Part1" component={GQ_PART1.C} durationInFrames={GQ_PART1.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part2" component={GQ_PART2.C} durationInFrames={GQ_PART2.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part3" component={GQ_PART3.C} durationInFrames={GQ_PART3.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part4" component={GQ_PART4.C} durationInFrames={GQ_PART4.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part5" component={GQ_PART5.C} durationInFrames={GQ_PART5.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part6" component={GQ_PART6.C} durationInFrames={GQ_PART6.frames} fps={30} width={1920} height={1080} />
    <Composition id="GQ-Part7" component={GQ_PART7.C} durationInFrames={GQ_PART7.frames} fps={30} width={1920} height={1080} />
    {GQ_THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    {GQ_POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    <Composition id="GQ-Full" component={GQ_FULL.C} durationInFrames={GQ_FULL.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part1" component={WI_PART1.C} durationInFrames={WI_PART1.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part2" component={WI_PART2.C} durationInFrames={WI_PART2.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part3" component={WI_PART3.C} durationInFrames={WI_PART3.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part4" component={WI_PART4.C} durationInFrames={WI_PART4.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part5" component={WI_PART5.C} durationInFrames={WI_PART5.frames} fps={30} width={1920} height={1080} />
    <Composition id="WI-Part6" component={WI_PART6.C} durationInFrames={WI_PART6.frames} fps={30} width={1920} height={1080} />
    {WI_POSTS.map(({ id, C }) => (
      <Composition key={id} id={id} component={C} durationInFrames={30} fps={30} width={1080} height={1080} />
    ))}
    {WI_THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="WI-Full" component={WI_FULL.C} durationInFrames={WI_FULL.frames} fps={30} width={1920} height={1080} />
    {/* Story 03 — How To Trick Your Brain */}
    {TB_PARTS.map(({ C, frames }, i) => (
      <Composition key={i} id={`TB-Part${i + 1}`} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    <Composition id="TB-Full" component={TB_FULL.C} durationInFrames={TB_FULL.frames} fps={30} width={1920} height={1080} />
    {/* Story 03 v3 — smooth rebuild (src/TrickBrain3): the film + one comp per sequence for quick checks */}
    <Composition id="TB3-Full" component={TB3_FULL.C} durationInFrames={TB3_FULL.frames} fps={30} width={1920} height={1080} />
    {TB3_SEQ_COMPS.map(({ id, C, frames }) => (
      <Composition key={id} id={id} component={C} durationInFrames={frames} fps={30} width={1920} height={1080} />
    ))}
    {/* Channel branding (Bazinga Reality) and this video's thumbnails — render as stills */}
    <Composition id="BR-Logo-Burst" component={LogoBurst} durationInFrames={30} fps={30} width={1024} height={1024} />
    <Composition id="BR-Logo-Brain" component={LogoBrain} durationInFrames={30} fps={30} width={1024} height={1024} />
    <Composition id="BR-Banner" component={Banner} durationInFrames={30} fps={30} width={2560} height={1440} />
    <Composition id="TB-Thumb1" component={branded(TBThumb1)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-Thumb2" component={branded(TBThumb2)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-Thumb3" component={branded(TBThumb3)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-Thumb4" component={branded(TBThumb4)} durationInFrames={30} fps={30} width={1920} height={1080} />
    {/* How To Trick Your Brain — thumbnail set 2 */}
    <Composition id="TB-NewThumb1" component={branded(TBSet2.NewThumb1)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-NewThumb2" component={branded(TBSet2.NewThumb2)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-NewThumb3" component={branded(TBSet2.NewThumb3)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-NewThumb4" component={branded(TBSet2.NewThumb4)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-NewThumb5" component={branded(TBSet2.NewThumb5)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="TB-NewThumb6" component={branded(TBSet2.NewThumb6)} durationInFrames={30} fps={30} width={1920} height={1080} />
    {/* When You Die — new thumbnails (v2, vector editorial) */}
    <Composition id="WYD-NewThumb1" component={branded(NewThumb1)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="WYD-NewThumb2" component={branded(NewThumb2)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="WYD-NewThumb3" component={branded(NewThumb3)} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="WYD-NewThumb4" component={branded(NewThumb4)} durationInFrames={30} fps={30} width={1920} height={1080} />
    {/* YouTube community-post carousel (1:1) */}
    <Composition id="TB-Post1" component={TBPost1} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post2" component={TBPost2} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post3" component={TBPost3} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post4" component={TBPost4} durationInFrames={30} fps={30} width={1080} height={1080} />
    {/* How To Trick Your Brain — community post set 2 */}
    <Composition id="TB-Post2-1" component={TBPostSet2.Post1} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post2-2" component={TBPostSet2.Post2} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post2-3" component={TBPostSet2.Post3} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="TB-Post2-4" component={TBPostSet2.Post4} durationInFrames={30} fps={30} width={1080} height={1080} />
    {/* When You Die — community post */}
    <Composition id="WYD-Post1" component={WYDPost.Post1} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="WYD-Post2" component={WYDPost.Post2} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="WYD-Post3" component={WYDPost.Post3} durationInFrames={30} fps={30} width={1080} height={1080} />
    <Composition id="WYD-Post4" component={WYDPost.Post4} durationInFrames={30} fps={30} width={1080} height={1080} />
  </>
);
