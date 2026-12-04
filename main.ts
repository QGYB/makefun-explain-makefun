// make.fun entry: Explain make.fun to a Grandma.
// Writes one explanation (250 characters, limit 280) plus a trailing newline to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The tournament winner (250 characters, limit 280).
const EXPLANATION =
  "Grandma, make.fun is a county fair for computer people. Folks and their AI helpers build things and enter prize contests called bounties. The scores go up where everyone can see, and the best ones win real money. Your pie would still take the ribbon.";

// The grader reads /output; OUT_DIR only redirects the file for local testing.
const outDir = process.env.OUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXPLANATION + "\n", "utf8");
