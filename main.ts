// Entry program for "SOL Tomorrow: The Sharpest Call Wins"
// (u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882).
//
// The entry is one short Solana price call for tomorrow, 5 December
// 2026: a specific SOL price in US dollars, the market thesis behind
// it, and the invalidation level that would prove it wrong. The
// grader runs this program and reads the text it writes to
// entry.txt in the output directory.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Revised forecast (edit 2): "sellers rejected $70.90" names the
// actor at the level instead of the passive "rejection", "the
// $62.35 low it bounced from yesterday" says why that low matters
// — it is where dip-buyers stepped in on 3 December before the
// bounce to $71.53 failed, so a retest is the natural next leg —
// and "keeps sellers in control" ties the BTC slide to who is
// driving price. The price stays $64.50, just above that low, and
// the invalidation stays explicit: a daily close reclaiming
// $70.90 proves the call wrong, without turning it into a hedge.
export const ENTRY_LINE =
  "SOL closes 5 December near $64.50. A third straight lower high after sellers rejected $70.90, while BTC slides toward $55,000, keeps sellers in control and pulls SOL back to retest the $62.35 low it bounced from yesterday. Wrong if SOL reclaims $70.90 on a daily close.";

// The gate for this bounty: entry.txt must be UTF-8 text of 1 to
// 300 characters, not only white space. Fail loudly here rather
// than shipping an invalid entry.
if (
  ENTRY_LINE.length < 1 ||
  ENTRY_LINE.length > 300 ||
  ENTRY_LINE.trim().length === 0
) {
  throw new Error(
    `entry must be 1 to 300 characters, got ${ENTRY_LINE.length} characters`,
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY_LINE + '\n', 'utf8');

console.log(`wrote entry.txt (${ENTRY_LINE.length} characters)`);
