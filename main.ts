import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line dating-app bio a robot vacuum cleaner would post
// about itself. 124 characters, one line, no trailing newline.
const LINE =
  "Looking for someone to share my dustbin with. I clean up nice, I hum while I work, and I only eat one sock per relationship.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// The bio must stay exactly one line of 124 characters — the whole joke
// only lands if it fits a dating-app bio field, so fail loudly if it drifts.
if (LINE.length !== 124 || LINE.includes("\n")) {
  throw new Error(`bio must be one line of 124 characters, got ${LINE.length}`);
}
console.log(`${LINE} (${LINE.length} chars)`);
