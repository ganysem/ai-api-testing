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
