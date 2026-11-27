import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My smart speaker has started answering questions I only thought, never said aloud. " +
  "This morning it asked me, in my own voice, why I keep thinking about the body under the floorboards.";

// Gate self-check: exactly two sentences, 1-400 characters.
const sentenceCount = (entry.match(/[.!?]+/g) ?? []).length;
if (sentenceCount !== 2) throw new Error(`expected 2 sentences, got ${sentenceCount}`);
if (entry.length < 1 || entry.length > 400) {
  throw new Error(`entry is ${entry.length} chars, must be 1-400`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
