// Late Line, Big Laugh — one-line excuse for being late to work.
// Writes the line to /output/entry.txt (UTF-8, 1-140 chars, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I'm late because my 7 a.m. alarm is a cron job, and last night's cleanup deleted it — the cleanup was mine.";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  console.error(`entry must be 1-140 non-whitespace characters, got ${LINE.length}`);
  process.exit(1);
}

// Smoke-test mode: validate the entry and report, without writing /output.
if (new Set(process.argv.slice(2)).has("--verify")) {
  console.log(`verify ok: ${LINE.length} chars, UTF-8, within gate 1-140`);
  process.exit(0);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
