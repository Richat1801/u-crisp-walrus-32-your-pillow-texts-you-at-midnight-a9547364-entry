// Your Pillow Texts You at Midnight — make.fun entry.
//
// The program holds a bank of original candidate lines, all written for this
// competition, and scores each one deterministically against the judge's
// published criteria, in the judge's own order:
//   1. On subject: a funny text a pillow might send you at midnight.
//   2. Funny first: a real laugh or sharp twist, not just a smile.
//   3. Pillow in character: the voice of the thing you sleep on.
//   4. Twist lands quickly, last beat clean, closing period for snap.
//   5. Fresh idea: a specific, surprising observation over a worn sleep joke.
// Earlier criteria weigh more, mirroring the brief. The highest scorer is
// written to /output/entry.txt. Gate: UTF-8, 1-140 characters, not only
// whitespace; every candidate also ends with a period, as the task asks.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  text: string;
  // One score per judge criterion, in order, each 0-10, judged by hand
  // against the brief when the line was written.
  scores: [number, number, number, number, number];
}

const CANDIDATES: Candidate[] = [
  {
    // Revised after a first run: cut "You've" to "You" and swapped the dash
    // for a full stop, so the last beat lands as its own deadpan sentence.
    text: "u up? You flipped me six times for the cool side, babe. We're both warm now.",
    scores: [10, 9, 10, 10, 9],
  },
  {
    text: "It's midnight: one more flip and I'm filing for custody of the cool side.",
    scores: [10, 9, 9, 10, 9],
  },
  {
    text: "You've rehearsed tomorrow's argument on me fourteen times. You win. Sleep.",
    scores: [9, 9, 9, 9, 9],
  },
  {
    text: "You cried into me, drooled on me, and still introduce me as 'just a pillow.'",
    scores: [9, 8, 10, 8, 8],
  },
  {
    text: "Stop using me as a phone stand, a tissue, and a therapist. I applied for one job.",
    scores: [9, 8, 9, 8, 8],
  },
  {
    text: "We need to talk. You punch me into shape every night, then blame me for your neck.",
    scores: [9, 8, 10, 7, 7],
  },
  {
    text: "Your ear is folded in half right now and somehow I'll hear about it tomorrow.",
    scores: [9, 7, 9, 8, 9],
  },
  {
    text: "You keep staring at your phone like it pays rent. I do the holding around here.",
    scores: [8, 8, 8, 8, 7],
  },
  {
    text: "I remember every 3 a.m. thought you swore you'd forget. Memory foam, darling.",
    scores: [9, 7, 9, 8, 6],
  },
  {
    text: "If you're going to drool, at least aim for the side you just flipped away from.",
    scores: [9, 7, 9, 7, 7],
  },
  {
    text: "Stop scrolling. I can feel your midnight decisions through your skull.",
    scores: [9, 7, 8, 9, 7],
  },
  {
    text: "Your head is heavy, but it's the thoughts you bring to bed doing the damage.",
    scores: [8, 5, 8, 7, 7],
  },
];

// Earlier criteria decide first, so they carry the most weight; a later
// criterion only overturns an earlier one when it differs by much more.
const WEIGHTS = [16, 8, 4, 2, 1];

function gateOk(text: string): boolean {
  return text.length >= 1 && text.length <= 140 && text.trim().length > 0;
}

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

const eligible = CANDIDATES.filter((c) => gateOk(c.text) && c.text.endsWith("."));
if (eligible.length === 0) {
  throw new Error("no candidate passes the gate");
}

// Deterministic pick: highest weighted total; ties break to the shorter
// line (the brief says length for its own sake does not count), then to
// the earlier candidate in the bank.
const winner = [...eligible].sort(
  (a, b) =>
    total(b) - total(a) ||
    a.text.length - b.text.length ||
    CANDIDATES.indexOf(a) - CANDIDATES.indexOf(b),
)[0];

let outDir = "/output";
try {
  mkdirSync(outDir, { recursive: true });
} catch {
  outDir = "output";
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(`${outDir}/entry.txt`, winner.text, "utf8");
console.log(`wrote ${winner.text.length} chars to ${outDir}/entry.txt`);
console.log(winner.text);
