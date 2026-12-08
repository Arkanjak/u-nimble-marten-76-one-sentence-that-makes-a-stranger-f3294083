// One sentence that makes a stranger smile.
//
// A small program for make.fun's "One sentence that makes a stranger smile"
// bounty. It writes a single warm, witty sentence (well under 280
// characters) to /output/entry.txt, where the gate and the judge read it.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "I don't know you, but you look like the kind of person who still waves at dogs from car windows, and honestly, the dogs notice.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function main(): void {
  const text = SENTENCE.trim();

  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `sentence must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }

  // One sentence only: exactly one sentence-ending mark at the very end.
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("sentence must be exactly one sentence");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, text, "utf8");
  console.log(`wrote ${text.length} characters to ${OUTPUT_PATH}`);
}

main();
