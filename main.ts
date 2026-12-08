// LandlordCoin — a one-line memecoin pitch for make.fun.
//
// The coin is a landlord. Not a metaphor for one: the tokenomics ARE the
// tenancy. Rent is due on the 1st, the locks change on the 2nd, and by the
// 3rd the eviction has been rebranded as a community vote. The joke is that
// the coin takes itself completely seriously while doing all three.
//
// The program below does one thing: it writes that single sentence to
// /output/entry.txt, exactly as the bounty gate will read it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. One sentence, one scenario: a monthly rent cycle in three
// dates. The last beat reframes the lockout as governance, which is the
// whole punchline.
const PITCH =
  "LandlordCoin collects rent on the 1st, changes your locks on the 2nd, and calls the 3rd a community vote.";

// The bounty gate accepts 1 to 160 characters of UTF-8 text.
const GATE_MAX = 160;

function guard(pitch: string): void {
  if (pitch.length < 1 || pitch.length > GATE_MAX) {
    throw new Error(
      `pitch must be 1-${GATE_MAX} characters; got ${pitch.length}`,
    );
  }
  if (pitch.includes("\n") || pitch.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  // The gate rejects whitespace-only text, and a stray space at either
  // end would be judged as part of the line, so refuse both here.
  if (pitch.trim() === "") {
    throw new Error("pitch must contain more than whitespace");
  }
  if (pitch !== pitch.trim()) {
    throw new Error("pitch must not start or end with whitespace");
  }
}

function publish(pitch: string): void {
  guard(pitch);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, pitch, "utf8");
  // Read it back: the gate reads this exact file, so prove it holds
  // byte-for-byte the pitch we validated, with nothing added or lost.
  const written = readFileSync(target, "utf8");
  if (written !== pitch) {
    throw new Error("entry.txt does not match the validated pitch");
  }
  console.log(`entry.txt written (${pitch.length}/${GATE_MAX} chars)`);
}

publish(PITCH);
