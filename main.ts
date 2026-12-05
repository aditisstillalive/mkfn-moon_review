// One-Sentence Moon Restaurant Review — make.fun entry.
// Writes one sentence, a restaurant review of the Moon from a diner who just ate there, to
// /output/entry.txt (gate: 1 to 240 characters of UTF-8, not only white space).
//
// Judge's order: (1) a one-sentence review of the Moon as a restaurant, (2) concrete detail that
// only fits the Moon, (3) a real critic's dry verdict, (4) one fresh comic idea, not a pile of
// space puns, (5) one well-built sentence with the turn at the end.
//
// Candidates drafted:
//   1. "Two stars: the soufflé finally rises at one-sixth gravity, but the room has no atmosphere."
//      ("no atmosphere" is the pun every entry will reach for)
//   2. "I asked for a table at sunset and was told to come back in eleven days."
//      (true to the lunar day, but no verdict and no dish)
//   3. "One star: the Earthrise table is breathtaking, but the soup came in a pouch and the waiter was a rover."
//      (a pile of jokes, not one idea)
//   4. "Two stars: the sommelier's pride is a $900 glass of water melted from a crater that hasn't
//      seen sunlight in two billion years, and frankly it tastes like it."
//      (one idea, only true of the Moon: its polar craters hold ancient ice in permanent shadow)
//   5. "The tasting menu is flawless, but I could see my own kitchen from the window seat."
//      (sweet, but no rating and soft punch)
// Pass 1 picked #4.
// Pass 2, after re-reading criterion 1 ("from someone who has just eaten there"): #4 described the
// wine list in the present tense, like a menu. Now the sommelier pours it and the diner reports what
// it tasted like, so it is a meal that happened, with the verdict still landing on the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 240;

const review =
  // Review (agy): "a lunar crater" pins the venue in the sentence itself, so criterion 1 (a review
  // of the Moon) is explicit rather than inferred.
  "Two stars: the sommelier proudly poured me a $900 glass of water melted from a lunar crater " +
  "that hasn't seen sunlight in two billion years, and frankly it tasted like it.";

/** Gate plus the brief's literal shape: one sentence, so one terminal mark, at the very end. */
function check(text: string): void {
  const chars = [...text].length;
  if (text.trim().length === 0 || chars > MAX_CHARS) throw new Error(`fails the gate: ${chars} chars`);
  const terminals = text.match(/[.!?](\s|$)/g) ?? [];
  if (terminals.length !== 1 || !/[.!?]$/.test(text)) throw new Error("not exactly one sentence");
}

check(review);
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review, "utf8");
console.log(`${[...review].length} chars: ${review}`);
