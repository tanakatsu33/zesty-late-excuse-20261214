import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Preserve spaces at the joins so the output stays byte-identical.
const setup = "Sorry I'm late — my sat-nav rerouted me through ";
const escalation = "14 side streets, 3 school zones and one parade to save 11 seconds";
const kicker = ", which I then spent apologising.";
const entry = setup + escalation + kicker;

if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
if (entry.length === 0) throw new Error("Entry must not be empty.");
const characterCount = Array.from(entry).length;
if (characterCount < 1 || characterCount > 160) {
  throw new Error("Entry must contain 1 to 160 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Characters: ${characterCount}; bytes: ${Buffer.byteLength(entry, "utf8")}`);
