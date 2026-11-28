// news-image-20261128 — entry program (Node 22, standard library only).
//
// Copies the front-page image stored beside this file to the output directory
// the grader provides, then checks the copy is a whole, in-limits picture.
// The image itself was generated fresh for this entry and is shipped in the
// repository; this program reads no network and writes the same bytes on
// every run.
//
// Run locally:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

copyFileSync(source, target);

const data = readFileSync(target);
const problems: string[] = [];

if (data.length === 0) problems.push('entry.png is empty');
if (data.length > MAX_BYTES) problems.push(`entry.png is ${data.length} bytes (max ${MAX_BYTES})`);

const kind = pictureKind(data);
let size: { width: number; height: number } | null = null;
if (kind === null) problems.push('entry.png is neither a PNG nor a JPEG (checked by its first bytes)');
else {
  size = pictureSize(data, kind);
  if (size === null) problems.push('entry.png header could not be read');
  else if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    problems.push(`entry.png is ${size.width}x${size.height} pixels (max ${MAX_SIDE}x${MAX_SIDE})`);
  }
}

const sourceBytes = statSync(source).size;
if (data.length !== sourceBytes) problems.push(`copied ${data.length} bytes but the source is ${sourceBytes}`);

if (problems.length > 0) {
  for (const p of problems) console.error(`main.ts: ${p}`);
  process.exit(1);
}

console.log(`main.ts: wrote ${target} (${data.length} bytes, ${size!.width}x${size!.height} ${kind})`);

// PNG magic 89 50 4E 47, JPEG magic FF D8 FF — anything else is not a picture.
function pictureKind(b: Buffer): 'png' | 'jpeg' | null {
  if (b.length >= 4 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  return null;
}

// Width and height from the PNG IHDR chunk or the first JPEG frame header.
function pictureSize(b: Buffer, kind: 'png' | 'jpeg'): { width: number; height: number } | null {
  if (kind === 'png') {
    if (b.length < 24 || b.toString('ascii', 12, 16) !== 'IHDR') return null;
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) { at += 1; continue; }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) { at += 2; continue; }
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: b.readUInt16BE(at + 7), height: b.readUInt16BE(at + 5) };
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    at += 2 + b.readUInt16BE(at + 2);
  }
  return null;
}
