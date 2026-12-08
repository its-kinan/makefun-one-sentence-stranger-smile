// One sentence that makes a stranger smile — make.fun bounty entry.
//
// A program that writes one sentence meant to make a complete stranger
// smile: warm, a little witty, and specific enough to feel real. The line
// is a fixed string, so the output is byte-identical on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The sentence. 101 characters, one sentence, no trailing newline in the
// file: the gate counts the file's characters.
const SENTENCE: string =
  "You seem like the kind of person who still waves at dogs from car windows, and I hope you never stop.";

// The kit's entrypoint contract: the program writes its text to
// /output/entry.txt, creating /output when it does not exist yet.
// The directory is derived from the path so the two can never drift apart.
const OUTPUT_PATH: string = "/output/entry.txt";

// Guard the gate before writing: one sentence, 1 to 280 characters, and
// not only whitespace. A broken line fails loudly here instead of
// silently producing an invalid entry.
if (
  SENTENCE.length < 1 ||
  SENTENCE.length > 280 ||
  SENTENCE.includes("\n") ||
  SENTENCE.trim().length === 0
) {
  throw new Error(
    `sentence fails the entry gate: ${SENTENCE.length} characters`,
  );
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, SENTENCE, "utf8");
