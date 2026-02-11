import { BLOCKS, PACKS } from "../registry.js";

interface ListOptions {
  packs: boolean;
  blocks: boolean;
}

export async function list(options: ListOptions): Promise<void> {
  const showAll = !options.packs && !options.blocks;

  console.log("\n  autocut — available components\n");

  if (showAll || options.packs) {
    console.log("  Packs");
    console.log("  ─────────────────────────────────────────────────");
    for (const pack of Object.values(PACKS)) {
      console.log(`  ${pack.name}`);
      console.log(`    ${pack.description}`);
      console.log(`    Includes: ${pack.blocks.join(", ")}`);
      console.log("");
    }
  }

  if (showAll || options.blocks) {
    console.log("  Blocks");
    console.log("  ─────────────────────────────────────────────────");

    // Group by category
    const byCategory: Record<string, typeof BLOCKS[string][]> = {};
    for (const block of Object.values(BLOCKS)) {
      if (!byCategory[block.category]) {
        byCategory[block.category] = [];
      }
      byCategory[block.category].push(block);
    }

    for (const [category, blocks] of Object.entries(byCategory)) {
      console.log(`\n  ${category}`);
      for (const block of blocks) {
        console.log(`    ${block.name.padEnd(24)} ${block.description}`);
      }
    }
    console.log("");
  }
}
