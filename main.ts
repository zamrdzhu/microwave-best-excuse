// microwave-best-excuse — make.fun "The Microwave's Best Excuse" (program/v1).
//
// Writes the entry: one line, at most 280 characters, the excuse a microwave
// gives when it stops heating the food but keeps spinning. The program writes
// to /output/entry.txt, the path the grader reads, and refuses to write an
// entry that would fail the gate (empty, whitespace-only, or over 280 chars).
//
// The line is written in the microwave's own deadpan voice: it proudly owns
// the one thing it still does (spin) and blames the heating on another
// department that stopped answering — a specific, repeatable-in-a-kitchen
// detail rather than a generic "I'm tired" complaint.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One sentence, in the microwave's own voice: it owns the spin,
// and blames the heating on a different department that never calls back.
const ENTRY =
  "Spinning is my job \u2014 heating is a different department, " +
  "and they haven't returned my calls since 2019.";

const MAX_CHARS = 280;

function main(): void {
  const text = ENTRY.trim();
  if (text.length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync(join("/output", "entry.txt"), text, "utf8");
  // Report what was written so the run record shows the gate check passed,
  // and echo the line itself so a human run can see the entry at a glance.
  console.log(`wrote /output/entry.txt (${text.length} characters)`);
  console.log(text);
}

main();
