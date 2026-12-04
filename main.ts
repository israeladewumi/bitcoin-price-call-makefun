// Bitcoin Price Call: One Number, One Case — make.fun entry.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in locally).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const entry =
  "BTC/USD: $52,400. After a five-session -13% flush into the $50,000 " +
  "psychological floor, forced selling is thinning and shorts are " +
  "crowded; a relief bounce toward $54-55k resistance is the path of " +
  "least resistance. Wrong below an hourly close under $50,000.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
