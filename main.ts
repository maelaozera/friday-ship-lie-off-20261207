import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Friday's the best day to ship: nothing says 'I trust my code' like abandoning it for 48 hours.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
