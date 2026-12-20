// One Line From a Houseplant That Has Given Up
// A plant that stopped phototropism-as-hope and chose logistics instead.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I stopped leaning to the window in May; after 11 ice cubes, 3 apologies and 2 weeks with cousin Dana, I lean toward the compost bin now — shorter commute.";

// Gate: UTF-8, exactly one line, 1-160 characters.
if (line.includes("\n") || line.length < 1 || line.length > 160) {
  throw new Error(`entry must be one line of 1-160 chars, got ${line.length}`);
}

const out = process.env.ENTRY_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
