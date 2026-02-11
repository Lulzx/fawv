import type { BrandKit } from "./types.js";

/**
 * Default brand kit used when no brand.autocut.yml is provided.
 * Professional defaults that work out of the box.
 */
export const DEFAULT_BRAND: BrandKit = {
  name: "AutoCut Default",
  fonts: {
    heading: "Space Grotesk",
    body: "Inter",
    caption: "Space Grotesk",
  },
  colors: {
    primary: "#FF4D00",
    secondary: "#1A1A2E",
    accent: "#00FFD1",
    text: "#FFFFFF",
    background: "#0A0A0A",
  },
  caption_style: "captions-bold",
  aspect_ratios: ["16:9", "9:16", "1:1"],
};

/**
 * Merge a partial brand config with defaults, filling in any missing fields.
 */
export function resolveBrand(partial?: Partial<BrandKit>): BrandKit {
  if (!partial) return DEFAULT_BRAND;

  return {
    name: partial.name ?? DEFAULT_BRAND.name,
    fonts: { ...DEFAULT_BRAND.fonts, ...partial.fonts },
    colors: { ...DEFAULT_BRAND.colors, ...partial.colors },
    logo: partial.logo ?? DEFAULT_BRAND.logo,
    caption_style: partial.caption_style ?? DEFAULT_BRAND.caption_style,
    default_hook: partial.default_hook ?? DEFAULT_BRAND.default_hook,
    audio: partial.audio
      ? { ...DEFAULT_BRAND.audio, ...partial.audio }
      : DEFAULT_BRAND.audio,
    aspect_ratios: partial.aspect_ratios ?? DEFAULT_BRAND.aspect_ratios,
  };
}
