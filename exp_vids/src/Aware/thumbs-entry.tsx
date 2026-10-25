// Story 08 thumbnails as their own small Remotion entry (bundle this file, not the whole project). See thumbs.tsx.
import React from "react";
import { Composition, registerRoot } from "remotion";
import { branded } from "../branding/ChannelBadges";
import { THUMBS } from "./thumbs";

const Thumbs: React.FC = () => (
  <>
    {THUMBS.map(({ id, C }) => (
      <Composition key={id} id={id} component={branded(C)} durationInFrames={30} fps={30} width={1920} height={1080} />
    ))}
  </>
);

registerRoot(Thumbs);
