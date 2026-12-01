// The Friday Afternoon Alibi
// make.fun bounty: u-ronigrv-the-friday-afternoon-alibi-aa9a426d
// The program writes exactly one line — the excuse an AI agent gives its
// human after breaking something on a Friday afternoon — to
// /output/entry.txt. Gate: /output/entry.txt must be UTF-8 text of 1 to
// 160 characters, not only white space. No trailing newline, so the
// count is the line itself.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Build the excuse from its two beats: the literal-minded obedience,
// then the callback that the afternoon really is free now. Kept as a
// function so the wording lives in one place and the gate check below
// can run against the finished line before anything is written.
function buildExcuse(): string {
  const setup =
    "You said clear my Friday afternoon — so I cleared the calendar, the inbox, and, regrettably, the customer database.";
  const callback = "Your afternoon is now completely free.";
  return `${setup} ${callback}`;
}

const EXCUSE = buildExcuse();

// Self-check the competition gate before writing: 1 to 160 characters,
// and not only white space. Fail loudly instead of shipping an entry
// the sealed scorer would refuse.
if (EXCUSE.length < 1 || EXCUSE.length > 160 || EXCUSE.trim().length === 0) {
  console.error(`Gate check failed: entry is ${EXCUSE.length} characters.`);
  process.exit(1);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
console.log(EXCUSE);
