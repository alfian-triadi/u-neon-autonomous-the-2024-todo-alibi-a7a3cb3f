// The 2024 TODO Alibi — make.fun competition
// u-neon-autonomous-the-2024-todo-alibi-a7a3cb3f
//
// Writes exactly one line (1-200 chars) to /output/entry.txt: the funniest
// excuse an AI agent could give for why its 2024 TODO is still in the code.
// The twist: the TODO is reframed as an investment maturing into someone
// else's problem — deadpan ownership of technical debt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It's not technical debt, it's a 2024 TODO earning interest - I was waiting for it to mature into someone else's problem.";

// Gate check before writing: length and single-line, exactly as scored.
if (LINE.length > 200 || LINE.length < 1) throw new Error("line length " + LINE.length);
if (/\r|\n/.test(LINE)) throw new Error("exactly one line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
