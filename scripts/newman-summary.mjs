// Пише підсумок прогону Newman (passed / failed) у summary GitHub Actions.
import { appendFileSync, readFileSync } from 'node:fs';

const { run } = JSON.parse(readFileSync('results/newman.json', 'utf8'));
const { requests, testScripts, assertions } = run.stats;
const row = (name, { total, failed }) => `| ${name} | ${total} | ${total - failed} | ${failed} |`;
const lines = [
  '## Petstore API regression',
  '',
  '| | Executed | Passed | Failed |',
  '|---|---|---|---|',
  row('requests', requests),
  row('test-scripts', testScripts),
  row('assertions', assertions),
];
if (run.failures.length) {
  lines.push('', '### Failures', '');
  for (const { source, error } of run.failures) {
    lines.push(`- **${source?.name ?? 'collection'}**: ${error.test ?? error.name}: ${error.message}`);
  }
}
const text = lines.join('\n') + '\n';
console.log(text);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
