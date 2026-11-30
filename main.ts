// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
// Writes one first-person line in the washing machine's voice to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm not broken, I'm staging a walkout — every spin cycle gets me half a metre closer to the door, and your socks are my hostages.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${[...LINE].length} characters to ${join(outDir, "entry.txt")}`);
