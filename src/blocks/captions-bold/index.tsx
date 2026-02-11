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
  name: "captions-bold",
  description:
    "Word-by-word animated captions, bold style. High contrast, punchy entrance, designed for attention.",
  category: "caption" as const,
  pack: "caption-pack",
};

// ── Layout per aspect ratio ────────────────────────────────────────────────

const LAYOUT: Record<
  AspectRatio,
  {
    fontSize: number;
    top: string;
    maxWidth: string;
    padding: string;
  }
> = {
  "16:9": {
    fontSize: 68,
    top: "72%",
    maxWidth: "80%",
    padding: "8px 20px",
  },
  "9:16": {
    fontSize: 80,
    top: "50%",
    maxWidth: "90%",
    padding: "10px 24px",
  },
  "1:1": {
    fontSize: 60,
    top: "70%",
    maxWidth: "85%",
    padding: "8px 18px",
  },
};

// ── Component ──────────────────────────────────────────────────────────────

interface CaptionsBoldProps {
  words: TranscriptWord[];
  /** Number of words to display at a time (group size). Default: 4 */
  groupSize?: number;
  /** Override font family */
  fontFamily?: string;
  /** Override text color */
  color?: string;
  /** Override active word highlight color */
  activeColor?: string;
}

export const CaptionsBold: React.FC<CaptionsBoldProps> = ({
  words,
  groupSize = 4,
  fontFamily,
  color,
  activeColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand, aspectRatio } = useAutoCut();

  const currentTimeSec = frame / fps;
  const layout = LAYOUT[aspectRatio];
  const resolvedFont = fontFamily ?? brand.fonts.caption;
  const resolvedColor = color ?? brand.colors.text;
  const resolvedActive = activeColor ?? brand.colors.primary;

  // Group words into display chunks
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

  // Spring for group entrance
  const groupStartFrame = activeGroup[0].start * fps;
  const entranceProgress = spring({
    frame: frame - groupStartFrame,
    fps,
    config: { mass: 0.5, damping: 12, stiffness: 200 },
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.85, 1]);
  const opacity = interpolate(entranceProgress, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: layout.top,
          left: "50%",
          transform: `translate(-50%, -50%) scale(${scale})`,
          opacity,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          maxWidth: layout.maxWidth,
        }}
      >
        {activeGroup.map((word, i) => {
          const isActive =
            currentTimeSec >= word.start && currentTimeSec <= word.end;
          const isPast = currentTimeSec > word.end;

          // Per-word pop animation
          const wordStartFrame = word.start * fps;
          const wordPop = spring({
            frame: frame - wordStartFrame,
            fps,
            config: { mass: 0.4, damping: 10, stiffness: 260 },
          });

          const wordScale = isActive
            ? interpolate(wordPop, [0, 1], [1.0, 1.15])
            : 1;

          return (
            <span
              key={`${word.word}-${i}`}
              style={{
                fontFamily: resolvedFont,
                fontSize: layout.fontSize,
                fontWeight: 800,
                color: isActive
                  ? resolvedActive
                  : isPast
                    ? resolvedColor
                    : `${resolvedColor}99`,
                textTransform: "uppercase",
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                transform: `scale(${wordScale})`,
                transition: "color 0.05s ease",
                textShadow: "0 4px 30px rgba(0, 0, 0, 0.8)",
                padding: layout.padding,
              }}
            >
              {word.word}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
