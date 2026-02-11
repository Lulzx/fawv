/**
 * Block and Pack registry. Maps names to source paths for the CLI installer.
 */

export interface RegistryEntry {
  name: string;
  description: string;
  category: "caption" | "hook" | "cta" | "montage" | "overlay" | "utility";
  /** Relative path from the package root to the block source directory */
  sourcePath: string;
  /** Target install path relative to the user's project */
  installPath: string;
  dependencies: string[];
}

export interface PackEntry {
  name: string;
  description: string;
  blocks: string[];
}

export const BLOCKS: Record<string, RegistryEntry> = {
  "captions-bold": {
    name: "captions-bold",
    description:
      "Word-by-word animated captions, bold style. High contrast, punchy entrance.",
    category: "caption",
    sourcePath: "blocks/captions-bold",
    installPath: "blocks/captions-bold",
    dependencies: [],
  },
  "captions-karaoke": {
    name: "captions-karaoke",
    description:
      "Highlight-as-spoken captions. Words illuminate as voiceover progresses.",
    category: "caption",
    sourcePath: "blocks/captions-karaoke",
    installPath: "blocks/captions-karaoke",
    dependencies: [],
  },
  "captions-hormozi": {
    name: "captions-hormozi",
    description:
      "High-contrast, punchy caption style. One word at a time, massive text, center screen.",
    category: "caption",
    sourcePath: "blocks/captions-hormozi",
    installPath: "blocks/captions-hormozi",
    dependencies: [],
  },
  "captions-minimal": {
    name: "captions-minimal",
    description:
      "Clean lower-third subtitles. Understated, professional, subtle fades.",
    category: "caption",
    sourcePath: "blocks/captions-minimal",
    installPath: "blocks/captions-minimal",
    dependencies: [],
  },
  "captions-cinematic": {
    name: "captions-cinematic",
    description:
      "Serif, centered, film-style captions. Elegant letter-spacing, cinematic feel.",
    category: "caption",
    sourcePath: "blocks/captions-cinematic",
    installPath: "blocks/captions-cinematic",
    dependencies: [],
  },
};

export const PACKS: Record<string, PackEntry> = {
  "caption-pack": {
    name: "caption-pack",
    description:
      "5 caption styles, auto-sync, multi-format. The essential caption toolkit.",
    blocks: [
      "captions-bold",
      "captions-karaoke",
      "captions-hormozi",
      "captions-minimal",
      "captions-cinematic",
    ],
  },
};
