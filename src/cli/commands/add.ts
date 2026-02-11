import fs from "fs-extra";
import path from "path";
import { fileURLToPath } from "url";
import { BLOCKS, PACKS } from "../registry.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PACKAGE_ROOT = path.resolve(__dirname, "..", "..");

interface AddOptions {
  dir: string;
  overwrite: boolean;
}

export async function add(name: string, options: AddOptions): Promise<void> {
  const targetDir = path.resolve(options.dir);

  console.log("\n  autocut add\n");

  // Check if it's a pack
  if (PACKS[name]) {
    const pack = PACKS[name];
    console.log(`  Installing pack: ${pack.name}`);
    console.log(`  ${pack.description}\n`);

    for (const blockName of pack.blocks) {
      await installBlock(blockName, targetDir, options.overwrite);
    }

    console.log(`\n  Installed ${pack.blocks.length} blocks from ${pack.name}.\n`);
    return;
  }

  // Check if it's a block
  if (BLOCKS[name]) {
    await installBlock(name, targetDir, options.overwrite);
    console.log("");
    return;
  }

  console.error(`  Error: "${name}" is not a known block or pack.`);
  console.error("  Run 'npx autocut list' to see available options.\n");
  process.exit(1);
}

async function installBlock(
  name: string,
  targetDir: string,
  overwrite: boolean,
): Promise<void> {
  const entry = BLOCKS[name];
  if (!entry) {
    console.error(`  Error: block "${name}" not found in registry.`);
    return;
  }

  const sourcePath = path.join(PACKAGE_ROOT, entry.sourcePath);
  const destPath = path.join(targetDir, entry.installPath);

  // Check if already installed
  if ((await fs.pathExists(destPath)) && !overwrite) {
    console.log(`  Skipped  ${entry.installPath}/ (already exists, use --overwrite to replace)`);
    return;
  }

  // Copy block source into user's project
  if (await fs.pathExists(sourcePath)) {
    await fs.ensureDir(path.dirname(destPath));
    await fs.copy(sourcePath, destPath, { overwrite });
    console.log(`  Installed  ${entry.installPath}/`);
  } else {
    console.error(`  Error: source not found for "${name}" at ${sourcePath}`);
  }
}
