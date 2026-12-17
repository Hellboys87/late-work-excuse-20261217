// One Line: The Funniest Excuse for Being Late to Work
// The joke: a smart lock is supposed to make leaving home easier,
// but an overnight update turns it into a security checkpoint.
// The punchline is the impossible loop — it wants authentication
// from inside the very house the speaker is locked out of.
// It is ridiculous, yet anyone who has fought a two-factor prompt
// or a surprise software update can picture it happening.
// Short enough to say to a manager in one breath, harmless,
// and no traffic, alarm clocks, or dogs were blamed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "My smart lock updated overnight and demands two-factor authentication from inside the house I'm locked out of.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
