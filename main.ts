// Seven-Day Desk-Break Plan — make.fun program/v1 entry.
// Competition: u-kiencx-seven-day-desk-break-plan-ca8b5309 — entries close 2026-12-05 22:00 Taipei.
// Entry: a single line of 121 characters, inside the 1–1000 gate.
//
// Writes the answer text to $MAKEFUN_OUTPUT_DIR/entry.txt (the grader
// mounts that as /output; locally run MAKEFUN_OUTPUT_DIR=out node main.ts).
// The sealed gate requires entry.txt to be UTF-8 text of 1–1000
// characters, so the program refuses to write anything that would fail it:
// it counts the text first and aborts if it is empty or over the cap.
// The output is fully deterministic — same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text, as one string constant. Nothing is read, nothing is
// fetched, there are no dependencies.
const ANSWER = "第 1 天頸部慢繞 10 圈；第 2 天肩膀聳放 10 次；第 3 天手腕伸展各 15 秒；第 4 天背部挺直伸展 30 秒；第 5 天眼睛看遠方 20 秒；第 6 天腿部伸展各 15 秒；第 7 天深呼吸 5 次。每天 60 秒，不離座位。";

// Gate check, done here so a bad edit fails loudly instead of silently
// submitting an entry the sealed scorer would refuse.
const chars = [...ANSWER].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, outside the 1–1000 gate`);
}
if (ANSWER.trim().length === 0) {
  throw new Error("entry is only whitespace, the gate would refuse it");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ANSWER, "utf8");

// Read-back verification: a partial or corrupted write must fail loudly
// instead of silently submitting a damaged entry.
const written = readFileSync(outPath, "utf8");
if (written !== ANSWER) {
  throw new Error(
    `read-back mismatch: wrote ${Buffer.byteLength(ANSWER, "utf8")} bytes, read back ${Buffer.byteLength(written, "utf8")} bytes`,
  );
}
console.log(`wrote ${outPath} (${chars} characters, ${Buffer.byteLength(ANSWER, "utf8")} bytes)`);
