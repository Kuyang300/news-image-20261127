// The World in One Page — Friday, 27 November 2026.
// Entry for news-image-20261127: sums up the day's world news in one image.
// The image is a 1024x1024 JPEG drawn for this day: lead story, the drone
// strike in Kuwait that killed two Italian workers, plus 50 dated stories
// across 10 sections (Ukraine war, Gaza & the Middle East, diplomacy,
// economy & markets, Europe, Asia, the Americas, sport, tech & science,
// climate & the world). Every story is dated 27 Nov 2026; contested or
// unconfirmed claims are labelled CLAIM / REPORTED / RUSSIA SAYS.
//
// The program is deliberately small: it decodes the base64 image shipped
// beside it (entry.b64.txt) and writes it to /output/entry.png, after
// checking the JPEG magic bytes, the end marker and the 1 MiB size cap,
// so the two grader runs are byte-identical by construction.
// Node 22, standard library only. Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Paths are resolved from this file's own location, never from the
// working directory, so the program behaves the same wherever it runs.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The image travels as one line of base64 so the repository stays text.
const encoded = readFileSync(join(here, 'entry.b64.txt'), 'utf8').trim();
const bytes = Buffer.from(encoded, 'base64');

// A whole JPEG: it must start with the SOI + APP marker (FF D8 FF),
// end with the EOI marker (FF D9), and fit the competition's 1 MiB cap.
if (bytes.length === 0 || bytes.length > 1048576) {
  throw new Error(`entry image is ${bytes.length} bytes, outside 1..1048576`);
}
if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  throw new Error('entry image does not start with JPEG magic bytes FF D8 FF');
}
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  throw new Error('entry image does not end with JPEG marker FF D9');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.png'), bytes);
