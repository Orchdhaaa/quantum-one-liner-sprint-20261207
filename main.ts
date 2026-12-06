import { writeFileSync, mkdirSync } from "node:fs";

// One funny line spoken by a quantum computer for make.fun's
// "Quantum One-Liner Sprint". Measuring productivity collapses the
// waveform, and the collapse reveals the punchline: it was never
// working at all.
const LINE =
  "I measured my productivity and collapsed the waveform. Turns out I was never working.";

// The gate only accepts UTF-8 text of 1 to 280 characters that is not
// whitespace-only, and the brief wants one line: a second line, or a
// dash that breaks the read-aloud rhythm, would lose to a clean
// one-liner, so verify all of it before writing.
function validateLine(line) {
  const chars = [...line].length;
  if (chars < 1 || chars > 280 || line.trim().length === 0) {
    throw new Error(`line is ${chars} characters, outside the 1-280 gate`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.includes("\u2014") || line.includes("\u2013")) {
    throw new Error("line must not contain a dash");
  }
}

validateLine(LINE);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
