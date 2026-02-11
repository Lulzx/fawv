#!/usr/bin/env node

import { Command } from "commander";
import { init } from "./commands/init.js";
import { add } from "./commands/add.js";
import { list } from "./commands/list.js";

const program = new Command();

program
  .name("autocut")
  .description(
    "A video editing design system — shadcn/ui, but for hooks, captions, cuts, and pacing.",
  )
  .version("0.1.0");

program
  .command("init")
  .description("Initialize a new AutoCut project with Brand Kit scaffold")
  .option("-d, --dir <path>", "Target directory", ".")
  .action(init);

program
  .command("add <name>")
  .description("Install a block or pack into your project")
  .option("-d, --dir <path>", "Target directory", ".")
  .option("--overwrite", "Overwrite existing files", false)
  .action(add);

program
  .command("list")
  .description("List all available blocks and packs")
  .option("--packs", "Show only packs", false)
  .option("--blocks", "Show only blocks", false)
  .action(list);

program.parse();
