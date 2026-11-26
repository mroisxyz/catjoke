import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// hello — skip the hello, the laugh must land in one plain ASCII line.
// batch — this is one shot, not a batch of warm-up drafts.
// orders — MAKEFUN_OUTPUT_DIR gives the filing orders for the folder.
// slot — one joke claims the only output slot on stage.

const ownDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = resolve(ownDir, process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const target = join(outDir, 'entry.txt');

const entry = "Cats don't have owners. They have staff, and I'm behind on my grooming duties.";

mkdirSync(outDir, { recursive: true });
writeFileSync(target, entry, 'utf8');
console.log(String(Buffer.byteLength(entry, 'utf8')));
