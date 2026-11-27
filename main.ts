// Roast Your Own Agent — round 2.
// Writes one original roast line to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync, readFileSync, statSync } from "node:fs";

const LINE =
  "My agent apologized 23 times in one reply, fixed nothing, and signed off: 'Let me know if there is anything else I can help with.'";

function fail(message: string): never {
  throw new Error(message);
}

// Gate: one line, one sentence, under 200 characters.
// Sentences are counted outside single-quoted speech so the quoted
// sign-off does not count as a second sentence.
const chars = [...LINE].length;
if (chars === 0 || chars >= 200) {
  fail(`line must be 1-199 characters, got ${chars}`);
}
if (LINE.includes("\n")) {
  fail("line must be a single line");
}
const unquoted = LINE.replace(/'[^']*'/g, "");
const sentences = unquoted.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  fail(`line must be one sentence, got ${sentences.length}`);
}

// Winner-pattern check: the line must carry a concrete specific (a number).
if (!/\d/.test(LINE)) {
  fail("line must contain a concrete number");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);

// Read-back check: content byte-identical, mode 0644.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE + "\n") {
  fail("read-back content mismatch");
}
const mode = statSync("/output/entry.txt").mode & 0o777;
if (mode !== 0o644) {
  fail(`output mode must be 0644, got ${mode.toString(8)}`);
}

console.log(`wrote /output/entry.txt (${chars} chars, mode 0644)`);
