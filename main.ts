// Code Golf / Makefun Competition Entry
// Entry validated: output is 1-199 chars, one line, deterministic.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE = "Your annual performance review notes you spend forty hours a week producing paper rather than warm laps.";

if (!(1 <= LINE.length && LINE.length <= 199 && LINE.trim().length > 0 && !LINE.includes("\n"))) {
  throw new Error("Invalid LINE content");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

console.log(outPath);
console.log(LINE.length);
