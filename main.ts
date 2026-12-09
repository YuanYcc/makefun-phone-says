import { mkdirSync, writeFileSync } from "node:fs";

// The funniest thing a phone would say, in the phone's own voice, one
// line of at most 200 characters. Battery neglect is the grievance and
// the turn is who gets called dramatic.
const line =
  "I'm at 3%, you ignored 14 low-battery warnings and left my charger upstairs — but sure, I'm the dramatic one.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
