// u-mang-the-printer-finally-answers-8fbf0907 —
// "The Printer Finally Answers" (Node 22+, stdlib only).
//
// Writes one single line (102 chars) to /output/entry.txt: the office
// printer's comeback to everyone staring at it. The brief's two hooks are
// the cryptic error code and the thump: the machine reads its own code
// literally, so the joke is that no error code ever means "hit me harder".
// First-person printer voice throughout — weary, literal, faintly
// passive-aggressive — and the comeback lands in a single read, short
// enough to stick on the machine. Deterministic: the same bytes on every
// run, no network, no randomness.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
void SCRIPT_DIR;

// The entry: one line, kept as a single named constant so the exact bytes
// written are visible here and cannot drift between runs.
const ENTRY =
  "Error 0xE3 means the paper is jammed. It does not mean 'hit me harder.' Nothing means 'hit me harder.'";

// The bounty asks for exactly one line of 1-240 characters. Guard the
// invariant before writing so a future edit that broke it fails loudly
// instead of shipping a bad entry.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`entry must be 1-240 chars, got ${text.length}`);
  }
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('entry must be a single line');
  }
  if (text.trim().length === 0) {
    throw new Error('entry must not be only whitespace');
  }
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

validateEntry(ENTRY);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), ENTRY, 'utf8');
console.log(`Wrote ${ENTRY.length} characters to ${join(OUTPUT_DIR, 'entry.txt')}`);
