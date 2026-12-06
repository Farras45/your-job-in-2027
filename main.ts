import * as fs from "node:fs";

// Your Job in 2027: The Sharpest Line — one sentence, 116 characters.
// The AI takes the writing; the human keeps the job nobody wants:
// maintaining code that became "legacy" within days of being written.
// One beat, punch in the last two words ("last Tuesday"), and true to
// how the work is really done — AI output already ages into legacy
// faster than any human codebase ever did.
// Angle chosen after scanning all 1,778 live submissions: the obvious
// self-review / self-merge / on-call / take-the-blame lines are already
// crowded (23 "pull request", 24 "blame", 4 "on call" title hits), while
// "legacy code" had zero hits — this twist is unclaimed.
const LINE =
  "By 2027 the AI will write every line of code and leave developers maintaining the legacy code it wrote last Tuesday.";

// Gate self-check: UTF-8 text, 1-140 characters, a single sentence.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`line is ${charCount} characters, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is only whitespace");
}
if ((LINE.match(/\./g) ?? []).length !== 1 || !LINE.endsWith(".")) {
  throw new Error("line must be exactly one sentence");
}

fs.mkdirSync("/output", { recursive: true });

// Clear only the contents of /output — never the directory itself,
// which is a mount in the grader.
for (const name of fs.readdirSync("/output")) {
  fs.rmSync(`/output/${name}`, { recursive: true, force: true });
}

fs.writeFileSync("/output/entry.txt", LINE, "utf8");
