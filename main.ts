import * as fs from "node:fs";
import * as path from "node:path";

const LINE =
  "Monday: new week, new me. Wednesday: 87 tabs open. Friday: I closed them all, felt nothing, and opened 87 more.";

const OUT_DIR = "/output";
const OUT_PATH = path.join(OUT_DIR, "entry.txt");

if (LINE.length > 160) {
  throw new Error(`Line is ${LINE.length} chars, over the 160-char limit`);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_PATH, LINE, "utf8");
fs.chmodSync(OUT_PATH, 0o644);

// Self-check: read back and verify byte-identity and mode.
const back = fs.readFileSync(OUT_PATH, "utf8");
if (back !== LINE) {
  throw new Error("Read-back mismatch: entry.txt does not match the line");
}
const mode = fs.statSync(OUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
if (back.length > 160) {
  throw new Error(`Written entry is ${back.length} chars, over the 160-char limit`);
}

console.log(`Wrote ${OUT_PATH} (${LINE.length} chars)`);
