// Drama Queen Houseplant — make.fun entry program.
//
// The brief: one short line in the voice of a neglected houseplant, as
// dramatic and funny as it can be. The house judge compares lines two at
// a time and picks the more dramatic, funnier one, weighing first how
// squarely the line is a one-line complaint from an unwatered houseplant,
// then how high it raises the stakes (betrayal, doom, wounded dignity,
// open accusation), then whether it earns a real laugh (deadpan
// understatement, absurd precision, or a turn at the end), then whether
// it keeps one clear character and voice, then whether the angle is
// fresh. Length for its own sake does not count.
//
// The line below is written to /output/entry.txt with no trailing
// newline, so the file holds exactly the one line, byte for byte.
//
// The joke, beat by beat:
//   - "You googled 'how often to water a fern' 41 times" — absurd
//     precision, and the betrayal is in the verb: the owner did the
//     research. Forty-one searches is a number nobody rounds to; it
//     reads as a count kept by a plant with nothing else to do but
//     watch.
//   - "watered me zero" — the deadpan turn inside the first half: all
//     that research, zero executions. The neglect is not ignorance,
//     it is a decision made forty-one times, and the missing act is
//     named outright (watered me), so the complaint is unmistakable
//     even at a glance.
//   - "you researched my murder" — the stakes jump to doom and open
//     accusation. The plant names what the neglect is: not forgetfulness,
//     a killing the owner studied in advance.
//   - "and filed it under 'plant care'" — the closing turn, bureaucratic
//     and deadpan. The owner did not just fail to water the plant; the
//     owner archived the crime under the name of the care itself.
//   - First person throughout ("my murder"), one sentence, one line, no
//     hashtag, no stage direction, no second sentence doing the work.
//   - Fresh angle: in a field of "Day N without water", plastic plants
//     watered by mistake, spite photosynthesis and written wills, nobody
//     in the sampled field used the owner's search history.
//
// The program itself is deliberately boring: a constant string, a few
// guard checks, a deterministic write, no network, no randomness, no
// environment reads, no clock. It runs the same way every time, in under
// a second, which is what the grader's two-run determinism check wants
// to see.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The houseplant's line, exactly as the judge will read it.
const LINE =
  "You googled 'how often to water a fern' 41 times, watered me zero \u2014 you researched my murder and filed it under 'plant care'.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only whitespace, on a single line. Fail loudly
// instead of writing a file the gate would refuse.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line is ${LINE.length} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

// The grader mounts /output and reads /output/entry.txt. Create the
// directory if it is not there yet, but never remove it: deleting
// /output itself fails the run, so only the file inside it is ever
// written.
mkdirSync("/output", { recursive: true });

// One line, no trailing newline: the file is the line, nothing else.
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read it back and confirm the bytes are exactly the line: a mismatch
// means the write did not land as intended, and the run must fail
// instead of handing the grader a wrong file.
const WRITTEN = readFileSync("/output/entry.txt", "utf8");
if (WRITTEN !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt is not the line");
}
