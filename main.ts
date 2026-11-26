// The Internet in One Word — entry word: "karaoke"
//
// Why this word: the whole internet is one giant open-mic night. Billions
// of people take turns performing covers of each other's songs — memes,
// takes, trends — loudly, off-key, with unwarranted confidence, to an
// audience of strangers who are mostly waiting for their turn. It is funny
// by itself, true of the internet as a whole (not one app or mood), a
// surprise next to the obvious first words, and short enough to land in
// one beat. The program validates the gate (1-30 chars, one word) and
// writes exactly that word to /output/entry.txt, UTF-8, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_WORD = "karaoke";
const ENTRY_FILE = "entry.txt";
const MAX_CHARS = 30;

function validateEntry(word: string): void {
  if (word.length < 1 || word.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${word.length}`);
  }
  if (word.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/\s/.test(word)) {
    throw new Error("entry must be a single word with no spaces");
  }
  if (!/^[A-Za-z]+$/.test(word)) {
    throw new Error("entry must be letters only (no digits or punctuation)");
  }
}

function writeEntry(word: string): string {
  validateEntry(word);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, ENTRY_FILE);
  writeFileSync(outPath, word, "utf8");
  return outPath;
}

function reportEntry(word: string, outPath: string): void {
  // Tie-break in the final is fewer bytes, then earlier receipt: 7 bytes
  // is near the floor for a word that still carries the joke.
  const bytes = Buffer.byteLength(word, "utf8");
  console.log(`entry "${word}" — ${word.length} chars, ${bytes} bytes -> ${outPath}`);
}

const outPath = writeEntry(ENTRY_WORD);
reportEntry(ENTRY_WORD, outPath);
