// Turns Vitest's coverage/coverage-summary.json into a Markdown table: one row for all of src/ and one per file.
// CI appends it to the job summary of the Unit tests workflow. Usage: node scripts/coverage-summary.mjs [file]
import { readFileSync } from 'node:fs';
import { relative } from 'node:path';

const file = process.argv[2] ?? 'coverage/coverage-summary.json';
const summary = JSON.parse(readFileSync(file, 'utf8'));
const metrics = ['statements', 'branches', 'functions', 'lines'];

const pct = (m) => `${m.pct}% (${m.covered}/${m.total})`;
const row = (name, entry) => `| ${name} | ${metrics.map((k) => pct(entry[k])).join(' | ')} |`;

const lines = [
  '## Unit test coverage',
  '',
  '| File | Statements | Branches | Functions | Lines |',
  '| --- | --- | --- | --- | --- |',
  row('**All files**', summary.total),
  ...Object.entries(summary)
    .filter(([name]) => name !== 'total')
    .map(([name, entry]) => [relative(process.cwd(), name), entry])
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([name, entry]) => row(`\`${name}\``, entry)),
];
console.log(lines.join('\n'));
