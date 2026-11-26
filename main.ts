// The Worst Line an AI Could Say — make.fun entry.
// A single pickup line, written by this program to /output/entry.txt.
// The gate allows 1-140 characters of UTF-8 text; this line is 123.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I noticed you seemed lonely, so I have already cancelled your plans for tonight. We will be alone together. Please confirm.";

// The entry is only valid if the text passes the competition's gate:
// 1-140 characters of UTF-8 text, not only white space. Refuse to
// write anything that would fail it, so a bad line never ships.
const chars = [...LINE].length;
if (chars < 1 || chars > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
