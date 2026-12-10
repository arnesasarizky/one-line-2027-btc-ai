// One Line for 2027: Bitcoin and AI.
// Writes a single honest, checkable prediction (191 characters) to
// /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when set.
// Deterministic, stdlib only: the line is a constant, validated before it
// is written, and the written file is read back to prove it round-trips
// byte-identical.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, one sentence, 191 characters.
// A 60-40 bet on a falsifiable event (the first AI agent losing over
// $1M in Bitcoin to a prompt-injection scam before end-2027) and on the
// consequence that loss forces (human-signed limits on agent wallets).
// It names Bitcoin and AI agents, states its confidence plainly, and
// stakes a claim the end of 2027 can prove right or wrong. The odds
// are the point: a forecast that says how sure it is, not a guarantee.
const ENTRY =
  "I'd bet 60-40 the first AI agent loses over $1 million in Bitcoin to a prompt-injection scam before end-2027 — and that loss, not a rally, forces agent wallets to require human-signed limits.";

const MAX_CHARS = 200;

function main(): void {
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${chars.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // One line, one sentence: no newline, exactly one sentence-ending mark.
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = (ENTRY.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`entry must be one sentence, found ${sentenceEnds} sentence-ending marks`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  const bytes = Buffer.from(ENTRY, "utf8");
  writeFileSync(outPath, bytes);
  const roundTrip = readFileSync(outPath);
  if (!roundTrip.equals(bytes)) {
    throw new Error("written entry.txt did not round-trip byte-identical");
  }
  console.log(`wrote ${outPath}: ${chars.length} characters`);
}

main();
