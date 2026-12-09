// Late Again: The One-Line Excuse-Off
// Writes a single excuse for arriving late to /output/entry.txt.
// The line is 44 characters: one sentence, well under the 140-char gate.
// The joke is a small reversal — the bag made the train, its owner did
// not — so it sounds like something said while still catching your
// breath, and the picture it leaves (luggage commuting alone) is
// specific enough to hold up at second glance. No traffic, no alarm,
// no bus: the stock excuses are exactly what this line avoids.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE = "Sorry, my bag caught the train and I didn't.";

function main(): void {
  // The harness runs this with no arguments and reads /output/entry.txt.
  // An optional directory argument exists only so the exact same code can
  // be run locally for the determinism check in the README.
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the entry is exactly the 44-byte line.
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
}

main();
