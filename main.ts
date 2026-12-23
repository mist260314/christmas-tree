// One Line: The Christmas Tree's Complaint on Christmas Morning
// make.fun entry — the whole piece is a single sentence in entry.txt.
//
// The comedy is the turn. For weeks the tree is treated like royalty:
// felled with ceremony, strung with lights, finished with a star on
// top. Then Christmas morning actually arrives. The cat helps itself
// to the water in the stand, needles end up on the floor, and somehow
// the tree — the one that was cut down for all this — is the culprit.
// Honour first, scapegoating second: that escalation is the joke, and
// the em dash is the hinge it swings on.
//
// Before writing anything, this program checks the line against the
// brief — exactly one line, within the length cap, set on Christmas
// morning, with the star, the cat and the needles all present — so a
// malformed entry fails loudly here rather than silently at judging.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint itself. One sentence, first person, no hedging: the
// tree lists its honours, pivots on the em dash, and lands the blame.
const COMPLAINT =
  "You cut me down, wired me with lights, and crowned me with a star — " +
  "Christmas morning the cat's drinking my water and I'm blamed for the needles.";

// The brief caps a one-liner at 160 characters; stay well inside it.
const MAX_CHARS = 160;

/**
 * Validate the entry against every rule in the brief.
 * Collects all problems before throwing, so one run reports the
 * full list instead of forcing fix-rerun cycles one error at a time.
 */
function checkBrief(line: string): void {
  const problems: string[] = [];

  if (line.length === 0) {
    problems.push("the complaint is empty");
  }
  if (line.length > MAX_CHARS) {
    problems.push(`too long: ${line.length} of ${MAX_CHARS} chars`);
  }
  if (/[\r\n]/.test(line)) {
    problems.push("must be exactly one line");
  }
  if (line.trim() !== line) {
    problems.push("surrounding whitespace is not allowed");
  }
  if (!line.includes("Christmas morning")) {
    problems.push("must be set on Christmas morning");
  }
  if (!line.includes("star")) {
    problems.push("must mention the star on top");
  }
  if (!line.toLowerCase().includes("cat")) {
    problems.push("the cat must be implicated");
  }
  if (!line.toLowerCase().includes("needles")) {
    problems.push("the needles must be mentioned");
  }

  if (problems.length > 0) {
    throw new Error(`christmas-tree entry rejected: ${problems.join("; ")}`);
  }
}

checkBrief(COMPLAINT);

// Structurally the line must read as one escalating sentence, not a
// list of gripes: exactly one em-dash pivot separates the honours
// (cut down, wired, crowned) from the grievance (cat, water, blame).
if (COMPLAINT.split("—").length !== 2) {
  throw new Error("christmas-tree entry rejected: expected one em-dash pivot");
}

// Self-check: the honours must come before the grievance. If the cat
// showed up before the star, the escalation would collapse — the tree
// has to be crowned before it can be blamed.
if (COMPLAINT.indexOf("star") > COMPLAINT.indexOf("cat")) {
  throw new Error("christmas-tree entry rejected: star must precede the cat");
}

// Write the entry where the runner expects it. MAKEFUN_OUTPUT_DIR is
// set by the judging harness; /output is the documented fallback.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), COMPLAINT + "\n", "utf8");

console.log(`christmas-tree: wrote entry.txt (${COMPLAINT.length} chars)`);
console.log(COMPLAINT);
