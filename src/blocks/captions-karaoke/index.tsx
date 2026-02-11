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
  name: "captions-karaoke",
  description:
    "Highlight-as-spoken captions. Words illuminate left-to-right as the voiceover progresses. Clean, satisfying, TikTok-native.",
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
    lineHeight: number;
  }
> = {
  "16:9": { fontSize: 56, top: "74%", maxWidth: "75%", lineHeight: 1.3 },
  "9:16": { fontSize: 72, top: "50%", maxWidth: "88%", lineHeight: 1.25 },
  "1:1": { fontSize: 52, top: "72%", maxWidth: "82%", lineHeight: 1.3 },
};

// ── Component ──────────────────────────────────────────────────────────────

interface CaptionsKaraokeProps {
  words: TranscriptWord[];
  /** Words per line. Default: 5 */
  groupSize?: number;
  /** Override font family */
  fontFamily?: string;
  /** Unlit color */
  dimColor?: string;
  /** Lit/highlighted color */
  litColor?: string;
  /** Highlight background color (pill behind active word) */
  highlightBg?: string;
}

export const CaptionsKaraoke: React.FC<CaptionsKaraokeProps> = ({
  words,
  groupSize = 5,
  fontFamily,
  dimColor,
  litColor,
  highlightBg,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand, aspectRatio } = useAutoCut();

  const currentTimeSec = frame / fps;
  const layout = LAYOUT[aspectRatio];
  const resolvedFont = fontFamily ?? brand.fonts.caption;
  const resolvedDim = dimColor ?? `${brand.colors.text}55`;
  const resolvedLit = litColor ?? brand.colors.text;
  const resolvedHighlightBg = highlightBg ?? `${brand.colors.primary}30`;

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

  // Group entrance
  const groupStartFrame = activeGroup[0].start * fps;
  const entrance = spring({
    frame: frame - groupStartFrame,
    fps,
    config: { mass: 0.8, damping: 18, stiffness: 140 },
  });

  const translateY = interpolate(entrance, [0, 1], [20, 0]);
  const opacity = interpolate(entrance, [0, 1], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: layout.top,
          left: "50%",
          transform: `translate(-50%, -50%) translateY(${translateY}px)`,
          opacity,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px 10px",
          maxWidth: layout.maxWidth,
        }}
      >
        {activeGroup.map((word, i) => {
          const isSpoken = currentTimeSec >= word.start;
          const isActive =
            currentTimeSec >= word.start && currentTimeSec <= word.end;

          // Smooth fill progress within the word
          const wordDuration = word.end - word.start;
          const wordProgress =
            wordDuration > 0
              ? Math.min(
                  1,
                  Math.max(0, (currentTimeSec - word.start) / wordDuration),
                )
              : isSpoken
                ? 1
                : 0;

          return (
            <span
              key={`${word.word}-${i}`}
              style={{
                fontFamily: resolvedFont,
                fontSize: layout.fontSize,
                fontWeight: 700,
                lineHeight: layout.lineHeight,
                position: "relative",
                padding: "2px 6px",
                borderRadius: "6px",
                backgroundColor: isActive ? resolvedHighlightBg : "transparent",
                overflow: "hidden",
              }}
            >
              {/* Dim base layer */}
              <span style={{ color: resolvedDim }}>{word.word}</span>
              {/* Lit overlay, clipped to progress */}
              <span
                style={{
                  position: "absolute",
                  left: "6px",
                  top: "2px",
                  color: resolvedLit,
                  clipPath: `inset(0 ${(1 - wordProgress) * 100}% 0 0)`,
                  fontWeight: 700,
                  textShadow: isSpoken
                    ? "0 0 20px rgba(255,255,255,0.3)"
                    : "none",
                }}
              >
                {word.word}
              </span>
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
