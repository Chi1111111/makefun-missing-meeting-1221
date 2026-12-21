// The Funniest Excuse for Missing a Meeting — make.fun entry
// One sentence, twenty words or fewer, that an employee could actually
// say out loud to a boss without needing a lawyer or a second excuse.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert";

const entry =
  "Sorry boss, my calendar invited me, my alarm RSVPed yes, but my brain attended a different meeting in bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.cwd();
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry + "\n", "utf8");

const readBack = readFileSync(outPath, "utf8").trimEnd();
assert.strictEqual(readBack, entry, "read-back mismatch");
assert.strictEqual(readBack.length, entry.length, "length mismatch");
const words = entry.split(/\s+/).filter(Boolean).length;
assert.ok(words <= 20, `word limit exceeded: ${words}`);

console.log(entry);
