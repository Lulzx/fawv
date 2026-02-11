import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { TranscriptWord, AspectRatio } from "../../core/types.js";
import { useAutoCut } from "../../core/AutoSequence.js";

export const meta = {
  name: "captions-minimal",
  description:
    "Clean lower-third subtitles. Understated, professional, doesn't compete with the footage. Subtle fade transitions.",
  category: "caption" as const,
  pack: "caption-pack",
};

// ── Layout per aspect ratio ────────────────────────────────────────────────

const LAYOUT: Record<
  AspectRatio,
  {
    fontSize: number;
    bottom: string;
    maxWidth: string;
    bgPadding: string;
    borderRadius: number;
  }
> = {
  "16:9": {
    fontSize: 38,
    bottom: "8%",
    maxWidth: "70%",
    bgPadding: "12px 28px",
    borderRadius: 8,
  },
  "9:16": {
    fontSize: 40,
    bottom: "14%",
    maxWidth: "88%",
    bgPadding: "14px 24px",
    borderRadius: 10,
  },
  "1:1": {
    fontSize: 34,
    bottom: "8%",
    maxWidth: "80%",
    bgPadding: "10px 24px",
    borderRadius: 8,
  },
};

// ── Component ──────────────────────────────────────────────────────────────

interface CaptionsMinimalProps {
  words: TranscriptWord[];
  /** Words per line. Default: 8 */
  groupSize?: number;
  /** Override font family */
  fontFamily?: string;
  /** Override text color */
  color?: string;
  /** Background opacity (0–1). Default: 0.6 */
  bgOpacity?: number;
}

export const CaptionsMinimal: React.FC<CaptionsMinimalProps> = ({
  words,
  groupSize = 8,
  fontFamily,
  color,
  bgOpacity = 0.6,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand, aspectRatio } = useAutoCut();

  const currentTimeSec = frame / fps;
  const layout = LAYOUT[aspectRatio];
  const resolvedFont = fontFamily ?? brand.fonts.body;
  const resolvedColor = color ?? brand.colors.text;
  const bgColor = `rgba(0, 0, 0, ${bgOpacity})`;

  // Group words into lines
  const groups: TranscriptWord[][] = [];
  for (let i = 0; i < words.length; i += groupSize) {
    groups.push(words.slice(i, i + groupSize));
  }

  // Find active group
  const activeGroup = groups.find(
    (group) =>
      currentTimeSec >= group[0].start &&
      currentTimeSec <= group[group.length - 1].end,
  );

  if (!activeGroup) return null;

  const groupText = activeGroup.map((w) => w.word).join(" ");
  const groupStartFrame = activeGroup[0].start * fps;
  const groupEndFrame = activeGroup[activeGroup.length - 1].end * fps;

  // Gentle fade in
  const fadeIn = spring({
    frame: frame - groupStartFrame,
    fps,
    config: { mass: 1, damping: 20, stiffness: 100 },
  });

  // Fade out near group end
  const framesBeforeEnd = groupEndFrame - frame;
  const fadeOutFrames = 0.2 * fps;
  const fadeOut =
    framesBeforeEnd < fadeOutFrames
      ? interpolate(framesBeforeEnd, [0, fadeOutFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: layout.bottom,
          left: "50%",
          transform: "translateX(-50%)",
          maxWidth: layout.maxWidth,
          opacity,
        }}
      >
        <div
          style={{
            backgroundColor: bgColor,
            padding: layout.bgPadding,
            borderRadius: layout.borderRadius,
            backdropFilter: "blur(8px)",
          }}
        >
          <span
            style={{
              fontFamily: resolvedFont,
              fontSize: layout.fontSize,
              fontWeight: 400,
              color: resolvedColor,
              lineHeight: 1.4,
              letterSpacing: "0.01em",
              textAlign: "center",
              display: "block",
            }}
          >
            {groupText}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
