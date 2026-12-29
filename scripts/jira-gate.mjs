// Шукає в Jira тікети, готові до API-регресії. Кількість пише в output `count`.
import { appendFileSync } from 'node:fs';

const { JIRA_BASE_URL, JIRA_JQL, JIRA_EMAIL, JIRA_API_TOKEN, GITHUB_OUTPUT, GITHUB_STEP_SUMMARY } = process.env;

const fail = (message) => {
  console.error(`::error::${message}`);
  process.exit(1);
};

const missing = ['JIRA_EMAIL', 'JIRA_API_TOKEN'].filter((name) => !process.env[name]?.trim());
if (missing.length) fail(`Не задано секрети: ${missing.join(', ')}`);

const headers = {
  Accept: 'application/json',
  Authorization: `Basic ${Buffer.from(`${JIRA_EMAIL.trim()}:${JIRA_API_TOKEN.trim()}`).toString('base64')}`,
};
const get = (path) => fetch(JIRA_BASE_URL + path, { headers, signal: AbortSignal.timeout(30_000) });

// Пошук може відповісти анонімно (200 і 0 тікетів), тому спершу перевіряємо сам вхід.
const me = await get('/rest/api/3/myself');
const user = me.ok ? await me.json() : null;
if (!user?.accountId) fail(`Вхід у Jira не вдався (HTTP ${me.status}). Перевірте JIRA_EMAIL і JIRA_API_TOKEN.`);
console.log(`Вхід у Jira: ${user.displayName}`);

const params = new URLSearchParams({ jql: JIRA_JQL, fields: 'status', maxResults: '100' });
const response = await get(`/rest/api/3/search/jql?${params}`);
if (!response.ok) fail(`Пошук у Jira не вдався (HTTP ${response.status}): ${(await response.text()).slice(0, 300)}`);

const { issues } = await response.json();
const verdict = issues.length ? 'Регресія запускається.' : 'Регресію пропущено.';
console.log(`JQL: ${JIRA_JQL}\nЗнайдено тікетів: ${issues.length} ${issues.map((i) => i.key).join(', ')}\n${verdict}`);

if (GITHUB_OUTPUT) appendFileSync(GITHUB_OUTPUT, `count=${issues.length}\n`);
if (GITHUB_STEP_SUMMARY) {
  const list = issues.map(({ key }) => `- [${key}](${JIRA_BASE_URL}/browse/${key})`).join('\n');
  appendFileSync(GITHUB_STEP_SUMMARY, `## Jira gate\n\n\`${JIRA_JQL}\`\n\nЗнайдено тікетів: **${issues.length}**. ${verdict}\n\n${list}\n`);
}
