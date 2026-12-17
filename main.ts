// SPDX-License-Identifier: MIT
// One line for make.fun's "The Funniest Excuse for Being Late to Work".
// The joke escalates in four beats — iron, burn, funeral, survivor —
// and lands its payoff on the final word, so nothing sags after it.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "At 7:50 I ironed one shirt, burned it, held a small funeral, then chose the wrinkled survivor.";

// Gate: /output/entry.txt must be UTF-8, 1-140 characters, not whitespace.
// Guard bytes as well as characters so a future edit with multibyte
// punctuation cannot pass the character check and still break the gate.
const chars = [...LINE].length;
const bytes = new TextEncoder().encode(LINE).length;
if (chars < 1 || chars > 140 || bytes > 140 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${chars} chars, ${bytes} bytes`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outPath = process.env.ENTRY_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
