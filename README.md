# AutoCut

A video editing design system — shadcn/ui, but for hooks, captions, cuts, and pacing.

## What is this?

Reusable, composable, programmable video editing primitives with professional defaults baked in. Installed into your project as code you own, not templates you rent.

**Phase 1 ships the Caption Pack:** 5 caption styles that look better than CapCut's defaults.

## Caption Pack

| Block | Style | Description |
|---|---|---|
| `captions-bold` | Bold | Word-by-word animated captions, high contrast, punchy entrance |
| `captions-karaoke` | Karaoke | Highlight-as-spoken, words illuminate left-to-right |
| `captions-hormozi` | Hormozi | One word at a time, massive text, center screen, slam animation |
| `captions-minimal` | Minimal | Clean lower-third subtitles, understated, blurred background |
| `captions-cinematic` | Cinematic | Serif, centered, film-style with decorative accent line |

Every caption block ships with:
- **Aspect-ratio-aware layouts** — 16:9 (YouTube), 9:16 (Shorts/Reels/TikTok), 1:1 (Instagram)
- **Brand Kit integration** — reads fonts, colors, and styles from `brand.autocut.yml`
- **Spring-based motion** — professional entrance animations, not CSS transitions
- **Word-level sync** — driven by timestamped transcript data

## Quick Start

```bash
# Initialize project with Brand Kit scaffold
npx autocut init

# Install the full caption pack (all 5 styles)
npx autocut add caption-pack

# Or install individual blocks
npx autocut add captions-bold
npx autocut add captions-hormozi
```

## Usage

```tsx
import { AutoSequence } from "autocut/core";
import { CaptionsBold } from "./blocks/captions-bold";
import { CaptionsHormozi } from "./blocks/captions-hormozi";

// Word-level transcript with timestamps
const words = [
  { word: "This", start: 0.0, end: 0.2 },
  { word: "changes", start: 0.25, end: 0.5 },
  { word: "everything", start: 0.55, end: 1.0 },
];

export const Video = () => (
  <AutoSequence duration={60} arc="tension_rising → peak → resolve">
    <CaptionsBold words={words} />
  </AutoSequence>
);
```

## Brand Kit

Every block reads from `brand.autocut.yml` for consistent styling:

```yaml
name: "My Channel"
fonts:
  heading: "Space Grotesk"
  body: "Inter"
  caption: "Space Grotesk"
colors:
  primary: "#FF4D00"
  secondary: "#1A1A2E"
  accent: "#00FFD1"
  text: "#FFFFFF"
  background: "#0A0A0A"
caption_style: "captions-bold"
aspect_ratios:
  - "16:9"
  - "9:16"
  - "1:1"
```

## Architecture

```
src/
├── core/                   # Core runtime
│   ├── types.ts            # Editorial schema (not Remotion API)
│   ├── brand.ts            # Brand Kit loader + defaults
│   ├── motion.ts           # Spring presets + animation utilities
│   ├── AutoSequence.tsx    # Top-level composition wrapper
│   └── index.ts
├── blocks/                 # Installable blocks (shadcn model)
│   ├── captions-bold/
│   ├── captions-karaoke/
│   ├── captions-hormozi/
│   ├── captions-minimal/
│   └── captions-cinematic/
├── cli/                    # CLI tool (npx autocut)
│   ├── commands/
│   │   ├── init.ts         # Project scaffolding
│   │   ├── add.ts          # Block/pack installer
│   │   └── list.ts         # Registry browser
│   ├── registry.ts         # Block + pack manifest
│   ├── templates/          # Scaffold templates
│   └── index.ts
└── demo/                   # Demo compositions
    └── DemoVideo.tsx
```

Blocks are designed against an editorial schema, not against Remotion's API. Remotion is the first render target, not the only one.

## CLI Commands

```bash
npx autocut init              # Scaffold Brand Kit + directory structure
npx autocut add <name>        # Install a block or pack
npx autocut list              # Browse available blocks and packs
```

## Responsive Motion Design

Every block adapts to aspect ratio:

| Element | 16:9 (YouTube) | 9:16 (Shorts) | 1:1 (Instagram) |
|---|---|---|---|
| Caption position | Bottom center | Center, larger text | Bottom third |
| Font size | Standard | Larger | Compact |
| Safe zone padding | 48px all sides | 80px top, 160px bottom | 48px all sides |

## License

MIT
