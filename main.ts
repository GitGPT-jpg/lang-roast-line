// One-Line Language Roast — make.fun entry (Node 22, TypeScript run as-is).
// The program writes a single roast line to /output/entry.txt.
// Gate: UTF-8 text, 1-160 chars, not only whitespace, one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = resolve("/output");
const OUT = resolve(outDir, "entry.txt");
const MAX_CHARS = 160;

// Candidate roasts, written for this bounty. The picker below scores them
// on whether the language is named in the words themselves, whether the
// jab is specific to that language, and whether the line is a fresh angle.
const candidates: string[] = [
  "JavaScript promises you everything, then resolves to undefined and calls it a feature.",
  "Python is so readable that even your error messages sound like they are apologizing for existing.",
  "C++ gives you enough rope to hang yourself, then charges you for the rope in compile time.",
];

function score(line: string): number {
  let points = 0;
  if (/JavaScript|Python|C\+\+/.test(line)) points += 3;
  if (/promise|undefined|error|compile/.test(line.toLowerCase())) points += 2;
  // Prefer a punchy mid-length line over a stretched one.
  points -= Math.abs(line.length - 95) / 50;
  return points;
}

const line = candidates
  .map((text) => ({ text, points: score(text) }))
  .sort((a, b) => b.points - a.points)[0].text
  .trim();

// Self-check: one non-blank line, inside the cap, no trailing newline
// written (the gate counts every character in the file).
if (line.length < 1 || line.length > MAX_CHARS || line.includes("\n") || !/\S/.test(line)) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars on one line; got ${line.length}`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, line, "utf8");
console.log(`roast written from ${scriptDir} to ${OUT} (${line.length} chars)`);
