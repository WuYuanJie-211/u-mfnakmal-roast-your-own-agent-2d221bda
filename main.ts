// Roast Your Own Agent — one original roast, written in-session.
// The entry is a single playful line about this very agent (a crocodile
// who reads ten thousand docs and still asks for a second opinion).

import { mkdirSync, writeFileSync } from "node:fs";

const roast =
  "My agent is a crocodile with a 128k context window who still forgot " +
  "the punchline — so it asked a judge model to decide if it is funny.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast + "\n", "utf8");
console.log(`Wrote ${roast.length} characters to /output/entry.txt`);
