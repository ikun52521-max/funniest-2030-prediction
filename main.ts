import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep the entry to a single wholesome line so it always fits the kit limit.
const MAX_CHARS = 160;
const rawLine =
  "In 2030, my AI will run my calendar, my car will drive itself, and Grandma will still ask if the AI is eating enough.";

// Normalize whitespace defensively: collapse any stray newlines/spaces that
// could sneak in during future edits, then verify the length constraint.
const line = rawLine.replace(/\s+/g, " ").trim();
if (line.length === 0 || line.length > MAX_CHARS) {
  throw new Error(`entry line must be 1-${MAX_CHARS} chars, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
console.log(line);
