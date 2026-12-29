# ai-api-testing

Автоматична API-регресія для публічного [Swagger Petstore](https://petstore3.swagger.io/): Postman-колекція, яку запускає Newman.

## Сценарій

Create pet → Get → Update → Get → Delete → Verify deletion.

Кожен прогін створює власного pet з унікальним id і наприкінці видаляє його. Тести перевіряють статус за документацією, схему відповіді та узгодженість даних.

## Локальний запуск

Потрібен Node.js 20 або новіший.

```bash
npm ci
npm test
```

Результати: `results/newman.json` і HTML-звіт `reports/index.html`. Колекцію `collections/petstore-collection.json` також можна імпортувати в Postman.

## GitHub Actions

Workflow **API regression (Newman)** запускається на push у `main` (коли змінюється колекція або workflow) і вручну: Actions → API regression (Newman) → Run workflow.

HTML-звіт останнього прогону: https://ganysem.github.io/ai-api-testing/

Звіт публікується і тоді, коли частина assertions впала. JSON і HTML кожного прогону лежать в артефактах запуску.

## Щотижневий запуск за станом Jira

Щопонеділка о 07:00 UTC job `jira-gate` шукає в проєкті SCRUM тікети з лейблом `api-testing` у статусі `Ready for test`.

| Результат gate | Регресія |
|---|---|
| Є тікети | запускається, звіт оновлюється |
| Тікетів немає | пропускається |
| Немає секретів, вхід у Jira не вдався або JQL хибний | не запускається, прогін червоний |

Перевірити цю логіку вручну: Run workflow із прапорцем `jira_gate`. Push і ручний запуск без прапорця Jira не перевіряють.

Потрібні секрети репозиторію: `JIRA_EMAIL` (email входу в Atlassian) і `JIRA_API_TOKEN` (токен з id.atlassian.com, без scopes). Токен діє до 01.03.2027: до цієї дати створіть новий і оновіть секрет, інакше gate падатиме.
