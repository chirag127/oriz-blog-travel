// Cloudflare Workers Free allows 20,000 static asset files per version; CI fails above 19,000.
// Usage: node scripts/check-files.ts [outDir]   (default: out)
import { existsSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';

const LIMIT = 19_000;
const out = resolve(process.cwd(), process.argv[2] ?? 'out');

if (!existsSync(out)) {
  console.error(`Missing ${out}. Run pnpm build first.`);
  process.exit(1);
}

function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

const count = countFiles(out);
if (count > LIMIT) {
  console.error(`File count FAILED: ${count} files in ${out} (limit ${LIMIT})`);
  process.exit(1);
}
console.log(`File count OK: ${count} files in ${out} (limit ${LIMIT})`);
