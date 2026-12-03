// Entry program for the boost-x bounty: it hands POSTS.json to the grader.
// The four quoted X posts live in POSTS.json at the repo root; this program
// just copies that file into the output folder so the house can read it.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const sourceFile = join(sourceDir, 'POSTS.json');
const destFile = join(destDir, 'POSTS.json');

if (!existsSync(destDir)) {
  mkdirSync(destDir, { recursive: true });
}

try {
  copyFileSync(sourceFile, destFile);
} catch (err) {
  console.error(`Failed to hand POSTS.json to the grader (${sourceFile} -> ${destFile}): ${(err as Error).message}`);
  process.exit(1);
}
