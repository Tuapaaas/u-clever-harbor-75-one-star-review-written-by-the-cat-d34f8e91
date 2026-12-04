// One-Star Review, Written by the Cat
// A house cat leaves a one-star review of its owner's work-from-home setup.
// Writes the review as a single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). No dependencies, no network, no file reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. He takes video calls with strangers all day but won't let me near the keyboard. HR has been notified.";

const MAX_CHARS = 130;

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`review must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("review must be a single line");
  }
  // The bounty asks for roughly 20 words: keep the review tight enough
  // that every word earns its place, but never so long it rambles.
  const words = line.trim().split(/\s+/).length;
  if (words < 10 || words > 30) {
    throw new Error(`review should be roughly 20 words, got ${words}`);
  }
}

function main(): void {
  validate(REVIEW);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REVIEW, "utf8");
  console.log(REVIEW);
  console.log(`Wrote ${REVIEW.length} characters to ${outPath}`);
}

main();
