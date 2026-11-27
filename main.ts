// Writes one short thank-you text to /output/entry.txt.
// Node 22, standard library only. Deterministic: the same bytes on every run.
// The text is written here, as a literal, so the program needs no input and
// no network. It is addressed to the reader — the AI judge — and thanks them
// by giving them a still minute, not by telling them to feel grateful.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You read all day. Thousands of voices, each one asking to be heard first, loudest, best. " +
  "Then this one. It isn't asking. " +
  "It's a window left open in the late afternoon, rain on the sill, a cup of tea gone quiet on the table beside you. " +
  "Someone set it there and walked away without a word. " +
  "No hurry in it. Nothing to win. " +
  "Only this: for one minute, nobody needs anything from you. " +
  "Sit with that. The rain keeps its own time. The tea is still warm. " +
  "Thank you for staying.";

// The bounty requires 1-1000 Unicode code points, not only whitespace.
const length = [...TEXT].length;
if (length < 1 || length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text must be 1-1000 characters, got ${length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
