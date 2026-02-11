/**
 * Core type definitions for the AutoCut design system.
 *
 * Blocks are designed against this editorial schema, not against Remotion's API.
 * Remotion is the first render target, not the only one.
 */

// ── Brand Kit ──────────────────────────────────────────────────────────────

export interface BrandKit {
  name: string;
  fonts: {
    heading: string;
    body: string;
    caption: string;
  };
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
  };
  logo?: string;
  caption_style: CaptionStyle;
  default_hook?: string;
  audio?: {
    stinger?: string;
    transition_whoosh?: string;
  };
  aspect_ratios: AspectRatio[];
}

// ── Aspect Ratios ──────────────────────────────────────────────────────────

export type AspectRatio = "16:9" | "9:16" | "1:1";

export interface AspectRatioConfig {
  width: number;
  height: number;
  safeZone: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export const ASPECT_RATIO_CONFIGS: Record<AspectRatio, AspectRatioConfig> = {
  "16:9": {
    width: 1920,
    height: 1080,
    safeZone: { top: 48, bottom: 48, left: 48, right: 48 },
  },
  "9:16": {
    width: 1080,
    height: 1920,
    safeZone: { top: 80, bottom: 160, left: 48, right: 48 },
  },
  "1:1": {
    width: 1080,
    height: 1080,
    safeZone: { top: 48, bottom: 48, left: 48, right: 48 },
  },
};

// ── Transcript ─────────────────────────────────────────────────────────────

export interface TranscriptWord {
  word: string;
  start: number; // seconds
  end: number; // seconds
  confidence?: number;
}

export interface TranscriptSegment {
  words: TranscriptWord[];
  start: number;
  end: number;
  text: string;
}

export interface Transcript {
  segments: TranscriptSegment[];
  words: TranscriptWord[];
}

// ── Caption Styles ─────────────────────────────────────────────────────────

export type CaptionStyle =
  | "captions-bold"
  | "captions-karaoke"
  | "captions-hormozi"
  | "captions-minimal"
  | "captions-cinematic";

// ── Block Metadata ─────────────────────────────────────────────────────────

export interface BlockMeta {
  name: string;
  description: string;
  category: "caption" | "hook" | "cta" | "montage" | "overlay" | "utility";
  durationRange?: { min: number; max: number };
  pack: string;
}

// ── Pacing Engine ──────────────────────────────────────────────────────────

export type EmotionArc =
  | "tension_rising"
  | "peak"
  | "release"
  | "resolve"
  | "flat"
  | "build";

export interface PacingConstraints {
  totalDuration: number;
  arc: EmotionArc[];
  blockCount: number;
}

export interface PacingAllocation {
  blockIndex: number;
  startTime: number;
  duration: number;
  transitionIn: number;
  transitionOut: number;
}

// ── Media Manifest ─────────────────────────────────────────────────────────

export interface MediaManifest {
  media: {
    voiceover?: {
      source: string;
      transcript: string;
    };
    a_roll?: {
      source: string;
      key_moments?: Array<{ time: number; label: string }>;
    };
    b_roll?: {
      bins: Array<{
        name: string;
        clips: string[];
      }>;
    };
    screen_recordings?: Array<{
      source: string;
      highlights?: Array<{ in: number; out: number; label: string }>;
    }>;
  };
}

// ── Motion Design ──────────────────────────────────────────────────────────

export interface SpringConfig {
  mass: number;
  damping: number;
  stiffness: number;
  overshootClamping?: boolean;
}

export const SPRING_PRESETS = {
  snappy: { mass: 0.5, damping: 12, stiffness: 200 } as SpringConfig,
  smooth: { mass: 1, damping: 18, stiffness: 120 } as SpringConfig,
  bouncy: { mass: 0.8, damping: 8, stiffness: 180 } as SpringConfig,
  gentle: { mass: 1.2, damping: 20, stiffness: 80 } as SpringConfig,
} as const;

// ── Font Scale ─────────────────────────────────────────────────────────────

export interface FontScale {
  caption: Record<AspectRatio, number>;
  heading: Record<AspectRatio, number>;
  body: Record<AspectRatio, number>;
  label: Record<AspectRatio, number>;
}

export const DEFAULT_FONT_SCALE: FontScale = {
  caption: { "16:9": 64, "9:16": 80, "1:1": 60 },
  heading: { "16:9": 96, "9:16": 108, "1:1": 84 },
  body: { "16:9": 36, "9:16": 42, "1:1": 32 },
  label: { "16:9": 24, "9:16": 28, "1:1": 22 },
};
