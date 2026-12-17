import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "In 2030, my AI will run my calendar, my car will drive itself, and Grandma will still ask if the AI is eating enough.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
