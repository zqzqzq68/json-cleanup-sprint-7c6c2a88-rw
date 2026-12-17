// JSON Cleanup Sprint entry: writes the solution program to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const program = `// Keep the first record for each id, then sort by ascending numeric id.
const fs = require("node:fs");

const records = JSON.parse(fs.readFileSync(0, "utf8"));

// One pass over the input: the first record seen for an id wins, and
// later duplicates (even with different data) are dropped. Records are
// stored whole, so every field survives untouched.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) {
    firstById.set(record.id, record);
  }
}

// Compare ids directly rather than subtracting them, so negative and
// large safe-integer ids order exactly by numeric value.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

process.stdout.write(JSON.stringify(cleaned));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", program, "utf8");
