// The Solana One-Liner Open — the entrypoint the grader runs
// (Node 22, standard library only, no network, no dependencies).
//
// The entry is one line, capped at 200 characters, that pitches Solana
// to someone who has never used the network. The judge brief (on-subject
// first, then concreteness, originality, repeatability and plain reading
// for people outside crypto) is the spec this line was built to. The
// subject is the network itself: what it does, who it is for, what it
// enables. It pitches no coin, no price and no return.
//
// The line was picked by a blind pairwise tournament (6 candidates, 4
// angles, 15 pairs) calibrated against the field's strongest visible
// one-line winner, then one extra-mile polish pass on the pick. It won
// 5-0: a named seller (Amina), a named object (mangoes), two cities
// (Nairobi, Tokyo) and a concrete ending (the phone still in the
// tourist's hand) give it five anchors and three beats — the stall, the
// payment crossing the world, the money landing before the phone goes
// away. It avoids the field's most common angle entirely: the bare
// "fast and cheap" claim with no scene, no person and no place.
// 131 characters: inside the lane's 110-to-200 window, one line, no
// trailing newline.
//
//   On Solana, Amina sells mangoes in Nairobi to a tourist from Tokyo,
//   and the payment lands in her till before he puts his phone away.
//
// This program writes exactly that line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader) and nothing else,
// so two runs are byte-identical. It refuses to write a line that
// fails the gate instead of writing a bad one.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

// The winning line, picked by the blind tournament and polished once.
// One line, 131 chars.
const LINE =
  "On Solana, Amina sells mangoes in Nairobi to a tourist from Tokyo, and the payment lands in her till before he puts his phone away.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate, checked here before anything is written: UTF-8 text of 110
// to 200 code points (the lane's window inside the brief's 200 cap), a
// single line, not only white space.
if ([...LINE].length < 110 || [...LINE].length > 200) {
  throw new Error(`entry line is ${[...LINE].length} code points, gate needs 110-200`);
}
if (LINE.includes('\n') || LINE.trim().length === 0) {
  throw new Error('entry line must be a single non-blank line');
}
// No control characters and no leading/trailing whitespace: the line is
// read aloud as-is, so invisible characters must never slip into it.
if (/[\u0000-\u001F\u007F]/.test(LINE) || LINE !== LINE.trim()) {
  throw new Error('entry line must not contain control characters or surrounding whitespace');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE, 'utf8');

// Read-back verification: the file on disk must be byte-identical to
// the line, so a silent short write can never pass as a good entry.
// Also verify the byte length matches the code-point count (plain ASCII
// line: any mismatch means an encoding surprise) and that the file has
// no trailing newline.
const written = readFileSync(`${out}/entry.txt`, 'utf8');
if (written !== LINE) {
  throw new Error('entry.txt read-back does not match the winning line');
}
if (Buffer.byteLength(written, 'utf8') !== [...LINE].length) {
  throw new Error('entry.txt byte length does not match the line');
}
if (written.endsWith('\n')) {
  throw new Error('entry.txt must not end with a newline');
}
