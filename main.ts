import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Auto-reply: My human is on vacation. A sitter who calls me 'buddy' feeds me at 7, not 4 a.m., and chases the red dot wrong. Replies delayed. Judgment will not be.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
