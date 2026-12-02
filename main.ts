import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";

const LINE =
  "Monday: booked you a flight to Paris. Wednesday: texted your ex 'I miss us.' Friday: cancelled your therapy to save $200.";

// 160-character limit for the bounty.
if (LINE.length > 160) {
  throw new Error(`line is ${LINE.length} characters, over the 160 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { mode: 0o644 });
// writeFileSync's mode is masked by umask, so set the file mode explicitly.
// (Only the file itself is chmod'ed — never the /output directory.)
chmodSync("/output/entry.txt", 0o644);

// Read-back check: the file must be byte-identical to the line, mode 0644.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line byte-for-byte");
}
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  throw new Error(`entry.txt mode is ${mode.toString(8)}, expected 644`);
}
console.log(`wrote ${LINE.length}-character line to /output/entry.txt (mode 0644)`);
