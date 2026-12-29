# ai-api-testing

Автоматична API-регресія для [Swagger Petstore](https://petstore3.swagger.io/): Postman-колекція, яку запускає Newman.

## Сценарій

Create → Get → Update → Get → Delete → Verify deletion. Кожен прогін створює власного pet з унікальним id і наприкінці видаляє його.

## Локальний запуск

```bash
npm ci
npm test
```

HTML-звіт з'явиться у `report/index.html`. Колекцію `postman/petstore-crud.postman_collection.json` також можна імпортувати в Postman.
