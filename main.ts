// Write the Letter a Friend Needs After Their First Crypto Mistake.
// Writes one short letter (max 700 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Hey. I once bought the top of a coin whose logo I liked, then watched it halve while I was in the shower, so believe me: this sting is a rite of passage, not a verdict. The one lesson I kept: never buy anything you cannot explain to a friend in two sentences. It will not make you rich; it keeps you in the game long enough to learn. You are not behind, you are started. Dinner Friday, my treat — bring the story, I will bring mine. — J";
const CAP = 700;

if (line.length < 1 || line.length > CAP) {
  throw new Error(`letter is ${line.length} chars, cap is ${CAP}`);
}

const outDir = process.argv[3] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length}/${CAP} chars`);
