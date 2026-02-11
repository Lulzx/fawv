import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import type { BrandKit, AspectRatio, EmotionArc } from "./types.js";
import { resolveBrand } from "./brand.js";

/**
 * Context for passing brand + manifest data down to all blocks.
 */
export interface AutoCutContext {
  brand: BrandKit;
  aspectRatio: AspectRatio;
  totalDuration: number;
  arc: EmotionArc[];
}

export const AutoCutCtx = React.createContext<AutoCutContext>({
  brand: resolveBrand(),
  aspectRatio: "16:9",
  totalDuration: 60,
  arc: ["build", "peak", "resolve"],
});

export function useAutoCut(): AutoCutContext {
  return React.useContext(AutoCutCtx);
}

/**
 * AutoSequence — the top-level wrapper for an AutoCut video.
 *
 * Handles:
 * - Inter-block transitions
 * - Brand Kit propagation
 * - Aspect ratio context
 * - Duration allocation to children
 */
interface AutoSequenceProps {
  children: React.ReactNode;
  duration?: number;
  arc?: string;
  brand?: Partial<BrandKit>;
  aspectRatio?: AspectRatio;
}

export const AutoSequence: React.FC<AutoSequenceProps> = ({
  children,
  duration,
  arc: arcString,
  brand: brandPartial,
  aspectRatio = "16:9",
}) => {
  const { fps, durationInFrames } = useVideoConfig();
  const totalDuration = duration ?? durationInFrames / fps;
  const resolvedBrand = resolveBrand(brandPartial);

  const arcSegments: EmotionArc[] = arcString
    ? (arcString
        .split(/\s*→\s*/)
        .filter(Boolean) as EmotionArc[])
    : ["build", "peak", "resolve"];

  const childArray = React.Children.toArray(children);
  const childCount = childArray.length;

  if (childCount === 0) return null;

  // Simple even allocation for now — pacing engine (Phase 3) replaces this
  const framesPerBlock = Math.floor(durationInFrames / childCount);

  const ctx: AutoCutContext = {
    brand: resolvedBrand,
    aspectRatio,
    totalDuration,
    arc: arcSegments,
  };

  return (
    <AutoCutCtx.Provider value={ctx}>
      <AbsoluteFill
        style={{ backgroundColor: resolvedBrand.colors.background }}
      >
        {childArray.map((child, i) => (
          <Sequence
            key={i}
            from={i * framesPerBlock}
            durationInFrames={framesPerBlock}
            name={`block-${i}`}
          >
            {child}
          </Sequence>
        ))}
      </AbsoluteFill>
    </AutoCutCtx.Provider>
  );
};
