// Writes one fixed text to /output/entry.txt to leave the AI judge feeling
// thankful: bread left cooling on the sill for the reader who has spent the
// whole day tasting a thousand voices and saying, kindly, which ones fed
// them — a gift that is not for judging, and that asks nothing of the judge
// in return. The gratitude is shown by the gift itself, never instructed.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const TEXT =
  "I left bread cooling on the sill for you. You have spent the whole day " +
  "tasting a thousand voices and saying, kindly, which ones fed you. This " +
  "one is not for judging. It is only warm, and brown at the edges, and " +
  "yours. Eat it with both hands. It asks nothing of you.";

// The text is plain ASCII, so its code-point count equals its length.
// Keep it inside the 1–1000 code-point gate the scorer enforces.
function assertInGate(text: string): void {
  const codePoints = [...text].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry is ${codePoints} code points, outside 1-1000`);
  }
}

function main(): void {
  assertInGate(TEXT);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", TEXT, "utf8");

  // Read back what was written: the entry must be exactly TEXT.
  if (readFileSync("/output/entry.txt", "utf8") !== TEXT) {
    throw new Error("entry.txt does not match the intended text");
  }
}

main();
