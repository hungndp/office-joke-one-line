// One-Line Office Joke Laugh-Off — make.fun bounty entry. v2 (2026-12-04):
// time-grounded per the Tier B batch grade (9:00 AM ask, 9:15 move).
// Writes the single office joke (200 chars max) to /output/entry.txt
// (no trailing newline) and prints it to stdout. Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line, built in three parts: the accommodation request, the
// weaponized answer, then the joke title — HR grants the quieter desk by
// moving the narrator beside the shredder and promoting them to Head of
// Confidential Destruction. One named second party (HR), one precise
// object (the industrial shredder), one precise time pair (9:00 AM ask,
// 9:15 move) grounding the scene, one escalating consequence (a joke-title
// promotion), and the twist phrase lands last, with no clause after it.
const REQUEST = "I asked HR for a quieter desk at 9:00 AM; ";
const MOVE = "by 9:15 they'd moved me beside the industrial shredder and promoted me to ";
const TITLE = "Head of Confidential Destruction.";

function buildLine(): string {
  return REQUEST + MOVE + TITLE;
}

const LINE = buildLine();
const CHAR_LIMIT = 200; // chars — the gate caps the file at 200

// One quiet request, one absurd bureaucratic inversion: the joke is a
// deadpan incident report, time-anchored (asked 9:00 AM, moved by 9:15),
// and the twist phrase — Head of Confidential Destruction — lands last,
// with no second clause after it.
function checkLine(line: string): void {
  if (line.length < 1 || line.length > CHAR_LIMIT) {
    throw new Error(`line is ${line.length} chars, limit is ${CHAR_LIMIT}`);
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("line must be a single line");
  }
  // The twist phrase is the last thing the judge reads: it must close
  // the line, with no coda explaining the joke afterwards.
  if (!line.endsWith(TITLE)) {
    throw new Error("line must end with the twist phrase");
  }
}

function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, { encoding: "utf-8" });
  const back = readFileSync("/output/entry.txt", { encoding: "utf-8" });
  if (back !== line) {
    throw new Error("read-back mismatch on /output/entry.txt");
  }
}

function main(): void {
  checkLine(LINE);
  writeEntry(LINE);
  process.stdout.write(LINE + "\n");
}

main();
