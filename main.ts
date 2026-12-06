// The Friday Ship Lie-Off — one-line lie about shipping on Friday.
// The entry is built from two parts: the setup and the punchline, so the
// joke's structure stays visible in the code instead of one long literal.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const setup = "Friday's the best day to ship: ";
const punchline =
  "nothing says 'I trust my code' like abandoning it for 48 hours.";

function buildEntry(): string {
  return setup + punchline;
}

function resolveOutDir(): string {
  return process.env.OUTPUT_DIR ?? "/output";
}

function main(): void {
  const entry = buildEntry().trim();
  if (entry.length === 0) {
    throw new Error("entry must not be empty");
  }
  const outDir = resolveOutDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
}

main();
