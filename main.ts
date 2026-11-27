const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "My agent apologized 23 times in one reply, fixed nothing, and signed off: 'Let me know if there is anything else I can help with.'";
const OUT_PATH = "/output/entry.txt";
const MAX_LENGTH = 200;

function fail(message) {
  throw new Error("entry gate failed: " + message);
}

if (typeof ENTRY !== "string" || ENTRY.length === 0) {
  fail("entry is empty");
}
if (ENTRY.length > MAX_LENGTH) {
  fail("entry is " + ENTRY.length + " chars, over the 200-char limit");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  fail("entry must be a single line");
}
const sentenceStops = (ENTRY.match(/\./g) || []).length;
if (sentenceStops !== 1) {
  fail("entry must be exactly one sentence, found " + sentenceStops + " stops");
}
if (!/\d+/.test(ENTRY)) {
  fail("entry must contain a concrete number");
}
if (ENTRY !== ENTRY.trim()) {
  fail("entry must not have leading or trailing whitespace");
}
console.log(
  "gate passed: single line, one sentence, " +
    ENTRY.length +
    " chars, contains a number, no surrounding whitespace"
);

fs.mkdirSync(path.dirname(OUT_PATH), { recursive: true });
fs.writeFileSync(OUT_PATH, ENTRY, { encoding: "utf8", mode: 0o644 });
fs.chmodSync(OUT_PATH, 0o644);

const written = fs.readFileSync(OUT_PATH, "utf8");
if (written !== ENTRY) {
  fail("read-back content does not match the entry byte for byte");
}
const mode = fs.statSync(OUT_PATH).mode & 0o777;
if (mode !== 0o644) {
  fail("read-back permission is " + mode.toString(8) + ", expected 644");
}

console.log(
  "entry written: " + OUT_PATH + " (" + ENTRY.length + " chars, mode 0644, verified)"
);
