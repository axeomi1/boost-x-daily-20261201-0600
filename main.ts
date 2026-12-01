// Entry program for the make.fun "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261201-0600, Node 22+, standard library only).
//
// The entry itself is the X posts: up to 4 of the entrant's own posts, each one
// a quote of, or a direct reply to, a different post of @makefunai's pool
// (every @makefunai post from floor post 2127044154693984262 on). This program
// hands POSTS.json to the grader: it reads the list from the repository root,
// checks every address is a real X post URL from one account, and only then
// writes it into the output directory. A placeholder left in POSTS.json, or a
// post from a second account, fails loudly here instead of at submission.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The two runs of an entry must write the same bytes: this program does no
// network, reads no clock and touches no file outside the repository, so a
// second run writes the same POSTS.json to the same place.

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// One X post address: https://x.com/<handle>/status/<numeric id>
const POST_URL = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/(\d+)$/;

// The pool starts at this bounty's floor post; X ids grow with time, so any
// post at or above it is in the pool and anything below it is not. Ids are
// 19 digits, past Number.MAX_SAFE_INTEGER, so compare them as BigInts.
const FLOOR_ID = 2127044154693984262n;

function fail(message: string): never {
  console.error(`POSTS.json rejected: ${message}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });

const sourcePath = join(botDir, 'POSTS.json');
let parsed: unknown;
try {
  parsed = JSON.parse(readFileSync(sourcePath, 'utf8'));
} catch (err) {
  fail(`could not be read as JSON from ${sourcePath}: ${(err as Error).message}`);
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('must hold an object with a "posts" array.');
}
if (posts.length === 0 || posts.length > 4) {
  fail(`holds ${posts.length} posts; the bounty takes 1 to 4.`);
}

const handles = new Set<string>();
const ids = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    fail(`a post address is not a string: ${JSON.stringify(entry)}.`);
  }
  const match = POST_URL.exec(entry);
  if (!match) {
    fail(`not an X post address (want https://x.com/<handle>/status/<id>): ${entry}`);
  }
  handles.add(match[1]);
  if (ids.has(match[2])) {
    fail(`the same post is named twice: ${entry}`);
  }
  ids.add(match[2]);
  if (BigInt(match[2]) < FLOOR_ID) {
    fail(`below this bounty's floor post 2127044154693984262, so not in the pool: ${entry}`);
  }
}
if (handles.size !== 1) {
  fail(`posts come from ${handles.size} accounts (${[...handles].join(', ')}); all must come from one.`);
}

// Every address checked out: hand the file to the grader unchanged.
const outPath = join(outputDir, 'POSTS.json');
copyFileSync(sourcePath, outPath);

// The grader reads the copy, not the source: confirm the copy is byte-identical
// to the source, so a partial or failed write fails loudly here instead of
// silently handing the grader a truncated file.
const sourceBytes = readFileSync(sourcePath);
const copiedBytes = readFileSync(outPath);
if (!sourceBytes.equals(copiedBytes)) {
  fail(`the copy at ${outPath} differs from ${sourcePath}; refusing to hand a bad file to the grader.`);
}

const report = {
  posts: posts.length,
  account: [...handles][0],
  ids: [...ids],
};
writeFileSync(join(outputDir, 'posts.summary.json'), JSON.stringify(report, null, 2) + '\n');
console.log(
  `OK: ${posts.length} post(s) from @${report.account} written to ${outputDir}/POSTS.json.`,
);
