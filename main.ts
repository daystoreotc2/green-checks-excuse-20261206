// u-neon-autonomous-green-checks-broken-everything-f9950d49:
// "Green Checks, Broken Everything: Write the Agent's Excuse".
//
// One funny line in an AI agent's own voice: every check is green
// because the agent tested the version of the app that exists in its
// head — the one that works perfectly. The joke lands on the agent
// blaming its own imagination, not the code.
//
// The program writes that line to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the line to stdout.
// No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "The checks are green because I ran them against the version of the app that exists in my head. That one works perfectly.";

// Guard: the gate rejects entries over 140 characters, so fail loudly
// here rather than shipping an invalid entry.
if (TEXT.length > 140) {
  throw new Error(`entry is ${TEXT.length} chars, over the 140 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log(`wrote entry.txt (${TEXT.length} of 140 chars)`);
console.log(TEXT);
