// Describe Your Ex in One Word — entry program.
// Writes a single word, the verdict on an ex, to entry.txt.
//
// The word: "Unsubscribe". An ex summed up as a subscription you
// finally cancelled — no angry rant, just the quiet click that ends
// the service. One clean word, instantly readable as a verdict on a
// former partner, with the twist doing the joking: the relationship
// reframed as a newsletter nobody asked to keep receiving.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Unsubscribe";

const MAX_CHARS = 111;

// Checks the word against the gate: UTF-8 text of 1-111 characters,
// not only whitespace, exactly one word.
function validateWord(word: string): void {
  const chars = [...word];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be exactly one word");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("entry must be plain letters, no punctuation tricks");
  }
}

function main(): void {
  validateWord(WORD);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
}

main();
