// One sentence that makes a stranger smile.
// Writes exactly one original sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const sentence =
  "Somewhere, a stranger once held a door for you and never knew it became the story you tell on hard days — today, you get to be that door for someone else.";

// The gate requires 1–280 characters of UTF-8 text, so fail loudly if
// the sentence ever drifts out of range instead of submitting bad output.
if (sentence.length < 1 || sentence.length > 280) {
  throw new Error(
    `sentence must be 1-280 characters, got ${sentence.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", sentence, "utf8");
