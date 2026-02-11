/**
 * AutoCut — A video editing design system.
 *
 * This is the Remotion entry point. It registers compositions that can be
 * rendered via `npx remotion render` or previewed via `npx remotion studio`.
 */

import React from "react";
import { Composition } from "remotion";
import { DemoVideo } from "./demo/DemoVideo.js";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CaptionDemo"
        component={DemoVideo}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CaptionDemo-Shorts"
        component={DemoVideo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ aspectRatio: "9:16" as const }}
      />
      <Composition
        id="CaptionDemo-Square"
        component={DemoVideo}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={{ aspectRatio: "1:1" as const }}
      />
    </>
  );
};
