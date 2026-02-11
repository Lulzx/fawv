import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, "..", "templates");

interface InitOptions {
  dir: string;
}

export async function init(options: InitOptions): Promise<void> {
  const targetDir = path.resolve(options.dir);

  console.log("\n  autocut init\n");
  console.log(`  Initializing AutoCut project in ${targetDir}\n`);

  // Create directory structure
  const dirs = [
    "blocks",
    "assets",
    "audio",
    "footage",
    "broll",
    "out",
  ];

  for (const dir of dirs) {
    const dirPath = path.join(targetDir, dir);
    await fs.ensureDir(dirPath);
    console.log(`  Created  ${dir}/`);
  }

  // Copy brand kit template
  const brandSrc = path.join(TEMPLATES_DIR, "brand.autocut.yml");
  const brandDest = path.join(targetDir, "brand.autocut.yml");

  if (await fs.pathExists(brandSrc)) {
    if (!(await fs.pathExists(brandDest))) {
      await fs.copy(brandSrc, brandDest);
      console.log("  Created  brand.autocut.yml");
    } else {
      console.log("  Skipped  brand.autocut.yml (already exists)");
    }
  }

  // Copy manifest template
  const manifestSrc = path.join(TEMPLATES_DIR, "manifest.autocut.yml");
  const manifestDest = path.join(targetDir, "manifest.autocut.yml");

  if (await fs.pathExists(manifestSrc)) {
    if (!(await fs.pathExists(manifestDest))) {
      await fs.copy(manifestSrc, manifestDest);
      console.log("  Created  manifest.autocut.yml");
    } else {
      console.log("  Skipped  manifest.autocut.yml (already exists)");
    }
  }

  // Copy starter Video.tsx
  const videoSrc = path.join(TEMPLATES_DIR, "Video.tsx");
  const videoDest = path.join(targetDir, "src", "Video.tsx");
  await fs.ensureDir(path.join(targetDir, "src"));

  if (await fs.pathExists(videoSrc)) {
    if (!(await fs.pathExists(videoDest))) {
      await fs.copy(videoSrc, videoDest);
      console.log("  Created  src/Video.tsx");
    } else {
      console.log("  Skipped  src/Video.tsx (already exists)");
    }
  }

  console.log("\n  Done. Next steps:\n");
  console.log("    npx autocut add caption-pack     # Install all 5 caption styles");
  console.log("    npx autocut add captions-bold     # Or install individual blocks");
  console.log("    npx autocut list                  # See all available blocks\n");
}
