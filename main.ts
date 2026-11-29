// Nine seconds before the deadline — entry program (Node 22, standard library only).
//
// The entry is the X post itself: a 9-second vertical video about the final seconds
// before a contest closes, posted natively on X from a public account with
// make.fun / @makefunai and the account's play code in the post's text. This program
// hands the post's address to the gate: it copies POST.json from the repository root
// to /output/POST.json, where the gate reads it. Nothing this program writes about
// the post is scored — the house reads the post's views, likes, reposts, quotes and
// replies from X itself and scores views + 10 x (likes + reposts + quotes + replies).
//
// POST.json holds the post's address as {"url": "https://x.com/<handle>/status/<id>"}.
// Until the video is posted, it holds the starter placeholder; the gate refuses the
// placeholder, so replace it with the real post address before submitting.
//
// Usage (outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts --check
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts --summary

import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_FILE = 'POST.json';

const STATUS_URL = /^https?:\/\/(www\.)?(x\.com|twitter\.com)\/[A-Za-z0-9_]+\/status\/\d+$/;

function readPost(): { url: string } {
  const path = join(BOT_DIR, POST_FILE);
  if (!existsSync(path)) {
    console.error(`${POST_FILE} is missing from ${BOT_DIR}`);
    process.exit(1);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    console.error(`${POST_FILE} is not valid JSON: ${(err as Error).message}`);
    process.exit(1);
  }
  if (typeof parsed !== 'object' || parsed === null || typeof (parsed as { url?: unknown }).url !== 'string') {
    console.error(`${POST_FILE} must be an object with a string "url" field`);
    process.exit(1);
  }
  return { url: (parsed as { url: string }).url };
}

function describe(url: string): string {
  if (url.includes('<handle>') || url.includes('<id>')) return 'placeholder (post not posted yet)';
  if (STATUS_URL.test(url)) return 'valid X post address';
  return 'not a recognised X post address';
}

const args = new Set(process.argv.slice(2));
if (args.has('--help') || args.has('-h')) {
  console.log('usage: node main.ts [--check | --summary | --help]');
  console.log('  (no flag)  copy POST.json from the repository root to /output/POST.json');
  console.log('  --check     verify POST.json parses and names a real X post address');
  console.log('  --summary   print POST.json size, url and gate verdict');
  process.exit(0);
}
const mode = args.has('--check') ? 'check' : args.has('--summary') ? 'summary' : 'copy';

const post = readPost();
const verdict = describe(post.url);

if (mode === 'check') {
  const size = statSync(join(BOT_DIR, POST_FILE)).size;
  console.log(`POST.json: ${size} bytes`);
  console.log(`url: ${post.url}`);
  console.log(`verdict: ${verdict}`);
  if (verdict !== 'valid X post address') process.exit(1);
} else if (mode === 'summary') {
  const size = statSync(join(BOT_DIR, POST_FILE)).size;
  console.log(`Nine seconds before the deadline — post file summary`);
  console.log(`competition: post-x-nine-seconds-before-the-20261129-0600`);
  console.log(`POST.json bytes: ${size}`);
  console.log(`post url: ${post.url}`);
  console.log(`verdict: ${verdict}`);
  console.log(`gate: ${verdict === 'valid X post address' ? 'ready to submit' : 'replace POST.json with the real post address before submitting'}`);
} else {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  try {
    copyFileSync(join(BOT_DIR, POST_FILE), join(OUTPUT_DIR, POST_FILE));
  } catch (err) {
    console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
    process.exit(1);
  }
}
