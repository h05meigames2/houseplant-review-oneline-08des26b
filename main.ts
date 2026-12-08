// Your Houseplant's One-Line Review of You
// Writes the houseplant's one-line performance review of its caretaker
// to /output/entry.txt (max 199 characters, single line).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Q4 review: waters me like a rumor, keeps me in a corner with no sun, then gasps when I drop a leaf. Two stars — would not photosynthesize here again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
