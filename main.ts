// The Microwave's Best Excuse — a make.fun program/v1 entry.
//
// A microwave that has stopped heating the food but keeps spinning gives
// its excuse. The grader reads /output/entry.txt, so this program's whole
// job is to put exactly one line there: between 1 and 280 characters,
// a single line, nothing else in the file.
//
// The excuse is deadpan appliance voice. The microwave takes loud pride
// in the spin — the one thing it still does — and files the heating under
// a different department, one that stopped returning its calls years ago.
// Specific enough to repeat out loud in a kitchen, short enough to land
// on the first read, and clean enough for a kitchen screen.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Spinning is my job — heating is a different department, " +
  "and they haven't returned my calls since 2019.";

const LIMIT = 280;
const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("refusing to write an empty entry");
  }
  if (line.length > LIMIT) {
    throw new Error(
      `entry is ${line.length} characters, over the ${LIMIT} limit`,
    );
  }
  if (line.includes("\n")) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  const text = EXCUSE.trim();
  checkLine(text);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${OUT_FILE} (${text.length} characters)`);
  console.log(text);
}

main();
