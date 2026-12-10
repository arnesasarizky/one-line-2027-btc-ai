// One-line entry: a 60-40 bet on the first seven-figure AI-agent Bitcoin loss.
//
// The entry itself is a single prediction line. This program's only job is to
// place that line, verbatim, into the file the harness grades. Nothing here
// reaches the network, reads any input file, or depends on the clock, so the
// output is identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The prediction, exactly as it must appear in entry.txt.
const PREDICTION =
  "I'd bet 60-40 the first AI agent loses over $1 million in Bitcoin to a prompt-injection scam before end-2027 — and that loss, not a rally, forces agent wallets to require human-signed limits.";

// Guardrails on the shape of the line: one line, no surrounding whitespace,
// no trailing newline added by us, and inside the 200-character ceiling for
// a one-line entry.
function validatePredictionLine(text: string): void {
  if (text.length === 0) throw new Error("prediction is empty");
  if (text.length > 200) throw new Error("prediction exceeds 200 characters");
  if (text.trim() !== text) {
    throw new Error("prediction must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("prediction must be a single line");
  }
}

function main(): void {
  validatePredictionLine(PREDICTION);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
}

main();
