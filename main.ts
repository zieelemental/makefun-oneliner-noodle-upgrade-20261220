// Craft notes:
// One packet, one upgrade, so the sentence is structured like a tiny
// recipe that keeps levelling up: two pantry jars for body and heat, an
// egg for richness, herbs for freshness. The second half stops giving
// instructions and starts selling the result — silky, nutty, fiery —
// because the genius of the trick is that a humble packet suddenly eats
// like a composed bowl. Ending on the yolk ribboning through every bite
// gives the reader a final image instead of a flat "it tastes good".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE = 180;

// Beats: the stir-in, the additions, the transformation, the payoff bite.
const beats: string[] = [
  "Stir peanut butter and chili crisp",
  "into the hot broth,",
  "add a jammy egg and torn herbs,",
  "and the packet turns silky, nutty and fiery,",
  "with molten yolk ribboning every bite.",
];

const line = beats.join(" ");

if (line.trim().length === 0) throw new Error("entry line is empty");
// Revision pass: also reject a stray carriage return, so the single
// sentence can never smuggle in a hidden second line.
if (line.includes("\r")) throw new Error("entry must not contain CR");
if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length + 1 > GATE) {
  throw new Error(`entry is ${line.length + 1} chars incl. newline, gate is ${GATE}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
