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
  name: "captions-cinematic",
  description:
    "Serif, centered, film-style captions. Elegant letter-spacing, graceful fade, cinematic feel. Designed for documentary and narrative content.",
  category: "caption" as const,
  pack: "caption-pack",
};

// ── Layout per aspect ratio ────────────────────────────────────────────────

const LAYOUT: Record<
  AspectRatio,
  {
    fontSize: number;
    position: "center" | "lower";
    maxWidth: string;
    letterSpacing: string;
  }
> = {
  "16:9": {
    fontSize: 48,
    position: "lower",
    maxWidth: "65%",
    letterSpacing: "0.08em",
  },
  "9:16": {
    fontSize: 54,
    position: "center",
    maxWidth: "85%",
    letterSpacing: "0.06em",
  },
  "1:1": {
    fontSize: 44,
    position: "lower",
    maxWidth: "75%",
    letterSpacing: "0.07em",
  },
};

const SERIF_FONT = "Georgia, 'Times New Roman', serif";

// ── Component ──────────────────────────────────────────────────────────────

interface CaptionsCinematicProps {
  words: TranscriptWord[];
  /** Words per display group. Default: 6 */
  groupSize?: number;
  /** Override font family (should be a serif font for best results) */
  fontFamily?: string;
  /** Override text color */
  color?: string;
  /** Show thin decorative line above text. Default: true */
  showAccentLine?: boolean;
}

export const CaptionsCinematic: React.FC<CaptionsCinematicProps> = ({
  words,
  groupSize = 6,
  fontFamily,
  color,
  showAccentLine = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand, aspectRatio } = useAutoCut();

  const currentTimeSec = frame / fps;
  const layout = LAYOUT[aspectRatio];
  const resolvedFont = fontFamily ?? SERIF_FONT;
  const resolvedColor = color ?? brand.colors.text;
  const accentColor = brand.colors.accent;

  // Group words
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

  // Slow, cinematic fade in
  const fadeInDuration = 0.5 * fps;
  const fadeIn = interpolate(
    frame,
    [groupStartFrame, groupStartFrame + fadeInDuration],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Slow fade out
  const fadeOutDuration = 0.4 * fps;
  const fadeOut = interpolate(
    frame,
    [groupEndFrame - fadeOutDuration, groupEndFrame],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const opacity = Math.min(fadeIn, fadeOut);

  // Subtle upward drift
  const drift = interpolate(
    frame,
    [groupStartFrame, groupEndFrame],
    [8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Accent line width animation
  const lineSpring = spring({
    frame: frame - groupStartFrame,
    fps,
    config: { mass: 1.2, damping: 20, stiffness: 80 },
  });
  const lineWidth = interpolate(lineSpring, [0, 1], [0, 60]);

  const positionStyles: React.CSSProperties =
    layout.position === "center"
      ? {
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${drift}px)`,
        }
      : {
          bottom: "12%",
          left: "50%",
          transform: `translateX(-50%) translateY(${drift}px)`,
        };

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          ...positionStyles,
          opacity,
          maxWidth: layout.maxWidth,
          textAlign: "center",
        }}
      >
        {/* Decorative accent line */}
        {showAccentLine && (
          <div
            style={{
              width: lineWidth,
              height: 2,
              backgroundColor: accentColor,
              margin: "0 auto 16px auto",
              opacity: 0.7,
            }}
          />
        )}

        <span
          style={{
            fontFamily: resolvedFont,
            fontSize: layout.fontSize,
            fontWeight: 400,
            fontStyle: "italic",
            color: resolvedColor,
            letterSpacing: layout.letterSpacing,
            lineHeight: 1.5,
            textAlign: "center",
            display: "block",
            textShadow: "0 2px 40px rgba(0, 0, 0, 0.6)",
          }}
        >
          {groupText}
        </span>
      </div>
    </AbsoluteFill>
  );
};
