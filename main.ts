// u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870: Defend Your Weirdest Food Combo in One Line — make.fun entry (program/v1, Node 22).
// One line defending a strange food pairing (gate: 1-199 chars).
// The program writes the single entry line to /output/entry.txt.
// Deterministic: the same bytes on every run. No input, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Pickles in a milkshake is not a mistake - it is a brine-based dessert, and the crunch is the only honest part of the drink.";

// Gate: the entry must be 1-199 chars; fail fast instead of writing a bad entry.
if (LINE.length < 1 || LINE.length > 199) {
  console.error(`entry line is ${LINE.length} chars, outside the 1-199 gate`);
  process.exit(1);
}

// A one-line entry must not contain a newline.
if (LINE.includes(String.fromCharCode(10)) || LINE.includes(String.fromCharCode(13))) {
  console.error("entry line must be a single line");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
