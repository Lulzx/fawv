import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import type { AspectRatio, TranscriptWord } from "../core/types.js";
import { AutoSequence } from "../core/AutoSequence.js";
import { CaptionsBold } from "../blocks/captions-bold/index.js";
import { CaptionsKaraoke } from "../blocks/captions-karaoke/index.js";
import { CaptionsHormozi } from "../blocks/captions-hormozi/index.js";
import { CaptionsMinimal } from "../blocks/captions-minimal/index.js";
import { CaptionsCinematic } from "../blocks/captions-cinematic/index.js";

/**
 * Demo transcript for showcasing all 5 caption styles.
 * Each style gets 2 seconds of the sequence.
 */
const DEMO_WORDS: TranscriptWord[] = [
  { word: "This", start: 0.0, end: 0.2 },
  { word: "is", start: 0.25, end: 0.4 },
  { word: "AutoCut", start: 0.45, end: 0.9 },
  { word: "captions", start: 0.95, end: 1.3 },
  { word: "that", start: 1.35, end: 1.5 },
  { word: "look", start: 1.55, end: 1.7 },
  { word: "incredible", start: 1.75, end: 2.2 },
  // Segment 2 — karaoke
  { word: "Every", start: 2.0, end: 2.2 },
  { word: "word", start: 2.25, end: 2.5 },
  { word: "lights", start: 2.55, end: 2.8 },
  { word: "up", start: 2.85, end: 3.0 },
  { word: "as", start: 3.05, end: 3.15 },
  { word: "you", start: 3.2, end: 3.35 },
  { word: "speak", start: 3.4, end: 3.8 },
  // Segment 3 — hormozi
  { word: "ONE", start: 4.0, end: 4.3 },
  { word: "WORD", start: 4.35, end: 4.65 },
  { word: "AT", start: 4.7, end: 4.85 },
  { word: "A", start: 4.9, end: 5.0 },
  { word: "TIME", start: 5.05, end: 5.4 },
  { word: "HITS", start: 5.45, end: 5.7 },
  { word: "DIFFERENT", start: 5.75, end: 6.2 },
  // Segment 4 — minimal
  { word: "Clean", start: 6.0, end: 6.2 },
  { word: "subtitles", start: 6.25, end: 6.6 },
  { word: "that", start: 6.65, end: 6.8 },
  { word: "stay", start: 6.85, end: 7.0 },
  { word: "out", start: 7.05, end: 7.15 },
  { word: "of", start: 7.2, end: 7.25 },
  { word: "the", start: 7.3, end: 7.4 },
  { word: "way", start: 7.45, end: 7.7 },
  // Segment 5 — cinematic
  { word: "Elegant", start: 8.0, end: 8.4 },
  { word: "serif", start: 8.45, end: 8.7 },
  { word: "captions", start: 8.75, end: 9.1 },
  { word: "for", start: 9.15, end: 9.3 },
  { word: "cinematic", start: 9.35, end: 9.8 },
  { word: "storytelling", start: 9.85, end: 10.4 },
];

interface DemoVideoProps {
  aspectRatio?: AspectRatio;
}

export const DemoVideo: React.FC<DemoVideoProps> = ({
  aspectRatio = "16:9",
}) => {
  const fps = 30;
  const segmentFrames = 2 * fps; // 2 seconds per caption style

  // Slice words for each segment
  const boldWords = DEMO_WORDS.filter((w) => w.start < 2);
  const karaokeWords = DEMO_WORDS.filter((w) => w.start >= 2 && w.start < 4);
  const hormoziWords = DEMO_WORDS.filter((w) => w.start >= 4 && w.start < 6);
  const minimalWords = DEMO_WORDS.filter((w) => w.start >= 6 && w.start < 8);
  const cinematicWords = DEMO_WORDS.filter((w) => w.start >= 8);

  return (
    <AutoSequence duration={10} aspectRatio={aspectRatio}>
      <AbsoluteFill>
        <Sequence from={0} durationInFrames={segmentFrames} name="Bold">
          <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            <CaptionsBold words={boldWords} />
            <Label text="captions-bold" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={segmentFrames} durationInFrames={segmentFrames} name="Karaoke">
          <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            <CaptionsKaraoke words={karaokeWords} />
            <Label text="captions-karaoke" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={segmentFrames * 2} durationInFrames={segmentFrames} name="Hormozi">
          <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            <CaptionsHormozi words={hormoziWords} />
            <Label text="captions-hormozi" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={segmentFrames * 3} durationInFrames={segmentFrames} name="Minimal">
          <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            <CaptionsMinimal words={minimalWords} />
            <Label text="captions-minimal" />
          </AbsoluteFill>
        </Sequence>

        <Sequence from={segmentFrames * 4} durationInFrames={segmentFrames} name="Cinematic">
          <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            <CaptionsCinematic words={cinematicWords} />
            <Label text="captions-cinematic" />
          </AbsoluteFill>
        </Sequence>
      </AbsoluteFill>
    </AutoSequence>
  );
};

const Label: React.FC<{ text: string }> = ({ text }) => (
  <div
    style={{
      position: "absolute",
      top: 40,
      left: 48,
      fontFamily: "monospace",
      fontSize: 20,
      color: "#ffffff44",
      letterSpacing: "0.05em",
    }}
  >
    {text}
  </div>
);
