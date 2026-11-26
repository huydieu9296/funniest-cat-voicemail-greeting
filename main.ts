import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Funniest Cat Voicemail Greeting — make.fun text bounty entry.
// Reads the single-line greeting from entry.txt next to this file and
// copies it, byte for byte, to <MAKEFUN_OUTPUT_DIR>/entry.txt after
// validating it against the competition gate (1–120 characters).

const MAX_CHARS = 120;

function fail(message: string): never {
  console.error(`invalid entry: ${message}`);
  process.exit(1);
}

function decodeStrict(raw: Buffer): string {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(raw);
  } catch (err) {
    fail(`entry.txt is not valid UTF-8 (${(err as Error).message})`);
  }
}

function validate(text: string): number {
  // Count Unicode code points, not UTF-16 code units, so astral
  // characters (emoji, stars) count once each, as the gate does.
  const chars = [...text].length;
  if (chars < 1) fail("entry is empty");
  if (text.trim().length === 0) fail("entry is whitespace-only");
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be exactly one line (no CR/LF)");
  }
  if (text !== text.trim()) fail("entry has leading or trailing whitespace");
  for (const ch of text) {
    if (ch.charCodeAt(0) < 0x20 && ch !== "\t") {
      fail("entry contains a control character");
    }
  }
  if (chars > MAX_CHARS) {
    fail(`entry is ${chars} characters, over the ${MAX_CHARS} limit`);
  }
  return chars;
}

const entryPath = join(dirname(fileURLToPath(import.meta.url)), "entry.txt");
const raw = readFileSync(entryPath);
const text = decodeStrict(raw);
const chars = validate(text);

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, raw);

const back = readFileSync(outPath);
if (!back.equals(raw)) {
  fail("output does not match entry.txt byte for byte");
}

console.log("entry written and verified byte-identical");
console.log(`source:      ${entryPath}`);
console.log(`output:      ${outPath}`);
console.log(`characters:  ${chars}`);
console.log(`bytes:       ${raw.length} (source) / ${back.length} (output)`);
console.log(`entry:       ${text}`);
