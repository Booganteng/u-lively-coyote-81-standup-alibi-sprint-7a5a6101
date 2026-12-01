// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt)
// as UTF-8 text. Deterministic: no network, no clock, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one breath, 112 characters: a concrete detail (the
// neighbour's parrot), an unexpected twist (it learned the manager's
// voice), and the payoff lands inside the sentence (the meeting was
// cancelled).
const LINE =
  "I missed standup because my neighbour's parrot learned my manager's voice and told me the meeting was cancelled.";

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
