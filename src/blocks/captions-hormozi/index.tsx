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
  name: "captions-hormozi",
  description:
    "High-contrast, punchy caption style inspired by Alex Hormozi. One word at a time, massive text, center screen, aggressive spring animation.",
  category: "caption" as const,
  pack: "caption-pack",
};

// ── Layout per aspect ratio ────────────────────────────────────────────────

const LAYOUT: Record<
  AspectRatio,
  {
    fontSize: number;
    strokeWidth: number;
  }
> = {
  "16:9": { fontSize: 120, strokeWidth: 8 },
  "9:16": { fontSize: 140, strokeWidth: 10 },
  "1:1": { fontSize: 100, strokeWidth: 7 },
};

// ── Color rotation for emphasis ────────────────────────────────────────────

const EMPHASIS_COLORS = ["#FFFF00", "#00FF88", "#FF4D4D", "#4DA6FF", "#FF8C00"];

// ── Component ──────────────────────────────────────────────────────────────

interface CaptionsHormoziProps {
  words: TranscriptWord[];
  /** Override font family */
  fontFamily?: string;
  /** Override text color */
  color?: string;
  /** Override stroke/outline color */
  strokeColor?: string;
  /** Show color emphasis on every Nth word. 0 = off. Default: 3 */
  emphasisEvery?: number;
}

export const CaptionsHormozi: React.FC<CaptionsHormoziProps> = ({
  words,
  fontFamily,
  color,
  strokeColor,
  emphasisEvery = 3,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand, aspectRatio } = useAutoCut();

  const currentTimeSec = frame / fps;
  const layout = LAYOUT[aspectRatio];
  const resolvedFont = fontFamily ?? brand.fonts.caption;
  const resolvedColor = color ?? brand.colors.text;
  const resolvedStroke = strokeColor ?? brand.colors.background;

  // Find current word
  const currentWordIndex = words.findIndex(
    (w) => currentTimeSec >= w.start && currentTimeSec <= w.end,
  );

  if (currentWordIndex === -1) return null;

  const currentWord = words[currentWordIndex];
  const wordStartFrame = currentWord.start * fps;

  // Aggressive spring entrance — word slams in
  const slamSpring = spring({
    frame: frame - wordStartFrame,
    fps,
    config: { mass: 0.3, damping: 8, stiffness: 300 },
  });

  const scale = interpolate(slamSpring, [0, 1], [2.5, 1]);
  const opacity = interpolate(slamSpring, [0, 0.3], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Rotation punch (slight tilt on entrance, settles to 0)
  const rotation = interpolate(slamSpring, [0, 1], [-3, 0]);

  // Color emphasis
  const isEmphasis =
    emphasisEvery > 0 && currentWordIndex % emphasisEvery === 0;
  const emphasisColor =
    EMPHASIS_COLORS[
      Math.floor(currentWordIndex / emphasisEvery) % EMPHASIS_COLORS.length
    ];
  const displayColor = isEmphasis ? emphasisColor : resolvedColor;

  return (
    <AbsoluteFill
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          transform: `scale(${scale}) rotate(${rotation}deg)`,
          opacity,
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        <span
          style={{
            fontFamily: resolvedFont,
            fontSize: layout.fontSize,
            fontWeight: 900,
            color: displayColor,
            textTransform: "uppercase",
            letterSpacing: "-0.03em",
            lineHeight: 1,
            WebkitTextStroke: `${layout.strokeWidth}px ${resolvedStroke}`,
            paintOrder: "stroke fill",
            textShadow: `
              0 0 40px rgba(0, 0, 0, 0.9),
              0 4px 20px rgba(0, 0, 0, 0.7)
            `,
          }}
        >
          {currentWord.word}
        </span>
      </div>
    </AbsoluteFill>
  );
};
