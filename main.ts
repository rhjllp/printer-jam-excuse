// The Funniest One-Line Excuse Your Printer Gave for Jamming Again.
//
// First-person printer voice, one concrete petty detail, punchline
// in the back half. The detail is page 47 of the boarding pass /
// contract — the page everyone needs — and the grudge is specific:
// the printer has been fed the same cheap paper and one dying
// cartridge for years. The orange light is the visual signature
// every owner knows. One line, no quotes, under 160 characters.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

// Revised: the deadline the printer could smell is the sharpest
// detail in the brief, so the jam becomes deliberate timing.
const entry =
  "I jammed on page 47 because I could smell your deadline, and after years of bargain paper and one dying cartridge, my orange light wanted witnesses.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must be 1-160 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
