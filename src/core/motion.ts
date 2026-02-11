import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { SpringConfig } from "./types.js";
import { SPRING_PRESETS } from "./types.js";

/**
 * Create a spring animation value for the current frame.
 */
export function useSpring(
  preset: keyof typeof SPRING_PRESETS = "snappy",
  delay = 0,
): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config: SpringConfig = SPRING_PRESETS[preset];

  return spring({
    frame: frame - delay * fps,
    fps,
    config: {
      mass: config.mass,
      damping: config.damping,
      stiffness: config.stiffness,
      overshootClamping: config.overshootClamping ?? false,
    },
  });
}

/**
 * Fade in from 0→1 over the given duration (in seconds).
 */
export function useFadeIn(durationSec = 0.3, delaySec = 0): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const startFrame = delaySec * fps;
  const endFrame = startFrame + durationSec * fps;

  return interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/**
 * Fade out from 1→0 ending at the given time before sequence end.
 */
export function useFadeOut(
  totalDurationSec: number,
  fadeDurationSec = 0.3,
): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeStart = (totalDurationSec - fadeDurationSec) * fps;
  const fadeEnd = totalDurationSec * fps;

  return interpolate(frame, [fadeStart, fadeEnd], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

/**
 * Scale entrance animation: 0→overshoot→1.
 */
export function useScaleIn(
  preset: keyof typeof SPRING_PRESETS = "bouncy",
  delay = 0,
): number {
  return useSpring(preset, delay);
}

/**
 * Slide in from a direction.
 */
export function useSlideIn(
  direction: "left" | "right" | "up" | "down",
  distancePx = 100,
  durationSec = 0.4,
  delaySec = 0,
): number {
  const progress = useFadeIn(durationSec, delaySec);
  const offset = interpolate(progress, [0, 1], [distancePx, 0]);

  switch (direction) {
    case "left":
      return -offset;
    case "right":
      return offset;
    case "up":
      return -offset;
    case "down":
      return offset;
  }
}
