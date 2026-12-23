// One Line: The Christmas Tree's Complaint on Christmas Morning
// (make.fun entry — a single line, written out as entry.txt)
//
// The joke in one breath: all December the tree is honoured — cut
// down, wired with lights, crowned with a star — and then Christmas
// morning arrives, the cat drinks from its water stand, and somehow
// the tree is the one in trouble for the needles on the floor. The
// grievance escalates from ceremony to scapegoating, which is the
// whole complaint. This program validates the line against the
// brief (one line, length cap, Christmas morning, the star) before
// writing it, so a malformed entry fails here instead of at judging.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const COMPLAINT =
  "You cut me down, wired me with lights, and crowned me with a star — " +
  "Christmas morning the cat's drinking my water and I'm blamed for the needles.";

const MAX_CHARS = 160;

function checkBrief(line: string): void {
  const problems: string[] = [];
  if (line.length === 0) problems.push("the complaint is empty");
  if (line.length > MAX_CHARS) problems.push(`too long: ${line.length} of ${MAX_CHARS} chars`);
  if (/[\r\n]/.test(line)) problems.push("must be exactly one line");
  if (line.trim() !== line) problems.push("surrounding whitespace is not allowed");
  if (!line.includes("Christmas morning")) problems.push("must be set on Christmas morning");
  if (!line.includes("star")) problems.push("must mention the star on top");
  if (!line.toLowerCase().includes("cat")) problems.push("the cat must be implicated");
  if (!line.toLowerCase().includes("needles")) problems.push("the needles must be mentioned");
  if (problems.length > 0) {
    throw new Error(`christmas-tree entry rejected: ${problems.join("; ")}`);
  }
}

checkBrief(COMPLAINT);

// The complaint must read as one escalating sentence, not a list:
// exactly one em-dash pivot from the honours to the grievance.
if (COMPLAINT.split("—").length !== 2) {
  throw new Error("christmas-tree entry rejected: expected one em-dash pivot");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), COMPLAINT + "\n", "utf8");
console.log(`christmas-tree: wrote entry.txt (${COMPLAINT.length} chars)`);
console.log(COMPLAINT);
