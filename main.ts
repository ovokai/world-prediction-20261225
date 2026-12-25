// Step 1: Import only Node built-ins so the entry runs with zero dependencies.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 2: Draft the one-line prediction: funny, SFW, and eerily plausible for 2030.
// The joke targets meeting bloat, a trend already visible with AI note-takers.
const line =
  "By 2030, every meeting will have 3 humans, 7 AI note-takers, and one AI whose only job is summarizing the other AIs.";

// Step 3: Guard the contest limits: a single line, at most 180 characters.
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (line.length > 180) {
  throw new Error(`entry too long: ${line.length} characters`);
}

// Step 4: Resolve the grader output directory, falling back to /output.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Step 5: Create the output directory recursively without removing it.
mkdirSync(outDir, { recursive: true });

// Step 6: Write entry.txt with a trailing newline and make it world-readable.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
chmodSync(outPath, 0o644);

// Step 7: Log the result for a quick sanity check in local runs.
console.log(`${line} (${line.length} chars)`);
