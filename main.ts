// Pitch a Game in One Line — u-shino-pitch-a-game-in-one-line-a0014c57
//
// Writes a single original game pitch (one line, 138 characters,
// verified locally: 138 chars / 138 bytes, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: no input, no network,
// no randomness, no clock. The text is fixed in this file.
//
// The pitch:
//   UNDERSTUDY — you are the backup hero. Every time the real hero dies
//   you step in mid-boss-fight, wearing his armor, faking his voice,
//   finishing his quest before anyone notices. It names the game and its
//   hook, the twist (you are the understudy, not the hero) is the whole
//   premise, and the line conjures one concrete moment of play:
//   stepping into a boss fight mid-swing in someone else's armor.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "UNDERSTUDY: when the hero dies, you step in mid-boss-fight wearing his armor, faking his voice, finishing his quest before anyone notices.";

const MAX_CHARS = 140;

function main(): void {
  const chars = [...PITCH].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`pitch is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (/\n/.test(PITCH) || PITCH.trim() !== PITCH) {
    throw new Error("pitch must be a single line with no surrounding whitespace");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the gate counts the file's characters.
  writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
}

main();
