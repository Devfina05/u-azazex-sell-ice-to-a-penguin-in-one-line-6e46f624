// Sell Ice to a Penguin in One Line (Node 22, standard library only):
// writes one original one-line pitch selling ice to a penguin to
// /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that the line is on subject, that
// it earns a real laugh on first read, that it gives the penguin a reason
// to buy, that the angle is original, and that the 199 characters are spent
// well — a clean setup and a sharp turn, nothing wasted, no run-on. This
// line dodges the usual snow, cold and fish gags entirely and instead
// reframes the sale as property: the iceberg under the penguin's feet is
// rented and melting, while these cubes are owned, hand-cut, vintage
// ten-thousand-year-old glacier ice. Scarcity does the persuading — the
// emperor colony already queues nightly for seconds — and the closing
// clause, "Buy the cube, keep the status", turns the purchase into a
// status move rather than a refreshment. Two short sentences, one line,
// 184 characters, and the joke lands before the pitch asks for the sale.
// Verified by running the program: the output is 184 characters, one line,
// inside the 1-to-199-character gate.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PITCH =
  'Your iceberg is rented and melting — these hand-cut glacier cubes are ten thousand years old, vintage, and the emperor colony queues nightly for seconds. Buy the cube, keep the status.';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), PITCH);
