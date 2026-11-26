import { mkdirSync, writeFileSync } from "node:fs";

// One text message from your future self, under 200 characters.
// Judge criteria (RULES.txt): funny by itself with no setup, a real joke
// with a twist that pays off by the last line, a specific future-self voice,
// every character used well, and a fresh angle (not broke / not tired).
// Angle: the camera roll — specific, everyday, and nobody else's future
// self is texting about it.
const MAX_CHARS = 200;

// Why this line: the joke lands on the last two words ("correct call") —
// the future self endorses keeping 12 screenshots of a stranger's dog
// after deleting 41,000 photos. Specific numbers make it sound like one
// person's life, not a generic joke, and the angle (camera roll) is fresh:
// the field is full of dead plants and unfinished courses, so neither
// appears here.
const ENTRY =
  "it's me from 2033. you finally cleaned the camera roll. 41,000 photos deleted. you kept 12 screenshots of a stranger's dog. correct call.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only white space, and a single message.
if (ENTRY.length === 0 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} chars, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with white space");
}

mkdirSync("output", { recursive: true });
// No trailing newline: the file is exactly the text, byte for byte.
writeFileSync("output/entry.txt", ENTRY, "utf8");
console.log(`wrote output/entry.txt (${ENTRY.length} chars)`);
