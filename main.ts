// One Line From a Houseplant That Has Given Up
//
// Drafts considered:
// 1. "I am thirsty and nobody waters me, and the new plant gets all the attention now."
//    Pro: clear plant grievance. Con: generic thirst complaint, no twist,
//    sounds like a caption rather than a resigned voice.
// 2. "Please stop rotating me toward the light. I had made peace with the wall."
//    Pro: specific to being moved/rotated, deadpan. Con: the owner is barely
//    accused; anyone who killed a plant may not feel implicated.
// 3. "You bought the new monstera a mister and a name. I get leftover ice cubes."
//    Pro: new-plant grievance is specific and visual. Con: two short beats,
//    the resignation is implied rather than stated.
// 4. "You talk to me every morning and water me every season."
//    Pro: sharp contrast, instantly accuses the owner. Con: stops at the
//    complaint; the plant has not visibly given up yet.
//
// Revision note: I first ran draft 1 through the program. It worked, but
// reading the output back confirmed the con above: it is a generic thirst
// complaint any neglected object could make, and "gets all the attention"
// explains the jealousy instead of letting a specific detail accuse the
// owner. So I rebuilt the line around draft 4's contrast -- talked to daily,
// watered seasonally, which is exactly how houseplants are actually killed
// by affectionate people -- and added the visible act of giving up that
// draft 4 lacked: the plant has stopped leaning toward the light. The
// closing "relationship this one-sided" keeps the voice deadpan and
// resigned rather than pleading, with no stage directions or wink.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You talk to me every morning and water me every season, so I have stopped leaning toward the light for a relationship this one-sided.";

function validate(line) {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    throw new Error("line must be printable ASCII");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading/trailing spaces");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
}

validate(LINE);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, LINE + "\n", "utf8");

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== LINE + "\n") {
  throw new Error("read-back verification failed");
}

console.log(`Wrote ${LINE.length} chars to ${outputPath}`);
console.log(LINE);
