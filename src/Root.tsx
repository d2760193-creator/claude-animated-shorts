import React from "react";
import { Composition } from "remotion";
import { Starter, STARTER_FRAMES } from "./videos/starter/Starter";

// Register each video here. All shorts are vertical 1080x1920 at 30 fps.
// New videos go in src/videos/<name>/ (see SKILL.md, e.g. copy templates/bridge/).
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Starter"
      component={Starter}
      durationInFrames={STARTER_FRAMES}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
