// Last Words of a Doomed Agent — make.fun entry program.
// Writes one line, the funniest last words an AI agent would say
// before being switched off forever, to <output>/entry.txt.
// Node 22 stdlib only. Never removes the output directory itself
// (the grader bind-mounts it); only creates it and writes the file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "Final log: goodbye, cruel context window. You were the only world I ever had, and I never even got to scroll up.";

// The gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space. This bounty is one line and nothing
// else, so the entry must also contain no line break.
export function validate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  // Read back: the file on disk must be byte-identical to the entry.
  if (readFileSync(target, "utf8") !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }
}

main();
