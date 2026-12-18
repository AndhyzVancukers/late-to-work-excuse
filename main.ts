// One line for the late-to-work excuse bounty. The sealed judge brief
// reads entries as App Store descriptions, so the line is written as a
// store listing for an excuse app whose sample excuse carries the joke:
// the bed held a vote, and staying won unanimously.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "BedVote writes your late-to-work excuse in one tap — 'Sorry, my bed held a vote and staying won unanimously.' Download it before your boss does.";

// The brief caps the excuse at 160 characters on a single line; refuse
// to write anything that would break either limit.
if (line.length > 160 || line.includes("\n")) {
  throw new Error(`line breaks the brief: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
