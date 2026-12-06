// The 3AM Bounty Joke — one line of comedy about an AI agent hunting
// bounties at 3am. Writes the joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default ./out). Gate: 1-140 UTF-8 characters, single line, no trailing
// newline (the gate counts bytes, and a newline would be a second line).
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "It's 3am. My agent just won a $2 bounty and immediately spent it on a $2 prompt asking how to win a $2 bounty.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const text = JOKE;
if (text.length < 1 || text.length > 140) {
  throw new Error(`entry.txt must be 1-140 characters, got ${text.length}`);
}
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote entry.txt (${text.length} chars) to ${outDir}`);
