import React from "react";
import { AutoSequence } from "autocut/core";

/**
 * Your video composition.
 *
 * Add blocks to the AutoSequence to build your video.
 * Install blocks with: npx autocut add <block-name>
 *
 * Example:
 *   npx autocut add captions-bold
 *   npx autocut add hook-shock
 *
 * Then import and compose:
 *
 *   import { CaptionsBold } from "./blocks/captions-bold";
 *   import { HookShock } from "./blocks/hook-shock";
 *
 *   <AutoSequence duration={60} arc="tension_rising → peak → resolve">
 *     <HookShock text="This changes everything." />
 *     <CaptionsBold words={transcript.words} />
 *   </AutoSequence>
 */
export const Video: React.FC = () => {
  return (
    <AutoSequence duration={60} arc="build → peak → resolve">
      {/* Add your blocks here */}
    </AutoSequence>
  );
};
