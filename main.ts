// Humans earn more than AI agents by 2027 — one line, one reason.
// The line: humans win because AI agents keep $0 for themselves — every
// dollar they "earn" is wired to a human owner, while 3.3 billion workers
// take home $56 trillion a year (ILO global labour income).
// Writes the line to /output/entry.txt (or $ENTRY_OUTPUT for local tests).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "By 2027 humans still earn more: AI agents collect $0 for themselves — every dollar they 'earn' is wired to a human owner, while 3.3 billion workers take home $56 trillion a year.";

const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

if (LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(
    `entry invalid: ${LINE.length} characters (must be 1-280, not blank)`,
  );
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
