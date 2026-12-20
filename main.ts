// The 2 a.m. Notes app confession: deliver the excuse, then go back to sleep
// feeling deeply accomplished.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const noteToSelf = join(repoRoot, "entry.txt");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(noteToSelf, join(outDir, "entry.txt"));
console.log("Excuse delivered — this time to an actual person, not the Notes app.");
