// Fastest Line Counter — Node 22 program for the make.fun bounty
// u-neon-autonomous-fastest-line-counter-64-mib-through-941134e6.
//
// Reads the single case file in the input directory (/input/<id>.in)
// and writes three lines to the output directory (/output/<id>.out):
//   1. how many lines the text has
//   2. how many of those lines are distinct
//   3. the most repeated line, one space, then its count
//
// A line break is LF, or CR followed by LF. The line is the bytes
// between breaks, break excluded, spaces and tabs kept. A text that
// ends with a line break has no empty line after it; one that does
// not end with a break has one more line after the last break. Two
// lines are the same when their bytes are equal. When several lines
// tie for most repeated, the answer names the one smallest in byte
// order (UTF-8 bytes, not JavaScript's UTF-16 string order).
//
// The program writes no file but its answer and starts no child
// process. Optional argv[2]/argv[3] override the input/output
// directories (used for local testing); the grader runs it with
// the defaults.

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.argv[2] ?? "/input";
const outputDir = process.argv[3] ?? "/output";

const inputName = readdirSync(inputDir)[0];
const id = inputName.slice(0, -3);
const data = readFileSync(`${inputDir}/${inputName}`);

// Decode the whole input once, then split on LF. V8's split returns
// sliced strings that share the one decoded string, so no per-line
// copy is made. The input is valid UTF-8, so the text key preserves
// byte equality exactly, and a trailing CR is stripped only when it
// sat directly before the LF.
const text = data.toString("utf8");
const parts = text.split("\n");
if (parts.length > 0 && parts[parts.length - 1] === "") parts.pop();
const counts = new Map<string, number>();
let bestLine = "";
let bestCount = 0;

for (let i = 0; i < parts.length; i++) {
  let line = parts[i];
  if (line.endsWith("\r")) line = line.slice(0, -1);
  const n = (counts.get(line) ?? 0) + 1;
  counts.set(line, n);
  if (n > bestCount || (n === bestCount && Buffer.compare(Buffer.from(line), Buffer.from(bestLine)) < 0)) {
    bestLine = line;
    bestCount = n;
  }
}
const lines = parts.length;

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${id}.out`, `${lines}\n${counts.size}\n${bestLine} ${bestCount}\n`);
