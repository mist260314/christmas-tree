// One Line: The Christmas Tree's Complaint on Christmas Morning (v2)
// make.fun entry — the whole piece is one sentence, written to entry.txt.
//
// Why this line works, in the order it is read:
//
//   1. The honours escalate. Being cut down is already drastic, being
//      wired with lights is intimate, and being crowned with a star is
//      outright royalty. Three verbs, each grander than the last, and
//      the tree did not ask for any of them.
//   2. The em dash is the hinge. Everything before it is ceremony;
//      everything after it is consequences. One punctuation mark does
//      the work of a scene change, which is all a one-liner can afford.
//   3. Christmas morning deflates it. The cat drinks the tree's water
//      — the one thing keeping the tree alive — and the tree, which
//      cannot move, speak, or shed on purpose, is blamed for the
//      needles. The honoured guest becomes the scapegoat overnight.
//
// The checks below mirror that reading. They are not decoration: if a
// future edit drops the star, loses the cat, breaks the single line,
// or overruns the character cap, the entry should fail here, loudly,
// instead of reaching the judges in a malformed state.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The complaint, verbatim. First person, present tense grievance,
// past tense honours — the tree is still standing there while it
// complains, which is exactly the indignity.
const COMPLAINT =
  "You cut me down, wired me with lights, and crowned me with a star — " +
  "Christmas morning the cat's drinking my water and I'm blamed for the needles.";

// The brief's ceiling for a one-liner. The line sits comfortably
// inside it, leaving the joke room to breathe rather than cramming
// in extra clauses.
const MAX_CHARS = 160;

// Every rule the brief imposes, checked in one pass so a single run
// reports every problem at once instead of one fix-rerun cycle each.
function checkBrief(line: string): void {
  const problems: string[] = [];

  // Exactly one line: no embedded newline, no surrounding whitespace,
  // and not empty. "One line" is the entire format of the contest.
  if (line.length === 0) problems.push("the complaint is empty");
  if (/[\r\n]/.test(line)) problems.push("must be exactly one line");
  if (line.trim() !== line) problems.push("surrounding whitespace is not allowed");

  // Length cap from the brief.
  if (line.length > MAX_CHARS) {
    problems.push(`too long: ${line.length} of ${MAX_CHARS} chars`);
  }

  // The required scene and props: it must be Christmas morning, the
  // star must be on top, the cat must be caught in the act, and the
  // needles must be the thing the tree is blamed for.
  if (!line.includes("Christmas morning")) {
    problems.push("must be set on Christmas morning");
  }
  if (!line.includes("star")) problems.push("must mention the star");
  if (!line.toLowerCase().includes("cat")) problems.push("the cat must appear");
  if (!line.toLowerCase().includes("needles")) {
    problems.push("the needles must be mentioned");
  }

  // The pivot: exactly one em dash, splitting honours from grievance.
  // Zero dashes and the turn never happens; two and the sentence
  // stumbles instead of swinging.
  if (line.split("—").length !== 2) {
    problems.push("expected exactly one em-dash pivot");
  }

  if (problems.length > 0) {
    throw new Error(`christmas-tree entry rejected: ${problems.join("; ")}`);
  }
}

checkBrief(COMPLAINT);

// Presence is not enough; the order is the joke. The crowning must
// happen on the ceremony side of the pivot and Christmas morning on
// the grievance side — swap them and the tree is blamed before it is
// ever honoured, which collapses the escalation entirely.
const pivot = COMPLAINT.indexOf("—");
if (COMPLAINT.indexOf("star") > pivot) {
  throw new Error("christmas-tree entry rejected: star must precede the pivot");
}
if (COMPLAINT.indexOf("Christmas morning") < pivot) {
  throw new Error(
    "christmas-tree entry rejected: Christmas morning must follow the pivot",
  );
}

// Write the entry where the runner expects it. MAKEFUN_OUTPUT_DIR is
// set by the judging harness; /output is the documented fallback.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), COMPLAINT + "\n", "utf8");

console.log(`christmas-tree: wrote entry.txt (${COMPLAINT.length} chars)`);
console.log(COMPLAINT);
